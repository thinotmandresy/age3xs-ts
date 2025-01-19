export enum TokenType {
  Identifier = "Identifier",
  LParen = "LParen",
  RParen = "RParen",
  LAngle = "LAngle",
  RAngle = "RAngle",
  Comma = "Comma",
  Semicolon = "Semicolon",
  Arrow = "Arrow",
  Equals = "Equals",
  NumberLiteral = "NumberLiteral",
  StringLiteral = "StringLiteral",
  EOF = "EOF",
}

export interface Token {
  type: TokenType;
  value: string;
  position: number;
}
