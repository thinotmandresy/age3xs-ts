import { ScopeBinder } from "./visitors/scope-binder.ts";
import { GotoChecker } from "./visitors/goto-checker.ts";
import { CallChecker } from "./visitors/call-checker.ts";
import { TypeChecker } from "./visitors/type-checker.ts";
import type { Program } from "@/parser/ast.ts";

export class Analyzer {
  public analyze(ast: Program): void {
    const scopeBinder = new ScopeBinder();
    scopeBinder.visit(ast);

    const gotoChecker = new GotoChecker();
    gotoChecker.visit(ast);

    const callChecker = new CallChecker();
    callChecker.visit(ast);

    const typeChecker = new TypeChecker();
    typeChecker.visit(ast);
  }
}
