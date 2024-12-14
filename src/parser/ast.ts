import { SourceLocation } from "@/lexer/token.ts";
import { Visitor } from "@/analyzer/visitors/visitor.ts";
import type { SymbolTable } from "@/analyzer/symbol.ts";

export type NodeKind =
  | "Error"
  | "Program"
  | "Include"
  | "Block"
  | "RuleDef"
  | "VarDef"
  | "FuncDef"
  | "Param"
  | "ClassDef"
  | "IfStmt"
  | "SwitchStmt"
  | "CaseClause"
  | "ForStmt"
  | "WhileStmt"
  | "Label"
  | "GotoStmt"
  | "Break"
  | "Continue"
  | "Return"
  | "Breakpoint"
  // Expressions
  | "BinaryExpr"
  | "UnaryExpr"
  | "TernaryExpr"
  | "CallExpr"
  | "MemberExpr"
  | "LambdaExpr"
  | "Identifier"
  | "BoolLiteral"
  | "IntLiteral"
  | "FloatLiteral"
  | "StringLiteral"
  | "ExprStmt";

export type Modifier = "mutable" | "extern" | "static" | "const";

export interface Stmt {
  kind: NodeKind;
  location: SourceLocation;
  accept<T>(visitor: Visitor<T>): T;
}

export interface ErrorNode extends Stmt {
  kind: "Error";
}

export interface Program extends Stmt {
  kind: "Program";
  stmts: Stmt[];
  scope?: SymbolTable;
}

export interface Include extends Stmt {
  kind: "Include";
  path: string;
}

export interface Block extends Stmt {
  kind: "Block";
  stmts: Stmt[];
}

export type NonBlockStmt = Exclude<Stmt, Block>;

export interface RuleDef extends Stmt {
  kind: "RuleDef";
  name: string;
  attributes: Record<string, string | number | null>;
  body: Block;
  scope?: SymbolTable;
}

export interface VarDef extends Stmt {
  kind: "VarDef";
  modifiers: Modifier[];
  type: string;
  name: string;
  initializer: Expr | null;
}

export interface FuncDef extends Stmt {
  kind: "FuncDef";
  modifiers: Modifier[];
  returnType: string;
  name: string;
  params: Param[];
  body: Block;
  scope?: SymbolTable;
}

export interface Param extends Stmt {
  kind: "Param";
  type: string;
  name: string;
  defaultValue: Expr | null;
}

export interface ClassDef extends Stmt {
  kind: "ClassDef";
  name: string;
  members: VarDef[];
}

export interface IfStmt extends Stmt {
  kind: "IfStmt";
  condition: Expr;
  consequent: Stmt;
  alternate: Stmt | null;
}

export interface SwitchStmt extends Stmt {
  kind: "SwitchStmt";
  discriminant: Expr;
  cases: CaseClause[];
}

export interface CaseClause extends Stmt {
  kind: "CaseClause";
  test: Expr | null;
  consequent: NonBlockStmt[] | Block | null;
}

export interface ForStmt extends Stmt {
  kind: "ForStmt";
  init: Expr | VarDef | null;
  condition: Expr | null;
  update: Expr | null;
  body: Stmt;
  isLegacy: boolean;
}

export interface WhileStmt extends Stmt {
  kind: "WhileStmt";
  condition: Expr;
  body: Stmt;
}

export interface Label extends Stmt {
  kind: "Label";
  name: string;
}

export interface GotoStmt extends Stmt {
  kind: "GotoStmt";
  label: string;
}

export interface Break extends Stmt {
  kind: "Break";
}

export interface Continue extends Stmt {
  kind: "Continue";
}

export interface Return extends Stmt {
  kind: "Return";
  argument: Expr | null;
  isLegacy: boolean;
}

export interface Breakpoint extends Stmt {
  kind: "Breakpoint";
}

// Expressions

export interface Expr extends Stmt {}

export interface BinaryExpr extends Expr {
  kind: "BinaryExpr";
  left: Expr;
  operator: string;
  right: Expr;
}

export interface UnaryExpr extends Expr {
  kind: "UnaryExpr";
  operator: string;
  operand: Expr;
  prefix: boolean;
}

export interface TernaryExpr extends Expr {
  kind: "TernaryExpr";
  condition: Expr;
  consequent: Expr;
  alternate: Expr;
}

export interface CallExpr extends Expr {
  kind: "CallExpr";
  callee: Expr;
  args: Expr[];
}

export interface MemberExpr extends Expr {
  kind: "MemberExpr";
  object: Expr;
  property: Expr;
}

export interface LambdaExpr extends Expr {
  kind: "LambdaExpr";
  captureList: Identifier[];
  params: Param[];
  returnType: string;
  body: Block;
}

export interface Identifier extends Expr {
  kind: "Identifier";
  name: string;
}

export interface BoolLiteral extends Expr {
  kind: "BoolLiteral";
  value: boolean;
}

export interface IntLiteral extends Expr {
  kind: "IntLiteral";
  value: number;
}

export interface FloatLiteral extends Expr {
  kind: "FloatLiteral";
  value: number;
}

export interface StringLiteral extends Expr {
  kind: "StringLiteral";
  value: string;
}

export interface ExprStmt extends Stmt {
  kind: "ExprStmt";
  expr: Expr;
}
