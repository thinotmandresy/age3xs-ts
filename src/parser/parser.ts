import * as path from "@std/path";
import { Diagnostics } from "@/diagnostics/diagnostics.ts";
import { ErrorCode } from "@/diagnostics/errors.ts";
import { Block, ErrorNode, Include, Program, RuleDef, Stmt } from "./ast.ts";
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
    try {
      switch (this.peek().type) {
        case TokenType.INCLUDE: return this.parseInclude();
        case TokenType.LBRACE:  return this.parseBlock();
        case TokenType.RULE:    return this.parseRuleDef();
        default: break;
      }
    } catch (_error) {
      const { location } = this.peek();
      return {
        kind: "Error",
        location,
      } as ErrorNode;
    }

    // TODO expr
    return {
      kind: "Error",
      location: this.peek().location,
    } as ErrorNode;
  }

  private parseInclude(): Include {
    const includeToken = this.consume(TokenType.INCLUDE);
    const pathToken = this.consume(TokenType.STRING_LIT);
    this.consume(TokenType.SEMI);

    return {
      kind: "Include",
      path: pathToken.lexeme,
      location: includeToken.location,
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
    };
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
    };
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
