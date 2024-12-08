import { ScopeBinder } from "./visitors/scope-binder.ts";
import { GotoChecker } from "./visitors/goto-checker.ts";
import type { Program } from "@/parser/ast.ts";

export class Analyzer {
  public analyze(ast: Program): void {
    const scopeBinder = new ScopeBinder();
    scopeBinder.visit(ast);

    const gotoChecker = new GotoChecker();
    gotoChecker.visit(ast);
  }
}
