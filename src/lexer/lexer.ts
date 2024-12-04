import { Diagnostics } from "@/diagnostics/diagnostics.ts";
import { ErrorCode } from "@/diagnostics/errors.ts";
import { keywordToTokenType, SourceLocation, Token, TokenType } from "./token.ts";

export class Lexer {
  private source: string;
  private pos = 0;
  private line = 1;
  private column = 1;

  constructor(private file: string) {
    try {
      const content = Deno.readTextFileSync(this.file);
      this.source = content;
    } catch (error) {
      const location = { file: this.file, line: 0, column: 0 };
      let errorCode = ErrorCode.UNKNOWN_ERROR;
      if (error instanceof Deno.errors.NotFound) {
        errorCode = ErrorCode.FS_FILE_NOT_FOUND;
      } else if (error instanceof Deno.errors.PermissionDenied) {
        errorCode = ErrorCode.FS_PERMISSION_DENIED;
      } else if (error instanceof Deno.errors.IsADirectory) {
        errorCode = ErrorCode.FS_IS_A_DIRECTORY;
      }
      Diagnostics.report(errorCode, location);
      this.source = "";
    }
  }

  public tokenize(): Token[] {
    const tokens: Token[] = [];

    while (!this.isAtEnd()) {
      this.skipSkippables();
      if (this.isAtEnd()) {
        break;
      }

      const char = this.peek()!;
      if (this.isalpha(char)) {
        tokens.push(this.tokenizeKeyword());
      } else if (char === '"') {
        tokens.push(this.tokenizeStringLiteral());
      } else if (this.isdigit(char)) {
        tokens.push(this.tokenizeNumberLiteral());
      } else if (char === '.' && this.peek(1) !== null && this.isdigit(this.peek(1)!)) {
        tokens.push(this.tokenizeNumberLiteral());
      } else {
        tokens.push(this.tokenizeSymbol());
      }
    }

    const { file, line, column } = this;
    tokens.push({ type: TokenType.EOF, lexeme: "", location: { file, line, column } });

    return tokens;
  }

  private tokenizeKeyword(): Token {
    const { line, column, file } = this;
    let lexeme = "";

    while (!this.isAtEnd()) {
      const char = this.peek()!;
      if (!this.isalnum(char)) {
        break;
      }
      lexeme += this.advance()!;
    }

    const type = keywordToTokenType(lexeme) ?? TokenType.IDENTIFIER;
    return Token(type, lexeme, SourceLocation(file, line, column));
  }

  private tokenizeStringLiteral(): Token {
    const { line, column, file } = this;
    let lexeme = "";
    this.advance();

    while (!this.isAtEnd()) {
      const char = this.peek()!;

      if (char === '"') {
        this.advance();
        return Token(TokenType.STRING_LIT, lexeme, SourceLocation(file, line, column));
      }

      if (char === "\n" || char === "\r") {
        Diagnostics.report(ErrorCode.LEX_UNTERMINATED_STRING, SourceLocation(file, line, column));
        return Token(TokenType.STRING_LIT, lexeme, SourceLocation(file, line, column));
      }

      if (char === "\\") {
        lexeme += this.advance()!;
        const next = this.peek();

        if (next === null || next === "\n" || next === "\r") {
          Diagnostics.report(ErrorCode.LEX_UNTERMINATED_STRING, SourceLocation(file, line, column));
          return Token(TokenType.STRING_LIT, lexeme, SourceLocation(file, line, column));
        }

        lexeme += this.advance()!;
        continue;
      }

      lexeme += this.advance()!;
    }

    Diagnostics.report(ErrorCode.LEX_UNTERMINATED_STRING, SourceLocation(file, line, column));
    return Token(TokenType.STRING_LIT, lexeme, SourceLocation(file, line, column));
  }

  private tokenizeNumberLiteral(): Token {
    const { line, column, file } = this;
    let lexeme = "";

    while (!this.isAtEnd()) {
      const char = this.peek()!;
      if (!this.isdigit(char) && char !== ".") {
        break;
      }
      lexeme += this.advance()!;
    }

    const hasDigit = lexeme.split("").some((c) => this.isdigit(c));
    const dotCount = lexeme.split("").filter((c) => c === ".").length;

    if (!hasDigit) {
      Diagnostics.report(ErrorCode.LEX_INVALID_NUMBER, SourceLocation(file, line, column));
      return Token(TokenType.INT_LIT, "0", SourceLocation(file, line, column));
    }

    if (dotCount > 1) {
      Diagnostics.report(ErrorCode.LEX_INVALID_NUMBER, SourceLocation(file, line, column));
      return Token(TokenType.INT_LIT, "0", SourceLocation(file, line, column));
    }

    const type = dotCount === 0 ? TokenType.INT_LIT : TokenType.FLOAT_LIT;
    return Token(type, lexeme, SourceLocation(file, line, column));
  }

  private tokenizeSymbol(): Token {
    const { line, column, file } = this;
    const char = this.peek()!;
    const next = this.peek(1);
    const next2 = this.peek(2);

    // 3-chars tokens
    if (char === "<" && next === "<" && next2 === "=") {
      this.advance();
      this.advance();
      this.advance();
      return Token(TokenType.LSHIFT_ASSIGN, "<<=", SourceLocation(file, line, column));
    }
    if (char === ">" && next === ">" && next2 === "=") {
      this.advance();
      this.advance();
      this.advance();
      return Token(TokenType.RSHIFT_ASSIGN, ">>=", SourceLocation(file, line, column));
    }

    // 2-chars tokens
    if (char === "+" && next === "+") {
      this.advance();
      this.advance();
      return Token(TokenType.INCR, "++", SourceLocation(file, line, column));
    }
    if (char === "+" && next === "=") {
      this.advance();
      this.advance();
      return Token(TokenType.PLUS_ASSIGN, "+=", SourceLocation(file, line, column));
    }
    if (char === "-" && next === "-") {
      this.advance();
      this.advance();
      return Token(TokenType.DECR, "--", SourceLocation(file, line, column));
    }
    if (char === "-" && next === "=") {
      this.advance();
      this.advance();
      return Token(TokenType.MINUS_ASSIGN, "-=", SourceLocation(file, line, column));
    }
    if (char === "-" && next === ">") {
      this.advance();
      this.advance();
      return Token(TokenType.ARROW, "->", SourceLocation(file, line, column));
    }
    if (char === "*" && next === "=") {
      this.advance();
      this.advance();
      return Token(TokenType.STAR_ASSIGN, "*=", SourceLocation(file, line, column));
    }
    if (char === "/" && next === "=") {
      this.advance();
      this.advance();
      return Token(TokenType.SLASH_ASSIGN, "/=", SourceLocation(file, line, column));
    }
    if (char === "%" && next === "=") {
      this.advance();
      this.advance();
      return Token(TokenType.PERCENT_ASSIGN, "%=", SourceLocation(file, line, column));
    }
    if (char === "&" && next === "&") {
      this.advance();
      this.advance();
      return Token(TokenType.AND, "&&", SourceLocation(file, line, column));
    }
    if (char === "&" && next === "=") {
      this.advance();
      this.advance();
      return Token(TokenType.AND_ASSIGN, "&=", SourceLocation(file, line, column));
    }
    if (char === "|" && next === "|") {
      this.advance();
      this.advance();
      return Token(TokenType.OR, "||", SourceLocation(file, line, column));
    }
    if (char === "|" && next === "=") {
      this.advance();
      this.advance();
      return Token(TokenType.OR_ASSIGN, "|=", SourceLocation(file, line, column));
    }
    if (char === "^" && next === "=") {
      this.advance();
      this.advance();
      return Token(TokenType.XOR_ASSIGN, "^=", SourceLocation(file, line, column));
    }
    if (char === "<" && next === "<") {
      this.advance();
      this.advance();
      return Token(TokenType.LSHIFT, "<<", SourceLocation(file, line, column));
    }
    if (char === "<" && next === "=") {
      this.advance();
      this.advance();
      return Token(TokenType.LTE, "<=", SourceLocation(file, line, column));
    }
    if (char === ">" && next === ">") {
      this.advance();
      this.advance();
      return Token(TokenType.RSHIFT, ">>", SourceLocation(file, line, column));
    }
    if (char === ">" && next === "=") {
      this.advance();
      this.advance();
      return Token(TokenType.GTE, ">=", SourceLocation(file, line, column));
    }
    if (char === "=" && next === "=") {
      this.advance();
      this.advance();
      return Token(TokenType.EQ, "==", SourceLocation(file, line, column));
    }
    if (char === "!" && next === "=") {
      this.advance();
      this.advance();
      return Token(TokenType.NEQ, "!=", SourceLocation(file, line, column));
    }

    // Single-char tokens
    switch (char) {
      case "(":
        this.advance();
        return Token(TokenType.LPAREN, "(", SourceLocation(file, line, column));
      case ")":
        this.advance();
        return Token(TokenType.RPAREN, ")", SourceLocation(file, line, column));
      case "{":
        this.advance();
        return Token(TokenType.LBRACE, "{", SourceLocation(file, line, column));
      case "}":
        this.advance();
        return Token(TokenType.RBRACE, "}", SourceLocation(file, line, column));
      case "[":
        this.advance();
        return Token(TokenType.LSQUARE, "[", SourceLocation(file, line, column));
      case "]":
        this.advance();
        return Token(TokenType.RSQUARE, "]", SourceLocation(file, line, column));
      case ".":
        this.advance();
        return Token(TokenType.DOT, ".", SourceLocation(file, line, column));
      case ",":
        this.advance();
        return Token(TokenType.COMMA, ",", SourceLocation(file, line, column));
      case ";":
        this.advance();
        return Token(TokenType.SEMI, ";", SourceLocation(file, line, column));
      case ":":
        this.advance();
        return Token(TokenType.COLON, ":", SourceLocation(file, line, column));
      case "?":
        this.advance();
        return Token(TokenType.QUESTION, "?", SourceLocation(file, line, column));
      case "+":
        this.advance();
        return Token(TokenType.PLUS, "+", SourceLocation(file, line, column));
      case "-":
        this.advance();
        return Token(TokenType.MINUS, "-", SourceLocation(file, line, column));
      case "*":
        this.advance();
        return Token(TokenType.STAR, "*", SourceLocation(file, line, column));
      case "/":
        this.advance();
        return Token(TokenType.SLASH, "/", SourceLocation(file, line, column));
      case "%":
        this.advance();
        return Token(TokenType.PERCENT, "%", SourceLocation(file, line, column));
      case "=":
        this.advance();
        return Token(TokenType.ASSIGN, "=", SourceLocation(file, line, column));
      case "!":
        this.advance();
        return Token(TokenType.BANG, "!", SourceLocation(file, line, column));
      case "<":
        this.advance();
        return Token(TokenType.LT, "<", SourceLocation(file, line, column));
      case ">":
        this.advance();
        return Token(TokenType.GT, ">", SourceLocation(file, line, column));
      case "&":
        this.advance();
        return Token(TokenType.BIT_AND, "&", SourceLocation(file, line, column));
      case "|":
        this.advance();
        return Token(TokenType.BIT_OR, "|", SourceLocation(file, line, column));
      case "^":
        this.advance();
        return Token(TokenType.BIT_XOR, "^", SourceLocation(file, line, column));
      case "~":
        this.advance();
        return Token(TokenType.BIT_NOT, "~", SourceLocation(file, line, column));
    }

    const badChar = this.peek()!;
    Diagnostics.report(ErrorCode.LEX_UNKNOWN_CHAR, SourceLocation(file, line, column), { char: badChar });
    this.advance();
    return Token(TokenType.UNKNOWN, badChar, SourceLocation(file, line, column));
  }

  private skipSkippables(): void {
    while (!this.isAtEnd()) {
      this.skipWhitespace();
      const char = this.peek();
      if (char === "/" && this.peek(1) === "/") {
        this.skipLineComment();
      } else if (char === "/" && this.peek(1) === "*") {
        this.skipBlockComment();
      } else {
        break;
      }
    }
  }

  private skipWhitespace(): void {
    while (!this.isAtEnd()) {
      const char = this.peek()!;
      if (!this.isspace(char)) {
        break;
      }
      this.advance();
    }
  }

  private skipLineComment(): void {
    while (!this.isAtEnd()) {
      const char = this.peek()!;
      if (char === "\n" || char === "\r") {
        break;
      }
      this.advance();
    }
  }

  private skipBlockComment(): void {
    this.advance();
    this.advance();
    while (!this.isAtEnd()) {
      const char = this.peek()!;
      if (char === "*" && this.peek(1) === "/") {
        this.advance();
        this.advance();
        break;
      }
      this.advance();
    }
  }

  private peek(ahead = 0): string | null {
    const index = this.pos + ahead;
    if (index >= this.source.length) {
      return null;
    }
    return this.source.charAt(index);
  }

  private advance(): string | null {
    if (this.isAtEnd()) {
      return null;
    }

    const char = this.source.charAt(this.pos++);
    if (char === "\r" && this.peek() === "\n") {
      this.pos++;
    }
    if (char === "\n" || char === "\r") {
      this.line++;
      this.column = 1;
    } else {
      this.column++;
    }
    return char;
  }

  private isAtEnd(): boolean {
    return this.pos >= this.source.length;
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
