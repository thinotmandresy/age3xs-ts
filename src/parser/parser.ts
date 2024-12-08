import * as path from "@std/path";
import { Diagnostics } from "@/diagnostics/diagnostics.ts";
import { ErrorCode } from "@/diagnostics/errors.ts";
import {
  ErrorNode,
  Stmt,
  Program,
  Include,
  Block,
  NonBlockStmt,
  RuleDef,
  VarDef,
  FuncDef,
  Param,
  ClassDef,
  IfStmt,
  SwitchStmt,
  CaseClause,
  ForStmt,
  WhileStmt,
  Label,
  GotoStmt,
  Break,
  Continue,
  Return,
  Breakpoint,
  // Expressions
  Expr,
  BinaryExpr,
  UnaryExpr,
  TernaryExpr,
  CallExpr,
  MemberExpr,
  LambdaExpr,
  Identifier,
  BoolLiteral,
  IntLiteral,
  FloatLiteral,
  StringLiteral,
  ExprStmt,
} from "./ast.ts";
import { Visitor } from "@/analyzer/visitors/visitor.ts";
import { Token, TokenType, tokenTypeToString } from "@/lexer/token.ts";
import { Lexer } from "@/lexer/lexer.ts";

export class Parser {
  private static includedFiles = new Set<string>();
  private static includeStack: string[] = [];
  private pos = 0;

  constructor(
    private tokens: Token[],
    private rootDir: string,
  ) {}

  public parse(): Program {
    const { location } = this.peek();
    const program: Program = {
      kind: "Program",
      stmts: [],
      location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitProgram(this);
      },
    };

    while (!this.isAtEnd()) {
      const stmt = this.parseStmt();
      if (stmt.kind === "Include") {
        const includeStmts = this.handleInclude(stmt as Include);
        program.stmts.push(...includeStmts);
      } else {
        program.stmts.push(stmt);
      }
    }

    return program;
  }

  private parseStmt(): Stmt {
    switch (this.peek().type) {
      case TokenType.INCLUDE:    return this.parseInclude();
      case TokenType.LBRACE:     return this.parseBlock();
      case TokenType.RULE:       return this.parseRuleDef();
      case TokenType.IF:         return this.parseIfStmt();
      case TokenType.SWITCH:     return this.parseSwitchStmt();
      case TokenType.FOR:        return this.parseForStmt();
      case TokenType.WHILE:      return this.parseWhileStmt();
      case TokenType.LABEL:      return this.parseLabel();
      case TokenType.GOTO:       return this.parseGotoStmt();
      case TokenType.BREAK:      return this.parseBreakStmt();
      case TokenType.CONTINUE:   return this.parseContinueStmt();
      case TokenType.RETURN:     return this.parseReturnStmt();
      case TokenType.BREAKPOINT: return this.parseBreakpointStmt();
      case TokenType.CLASS:      return this.parseClassDef();
      case TokenType.MUTABLE:
      case TokenType.EXTERN:
      case TokenType.CONST:
      case TokenType.STATIC:
      case TokenType.PRIMITIVE:
        return this.parseVarOrFuncDef();
      case TokenType.IDENTIFIER:
        if (this.isVarOrFuncDef()) {
          return this.parseVarOrFuncDef();
        }
        break;
      default: break;
    }

    const expr = this.parseExpr();
    this.consume(TokenType.SEMI);
    return {
      kind: "ExprStmt",
      expr,
      location: expr.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitExprStmt(this);
      },
    } as ExprStmt;
  }

  private parseInclude(): Include {
    const includeToken = this.consume(TokenType.INCLUDE);
    const pathToken = this.consume(TokenType.STRING_LIT);
    this.consume(TokenType.SEMI);

    return {
      kind: "Include",
      path: pathToken.lexeme,
      location: includeToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitInclude(this);
      },
    };
  }

  private handleInclude(stmt: Include): Stmt[] {
    const isRelative =
      stmt.path.startsWith("./") || stmt.path.startsWith("../");
    let fileToInclude: string;

    if (!isRelative) {
      fileToInclude = path.resolve(this.rootDir, stmt.path);
    } else {
      let includeDir: string;
      if (Parser.includeStack.length > 0) {
        includeDir = path.dirname(
          Parser.includeStack[Parser.includeStack.length - 1],
        );
      } else {
        includeDir = this.rootDir;
      }
      fileToInclude = path.resolve(includeDir, stmt.path);
    }

    if (Parser.includeStack.includes(fileToInclude)) {
      const cycle = [...Parser.includeStack, fileToInclude]
        .map((f) => path.relative(this.rootDir, f))
        .join(" -> ");
      Diagnostics.report(ErrorCode.INCLUDE_CIRCULAR, stmt.location, { cycle });
      return [];
    }

    if (Parser.includedFiles.has(fileToInclude)) {
      Diagnostics.report(ErrorCode.INCLUDE_DUPLICATE, stmt.location, {
        file: path.relative(this.rootDir, fileToInclude),
      });
      return [];
    }

    Parser.includedFiles.add(fileToInclude);
    Parser.includeStack.push(fileToInclude);

    const lexer = new Lexer(fileToInclude);
    const parser = new Parser(lexer.tokenize(), this.rootDir);
    const program = parser.parse();

    Parser.includeStack.pop();

    return program.stmts;
  }

  private parseBlock(): Block {
    const openBraceToken = this.consume(TokenType.LBRACE);
    const stmts: Stmt[] = [];

    while (!this.isAtEnd() && this.peek().type !== TokenType.RBRACE) {
      stmts.push(this.parseStmt());
    }

    this.consume(TokenType.RBRACE);

    return {
      kind: "Block",
      stmts,
      location: openBraceToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitBlock(this);
      },
    };
  }

  private parseNonBlockStmt(): NonBlockStmt {
    const stmt = this.parseStmt();
    if (stmt.kind === "Block") {
      Diagnostics.report(ErrorCode.SYN_TOKEN_MISMATCH, stmt.location, {
        expected: "non-block statement",
        found: "block statement",
      });
    }
    return stmt as NonBlockStmt;
  }

  private parseRuleDef(): RuleDef {
    const ruleToken = this.advance();
    const attributes: Record<string, string | number | null> = {};

    const identifierToken = this.consume(TokenType.IDENTIFIER);

    while (!this.isAtEnd() && this.peek().type === TokenType.RULE_ATTRIBUTE) {
      const attributeName = this.advance().lexeme;
      let attributeValue: string | number | null = null;
      if (["minInterval", "maxInterval", "priority"].includes(attributeName)) {
        const valueToken = this.consume();
        if (valueToken.type === TokenType.INT_LIT) {
          attributeValue = parseInt(valueToken.lexeme, 10);
        } else if (valueToken.type === TokenType.IDENTIFIER) {
          attributeValue = valueToken.lexeme;
        } else {
          const { location } = valueToken;
          Diagnostics.report(ErrorCode.SYN_TOKEN_MISMATCH, location, {
            expected: "integer literal or identifier",
            found: tokenTypeToString(valueToken.type),
          });
        }
      } else if (attributeName === "group") {
        attributeValue = this.consume(TokenType.IDENTIFIER).lexeme;
        attributes[attributeName] = attributeValue;
      } else {
        attributes[attributeName] = null;
      }
    }

    const body = this.parseBlock();

    return {
      kind: "RuleDef",
      name: identifierToken.lexeme,
      attributes,
      body,
      location: ruleToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitRuleDef(this);
      },
    };
  }

  private isVarOrFuncDef(): boolean {
    const type = this.peek().type;
    return (type === TokenType.IDENTIFIER && this.peek(1).type === TokenType.IDENTIFIER) ||
           type === TokenType.PRIMITIVE ||
           type === TokenType.MUTABLE ||
           type === TokenType.EXTERN ||
           type === TokenType.CONST ||
           type === TokenType.STATIC;
  }

  private parseVarOrFuncDef(): VarDef | FuncDef {
    const location = this.peek().location;
    const modifiers: string[] = [];

    while ([TokenType.MUTABLE, TokenType.EXTERN, TokenType.CONST, TokenType.STATIC].includes(this.peek().type)) {
      modifiers.push(this.advance().lexeme);
    }

    const typeSpecifier = this.parseTypeSpecifier();

    const nameToken = this.consume(TokenType.IDENTIFIER);

    if (this.peek().type === TokenType.LPAREN) {
      // Function definition
      const params = this.parseParamList();
      const body = this.parseBlock();
      return {
        kind: "FuncDef",
        modifiers,
        returnType: typeSpecifier,
        name: nameToken.lexeme,
        params,
        body,
        location,
        accept<T>(visitor: Visitor<T>): T {
          return visitor.visitFuncDef(this);
        },
      };
    } else {
      // Variable definition
      let initializer: Expr | null = null;
      if (this.peek().type === TokenType.ASSIGN) {
        this.advance();
        initializer = this.parseExpr();
      }
      this.consume(TokenType.SEMI);
      return {
        kind: "VarDef",
        modifiers,
        type: typeSpecifier,
        name: nameToken.lexeme,
        initializer,
        location,
        accept<T>(visitor: Visitor<T>): T {
          return visitor.visitVarDef(this);
        },
      };
    }
  }

  private parseTypeSpecifier(): string {
    let typeSpecifier = "";
    let parensCount = 0;

    while (true) {
      if (this.peek().type === TokenType.PRIMITIVE || this.peek().type === TokenType.IDENTIFIER) {
        if (parensCount === 0 && typeSpecifier.length > 0) {
          break;
        } else {
          typeSpecifier += this.advance().lexeme;
        }
      } else if (this.peek().type === TokenType.LPAREN) {
        typeSpecifier += this.advance().lexeme;
        parensCount++;
      } else if (this.peek().type === TokenType.RPAREN && parensCount > 0) {
        typeSpecifier += this.advance().lexeme;
        parensCount--;
      } else {
        break;
      }
    }

    if (parensCount > 0) {
      const token = this.peek();
      Diagnostics.report(ErrorCode.SYN_TOKEN_MISMATCH, token.location, {
        expected: `${parensCount} more ')'`,
        found: tokenTypeToString(token.type),
      });
    }

    return typeSpecifier;
  }

  private parseParamList(): Param[] {
    const params: Param[] = [];
    this.consume(TokenType.LPAREN);

    if (this.peek().type === TokenType.PRIMITIVE && this.peek().lexeme === "void" && this.peek(1).type === TokenType.RPAREN) {
      this.advance();
      this.consume(TokenType.RPAREN);
      return params;
    }

    if (this.peek().type !== TokenType.RPAREN) {
      do {
        if (this.peek().type === TokenType.COMMA) {
          this.advance();
        }
        const paramType = this.parseTypeSpecifier();
        const paramNameToken = this.consume(TokenType.IDENTIFIER);
        let defaultValue: Expr | null = null;
        if (this.peek().type === TokenType.ASSIGN) {
          this.advance();
          defaultValue = this.parseExpr();
        }
        params.push({
          kind: "Param",
          type: paramType,
          name: paramNameToken.lexeme,
          defaultValue,
          location: paramNameToken.location,
          accept<T>(visitor: Visitor<T>): T {
            return visitor.visitParam(this);
          },
        });
      } while (this.peek().type === TokenType.COMMA);
    }

    this.consume(TokenType.RPAREN);
    return params;
  }

  private parseClassDef(): ClassDef {
    const classToken = this.consume(TokenType.CLASS);
    const nameToken = this.consume(TokenType.IDENTIFIER);
    this.consume(TokenType.LBRACE);

    const members: VarDef[] = [];
    while (!this.isAtEnd() && this.peek().type !== TokenType.RBRACE) {
      if (this.isVarOrFuncDef()) {
        const member = this.parseVarOrFuncDef();
        if (member.kind === "VarDef") {
          members.push(member);
        } else {
          Diagnostics.report(ErrorCode.SYN_TOKEN_MISMATCH, member.location, {
            expected: "variable declaration in class body",
            found: "function declaration",
          });
        }
      } else {
        Diagnostics.report(ErrorCode.SYN_TOKEN_MISMATCH, this.peek().location, {
          expected: "variable declaration or }",
          found: tokenTypeToString(this.peek().type),
        });
        this.advance();
      }
    }
  
    this.consume(TokenType.RBRACE);
    return {
      kind: "ClassDef",
      name: nameToken.lexeme,
      members,
      location: classToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitClassDef(this);
      },
    };
  }

  private parseIfStmt(): IfStmt {
    const ifToken = this.consume(TokenType.IF);
    this.consume(TokenType.LPAREN);
    const condition = this.parseExpr();
    this.consume(TokenType.RPAREN);
    const consequent = this.parseStmt();
    let alternate: Stmt | null = null;
    if (this.peek().type === TokenType.ELSE) {
      this.advance();
      alternate = this.parseStmt();
    }
    return {
      kind: "IfStmt",
      condition,
      consequent,
      alternate,
      location: ifToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitIfStmt(this);
      },
    };
  }

  private parseSwitchStmt(): SwitchStmt {
    const switchToken = this.consume(TokenType.SWITCH);
    this.consume(TokenType.LPAREN);
    const discriminant = this.parseExpr();
    this.consume(TokenType.RPAREN);
    this.consume(TokenType.LBRACE);
    
    const cases: CaseClause[] = [];
    
    while (!this.isAtEnd() && this.peek().type !== TokenType.RBRACE) {
      if (this.peek().type === TokenType.CASE) {
        cases.push(this.parseCaseClause());
      } else if (this.peek().type === TokenType.DEFAULT) {
        cases.push(this.parseDefaultCase());
      } else {
        Diagnostics.report(ErrorCode.SYN_TOKEN_MISMATCH, this.peek().location, {
          expected: "case, default, or }",
          found: tokenTypeToString(this.peek().type),
        });
        this.advance();
      }
    }
    
    this.consume(TokenType.RBRACE);
    return {
      kind: "SwitchStmt",
      discriminant,
      cases,
      location: switchToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitSwitchStmt(this);
      },
    };
  }

  private parseCaseClause(): CaseClause {
    const caseToken = this.consume(TokenType.CASE);
    const test = this.parseExpr();
    this.consume(TokenType.COLON);
    const consequent = this.parseCaseConsequent();
    
    return {
      kind: "CaseClause",
      test,
      consequent,
      location: caseToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitCaseClause(this);
      },
    };
  }

  private parseDefaultCase(): CaseClause {
    const defaultToken = this.consume(TokenType.DEFAULT);
    this.consume(TokenType.COLON);
    const consequent = this.parseCaseConsequent();
    
    return {
      kind: "CaseClause",
      test: null,
      consequent,
      location: defaultToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitCaseClause(this);
      },
    };
  }

  private parseCaseConsequent(): NonBlockStmt[] | Block {
    if (this.peek().type === TokenType.LBRACE) {
      return this.parseBlock();
    }
    
    const stmts: NonBlockStmt[] = [];
    while (
      !this.isAtEnd() &&
      this.peek().type !== TokenType.CASE &&
      this.peek().type !== TokenType.DEFAULT &&
      this.peek().type !== TokenType.RBRACE
    ) {
      stmts.push(this.parseNonBlockStmt());
    }
    
    return stmts;
  }

  private parseForStmt(): ForStmt {
    const forToken = this.consume(TokenType.FOR);
    this.consume(TokenType.LPAREN);

    let init: Expr | VarDef | null = null;
    if (this.peek().type !== TokenType.SEMI) {
      if (this.isVarOrFuncDef()) {
        const parsedInt = this.parseVarOrFuncDef();
        if (parsedInt.kind === "VarDef") {
          init = parsedInt;
        } else {
          Diagnostics.report(ErrorCode.SYN_TOKEN_MISMATCH, parsedInt.location, {
            expected: "variable declaration",
            found: "function declaration",
          });
        }
      } else {
        init = this.parseExpr();
      }
    }

    // Check for legacy for loop syntax
    if (this.peek().type === TokenType.SEMI) {
      const tokenAfterSemi = this.peek(1);
      const isLegacyDirection =
        tokenAfterSemi.type === TokenType.LT ||
        tokenAfterSemi.type === TokenType.GT ||
        tokenAfterSemi.type === TokenType.LTE ||
        tokenAfterSemi.type === TokenType.GTE;

      if (isLegacyDirection) {
        if (!init || init.kind === "VarDef") {
          Diagnostics.report(ErrorCode.SYN_TOKEN_MISMATCH, forToken.location, {
            expected: "assignment expression in legacy for loop",
            found: init ? "variable declaration" : "nothing",
          });
        }
        
        this.advance();
        const directionOp = this.advance();
        const rightExpr = this.parseExprBp(0);
        this.consume(TokenType.RPAREN);
        
        let leftExpr: Expr;
        if (init && init.kind === "BinaryExpr" && (init as BinaryExpr).operator === "=") {
          leftExpr = (init as BinaryExpr).left;
        } else {
          leftExpr = init as Expr;
        }
        
        const condition: BinaryExpr = {
          kind: "BinaryExpr",
          left: leftExpr,
          operator: directionOp.lexeme,
          right: rightExpr,
          location: directionOp.location,
          accept<T>(visitor: Visitor<T>): T {
            return visitor.visitBinaryExpr(this);
          },
        };
        
        const body = this.parseStmt();
        
        return {
          kind: "ForStmt",
          init,
          condition,
          update: null,
          body,
          isLegacy: true,
          location: forToken.location,
          accept<T>(visitor: Visitor<T>): T {
            return visitor.visitForStmt(this);
          },
        };
      }
    }

    // Standard for loop: consume semicolon after init if not VarDef
    if (!init || init.kind !== "VarDef") {
      this.consume(TokenType.SEMI);
    }

    const condition = this.peek().type !== TokenType.SEMI ? this.parseExprBp(0) : null;
    this.consume(TokenType.SEMI);

    const update = this.peek().type !== TokenType.RPAREN ? this.parseExprBp(0) : null;
    this.consume(TokenType.RPAREN);

    const body = this.parseStmt();

    return {
      kind: "ForStmt",
      init,
      condition,
      update,
      body,
      isLegacy: false,
      location: forToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitForStmt(this);
      },
    };
  }

  private parseWhileStmt(): WhileStmt {
    const whileToken = this.consume(TokenType.WHILE);
    this.consume(TokenType.LPAREN);
    const condition = this.parseExpr();
    this.consume(TokenType.RPAREN);
    const body = this.parseStmt();
    return {
      kind: "WhileStmt",
      condition,
      body,
      location: whileToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitWhileStmt(this);
      },
    };
  }

  private parseLabel(): Label {
    const labelToken = this.consume(TokenType.LABEL);
    const nameToken = this.consume(TokenType.IDENTIFIER);
    this.consume(TokenType.SEMI);
    return {
      kind: "Label",
      name: nameToken.lexeme,
      location: labelToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitLabel(this);
      },
    };
  }

  private parseGotoStmt(): GotoStmt {
    const gotoToken = this.consume(TokenType.GOTO);
    const labelToken = this.consume(TokenType.IDENTIFIER);
    this.consume(TokenType.SEMI);
    return {
      kind: "GotoStmt",
      label: labelToken.lexeme,
      location: gotoToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitGotoStmt(this);
      },
    };
  }

  private parseBreakStmt(): Break {
    const breakToken = this.consume(TokenType.BREAK);
    this.consume(TokenType.SEMI);
    return {
      kind: "Break",
      location: breakToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitBreak(this);
      },
    };
  }

  private parseContinueStmt(): Continue {
    const continueToken = this.consume(TokenType.CONTINUE);
    this.consume(TokenType.SEMI);
    return {
      kind: "Continue",
      location: continueToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitContinue(this);
      },
    };
  }

  private parseReturnStmt(): Return {
    const returnToken = this.consume(TokenType.RETURN);
    let argument: Expr | null = null;
    let isLegacy = false;
    if (this.peek().type === TokenType.SEMI) {
      isLegacy = true;
    } else if (this.peek().type === TokenType.LPAREN) {
      isLegacy = true;
      this.consume(TokenType.LPAREN);
      if (this.peek().type !== TokenType.RPAREN) {
        argument = this.parseExpr();
      }
      this.consume(TokenType.RPAREN);
    } else {
      argument = this.parseExpr();
    }
    this.consume(TokenType.SEMI);
    return {
      kind: "Return",
      argument,
      isLegacy,
      location: returnToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitReturn(this);
      },
    };
  }

  private parseBreakpointStmt(): Breakpoint {
    const breakpointToken = this.consume(TokenType.BREAKPOINT);
    this.consume(TokenType.SEMI);
    return {
      kind: "Breakpoint",
      location: breakpointToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitBreakpoint(this);
      },
    };
  }

  private prefixBindingPower(type: TokenType): number | null {
    switch (type) {
      case TokenType.BANG:
      case TokenType.BIT_NOT:
      case TokenType.MINUS:
      case TokenType.INCR:
      case TokenType.DECR:
        return 19;
      default:
        return null;
    }
  }

  private postfixBindingPower(type: TokenType): number | null {
    switch (type) {
      case TokenType.INCR:
      case TokenType.DECR:
        return 21;
      case TokenType.LSQUARE:
        return 21;
      default:
        return null;
    }
  }

  private infixBindingPower(type: TokenType): [number, number] | null {
    switch (type) {
      case TokenType.ASSIGN:
      case TokenType.PLUS_ASSIGN:
      case TokenType.MINUS_ASSIGN:
      case TokenType.STAR_ASSIGN:
      case TokenType.SLASH_ASSIGN:
      case TokenType.PERCENT_ASSIGN:
      case TokenType.AND_ASSIGN:
      case TokenType.OR_ASSIGN:
      case TokenType.XOR_ASSIGN:
      case TokenType.LSHIFT_ASSIGN:
      case TokenType.RSHIFT_ASSIGN:
        return [2, 1];
      
      case TokenType.QUESTION:
        return [4, 3];
      
      case TokenType.OR:
        return [5, 6];
      
      case TokenType.AND:
        return [7, 8];
      
      case TokenType.BIT_OR:
        return [9, 10];
      
      case TokenType.BIT_XOR:
        return [11, 12];
      
      case TokenType.BIT_AND:
        return [13, 14];
      
      case TokenType.EQ:
      case TokenType.NEQ:
        return [15, 16];
      
      case TokenType.LT:
      case TokenType.LTE:
      case TokenType.GT:
      case TokenType.GTE:
        return [17, 18];
      
      case TokenType.LSHIFT:
      case TokenType.RSHIFT:
        return [19, 20];
      
      case TokenType.PLUS:
      case TokenType.MINUS:
        return [21, 22];
      
      case TokenType.STAR:
      case TokenType.SLASH:
      case TokenType.PERCENT:
        return [23, 24];
      
      case TokenType.DOT:
        return [27, 28];
      
      case TokenType.LPAREN:
        return [27, 28];
      
      default:
        return null;
    }
  }

  public parseExpr(minBp = 0): Expr {
    return this.parseExprBp(minBp);
  }

  private parseExprBp(minBp: number): Expr {
    let lhs = this.parsePrefixExpr();

    // Main Pratt parsing loop
    while (true) {
      const token = this.peek();
      
      if (token.type === TokenType.EOF || token.type === TokenType.SEMI) {
        break;
      }

      const postfixBp = this.postfixBindingPower(token.type);
      if (postfixBp !== null) {
        if (postfixBp < minBp) {
          break;
        }

        this.advance();

        if (token.type === TokenType.LSQUARE) {
          const index = this.parseExprBp(0);
          this.consume(TokenType.RSQUARE);
          lhs = {
            kind: "MemberExpr",
            object: lhs,
            property: index,
            location: token.location,
          } as MemberExpr;
        } else {
          lhs = {
            kind: "UnaryExpr",
            operator: token.lexeme,
            operand: lhs,
            prefix: false,
            location: token.location,
            accept<T>(visitor: Visitor<T>): T {
              return visitor.visitUnaryExpr(this);
            },
          } as UnaryExpr;
        }
        continue;
      }

      const infixBp = this.infixBindingPower(token.type);
      if (infixBp !== null) {
        const [lBp, rBp] = infixBp;
        if (lBp < minBp) {
          break;
        }

        this.advance();

        if (token.type === TokenType.QUESTION) {
          const consequent = this.parseExprBp(0);
          this.consume(TokenType.COLON);
          const alternate = this.parseExprBp(rBp);
          lhs = {
            kind: "TernaryExpr",
            condition: lhs,
            consequent,
            alternate,
            location: token.location,
            accept<T>(visitor: Visitor<T>): T {
              return visitor.visitTernaryExpr(this);
            },
          } as TernaryExpr;
        } else if (token.type === TokenType.LPAREN) {
          const args: Expr[] = [];
          if (this.peek().type !== TokenType.RPAREN) {
            do {
              if (this.peek().type === TokenType.COMMA) {
                this.advance();
              }
              args.push(this.parseExprBp(0));
            } while (this.peek().type === TokenType.COMMA);
          }
          this.consume(TokenType.RPAREN);
          lhs = {
            kind: "CallExpr",
            callee: lhs,
            args,
            location: token.location,
            accept<T>(visitor: Visitor<T>): T {
              return visitor.visitCallExpr(this);
            },
          } as CallExpr;
        } else if (token.type === TokenType.DOT) {
          const property = this.consume(TokenType.IDENTIFIER);
          lhs = {
            kind: "MemberExpr",
            object: lhs,
            property: {
              kind: "Identifier",
              name: property.lexeme,
              location: property.location,
              accept<T>(visitor: Visitor<T>): T {
                return visitor.visitIdentifier(this);
              },
            } as Identifier,
            location: token.location,
            accept<T>(visitor: Visitor<T>): T {
              return visitor.visitMemberExpr(this);
            },
          } as MemberExpr;
        } else {
          const rhs = this.parseExprBp(rBp);
          lhs = {
            kind: "BinaryExpr",
            left: lhs,
            operator: token.lexeme,
            right: rhs,
            location: token.location,
            accept<T>(visitor: Visitor<T>): T {
              return visitor.visitBinaryExpr(this);
            },
          } as BinaryExpr;
        }
        continue;
      }

      // Stop if no matching op
      break;
    }

    return lhs;
  }

  private parsePrefixExpr(): Expr {
    const token = this.peek();

    const prefixBp = this.prefixBindingPower(token.type);
    if (prefixBp !== null) {
      const operator = this.advance();
      const operand = this.parseExprBp(prefixBp);
      return {
        kind: "UnaryExpr",
        operator: operator.lexeme,
        operand,
        prefix: true,
        location: operator.location,
        accept<T>(visitor: Visitor<T>): T {
          return visitor.visitUnaryExpr(this);
        },
      } as UnaryExpr;
    }

    return this.parsePrimaryExpr();
  }

  private parsePrimaryExpr(): Expr {
    const token = this.peek();

    switch (token.type) {
      case TokenType.IDENTIFIER: {
        const idToken = this.advance();
        return {
          kind: "Identifier",
          name: idToken.lexeme,
          location: idToken.location,
          accept<T>(visitor: Visitor<T>): T {
            return visitor.visitIdentifier(this);
          },
        } as Identifier;
      }

      case TokenType.INT_LIT: {
        const intToken = this.advance();
        return {
          kind: "IntLiteral",
          value: parseInt(intToken.lexeme, 10),
          location: intToken.location,
          accept<T>(visitor: Visitor<T>): T {
            return visitor.visitIntLiteral(this);
          },
        } as IntLiteral;
      }

      case TokenType.FLOAT_LIT: {
        const floatToken = this.advance();
        return {
          kind: "FloatLiteral",
          value: parseFloat(floatToken.lexeme),
          location: floatToken.location,
          accept<T>(visitor: Visitor<T>): T {
            return visitor.visitFloatLiteral(this);
          },
        } as FloatLiteral;
      }

      case TokenType.STRING_LIT: {
        const stringToken = this.advance();
        return {
          kind: "StringLiteral",
          value: stringToken.lexeme,
          location: stringToken.location,
          accept<T>(visitor: Visitor<T>): T {
            return visitor.visitStringLiteral(this);
          },
        } as StringLiteral;
      }

      case TokenType.BOOL_LIT: {
        const boolToken = this.advance();
        return {
          kind: "BoolLiteral",
          value: boolToken.lexeme === "true",
          location: boolToken.location,
          accept<T>(visitor: Visitor<T>): T {
            return visitor.visitBoolLiteral(this);
          },
        } as BoolLiteral;
      }

      case TokenType.LPAREN: {
        this.advance();
        const expr = this.parseExprBp(0);
        this.consume(TokenType.RPAREN);
        return expr;
      }

      case TokenType.LSQUARE: {
        return this.parseLambdaExpr();
      }

      default: {
        Diagnostics.report(ErrorCode.SYN_TOKEN_MISMATCH, token.location, {
          expected: "expression",
          found: tokenTypeToString(token.type),
        });
        this.advance();
        return {
          kind: "Error",
          location: token.location,
          accept<T>(visitor: Visitor<T>): T {
            return visitor.visitError(this);
          },
        } as ErrorNode;
      }
    }
  }

  private parseLambdaExpr(): LambdaExpr {
    const lsquareToken = this.consume(TokenType.LSQUARE);
    
    const captureList: Identifier[] = [];
    if (this.peek().type !== TokenType.RSQUARE) {
      do {
        if (this.peek().type === TokenType.COMMA) {
          this.advance();
        }
        const idToken = this.consume(TokenType.IDENTIFIER);
        captureList.push({
          kind: "Identifier",
          name: idToken.lexeme,
          location: idToken.location,
          accept<T>(visitor: Visitor<T>): T {
            return visitor.visitIdentifier(this);
          },
        } as Identifier);
      } while (this.peek().type === TokenType.COMMA);
    }
    this.consume(TokenType.RSQUARE);

    const params = this.parseParamList();

    this.consume(TokenType.ARROW);
    const returnType = this.parseTypeSpecifier();

    const body = this.parseBlock();

    return {
      kind: "LambdaExpr",
      captureList,
      params,
      returnType,
      body,
      location: lsquareToken.location,
      accept<T>(visitor: Visitor<T>): T {
        return visitor.visitLambdaExpr(this);
      },
    } as LambdaExpr;
  }

  private isAtEnd(): boolean {
    return this.pos >= this.tokens.length || this.peek().type === TokenType.EOF;
  }

  private peek(ahead = 0): Token {
    const index = this.pos + ahead;
    if (index >= this.tokens.length) {
      return this.tokens[this.tokens.length - 1];
    }
    return this.tokens[index];
  }

  private advance(): Token {
    if (!this.isAtEnd()) {
      return this.tokens[this.pos++];
    }
    return this.tokens[this.tokens.length - 1];
  }

  private consume(expected?: TokenType): Token {
    const token = this.peek();

    if (expected && token.type !== expected) {
      const { location } = token;
      Diagnostics.report(ErrorCode.SYN_TOKEN_MISMATCH, location, {
        expected: tokenTypeToString(expected),
        found: tokenTypeToString(token.type),
      });

      this.sync();
      return { type: expected, lexeme: "", location };
    }

    return this.advance();
  }

  private sync(): void {
    while (!this.isAtEnd()) {
      if (this.peek().type === TokenType.SEMI) {
        this.advance();
        return;
      }

      switch (this.peek().type) {
        case TokenType.INCLUDE:
        case TokenType.CLASS:
        case TokenType.RULE:
        case TokenType.IF:
        case TokenType.WHILE:
        case TokenType.FOR:
        case TokenType.RETURN:
        case TokenType.SWITCH:
        case TokenType.BREAK:
        case TokenType.CONTINUE:
        case TokenType.LBRACE:
        case TokenType.PRIMITIVE:
        case TokenType.MUTABLE:
        case TokenType.EXTERN:
        case TokenType.CONST:
        case TokenType.STATIC:
          return;
      }

      this.advance();
    }
  }
}
