import type { Edition, Policy, ScriptType } from "@/configs/configs.ts";

export interface ConfigOverrides {
  edition?: Edition;
  scriptType?: ScriptType;
  policy?: Policy;
  disabledWarnings?: string[];
  aiDumpPath?: string;
}

interface CLIArgs {
  scriptPath: string;
  configPath?: string;
  rootDir?: string;
  configOverrides?: ConfigOverrides;
}

export function parseCLIArgs(args: string[]): CLIArgs | null {
  let scriptPath: string | null = null;
  let configPath: string | null = null;
  let rootDir: string | null = null;
  const configOverrides: ConfigOverrides = {};
  const disabledWarnings: string[] = [];

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if ((arg.startsWith("--") || arg.startsWith("-")) && arg.includes("=")) {
      const prefixLength = arg.startsWith("--") ? 2 : 1;
      const [option, ...valueParts] = arg.slice(prefixLength).split("=");
      const value = valueParts.join("=");

      switch (option) {
        case "config":
        case "c":
          configPath = value;
          break;
        case "root":
        case "r":
          if (value) {
            rootDir = value;
          }
          break;
        case "edition":
        case "e":
          if (value === "definitive" || value === "legacy") {
            configOverrides.edition = value;
          }
          break;
        case "script-type":
        case "t":
          if (value === "rm" || value === "tr" || value === "ai") {
            configOverrides.scriptType = value;
          }
          break;
        case "policy":
        case "p":
          if (
            value === "strict" || value === "moderate" || value === "lenient"
          ) {
            configOverrides.policy = value;
          }
          break;
        case "disable-warning":
        case "w":
          if (value) {
            disabledWarnings.push(
              ...value
                .split(",")
                .map((code) => code.trim())
                .filter(Boolean),
            );
          }
          break;
        case "ai-dump-path":
        case "a":
          if (value) {
            configOverrides.aiDumpPath = value;
          }
          break;
      }
    } else if ((arg === "--config" || arg === "-c") && i + 1 < args.length) {
      configPath = args[i + 1];
      i++;
    } else if ((arg === "--root" || arg === "-r") && i + 1 < args.length) {
      rootDir = args[i + 1];
      i++;
    } else if ((arg === "--edition" || arg === "-e") && i + 1 < args.length) {
      const value = args[i + 1];
      if (value === "definitive" || value === "legacy") {
        configOverrides.edition = value;
      }
      i++;
    } else if (
      (arg === "--script-type" || arg === "-t") && i + 1 < args.length
    ) {
      const value = args[i + 1];
      if (value === "rm" || value === "tr" || value === "ai") {
        configOverrides.scriptType = value;
      }
      i++;
    } else if ((arg === "--policy" || arg === "-p") && i + 1 < args.length) {
      const value = args[i + 1];
      if (value === "strict" || value === "moderate" || value === "lenient") {
        configOverrides.policy = value;
      }
      i++;
    } else if (
      (arg === "--disable-warning" || arg === "-w") && i + 1 < args.length
    ) {
      const value = args[i + 1];
      if (value) {
        disabledWarnings.push(
          ...value
            .split(",")
            .map((code) => code.trim())
            .filter(Boolean),
        );
      }
      i++;
    } else if (
      (arg === "--ai-dump-path" || arg === "-a") && i + 1 < args.length
    ) {
      configOverrides.aiDumpPath = args[i + 1];
      i++;
    } else if (!scriptPath && !arg.startsWith("--")) {
      scriptPath = arg;
    }
  }

  if (!scriptPath) {
    return null;
  }

  if (disabledWarnings.length > 0) {
    configOverrides.disabledWarnings = disabledWarnings;
  }

  return {
    scriptPath,
    configPath: configPath ?? undefined,
    rootDir: rootDir ?? undefined,
    configOverrides: Object.keys(configOverrides).length > 0
      ? configOverrides
      : undefined,
  };
}
