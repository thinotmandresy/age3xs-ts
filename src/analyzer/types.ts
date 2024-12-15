export interface DataType {
  kind: "primitive" | "class" | "handle";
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
  
  if (a.kind === "handle" && b.kind === "handle") {
    const aHandle = a as HandleType;
    const bHandle = b as HandleType;
    if (aHandle.handleType !== bHandle.handleType) {
      return false;
    }
    if (aHandle.handleType === "array" && bHandle.handleType === "array") {
      return typesAreEqual(
        (aHandle as ArrayHandleType).elementType,
        (bHandle as ArrayHandleType).elementType
      );
    }
    return true;
  }
  
  return false;
}

export function dataTypeToString(type: DataType): string {
  if (type.kind === "primitive") {
    return (type as PrimitiveType).name;
  }
  if (type.kind === "class") {
    return (type as ClassType).name;
  }
  if (type.kind === "handle") {
    const handle = type as HandleType;
    if (handle.handleType === "array") {
      return `${handle.handleType}<${dataTypeToString((handle as ArrayHandleType).elementType)}>`;
    }
    return handle.handleType;
  }
  return "unknown";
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
  
  if (source.kind === "handle" && target.kind === "primitive") {
    const handle = source as HandleType;
    const primitive = target as PrimitiveType;
    return handle.baseType === primitive.name;
  }
  
  if (source.kind === "primitive" && target.kind === "handle") {
    const primitive = source as PrimitiveType;
    const handle = target as HandleType;
    return primitive.name === handle.baseType;
  }
  
  if (source.kind === "handle" && target.kind === "handle") {
    const sourceHandle = source as HandleType;
    const targetHandle = target as HandleType;
    
    if (sourceHandle.handleType === "array" && targetHandle.handleType === "array") {
      const sourceArray = sourceHandle as ArrayHandleType;
      const targetArray = targetHandle as ArrayHandleType;
      
      if (targetArray.elementType.kind === "primitive" && 
          (targetArray.elementType as PrimitiveType).name === "void") {
        return true;
      }
      
      if (sourceArray.elementType.kind === "primitive" && 
          (sourceArray.elementType as PrimitiveType).name === "void") {
        return true;
      }
    }
  }
  
  return false;
}

export function isIntLike(type: DataType): boolean {
  if (type.kind === "primitive") {
    return (type as PrimitiveType).name === "int";
  }
  if (type.kind === "handle") {
    return (type as HandleType).baseType === "int";
  }
  return false;
}

export function isFloatLike(type: DataType): boolean {
  if (type.kind === "primitive") {
    return (type as PrimitiveType).name === "float";
  }
  return false;
}

export function isNumericLike(type: DataType): boolean {
  return isIntLike(type) || isFloatLike(type);
}
