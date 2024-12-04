interface CLIArgs {
  scriptPath: string;
  configPath?: string;
}

export function parseCLIArgs(args: string[]): CLIArgs | null {
  let scriptPath: string | null = null;
  let configPath: string | null = null;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--config" && i + 1 < args.length) {
      configPath = args[i + 1];
      i++;
    } else if (!scriptPath) {
      scriptPath = args[i];
    }
  }

  if (!scriptPath) {
    return null;
  }

  return {
    scriptPath,
    configPath: configPath ?? undefined,
  };
}
