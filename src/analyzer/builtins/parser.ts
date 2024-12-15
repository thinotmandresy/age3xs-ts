import { DataType, lexemeToDataType, ArrayHandleType } from "@/analyzer/types.ts";

export interface ParsedParam {
  name: string;
  type: DataType;
}

export interface ParsedBuiltin {
  name: string;
  params: ParsedParam[];
  returnType: DataType;
}

export function parseBuiltinDefinitions(source: string): ParsedBuiltin[] {
  const builtins: ParsedBuiltin[] = [];
  const lines = source.split("\n");

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    if (!line || line.startsWith("//") || line.startsWith("#")) {
      continue;
    }

    try {
      const builtin = parseBuiltinLine(line);
      if (builtin) {
        builtins.push(builtin);
      }
    } catch (error) {
      const err = error as Error;
      throw new Error(`Error parsing builtin at line ${i + 1}: ${err.message}\n  ${line}`);
    }
  }

  return builtins;
}

function parseBuiltinLine(line: string): ParsedBuiltin | null {
  const match = line.match(/^(\S+)\s+(\w+)\s*\(([^)]*)\)\s*;?$/);
  
  if (!match) {
    return null;
  }

  const [, returnTypeStr, name, paramsStr] = match;
  
  const returnType = parseType(returnTypeStr);
  const params = parseParams(paramsStr);

  return {
    name,
    params,
    returnType,
  };
}

function parseParams(paramsStr: string): ParsedParam[] {
  if (!paramsStr.trim()) {
    return [];
  }

  const params: ParsedParam[] = [];
  const paramStrs = splitParams(paramsStr);

  for (const paramStr of paramStrs) {
    const trimmed = paramStr.trim();
    if (!trimmed) continue;

    const lastSpace = trimmed.lastIndexOf(" ");
    if (lastSpace === -1) {
      throw new Error(`Invalid parameter format: ${trimmed}`);
    }

    const typeStr = trimmed.substring(0, lastSpace).trim();
    const name = trimmed.substring(lastSpace + 1).trim();

    params.push({
      name,
      type: parseType(typeStr),
    });
  }

  return params;
}

function splitParams(paramsStr: string): string[] {
  const params: string[] = [];
  let current = "";
  let depth = 0;

  for (const char of paramsStr) {
    if (char === "<") {
      depth++;
      current += char;
    } else if (char === ">") {
      depth--;
      current += char;
    } else if (char === "," && depth === 0) {
      params.push(current);
      current = "";
    } else {
      current += char;
    }
  }

  if (current.trim()) {
    params.push(current);
  }

  return params;
}

function parseType(typeStr: string): DataType {
  typeStr = typeStr.trim();

  if (typeStr.startsWith("array<")) {
    return parseArrayType(typeStr);
  }

  const handleMatch = typeStr.match(/^(\w+)$/);
  if (handleMatch) {
    const typeName = handleMatch[1];
    
    if (["int", "float", "bool", "string", "void", "vector"].includes(typeName)) {
      return lexemeToDataType(typeName);
    }
    
    return {
      kind: "handle",
      baseType: "int",
      handleType: typeName,
    } as DataType;
  }

  throw new Error(`Unknown type: ${typeStr}`);
}

function parseArrayType(typeStr: string): ArrayHandleType {
  const match = typeStr.match(/^array<(.*)>$/);
  
  if (!match) {
    throw new Error(`Invalid array type: ${typeStr}`);
  }

  const elementTypeStr = match[1].trim();
  
  if (elementTypeStr === "") {
    return {
      kind: "handle",
      baseType: "int",
      handleType: "array",
      elementType: { kind: "primitive", name: "void" } as DataType,
    } as ArrayHandleType;
  }

  return {
    kind: "handle",
    baseType: "int",
    handleType: "array",
    elementType: parseType(elementTypeStr),
  } as ArrayHandleType;
}
