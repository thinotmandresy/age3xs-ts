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

export interface Visitor<T> {
  visitError(node: ErrorNode): T;
  visitProgram(node: Program): T;
  visitInclude(node: Include): T;
  visitBlock(node: Block): T;
  visitRuleDef(node: RuleDef): T;
  visitVarDef(node: VarDef): T;
  visitFuncDef(node: FuncDef): T;
  visitParam(node: Param): T;
  visitClassDef(node: ClassDef): T;
  visitIfStmt(node: IfStmt): T;
  visitSwitchStmt(node: SwitchStmt): T;
  visitCaseClause(node: CaseClause): T;
  visitForStmt(node: ForStmt): T;
  visitWhileStmt(node: WhileStmt): T;
  visitLabel(node: Label): T;
  visitGotoStmt(node: GotoStmt): T;
  visitBreak(node: Break): T;
  visitContinue(node: Continue): T;
  visitReturn(node: Return): T;
  visitBreakpoint(node: Breakpoint): T;
  visitBinaryExpr(node: BinaryExpr): T;
  visitUnaryExpr(node: UnaryExpr): T;
  visitTernaryExpr(node: TernaryExpr): T;
  visitCallExpr(node: CallExpr): T;
  visitMemberExpr(node: MemberExpr): T;
  visitLambdaExpr(node: LambdaExpr): T;
  visitIdentifier(node: Identifier): T;
  visitBoolLiteral(node: BoolLiteral): T;
  visitIntLiteral(node: IntLiteral): T;
  visitFloatLiteral(node: FloatLiteral): T;
  visitStringLiteral(node: StringLiteral): T;
  visitExprStmt(node: ExprStmt): T;
}
