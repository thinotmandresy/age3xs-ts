export interface DataType {
  kind: "primitive" | "class" | "handle" | "reference";
}

export const PrimitiveTypeNames = ["void", "bool", "int", "float", "string", "vector"] as const;
export type PrimitiveTypeName = typeof PrimitiveTypeNames[number];

export interface PrimitiveType extends DataType {
  kind: "primitive";
  name: PrimitiveTypeName;
}

export interface ClassType extends DataType {
  kind: "class";
  name: string;
  members: Map<string, DataType>;
}

export interface ArrayHandleType extends DataType {
  kind: "handle";
  baseType: PrimitiveTypeName;
  handleType: "array";
  elementType: DataType;
}

export interface GenericHandleType extends DataType {
  kind: "handle";
  baseType: PrimitiveTypeName;
  handleType: string;
}

export type HandleType = ArrayHandleType | GenericHandleType;

export type ReferenceTarget = 
  | { kind: "symbol"; symbolKind: "rule" | "function" | "class" | "variable" }
  | { kind: "function-signature"; params: DataType[]; returnType: DataType };

export interface ReferenceType extends DataType {
  kind: "reference";
  target: ReferenceTarget;
}
