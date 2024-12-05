import { SourceLocation } from "@/lexer/token.ts";

export type NodeKind =
  | "Error"
  | "Program"
  | "Include"
  | "Block"
  | "RuleDef";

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
