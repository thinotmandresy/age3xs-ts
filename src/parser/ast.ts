import { SourceLocation } from "@/lexer/token.ts";

export type NodeKind =
  | "Error"
  | "Program"
  | "Include"
  | "Block"
  | "RuleDef"
  // Expressions
  | "BinaryExpr"
  | "UnaryExpr"
  | "TernaryExpr"
  | "CallExpr"
  | "MemberExpr"
  | "Identifier"
  | "BoolLiteral"
  | "IntLiteral"
  | "FloatLiteral"
  | "StringLiteral"
  | "ExprStmt";

export interface Stmt {
  kind: NodeKind;
  location: SourceLocation;
}

export interface ErrorNode extends Stmt {
  kind: "Error";
}

export interface Program extends Stmt {
  kind: "Program";
  stmts: Stmt[];
}

export interface Include extends Stmt {
  kind: "Include";
  path: string;
}

export interface Block extends Stmt {
  kind: "Block";
  stmts: Stmt[];
}

export interface RuleDef extends Stmt {
  kind: "RuleDef";
  name: string;
  attributes: Record<string, string | number | null>;
  body: Block;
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
