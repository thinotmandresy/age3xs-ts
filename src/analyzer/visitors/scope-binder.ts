import { BaseVisitor } from "@/analyzer/visitors/base_visitor.ts";
import {
  SymbolTable,
  ParamSymbol,
  VariableSymbol,
  FunctionSymbol,
  ClassSymbol,
  RuleSymbol,
  LabelSymbol,
  RuleGroupSymbol,
} from "@/analyzer/symbol.ts";
import { lexemeToDataType } from "@/analyzer/types/utilities.ts";
import { Diagnostics } from "@/diagnostics/diagnostics.ts";
import { ErrorCode } from "@/diagnostics/errors.ts";
import type {
  BinaryExpr,
  Block,
  BoolLiteral,
  Break,
  Breakpoint,
  ClassDef,
  Continue,
  ErrorNode,
  FloatLiteral,
  ForStmt,
  FuncDef,
  GotoStmt,
  Identifier,
  Include,
  IntLiteral,
  Label,
  LambdaExpr,
  Param,
  Program,
  RuleDef,
  StringLiteral,
  VarDef,
} from "@/parser/ast.ts";

export class ScopeBinder extends BaseVisitor<void> {
  private currentScope: SymbolTable;

  constructor(globalScope?: SymbolTable) {
    super();
    this.currentScope = globalScope ?? new SymbolTable(null);
  }

  protected defaultResult(): void {
    return;
  }

  override visitError(_node: ErrorNode): void {
    return;
  }

  override visitProgram(node: Program): void {
    node.scope = this.currentScope;

    for (const stmt of node.stmts) {
      this.visit(stmt);
    }
  }

  override visitInclude(_node: Include): void {
    return;
  }

  override visitBlock(node: Block): void {
    for (const stmt of node.stmts) {
      this.visit(stmt);
    }
  }

  override visitVarDef(node: VarDef): void {
    const symbol: VariableSymbol = {
      kind: "variable",
      name: node.name,
      location: node.location,
      modifiers: node.modifiers,
      type: lexemeToDataType(node.type),
      id: 0,
    };
    this.currentScope.define(symbol);

    if (node.initializer) {
      this.visit(node.initializer);
    }
  }

  override visitFuncDef(node: FuncDef): void {
    const paramSymbols: ParamSymbol[] = [];
    for (const param of node.params) {
      paramSymbols.push({
        kind: "param",
        name: param.name,
        location: param.location,
        type: lexemeToDataType(param.type),
        id: 0,
      });
    }

    const symbol: FunctionSymbol = {
      kind: "function",
      name: node.name,
      location: node.location,
      modifiers: node.modifiers,
      returnType: lexemeToDataType(node.returnType),
      parameters: paramSymbols,
      id: 0,
    };
    this.currentScope.define(symbol);

    const funcScope = new SymbolTable(this.currentScope);
    node.scope = funcScope;
    const prevScope = this.currentScope;
    this.currentScope = funcScope;

    for (const param of node.params) {
      this.visit(param);
    }
    this.visit(node.body);

    this.currentScope = prevScope;
  }

  override visitParam(node: Param): void {
    const symbol: ParamSymbol = {
      kind: "param",
      name: node.name,
      location: node.location,
      type: lexemeToDataType(node.type),
      id: 0,
    };
    this.currentScope.define(symbol);

    if (node.defaultValue) {
      this.visit(node.defaultValue);
    }
  }

  override visitClassDef(node: ClassDef): void {
    const symbol: ClassSymbol = {
      kind: "class",
      name: node.name,
      location: node.location,
      members: [],
      id: 0,
    };
    this.currentScope.define(symbol);

    for (const member of node.members) {
      this.visit(member);
      const memberSymbol = this.currentScope.lookup(member.name);
      if (memberSymbol) {
        symbol.members.push(memberSymbol);
      }
    }
  }

  override visitRuleDef(node: RuleDef): void {
    const groupName = node.attributes.group as string | null;
    if (groupName && !this.currentScope.lookup(groupName)) {
      const groupSymbol: RuleGroupSymbol = {
        kind: "rule-group",
        name: groupName,
        location: node.location,
        id: 0,
      };
      this.currentScope.define(groupSymbol);
    }

    const priority = (node.attributes.priority as number | null) ?? 0;
    const hasActive = "active" in node.attributes;
    const hasInactive = "inactive" in node.attributes;
    
    let inactive = false;
    if (hasActive && hasInactive) {
      Diagnostics.report(ErrorCode.SEM_CONFLICTING_RULE_ATTRIBUTES, node.location, {
        name: node.name,
      });
      inactive = true;
    } else if (hasInactive) {
      inactive = true;
    }

    const symbol: RuleSymbol = {
      kind: "rule",
      name: node.name,
      location: node.location,
      group: groupName ?? null,
      priority,
      inactive,
      id: 0,
    };
    this.currentScope.define(symbol);

    const ruleScope = new SymbolTable(this.currentScope);
    node.scope = ruleScope;
    const prevScope = this.currentScope;
    this.currentScope = ruleScope;

    this.visit(node.body);

    this.currentScope = prevScope;
  }

  override visitForStmt(node: ForStmt): void {
    // For legacy for loops, implicitly declare the counter variable if it doesn't already exist
    if (node.isLegacy && node.init) {
      const binaryExpr = node.init as BinaryExpr;
      if (binaryExpr.operator === "=" && binaryExpr.left.kind === "Identifier") {
        const identifier = binaryExpr.left as Identifier;
        const existing = this.currentScope.lookup(identifier.name);

        if (!existing) {
          const symbol: VariableSymbol = {
            kind: "variable",
            name: identifier.name,
            modifiers: [],
            type: lexemeToDataType("int"),
            location: identifier.location,
            id: 0,
          };
          this.currentScope.define(symbol);
        }
      }
    }

    // Visit the for loop components using the base implementation
    super.visitForStmt(node);
  }

  override visitLabel(node: Label): void {
    const symbol: LabelSymbol = {
      kind: "label",
      name: node.name,
      location: node.location,
      id: 0,
    };
    this.currentScope.define(symbol);
  }

  override visitGotoStmt(_node: GotoStmt): void {
    return;
  }

  override visitBreak(_node: Break): void {
    return;
  }

  override visitContinue(_node: Continue): void {
    return;
  }

  override visitBreakpoint(_node: Breakpoint): void {
    return;
  }

  override visitLambdaExpr(node: LambdaExpr): void {
    for (const capture of node.captureList) {
      const symbol = this.currentScope.lookup(capture.name);
      if (!symbol) {
        Diagnostics.report(ErrorCode.SEM_UNDEFINED_SYMBOL, capture.location, {
          name: capture.name,
        });
      }
    }

    for (const param of node.params) {
      this.visit(param);
    }
    this.visit(node.body);
  }

  override visitIdentifier(node: Identifier): void {
    const symbol = this.currentScope.lookup(node.name);
    if (!symbol) {
      Diagnostics.report(ErrorCode.SEM_UNDEFINED_SYMBOL, node.location, {
        name: node.name,
      });
    }
  }

  override visitBoolLiteral(_node: BoolLiteral): void {
    return;
  }

  override visitIntLiteral(_node: IntLiteral): void {
    return;
  }

  override visitFloatLiteral(_node: FloatLiteral): void {
    return;
  }

  override visitStringLiteral(_node: StringLiteral): void {
    return;
  }
}
