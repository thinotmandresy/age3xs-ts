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

export interface StmtBase {
  kind: NodeKind;
  location: SourceLocation;
  accept<T>(visitor: Visitor<T>): T;
}

export interface ErrorNode extends StmtBase {
  kind: "Error";
}

export interface Program extends StmtBase {
  kind: "Program";
  stmts: Stmt[];
  scope?: SymbolTable;
}

export interface Include extends StmtBase {
  kind: "Include";
  path: string;
}

export interface Block extends StmtBase {
  kind: "Block";
  stmts: Stmt[];
}

export interface RuleDef extends StmtBase {
  kind: "RuleDef";
  name: string;
  attributes: Record<string, string | number | null>;
  body: Block;
  scope?: SymbolTable;
}

export interface VarDef extends StmtBase {
  kind: "VarDef";
  modifiers: Modifier[];
  type: string;
  name: string;
  initializer: Expr | null;
}

export interface FuncDef extends StmtBase {
  kind: "FuncDef";
  modifiers: Modifier[];
  returnType: string;
  name: string;
  params: Param[];
  body: Block;
  scope?: SymbolTable;
}

export interface Param extends StmtBase {
  kind: "Param";
  type: string;
  name: string;
  defaultValue: Expr | null;
}

export interface ClassDef extends StmtBase {
  kind: "ClassDef";
  name: string;
  members: VarDef[];
}

export interface IfStmt extends StmtBase {
  kind: "IfStmt";
  condition: Expr;
  consequent: Stmt;
  alternate: Stmt | null;
}

export interface SwitchStmt extends StmtBase {
  kind: "SwitchStmt";
  discriminant: Expr;
  cases: CaseClause[];
}

export interface CaseClause extends StmtBase {
  kind: "CaseClause";
  test: Expr | null;
  consequent: NonBlockStmt[] | Block | null;
}

export interface ForStmt extends StmtBase {
  kind: "ForStmt";
  init: Expr | VarDef | null;
  condition: Expr | null;
  update: Expr | null;
  body: Stmt;
  isLegacy: boolean;
}

export interface WhileStmt extends StmtBase {
  kind: "WhileStmt";
  condition: Expr;
  body: Stmt;
}

export interface Label extends StmtBase {
  kind: "Label";
  name: string;
}

export interface GotoStmt extends StmtBase {
  kind: "GotoStmt";
  label: string;
}

export interface Break extends StmtBase {
  kind: "Break";
}

export interface Continue extends StmtBase {
  kind: "Continue";
}

export interface Return extends StmtBase {
  kind: "Return";
  argument: Expr | null;
  isLegacy: boolean;
}

export interface Breakpoint extends StmtBase {
  kind: "Breakpoint";
}

// Expressions

export interface BinaryExpr extends StmtBase {
  kind: "BinaryExpr";
  left: Expr;
  operator: string;
  right: Expr;
}

export interface UnaryExpr extends StmtBase {
  kind: "UnaryExpr";
  operator: string;
  operand: Expr;
  prefix: boolean;
}

export interface TernaryExpr extends StmtBase {
  kind: "TernaryExpr";
  condition: Expr;
  consequent: Expr;
  alternate: Expr;
}

export interface CallExpr extends StmtBase {
  kind: "CallExpr";
  callee: Expr;
  args: Expr[];
}

export interface MemberExpr extends StmtBase {
  kind: "MemberExpr";
  object: Expr;
  property: Expr;
}

export interface LambdaExpr extends StmtBase {
  kind: "LambdaExpr";
  captureList: Identifier[];
  params: Param[];
  returnType: string;
  body: Block;
}

export interface Identifier extends StmtBase {
  kind: "Identifier";
  name: string;
}

export interface BoolLiteral extends StmtBase {
  kind: "BoolLiteral";
  value: boolean;
}

export interface IntLiteral extends StmtBase {
  kind: "IntLiteral";
  value: number;
}

export interface FloatLiteral extends StmtBase {
  kind: "FloatLiteral";
  value: number;
}

export interface StringLiteral extends StmtBase {
  kind: "StringLiteral";
  value: string;
}

export interface ExprStmt extends StmtBase {
  kind: "ExprStmt";
  expr: Expr;
}

export type Expr =
  | ErrorNode
  | BinaryExpr
  | UnaryExpr
  | TernaryExpr
  | CallExpr
  | MemberExpr
  | LambdaExpr
  | Identifier
  | BoolLiteral
  | IntLiteral
  | FloatLiteral
  | StringLiteral;

export type Stmt =
  | ErrorNode
  | Program
  | Include
  | Block
  | RuleDef
  | VarDef
  | FuncDef
  | Param
  | ClassDef
  | IfStmt
  | SwitchStmt
  | CaseClause
  | ForStmt
  | WhileStmt
  | Label
  | GotoStmt
  | Break
  | Continue
  | Return
  | Breakpoint
  | Expr
  | ExprStmt;

export type NonBlockStmt = Exclude<Stmt, Block>;
