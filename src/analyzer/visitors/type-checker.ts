import { BaseVisitor } from "@/analyzer/visitors/base_visitor.ts";
import {
  SymbolTable,
  FunctionSymbol,
  VariableSymbol,
  ParamSymbol,
  ClassSymbol,
} from "@/analyzer/symbol.ts";
import {
  lexemeToDataType,
  typesAreEqual,
  typesAreCompatible,
  dataTypeToString,
  isIntLike,
  isFloatLike,
  isNumericLike,
  isVectorLike,
  isStringLike,
} from "@/analyzer/types/utilities.ts";
import { Diagnostics } from "@/diagnostics/diagnostics.ts";
import { ErrorCode } from "@/diagnostics/errors.ts";
import { Configs } from "@/configs/configs.ts";
import { SourceLocation } from "@/lexer/token.ts";
import type {
  BinaryExpr,
  Block,
  BoolLiteral,
  Break,
  Breakpoint,
  CallExpr,
  CaseClause,
  ClassDef,
  Continue,
  ErrorNode,
  FloatLiteral,
  ForStmt,
  FuncDef,
  GotoStmt,
  Identifier,
  IfStmt,
  Include,
  IntLiteral,
  Label,
  LambdaExpr,
  MemberExpr,
  Param,
  Program,
  Return,
  RuleDef,
  StringLiteral,
  SwitchStmt,
  TernaryExpr,
  UnaryExpr,
  VarDef,
  WhileStmt,
} from "@/parser/ast.ts";
import { DataType, ClassType, ReferenceType } from "@/analyzer/types/definitions.ts";

function functionSignatureToString(params: DataType[], returnType: DataType): string {
  const paramSignature = params.length === 0
    ? "void"
    : params.map(dataTypeToString).join(", ");
  return `${dataTypeToString(returnType)}(${paramSignature})`;
}

export class TypeChecker extends BaseVisitor<DataType | null> {
  private currentScope: SymbolTable | null = null;
  private currentFunctionReturnType: DataType | null = null;

  constructor() {
    super();
  }

  protected defaultResult(): DataType | null {
    return null;
  }

  private validateTypeExists(typeLexeme: string, location: SourceLocation): void {
    const dataType = lexemeToDataType(typeLexeme);
    if (dataType.kind === "class") {
      const symbol = this.currentScope?.lookup(typeLexeme);
      if (!symbol || symbol.kind !== "class") {
        Diagnostics.report(ErrorCode.SEM_UNDEFINED_TYPE, location, {
          type: typeLexeme,
        });
      }
    }
  }

  private isLegacyEdition(): boolean {
    return Configs.edition === "legacy";
  }

  private checkLegacyBinaryOperator(op: string, location: SourceLocation): boolean {
    if (!this.isLegacyEdition()) {
      return true;
    }

    const unsupportedOps = ["&", "|", "^", "<<", ">>"];
    const unsupportedCompoundOps = ["+=", "-=", "*=", "/=", "%=", "<<=", ">>=", "&=", "^=", "|="];

    if (unsupportedOps.includes(op)) {
      Diagnostics.report(ErrorCode.SEM_LEGACY_UNSUPPORTED_OPERATOR, location, {
        operatorType: "Bitwise",
        operator: op,
      });
      return false;
    }

    if (unsupportedCompoundOps.includes(op)) {
      Diagnostics.report(ErrorCode.SEM_LEGACY_UNSUPPORTED_OPERATOR, location, {
        operatorType: "Compound assignment",
        operator: op,
      });
      return false;
    }

    return true;
  }

  private checkLegacyUnaryOperator(op: string, prefix: boolean, location: SourceLocation): boolean {
    if (!this.isLegacyEdition()) {
      return true;
    }

    if (op === "~") {
      Diagnostics.report(ErrorCode.SEM_LEGACY_UNSUPPORTED_OPERATOR, location, {
        operatorType: "Bitwise",
        operator: op,
      });
      return false;
    }

    if (op === "!") {
      Diagnostics.report(ErrorCode.SEM_LEGACY_UNSUPPORTED_OPERATOR, location, {
        operatorType: "Unary",
        operator: op,
      });
      return false;
    }

    if (op === "+" && prefix) {
      Diagnostics.report(ErrorCode.SEM_LEGACY_UNSUPPORTED_OPERATOR, location, {
        operatorType: "Unary",
        operator: op,
      });
      return false;
    }

    if ((op === "++" || op === "--") && prefix) {
      Diagnostics.report(ErrorCode.SEM_LEGACY_UNSUPPORTED_OPERATOR, location, {
        operatorType: "Prefix",
        operator: op,
      });
      return false;
    }

    return true;
  }

  private checkLegacyUnaryMinus(operand: UnaryExpr["operand"], location: SourceLocation): boolean {
    if (!this.isLegacyEdition()) {
      return true;
    }

    if (operand.kind !== "IntLiteral" && operand.kind !== "FloatLiteral") {
      Diagnostics.report(ErrorCode.SEM_LEGACY_UNSUPPORTED_OPERATOR, location, {
        operatorType: "Unary",
        operator: "-",
      });
      return false;
    }

    return true;
  }

  override visitError(_node: ErrorNode): DataType | null {
    return null;
  }

  override visitProgram(node: Program): DataType | null {
    this.currentScope = node.scope ?? null;
    for (const stmt of node.stmts) {
      this.visit(stmt);
    }
    return null;
  }

  override visitInclude(_node: Include): DataType | null {
    return null;
  }

  override visitBlock(node: Block): DataType | null {
    for (const stmt of node.stmts) {
      this.visit(stmt);
    }
    return null;
  }

  override visitVarDef(node: VarDef): DataType | null {
    this.validateTypeExists(node.type, node.location);

    if (node.initializer) {
      const initType = this.visit(node.initializer);
      const declaredType = lexemeToDataType(node.type);
      
      if (initType && !typesAreCompatible(initType, declaredType)) {
        Diagnostics.report(ErrorCode.SEM_INITIALIZER_TYPE_MISMATCH, node.initializer.location, {
          name: node.name,
          expected: dataTypeToString(declaredType),
          actual: dataTypeToString(initType),
        });
      } else if (initType && initType.kind === "handle" && declaredType.kind === "primitive") {
        const symbol = this.currentScope?.lookup(node.name);
        if (symbol && symbol.kind === "variable") {
          (symbol as VariableSymbol).type = initType;
        }
      }
    }
    return null;
  }

  override visitFuncDef(node: FuncDef): DataType | null {
    const prevScope = this.currentScope;
    const prevReturnType = this.currentFunctionReturnType;
    
    this.currentScope = node.scope ?? null;
    this.validateTypeExists(node.returnType, node.location);
    this.currentFunctionReturnType = lexemeToDataType(node.returnType);

    for (const param of node.params) {
      this.visit(param);
    }
    this.visit(node.body);

    this.currentScope = prevScope;
    this.currentFunctionReturnType = prevReturnType;
    return null;
  }

  override visitParam(node: Param): DataType | null {
    this.validateTypeExists(node.type, node.location);

    if (node.defaultValue) {
      const defaultType = this.visit(node.defaultValue);
      const paramType = lexemeToDataType(node.type);
      
      if (defaultType && !typesAreCompatible(defaultType, paramType)) {
        Diagnostics.report(ErrorCode.SEM_DEFAULT_VALUE_TYPE_MISMATCH, node.defaultValue.location, {
          name: node.name,
          expected: dataTypeToString(paramType),
          actual: dataTypeToString(defaultType),
        });
      }
    }
    return null;
  }

  override visitClassDef(node: ClassDef): DataType | null {
    for (const member of node.members) {
      this.visit(member);
    }
    return null;
  }

  override visitIfStmt(node: IfStmt): DataType | null {
    const condType = this.visit(node.condition);
    const boolType = lexemeToDataType("bool");
    
    if (condType && !typesAreEqual(condType, boolType)) {
      Diagnostics.report(ErrorCode.SEM_CONDITION_NOT_BOOL, node.condition.location, {
        actual: dataTypeToString(condType),
      });
    }
    
    this.visit(node.consequent);
    if (node.alternate) {
      this.visit(node.alternate);
    }
    return null;
  }

  override visitSwitchStmt(node: SwitchStmt): DataType | null {
    this.visit(node.discriminant);
    for (const caseClause of node.cases) {
      this.visit(caseClause);
    }
    return null;
  }

  override visitCaseClause(node: CaseClause): DataType | null {
    if (node.test) {
      this.visit(node.test);
    }
    if (node.consequent) {
      if (node.consequent instanceof Array) {
        for (const stmt of node.consequent) {
          this.visit(stmt);
        }
      } else {
        this.visit(node.consequent);
      }
    }
    return null;
  }

  override visitForStmt(node: ForStmt): DataType | null {
    if (node.init) {
      this.visit(node.init);
    }
    if (node.condition) {
      const condType = this.visit(node.condition);
      const boolType = lexemeToDataType("bool");
      
      if (condType && !typesAreEqual(condType, boolType)) {
        Diagnostics.report(ErrorCode.SEM_CONDITION_NOT_BOOL, node.condition.location, {
          actual: dataTypeToString(condType),
        });
      }
    }
    if (node.update) {
      this.visit(node.update);
    }
    this.visit(node.body);
    return null;
  }

  override visitWhileStmt(node: WhileStmt): DataType | null {
    const condType = this.visit(node.condition);
    const boolType = lexemeToDataType("bool");
    
    if (condType && !typesAreEqual(condType, boolType)) {
      Diagnostics.report(ErrorCode.SEM_CONDITION_NOT_BOOL, node.condition.location, {
        actual: dataTypeToString(condType),
      });
    }
    
    this.visit(node.body);
    return null;
  }

  override visitRuleDef(node: RuleDef): DataType | null {
    const prevScope = this.currentScope;
    this.currentScope = node.scope ?? null;

    this.visit(node.body);

    this.currentScope = prevScope;
    return null;
  }

  override visitLabel(_node: Label): DataType | null {
    return null;
  }

  override visitGotoStmt(_node: GotoStmt): DataType | null {
    return null;
  }

  override visitBreak(_node: Break): DataType | null {
    return null;
  }

  override visitContinue(_node: Continue): DataType | null {
    return null;
  }

  override visitReturn(node: Return): DataType | null {
    if (node.argument) {
      const returnedType = this.visit(node.argument);
      
      if (this.currentFunctionReturnType && returnedType) {
        if (!typesAreCompatible(returnedType, this.currentFunctionReturnType)) {
          Diagnostics.report(ErrorCode.SEM_RETURN_TYPE_MISMATCH, node.argument.location, {
            expected: dataTypeToString(this.currentFunctionReturnType),
            actual: dataTypeToString(returnedType),
          });
        }
      }
    } else {
      const voidType = lexemeToDataType("void");
      if (this.currentFunctionReturnType && !typesAreEqual(this.currentFunctionReturnType, voidType)) {
        Diagnostics.report(ErrorCode.SEM_RETURN_TYPE_MISMATCH, node.location, {
          expected: dataTypeToString(this.currentFunctionReturnType),
          actual: "void",
        });
      }
    }
    return null;
  }

  override visitBreakpoint(_node: Breakpoint): DataType | null {
    return null;
  }

  override visitCallExpr(node: CallExpr): DataType | null {
    if (this.isLegacyEdition() && node.callee.kind !== "Identifier") {
      Diagnostics.report(ErrorCode.SEM_LEGACY_UNSUPPORTED_NON_IDENTIFIER_CALLEE, node.callee.location, {});
    }
    
    this.visit(node.callee);

    for (const arg of node.args) {
      this.visit(arg);
    }

    if (node.callee.kind === "Identifier") {
      const callee = node.callee as Identifier;
      const symbol = this.currentScope?.lookup(callee.name);

      if (symbol && symbol.kind === "function") {
        const funcSymbol = symbol as FunctionSymbol;
        const paramCount = funcSymbol.parameters.length;
        const argCount = node.args.length;

        for (let i = 0; i < Math.min(argCount, paramCount); i++) {
          const arg = node.args[i];
          const argType = this.visit(arg);
          const paramType = funcSymbol.parameters[i].type;
          const referenceType = paramType.kind === "reference"
            ? paramType as ReferenceType
            : null;

          if (arg.kind === "StringLiteral" && referenceType) {
            const target = referenceType.target;
            if (target.kind === "symbol" && target.symbolKind === "rule") {
              const ruleName = arg.value;
              const rule = this.currentScope?.lookup(ruleName);

              if (!rule) {
                Diagnostics.report(
                  ErrorCode.SEM_UNDEFINED_RULE,
                  arg.location,
                  { name: ruleName },
                );
              } else if (rule.kind !== "rule") {
                Diagnostics.report(
                  ErrorCode.SEM_INVALID_REFERENCE,
                  arg.location,
                  {
                    position: (i + 1).toString(),
                    function: symbol.name,
                    expectedKind: "rule",
                    name: ruleName,
                    actualKind: rule.kind,
                  },
                );
              }
            }

            if (target.kind === "function-signature") {
              const handlerName = arg.value;
              const handler = this.currentScope?.lookup(handlerName);

              if (!handler) {
                Diagnostics.report(
                  ErrorCode.SEM_UNDEFINED_FUNCTION,
                  arg.location,
                  {
                    name: handlerName,
                  },
                );
              } else if (handler.kind !== "function") {
                Diagnostics.report(
                  ErrorCode.SEM_INVALID_REFERENCE,
                  arg.location,
                  {
                    position: (i + 1).toString(),
                    function: symbol.name,
                    expectedKind: "function",
                    name: handlerName,
                    actualKind: handler.kind,
                  },
                );
              } else if (handler.kind === "function") {
                const functionHandler = handler as FunctionSymbol;
                const actualType: ReferenceType = {
                  kind: "reference",
                  target: {
                    kind: "function-signature",
                    params: functionHandler.parameters.map((parameter) => parameter.type),
                    returnType: functionHandler.returnType,
                  },
                };
                if (
                  !typesAreEqual(referenceType, actualType)
                ) {
                  Diagnostics.report(
                    ErrorCode.SEM_FUNC_REF_SIGN_MISMATCH,
                    arg.location,
                    {
                      position: (i + 1).toString(),
                      function: symbol.name,
                      expected: functionSignatureToString(
                        target.params,
                        target.returnType,
                      ),
                      actual: functionSignatureToString(
                        functionHandler.parameters.map((parameter) => parameter.type),
                        functionHandler.returnType,
                      ),
                    },
                  );
                }
              }
            }
          }

          if (argType && !typesAreCompatible(argType, paramType)) {
            Diagnostics.report(ErrorCode.SEM_ARGUMENT_TYPE_MISMATCH, arg.location, {
              position: (i + 1).toString(),
              name: symbol.name,
              expected: dataTypeToString(paramType),
              actual: dataTypeToString(argType),
            });
          }
        }

        return funcSymbol.returnType;
      }
    }

    return null;
  }

  override visitMemberExpr(node: MemberExpr): DataType | null {
    if (this.isLegacyEdition()) {
      Diagnostics.report(ErrorCode.SEM_LEGACY_UNSUPPORTED_MEMBER_ACCESS, node.location, {});
    }
    
    const objectType = this.visit(node.object);

    if (!objectType) {
      return null;
    }

    if (objectType.kind === "primitive") {
      if (node.property.kind === "Identifier") {
        const propertyName = (node.property as Identifier).name;
        Diagnostics.report(ErrorCode.SEM_MEMBER_ACCESS_ON_PRIMITIVE, node.property.location, {
          member: propertyName,
          type: dataTypeToString(objectType),
        });
      }
      return null;
    }

    if (objectType.kind === "class") {
      const classType = objectType as ClassType;
      const className = classType.name;
      const classSymbol = this.currentScope?.lookup(className);

      if (!classSymbol || classSymbol.kind !== "class") {
        return null;
      }

      if (node.property.kind === "Identifier") {
        const propertyName = (node.property as Identifier).name;
        const classSym = classSymbol as ClassSymbol;
        
        const member = classSym.members.find((m) => m.name === propertyName);
        
        if (!member) {
          Diagnostics.report(ErrorCode.SEM_UNDEFINED_MEMBER, node.property.location, {
            type: className,
            member: propertyName,
          });
          return null;
        }

        if (member.kind === "variable") {
          return (member as VariableSymbol).type;
        }
      }
    }

    return null;
  }

  override visitLambdaExpr(node: LambdaExpr): DataType | null {
    if (this.isLegacyEdition()) {
      Diagnostics.report(ErrorCode.SEM_LEGACY_UNSUPPORTED_LAMBDA, node.location, {});
    }
    
    for (const param of node.params) {
      this.visit(param);
    }
    this.visit(node.body);
    return null;
  }

  override visitIdentifier(node: Identifier): DataType | null {
    const symbol = this.currentScope?.lookup(node.name);
    if (symbol) {
      if (symbol.kind === "variable") {
        return (symbol as VariableSymbol).type;
      } else if (symbol.kind === "param") {
        return (symbol as ParamSymbol).type;
      }
    }
    return null;
  }

  override visitBoolLiteral(_node: BoolLiteral): DataType | null {
    return lexemeToDataType("bool");
  }

  override visitIntLiteral(_node: IntLiteral): DataType | null {
    return lexemeToDataType("int");
  }

  override visitFloatLiteral(_node: FloatLiteral): DataType | null {
    return lexemeToDataType("float");
  }

  override visitStringLiteral(_node: StringLiteral): DataType | null {
    return lexemeToDataType("string");
  }

  override visitBinaryExpr(node: BinaryExpr): DataType | null {
    const op = node.operator;

    this.checkLegacyBinaryOperator(op, node.location);

    // Handle assignment operators
    const assignmentOps = ["=", "+=", "-=", "*=", "/=", "%=", "&=", "|=", "^=", "<<=", ">>="];
    if (assignmentOps.includes(op)) {
      // Validate left-hand side is assignable
      if (node.left.kind !== "Identifier" && node.left.kind !== "MemberExpr") {
        Diagnostics.report(ErrorCode.SEM_INVALID_ASSIGNMENT_TARGET, node.left.location, {});
        return null;
      }

      const leftType = this.visit(node.left);
      const rightType = this.visit(node.right);

      if (!leftType || !rightType) {
        return null;
      }

      if (op === "=") {
        // Basic assignment: check type compatibility
        if (!typesAreCompatible(rightType, leftType)) {
          Diagnostics.report(ErrorCode.SEM_ASSIGNMENT_TYPE_MISMATCH, node.right.location, {
            source: dataTypeToString(rightType),
            target: dataTypeToString(leftType),
          });
        }
        return leftType;
      } else {
        // Compound assignment: validate the operation itself
        const intType = lexemeToDataType("int");
        const floatType = lexemeToDataType("float");
        const stringType = lexemeToDataType("string");

        if (op === "+=") {
          // += works for numbers and strings
          if (leftType.kind === "primitive" && rightType.kind === "primitive") {
            if (typesAreEqual(leftType, stringType) || typesAreEqual(rightType, stringType)) {
              if (!typesAreEqual(leftType, stringType)) {
                Diagnostics.report(ErrorCode.SEM_ASSIGNMENT_TYPE_MISMATCH, node.right.location, {
                  source: dataTypeToString(rightType),
                  target: dataTypeToString(leftType),
                });
              }
              return leftType;
            }
            
            if (isNumericLike(leftType) && isNumericLike(rightType)) {
              // Result type is float if either operand is float
              const resultType = (isFloatLike(leftType) || isFloatLike(rightType)) 
                ? floatType 
                : intType;
              
              // Check if result can be assigned back to left
              if (!typesAreCompatible(resultType, leftType)) {
                Diagnostics.report(ErrorCode.SEM_ASSIGNMENT_TYPE_MISMATCH, node.right.location, {
                  source: dataTypeToString(resultType),
                  target: dataTypeToString(leftType),
                });
              }
              return leftType;
            }
          } else if (isNumericLike(leftType) && isNumericLike(rightType)) {
            const resultType = (isFloatLike(leftType) || isFloatLike(rightType)) 
              ? floatType 
              : intType;
            if (!typesAreCompatible(resultType, leftType)) {
              Diagnostics.report(ErrorCode.SEM_ASSIGNMENT_TYPE_MISMATCH, node.right.location, {
                source: dataTypeToString(resultType),
                target: dataTypeToString(leftType),
              });
            }
            return leftType;
          }
        } else if (["-=", "*=", "/=", "%="].includes(op)) {
          // Arithmetic compound assignments work only for numbers
          if (isNumericLike(leftType) && isNumericLike(rightType)) {
            // Result type is float if either operand is float
            const resultType = (isFloatLike(leftType) || isFloatLike(rightType)) 
              ? floatType 
              : intType;
            
            // Check if result can be assigned back to left
            if (!typesAreCompatible(resultType, leftType)) {
              Diagnostics.report(ErrorCode.SEM_ASSIGNMENT_TYPE_MISMATCH, node.right.location, {
                source: dataTypeToString(resultType),
                target: dataTypeToString(leftType),
              });
            }
            return leftType;
          }
        }

        // If we get here, the compound assignment is invalid
        Diagnostics.report(ErrorCode.SEM_INCOMPATIBLE_BINARY_OPERANDS, node.location, {
          operator: op,
          left: dataTypeToString(leftType),
          right: dataTypeToString(rightType),
        });
        return null;
      }
    }

    const leftType = this.visit(node.left);
    const rightType = this.visit(node.right);

    if (!leftType || !rightType) {
      return null;
    }

    const intType = lexemeToDataType("int");
    const floatType = lexemeToDataType("float");
    const boolType = lexemeToDataType("bool");
    const stringType = lexemeToDataType("string");

    if (["==", "!="].includes(op)) {
      return boolType;
    }

    if (["<", "<=", ">", ">="].includes(op)) {
      if (isNumericLike(leftType) && isNumericLike(rightType)) {
        return boolType;
      }
      Diagnostics.report(ErrorCode.SEM_INCOMPATIBLE_BINARY_OPERANDS, node.location, {
        operator: op,
        left: dataTypeToString(leftType),
        right: dataTypeToString(rightType),
      });
      return null;
    }

    if (["&&", "||"].includes(op)) {
      if (typesAreEqual(leftType, boolType) && typesAreEqual(rightType, boolType)) {
        return boolType;
      }
      Diagnostics.report(ErrorCode.SEM_INCOMPATIBLE_BINARY_OPERANDS, node.location, {
        operator: op,
        left: dataTypeToString(leftType),
        right: dataTypeToString(rightType),
      });
      return null;
    }

    if (["+", "-", "*", "/", "%"].includes(op)) {
      if (op === "*") {
        if (isNumericLike(leftType) && isVectorLike(rightType)) {
          Diagnostics.report(ErrorCode.SEM_SCALAR_VECTOR_MULTIPLICATION_ORDER, node.location, {});
          return null;
        }
        if (isVectorLike(leftType) && isVectorLike(rightType)) {
          Diagnostics.report(ErrorCode.SEM_VECTOR_VECTOR_MULTIPLICATION, node.location, {});
          return null;
        }
        if (isVectorLike(leftType) && isNumericLike(rightType)) {
          return leftType;
        }
      }
      
      if (op === "/") {
        if (isVectorLike(leftType) && isVectorLike(rightType)) {
          Diagnostics.report(ErrorCode.SEM_VECTOR_VECTOR_DIVISION, node.location, {});
          return null;
        }
        if (isVectorLike(leftType) && isNumericLike(rightType)) {
          return leftType;
        }
      }
      
      if (op === "+") {
        if (isStringLike(leftType) || isStringLike(rightType)) {
          const otherType = isStringLike(leftType) ? rightType : leftType;
          if (otherType.kind === "primitive" && dataTypeToString(otherType) !== "void") {
            return stringType;
          }
          if (isVectorLike(otherType)) {
            return stringType;
          }
        }
        
        if (isNumericLike(leftType) && isNumericLike(rightType)) {
          if (isFloatLike(leftType) || isFloatLike(rightType)) {
            return floatType;
          }
          return intType;
        }
        
        if (isVectorLike(leftType) && isVectorLike(rightType)) {
          return leftType;
        }
      } else if (op === "-") {
        if (isVectorLike(leftType) && isVectorLike(rightType)) {
          return leftType;
        }
        if (isNumericLike(leftType) && isNumericLike(rightType)) {
          if (isFloatLike(leftType) || isFloatLike(rightType)) {
            return floatType;
          }
          return intType;
        }
      } else {
        // Other arithmetic operators (*, /, % without special handling)
        if (isNumericLike(leftType) && isNumericLike(rightType)) {
          if (isFloatLike(leftType) || isFloatLike(rightType)) {
            return floatType;
          }
          return intType;
        }
      }

      Diagnostics.report(ErrorCode.SEM_INCOMPATIBLE_BINARY_OPERANDS, node.location, {
        operator: op,
        left: dataTypeToString(leftType),
        right: dataTypeToString(rightType),
      });
      return null;
    }

    return null;
  }

  override visitUnaryExpr(node: UnaryExpr): DataType | null {
    const op = node.operator;
    
    if (op === "-") {
      this.checkLegacyUnaryMinus(node.operand, node.location);
    } else {
      this.checkLegacyUnaryOperator(op, node.prefix, node.location);
    }
    
    const operandType = this.visit(node.operand);

    if (!operandType) {
      return null;
    }

    const intType = lexemeToDataType("int");
    const floatType = lexemeToDataType("float");
    const boolType = lexemeToDataType("bool");

    if (op === "!") {
      if (typesAreEqual(operandType, boolType)) {
        return boolType;
      }
      Diagnostics.report(ErrorCode.SEM_INCOMPATIBLE_UNARY_OPERAND, node.location, {
        operator: op,
        operand: dataTypeToString(operandType),
      });
      return null;
    }

    if (["-", "+"].includes(op)) {
      if (isIntLike(operandType)) {
        return intType;
      }
      if (isFloatLike(operandType)) {
        return floatType;
      }
      Diagnostics.report(ErrorCode.SEM_INCOMPATIBLE_UNARY_OPERAND, node.location, {
        operator: op,
        operand: dataTypeToString(operandType),
      });
      return null;
    }

    if (["++", "--"].includes(op)) {
      if (isIntLike(operandType)) {
        return intType;
      }
      if (isFloatLike(operandType)) {
        return floatType;
      }
      Diagnostics.report(ErrorCode.SEM_INCOMPATIBLE_UNARY_OPERAND, node.location, {
        operator: op,
        operand: dataTypeToString(operandType),
      });
      return null;
    }

    return null;
  }

  override visitTernaryExpr(node: TernaryExpr): DataType | null {
    const condType = this.visit(node.condition);
    const boolType = lexemeToDataType("bool");

    if (condType && !typesAreEqual(condType, boolType)) {
      Diagnostics.report(ErrorCode.SEM_CONDITION_NOT_BOOL, node.condition.location, {
        actual: dataTypeToString(condType),
      });
    }

    const consequentType = this.visit(node.consequent);
    const alternateType = this.visit(node.alternate);

    if (!consequentType || !alternateType) {
      return null;
    }

    if (typesAreEqual(consequentType, alternateType)) {
      return consequentType;
    }

    if (typesAreCompatible(consequentType, alternateType)) {
      return alternateType;
    }

    if (typesAreCompatible(alternateType, consequentType)) {
      return consequentType;
    }

    return consequentType;
  }
}
