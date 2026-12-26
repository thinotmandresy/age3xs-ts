import { SymbolTable, FunctionSymbol, ParamSymbol, VariableSymbol } from "@/analyzer/symbol.ts";
import { SourceLocation } from "@/lexer/token.ts";
import { Edition, ScriptType, Configs } from "@/configs/configs.ts";
import { ParsedParam, ParsedBuiltin, ParsedConstant, BuiltinDefinitionParser } from "./builtin-parser.ts";
import {
  filterRuntimeOnlyBuiltins,
  parseAiDumpBuiltins,
  parseAiDumpSyscalls,
} from "./ai-dump-parser.ts";
import type { RuntimeBuiltin } from "./ai-dump-parser.ts";
import * as path from "@std/path";

const builtinLocation = SourceLocation("<builtin>", 0, 0);

function createParamSymbol(param: ParsedParam): ParamSymbol {
  return {
    kind: "param",
    name: param.name,
    type: param.type,
    location: builtinLocation,
    id: 0,
  };
}

function createFunctionSymbol(builtin: ParsedBuiltin): FunctionSymbol {
  return {
    kind: "function",
    name: builtin.name,
    modifiers: [],
    returnType: builtin.returnType,
    parameters: builtin.params.map(createParamSymbol),
    location: builtinLocation,
    id: 0,
  };
}

function createVariableSymbol(constant: ParsedConstant): VariableSymbol {
  return {
    kind: "variable",
    name: constant.name,
    modifiers: ["extern", "const"],
    type: constant.type,
    location: builtinLocation,
    id: 0,
  };
}

function createRuntimeVariableSymbol(builtin: RuntimeBuiltin): VariableSymbol {
  return {
    kind: "variable",
    name: builtin.name,
    modifiers: ["extern", "const"],
    type: builtin.type,
    location: builtinLocation,
    id: 0,
  };
}

async function loadBuiltins(edition?: Edition, scriptType?: ScriptType): Promise<{
  functions: ParsedBuiltin[];
  constants: ParsedConstant[];
}> {
  const ed = edition ?? Configs.edition;
  const st = scriptType ?? Configs.scriptType;

  try {
    const module = await import(`./${ed}/${st}.ts`);
    return new BuiltinDefinitionParser(module.BUILTINS).generate();
  } catch (error) {
    console.error(`Error loading builtin definitions for ${ed}/${st}:`, error);
    return { functions: [], constants: [] };
  }
}

export async function registerBuiltins(globalScope: SymbolTable): Promise<void> {
  const builtins = await loadBuiltins();
  const existingNames = new Set([
    ...builtins.functions.map((builtin) => builtin.name),
    ...builtins.constants.map((constant) => constant.name),
  ]);
  for (const builtin of builtins.functions) {
    globalScope.define(createFunctionSymbol(builtin));
  }
  for (const constant of builtins.constants) {
    globalScope.define(createVariableSymbol(constant));
  }

  if (Configs.scriptType !== "ai" || !Configs.aiDumpPath) {
    return;
  }

  const userProfile = Deno.env.get("USERPROFILE");
  if (!userProfile) {
    console.warn("Unable to load AI dump builtins: USERPROFILE is not set.");
    return;
  }

  const dumpDirectory = path.join(
    userProfile,
    "Documents",
    "My Games",
    Configs.aiDumpPath,
  );
  const dumpFiles: string[] = [];
  try {
    for await (const entry of Deno.readDir(dumpDirectory)) {
      if (entry.isFile && /^Age3AI.*\.dmp\.txt$/i.test(entry.name)) {
        dumpFiles.push(entry.name);
      }
    }
  } catch (error) {
    if (error instanceof Deno.errors.NotFound) {
      console.warn(`AI dump directory not found: ${dumpDirectory}`);
      return;
    }
    throw error;
  }

  dumpFiles.sort((a, b) => a.localeCompare(b));
  const dumpFile = dumpFiles[0];
  if (!dumpFile) {
    console.warn(`No Age3AI*.dmp.txt file found in ${dumpDirectory}`);
    return;
  }

  const dumpPath = path.join(dumpDirectory, dumpFile);
  const dump = await Deno.readTextFile(dumpPath);
  const runtimeBuiltins = parseAiDumpBuiltins(dump);
  const newBuiltins = filterRuntimeOnlyBuiltins(runtimeBuiltins, existingNames);
  for (const builtin of newBuiltins) {
    globalScope.define(createRuntimeVariableSymbol(builtin));
    existingNames.add(builtin.name);
  }

  const runtimeSyscalls = parseAiDumpSyscalls(dump);
  const newSyscalls = filterRuntimeOnlyBuiltins(runtimeSyscalls, existingNames);
  for (const syscall of newSyscalls) {
    globalScope.define(createFunctionSymbol(syscall));
    existingNames.add(syscall.name);
  }
}
