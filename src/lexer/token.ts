export interface SourceLocation {
  file: string;
  line: number;
  column: number;
}

export function SourceLocation(file: string, line: number, column: number): SourceLocation {
  return { file, line, column };
}

export enum TokenType {
  EOF,

  UNKNOWN,

  INCLUDE,

  IDENTIFIER,
  BOOL_LIT, INT_LIT, FLOAT_LIT, STRING_LIT,

  MUTABLE, EXTERN, CONST, STATIC,
  PRIMITIVE, CLASS,
  RULE, RULE_ATTRIBUTE,

  IF, ELSE, SWITCH, CASE, DEFAULT, LABEL,
  BREAK, CONTINUE, RETURN, GOTO, BREAKPOINT,
  WHILE, FOR,

  PLUS, MINUS, STAR, SLASH, PERCENT,
  EQ, NEQ, LT, LTE, GT, GTE,
  BANG, AND, OR,
  INCR, DECR,
  ASSIGN, PLUS_ASSIGN, MINUS_ASSIGN, STAR_ASSIGN, SLASH_ASSIGN, PERCENT_ASSIGN,
  AND_ASSIGN, OR_ASSIGN, XOR_ASSIGN, LSHIFT_ASSIGN, RSHIFT_ASSIGN,
  BIT_AND, BIT_OR, BIT_XOR, BIT_NOT, LSHIFT, RSHIFT,

  LPAREN, RPAREN, LBRACE, RBRACE, LSQUARE, RSQUARE,

  DOT, ARROW, COMMA, SEMI, COLON, QUESTION,
}

export interface Token {
  type: TokenType;
  lexeme: string;
  location: SourceLocation;
}

export function Token(type: TokenType, lexeme: string, location: SourceLocation): Token {
  return { type, lexeme, location };
}

export function tokenTypeToString(type: TokenType): string {
  return TokenTypeNames[type] || "Unknown";
}

export function keywordToTokenType(keyword: string): TokenType | null {
  return KEYWORDS[keyword] || null;
}

const KEYWORDS: { [key: string]: TokenType } = {
  include: TokenType.INCLUDE,

  mutable: TokenType.MUTABLE,
  extern: TokenType.EXTERN,
  const: TokenType.CONST,
  static: TokenType.STATIC,
  class: TokenType.CLASS,

  void: TokenType.PRIMITIVE,
  bool: TokenType.PRIMITIVE,
  int: TokenType.PRIMITIVE,
  float: TokenType.PRIMITIVE,
  string: TokenType.PRIMITIVE,
  vector: TokenType.PRIMITIVE,

  rule: TokenType.RULE,
  active: TokenType.RULE_ATTRIBUTE,
  inactive: TokenType.RULE_ATTRIBUTE,
  runImmediately: TokenType.RULE_ATTRIBUTE,
  highFrequency: TokenType.RULE_ATTRIBUTE,
  minInterval: TokenType.RULE_ATTRIBUTE,
  maxInterval: TokenType.RULE_ATTRIBUTE,
  priority: TokenType.RULE_ATTRIBUTE,
  group: TokenType.RULE_ATTRIBUTE,

  if: TokenType.IF,
  else: TokenType.ELSE,
  switch: TokenType.SWITCH,
  case: TokenType.CASE,
  default: TokenType.DEFAULT,
  label: TokenType.LABEL,
  break: TokenType.BREAK,
  continue: TokenType.CONTINUE,
  return: TokenType.RETURN,
  goto: TokenType.GOTO,
  breakpoint: TokenType.BREAKPOINT,
  while: TokenType.WHILE,
  for: TokenType.FOR,

  true: TokenType.BOOL_LIT,
  false: TokenType.BOOL_LIT,
};

const TokenTypeNames: { [key in TokenType]: string } = {
  [TokenType.EOF]: "EOF",

  [TokenType.UNKNOWN]: "<UNKNOWN>",

  [TokenType.INCLUDE]: "'include'",

  [TokenType.IDENTIFIER]: "Identifier",
  [TokenType.BOOL_LIT]: "Boolean Literal",
  [TokenType.INT_LIT]: "Integer Literal",
  [TokenType.FLOAT_LIT]: "Float Literal",
  [TokenType.STRING_LIT]: "String Literal",

  [TokenType.MUTABLE]: "'mutable'",
  [TokenType.EXTERN]: "'extern'",
  [TokenType.CONST]: "'const'",
  [TokenType.STATIC]: "'static'",
  [TokenType.PRIMITIVE]: "Primitive Type",
  [TokenType.CLASS]: "'class'",
  [TokenType.RULE]: "'rule'",
  [TokenType.RULE_ATTRIBUTE]: "Rule Attribute",

  [TokenType.IF]: "'if'",
  [TokenType.ELSE]: "'else'",
  [TokenType.SWITCH]: "'switch'",
  [TokenType.CASE]: "'case'",
  [TokenType.DEFAULT]: "'default'",
  [TokenType.LABEL]: "Label",
  [TokenType.BREAK]: "'break'",
  [TokenType.CONTINUE]: "'continue'",
  [TokenType.RETURN]: "'return'",
  [TokenType.GOTO]: "'goto'",
  [TokenType.BREAKPOINT]: "'breakpoint'",
  [TokenType.WHILE]: "'while'",
  [TokenType.FOR]: "'for'",

  [TokenType.PLUS]: "'+'",
  [TokenType.MINUS]: "'-'",
  [TokenType.STAR]: "'*'",
  [TokenType.SLASH]: "'/'",
  [TokenType.PERCENT]: "'%'",
  [TokenType.EQ]: "'=='",
  [TokenType.NEQ]: "'!='",
  [TokenType.LT]: "'<'",
  [TokenType.LTE]: "'<='",
  [TokenType.GT]: "'>'",
  [TokenType.GTE]: "'>='",
  [TokenType.BANG]: "'!'",
  [TokenType.AND]: "'&&'",
  [TokenType.OR]: "'||'",
  [TokenType.INCR]: "'++'",
  [TokenType.DECR]: "'--'",
  [TokenType.ASSIGN]: "'='",
  [TokenType.PLUS_ASSIGN]: "'+='",
  [TokenType.MINUS_ASSIGN]: "'-='",
  [TokenType.STAR_ASSIGN]: "'*='",
  [TokenType.SLASH_ASSIGN]: "'/='",
  [TokenType.PERCENT_ASSIGN]: "'%='",
  [TokenType.AND_ASSIGN]: "'&='",
  [TokenType.OR_ASSIGN]: "'|='",
  [TokenType.XOR_ASSIGN]: "'^='",
  [TokenType.LSHIFT_ASSIGN]: "'<<='",
  [TokenType.RSHIFT_ASSIGN]: "'>>='",
  [TokenType.BIT_AND]: "'&'",
  [TokenType.BIT_OR]: "'|'",
  [TokenType.BIT_XOR]: "'^'",
  [TokenType.BIT_NOT]: "'~'",
  [TokenType.LSHIFT]: "'<<'",
  [TokenType.RSHIFT]: "'>>'",

  [TokenType.LPAREN]: "'('",
  [TokenType.RPAREN]: "')'",
  [TokenType.LBRACE]: "'{'",
  [TokenType.RBRACE]: "'}'",
  [TokenType.LSQUARE]: "'['",
  [TokenType.RSQUARE]: "']'",

  [TokenType.DOT]: "'.'",
  [TokenType.ARROW]: "'->'",
  [TokenType.COMMA]: "','",
  [TokenType.SEMI]: "';'",
  [TokenType.COLON]: "':'",
  [TokenType.QUESTION]: "'?'",
};
