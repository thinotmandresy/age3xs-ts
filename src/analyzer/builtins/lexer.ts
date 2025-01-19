import { Token, TokenType } from "./token.ts";

export class Lexer {
  private input: string;
  private pos = 0;
  private line = 1;

  constructor(input: string) {
    this.input = input;
  }

  public tokenize(): Token[] {
    const tokens: Token[] = [];

    while (!this.isAtEnd()) {
      this.skipSkippables();

      if (this.isAtEnd()) {
        break;
      }

      const token = this.nextToken();
      if (token) {
        tokens.push(token);
      }
    }

    tokens.push({ type: TokenType.EOF, value: "", position: this.pos });
    return tokens;
  }

  private nextToken(): Token | null {
    const start = this.pos;
    const char = this.peek()!;

    if (char === "-" && this.peek(1) === ">") {
      this.advance();
      this.advance();
      return { type: TokenType.Arrow, value: "->", position: start };
    }

    switch (char) {
      case "(":
        this.advance();
        return { type: TokenType.LParen, value: "(", position: start };
      case ")":
        this.advance();
        return { type: TokenType.RParen, value: ")", position: start };
      case "<":
        this.advance();
        return { type: TokenType.LAngle, value: "<", position: start };
      case ">":
        this.advance();
        return { type: TokenType.RAngle, value: ">", position: start };
      case ",":
        this.advance();
        return { type: TokenType.Comma, value: ",", position: start };
      case ";":
        this.advance();
        return { type: TokenType.Semicolon, value: ";", position: start };
      case "=":
        this.advance();
        return { type: TokenType.Equals, value: "=", position: start };
      case '"':
        return this.readStringLiteral(start);
    }

    if (this.isdigit(char) || (char === "-" && this.isdigit(this.peek(1) ?? ""))) {
      return this.readNumberLiteral(start);
    }

    if (this.isalpha(char)) {
      return this.readIdentifier(start);
    }

    throw new Error(`Unexpected character '${char}' at line ${this.line}, position ${this.pos}`);
  }

  private readIdentifier(start: number): Token {
    while (!this.isAtEnd() && this.isalnum(this.peek()!)) {
      this.advance();
    }
    return {
      type: TokenType.Identifier,
      value: this.input.substring(start, this.pos),
      position: start,
    };
  }

  private readNumberLiteral(start: number): Token {
    if (this.peek() === "-") {
      this.advance();
    }
    
    while (!this.isAtEnd() && this.isdigit(this.peek()!)) {
      this.advance();
    }

    if (this.peek() === "." && this.isdigit(this.peek(1) ?? "")) {
      this.advance();
      while (!this.isAtEnd() && this.isdigit(this.peek()!)) {
        this.advance();
      }
    }

    return {
      type: TokenType.NumberLiteral,
      value: this.input.substring(start, this.pos),
      position: start,
    };
  }

  private readStringLiteral(start: number): Token {
    this.advance();
    
    while (!this.isAtEnd() && this.peek() !== '"') {
      if (this.peek() === "\n") {
        throw new Error(`Unterminated string at line ${this.line}, position ${start}`);
      }
      if (this.peek() === "\\" && this.peek(1) === '"') {
        this.advance();
        this.advance();
        continue;
      }
      this.advance();
    }

    if (this.isAtEnd()) {
      throw new Error(`Unterminated string at line ${this.line}, position ${start}`);
    }

    this.advance();

    return {
      type: TokenType.StringLiteral,
      value: this.input.substring(start, this.pos),
      position: start,
    };
  }

  private skipSkippables(): void {
    while (!this.isAtEnd()) {
      const char = this.peek()!;

      if (this.isspace(char)) {
        if (char === "\n") {
          this.line++;
        }
        this.advance();
        continue;
      }

      if (char === "/" && this.peek(1) === "/") {
        this.skipLineComment();
        continue;
      }

      if (char === "#") {
        this.skipLineComment();
        continue;
      }

      break;
    }
  }

  private skipLineComment(): void {
    while (!this.isAtEnd() && this.peek()! !== "\n") {
      this.advance();
    }
  }

  private peek(ahead = 0): string | null {
    const index = this.pos + ahead;
    return index < this.input.length ? this.input[index] : null;
  }

  private advance(): string | null {
    if (this.isAtEnd()) {
      return null;
    }
    return this.input[this.pos++];
  }

  private isAtEnd(): boolean {
    return this.pos >= this.input.length;
  }

  private isspace(char: string): boolean {
    return char === " " || char === "\t" || char === "\n" || char === "\r";
  }

  private isalpha(char: string): boolean {
    return (char >= "a" && char <= "z") || (char >= "A" && char <= "Z") || char === "_";
  }

  private isdigit(char: string): boolean {
    return char >= "0" && char <= "9";
  }

  private isalnum(char: string): boolean {
    return this.isalpha(char) || this.isdigit(char);
  }
}
