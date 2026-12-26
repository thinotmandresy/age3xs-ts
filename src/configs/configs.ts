export type Edition = "definitive" | "legacy";
export type ScriptType = "rm" | "tr" | "ai";
export type Policy = "strict" | "moderate" | "lenient";

const EDITIONS = ["definitive", "legacy"] as const;
const SCRIPT_TYPES = ["rm", "tr", "ai"] as const;
const POLICIES = ["strict", "moderate", "lenient"] as const;

export interface Config {
  edition: Edition;
  scriptType: ScriptType;
  policy: Policy;
  disabledWarnings: string[];
  aiDumpPath?: string;
}

export class Configs {
  private static instance_: Configs | null = null;

  private readonly options: Config;

  private static readonly DEFAULT_CONFIG: Config = {
    edition: "definitive",
    scriptType: "rm",
    policy: "moderate",
    disabledWarnings: [],
  };

  private constructor(config: Config) {
    this.options = config;
  }

  public static init(configPath?: string, scriptDir?: string, overrides?: Partial<Config>): void {
    if (Configs.instance_) {
      throw new Error("Can only call Configs.init() once.");
    }
    const loadedConfig = Configs.loadAndParse(configPath, scriptDir);
    const finalConfig = overrides ? { ...loadedConfig, ...overrides } : loadedConfig;

    // Merge disabled warnings arrays if both exist
    if (overrides?.disabledWarnings && loadedConfig.disabledWarnings.length > 0) {
      finalConfig.disabledWarnings = [
        ...loadedConfig.disabledWarnings,
        ...overrides.disabledWarnings,
      ];
    }

    Configs.instance_ = new Configs(finalConfig);
  }

  public static get instance(): Configs {
    if (!Configs.instance_) {
      throw new Error("Must call Configs.init() before use.");
    }
    return Configs.instance_;
  }

  public static get edition(): Edition {
    return Configs.instance.options.edition;
  }

  public static get scriptType(): ScriptType {
    return Configs.instance.options.scriptType;
  }

  public static get policy(): Policy {
    return Configs.instance.options.policy;
  }

  public static get disabledWarnings(): readonly string[] {
    return Configs.instance.options.disabledWarnings;
  }

  public static get aiDumpPath(): string | undefined {
    return Configs.instance.options.aiDumpPath;
  }

  public static isWarningDisabled(warningCode: string): boolean {
    return Configs.instance.options.disabledWarnings.includes(warningCode);
  }

  private static loadAndParse(configPath?: string, scriptDir?: string): Config {
    if (!configPath) {
      if (scriptDir) {
        configPath = `${scriptDir}/age3xs.cfg`;
      } else {
        configPath = new URL("./age3xs.cfg", import.meta.url).pathname;
      }
    }

    let configText: string;
    try {
      configText = Deno.readTextFileSync(configPath);
    } catch (error) {
      if (error instanceof Deno.errors.NotFound) {
        return { ...Configs.DEFAULT_CONFIG };
      }
      throw error;
    }

    return Configs.parseConfig(configText);
  }

  private static parseConfig(text: string): Config {
    const config: Config = { ...Configs.DEFAULT_CONFIG };

    for (const line of text.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;

      const [key, ...valueParts] = trimmed.split("=");
      const value = valueParts.join("=").trim();

      switch (key.trim()) {
        case "edition":
          if ((EDITIONS as readonly string[]).includes(value)) {
            config.edition = value as Edition;
          }
          break;

        case "script-type":
          if ((SCRIPT_TYPES as readonly string[]).includes(value)) {
            config.scriptType = value as ScriptType;
          }
          break;

        case "policy":
          if ((POLICIES as readonly string[]).includes(value)) {
            config.policy = value as Policy;
          }
          break;

        case "disable_warnings":
          if (value) {
            config.disabledWarnings = value
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean);
          }
          break;

        case "ai-dump-path":
          if (value) {
            config.aiDumpPath = value;
          }
          break;
      }
    }

    return config;
  }
}
