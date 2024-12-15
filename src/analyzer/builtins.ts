import { SymbolTable, FunctionSymbol, ParamSymbol } from "@/analyzer/symbol.ts";
import { SourceLocation } from "@/lexer/token.ts";
import { loadBuiltins } from "./builtins/loader.ts";
import { ParsedBuiltin, ParsedParam } from "./builtins/parser.ts";

const builtinLocation = SourceLocation("<builtin>", 0, 0);

function createParamSymbol(param: ParsedParam): ParamSymbol {
  return {
    kind: "param",
    name: param.name,
    type: param.type,
    location: builtinLocation,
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
  };
}

export async function registerBuiltins(globalScope: SymbolTable): Promise<void> {
  const builtins = await loadBuiltins();
  for (const builtin of builtins) {
    globalScope.define(createFunctionSymbol(builtin));
  }
}
