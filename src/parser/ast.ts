import { SourceLocation } from "@/lexer/token.ts";

export type NodeKind =
  | "Error"
  | "Program"
  | "Include";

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
