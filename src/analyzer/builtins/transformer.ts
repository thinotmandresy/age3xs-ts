import { DataType, ArrayHandleType, ReferenceType } from "@/analyzer/types/definitions.ts";
import { lexemeToDataType } from "@/analyzer/types/utilities.ts";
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

export interface ParsedBIFuncParam {
  name: string;
  type: DataType;
}

export interface ParsedBIFunc {
  name: string;
  params: ParsedBIFuncParam[];
  returnType: DataType;
}

export interface ParsedBIConst {
  name: string;
  type: DataType;
  value: string | number;
}

export class Transformer {
  public transformAll(nodes: { functions: FuncDefNode[]; constants: ConstantDeclNode[] }): {
    functions: ParsedBIFunc[];
    constants: ParsedBIConst[];
  } {
    return {
      functions: nodes.functions.map(node => this.transformBuiltin(node)),
      constants: nodes.constants.map(node => this.transformConstant(node)),
    };
  }

  private transformBuiltin(node: FuncDefNode): ParsedBIFunc {
    return {
      name: node.name,
      returnType: this.transformType(node.returnType),
      params: node.params.map(p => this.transformParam(p)),
    };
  }

  private transformConstant(node: ConstantDeclNode): ParsedBIConst {
    return {
      name: node.name,
      type: this.transformType(node.type),
      value: this.transformLiteralValue(node.value),
    };
  }

  private transformParam(node: ParamNode): ParsedBIFuncParam {
    return {
      name: node.name,
      type: this.transformType(node.type),
    };
  }

  private transformLiteralValue(node: LiteralValueNode): string | number {
    if (node.kind === "number") {
      return parseFloat(node.value);
    }
    return node.value.slice(1, -1);
  }

  private transformType(node: ASTNode): DataType {
    switch (node.kind) {
      case "primitive":
        return lexemeToDataType((node as PrimitiveTypeNode).name);

      case "array":
        return {
          kind: "handle",
          baseType: "int",
          handleType: "array",
          elementType: this.transformType((node as ArrayTypeNode).elementType),
        } as ArrayHandleType;

      case "ref": {
        const symbolKind = (node as RefTypeNode).symbolKind;
        if (symbolKind === "rule") {
          return {
            kind: "reference",
            target: {
              kind: "symbol",
              symbolKind: "rule",
            },
          } as ReferenceType;
        }

        if (symbolKind === "function") {
          return {
            kind: "reference",
            target: {
              kind: "symbol",
              symbolKind: "function",
              params: (node as RefFunctionTypeNode).params.map(p => this.transformType(p)),
              returnType: this.transformType((node as RefFunctionTypeNode).returnType),
            },
          } as ReferenceType;
        }

        throw new Error(`Unhandled symbol kind in transformType: ${symbolKind}`);
      }

      case "handle":
        return {
          kind: "handle",
          baseType: "int",
          handleType: (node as HandleTypeNode).name,
        } as DataType;
    }
  }
}
