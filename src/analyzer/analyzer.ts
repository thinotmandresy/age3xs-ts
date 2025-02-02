import { ScopeBinder } from "./visitors/scope-binder.ts";
import { CallChainChecker } from "./visitors/call-chain-checker.ts";
import { GotoChecker } from "./visitors/goto-checker.ts";
import { CallChecker } from "./visitors/call-checker.ts";
import { TypeChecker } from "./visitors/type-checker.ts";
import { ControlFlowChecker } from "./visitors/control-flow-checker.ts";
import { DataFlowChecker } from "./visitors/data-flow-checker.ts";
import { registerBuiltins } from "./builtins/builtins.ts";
import { SymbolTable } from "./symbol.ts";
import type { Program } from "@/parser/ast.ts";

export class Analyzer {
  public async analyze(ast: Program): Promise<void> {
    const globalScope = new SymbolTable(null);
    await registerBuiltins(globalScope);

    const scopeBinder = new ScopeBinder(globalScope);
    scopeBinder.visit(ast);

    const callChainChecker = new CallChainChecker();
    callChainChecker.visit(ast);

    const gotoChecker = new GotoChecker();
    gotoChecker.visit(ast);

    const callChecker = new CallChecker();
    callChecker.visit(ast);

    const typeChecker = new TypeChecker();
    typeChecker.visit(ast);

    const controlFlowChecker = new ControlFlowChecker();
    controlFlowChecker.visit(ast);

    const dataFlowChecker = new DataFlowChecker();
    dataFlowChecker.visit(ast);
  }
}
