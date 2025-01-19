export type NodeKind = "primitive" | "array" | "ref" | "handle";

export interface ASTNode {
  kind: NodeKind;
}

export interface PrimitiveTypeNode extends ASTNode {
  kind: "primitive";
  name: string;
}

export interface ArrayTypeNode extends ASTNode {
  kind: "array";
  elementType: ASTNode;
}

export interface RefTypeNode extends ASTNode {
  kind: "ref";
  symbolKind: "rule" | "function";
}

export interface RefRuleTypeNode extends RefTypeNode {
  symbolKind: "rule";
}

export interface RefFunctionTypeNode extends RefTypeNode {
  symbolKind: "function";
  params: ASTNode[];
  returnType: ASTNode;
}

export interface HandleTypeNode extends ASTNode {
  kind: "handle";
  name: string;
}

export interface ParamNode {
  type: ASTNode;
  name: string;
}

export interface FuncDefNode {
  returnType: ASTNode;
  name: string;
  params: ParamNode[];
}

export interface LiteralValueNode {
  kind: "number" | "string";
  value: string;
}

export interface ConstantDeclNode {
  type: ASTNode;
  name: string;
  value: LiteralValueNode;
}
