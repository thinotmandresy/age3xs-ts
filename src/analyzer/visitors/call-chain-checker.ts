import { BaseVisitor } from "@/analyzer/visitors/base_visitor.ts";
import { typesAreEqual } from "@/analyzer/types/utilities.ts";
import type { ReferenceType } from "@/analyzer/types/definitions.ts";
import { FunctionSymbol, RuleSymbol, SymbolTable } from "@/analyzer/symbol.ts";
import { Diagnostics } from "@/diagnostics/diagnostics.ts";
import { ErrorCode } from "@/diagnostics/errors.ts";
import type {
  BinaryExpr,
  Block,
  BoolLiteral,
  Break,
  Breakpoint,
  CallExpr,
  CaseClause,
  ClassDef,
  Continue,
  ErrorNode,
  Expr,
  ExprStmt,
  FloatLiteral,
  ForStmt,
  FuncDef,
  GotoStmt,
  Identifier,
  IfStmt,
  Include,
  IntLiteral,
  Label,
  LambdaExpr,
  MemberExpr,
  Param,
  Program,
  Return,
  RuleDef,
  StringLiteral,
  SwitchStmt,
  TernaryExpr,
  UnaryExpr,
  VarDef,
  WhileStmt,
} from "@/parser/ast.ts";

export class CallChainChecker extends BaseVisitor<void> {
  private currentScope: SymbolTable | null = null;
  private functions = new Map<string, FuncDef>();
  private rules = new Map<string, RuleDef>();
  private usedFunctions = new Set<string>();
  private usedRules = new Set<string>();

  protected defaultResult(): void {
    return;
  }

  private evaluateConstantBoolean(expr: Expr): boolean | null {
    if (expr.kind === "BoolLiteral") {
      return (expr as BoolLiteral).value;
    }
    return null;
  }

  override visitError(_node: ErrorNode): void {
    return;
  }

  override visitProgram(node: Program): void {
    this.currentScope = node.scope ?? null;

    for (const stmt of node.stmts) {
      if (stmt.kind === "FuncDef") {
        this.functions.set(stmt.name, stmt);
      } else if (stmt.kind === "RuleDef") {
        this.rules.set(stmt.name, stmt);
      }
    }

    const mainSymbol = this.currentScope?.lookup("main");
    if (!mainSymbol || mainSymbol.kind !== "function") {
      Diagnostics.report(ErrorCode.SEM_MISSING_MAIN, node.location, {});
    } else {
      this.markFunction("main");
    }

    for (const rule of this.rules.values()) {
      const symbol = this.currentScope?.lookup(rule.name);
      if (symbol?.kind === "rule" && !(symbol as RuleSymbol).inactive) {
        this.markRule(rule.name);
      }
    }

    for (const func of this.functions.values()) {
      if (!this.usedFunctions.has(func.name)) {
        Diagnostics.report(ErrorCode.W_UNUSED_FUNCTION, func.location, {
          name: func.name,
        });
      }
    }

    for (const rule of this.rules.values()) {
      if (!this.usedRules.has(rule.name)) {
        Diagnostics.report(ErrorCode.W_UNUSED_RULE, rule.location, {
          name: rule.name,
        });
      }
    }
  }

  override visitInclude(_node: Include): void {
    return;
  }

  override visitBlock(node: Block): void {
    for (const stmt of node.stmts) {
      this.visit(stmt);
      if (stmt.kind === "Return") {
        break;
      }
    }
  }

  override visitVarDef(node: VarDef): void {
    if (node.initializer) {
      this.visit(node.initializer);
    }
  }

  override visitFuncDef(node: FuncDef): void {
    for (const param of node.params) {
      this.visit(param);
    }
    this.visit(node.body);
  }

  override visitParam(node: Param): void {
    if (node.defaultValue) {
      this.visit(node.defaultValue);
    }
  }

  override visitClassDef(node: ClassDef): void {
    for (const member of node.members) {
      this.visit(member);
    }
  }

  override visitRuleDef(node: RuleDef): void {
    this.visit(node.body);
  }

  override visitLabel(_node: Label): void {
    return;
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

  override visitReturn(node: Return): void {
    if (node.argument) {
      this.visit(node.argument);
    }
  }

  override visitBreakpoint(_node: Breakpoint): void {
    return;
  }

  override visitIfStmt(node: IfStmt): void {
    const constantCondition = this.evaluateConstantBoolean(node.condition);
    if (constantCondition === true) {
      this.visit(node.consequent);
    } else if (constantCondition === false) {
      if (node.alternate) {
        this.visit(node.alternate);
      }
    } else {
      this.visit(node.condition);
      this.visit(node.consequent);
      if (node.alternate) {
        this.visit(node.alternate);
      }
    }
  }

  override visitSwitchStmt(node: SwitchStmt): void {
    this.visit(node.discriminant);
    for (const caseClause of node.cases) {
      this.visit(caseClause);
    }
  }

  override visitCaseClause(node: CaseClause): void {
    if (node.test) {
      this.visit(node.test);
    }
    if (node.consequent) {
      if (Array.isArray(node.consequent)) {
        for (const stmt of node.consequent) {
          this.visit(stmt);
        }
      } else {
        this.visit(node.consequent);
      }
    }
  }

  override visitForStmt(node: ForStmt): void {
    if (node.init) {
      this.visit(node.init);
    }
    if (node.condition) {
      this.visit(node.condition);
    }
    if (node.update) {
      this.visit(node.update);
    }
    this.visit(node.body);
  }

  override visitWhileStmt(node: WhileStmt): void {
    this.visit(node.condition);
    this.visit(node.body);
  }

  override visitBinaryExpr(node: BinaryExpr): void {
    this.visit(node.left);
    this.visit(node.right);
  }

  override visitUnaryExpr(node: UnaryExpr): void {
    this.visit(node.operand);
  }

  override visitTernaryExpr(node: TernaryExpr): void {
    this.visit(node.condition);
    this.visit(node.consequent);
    this.visit(node.alternate);
  }

  override visitCallExpr(node: CallExpr): void {
    this.visit(node.callee);
    for (const arg of node.args) {
      this.visit(arg);
    }

    if (node.callee.kind !== "Identifier") {
      return;
    }

    const calleeName = (node.callee as Identifier).name;
    const callee = this.currentScope?.lookup(calleeName);
    if (callee?.kind === "function") {
      this.resolveReferenceArguments(callee as FunctionSymbol, node.args);
      this.markFunction(calleeName);
    } else if (callee?.kind === "rule") {
      this.markRule(calleeName);
    }
  }

  override visitMemberExpr(node: MemberExpr): void {
    this.visit(node.object);
    this.visit(node.property);
  }

  override visitLambdaExpr(node: LambdaExpr): void {
    for (const capture of node.captureList) {
      this.visit(capture);
    }
    for (const param of node.params) {
      this.visit(param);
    }
    this.visit(node.body);
  }

  override visitIdentifier(_node: Identifier): void {
    return;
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

  override visitExprStmt(node: ExprStmt): void {
    this.visit(node.expr);
  }

  private markFunction(name: string): void {
    if (this.usedFunctions.has(name)) {
      return;
    }

    const func = this.functions.get(name);
    if (!func) {
      return;
    }

    this.usedFunctions.add(name);
    const previousScope = this.currentScope;
    this.currentScope = func.scope ?? previousScope;
    this.visit(func.body);
    this.currentScope = previousScope;
  }

  private markRule(name: string): void {
    if (this.usedRules.has(name)) {
      return;
    }

    const rule = this.rules.get(name);
    if (!rule) {
      return;
    }

    this.usedRules.add(name);
    const previousScope = this.currentScope;
    this.currentScope = rule.scope ?? previousScope;
    this.visit(rule.body);
    this.currentScope = previousScope;
  }

  private resolveReferenceArguments(
    functionSymbol: FunctionSymbol,
    args: CallExpr["args"],
  ): void {
    for (
      let i = 0;
      i < Math.min(args.length, functionSymbol.parameters.length);
      i++
    ) {
      const arg = args[i];
      const paramType = functionSymbol.parameters[i].type;
      if (paramType.kind !== "reference") {
        continue;
      }

      const referenceType = paramType as ReferenceType;
      const target = referenceType.target;

      if (
        target.kind === "symbol" &&
        target.symbolKind === "rule" &&
        functionSymbol.name === "xsEnableRule"
      ) {
        this.resolveRuleArgument(arg);
      }

      if (target.kind === "function-signature") {
        this.resolveFunctionArgument(arg, target);
      }
    }

    if (
      functionSymbol.name === "xsEnableRule" ||
      functionSymbol.name === "xsEnableRuleGroup"
    ) {
      if (args.length > 0) {
        if (functionSymbol.name === "xsEnableRule") {
          this.resolveRuleArgument(args[0]);
        } else {
          this.markRuleGroup(args[0]);
        }
      }
    }
  }

  private resolveRuleArgument(arg: Expr): void {
    if (arg.kind === "StringLiteral") {
      this.markRule(arg.value);
    } else if (arg.kind === "Identifier") {
      const resolved = this.currentScope?.lookup(arg.name);
      if (resolved?.kind === "rule") {
        this.markRule(arg.name);
      } else {
        for (const ruleName of this.rules.keys()) {
          this.markRule(ruleName);
        }
      }
    } else {
      for (const ruleName of this.rules.keys()) {
        this.markRule(ruleName);
      }
    }
  }

  private resolveFunctionArgument(
    arg: Expr,
    target: Extract<
      ReferenceType["target"],
      { kind: "function-signature" }
    >,
  ): void {
    if (arg.kind === "StringLiteral") {
      this.markMatchingFunction(arg.value, target);
    } else if (arg.kind === "Identifier") {
      this.markMatchingFunction(arg.name, target);
    } else {
      this.markAllMatchingFunctions(target);
    }
  }

  private markRuleGroup(arg: Expr): void {
    if (arg.kind === "StringLiteral") {
      for (const rule of this.rules.values()) {
        if (rule.attributes.group === arg.value) {
          this.markRule(rule.name);
        }
      }
    } else if (arg.kind === "Identifier") {
      let matched = false;
      for (const rule of this.rules.values()) {
        if (rule.attributes.group === arg.name) {
          matched = true;
          this.markRule(rule.name);
        }
      }
      if (!matched) {
        for (const ruleName of this.rules.keys()) {
          this.markRule(ruleName);
        }
      }
    } else {
      for (const ruleName of this.rules.keys()) {
        this.markRule(ruleName);
      }
    }
  }

  private markMatchingFunction(
    name: string,
    target: Extract<
      ReferenceType["target"],
      { kind: "function-signature" }
    >,
  ): void {
    const symbol = this.currentScope?.lookup(name);
    if (symbol?.kind === "function") {
      const actual = symbol as FunctionSymbol;
      if (this.matchesFunctionSignature(actual, target)) {
        this.markFunction(name);
      }
      return;
    }
    this.markAllMatchingFunctions(target);
  }

  private markAllMatchingFunctions(
    target: Extract<
      ReferenceType["target"],
      { kind: "function-signature" }
    >,
  ): void {
    for (const [name, funcSymbol] of this.getFunctionSymbols()) {
      if (this.matchesFunctionSignature(funcSymbol, target)) {
        this.markFunction(name);
      }
    }
  }

  private matchesFunctionSignature(
    actual: FunctionSymbol,
    target: Extract<
      ReferenceType["target"],
      { kind: "function-signature" }
    >,
  ): boolean {
    if (!typesAreEqual(actual.returnType, target.returnType)) {
      return false;
    }
    if (actual.parameters.length !== target.params.length) {
      return false;
    }
    for (let i = 0; i < actual.parameters.length; i++) {
      if (!typesAreEqual(actual.parameters[i].type, target.params[i])) {
        return false;
      }
    }
    return true;
  }

  private getFunctionSymbols(): Map<string, FunctionSymbol> {
    const result = new Map<string, FunctionSymbol>();
    for (const name of this.functions.keys()) {
      const symbol = this.currentScope?.lookup(name);
      if (symbol?.kind === "function") {
        result.set(name, symbol as FunctionSymbol);
      }
    }
    return result;
  }
}
