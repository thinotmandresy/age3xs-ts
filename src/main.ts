import { parseCLIArgs } from "@/cli/cli.ts";
import { Configs } from "@/configs/configs.ts";
import { Diagnostics } from "@/diagnostics/diagnostics.ts";
import { Lexer } from "@/lexer/lexer.ts";
import { Parser } from "@/parser/parser.ts";
import { Analyzer } from "@/analyzer/analyzer.ts";
import * as path from "@std/path";

const args = Deno.args;

const cliArgs = parseCLIArgs(args);
if (!cliArgs) {
  console.error('Usage: deno task run "path/to/script.xs" [--config "path/to/config.cfg"]');
  Deno.exit(1);
}

const scriptDir = path.dirname(path.resolve(cliArgs.scriptPath));
Configs.init(cliArgs.configPath, scriptDir);

const lexer = new Lexer(cliArgs.scriptPath);
const tokens = lexer.tokenize();

const rootDir = path.dirname(cliArgs.scriptPath);
const parser = new Parser(tokens, rootDir);
const ast = parser.parse();

const analyzer = new Analyzer();
await analyzer.analyze(ast);

const errors = Diagnostics.getErrors();
const warnings = Diagnostics.getWarnings();

for (const diagnostic of errors) {
  const { location, message, code } = diagnostic;
  console.error(`\x1b[31merror[${code}]\x1b[0m: ${message}`);
  console.error(`    ${location.file}:${location.line}:${location.column}`);
}

for (const diagnostic of warnings) {
  const { location, message, code } = diagnostic;
  console.error(`\x1b[33mwarning[${code}]\x1b[0m: ${message}`);
  console.error(`    ${location.file}:${location.line}:${location.column}`);
}

if (errors.length > 0) {
  console.error(`\n\x1b[31mCompilation failed\x1b[0m with ${errors.length} error(s)`);
  Deno.exit(1);
}

Deno.exit(0);
