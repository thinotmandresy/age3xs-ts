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

  SEM_DUPLICATE_SYMBOL = "E40001",
  SEM_UNDEFINED_SYMBOL = "E40002",
  SEM_NOT_A_LABEL = "E40003",
  SEM_UNDEFINED_LABEL = "E40004",
  SEM_GOTO_AT_TOP_LEVEL = "E40005",
  SEM_LABEL_AT_TOP_LEVEL = "E40006",
  SEM_TOO_MANY_ARGUMENTS = "E40007",
  SEM_RULE_NOT_CALLABLE = "E40008",
  SEM_ARGUMENT_TYPE_MISMATCH = "E40009",
  SEM_INITIALIZER_TYPE_MISMATCH = "E40010",
  SEM_DEFAULT_VALUE_TYPE_MISMATCH = "E40011",
  SEM_CONDITION_NOT_BOOL = "E40012",
  SEM_INCOMPATIBLE_BINARY_OPERANDS = "E40013",
  SEM_INCOMPATIBLE_UNARY_OPERAND = "E40014",
  SEM_RETURN_TYPE_MISMATCH = "E40015",
  SEM_MEMBER_ACCESS_ON_PRIMITIVE = "E40016",
  SEM_UNDEFINED_MEMBER = "E40017",
  SEM_ASSIGNMENT_TYPE_MISMATCH = "E40018",
  SEM_INVALID_ASSIGNMENT_TARGET = "E40019",
  SEM_MISSING_RETURN = "E40020",
  SEM_BREAK_OUTSIDE_LOOP = "E40021",
  SEM_CONTINUE_OUTSIDE_LOOP = "E40022",
  SEM_UNINITIALIZED_VARIABLE = "E40023",
  SEM_ASSIGNMENT_TO_CONST = "E40024",
  SEM_ASSIGNMENT_TO_LOOP_COUNTER = "E40025",
  SEM_INVALID_CONST_INITIALIZER = "E40026",
  SEM_MISSING_MAIN = "E40027",
  SEM_CONFLICTING_RULE_ATTRIBUTES = "E40028",
  SEM_UNDEFINED_TYPE = "E40029",
  SEM_INVALID_REFERENCE = "E40030",
  SEM_FUNC_REF_SIGN_MISMATCH = "E40031",
  SEM_LEGACY_UNSUPPORTED_OPERATOR = "E40032",
  SEM_LEGACY_UNSUPPORTED_NON_IDENTIFIER_CALLEE = "E40033",
  SEM_LEGACY_UNSUPPORTED_LAMBDA = "E40034",
  SEM_LEGACY_UNSUPPORTED_MEMBER_ACCESS = "E40035",
  SEM_LEGACY_UNSUPPORTED_ELEMENT_ACCESS = "E40036",
  SEM_SCALAR_VECTOR_MULTIPLICATION_ORDER = "E40037",
  SEM_VECTOR_VECTOR_MULTIPLICATION = "E40038",
  SEM_VECTOR_VECTOR_DIVISION = "E40039",
  SEM_UNDEFINED_FUNCTION = "E40040",
  SEM_UNDEFINED_RULE = "E40041",
  SEM_UNARY_MINUS_LITERAL_ONLY = "E40042",

  // Control flow warnings
  W_UNREACHABLE_CODE = "W10001",
  W_UNREACHABLE_BRANCH = "W10002",
  W_SWITCH_FALLTHROUGH = "W10004",

  // Data flow warnings
  W_UNUSED_VARIABLE = "W11001",
  W_WRITE_ONLY_VARIABLE = "W11002",
  W_UNUSED_PARAMETER = "W11003",
  W_COULD_BE_CONST = "W11004",
  W_UNUSED_FUNCTION = "W11005",
  W_UNUSED_RULE = "W11006",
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

  [ErrorCode.SEM_DUPLICATE_SYMBOL]: {
    severity: "error",
    message: "Symbol '{name}' is already defined at {existingFile}:{existingLine}:{existingColumn}.",
    params: ["name", "existingFile", "existingLine", "existingColumn"],
  },
  [ErrorCode.SEM_UNDEFINED_SYMBOL]: {
    severity: "error",
    message: "Undefined symbol '{name}'.",
    params: ["name"],
  },
  [ErrorCode.SEM_NOT_A_LABEL]: {
    severity: "error",
    message: "'{name}' is not a label (it is a {kind}).",
    params: ["name", "kind"],
  },
  [ErrorCode.SEM_UNDEFINED_LABEL]: {
    severity: "error",
    message: "Undefined label '{label}'.",
    params: ["label"],
  },
  [ErrorCode.SEM_GOTO_AT_TOP_LEVEL]: {
    severity: "error",
    message: "goto statement to '{label}' is not allowed at top level.",
    params: ["label"],
  },
  [ErrorCode.SEM_LABEL_AT_TOP_LEVEL]: {
    severity: "error",
    message: "Label '{name}' is not allowed at top level.",
    params: ["name"],
  },
  [ErrorCode.SEM_TOO_MANY_ARGUMENTS]: {
    severity: "error",
    message: "Function '{name}' expects at most {expected} argument(s), but {received} were provided.",
    params: ["name", "expected", "received"],
  },
  [ErrorCode.SEM_RULE_NOT_CALLABLE]: {
    severity: "error",
    message: "Rule '{name}' cannot be called with arguments.",
    params: ["name"],
  },
  [ErrorCode.SEM_ARGUMENT_TYPE_MISMATCH]: {
    severity: "error",
    message: "Argument {position} of function '{name}' expects type '{expected}', but got '{actual}'.",
    params: ["position", "name", "expected", "actual"],
  },
  [ErrorCode.SEM_INITIALIZER_TYPE_MISMATCH]: {
    severity: "error",
    message: "Variable '{name}' of type '{expected}' cannot be initialized with value of type '{actual}'.",
    params: ["name", "expected", "actual"],
  },
  [ErrorCode.SEM_DEFAULT_VALUE_TYPE_MISMATCH]: {
    severity: "error",
    message: "Parameter '{name}' of type '{expected}' cannot have default value of type '{actual}'.",
    params: ["name", "expected", "actual"],
  },
  [ErrorCode.SEM_CONDITION_NOT_BOOL]: {
    severity: "error",
    message: "Condition must be of type 'bool', but got '{actual}'.",
    params: ["actual"],
  },
  [ErrorCode.SEM_INCOMPATIBLE_BINARY_OPERANDS]: {
    severity: "error",
    message: "Binary operator '{operator}' cannot be applied to types '{left}' and '{right}'.",
    params: ["operator", "left", "right"],
  },
  [ErrorCode.SEM_INCOMPATIBLE_UNARY_OPERAND]: {
    severity: "error",
    message: "Unary operator '{operator}' cannot be applied to type '{operand}'.",
    params: ["operator", "operand"],
  },
  [ErrorCode.SEM_RETURN_TYPE_MISMATCH]: {
    severity: "error",
    message: "Function with return type '{expected}' cannot return value of type '{actual}'.",
    params: ["expected", "actual"],
  },
  [ErrorCode.SEM_MEMBER_ACCESS_ON_PRIMITIVE]: {
    severity: "error",
    message: "Cannot access member '{member}' on primitive type '{type}'.",
    params: ["member", "type"],
  },
  [ErrorCode.SEM_UNDEFINED_MEMBER]: {
    severity: "error",
    message: "Type '{type}' has no member named '{member}'.",
    params: ["type", "member"],
  },
  [ErrorCode.SEM_ASSIGNMENT_TYPE_MISMATCH]: {
    severity: "error",
    message: "Cannot assign value of type '{source}' to target of type '{target}'.",
    params: ["source", "target"],
  },
  [ErrorCode.SEM_INVALID_ASSIGNMENT_TARGET]: {
    severity: "error",
    message: "Invalid assignment target. Left-hand side must be a variable or member expression.",
    params: [],
  },
  [ErrorCode.SEM_MISSING_RETURN]: {
    severity: "error",
    message: "Function '{name}' with return type '{returnType}' must return a value on all code paths.",
    params: ["name", "returnType"],
  },
  [ErrorCode.SEM_BREAK_OUTSIDE_LOOP]: {
    severity: "error",
    message: "'break' statement is only allowed inside loops or switch statements.",
    params: [],
  },
  [ErrorCode.SEM_CONTINUE_OUTSIDE_LOOP]: {
    severity: "error",
    message: "'continue' statement is only allowed inside loops.",
    params: [],
  },
  [ErrorCode.SEM_UNINITIALIZED_VARIABLE]: {
    severity: "error",
    message: "Variable '{name}' of primitive type '{type}' must be initialized.",
    params: ["name", "type"],
  },
  [ErrorCode.SEM_ASSIGNMENT_TO_CONST]: {
    severity: "error",
    message: "Cannot assign to const variable '{name}'.",
    params: ["name"],
  },
  [ErrorCode.SEM_ASSIGNMENT_TO_LOOP_COUNTER]: {
    severity: "error",
    message: "Cannot assign to loop counter '{name}' inside legacy for loop body.",
    params: ["name"],
  },
  [ErrorCode.SEM_INVALID_CONST_INITIALIZER]: {
    severity: "error",
    message: "Const variable '{name}' must be initialized with a literal, const variable, or negated literal.",
    params: ["name"],
  },
  [ErrorCode.SEM_MISSING_MAIN]: {
    severity: "error",
    message: "Missing required 'main' function. Every XS script must define a 'main' function.",
    params: [],
  },
  [ErrorCode.SEM_CONFLICTING_RULE_ATTRIBUTES]: {
    severity: "error",
    message: "Rule '{name}' has both 'active' and 'inactive' attributes. Only one may be specified.",
    params: ["name"],
  },
  [ErrorCode.SEM_UNDEFINED_TYPE]: {
    severity: "error",
    message: "Undefined type '{type}'.",
    params: ["type"],
  },
  [ErrorCode.SEM_INVALID_REFERENCE]: {
    severity: "error",
    message: "Argument {position} of function '{function}' expects reference to {expectedKind}, but '{name}' is a {actualKind}.",
    params: ["position", "function", "expectedKind", "name", "actualKind"],
  },
  [ErrorCode.SEM_FUNC_REF_SIGN_MISMATCH]: {
    severity: "error",
    message: "Argument {position} of function '{function}' expects function signature '{expected}', but got '{actual}'.",
    params: ["position", "function", "expected", "actual"],
  },
  [ErrorCode.SEM_UNDEFINED_FUNCTION]: {
    severity: "error",
    message: "Could not find any function named '{name}'.",
    params: ["name"],
  },
  [ErrorCode.SEM_UNDEFINED_RULE]: {
    severity: "error",
    message: "Could not find any rule named '{name}'.",
    params: ["name"],
  },
  [ErrorCode.SEM_UNARY_MINUS_LITERAL_ONLY]: {
    severity: "error",
    message: "Unary operator '-' is only supported for integer and float literals.",
    params: [],
  },
  [ErrorCode.SEM_LEGACY_UNSUPPORTED_OPERATOR]: {
    severity: "error",
    message: "{operatorType} operator '{operator}' is not supported in the legacy edition.",
    params: ["operatorType", "operator"],
  },
  [ErrorCode.SEM_LEGACY_UNSUPPORTED_NON_IDENTIFIER_CALLEE]: {
    severity: "error",
    message: "Non-identifier callees are not supported in the legacy edition. The callee must be a simple identifier.",
    params: [],
  },
  [ErrorCode.SEM_LEGACY_UNSUPPORTED_LAMBDA]: {
    severity: "error",
    message: "Lambda expressions are not supported in the legacy edition.",
    params: [],
  },
  [ErrorCode.SEM_LEGACY_UNSUPPORTED_MEMBER_ACCESS]: {
    severity: "error",
    message: "Member access (.) is not supported in the legacy edition.",
    params: [],
  },
  [ErrorCode.SEM_LEGACY_UNSUPPORTED_ELEMENT_ACCESS]: {
    severity: "error",
    message: "Element access ([]) is not supported in the legacy edition.",
    params: [],
  },
  [ErrorCode.SEM_SCALAR_VECTOR_MULTIPLICATION_ORDER]: {
    severity: "error",
    message: "Vector multiplication requires the vector to be on the left-hand side: 'vector * number', not 'number * vector'.",
    params: [],
  },
  [ErrorCode.SEM_VECTOR_VECTOR_MULTIPLICATION]: {
    severity: "error",
    message: "Vector-to-vector multiplication is not defined in the game and would produce unpredictable results.",
    params: [],
  },
  [ErrorCode.SEM_VECTOR_VECTOR_DIVISION]: {
    severity: "error",
    message: "Vector-to-vector division is not defined in the game and would produce unpredictable results.",
    params: [],
  },

  [ErrorCode.W_UNREACHABLE_CODE]: {
    severity: "warning",
    message: "Unreachable code detected.",
    params: [],
  },
  [ErrorCode.W_UNREACHABLE_BRANCH]: {
    severity: "warning",
    message: "Branch condition is always {value}, making the {branch} branch unreachable.",
    params: ["value", "branch"],
  },
  [ErrorCode.W_SWITCH_FALLTHROUGH]: {
    severity: "warning",
    message: "Case clause falls through to next case. Add 'break' or 'return'.",
    params: [],
  },

  [ErrorCode.W_UNUSED_VARIABLE]: {
    severity: "warning",
    message: "Variable '{name}' is declared but never used.",
    params: ["name"],
  },
  [ErrorCode.W_WRITE_ONLY_VARIABLE]: {
    severity: "warning",
    message: "Variable '{name}' is assigned but never read.",
    params: ["name"],
  },
  [ErrorCode.W_UNUSED_PARAMETER]: {
    severity: "warning",
    message: "Parameter '{name}' is declared but never used in function body.",
    params: ["name"],
  },
  [ErrorCode.W_COULD_BE_CONST]: {
    severity: "warning",
    message:
      "Variable '{name}' is never reassigned and could be declared as 'const'.",
    params: ["name"],
  },
  [ErrorCode.W_UNUSED_FUNCTION]: {
    severity: "warning",
    message:
      "Function '{name}' is declared but never reachable from main or an active rule.",
    params: ["name"],
  },
  [ErrorCode.W_UNUSED_RULE]: {
    severity: "warning",
    message: "Rule '{name}' is declared but never reachable.",
    params: ["name"],
  },
};

export function getErrorDefinition(code: ErrorCode): ErrorDefinition {
  return ErrorRegistry[code];
}
