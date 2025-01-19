// Legacy AI script builtins

export const BUILTINS = `
// Creates a sized and named integer array, returning an arrayID.
array<int> xsArrayCreateInt(int size, int defaultValue, string name);

// Sets a value at the specified index in the requested array.
bool xsArraySetInt(array<int> arrayID, int index, int value);

// Gets the value at the specified index in the requested array.
int xsArrayGetInt(array<int> arrayID, int index);

// Creates a sized and named float array, returning an arrayID.
array<float> xsArrayCreateFloat(int size, float defaultValue, string name);

// Sets a value at the specified index in the requested array.
bool xsArraySetFloat(array<float> arrayID, int index, float value);

// Gets the value at the specified index in the requested array.
float xsArrayGetFloat(array<float> arrayID, int index);

// Creates a sized and named boolean array, returning an arrayID.
array<bool> xsArrayCreateBool(int size, bool defaultValue, string name);

// Sets a value at the specified index in the requested array.
bool xsArraySetBool(array<bool> arrayID, int index, bool value);

// Gets the value at the specified index in the requested array.
bool xsArrayGetBool(array<bool> arrayID, int index);

// Creates a sized and named string array, returning an arrayID.
array<string> xsArrayCreateString(int size, string defaultValue, string name);

// Sets a value at the specified index in the requested array.
bool xsArraySetString(array<string> arrayID, int index, string value);

// Gets the value at the specified index in the requested array.
string xsArrayGetString(array<string> arrayID, int index);

// Creates a sized and named vector array, returning an arrayID.
array<vector> xsArrayCreateVector(int size, vector defaultValue, string name);

// Sets a value at the specified index in the requested array.
bool xsArraySetVector(array<vector> arrayID, int index, vector value);

// Gets the value at the specified index in the requested array.
vector xsArrayGetVector(array<vector> arrayID, int index);

// Gets the specified array's size.
int xsArrayGetSize(array<> arrayID);

// Disables the specified rule by name.
void xsDisableRule(ref<rule> ruleName);

// Sets an AI handler for events.
void aiSetHandler(ref<function(int) -> void> handler, int handlerType);
`;
