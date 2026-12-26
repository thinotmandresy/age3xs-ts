import type {
  DataType,
  PrimitiveType,
  PrimitiveTypeName,
  ClassType,
  HandleType,
  ArrayHandleType,
  ReferenceType,
} from "./definitions.ts";
import {
  PrimitiveTypeNames,
} from "./definitions.ts";

export function lexemeToDataType(lexeme: string): DataType {
  if (PrimitiveTypeNames.includes(lexeme as PrimitiveTypeName)) {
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
  
  if (a.kind === "reference" && b.kind === "reference") {
    const aRef = a as ReferenceType;
    const bRef = b as ReferenceType;
    
    if (aRef.target.kind !== bRef.target.kind) {
      return false;
    }
    
    if (aRef.target.kind === "symbol" && bRef.target.kind === "symbol") {
      return aRef.target.symbolKind === bRef.target.symbolKind;
    }
    
    if (aRef.target.kind === "function-signature" && bRef.target.kind === "function-signature") {
      if (!typesAreEqual(aRef.target.returnType, bRef.target.returnType)) {
        return false;
      }
      if (aRef.target.params.length !== bRef.target.params.length) {
        return false;
      }
      for (let i = 0; i < aRef.target.params.length; i++) {
        if (!typesAreEqual(aRef.target.params[i], bRef.target.params[i])) {
          return false;
        }
      }
      return true;
    }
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
  if (type.kind === "reference") {
    const ref = type as ReferenceType;
    if (ref.target.kind === "symbol") {
      return `ref<${ref.target.symbolKind}>`;
    }
    if (ref.target.kind === "function-signature") {
      const params = ref.target.params.map(p => dataTypeToString(p)).join(", ");
      const ret = dataTypeToString(ref.target.returnType);
      return `ref<function(${params}) -> ${ret}>`;
    }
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
    
    if (sourceName === "float" && targetName === "int") {
      return true;
    }
    
    if (sourceName === "bool" && targetName === "int") {
      return true;
    }
    
    if (sourceName === "bool" && targetName === "float") {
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
  
  if (source.kind === "primitive" && target.kind === "reference") {
    const primitive = source as PrimitiveType;
    if (primitive.name === "string") {
      return true;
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

export function isVectorLike(type: DataType): boolean {
  if (type.kind === "primitive") {
    return (type as PrimitiveType).name === "vector";
  }
  if (type.kind === "class") {
    return (type as ClassType).name === "vector";
  }
  return false;
}

export function isStringLike(type: DataType): boolean {
  if (type.kind === "primitive") {
    return (type as PrimitiveType).name === "string";
  }
  return false;
}

export function isBoolLike(type: DataType): boolean {
  if (type.kind === "primitive") {
    return (type as PrimitiveType).name === "bool";
  }
  return false;
}
