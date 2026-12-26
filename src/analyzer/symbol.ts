import { SourceLocation } from "@/lexer/token.ts";
import { Diagnostics } from "@/diagnostics/diagnostics.ts";
import { ErrorCode } from "@/diagnostics/errors.ts";
import { Modifier } from "@/parser/ast.ts";
import { DataType } from "@/analyzer/types/definitions.ts";

export type SymbolKind = "variable" | "function" | "class" | "rule" | "rule-group" | "label" | "param";

export interface SymbolEntry {
  kind: SymbolKind;
  name: string;
  location: SourceLocation;
  id: number;
}

export interface VariableSymbol extends SymbolEntry {
  kind: "variable";
  modifiers: Modifier[];
  type: DataType;
}

export interface FunctionSymbol extends SymbolEntry {
  kind: "function";
  modifiers: Modifier[];
  returnType: DataType;
  parameters: ParamSymbol[];
}

export interface ParamSymbol extends SymbolEntry {
  kind: "param";
  type: DataType;
}

export interface ClassSymbol extends SymbolEntry {
  kind: "class";
  members: SymbolEntry[];
}

export interface RuleSymbol extends SymbolEntry {
  kind: "rule";
  group: string | null;
  priority: number;
  inactive: boolean;
}

export interface RuleGroupSymbol extends SymbolEntry {
  kind: "rule-group";
}

export interface LabelSymbol extends SymbolEntry {
  kind: "label";
}

function isMutableFunction(symbol: SymbolEntry): symbol is FunctionSymbol {
  return symbol.kind === "function" &&
    "modifiers" in symbol &&
    Array.isArray(symbol.modifiers) &&
    symbol.modifiers.includes("mutable");
}

export class SymbolTable {
  private symbols: Map<string, SymbolEntry> = new Map();
  private mutableFunctionRedefinitions: Set<string> = new Set();
  private nextSymbolId = 0;

  constructor(public parent: SymbolTable | null = null) {}

  public define(symbol: SymbolEntry): void {
    const localExisting = this.symbols.get(symbol.name);
    if (
      localExisting &&
      isMutableFunction(localExisting) &&
      symbol.kind === "function" &&
      !this.mutableFunctionRedefinitions.has(symbol.name)
    ) {
      this.mutableFunctionRedefinitions.add(symbol.name);
      symbol.id = localExisting.id;
      this.symbols.set(symbol.name, symbol);
      return;
    }

    const existing = this.lookup(symbol.name);
    if (existing) {
      Diagnostics.report(ErrorCode.SEM_DUPLICATE_SYMBOL, symbol.location, {
        name: symbol.name,
        existingFile: existing.location.file,
        existingLine: String(existing.location.line),
        existingColumn: String(existing.location.column),
      });
      return;
    }
    symbol.id = this.nextSymbolId++;
    this.symbols.set(symbol.name, symbol);
  }

  public lookup(name: string): SymbolEntry | null {
    // deno-lint-ignore no-this-alias
    let currentScope: SymbolTable | null = this;
    while (currentScope) {
      if (currentScope.symbols.has(name)) {
        return currentScope.symbols.get(name)!;
      }
      currentScope = currentScope.parent;
    }
    return null;
  }
}
