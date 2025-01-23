import { BaseVisitor } from "@/analyzer/visitors/base_visitor.ts";
import { Diagnostics } from "@/diagnostics/diagnostics.ts";
import { ErrorCode } from "@/diagnostics/errors.ts";
import { PrimitiveType } from "@/analyzer/types/definitions.ts";
import { lexemeToDataType } from "@/analyzer/types/utilities.ts";
import type {
  Block,
  BoolLiteral,
  Break,
  Breakpoint,
  CaseClause,
  ClassDef,
  Continue,
  ErrorNode,
  Expr,
  FloatLiteral,
  ForStmt,
  FuncDef,
  GotoStmt,
  Identifier,
  IfStmt,
  Include,
  IntLiteral,
  Label,
  Program,
  Return,
  RuleDef,
  StringLiteral,
  SwitchStmt,
  VarDef,
  WhileStmt,
} from "@/parser/ast.ts";

type ExecutionState =
  | "normal"
  | "returns"
  | "breaks"
  | "continues"
  | "unreachable";

interface ContextState {
  inLoop: boolean;
  inSwitch: boolean;
  inFunction: boolean;
  functionName: string | null;
  functionReturnType: string | null;
}

export class ControlFlowChecker extends BaseVisitor<ExecutionState> {
  private context: ContextState = {
    inLoop: false,
    inSwitch: false,
    inFunction: false,
    functionName: null,
    functionReturnType: null,
  };

  constructor() {
    super();
  }

  private evaluateConstantBoolean(expr: Expr): boolean | null {
    if (expr.kind === "BoolLiteral") {
      return (expr as BoolLiteral).value;
    }
    return null;
  }

  private hasExit(state: ExecutionState): boolean {
    return state === "returns" || state === "breaks" || state === "continues";
  }

  protected defaultResult(): ExecutionState {
    return "normal";
  }

  override visitError(_node: ErrorNode): ExecutionState {
    return "normal";
  }

  override visitProgram(node: Program): ExecutionState {
    for (const stmt of node.stmts) {
      this.visit(stmt);
    }
    return "normal";
  }

  override visitInclude(_node: Include): ExecutionState {
    return "normal";
  }

  override visitBlock(node: Block): ExecutionState {
    let state: ExecutionState = "normal";

    for (let i = 0; i < node.stmts.length; i++) {
      const stmt = node.stmts[i];

      if (state !== "normal") {
        Diagnostics.report(ErrorCode.W_UNREACHABLE_CODE, stmt.location, {});
        continue;
      }

      state = this.visit(stmt);
    }

    return state;
  }

  override visitVarDef(_node: VarDef): ExecutionState {
    return "normal";
  }

  override visitFuncDef(node: FuncDef): ExecutionState {
    const prevContext = { ...this.context };
    this.context.inFunction = true;
    this.context.functionName = node.name;
    this.context.functionReturnType = node.returnType;

    const bodyState = this.visit(node.body);

    const returnType = lexemeToDataType(node.returnType);
    if (
      returnType.kind === "primitive" &&
      (returnType as PrimitiveType).name !== "void" &&
      bodyState !== "returns"
    ) {
      Diagnostics.report(ErrorCode.SEM_MISSING_RETURN, node.location, {
        name: node.name,
        returnType: node.returnType,
      });
    }

    this.context = prevContext;
    return "normal";
  }

  override visitRuleDef(node: RuleDef): ExecutionState {
    const prevContext = { ...this.context };
    this.context.inFunction = true;
    this.context.functionName = node.name;
    this.context.functionReturnType = "void";

    this.visit(node.body);

    this.context = prevContext;
    return "normal";
  }

  override visitClassDef(_node: ClassDef): ExecutionState {
    return "normal";
  }

  override visitIfStmt(node: IfStmt): ExecutionState {
    const constantCondition = this.evaluateConstantBoolean(node.condition);

    if (constantCondition === true) {
      if (node.alternate) {
        Diagnostics.report(ErrorCode.W_UNREACHABLE_BRANCH, node.alternate.location, {
          value: "true",
          branch: "else",
        });
      }
      return this.visit(node.consequent);
    }

    if (constantCondition === false) {
      Diagnostics.report(ErrorCode.W_UNREACHABLE_BRANCH, node.consequent.location, {
        value: "false",
        branch: "then",
      });
      if (node.alternate) {
        return this.visit(node.alternate);
      }
      return "normal";
    }

    const thenState = this.visit(node.consequent);

    if (node.alternate) {
      const elseState = this.visit(node.alternate);

      if (thenState === "returns" && elseState === "returns") {
        return "returns";
      }
      if (thenState === "breaks" && elseState === "breaks") {
        return "breaks";
      }
      if (thenState === "continues" && elseState === "continues") {
        return "continues";
      }
    }

    return "normal";
  }

  override visitSwitchStmt(node: SwitchStmt): ExecutionState {
    const prevInSwitch = this.context.inSwitch;
    this.context.inSwitch = true;

    let allCasesReturn = true;
    let hasDefault = false;
    let previousCaseHadFallthrough = false;

    for (let i = 0; i < node.cases.length; i++) {
      const caseClause = node.cases[i];
      const caseState = this.visit(caseClause);

      if (caseClause.test === null) {
        hasDefault = true;
      }

      if (caseState !== "returns") allCasesReturn = false;

      const hasFallthrough = caseState === "normal" && caseClause.consequent !== null;
      
      if (previousCaseHadFallthrough && i < node.cases.length) {
        Diagnostics.report(ErrorCode.W_SWITCH_FALLTHROUGH, node.cases[i - 1].location, {});
      }
      
      previousCaseHadFallthrough = hasFallthrough;
    }

    this.context.inSwitch = prevInSwitch;

    if (hasDefault && allCasesReturn) {
      return "returns";
    }

    return "normal";
  }

  override visitCaseClause(node: CaseClause): ExecutionState {
    if (!node.consequent) {
      return "normal";
    }

    if (!Array.isArray(node.consequent)) {
      return this.visit(node.consequent);
    }

    let state: ExecutionState = "normal";
    for (const stmt of node.consequent) {
      if (state !== "normal") {
        Diagnostics.report(ErrorCode.W_UNREACHABLE_CODE, stmt.location, {});
        continue;
      }

      state = this.visit(stmt);
    }

    return state;
  }

  override visitForStmt(node: ForStmt): ExecutionState {
    const prevInLoop = this.context.inLoop;
    this.context.inLoop = true;

    if (node.init) {
      this.visit(node.init);
    }

    const isInfinite = node.condition === null;
    const bodyState = this.visit(node.body);

    if (isInfinite && !this.hasExit(bodyState)) {
      Diagnostics.report(ErrorCode.W_INFINITE_LOOP, node.location, {});
    }

    this.context.inLoop = prevInLoop;
    return "normal";
  }

  override visitWhileStmt(node: WhileStmt): ExecutionState {
    const prevInLoop = this.context.inLoop;
    this.context.inLoop = true;

    const constantCondition = this.evaluateConstantBoolean(node.condition);
    const bodyState = this.visit(node.body);

    if (constantCondition === true && !this.hasExit(bodyState)) {
      Diagnostics.report(ErrorCode.W_INFINITE_LOOP, node.location, {});
    }

    this.context.inLoop = prevInLoop;
    return "normal";
  }

  override visitLabel(_node: Label): ExecutionState {
    return "normal";
  }

  override visitGotoStmt(_node: GotoStmt): ExecutionState {
    return "normal";
  }

  override visitBreak(node: Break): ExecutionState {
    if (!this.context.inLoop && !this.context.inSwitch) {
      Diagnostics.report(ErrorCode.SEM_BREAK_OUTSIDE_LOOP, node.location, {});
    }
    return "breaks";
  }

  override visitContinue(node: Continue): ExecutionState {
    if (!this.context.inLoop) {
      Diagnostics.report(
        ErrorCode.SEM_CONTINUE_OUTSIDE_LOOP,
        node.location,
        {}
      );
    }
    return "continues";
  }

  override visitReturn(_node: Return): ExecutionState {
    return "returns";
  }

  override visitBreakpoint(_node: Breakpoint): ExecutionState {
    return "normal";
  }

  override visitIdentifier(_node: Identifier): ExecutionState {
    return "normal";
  }

  override visitBoolLiteral(_node: BoolLiteral): ExecutionState {
    return "normal";
  }

  override visitIntLiteral(_node: IntLiteral): ExecutionState {
    return "normal";
  }

  override visitFloatLiteral(_node: FloatLiteral): ExecutionState {
    return "normal";
  }

  override visitStringLiteral(_node: StringLiteral): ExecutionState {
    return "normal";
  }
}
