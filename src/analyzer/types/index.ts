export type {
  DataType,
  PrimitiveTypeName,
  PrimitiveType,
  ClassType,
  ArrayHandleType,
  GenericHandleType,
  HandleType,
  ReferenceTarget,
  ReferenceType,
} from "./definitions.ts";

export {
  lexemeToDataType,
  typesAreEqual,
  dataTypeToString,
  typesAreCompatible,
  isIntLike,
  isFloatLike,
  isNumericLike,
} from "./utilities.ts";
