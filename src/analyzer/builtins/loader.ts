import { Edition, ScriptType, Configs } from "@/configs/configs.ts";
import { parseBuiltinDefinitions, ParsedBuiltin } from "./parser.ts";

export async function loadBuiltins(edition?: Edition, scriptType?: ScriptType): Promise<ParsedBuiltin[]> {
  const ed = edition ?? Configs.edition;
  const st = scriptType ?? Configs.scriptType;

  try {
    const module = await import(`./${ed}/${st}.ts`);
    return parseBuiltinDefinitions(module.BUILTINS);
  } catch {
    console.warn(`Builtin definitions not found for ${ed}/${st}, using empty set`);
    return [];
  }
}
