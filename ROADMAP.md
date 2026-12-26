# Age3XS Roadmap

## Implemented Features

### Lexical Analysis

- [x] Unterminated string detection
- [x] Invalid number literal detection
- [x] Unknown characters (reported and skipped)

### Syntax Parsing

- [x] Recursive descent and Pratt parsing
- [x] Error recovery

### Include System

- [x] Circular include detection
- [x] Duplicate include warning

### Type Checking

- [x] Function argument type validation
- [x] Return type checking
- [x] Variable initialization type checking
- [x] Assignment type compatibility
- [x] Condition boolean enforcement
- [x] Binary operator type validation
- [x] Unary operator type validation
- [x] Member access validation
- [x] Undefined type detection
- [x] Reference type validation
- [x] Function reference signature matching
- [x] Vector multiplication order enforcement (scalar &times; vector)
- [x] Vector-to-vector multiplication prevention
- [x] Vector-to-vector division prevention

### Symbol Resolution

- [x] Duplicate symbol detection with location tracking
- [x] Undefined symbol detection
- [x] Label resolution and validation
- [x] Goto target verification

### Const Correctness

- [x] Prevent assignment to const
- [x] Validate const initializer (compile-time constants only)
- [x] Prevent writing to for loop counter (if using the legacy syntax)

### Control Flow Analysis

- [x] Unreachable code detection
- [x] Unreachable branch detection (always-true/false conditions)
- [x] Infinite loop detection
- [x] Switch fallthrough warnings
- [x] All paths must return
- [x] Missing return detection

### Data Flow Analysis

- [x] Unused variable detection
- [x] Write-only variable detection
- [x] Unused parameter detection
- [x] Uninitialized primitive detection
- [x] Could-be-const suggestions

### Legacy-Specific Validation

- [x] Unsupported operators
- [x] Unsupported lambda expression unsupported
- [x] Unsupported member access (.)
- [x] Unsupported element access ([])
- [x] Unsupported non-identifier callee

### Miscellaneous

- [x] Main function required
- [x] Prevent conflicting rule attributes (e.g. `active` and `inactive`)
- [x] Prevent rule call with arguments

## Planned Features

These are just listed, no particular order.

- [ ] Watch mode
- [x] Load .dmp.txt for runtime-only AI builtins (e.g. `cUnitType`, `cCiv`, `cCulture`, etc.)
- [ ] Alternatively, allow permissive policy to skip known prefixes
- [ ] Stricter type checking (e.g. should not assign a UnitQuery to an AIPlan, both represented by `int`)
- [ ] Complete builtin definitions for all editions and script types
- [ ] DE-specific features
- [ ] More legacy-specific checks
- [ ] Better error messages
- [ ] Code formatting
- [ ] Open to suggestions! If you have any ideas for features or improvements, please open an issue or submit a pull request.
