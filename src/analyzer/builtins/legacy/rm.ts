// Legacy RM script builtins

export const BUILTINS = `
vector cInvalidVector;
vector cOriginVector;

// Player count constants
int cNumberPlayers;
int cNumberTeams;
int cNumberNonGaiaPlayers;

// Connection type constants
int cConnectAreas = 0;
int cConnectPlayers = 1;
int cConnectAllies = 2;
int cConnectEnemies = 3;

// Elevation type constants
int cElevNormal = 0;
int cElevTurbulence = 1;
int cElevFractalSum = 2;

// Cluster type constants
int cClusterLand = 0;
int cClusterWater = 1;
int cClusterShallowWater = 2;
int cClusterEverywhere = 3;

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

// Blogs out all XS arrays.
void xsDumpArrays();

// Disables the given rule.
void xsDisableRule(ref<rule> ruleName);

// Disables the current rule.
void xsDisableSelf();

// Enables the given rule.
void xsEnableRule(ref<rule> ruleName);

// Returns true if the rule is enabled.
bool xsIsRuleEnabled(ref<rule> ruleName);

// Sets the priority of the given rule.
void xsSetRulePriority(ref<rule> ruleName, int priority);

// Sets the priority of the current rule.
void xsSetRulePrioritySelf(int priority);

// Sets the min interval of the given rule.
void xsSetRuleMinInterval(ref<rule> ruleName, int interval);

// Sets the min interval of the current rule.
void xsSetRuleMinIntervalSelf(int interval);

// Sets the max interval of the given rule.
void xsSetRuleMaxInterval(ref<rule> ruleName, int interval);

// Sets the max interval of the current rule.
void xsSetRuleMaxIntervalSelf(int interval);

// Enables all rule in the given rule group.
void xsEnableRuleGroup(string ruleGroupName);

// Disables all rules in the given rule group.
void xsDisableRuleGroup(string ruleGroupName);

// Returns true if the rule group is enabled.
bool xsIsRuleGroupEnabled(string ruleGroupName);

// Returns the x component of the given vector.
float xsVectorGetX(vector v);

// Returns the y component of the given vector.
float xsVectorGetY(vector v);

// Returns the z component of the given vector.
float xsVectorGetZ(vector v);

// Set the x component of the given vector, returns the new vector.
vector xsVectorSetX(vector v, float x);

// Set the y component of the given vector, returns the new vector.
vector xsVectorSetY(vector v, float y);

// Set the z component of the given vector, returns the new vector.
vector xsVectorSetZ(vector v, float z);

// Set the 3 components into a vector, returns the new vector.
vector xsVectorSet(float x, float y, float z);

// Returns the length of the given vector.
float xsVectorLength(vector v);

// Returns the normalized version of the given vector.
vector xsVectorNormalize(vector v);

// Random map echo.
void rmEchoWarning(string echoString);

// Random map echo.
void rmEchoError(string echoString);

// Random map echo.
void rmEchoInfo(string echoString);

// Returns a random float between min and max.
float rmRandFloat(float min, float max);

// Returns a random integer between min and max.
int rmRandInt(int min, int max);

// Returns true if this map is to place a covered wagon instead of a town center.
bool rmGetNomadStart();

// Returns true if this map is set to be a FFA game which means each player on their own team.
bool rmGetIsFFA();

// Returns true if this map is set to be a relic game..
bool rmGetIsRelicCapture();

// Returns true if this map is set to be a King of the Hill game.
bool rmGetIsKOTH();

// Sets the size of the map.
bool rmSetMapSize(float x, float z);

// Returns the X size of the map.
int rmGetMapXSize();

// Returns the Z size of the map.
int rmGetMapZSize();

// Sets the sea level for the map.
void rmSetSeaLevel(float a);

// Gets the sea level for the map.
float rmGetSeaLevel();

// Sets the sea type for the map.  This is used if terrain is initialized to water.
bool rmSetSeaType(string name);

// Sets up terrain for initializing with a noise layer.
bool rmSetMapElevationParameters(int type, float freq, int octaves, float persistence, float variation);

// Initializes the base terrain with the requested mix.  Call before rmTerrainInitialize.
bool rmSetBaseTerrainMix(string mixName);

// Adds a terrain to paint between the specified heights, modified by a random number between 0.0 and outerRange.
bool rmAddMapTerrainByHeightInfo(string terrain, float minHeight, float maxHeight, float outerRange);

// Adds a terrain to paint on tiles that are sloped between the specified angles (0 degrees is flat terrain, 90 degrees is sheer terrain), modified by a random number between 0.0 and outerRange.
bool rmAddMapTerrainByAngleInfo(string terrain, float minSlope, float maxSlope, float outerRange);

// Sets how much to smooth the overall terrain after initializing with noise.
bool rmSetMapElevationHeightBlend(int blend);

// place object clusters (of the specified protounit) around the map, and also optionally paint with the specified terrain.
bool rmPlaceMapClusters(string terrain, string protounit);

// sets up cluster system; valid ranges are from -1.0 to 1.0 and are compared to the internal noise field for deciding where to paint terrain and place clusters. Type is cClusterLand, or cClusterWater, or cClusterShallowWater, or cClusterEverywhere.
bool rmSetMapClusteringPlacementParams(float paintThreshold, float placeMinVal, float placeMaxVal, int type);

// sets up cluster system; min/max objects per tile (default: 0-3), and max random offset when placing (default: 0.5 tiles).
bool rmSetMapClusteringObjectParams(int minObjectCount, int maxObjectCount, float maxPosOffset);

// sets up cluster system; standard inputs to noise generator used to determine cluster placement.
bool rmSetMapClusteringNoiseParams(float minFrequency, int octaves, float persistence);

// Converts an area from fraction of the map to tile count.
int rmAreaFractionToTiles(float fraction);

// Converts area tile count to fraction of map.
float rmAreaTilesToFraction(int tiles);

// Converts an fraction of the map in the x direction to tile count.
int rmXFractionToTiles(float fraction);

// Converts tile count in the x direction to fraction of map.
float rmXTilesToFraction(int tiles);

// Converts an fraction of the map in the z direction to tile count.
int rmZFractionToTiles(float fraction);

// Converts tile count in the z direction to fraction of map.
float rmZTilesToFraction(int tiles);

// Converts an angle in degrees to radians.
float rmDegreesToRadians(float degrees);

// Converts a distance in meters to a number of tiles.
int rmMetersToTiles(float meters);

// Converts a number of tiles to meters.
float rmTilesToMeters(int tiles);

// Converts meters into a fraction of the map in the x direction.
float rmXMetersToFraction(float meters);

// Converts meters into a fraction of the map in the z direction.
float rmZMetersToFraction(float meters);

// Converts a fraction of the map in the x direction to meters.
float rmXFractionToMeters(float meters);

// Converts meters a fraction of the map in the z direction to meters.
float rmZFractionToMeters(float meters);

// Creates an area.
int rmCreateArea(string name, int parentAreaID);

// Set the area size to a min/max fraction of the map.
bool rmSetAreaSize(int minFraction, float maxFraction, float a);

// Enable edge filling and set a border search size (for Carolina and similar maps with a big continent).
bool rmSetAreaEdgeFilling(int areaID, int borderSize);

// Set the area location.
bool rmSetAreaLocation(int areaID, float xFraction, float zFraction);

// Set the area location to player's location.
bool rmSetAreaLocPlayer(int areaID, int playerID);

// Set the area location to team's location.
bool rmSetAreaLocTeam(int areaID, int teamID);

// Builds the specified area.
bool rmBuildArea(int areaID);

// Simulatenously builds all unbuilt areas.
int rmBuildAllAreas();

// Sets the terrain type for an area.
bool rmSetAreaTerrainType(int areaID, string terrainTypeName);

// Sets the mix for an area.  Overrides terrain type if it is also set.
bool rmSetAreaMix(int areaID, string mixName);

// Paints the terrain for a specified area.
bool rmPaintAreaTerrain(int areaID);

// Paints the area's tiles in the specified height range with specified terrain (with outerRange buffer if feathering is desired).
bool rmPaintAreaTerrainByHeight(int areaID, string terrain, float minHeight, float maxHeight, float outerRange);

// Paints the area's tiles in the specified angle range with specified terrain (with outerRange buffer if feathering is desired).
bool rmPaintAreaTerrainByAngle(int areaID, string terrain, float minAngle, float maxAngle, float outerRange);

// Sets the base height for an area.
bool rmSetAreaBaseHeight(int areaID, float height);

// Sets whether the area build process will warn if it fails.
bool rmSetAreaWarnFailure(int areaID, bool warn);

// Sets the forest type for an area.
bool rmSetAreaForestType(int areaID, string forestName);

// Sets the forest density for an area.
bool rmSetAreaForestDensity(int areaID, float density);

// Sets the forest density for an area.
bool rmSetAreaForestClumpiness(int areaID, float density);

// Sets the forest density for an area.
bool rmSetAreaForestUnderbrush(int areaID, float density);

// Sets the water type for an area.
bool rmSetAreaWaterType(int areaID, string waterName);

// Returns the point in areaID that's closest to the given point, optionally requiring that it pass the given constraint.
vector rmGetAreaClosestPoint(int areaID, vector point, float pullback, int constraintID);

// Sets the cliff type for an area.
bool rmSetAreaCliffType(int areaID, string cliffName);

// Set cliff painting options for an area.
bool rmSetAreaCliffPainting(int areaID, bool paintGround, bool paintOutsideEdge, bool paintSide, float minSideHeight, bool paintInsideEdge);

// Set cliff edge parameters for an area.
bool rmSetAreaCliffEdge(int areaID, int count, float size, float variance, float spacing, int mapEdge);

// Set an area's cliff height.
bool rmSetAreaCliffHeight(int areaID, float val, float variance, float ramp);

// Adds a class for an area's cliff edge to avoid.
bool rmAddAreaCliffEdgeAvoidClass(int areaID, int avoidID, float minDist);

// make a river dude.
int rmRiverCreate(int areaID, string waterType, int breaks, int offset, int minR, int maxR);

bool rmRiverSetConnections(int riverID, float startX, float startZ, float endX, float endZ);

bool rmRiverConnectRiver(int riverID, int river2ID, float pct, float end, float e);

// Add waypoint to a river.  Don't mix with rmRiverSetConnections or rmRiverConnectRiver
bool rmRiverAddWaypoint(int riverID, float xFraction, float zFraction);

bool rmRiverSetBankNoiseParams(int riverID, float frequency, int octaves, float persistence, float sineLength, float sineAmt, float variation);

bool rmRiverSetShallowRadius(int riverID, int radius);

bool rmRiverAddShallow(int riverID, float distancePct);

bool rmRiverAddShallows(int riverID, int count, int radius);

bool rmRiverAvoid(int riverID, int river2ID, float minDist);

bool rmRiverBuild(int riverID);

// reveals a river plus the specified number of extra tiles around it.
bool rmRiverReveal(int riverID, int extraTiles);

// the terrain buffer around the river, and the height of the banks above water level
bool rmSetRiverFoundationParams(int tileBuffer, float heightOffset);

// sets whether RM activities should be constrained to the main world circle.
bool rmSetWorldCircleConstraint(bool constrain);

// Determines whether an area obeys world circle constraint.
bool rmSetAreaObeyWorldCircleConstraint(int areaID, bool constrain);

// Adds a terrain layer to an area.
bool rmAddAreaTerrainLayer(int areaID, string terrain, float minDist, float maxDist);

// Specifies if the area should vary the terrain layer edges.
bool rmSetAreaTerrainLayerVariance(int areaID, bool variance);

// Sets minimum number of area blobs.
bool rmSetAreaMinBlobs(int areaID, int blobs);

// Sets maximum number of area blobs.
bool rmSetAreaMaxBlobs(int areaID, int blobs);

// Sets minimum blob distance.
bool rmSetAreaMinBlobDistance(int areaID, float dist);

// Sets maximum blob distance.
bool rmSetAreaMaxBlobDistance(int areaID, float dist);

// Sets area coherence (0-1).
bool rmSetAreaCoherence(int areaID, float coherence);

// Sets area edge smoothing distance (distance is number of neighboring points to consider in each direction).
bool rmSetAreaSmoothDistance(int areaID, int smoothDistance);

// Sets how smoothly area height blends into surroundings.
bool rmSetAreaHeightBlend(int areaID, int heightBlend);

// Gets area ID for given area name.
int rmAreaID(string name);

// Adds an area influence point.
bool rmAddAreaInfluencePoint(int areaID, float xFraction, float zFraction);

// Adds an area influence segment.
bool rmAddAreaInfluenceSegment(int areaID, float xFraction1, float zFraction1, float xFraction2, float zFraction2);

// Add an unit type that the specified area removes.
bool rmAddAreaRemoveType(int areaID, string typeName);

// Adds a terrain replacement rule to the area.
bool rmAddAreaTerrainReplacement(int areaID, string terrainTypeName, string newTypeName);

// Sets the area elevation variation type (cElevNormal, cElevFractalSum, cElevTurbulence).
bool rmSetAreaElevationType(int areaID, int type);

// Sets the area elevation variation noise frequency (best >0 and <1).
bool rmSetAreaElevationMinFrequency(int areaID, float freq);

// Sets the area elevation variation noise octaves.
bool rmSetAreaElevationOctaves(int areaID, int octaves);

// Sets the area elevation variation noise persistence (best >0 and <1).
bool rmSetAreaElevationPersistence(int areaID, float persistence);

// Sets the area elevation variation height (amount to vary +- from area base height).
bool rmSetAreaElevationVariation(int areaID, float variation);

// Sets the area elevation noise to falloff as it gets closer to the area edge.
bool rmSetAreaElevationEdgeFalloffDist(int areaID, float dist);

// Sets the area elevation variation noise bias (-1 means down only, 0 means +- equally, 1 means up only.)
bool rmSetAreaElevationNoiseBias(int areaID, float bias);

// Sets the area to be revealed (-1 means don't reveal, 0 means reveal, >0 means reveal plus that number of extra tiles.
bool rmSetAreaReveal(int areaID, int tiles);

// sets the global snow percent.
void rmSetGlobalSnow(float percent);

// sets the global rain percent.
void rmSetGlobalRain(float percent);

// sets storm length and time between storm in seconds.
void rmSetGlobalStormLength(int length, int timeBetweenStorms);

// sets the global wind magnitude (1.0f is default).
void rmSetWindMagnitude(float magnitude);

// Initializes the terrain to the base type and height.
void rmTerrainInitialize(string baseTerrain, float height);

// Fill map corners with blackmap.
void rmFillMapCorners();

// Sets the lighting set for the map.
void rmSetLightingSet(string lightingSet);

//  applies a lighting set fade.
void rmDoLightingFade(string lightSetName, float fadeTime);

//  applies a lighting set effect.
void rmDoLightingEffect(string lightSetName, float blendInTime, float effectTime, float blendOutTime);

// Sets Gaia's civilization
void rmSetGaiaCiv(int civ);

// Allocates the number of sub civs in the world.
bool rmAllocateSubCivs(int number);

// Sets a given sub civ in the world.
bool rmSetSubCiv(int index, string civName, bool big);

// Returns the civ ID.
int rmGetCivID(string civName);

// Adds mercs of to the merc manager for this game.
int rmAddMerc(string unitName, float count, float minCount, float maxCount, float countIncrement, bool multipleUses);

// Manually sets a player's starting location.
bool rmSetPlayerLocation(int playerID, float xFraction, float zFraction);

// Sets the area of the map to use for player placement.
void rmSetPlayerPlacementArea(float minX, float minZ, float maxX, float maxZ);

// Sets the team spacing modifier.
void rmSetTeamSpacingModifier(float modifier);

// Sets the team to place.
void rmSetPlacementTeam(int teamID);

// Sets the section of the placement line to use.
void rmSetPlacementSection(float fromPercent, float toPercent);

// Makes a circle of player locations.
bool rmPlacePlayersCircular(float minFraction, float maxFraction, float angleVariation);

// Makes a square of player locations.
bool rmPlacePlayersSquare(float dist, float distVariation, float spacingVariation);

// Makes a line of player locations.
bool rmPlacePlayersLine(float x1, float z1, float x2, float z2, float distVariation, float spacingVariation);

// Makes a line of player locations along the specified river.
bool rmPlacePlayersRiver(int riverID, float distVariation, float spacingVariation, float edgeDistance);

// Sets one player location.
bool rmPlacePlayer(int playerID, float xFraction, float zFraction);

// Sets a player's 'official' area.
bool rmSetPlayerArea(int playerID, int areaID);

// Gets a player's start location x fraction.
float rmPlayerLocXFraction(int playerID);

// Gets a player's start location z fraction.
float rmPlayerLocZFraction(int playerID);

// Adds some fairLoc placement info.
int rmAddFairLoc(string unitName, bool forward, bool inside, float minPlayerDist, float maxPlayerDist, float locDist, float edgeDist, bool playerArea, bool teamArea);

// Sets fairLoc placement locations.
bool rmPlaceFairLocs(int a);

// Resets fairLoc placment info.
void rmResetFairLocs();

// Gets a player's number of fairLocs.
int rmGetNumberFairLocs(int playerID);

// Gets a player's fairLoc x fraction.
float rmFairLocXFraction(int playerID, int index);

// Gets a player's fairLoc z fraction.
float rmFairLocZFraction(int playerID, int index);

// Sets a player's resource amount.
bool rmSetPlayerResource(int playerID, string resourceName, float amount);

// Adds to a player's resource amount.
bool rmAddPlayerResource(int playerID, string resourceName, float amount);

// Multiplys a player's resource amount by the given factor.
bool rmMultiplyPlayerResource(int playerID, string resourceName, float factor);

// Gets a player's name.
string rmGetPlayerName(int playerID);

// Gets the team the specified player is on.
int rmGetPlayerTeam(int playerID);

// Gets the civilization the specified player is on.
int rmGetPlayerCiv(int playerID);

// Gets the culture the specified player is on.
int rmGetPlayerCulture(int playerID);

// Gets the number of players on the given team.
int rmGetNumberPlayersOnTeam(int teamID);

// Sets a team's 'official' area.
bool rmSetTeamArea(int teamID, int areaID);

// Make a box constraint.
int rmCreateBoxConstraint(string name, float startX, float startZ, float endX, float endZ, float bufferFraction);

// Makes a 'pie' constraint.
int rmCreatePieConstraint(string name, float xFraction, float zFraction, float insideRadius, float outsideRadius, float minAngle, float maxAngle, float bufferFraction);

// Make an area overlap constraint.
int rmCreateAreaOverlapConstraint(string name, int areaID);

// Make a constraint that forces something to remain within an area.
int rmCreateAreaConstraint(string name, int areaID);

// Make an area distance constraint.
int rmCreateAreaDistanceConstraint(string name, int areaID, float distance);

// Make an area max distance constraint.
int rmCreateAreaMaxDistanceConstraint(string name, int areaID, float distance);

// Make a constraint that forces something to remain within an area's edge.
int rmCreateEdgeConstraint(string name, int areaID);

// Make an area edge distance constraint.
int rmCreateEdgeDistanceConstraint(string name, int areaID, float distance);

// Make an area edge max distance constraint.
int rmCreateEdgeMaxDistanceConstraint(string name, int areaID, float distance);

// Make a constraint that forces something to remain within an area's cliff edge.
int rmCreateCliffEdgeConstraint(string name, int areaID);

// Make an area cliff edge distance constraint.
int rmCreateCliffEdgeDistanceConstraint(string name, int areaID, float distance);

// Make an area cliff edge max distance constraint.
int rmCreateCliffEdgeMaxDistanceConstraint(string name, int areaID, float distance);

// Make a constraint that forces something to remain within an area's cliff ramp edge.
int rmCreateCliffRampConstraint(string name, int areaID);

// Make an area cliff ramp edge distance constraint.
int rmCreateCliffRampDistanceConstraint(string name, int areaID, float distance);

// Make an area cliff ramp edge max distance constraint.
int rmCreateCliffRampMaxDistanceConstraint(string name, int areaID, float distance);

// Make a class distance constraint.
int rmCreateClassDistanceConstraint(string name, int classID, float distance);

// Make a type distance constraint.
int rmCreateTypeDistanceConstraint(string name, string classID, float distance);

// Make a constraint to avoid terrain with certain a passability.
int rmCreateTerrainDistanceConstraint(string name, string type, bool passable, float distance);

// Make a constraint to be close to terrain with certain a passability.
int rmCreateTerrainMaxDistanceConstraint(string name, string type, bool passable, float distance);

// Make a constraint to pass if in or out of a corner.
int rmCreateCornerConstraint(string name, int corner, bool outside);

// Make a constraint to avoid trade routes.
int rmCreateTradeRouteDistanceConstraint(string name, float minDistance);

// Add specified constraint to an area.
bool rmAddAreaConstraint(int areaID, int constraintID);

// Create home city gather point constraint to avoid all HCGPs.
bool rmCreateHCGPConstraint(string name, float minDistance);

// Create home city gather point constraint to avoid given player's HCGP.
bool rmCreateHCGPSelfConstraint(string name, int playerID, float minDistance);

// Create home city gather point constraint to avoid given player's ally's HCGPs.
bool rmCreateHCGPAllyConstraint(string name, int playerID, float minDistance);

// Create home city gather point constraint to avoid given player's enemy's HCGPs.
bool rmCreateHCGPEnemyConstraint(string name, int playerID, float minDistance);

// Make an max height constraint (terrain must be less than given height).
int rmCreateMaxHeightConstraint(string name, float height);

// Add specified constraint to a fairLoc placement.
bool rmAddFairLocConstraint(int fairLocID, int constraintID);

// Add specified constraint to given object def.
bool rmAddObjectDefConstraint(int defID, int constraintID);

// Define a class with the given name.
int rmDefineClass(string className);

// Add given area to specified class.
bool rmAddAreaToClass(int areaID, int classID);

// Add given object def to specified class.
bool rmAddObjectDefToClass(int objectDefID, int classID);

// Gets class ID for given class name.
int rmClassID(string name);

// Gets constraint ID for given constraint name.
int rmConstraintID(string name);

// Creates an object definition.
int rmCreateObjectDef(string name);

// Creates special object definition for starting units with the given cluster distance.
int rmCreateStartingUnitsObjectDef(float clusterDistance);

// Set the minimum distance for the object definition (in meters).
bool rmSetObjectDefMinDistance(int defID, float dist);

// Set the maximum distance for the object definition (in meters).
bool rmSetObjectDefMaxDistance(int defID, float dist);

// Turn on the garrison secondary units flag.
bool rmSetObjectDefGarrisonSecondaryUnits(int defID, bool on);

// Turn on the garrison starting units flag.
bool rmSetObjectDefGarrisonStartingUnits(int defID, bool on);

// Creates a herd out of all units placed in this object def.
bool rmSetObjectDefCreateHerd(int defID, bool on);

// Set a herd angle(clockwise from +z) in the object def.
bool rmSetObjectDefHerdAngle(int defID, float angle);

// Lets objects overlap within this object def.
bool rmSetObjectDefAllowOverlap(int defID, bool on);

// Forces things in this object def to get full arbitrary rotation.
bool rmSetObjectDefForceFullRotation(int defID, bool on);

// Add item to object definition.
bool rmAddObjectDefItem(int defID, string unitName, int count, float clusterDistance);

// Add item to object definition.
bool rmAddObjectDefItemByTypeID(int defID, int unitTypeID, int count, float clusterDistance);

// Place object definition at specific location for given player.
int rmPlaceObjectDefAtLoc(int defID, int playerID, float xFraction, float zFraction, int placeCount);

// Place object definition at specific point for given player.
int rmPlaceObjectDefAtPoint(int defID, int playerID, vector point, int placeCount);

// Set the trade route for all objects in this object definition.
int rmSetObjectDefTradeRouteID(int defID, int tradeRouteID);

// Place object definition per player.
int rmPlaceObjectDefPerPlayer(int defID, bool playerOwned, int placeCount);

// Place object definition for the player at the given area's location.
int rmPlaceObjectDefAtAreaLoc(int defID, int playerID, int areaID, int placeCount);

// Place object definition for the player in the given area.
int rmPlaceObjectDefInArea(int defID, int playerID, int areaID, int placeCount);

// Place object definition for the player at the location of a random area in the given class.
int rmPlaceObjectDefAtRandomAreaOfClass(int defID, int playerID, int classID, int placeCount);

// Place object definition for the player in a random area in the given class.
int rmPlaceObjectDefInRandomAreaOfClass(int defID, int playerID, int classID, int placeCount);

// Creates an connection.
int rmCreateConnection(string name);

// Sets the connection type.
int rmSetConnectionType(int connectionID, int connectionType, bool connectAll, float connectPercentage);

// Adds an area to the connection.
bool rmAddConnectionArea(int connectionID, int areaID);

// Sets the position variance of a connection.
bool rmSetConnectionPositionVariance(int connectionID, float variance);

// Sets the width of a connection.
bool rmSetConnectionWidth(int connectionID, float width, float variance);

// Sets the base height of a connection.
bool rmSetConnectionBaseHeight(int connectionID, float width);

// Sets area coherence (0-1).
bool rmSetConnectionCoherence(int connectionID, float width);

// Sets whether a connection warns on failure.
bool rmSetConnectionWarnFailure(int connectionID, bool warn);

// Sets how smoothly connection height blends into surroundings.
bool rmSetConnectionHeightBlend(int connectionID, int width);

// Sets connection edge smoothing distance (distance is number of neighboring points to consider in each direction).
bool rmSetConnectionSmoothDistance(int connectionID, int width);

// Adds a terrain replacement rule to the connection.
bool rmAddConnectionTerrainReplacement(int connectionID, string terrainTypeName, string newTypeName);

// Sets the terrain cost for a connection.
bool rmSetConnectionTerrainCost(int connectionID, string terrainTypeName, float cost);

// Sets the base terrain cost for a connection.
bool rmSetConnectionBaseTerrainCost(int connectionID, float cost);

// Builds the given connection.
bool rmBuildConnection(int connectionID);

// Adds the connection to specified class.
bool rmAddConnectionToClass(int connectionID, int classID);

// Add specified constraint to a connection.
bool rmAddConnectionConstraint(int connectionID, int constraintID);

// Add specified constraint for a connection start point.
bool rmAddConnectionStartConstraint(int connectionID, int constraintID);

// Add specified constraint for a connection end point.
bool rmAddConnectionEndConstraint(int connectionID, int constraintID);

// Sets the friendly cool loading screen text.
void rmSetStatusText(string status, float progress);

// Returns the square root of x.
float sqrt(float x);

void rmSetVPFile(string filename);

int rmCreateTrigger(string triggerName);

bool rmSwitchToTrigger(int triggerID);

int rmTriggerID(string triggerName);

int rmSetTriggerPriority(int priority);

int rmSetTriggerActive(bool active);

int rmSetTriggerRunImmediately(bool runImmediately);

int rmSetTriggerLoop(bool loop);

int rmAddTriggerCondition(string conditionType);

bool rmSetTriggerConditionParam(string paramName, string value, bool add);

bool rmSetTriggerConditionParamInt(string paramName, int value, bool add);

bool rmSetTriggerConditionParamFloat(string paramName, float value, bool add);

bool rmSetTriggerConditionParamArmy(string paramName, int playerID, int armyID, bool add);

bool rmAddTriggerEffect(string effectType);

int rmSetTriggerEffectParam(string paramName, string value, bool add);

bool rmSetTriggerEffectParamInt(string paramName, int value, bool add);

bool rmSetTriggerEffectParamFloat(string paramName, float value, bool add);

bool rmSetTriggerEffectParamArmy(string paramName, int playerID, int armyID, bool add);

int rmCreateArmy(int playerID, string armyName);

bool rmAddUnitsToArmy(int playerID, int armyID, int objectDefID);

int rmGetNumberUnitsPlaced(int objectDefID);

int rmGetUnitPlaced(int objectDefID, int index);

int rmGetUnitPlacedOfPlayer(int objectDefID, int playerID);

bool rmDefineConstant(string name, int value);

void rmSetIgnoreForceToGaia(bool val);

// Creates a grouping.
int rmCreateGrouping(string name, string filename);

// Add specified constraint to a grouping.
bool rmAddGroupingConstraint(int GroupingID, int constraintID);

// Place grouping at specified location.
int rmPlaceGroupingAtLoc(int groupingID, int playerID, float xFraction, float zFraction, int placeCount);

// Place grouping at specified point.
int rmPlaceGroupingAtPoint(int groupingID, int playerID, vector point, int placeCount);

// Place grouping for the player in the given area.
int rmPlaceGroupingInArea(int groupingID, int playerID, int areaID, int placeCount);

// Set the minimum distance for the grouping (in meters).
bool rmSetGroupingMinDistance(int defID, float dist);

// Set the maximum distance for the grouping (in meters).
bool rmSetGroupingMaxDistance(int defID, float dist);

// Add given grouping to specified class.
bool rmAddGroupingToClass(int GroupingID, int classID);

// Creates a trade route.
int rmCreateTradeRoute();

// Adds the given waypoint to the specified trade route.
bool rmAddTradeRouteWaypoint(int tradeRouteID, float xFraction, float zFraction);

// Adds the given waypoint to the specified trade route.
bool rmAddTradeRouteWaypointVector(int tradeRouteID, vector v);

// Adds random waypoints to the specified trade route.
bool rmAddRandomTradeRouteWaypoints(int tradeRouteID, float endXFraction, float endZFraction, int count, float maxVariation);

// Adds random waypoints to the specified trade route.
bool rmAddRandomTradeRouteWaypointsVector(int tradeRouteID, vector v, int count, float maxVariation);

// Creates a trade route in the specified area.
bool rmCreateTradeRouteWaypointsInArea(int tradeRouteID, int areaID, float length);

// Retrieves a waypoint along the trade route based on the fraction.
vector rmGetTradeRouteWayPoint(int tradeRouteID, float fraction);

// Builds the trade route with the given terrain type.
bool rmBuildTradeRoute(int tradeRouteID, string terrainTypeName);

// Sets the HCGP for the given player.
bool rmSetHomeCityGatherPoint(int playerID, vector point);

// Sets the HCWSP for the given player.
bool rmSetHomeCityWaterSpawnPoint(int playerID, vector point);

// Returns the lowest HC Level of the players in the game.
int rmGetLowHomeCityLevel();

// Returns the average (rounded down) HC Level of the players in the game.
int rmGetAverageHomeCityLevel();

// Returns the highest HC Level of the players in the game.
int rmGetHighHomeCityLevel();

// Returns the HC Level of the given player.
int rmGetHomeCityLevel(int playerID);

// Returns the position of the unit.
vector rmGetUnitPosition(int unitID);

// Indicates that this map is of a certain type (it can be multiple types simultaneously.
void rmSetMapType(string type);

// Returns true if the map belongs to the given type.
bool rmIsMapType(string type);

// Adds constraint to closest point finder.
bool rmAddClosestPointConstraint(int constraintID);

// Clears constraints for closest point finder.
void rmClearClosestPointConstraints();

// Finds closest point satisfying the preset constraints.
vector rmFindClosestPoint(float xFraction, float zFraction, float maxDistance);

// Finds closest point satisfying the preset constraints.
vector rmFindClosestPointVector(vector a, float b);

// Returns which area is closer.
int rmFindCloserArea(float xFraction, float zFraction, int area1, int area2);

// Adds the given waypoint to the specified cliff area (for valleys).
bool rmAddAreaCliffWaypoint(int areaID, float xFraction, float zFraction);

// Adds random waypoints to the specified cliff valley area.
bool rmAddAreaCliffRandomWaypoints(int areaID, float endXFraction, float endZFraction, int count, float maxVariation);

// Sets the min/max difficulty levels for placing nuggets.
void rmSetNuggetDifficulty(int minLevel, int maxLevel);

// Sets whether or not to reveal oceans.
void rmSetOceanReveal(bool a);

// Enables or disables local water.
void rmEnableLocalWater(bool enable);

`;
