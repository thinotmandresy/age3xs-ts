import { SymbolTable, FunctionSymbol, ParamSymbol, VariableSymbol } from "@/analyzer/symbol.ts";
import { SourceLocation } from "@/lexer/token.ts";
import { Edition, ScriptType, Configs } from "@/configs/configs.ts";
import { ParsedParam, ParsedBuiltin, ParsedConstant, BuiltinDefinitionParser } from "./builtin-parser.ts";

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
  for (const builtin of builtins.functions) {
    globalScope.define(createFunctionSymbol(builtin));
  }
  for (const constant of builtins.constants) {
    globalScope.define(createVariableSymbol(constant));
  }
}
