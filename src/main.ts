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

const diagnostics = [...errors, ...warnings].sort((a, b) => {
  const fileA = path.relative(rootDir, path.resolve(a.location.file));
  const fileB = path.relative(rootDir, path.resolve(b.location.file));
  const fileComparison = fileA.localeCompare(fileB);
  if (fileComparison !== 0) return fileComparison;

  const lineComparison = a.location.line - b.location.line;
  if (lineComparison !== 0) return lineComparison;

  const columnComparison = a.location.column - b.location.column;
  if (columnComparison !== 0) return columnComparison;

  const severityA = a.severity === "error" ? 0 : 1;
  const severityB = b.severity === "error" ? 0 : 1;
  if (severityA !== severityB) return severityA - severityB;

  return a.code.localeCompare(b.code);
});

const codeWidth = diagnostics.reduce(
  (width, diagnostic) => Math.max(width, diagnostic.code.length),
  0,
);

for (const diagnostic of diagnostics) {
  const { location, message, code } = diagnostic;
  const locationStr = `${location.file}:${location.line}:${location.column}`;
  const isError = diagnostic.severity === "error";
  const color = isError ? "\x1b[41m\x1b[37m" : "\x1b[43m\x1b[30m";
  console.error(
    `${color}${
      code.padEnd(codeWidth)
    }\x1b[0m ${message}  \x1b[34m${locationStr}\x1b[0m`,
  );
}

if (errors.length > 0) {
  console.error(`\x1b[41m\x1b[37m FAILED \x1b[0m ${errors.length} error(s)`);
  Deno.exit(1);
}

Deno.exit(0);
