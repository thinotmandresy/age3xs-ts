import { BaseVisitor } from "./base_visitor.ts";
import { SymbolTable, FunctionSymbol } from "@/analyzer/symbol.ts";
import { Diagnostics } from "@/diagnostics/diagnostics.ts";
import { ErrorCode } from "@/diagnostics/errors.ts";
import type {
  Block,
  BoolLiteral,
  Break,
  Breakpoint,
  CallExpr,
  CaseClause,
  ClassDef,
  Continue,
  ErrorNode,
  FloatLiteral,
  ForStmt,
  FuncDef,
  GotoStmt,
  Identifier,
  IfStmt,
  Include,
  IntLiteral,
  Label,
  LambdaExpr,
  Param,
  Program,
  Return,
  RuleDef,
  StringLiteral,
  SwitchStmt,
  VarDef,
  WhileStmt,
} from "@/parser/ast.ts";

export class CallChecker extends BaseVisitor<void> {
  private currentScope: SymbolTable | null = null;

  constructor() {
    super();
  }

  protected defaultResult(): void {
    return;
  }

  override visitError(_node: ErrorNode): void {
    return;
  }

  override visitProgram(node: Program): void {
    this.currentScope = node.scope ?? null;
    for (const stmt of node.stmts) {
      this.visit(stmt);
    }
  }

  override visitInclude(_node: Include): void {
    return;
  }

  override visitBlock(node: Block): void {
    for (const stmt of node.stmts) {
      this.visit(stmt);
    }
  }

  override visitVarDef(node: VarDef): void {
    if (node.initializer) {
      this.visit(node.initializer);
    }
  }

  override visitFuncDef(node: FuncDef): void {
    const prevScope = this.currentScope;
    this.currentScope = node.scope ?? null;

    for (const param of node.params) {
      this.visit(param);
    }
    this.visit(node.body);

    this.currentScope = prevScope;
  }

  override visitParam(node: Param): void {
    if (node.defaultValue) {
      this.visit(node.defaultValue);
    }
  }

  override visitClassDef(node: ClassDef): void {
    for (const member of node.members) {
      this.visit(member);
    }
  }

  override visitIfStmt(node: IfStmt): void {
    this.visit(node.condition);
    this.visit(node.consequent);
    if (node.alternate) {
      this.visit(node.alternate);
    }
  }

  override visitSwitchStmt(node: SwitchStmt): void {
    this.visit(node.discriminant);
    for (const caseClause of node.cases) {
      this.visit(caseClause);
    }
  }

  override visitCaseClause(node: CaseClause): void {
    if (node.test) {
      this.visit(node.test);
    }
    if (node.consequent) {
      if (node.consequent instanceof Array) {
        for (const stmt of node.consequent) {
          this.visit(stmt);
        }
      } else {
        this.visit(node.consequent);
      }
    }
  }

  override visitForStmt(node: ForStmt): void {
    if (node.init) {
      this.visit(node.init);
    }
    if (node.condition) {
      this.visit(node.condition);
    }
    if (node.update) {
      this.visit(node.update);
    }
    this.visit(node.body);
  }

  override visitWhileStmt(node: WhileStmt): void {
    this.visit(node.condition);
    this.visit(node.body);
  }

  override visitRuleDef(node: RuleDef): void {
    const prevScope = this.currentScope;
    this.currentScope = node.scope ?? null;

    this.visit(node.body);

    this.currentScope = prevScope;
  }

  override visitLabel(_node: Label): void {
    return;
  }

  override visitGotoStmt(_node: GotoStmt): void {
    return;
  }

  override visitBreak(_node: Break): void {
    return;
  }

  override visitContinue(_node: Continue): void {
    return;
  }

  override visitReturn(node: Return): void {
    if (node.argument) {
      this.visit(node.argument);
    }
  }

  override visitBreakpoint(_node: Breakpoint): void {
    return;
  }

  override visitCallExpr(node: CallExpr): void {
    this.visit(node.callee);

    for (const arg of node.args) {
      this.visit(arg);
    }

    if (node.callee.kind === "Identifier") {
      const callee = node.callee as Identifier;
      const symbol = this.currentScope?.lookup(callee.name);
      
      if (symbol) {
        if (symbol.kind === "function") {
          const funcSymbol = symbol as FunctionSymbol;
          const paramCount = funcSymbol.parameters.length;
          const argCount = node.args.length;
          
          if (argCount > paramCount) {
            Diagnostics.report(ErrorCode.SEM_TOO_MANY_ARGUMENTS, node.location, {
              name: symbol.name,
              expected: paramCount.toString(),
              received: argCount.toString(),
            });
          }
        } else if (symbol.kind === "rule") {
          if (node.args.length > 0) {
            Diagnostics.report(ErrorCode.SEM_RULE_NOT_CALLABLE, node.location, {
              name: symbol.name,
            });
          }
        }
      }
    }
  }

  override visitLambdaExpr(node: LambdaExpr): void {
    for (const param of node.params) {
      this.visit(param);
    }
    this.visit(node.body);
  }

  override visitIdentifier(_node: Identifier): void {
    return;
  }

  override visitBoolLiteral(_node: BoolLiteral): void {
    return;
  }

  override visitIntLiteral(_node: IntLiteral): void {
    return;
  }

  override visitFloatLiteral(_node: FloatLiteral): void {
    return;
  }

  override visitStringLiteral(_node: StringLiteral): void {
    return;
  }
}
