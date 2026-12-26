import type { Edition, ScriptType, Policy } from "@/configs/configs.ts";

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
  configOverrides?: ConfigOverrides;
}

export function parseCLIArgs(args: string[]): CLIArgs | null {
  let scriptPath: string | null = null;
  let configPath: string | null = null;
  const configOverrides: ConfigOverrides = {};
  const disabledWarnings: string[] = [];

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg.startsWith("--") && arg.includes("=")) {
      const [option, ...valueParts] = arg.slice(2).split("=");
      const value = valueParts.join("=");

      switch (option) {
        case "config":
          configPath = value;
          break;
        case "edition":
          if (value === "definitive" || value === "legacy") {
            configOverrides.edition = value;
          }
          break;
        case "script-type":
          if (value === "rm" || value === "tr" || value === "ai") {
            configOverrides.scriptType = value;
          }
          break;
        case "policy":
          if (value === "strict" || value === "moderate" || value === "lenient") {
            configOverrides.policy = value;
          }
          break;
        case "disable-warning":
          if (value) {
            disabledWarnings.push(value);
          }
          break;
        case "ai-dump-path":
          if (value) {
            configOverrides.aiDumpPath = value;
          }
          break;
      }
    } else if (arg === "--config" && i + 1 < args.length) {
      configPath = args[i + 1];
      i++;
    } else if (arg === "--edition" && i + 1 < args.length) {
      const value = args[i + 1];
      if (value === "definitive" || value === "legacy") {
        configOverrides.edition = value;
      }
      i++;
    } else if (arg === "--script-type" && i + 1 < args.length) {
      const value = args[i + 1];
      if (value === "rm" || value === "tr" || value === "ai") {
        configOverrides.scriptType = value;
      }
      i++;
    } else if (arg === "--policy" && i + 1 < args.length) {
      const value = args[i + 1];
      if (value === "strict" || value === "moderate" || value === "lenient") {
        configOverrides.policy = value;
      }
      i++;
    } else if (arg === "--disable-warning" && i + 1 < args.length) {
      const value = args[i + 1];
      if (value) {
        disabledWarnings.push(value);
      }
      i++;
    } else if (arg === "--ai-dump-path" && i + 1 < args.length) {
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
    configOverrides: Object.keys(configOverrides).length > 0 ? configOverrides : undefined,
  };
}
