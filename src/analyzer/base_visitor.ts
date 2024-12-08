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
  Stmt,
  StringLiteral,
  SwitchStmt,
  TernaryExpr,
  UnaryExpr,
  VarDef,
  WhileStmt,
} from "@/parser/ast.ts";
import type { Visitor } from "../analyzer/visitor.ts";

export abstract class BaseVisitor<T> implements Visitor<T> {
  abstract visitError(node: ErrorNode): T;

  visitProgram(node: Program): T {
    for (const stmt of node.stmts) {
      this.visit(stmt);
    }
    return this.defaultResult();
  }

  abstract visitInclude(node: Include): T;

  visitBlock(node: Block): T {
    for (const stmt of node.stmts) {
      this.visit(stmt);
    }
    return this.defaultResult();
  }

  visitRuleDef(node: RuleDef): T {
    this.visit(node.body);
    return this.defaultResult();
  }

  visitVarDef(node: VarDef): T {
    if (node.initializer) {
      this.visit(node.initializer);
    }
    return this.defaultResult();
  }

  visitFuncDef(node: FuncDef): T {
    for (const param of node.params) {
      this.visit(param);
    }
    this.visit(node.body);
    return this.defaultResult();
  }

  visitParam(node: Param): T {
    if (node.defaultValue) {
      this.visit(node.defaultValue);
    }
    return this.defaultResult();
  }

  visitClassDef(node: ClassDef): T {
    for (const member of node.members) {
      this.visit(member);
    }
    return this.defaultResult();
  }

  visitIfStmt(node: IfStmt): T {
    this.visit(node.condition);
    this.visit(node.consequent);
    if (node.alternate) {
      this.visit(node.alternate);
    }
    return this.defaultResult();
  }

  visitSwitchStmt(node: SwitchStmt): T {
    this.visit(node.discriminant);
    for (const caseClause of node.cases) {
      this.visit(caseClause);
    }
    return this.defaultResult();
  }

  visitCaseClause(node: CaseClause): T {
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
    return this.defaultResult();
  }

  visitForStmt(node: ForStmt): T {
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
    return this.defaultResult();
  }

  visitWhileStmt(node: WhileStmt): T {
    this.visit(node.condition);
    this.visit(node.body);
    return this.defaultResult();
  }

  abstract visitLabel(node: Label): T;
  abstract visitGotoStmt(node: GotoStmt): T;
  abstract visitBreak(node: Break): T;
  abstract visitContinue(node: Continue): T;

  visitReturn(node: Return): T {
    if (node.argument) {
      this.visit(node.argument);
    }
    return this.defaultResult();
  }

  abstract visitBreakpoint(node: Breakpoint): T;

  visitBinaryExpr(node: BinaryExpr): T {
    this.visit(node.left);
    this.visit(node.right);
    return this.defaultResult();
  }

  visitUnaryExpr(node: UnaryExpr): T {
    this.visit(node.operand);
    return this.defaultResult();
  }

  visitTernaryExpr(node: TernaryExpr): T {
    this.visit(node.condition);
    this.visit(node.consequent);
    this.visit(node.alternate);
    return this.defaultResult();
  }

  visitCallExpr(node: CallExpr): T {
    this.visit(node.callee);
    for (const arg of node.args) {
      this.visit(arg);
    }
    return this.defaultResult();
  }

  visitMemberExpr(node: MemberExpr): T {
    this.visit(node.object);
    this.visit(node.property);
    return this.defaultResult();
  }

  visitLambdaExpr(node: LambdaExpr): T {
    for (const capture of node.captureList) {
      this.visit(capture);
    }
    for (const param of node.params) {
      this.visit(param);
    }
    this.visit(node.body);
    return this.defaultResult();
  }

  abstract visitIdentifier(node: Identifier): T;
  abstract visitBoolLiteral(node: BoolLiteral): T;
  abstract visitIntLiteral(node: IntLiteral): T;
  abstract visitFloatLiteral(node: FloatLiteral): T;
  abstract visitStringLiteral(node: StringLiteral): T;

  visitExprStmt(node: ExprStmt): T {
    this.visit(node.expr);
    return this.defaultResult();
  }

  visit(node: Stmt): T {
    switch (node.kind) {
      case "Error":
        return this.visitError(node as ErrorNode);
      case "Program":
        return this.visitProgram(node as Program);
      case "Include":
        return this.visitInclude(node as Include);
      case "Block":
        return this.visitBlock(node as Block);
      case "RuleDef":
        return this.visitRuleDef(node as RuleDef);
      case "VarDef":
        return this.visitVarDef(node as VarDef);
      case "FuncDef":
        return this.visitFuncDef(node as FuncDef);
      case "Param":
        return this.visitParam(node as Param);
      case "ClassDef":
        return this.visitClassDef(node as ClassDef);
      case "IfStmt":
        return this.visitIfStmt(node as IfStmt);
      case "SwitchStmt":
        return this.visitSwitchStmt(node as SwitchStmt);
      case "CaseClause":
        return this.visitCaseClause(node as CaseClause);
      case "ForStmt":
        return this.visitForStmt(node as ForStmt);
      case "WhileStmt":
        return this.visitWhileStmt(node as WhileStmt);
      case "Label":
        return this.visitLabel(node as Label);
      case "GotoStmt":
        return this.visitGotoStmt(node as GotoStmt);
      case "Break":
        return this.visitBreak(node as Break);
      case "Continue":
        return this.visitContinue(node as Continue);
      case "Return":
        return this.visitReturn(node as Return);
      case "Breakpoint":
        return this.visitBreakpoint(node as Breakpoint);
      case "BinaryExpr":
        return this.visitBinaryExpr(node as BinaryExpr);
      case "UnaryExpr":
        return this.visitUnaryExpr(node as UnaryExpr);
      case "TernaryExpr":
        return this.visitTernaryExpr(node as TernaryExpr);
      case "CallExpr":
        return this.visitCallExpr(node as CallExpr);
      case "MemberExpr":
        return this.visitMemberExpr(node as MemberExpr);
      case "LambdaExpr":
        return this.visitLambdaExpr(node as LambdaExpr);
      case "Identifier":
        return this.visitIdentifier(node as Identifier);
      case "BoolLiteral":
        return this.visitBoolLiteral(node as BoolLiteral);
      case "IntLiteral":
        return this.visitIntLiteral(node as IntLiteral);
      case "FloatLiteral":
        return this.visitFloatLiteral(node as FloatLiteral);
      case "StringLiteral":
        return this.visitStringLiteral(node as StringLiteral);
      case "ExprStmt":
        return this.visitExprStmt(node as ExprStmt);
    }
  }

  protected abstract defaultResult(): T;
}
