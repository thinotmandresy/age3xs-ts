import { lexemeToDataType } from "@/analyzer/types/utilities.ts";
import type { DataType } from "@/analyzer/types/definitions.ts";
import type { ParsedBuiltin } from "./builtin-parser.ts";

export interface RuntimeBuiltin {
  name: string;
  type: DataType;
}

const VARIABLE_PATTERN =
  /^\s*EXTERN\$([A-Za-z_][A-Za-z0-9_$]*)\s+\(SymID=\s*\d+\),\s*(INT|FLOAT|BOOL|STRING|VECTOR),\s*Value=/;
const SYSCALL_HEADER_PATTERN = /^\s*(\d+)\s+Syscalls:\s*$/i;
const SECTION_HEADER_PATTERN = /^\s*\d+\s+[A-Za-z][A-Za-z ]*:\s*$/;
const SYSCALL_PATTERN =
  /^\s*(void|int|float|bool|string|vector)\s+(?:void\s+)?([A-Za-z_]\w*)\s*\((.*)\)\s+ID=\d+\.\s*$/i;
const SYSCALL_TYPES = new Set([
  "void",
  "int",
  "float",
  "bool",
  "string",
  "vector",
]);

export function parseAiDumpBuiltins(dump: string): RuntimeBuiltin[] {
  const variables: RuntimeBuiltin[] = [];

  for (const line of dump.split(/\r?\n/)) {
    const match = VARIABLE_PATTERN.exec(line);
    if (!match) {
      continue;
    }

    variables.push({
      name: match[1],
      type: lexemeToDataType(match[2].toLowerCase()),
    });
  }

  const lastTacticIndex = variables.findLastIndex((variable) =>
    variable.name.startsWith("cTactic")
  );
  if (lastTacticIndex < 0) {
    throw new Error("No cTactic variable was found in the AI dump.");
  }

  return variables.slice(0, lastTacticIndex + 1);
}

export function parseAiDumpSyscalls(dump: string): ParsedBuiltin[] {
  const lines = dump.split(/\r?\n/);
  const headerIndex = lines.findIndex((line) =>
    SYSCALL_HEADER_PATTERN.test(line)
  );
  if (headerIndex < 0) {
    throw new Error("No Syscalls section was found in the AI dump.");
  }

  const headerMatch = SYSCALL_HEADER_PATTERN.exec(lines[headerIndex]);
  if (!headerMatch) {
    throw new Error("No Syscalls section was found in the AI dump.");
  }
  const expectedCount = Number(headerMatch[1]);
  const functions: ParsedBuiltin[] = [];

  for (let index = headerIndex + 1; index < lines.length; index++) {
    const line = lines[index];
    if (SECTION_HEADER_PATTERN.test(line)) {
      break;
    }
    if (!line.trim()) {
      continue;
    }

    const match = SYSCALL_PATTERN.exec(line);
    if (!match) {
      throw new Error(
        `Unrecognized syscall entry in AI dump at line ${index + 1}.`,
      );
    }

    functions.push({
      name: match[2],
      returnType: lexemeToDataType(match[1].toLowerCase()),
      params: parseSyscallParameters(match[3], index + 1),
    });
  }

  if (functions.length !== expectedCount) {
    throw new Error(
      `Expected ${expectedCount} syscalls in the AI dump, found ${functions.length}.`,
    );
  }

  return functions;
}

function parseSyscallParameters(
  parameterList: string,
  lineNumber: number,
): ParsedBuiltin["params"] {
  if (!parameterList.trim()) {
    return [];
  }

  const parameters: string[] = [];
  let current = "";
  let nesting = 0;
  let inString = false;
  let escaped = false;

  for (const character of parameterList) {
    if (inString) {
      current += character;
      if (character === '"' && !escaped) {
        inString = false;
      }
      escaped = character === "\\" && !escaped;
      continue;
    }

    if (character === '"') {
      inString = true;
    } else if (character === "(") {
      nesting++;
    } else if (character === ")") {
      nesting--;
    } else if (character === "," && nesting === 0) {
      parameters.push(current);
      current = "";
      continue;
    }
    current += character;
  }

  if (inString || nesting !== 0) {
    throw new Error(
      `Unterminated syscall parameter list in AI dump at line ${lineNumber}.`,
    );
  }
  parameters.push(current);

  return parameters.map((parameter, index) => {
    const match = /^\s*(\w+)\s*=/.exec(parameter);
    const typeName = match?.[1].toLowerCase();
    if (!typeName || !SYSCALL_TYPES.has(typeName)) {
      throw new Error(
        `Unrecognized syscall parameter in AI dump at line ${lineNumber}.`,
      );
    }

    return {
      name: `arg${index}`,
      type: lexemeToDataType(typeName),
    };
  });
}

export function filterRuntimeOnlyBuiltins<T extends { name: string }>(
  runtimeBuiltins: readonly T[],
  existingNames: ReadonlySet<string>,
): T[] {
  const seenNames = new Set(existingNames);
  return runtimeBuiltins.filter((builtin) => {
    if (seenNames.has(builtin.name)) {
      return false;
    }
    seenNames.add(builtin.name);
    return true;
  });
}
