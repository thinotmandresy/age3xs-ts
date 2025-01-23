import { BaseVisitor } from "@/analyzer/visitors/base_visitor.ts";
import { SymbolTable } from "@/analyzer/symbol.ts";
import { Diagnostics } from "@/diagnostics/diagnostics.ts";
import { ErrorCode } from "@/diagnostics/errors.ts";
import type {
  Block,
  BoolLiteral,
  Break,
  Breakpoint,
  ClassDef,
  Continue,
  ErrorNode,
  FloatLiteral,
  FuncDef,
  GotoStmt,
  Identifier,
  Include,
  IntLiteral,
  Label,
  LambdaExpr,
  Param,
  Program,
  RuleDef,
  StringLiteral,
  VarDef,
} from "@/parser/ast.ts";

export class GotoChecker extends BaseVisitor<void> {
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

  override visitRuleDef(node: RuleDef): void {
    const prevScope = this.currentScope;
    this.currentScope = node.scope ?? null;

    this.visit(node.body);

    this.currentScope = prevScope;
  }

  override visitLabel(node: Label): void {
    if (!this.currentScope || this.currentScope.parent === null) {
      Diagnostics.report(ErrorCode.SEM_LABEL_AT_TOP_LEVEL, node.location, {
        name: node.name,
      });
    }
  }

  override visitGotoStmt(node: GotoStmt): void {
    if (!this.currentScope || this.currentScope.parent === null) {
      Diagnostics.report(ErrorCode.SEM_GOTO_AT_TOP_LEVEL, node.location, {
        label: node.label,
      });
      return;
    }

    const symbol = this.currentScope.lookup(node.label);
    if (!symbol) {
      Diagnostics.report(ErrorCode.SEM_UNDEFINED_LABEL, node.location, {
        label: node.label,
      });
    } else if (symbol.kind !== "label") {
      Diagnostics.report(ErrorCode.SEM_NOT_A_LABEL, node.location, {
        name: node.label,
        kind: symbol.kind,
      });
    }
  }

  override visitBreak(_node: Break): void {
    return;
  }

  override visitContinue(_node: Continue): void {
    return;
  }

  override visitBreakpoint(_node: Breakpoint): void {
    return;
  }

  override visitLambdaExpr(node: LambdaExpr): void {
    for (const capture of node.captureList) {
      this.visit(capture);
    }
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
