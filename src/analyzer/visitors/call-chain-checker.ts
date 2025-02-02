import { BaseVisitor } from "@/analyzer/visitors/base_visitor.ts";
import { Diagnostics } from "@/diagnostics/diagnostics.ts";
import { ErrorCode } from "@/diagnostics/errors.ts";
import type {
  BinaryExpr,
  Block,
  BoolLiteral,
  Break,
  Breakpoint,
  CallExpr,
  CaseClause,
  ClassDef,
  Continue,
  ErrorNode,
  ExprStmt,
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
  MemberExpr,
  Param,
  Program,
  Return,
  RuleDef,
  StringLiteral,
  SwitchStmt,
  TernaryExpr,
  UnaryExpr,
  VarDef,
  WhileStmt,
} from "@/parser/ast.ts";

export class CallChainChecker extends BaseVisitor<void> {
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
    const mainSymbol = node.scope?.lookup("main");

    if (!mainSymbol || mainSymbol.kind !== "function") {
      Diagnostics.report(ErrorCode.SEM_MISSING_MAIN, node.location, {});
    }

    // TODO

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

  override visitVarDef(_node: VarDef): void {
    return;
  }

  override visitFuncDef(_node: FuncDef): void {
    return;
  }

  override visitParam(_node: Param): void {
    return;
  }

  override visitClassDef(_node: ClassDef): void {
    return;
  }

  override visitRuleDef(_node: RuleDef): void {
    return;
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

  override visitReturn(_node: Return): void {
    return;
  }

  override visitBreakpoint(_node: Breakpoint): void {
    return;
  }

  override visitIfStmt(_node: IfStmt): void {
    return;
  }

  override visitSwitchStmt(_node: SwitchStmt): void {
    return;
  }

  override visitCaseClause(_node: CaseClause): void {
    return;
  }

  override visitForStmt(_node: ForStmt): void {
    return;
  }

  override visitWhileStmt(_node: WhileStmt): void {
    return;
  }

  override visitBinaryExpr(_node: BinaryExpr): void {
    return;
  }

  override visitUnaryExpr(_node: UnaryExpr): void {
    return;
  }

  override visitTernaryExpr(_node: TernaryExpr): void {
    return;
  }

  override visitCallExpr(_node: CallExpr): void {
    return;
  }

  override visitMemberExpr(_node: MemberExpr): void {
    return;
  }

  override visitLambdaExpr(_node: LambdaExpr): void {
    return;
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

  override visitExprStmt(_node: ExprStmt): void {
    return;
  }
}
