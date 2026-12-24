import { Token, TokenType } from "./token.ts";
import {
  ASTNode,
  PrimitiveTypeNode,
  ArrayTypeNode,
  RefTypeNode,
  RefFunctionTypeNode,
  HandleTypeNode,
  ParamNode,
  FuncDefNode,
  ConstantDeclNode,
  LiteralValueNode,
} from "./ast.ts";
import { PrimitiveTypeNames } from "@/analyzer/types/definitions.ts";

export class Parser {
  private tokens: Token[];
  private pos = 0;

  constructor(tokens: Token[]) {
    this.tokens = tokens;
  }

  public parseAll(): { functions: FuncDefNode[]; constants: ConstantDeclNode[] } {
    const functions: FuncDefNode[] = [];
    const constants: ConstantDeclNode[] = [];

    while (this.peek()?.type !== TokenType.EOF) {
      const type = this.parseType();
      const name = this.expect(TokenType.Identifier);
      const next = this.peek();

      if (next?.type === TokenType.LParen) {
        this.advance();
        const params = this.parseParamList();
        this.expect(TokenType.RParen);
        
        if (this.peek()?.type === TokenType.Semicolon) {
          this.advance();
        }

        functions.push({ returnType: type, name: name.value, params });
      } else if (next?.type === TokenType.Equals) {
        this.advance();
        const value = this.parseLiteralValue();
        
        if (this.peek()?.type === TokenType.Semicolon) {
          this.advance();
        }

        constants.push({ type, name: name.value, value });
      } else if (next?.type === TokenType.Semicolon) {
        this.advance();
        
        const defaultValue: LiteralValueNode = { kind: "number", value: "0" };
        constants.push({ type, name: name.value, value: defaultValue });
      } else {
        throw new Error(
          `Expected '(', '=' or ';' after identifier '${name.value}' at position ${name.position}`
        );
      }
    }

    return { functions, constants };
  }

  private parseParamList(): ParamNode[] {
    const params: ParamNode[] = [];

    if (this.peek()?.type === TokenType.RParen) {
      return params;
    }

    while (true) {
      const type = this.parseType();
      const name = this.expect(TokenType.Identifier);
      params.push({ type, name: name.value });

      if (this.peek()?.type !== TokenType.Comma) {
        break;
      }
      this.advance();
    }

    return params;
  }

  private parseLiteralValue(): LiteralValueNode {
    const token = this.peek();

    if (!token) {
      throw new Error(`Expected literal value at position ${this.pos}`);
    }

    if (token.type === TokenType.NumberLiteral) {
      this.advance();
      return { kind: "number", value: token.value };
    }

    if (token.type === TokenType.StringLiteral) {
      this.advance();
      return { kind: "string", value: token.value };
    }

    throw new Error(
      `Expected number or string literal, got ${token.type} at position ${token.position}`
    );
  }

  private parseType(): ASTNode {
    const token = this.peek();

    if (!token || token.type !== TokenType.Identifier) {
      throw new Error(`Expected type at position ${token?.position ?? this.pos}`);
    }

    const typeName = token.value;

    if ([...PrimitiveTypeNames, "vector"].includes(typeName)) {
      this.advance();
      return { kind: "primitive", name: typeName } as PrimitiveTypeNode;
    }

    if (typeName === "array") {
      return this.parseArrayType();
    }

    if (typeName === "ref") {
      return this.parseRefType();
    }

    this.advance();
    return { kind: "handle", name: typeName } as HandleTypeNode;
  }

  private parseArrayType(): ArrayTypeNode {
    this.expect(TokenType.Identifier, "array");
    this.expect(TokenType.LAngle);

    if (this.peek()?.type === TokenType.RAngle) {
      this.advance();
      return {
        kind: "array",
        elementType: { kind: "primitive", name: "void" } as PrimitiveTypeNode,
      };
    }

    const elementType = this.parseType();
    this.expect(TokenType.RAngle);

    return { kind: "array", elementType };
  }

  private parseRefType(): RefTypeNode {
    this.expect(TokenType.Identifier, "ref");
    this.expect(TokenType.LAngle);

    const next = this.peek();

    if (next?.type === TokenType.Identifier && next.value === "function") {
      return this.parseRefFunctionSignature();
    }

    const symbolKind = this.expect(TokenType.Identifier);
    
    if (!["rule", "function"].includes(symbolKind.value)) {
      throw new Error(
        `Expected symbol kind (rule, function), got '${symbolKind.value}' at position ${symbolKind.position}`
      );
    }

    this.expect(TokenType.RAngle);

    return {
      kind: "ref",
      symbolKind: symbolKind.value as "rule" | "function",
    };
  }

  private parseRefFunctionSignature(): RefFunctionTypeNode {
    this.expect(TokenType.Identifier, "function");
    this.expect(TokenType.LParen);

    const params: ASTNode[] = [];

    if (
      this.peek()?.type === TokenType.Identifier &&
      this.peek()?.value === "void" &&
      this.peek(1)?.type === TokenType.RParen
    ) {
      this.advance();
    } else if (this.peek()?.type !== TokenType.RParen) {
      while (true) {
        params.push(this.parseType());

        if (this.peek()?.type !== TokenType.Comma) {
          break;
        }
        this.advance();
      }
    }

    this.expect(TokenType.RParen);
    this.expect(TokenType.Arrow);

    const returnType = this.parseType();

    this.expect(TokenType.RAngle);

    return {
      kind: "ref",
      symbolKind: "function",
      params,
      returnType,
    };
  }

  private expect(type: TokenType, value?: string): Token {
    const token = this.peek();

    if (!token || token.type !== type) {
      throw new Error(
        `Expected ${type}${value ? ` '${value}'` : ""} but got ${token?.type ?? "EOF"} at position ${token?.position ?? this.pos}`
      );
    }

    if (value !== undefined && token.value !== value) {
      throw new Error(`Expected '${value}' but got '${token.value}' at position ${token.position}`);
    }

    this.advance();
    return token;
  }

  private peek(ahead = 0): Token | null {
    return this.tokens[this.pos + ahead] ?? null;
  }

  private advance(): void {
    this.pos++;
  }
}
