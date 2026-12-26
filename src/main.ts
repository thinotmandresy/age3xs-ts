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
  console.error(`
Usage: deno task run "path/to/script.xs" [options]

Required:
  "path/to/script.xs"           The .xs script file you want to lint

Options:
  -c, --config="path/to/config.cfg"       Path to configuration file
  -r, --root="path/to/project/root"       Root directory used to resolve includes

  If specified, the following options will override the corresponding settings in the configuration file:

  -e, --edition=legacy|definitive
  -t, --script-type=rm|tr|ai
  -p, --policy=strict|moderate|lenient
  -a, --ai-dump-path="AoE3 Improvement Mod\\AIM"  Folder under Documents\\My Games containing Age3AI*.dmp.txt
  -w, --disable-warning=warning_code1,warning_code2,...
`);
  Deno.exit(1);
}

const scriptDir = path.dirname(cliArgs.scriptPath);
Configs.init(cliArgs.configPath, scriptDir, cliArgs.configOverrides);

const lexer = new Lexer(cliArgs.scriptPath);
const tokens = lexer.tokenize();

const rootDir = cliArgs.rootDir ? path.resolve(cliArgs.rootDir) : scriptDir;
const parser = new Parser(tokens, rootDir);
const ast = parser.parse();

const analyzer = new Analyzer();
await analyzer.analyze(ast);

const errors = Diagnostics.getErrors();
const warnings = Diagnostics.getWarnings();

for (const diagnostic of errors) {
  const { location, message, code } = diagnostic;
  const locationStr = `${location.file}:${location.line}:${location.column}`;
  console.error(`\x1b[41m\x1b[37m ERROR ${code} \x1b[0m \x1b[34m${locationStr}\x1b[0m`);
  console.error(`\x1b[31m|\x1b[0m`);
  console.error(`\x1b[31m|\x1b[0m    ${message}`);
  console.error(`\x1b[31m|\x1b[0m`);
  console.error();
}

for (const diagnostic of warnings) {
  const { location, message, code } = diagnostic;
  const locationStr = `${location.file}:${location.line}:${location.column}`;
  console.error(`\x1b[43m\x1b[30m WARNING ${code} \x1b[0m \x1b[34m${locationStr}\x1b[0m`);
  console.error(`\x1b[33m|\x1b[0m`);
  console.error(`\x1b[33m|\x1b[0m    ${message}`);
  console.error(`\x1b[33m|\x1b[0m`);
  console.error();
}

if (errors.length > 0) {
  console.error(`\x1b[41m\x1b[37m FAILED \x1b[0m ${errors.length} error(s)`);
  Deno.exit(1);
}

Deno.exit(0);
