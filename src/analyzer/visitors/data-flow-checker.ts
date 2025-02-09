import { BaseVisitor } from "@/analyzer/visitors/base_visitor.ts";
import { Diagnostics } from "@/diagnostics/diagnostics.ts";
import { ErrorCode } from "@/diagnostics/errors.ts";
import { SymbolTable } from "@/analyzer/symbol.ts";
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
import { SourceLocation } from "@/lexer/token.ts";
import { PrimitiveTypeNames } from "@/analyzer/types/definitions.ts";

interface VariableUsage {
  name: string;
  declared: SourceLocation;
  isParameter: boolean;
  isInitialized: boolean;
  isConst: boolean;
  hasConstInitializer: boolean;
  reads: SourceLocation[];
  writes: SourceLocation[];
}

type VisitContext = "read" | "write" | "both";

export class DataFlowChecker extends BaseVisitor<void> {
  private currentScope: SymbolTable | null = null;
  private usageMap: Map<string, VariableUsage> = new Map();
  private scopeStack: Map<string, VariableUsage>[] = [];
  private visitContext: VisitContext = "read";
  private legacyForLoopCounters: string[] = [];

  constructor() {
    super();
  }

  protected defaultResult(): void {
    return;
  }

  override visitError(_node: ErrorNode): void {
    return;
  }

  private isPrimitiveType(type: string): boolean {
    // deno-lint-ignore no-explicit-any
    return PrimitiveTypeNames.includes(type as any);
  }

  private isLiteral(expr: Expr): boolean {
    return (
      expr.kind === "IntLiteral" ||
      expr.kind === "FloatLiteral" ||
      expr.kind === "StringLiteral" ||
      expr.kind === "BoolLiteral"
    );
  }

  private isConstInitializer(expr: Expr | null): boolean {
    if (!expr) return false;

    if (this.isLiteral(expr)) {
      return true;
    }

    if (expr.kind === "UnaryExpr") {
      const unary = expr as UnaryExpr;
      return unary.operator === "-" && this.isLiteral(unary.operand);
    }

    if (expr.kind === "Identifier") {
      const identifier = expr as Identifier;
      const usage = this.findUsage(identifier.name);
      return usage?.isConst ?? false;
    }

    return false;
  }
  private pushScope(): void {
    this.scopeStack.push(this.usageMap);
    this.usageMap = new Map();
  }

  private popScope(): void {
    this.reportUnusedVariables();
    const parent = this.scopeStack.pop();
    if (parent) {
      this.usageMap = parent;
    }
  }

  private reportUnusedVariables(): void {
    for (const [_name, usage] of this.usageMap) {
      if (usage.reads.length === 0 && usage.writes.length === 0) {
        if (usage.isParameter) {
          Diagnostics.report(ErrorCode.W_UNUSED_PARAMETER, usage.declared, {
            name: usage.name,
          });
        } else {
          Diagnostics.report(ErrorCode.W_UNUSED_VARIABLE, usage.declared, {
            name: usage.name,
          });
        }
      } else if (usage.reads.length === 0 && usage.writes.length > 0) {
        Diagnostics.report(ErrorCode.W_WRITE_ONLY_VARIABLE, usage.declared, {
          name: usage.name,
        });
      } else if (
        !usage.isConst &&
        !usage.isParameter &&
        usage.isInitialized &&
        usage.hasConstInitializer &&
        usage.writes.length === 0 &&
        usage.reads.length > 0
      ) {
        Diagnostics.report(ErrorCode.W_COULD_BE_CONST, usage.declared, {
          name: usage.name,
        });
      }
    }
  }

  private declareVariable(
    name: string,
    location: SourceLocation,
    options: {
      isParameter?: boolean;
      isInitialized?: boolean;
      isConst?: boolean;
      hasConstInitializer?: boolean;
    } = {}
  ): void {
    this.usageMap.set(name, {
      name,
      declared: location,
      isParameter: options.isParameter ?? false,
      isInitialized: options.isInitialized ?? false,
      isConst: options.isConst ?? false,
      hasConstInitializer: options.hasConstInitializer ?? false,
      reads: [],
      writes: [],
    });
  }

  private recordRead(name: string, location: SourceLocation): void {
    const usage = this.findUsage(name);
    if (usage) {
      usage.reads.push(location);
    }
  }

  private recordWrite(name: string, location: SourceLocation): void {
    const usage = this.findUsage(name);
    if (usage) {
      if (usage.isConst) {
        Diagnostics.report(ErrorCode.SEM_ASSIGNMENT_TO_CONST, location, {
          name,
        });
      }

      if (this.legacyForLoopCounters.includes(name)) {
        Diagnostics.report(ErrorCode.SEM_ASSIGNMENT_TO_LOOP_COUNTER, location, {
          name,
        });
      }
      
      usage.writes.push(location);
      usage.isInitialized = true;
    }
  }

  private findUsage(name: string): VariableUsage | null {
    if (this.usageMap.has(name)) {
      return this.usageMap.get(name)!;
    }
    for (let i = this.scopeStack.length - 1; i >= 0; i--) {
      if (this.scopeStack[i].has(name)) {
        return this.scopeStack[i].get(name)!;
      }
    }
    return null;
  }

  override visitProgram(node: Program): void {
    this.currentScope = node.scope ?? null;
    this.pushScope();

    for (const stmt of node.stmts) {
      this.visit(stmt);
    }

    this.popScope();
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
    const hasInitializer = node.initializer !== null;
    const isConst = node.modifiers.includes("const");
    const hasConstInitializer = this.isConstInitializer(node.initializer);

    if (!hasInitializer && this.isPrimitiveType(node.type)) {
      Diagnostics.report(ErrorCode.SEM_UNINITIALIZED_VARIABLE, node.location, {
        name: node.name,
        type: node.type,
      });
    }

    if (isConst && hasInitializer && !hasConstInitializer) {
      Diagnostics.report(ErrorCode.SEM_INVALID_CONST_INITIALIZER, node.location, {
        name: node.name,
      });
    }

    this.declareVariable(node.name, node.location, {
      isInitialized: hasInitializer,
      isConst,
      hasConstInitializer,
    });

    if (node.initializer) {
      this.visitContext = "read";
      this.visit(node.initializer);
    }
  }

  override visitFuncDef(node: FuncDef): void {
    const prevScope = this.currentScope;
    this.currentScope = node.scope ?? null;

    this.pushScope();

    for (const param of node.params) {
      const hasDefaultValue = param.defaultValue !== null;

      if (!hasDefaultValue && this.isPrimitiveType(param.type)) {
        Diagnostics.report(ErrorCode.SEM_UNINITIALIZED_VARIABLE, param.location, {
          name: param.name,
          type: param.type,
        });
      }

      this.declareVariable(param.name, param.location, {
        isParameter: true,
        isInitialized: true,
      });
      if (param.defaultValue) {
        this.visitContext = "read";
        this.visit(param.defaultValue);
      }
    }

    this.visit(node.body);

    this.popScope();
    this.currentScope = prevScope;
  }

  override visitParam(_node: Param): void {
    return;
  }

  override visitRuleDef(node: RuleDef): void {
    const prevScope = this.currentScope;
    this.currentScope = node.scope ?? null;

    this.pushScope();
    this.visit(node.body);
    this.popScope();

    this.currentScope = prevScope;
  }

  override visitClassDef(_node: ClassDef): void {
    return;
  }

  override visitIfStmt(node: IfStmt): void {
    this.visitContext = "read";
    this.visit(node.condition);

    this.visit(node.consequent);

    if (node.alternate) {
      this.visit(node.alternate);
    }
  }

  override visitSwitchStmt(node: SwitchStmt): void {
    this.visitContext = "read";
    this.visit(node.discriminant);

    for (const caseClause of node.cases) {
      this.visit(caseClause);
    }
  }

  override visitCaseClause(node: CaseClause): void {
    if (node.test) {
      this.visitContext = "read";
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
    // For legacy for loops, implicitly declare the counter variable if it doesn't already exist
    let counterName: string | null = null;
    if (node.isLegacy && node.init && node.init.kind === "BinaryExpr") {
      const binaryExpr = node.init as BinaryExpr;
      if (binaryExpr.operator === "=" && binaryExpr.left.kind === "Identifier") {
        counterName = (binaryExpr.left as Identifier).name;
        const identifier = binaryExpr.left as Identifier;
        
        if (!this.findUsage(counterName)) {
          this.declareVariable(counterName, identifier.location, {
            isInitialized: true,
          });
        }
      }
    }

    if (node.init) {
      this.visit(node.init);
    }

    if (node.condition) {
      this.visitContext = "read";
      this.visit(node.condition);
    }

    if (node.update) {
      this.visit(node.update);
    }

    if (counterName) {
      this.legacyForLoopCounters.push(counterName);
    }

    this.visit(node.body);

    if (counterName) {
      this.legacyForLoopCounters.pop();
    }
  }

  override visitWhileStmt(node: WhileStmt): void {
    this.visitContext = "read";
    this.visit(node.condition);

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
      this.visitContext = "read";
      this.visit(node.argument);
    }
  }

  override visitBreakpoint(_node: Breakpoint): void {
    return;
  }

  override visitExprStmt(node: ExprStmt): void {
    this.visit(node.expr);
  }

  override visitBinaryExpr(node: BinaryExpr): void {
    const op = node.operator;
    const assignmentOps = ["=", "+=", "-=", "*=", "/=", "%=", "&=", "|=", "^=", "<<=", ">>="];

    if (assignmentOps.includes(op)) {
      if (node.left.kind === "Identifier") {
        this.recordWrite((node.left as Identifier).name, node.left.location);
      } else {
        this.visitContext = "read";
        this.visit(node.left);
      }

      if (op !== "=") {
        if (node.left.kind === "Identifier") {
          this.recordRead((node.left as Identifier).name, node.left.location);
        }
      }

      this.visitContext = "read";
      this.visit(node.right);
    } else {
      this.visitContext = "read";
      this.visit(node.left);
      this.visit(node.right);
    }
  }

  override visitUnaryExpr(node: UnaryExpr): void {
    const op = node.operator;

    if (op === "++" || op === "--") {
      if (node.operand.kind === "Identifier") {
        const name = (node.operand as Identifier).name;
        this.recordRead(name, node.operand.location);
        this.recordWrite(name, node.operand.location);
      } else {
        this.visitContext = "read";
        this.visit(node.operand);
      }
    } else {
      this.visitContext = "read";
      this.visit(node.operand);
    }
  }

  override visitTernaryExpr(node: TernaryExpr): void {
    this.visitContext = "read";
    this.visit(node.condition);
    this.visit(node.consequent);
    this.visit(node.alternate);
  }

  override visitCallExpr(node: CallExpr): void {
    this.visitContext = "read";
    this.visit(node.callee);

    for (const arg of node.args) {
      this.visitContext = "read";
      this.visit(arg);
    }
  }

  override visitMemberExpr(node: MemberExpr): void {
    this.visitContext = "read";
    this.visit(node.object);
    this.visit(node.property);
  }

  override visitIdentifier(node: Identifier): void {
    if (this.visitContext === "read" || this.visitContext === "both") {
      this.recordRead(node.name, node.location);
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
