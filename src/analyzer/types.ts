export interface DataType {
  kind: "primitive" | "class";
}

export type PrimitiveTypeName = "void" | "bool" | "int" | "float" | "string";

export interface PrimitiveType extends DataType {
  kind: "primitive";
  name: PrimitiveTypeName;
}

export interface ClassType extends DataType {
  kind: "class";
  name: string;
  members: Map<string, DataType>;
}

export function lexemeToDataType(lexeme: string): DataType {
  const primitiveTypes: PrimitiveTypeName[] = ["void", "bool", "int", "float", "string"];
  
  if (primitiveTypes.includes(lexeme as PrimitiveTypeName)) {
    return {
      kind: "primitive",
      name: lexeme as PrimitiveTypeName,
    } as PrimitiveType;
  }
  
  return {
    kind: "class",
    name: lexeme,
    members: new Map(),
  } as ClassType;
}

export function typesAreEqual(a: DataType, b: DataType): boolean {
  if (a.kind !== b.kind) {
    return false;
  }
  
  if (a.kind === "primitive" && b.kind === "primitive") {
    return (a as PrimitiveType).name === (b as PrimitiveType).name;
  }
  
  if (a.kind === "class" && b.kind === "class") {
    return (a as ClassType).name === (b as ClassType).name;
  }
  
  return false;
}

export function dataTypeToString(type: DataType): string {
  if (type.kind === "primitive") {
    return (type as PrimitiveType).name;
  }
  return (type as ClassType).name;
}

export function typesAreCompatible(source: DataType, target: DataType): boolean {
  if (typesAreEqual(source, target)) {
    return true;
  }
  
  if (source.kind === "primitive" && target.kind === "primitive") {
    const sourceName = (source as PrimitiveType).name;
    const targetName = (target as PrimitiveType).name;
    
    if (sourceName === "int" && targetName === "float") {
      return true;
    }
  }
  
  return false;
}
