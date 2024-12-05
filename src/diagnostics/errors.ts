import { DiagnosticSeverity } from "@/diagnostics/diagnostics.ts";

export interface ErrorDefinition {
  readonly severity: DiagnosticSeverity;
  readonly message: string;
  readonly params?: readonly string[];
}

export enum ErrorCode {
  UNKNOWN_ERROR = "UNKNOWN_ERROR",

  FS_FILE_NOT_FOUND = "E00001",
  FS_PERMISSION_DENIED = "E00002",
  FS_IS_A_DIRECTORY = "E00003",

  LEX_UNTERMINATED_STRING = "E10001",
  LEX_INVALID_NUMBER = "E10002",
  LEX_UNKNOWN_CHAR = "E10003",

  SYN_TOKEN_MISMATCH = "E20001",

  INCLUDE_CIRCULAR = "E30001",
  INCLUDE_DUPLICATE = "E30002",
}

const ErrorRegistry: Record<ErrorCode, ErrorDefinition> = {
  [ErrorCode.UNKNOWN_ERROR]: {
    severity: "error",
    message: "An unknown error occurred.",
  },

  [ErrorCode.FS_FILE_NOT_FOUND]: {
    severity: "error",
    message: "File not found.",
  },
  [ErrorCode.FS_PERMISSION_DENIED]: {
    severity: "error",
    message: "Permission denied.",
  },
  [ErrorCode.FS_IS_A_DIRECTORY]: {
    severity: "error",
    message: "Is a directory.",
  },

  [ErrorCode.LEX_UNTERMINATED_STRING]: {
    severity: "error",
    message: "Unterminated string literal.",
  },
  [ErrorCode.LEX_INVALID_NUMBER]: {
    severity: "error",
    message: "Invalid number literal.",
  },
  [ErrorCode.LEX_UNKNOWN_CHAR]: {
    severity: "error",
    message: "Unknown character : {char}.",
    params: ["char"],
  },

  [ErrorCode.SYN_TOKEN_MISMATCH]: {
    severity: "error",
    message: "Expected token {expected}, but found {found}.",
    params: ["expected", "found"],
  },

  [ErrorCode.INCLUDE_CIRCULAR]: {
    severity: "error",
    message: "Circular include detected: {cycle}.",
    params: ["cycle"],
  },
  [ErrorCode.INCLUDE_DUPLICATE]: {
    severity: "error",
    message: "Duplicate include detected: {file}.",
    params: ["file"],
  },
};

export function getErrorDefinition(code: ErrorCode): ErrorDefinition {
  return ErrorRegistry[code];
}
