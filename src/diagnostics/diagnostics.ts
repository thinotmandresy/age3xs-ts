import { ErrorCode, getErrorDefinition } from "@/diagnostics/errors.ts";
import { SourceLocation } from "@/lexer/token.ts";
import { Configs } from "@/configs/configs.ts";

export type DiagnosticSeverity = "error" | "warning" | "info";

export interface Diagnostic {
  severity: DiagnosticSeverity;
  code: ErrorCode;
  message: string;
  location: SourceLocation;
}

export class Diagnostics {
  private static instance_: Diagnostics | null = null;
  private diagnostics: Diagnostic[] = [];

  private constructor() {}

  public static get instance(): Diagnostics {
    if (!Diagnostics.instance_) {
      Diagnostics.instance_ = new Diagnostics();
    }
    return Diagnostics.instance_;
  }

  public static report(
    code: ErrorCode,
    location: SourceLocation,
    providedParams?: Record<string, string>,
  ): void {
    const instance = Diagnostics.instance;
    const errdef = getErrorDefinition(code);

    if (errdef.severity === "warning") {
      if (Configs.policy === "lenient") {
        return;
      }

      if (Configs.isWarningDisabled(code)) {
        return;
      }
    }

    let message = errdef.message;
    const requiredParams = errdef.params;
    if (requiredParams) {
      for (const requiredParam of requiredParams) {
        if (!providedParams || !(requiredParam in providedParams)) {
          message = message.replace(
            `{${requiredParam}}`,
            `<internal bug: '${requiredParam}' param missing>`,
          );
        }
      }
    }

    if (providedParams) {
      for (const [key, value] of Object.entries(providedParams)) {
        message = message.replace(`{${key}}`, value);
      }
    }

    const severity =
      Configs.policy === "strict" && errdef.severity === "warning"
        ? "error"
        : errdef.severity;

    instance.diagnostics.push({
      severity,
      code,
      message,
      location,
    });
  }

  public static getErrors(): Diagnostic[] {
    return Diagnostics.instance.diagnostics.filter(
      (diagnostic) => diagnostic.severity === "error",
    );
  }

  public static getWarnings(): Diagnostic[] {
    return Diagnostics.instance.diagnostics.filter(
      (diagnostic) => diagnostic.severity === "warning",
    );
  }
}
