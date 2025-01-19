import { Lexer } from "./lexer.ts";
import { Parser } from "./parser.ts";
import { Transformer, ParsedBIFuncParam, ParsedBIFunc, ParsedBIConst } from "./transformer.ts";

export type { ParsedBIFuncParam as ParsedParam, ParsedBIFunc as ParsedBuiltin, ParsedBIConst as ParsedConstant };

export class BuiltinDefinitionParser {
  private input: string;

  constructor(input: string) {
    this.input = input;
  }

  public generate(): { functions: ParsedBIFunc[]; constants: ParsedBIConst[] } {
    const tokens = new Lexer(this.input).tokenize();
    const astNodes = new Parser(tokens).parseAll();
    return new Transformer().transformAll(astNodes);
  }
}
