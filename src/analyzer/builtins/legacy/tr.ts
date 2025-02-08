// Legacy TR script builtins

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
void xsIsRuleGroupEnabled(string ruleGroupName);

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

// KB dump for player2's units from player1's perspective.
void kbDump(int player1, int player2);

// KB dump for player2's units of the given type from player1's perspective.
void kbDumpType(int player1, int player2, string typeName);

// Cheats and looks at all of the units on the map.  This will format your harddrive if you're not authorized to use it.
void kbLookAtAllUnitsOnMap();

// Returns the current population for the player.
int kbGetPop();

// Returns the current population cap for the player.
int kbGetPopCap();

// Returns the current age for the current player.
int kbGetAge();

// Returns the current age for the player specified.
int kbGetAgeForPlayer(int id);

// Returns the culture for the player.
int kbGetCulture();

// Returns the culture for the given player.
int kbGetCultureForPlayer(int a);

// Returns the culture name for the given culture.
string kbGetCultureName(int a);

// Returns the civilization for the player.
int kbGetCiv();

// Returns the civ for the given player.
int kbGetCivForPlayer(int a);

// Returns the civ name for the given civ.
string kbGetCivName(int civID);

// Creates a unit query, returns the query ID.
int kbUnitQueryCreate(string name);

// Resets the given unit query data AND results.
bool kbUnitQueryResetData(int queryID);

// Resets the given unit query results.
bool kbUnitQueryResetResults(int queryID);

// Destroys the given unit query.
bool kbUnitQueryDestroy(int queryID);

// Returns the number of results in the current query.
int kbUnitQueryNumberResults(int queryID);

// Returns the UnitID of the index-th result in the current query.
int kbUnitQueryGetResult(int queryID, int index);

// Sets query data.
bool kbUnitQuerySetPlayerID(int queryID, int playerID, bool resetQueryData);

// Sets query data.
bool kbUnitQuerySetPlayerRelation(int queryID, int playerRelation);

// Sets query data.
bool kbUnitQuerySetUnitType(int queryID, int unitTypeID);

// Sets query data.
bool kbUnitQuerySetActionType(int queryID, int actionTypeID);

// Sets query data.
bool kbUnitQuerySetState(int queryID, int state);

// Sets query data.
bool kbUnitQuerySetPosition(int queryID, vector v);

// Sets query data.
bool kbUnitQuerySetMaximumDistance(int queryID, float distance);

// Sets query data.
bool kbUnitQuerySetIgnoreKnockedOutUnits(int queryID, bool v);

// If parm is true, results are sorted in ascending distance order from the query position.
bool kbUnitQuerySetAscendingSort(int queryID, bool v);

// Sets query data.
bool kbUnitQuerySetBaseID(int queryID, int baseID);

// Sets query data.
bool kbUnitQuerySetAreaID(int queryID, int areaID);

// Sets query data.
bool kbUnitQuerySetAreaGroupID(int queryID, int areaGroupID);

// Sets query data.
bool kbUnitQuerySetArmyID(int queryID, int armyID);

// Sets query data.
bool kbUnitQuerySetSeeableOnly(int queryID, bool seeableOnly);

// Executes the current query; returns number of results.
int kbUnitQueryExecute(int queryID);

// Executes the current query on the previous query's results; returns the new number of results.
int kbUnitQueryExecuteOnQuery(int currentQueryID, int previousQueryID);

// Executes the current query on the previous query's results; returns the new number of results.
int kbUnitQueryExecuteOnQueryByName(int currentQueryID, string previousQueryName);

// gets total aiCost of query's units, weighted for HP if requested.
float kbUnitQueryGetUnitCost(int queryID, bool considerHealth);

// gets HP of query's units, using current HP if requested.
float kbUnitQueryGetUnitHitpoints(int queryID, bool considerHealth);

// Returns the player ID for this unit ID.
int kbUnitGetPlayerID(int unitID);

// Returns the plan ID for this unit ID.
int kbUnitGetPlanID(int unitID);

// Returns the base ID for this unit ID.
int kbUnitGetBaseID(int unitID);

// Returns the area ID for this unit ID.
int kbUnitGetAreaID(int unitID);

// Returns the army ID for this unit ID.
int kbUnitGetArmyID(int unitID);

// Returns the movementType for this unitTypeID.
int kbUnitGetMovementType(int unitTypeID);

// Returns the current hitpoints for this unit ID.
float kbUnitGetCurrentHitpoints(int unitID);

// Returns the maximum hitpoints for this unit ID.
float kbUnitGetMaximumHitpoints(int unitID);

// Returns the health for this unit ID.
float kbUnitGetHealth(int unitID);

// Returns the current AI cost (worth) for this unit ID.
float kbUnitGetCurrentAICost(int unitID);

// Returns the maximum AI cost (worth) for this unit ID.
float kbUnitGetMaximumAICost(int unitID);

// Returns the position for this unit ID.
vector kbUnitGetPosition(int unitID);

// Returns true if the unit is of the unitTypeID.
bool kbUnitIsType(int unitID, int unitTypeID);

// Returns the actionTypeID of the unit.
int kbUnitGetActionType(int unitID);

// Returns the target unit ID of the given unit.
int kbUnitGetTargetUnitID(int unitID);

// Returns the number of units currently working on the given unit.
int kbUnitGetNumberWorkers(int unitID);

// Returns the index-th worker unit ID.
int kbUnitGetWorkerID(int unitID, int index);

// Returns the number of the unit type you are allowed to have (ONLY WORKS ON BASE UNIT TYPES); returns -1 if there is no limit.
int kbGetBuildLimit(int player, int unitTypeID);

// Returns amount of pop cap addition provided by the given unit type (ONLY WORKS ON BASE UNIT TYPES).
int kbGetPopCapAddition(int player, int unitTypeID);

// Returns the number of pop slots this unit takes (ONLY WORKS ON BASE UNIT TYPES).
int kbGetPopSlots(int player, int unitTypeID);

// Returns the number of pop slots currently occupied by this unit type.
int kbGetPopulationSlotsByUnitTypeID(int playerID, int unitTypeID);

// Returns the number of pop slots currently occupied by the results in the given query.
int kbGetPopulationSlotsByQueryID(int queryID);

// Returns a quick unit count of units for a player.
int kbUnitCount(int player, int unitTypeID, int stateID);

// Returns a quick unit count of player2's units from player1's perspective.
void kbUnitCountConsole(int playerID1, int playerID2, string unitType, string state);

// Returns the center vector of the map.
vector kbGetMapCenter();

// Returns the X size of the map.
float kbGetMapXSize();

// Returns the Z size of the map.
float kbGetMapZSize();

// Creates areas and area groups. DO THIS BEFORE ANYTHING ELSE IN YOUR SCRIPT.
void kbAreaCalculate(float a, bool b, vector c, vector d, vector e, vector f);

// Returns the number of areas.
int kbAreaGetNumber();

// Returns the ID of the given area.
int kbAreaGetIDByPosition(vector position);

// Returns the ID of the given area group.
int kbAreaGroupGetIDByPosition(vector position);

// Returns the center of the given areaGroup.
vector kbAreaGroupGetCenter(int groupID);

// Returns the center of the given area.
vector kbAreaGetCenter(int areaID);

// Returns the number of tiles in the given area.
int kbAreaGetNumberTiles(int areaID);

// Returns the number of black tiles in the given area.
int kbAreaGetNumberBlackTiles(int areaID);

// Returns the number of visible tiles in the given area.
int kbAreaGetNumberVisibleTiles(int areaID);

// Returns the number of fog tiles in the given area.
int kbAreaGetNumberFogTiles(int areaID);

// Returns the gametime of the last visibility change for the given area.
int kbAreaGetVisibilityChangeTime(int areaID);

// Returns the number of units in the given area.
int kbAreaGetNumberUnits(int areaID);

// Returns the Unit ID of the index-th unit in the given area.
int kbAreaGetUnitID(int areaID, int index);

// Returns the number of border areas for the given area.
int kbAreaGetNumberBorderAreas(int areaID);

// Returns the Area ID of the index-th border area in the given area.
int kbAreaGetBorderAreaID(int areaID, int index);

// Returns the Type of area.
int kbAreaGetType(int areaID);

// returns an area's VP site ID (-1 if an area doesn't have a VP site).
int kbAreaGetVPSiteID(int areaID);

// returns ID for an array containing VP site IDs that match the specified parameters.
int kbVPSiteQuery(int scoreType, int playerRelationOrID, int siteState);

// blogs out info about all VP sites.
void kbDumpVPSiteInfo();

// returns the specified VP site's type (e.g., native, trade, etc).
int kbVPSiteGetType(int siteID);

// returns the specified VP site's world location.
vector kbVPSiteGetLocation(int siteID);

// returns the specified VP site's owning player.
int kbVPSiteGetOwnerPlayerID(int siteID);

// returns the specified VP site's state.
int kbVPSiteGetState(int siteID);

// returns the protounit ID for the VP generator that corresponds to this type of VP site.
int kbGetVPGeneratorByScoreType(int siteType);

// Returns the Area ID of the closest area, of the given types, to given postion.
int kbAreaGetClosetArea(vector position, int areaType, int areaType1, float minDistance);

// Creates a path with the given name.
int kbPathCreate(string name);

// Destroys the given path.
bool kbPathDestroy(int pathID);

// Returns the number of paths.
int kbPathGetNumber();

// Returns the index-th path ID.
int kbPathGetIDByIndex(int index);

// Returns the name of the given path.
string kbPathGetName(int pathID);

// Returns the length of the given path.
float kbPathGetLength(int pathID);

// Returns the number of waypoints in the given path.
int kbPathGetNumberWaypoints(int pathID);

// Adds the waypoint to the given path.
bool kbPathAddWaypoint(int pathID, vector waypoint);

// Returns the appropriate waypoint from the given path.
vector kbPathGetWaypoint(int pathID, int waypointNumber);

// Returns true if the given unit type can path from pointA to pointB.
bool kbCanSimPath(vector pointA, vector pointB, int protoUnitTypeID, float range);

// Returns true if the given unit type can path from pointA to pointB.
bool kbCanPath2(vector pointA, vector pointB, int protoUnitTypeID, float range);

// Returns the Route ID if successful.
int kbCreateAttackRoute(string name, int startAreaID, int goalAreaID, int numInitialRoutes);

// Returns the Route ID if successful.
int kbCreateAttackRouteWithPath(string name, vector startPt, vector endPt);

// Returns true if the route was deleted.
bool kbDestroyAttackRoute(int routeID);

// add a new sector to path to.
bool kbAddAttackRouteSector(int sector);

// ignore this area when finding the route.
bool kbAddAttackRouteIgnoreID(int ignoreAreaID);

// ignore this areatype when finding the route.
bool kbAddAttackRouteIgnoreType(int ignoreAreaTypeID);

// Rreturns true if path was added to attack route.
bool kbAttackRouteAddPath(int attackRouteID, int pathID);

// find all the paths to the sector specified.
bool kbMakeAttackRoutes();

// Returns num paths from start to goal area.
int kbGetNumAttackRoutes(int startAreaID, int goalAreaID);

// Returns the id of the routes from area1 to area2.
int kbGetAttackRouteID(int startAreaID, int goalAreaID);

// Creates an escrow.
int kbEscrowCreate(string name, int resourceID, float percentage, int parentID);

// Destroys an escrow.
bool kbEscrowDestroy(int escrowID, bool promoteChildren);

// Returns the ID of the named escrow.
int kbEscrowGetID(string name);

// Returns the percentage of the escrow.
float kbEscrowGetPercentage(int escrowID, int resourceID);

// Sets the percentage of the escrow.
bool kbEscrowSetPercentage(int escrowID, int resourceID, float percentage);

// Sets the cap of the escrow.
bool kbEscrowSetCap(int escrowID, int resourceID, float cap);

// Returns the amount of credits in the given escrow for the given resource.
float kbEscrowGetAmount(int escrowID, int resourceID);

// Removes all credits (and puts them into the root escrow) of the given resource type from the given escrow.
bool kbEscrowFlush(int escrowID, int resourceID, bool flushChildren);

// Reallocates the current resource stockpile into the escrows.
bool kbEscrowAllocateCurrentResources();

// Creates a building placement; returns the ID.
int kbBuildingPlacementCreate(string name);

// Destroys the given building placement.
bool kbBuildingPlacementDestroy(int id);

// Resets the current building placement.
bool kbBuildingPlacementResetResults();

// Selects the given building placement.
bool kbBuildingPlacementSelect(int id);

// Sets event handler function for the current BP and event.
bool kbBuildingPlacementSetEventHandler(int eventType, string handlerName);

// Sets the building type for the current building placement.
bool kbBuildingPlacementSetBuildingType(int buildingTypeID);

// Sets the base ID and location preference for the current building placement.
bool kbBuildingPlacementSetBaseID(int baseID, int locationPref);

// Adds the Area ID to the current BP (with the given number of border area layers), addCenterInfluence - adds a positional influence from the area center.
bool kbBuildingPlacementAddAreaID(int areaID, int numberBorderAreaLayers, bool addCenterInfluence);

// Adds the AreaGroup ID to the current BP.
bool kbBuildingPlacementAddAreaGroupID(int areaGroupID);

// Sets up center position-based BP.
bool kbBuildingPlacementSetCenterPosition(vector position, float distance, float obstructionRadius);

// Adds the unit influence for the current building placement.
bool kbBuildingPlacementAddUnitInfluence(int typeID, float value, float distance, int kbResourceID);

// Adds the position influence for the current building placement.
bool kbBuildingPlacementAddPositionInfluence(vector position, float value, float distance);

// Sets the minimum acceptable value for evaluated spots in the BP.
bool kbBuildingPlacementSetMinimumValue(float minimumValue);

// Starts the placement of current building.
bool kbBuildingPlacementStart();

// Returns the  position for given BP ID.
vector kbBuildingPlacementGetResultPosition(int bpID);

// Returns the result value for given BP ID.
float kbBuildingPlacementGetResultValue(int bpID);

// Creates a target selector; returns the ID.
int kbTargetSelectorCreate(string name);

// Destroys the given target selector.
bool kbTargetSelectorDestroy(int id);

// Resets the current target selector.
bool kbTargetSelectorResetResults();

// Selects the given target selector.
bool kbTargetSelectorSelect(int id);

// Add the UAIT for the given BASE unit type as a filter.
bool kbTargetSelectorAddUnitType(int protoUnitTypeID);

// Sets the list of potential targets to the results in the given query.
bool kbTargetSelectorAddQueryResults(int queryID);

// Returns the number of results in the given target selector.
int kbTargetSelectorGetNumberResults();

// Returns the result value for given index of the current target selector.
int kbTargetSelectorGetResultValue(int index);

// Starts the current target selector.
bool kbTargetSelectorStart();

// Returns true if amount of resource is within distance of a dropsite.
bool kbSetupForResource(int baseID, int resourceID, float distance, float amount);

// Returns the current HomeCity Level of the given player.
int kbGetHCLevel(int playerID);

// Returns the current amount XP the given player has.
int kbResourceGetXP(int playerID);

// Returns the current amount of the given resource.
float kbResourceGet(int resourceID);

// Returns the maximum amount of the given resource you can have.
float kbMaximumResourceGet(int resourceID);

// Returns the total amount of the given resource gathered to this point in the game.
float kbTotalResourceGet(int resourceID);

// Returns the number of valid KB resources for the given plan/base.
int kbGetNumberValidResourcesByPlan(int planID, int baseID);

// Returns the number of valid KB resources for the resource types.
int kbGetNumberValidResources(int baseID, int resourceTypeID, int resourceSubTypeID, float distance);

// Returns the resource amount of valid KB resources for the resource types.
float kbGetAmountValidResources(int baseID, int resourceTypeID, int resourceSubTypeID, float distance);

// Returns the resource income over the last X seconds.
float kbGetResourceIncome(int resourceID, float seconds, bool relative);

// Returns true if the protoUnit is currently available.
bool kbProtoUnitAvailable(int protoUnitID);

// Returns the ID of the protounit.
int kbGetProtoUnitID(string name);

// Returns the unit's protounit ID.
int kbUnitGetProtoUnitID(int unitID);

// Returns true if the player can afford the proto unit.
bool kbCanAffordUnit(int protoUnitTypeID, int escrowID);

// returns the cost of the protounit for the given resource.
float kbUnitCostPerResource(int protoUnitID, int resourceID);

// Returns true if the player can afford the tech.
bool kbCanAffordTech(int techID, int escrowID);

// returns the cost of the tech for the given resource.
float kbTechCostPerResource(int techID, int resourceID);

// Returns true if the protounit is of the unitTypeID.
bool kbProtoUnitIsType(int playerID, int protoUnitID, int unitTypeID);

// Returns the current tech status for the current player of the requested tech.
int kbTechGetStatus(int techID);

// Returns the percent complete for the the requested tech of the current player.
float kbGetTechPercentComplete(int techID);

// Returns the combat efficiency of the comparison (in terms of playerID1's units).
float kbGetCombatEfficiency(int playerID1, int unitTypeID1, int playerID2, int unitTypeID2);

// Returns the AI cost weight for the given resource.
float kbGetAICostWeight(int resourceID);

// Sets the weight this resource type is given during AI cost calculuations.
bool kbSetAICostWeight(int resourceID, float weight);

// Returns the AI cost for the given protoUnit type ID.
float kbGetProtoUnitAICost(int protoUnitTypeID);

// Returns the AI cost for the given tech ID.
float kbGetTechAICost(int techID);

// Returns the player's resigned status.
bool kbIsPlayerResigned(int playerID);

// Returns the player's lost status.
bool kbHasPlayerLost(int playerID);

// Returns the player's team number.
int kbGetPlayerTeam(int playerID);

// Returns the player's name.
string kbGetPlayerName(int playerID);

// Returns true if the given player is an enemy.
bool kbIsPlayerEnemy(int playerID);

// Returns true if the given player is a neutral player.
bool kbIsPlayerNeutral(int playerID);

// Returns true if the given player is an ally.
bool kbIsPlayerAlly(int playerID);

// Returns true if the given player is a mutual ally.
bool kbIsPlayerMutualAlly(int playerID);

// Returns the number of mutual allies.
int kbGetNumberMutualAllies();

// Returns true if the given player is a valid player (i.e. it exists in the game).
bool kbIsPlayerValid(int playerID);

// Returns true if the given player is a a human player.
bool kbIsPlayerHuman(int playerID);

// Returns the player's handicap multiplier (ie., 1.0 handicap).
float kbGetPlayerHandicap(int playerID);

// Sets the indicated player's handicap multiplier (ie., 1.0 handicap).
void kbSetPlayerHandicap(int playerID, float handicap);

// Returns whether the game is over or not.
bool kbIsGameOver();

// Returns the location of the main town.
vector kbGetTownLocation();

// Returns the area ID of the main town.
int kbGetTownAreaID();

// Sets the location of the main town.
bool kbSetTownLocation(vector location);

// Returns the auto base creation value.
bool kbGetAutoBaseCreate();

// Sets the auto base creation value.
void kbSetAutoBaseCreate(bool v);

// Returns the auto base creation distance.
float kbGetAutoBaseCreateDistance();

// Sets the auto base creation distance.
void kbSetAutoBaseCreateDistance(float v);

// Returns the auto base detection value.
bool kbGetAutoBaseDetect();

// Sets the auto base detection value.
void kbSetAutoBaseDetect(bool v);

// Returns the auto base creation distance.
float kbGetAutoBaseDetectDistance();

// Sets the auto base creation distance.
void kbSetAutoBaseDetectDistance(float v);

// gets the nearest base of player relation from the location.
int kbFindClosestBase(int playerRelation, vector location);

// Returns the ID of the next base that will be created.
int kbBaseGetNextID();

// Returns the number of bases for the given player.
int kbBaseGetNumber(int playerID);

// Returns the BaseID for the given base.
int kbBaseGetIDByIndex(int playerID, int index);

// Creates a base.
int kbBaseCreate(int playerID, string name, vector position, float distance);

// Finds/Creates a resource base.
int kbBaseFindCreateResourceBase(int resourceType, int resourceSubType, int parentBaseID);

// Finds/Creates a 'forward' military base against the given enemy base.
int kbBaseFindForwardMilitaryBase(int a, int b, int c);

// Destroys the given base.
bool kbBaseDestroy(int playerID, int baseID);

// Destroys all of the bases for the given player.
void kbBaseDestroyAll(int playerID);

// Gets the location of the base.
vector kbBaseGetLocation(int playerID, int baseID);

// Gets the last known damage location of the base.
vector kbBaseGetLastKnownDamageLocation(int a, int b);

// Returns the player ID of the specified base's owner.
int kbBaseGetOwner(int baseID);

// Sets the front (and back) of the base.
bool kbBaseSetFrontVector(int playerID, int baseID, vector frontVector);

// Gets the front vector of the base.
vector kbBaseGetFrontVector(int playerID, int baseID);

// Gets the back vector of the base.
vector kbBaseGetBackVector(int playerID, int baseID);

// Returns the number of continuous seconds the base has been under attack.
int kbBaseGetTimeUnderAttack(int playerID, int baseID);

// Gets the under attack flag of the base.
bool kbBaseGetUnderAttack(int playerID, int baseID);

// Sets the active flag of the base.
bool kbBaseSetActive(int playerID, int baseID, bool active);

// Gets the active flag of the base.
bool kbBaseGetActive(int playerID, int baseID);

// Gets the main base ID for the player.
int kbBaseGetMainID(int playerID);

// Sets the main flag of the base.
bool kbBaseSetMain(int playerID, int baseID, bool main);

// Gets the main flag of the base.
bool kbBaseGetMain(int playerID, int baseID);

// Sets the forward flag of the base.
bool kbBaseSetForward(int playerID, int baseID, bool forward);

// Gets the forward flag of the base.
bool kbBaseGetForward(int playerID, int baseID);

// Sets the settlement flag of the base.
bool kbBaseSetSettlement(int playerID, int baseID, bool settlement);

// Gets the settlement flag of the base.
bool kbBaseGetSettlement(int playerID, int baseID);

// Sets the military flag of the base.
bool kbBaseSetMilitary(int playerID, int baseID, bool military);

// Gets the military flag of the base.
bool kbBaseGetMilitary(int playerID, int baseID);

// Gets the military gather point of the base.
vector kbBaseGetMilitaryGatherPoint(int playerID, int baseID);

// Sets the military gather point of the base.
bool kbBaseSetMilitaryGatherPoint(int playerID, int baseID, vector gatherPoint);

// Sets the economy flag of the base.
bool kbBaseSetEconomy(int playerID, int baseID, bool Economy);

// Gets the economy flag of the base.
bool kbBaseGetEconomy(int playerID, int baseID);

// Gets the maximum resource distance of the base.
float kbBaseGetMaximumResourceDistance(int playerID, int baseID);

// Sets the maximum resource distance of the base.
void kbBaseSetMaximumResourceDistance(int playerID, int baseID, float distance);

// Adds the given unit to the base.
bool kbBaseAddUnit(int playerID, int baseID, int unitID);

// Removes the given unit to the base.
bool kbBaseRemoveUnit(int playerID, int baseID, int unitID);

// Returns the number of units that match the criteria.
int kbBaseGetNumberUnits(int playerID, int baseID, int relation, int unitTypeID);

// Returns true if the unit is currently visible to the player.
bool kbUnitVisible(int unitID);

// Returns true if the location is currently visible to the player.
bool kbLocationVisible(vector location);

// Returns the position of the cinematic block.
vector kbGetBlockPosition(string blockName);

// Returns the UnitID of the cinematic block.
int kbGetBlockID(string blockName);

// Returns a random, valid PUID that's of the given type.
int kbGetRandomEnabledPUID(int unitTypeID, int escrowID);

// Creates a unit pick.
int kbUnitPickCreate(string name);

// Destroys the given unit pick.
bool kbUnitPickDestroy(int upID);

// Resets all of the unit pick data.
bool kbUnitPickResetAll(int upID);

// Resets the unit pick results.
bool kbUnitPickResetResults(int upID);

// Gets the unit pick preference weight.
float kbUnitPickGetPreferenceWeight(int upID);

// Sets the unit pick preference weight.
bool kbUnitPickSetPreferenceWeight(int upID, float v);

// Sets the unit pick enemy player ID.
bool kbUnitPickSetEnemyPlayerID(int upID, int playerID);

// Sets the unit pick combat efficiency weight.
bool kbUnitPickSetCombatEfficiencyWeight(int upID, float a);

// Resets the enemy unit typeIDs for the unit pick combat efficiency calculation.
bool kbUnitPickResetCombatEfficiencyTypes(int upID);

// Adds an enemy unit typeID to the unit pick combat efficiency calculation.
bool kbUnitPickAddCombatEfficiencyType(int upID, int typeID, float weight);

// Sets the unit pick cost weight.
bool kbUnitPickSetCostWeight(int upID, float a);

// Sets the unit pick movement type.
bool kbUnitPickSetMovementType(int upID, int movementType);

// Sets the unit pick desired number unit types.
bool kbUnitPickSetDesiredNumberUnitTypes(int upID, int number, int numberBuildings, bool degradeNumberBuildings);

// Gets the unit pick desired number unit types.
int kbUnitPickGetDesiredNumberUnitTypes(int upID);

// Sets the unit pick desired number buildings for the index-th unit type.
bool kbUnitPickSetDesiredNumberBuildings(int upID, int index, int numberBuildings);

// gets the unit pick desired number buildings for the index-th unit type.
int kbUnitPickGetDesiredNumberBuildings(int upID, int index);

// Sets the unit pick desired number unit types.
bool kbUnitPickSetMinimumNumberUnits(int upID, int number);

// Gets the unit pick minimum number units.
int kbUnitPickGetMinimumNumberUnits(int upID);

// Sets the unit pick desired number unit types.
bool kbUnitPickSetMaximumNumberUnits(int upID, int number);

// Gets the unit pick maximum number units.
int kbUnitPickGetMaximumNumberUnits(int upID);

// Sets the unit pick desired min pop.
bool kbUnitPickSetMinimumPop(int upID, int number);

// Gets the unit pick minimum pop.
int kbUnitPickGetMinimumPop(int upID);

// Sets the unit pick desired max pop.
bool kbUnitPickSetMaximumPop(int upID, int number);

// Gets the unit pick maximum pop.
int kbUnitPickGetMaximumPop(int upID);

// Sets the unit pick attack unit type.
bool kbUnitPickSetAttackUnitType(int upID, int type);

// Gets the unit pick attack unit type.
int kbUnitPickGetAttackUnitType(int upID);

// Sets the unit pick attack unit type.
bool kbUnitPickSetGoalCombatEfficiencyType(int upID, int type);

// Gets the unit pick attack unit type.
int kbUnitPickGetGoalCombatEfficiencyType(int upID);

// Sets the preferenceFactor for that unit type.
bool kbUnitPickSetPreferenceFactor(int upID, int unitTypeID, float preferenceFactor);

// Adjusts the preferenceFactor for that unit type (uses 50.0 as the base if the UP doesn't exist yet).
bool kbUnitPickAdjustPreferenceFactor(int upID, int unitTypeID, float baseFactorAdjustment);

// Runs the unit pick.
int kbUnitPickRun(int upID);

// Returns the number of unit pick results.
int kbUnitPickGetNumberResults(int upID);

// Returns the index-th ProtoUnitID.
int kbUnitPickGetResult(int upID, int index);

// returns the visible area group that matches the given criteria.
int kbFindAreaGroup(int groupType, float surfaceAreaRatio, int compareAreaID);

// returns the visible area group that matches the given criteria.
int kbFindAreaGroupByLocation(int groupType, float relativeX, float relativeZ);

// returns the id of the best building to repair.
int kbFindBestBuildingToRepair(vector position, float distance, float healthRatio, int repairUnderAttackUnitTypeID);

// set the explicit position that every forward base will use.
void kbSetForwardBasePosition(vector position);

// sets the TargetSelector Factor value.
void kbSetTargetSelectorFactor(int type, float val);

// gets the TargetSelector Factor value.
float kbGetTargetSelectorFactor(int type);

// Returns the name of the tech ID.
string kbGetTechName(int techID);

// Returns the name of the protounit ID.
string kbGetProtoUnitName(int protoUnitTypeID);

// Returns the base type ID of the unit.
int kbGetUnitBaseTypeID(int unitID);

// Returns the name of the unit type.
string kbGetUnitTypeName(int unitTypeID);

// Creates a unit progression of the given name.
int kbCreateUnitProgression(string unitName, string name);

// Creates a tech progression of the given name.
int kbCreateTechProgression(string techName, string name);

// gets cheapest researchable unit upgrade, optionally for specified unit/unit line.
int kbTechTreeGetCheapestUnitUpgrade(int unitTypeID);

// gets cheapest researchable econ upgrade, optionally for specified resource unit type.
int kbTechTreeGetCheapestEconUpgrade(int resourceUnitTypeID);

// Dumps the current state of the KBTT.
void kbTechTreeDump();

// Returns the total number of steps to complete the progression.
int kbProgressionGetTotalNodes(int progressionID);

// Returns the total cost of the given resource for this progressionID. A resourceID of -1 will return the total Cost.
float kbProgessionGetTotalResourceCost(int progressionID, int resourceID);

// Returns the type of node at the given index, either Unit type or Tech type.
int kbProgressionGetNodeType(int progressionID, int nodeIndex);

// Returns the data at nodeIndex, either UnitID or TechID, depending on the type.
int kbProgressionGetNodeData(int progressionID, int nodeIndex);

// adds a rule to the runtime to be activated on the next update.
void trDelayedRuleActivation(string rulename);

// Returns the current gametime in Seconds.
int trTime();

// Returns the current gametime in Milliseconds.
int trTimeMS();

// Clears the units in the trigger selection system.
void trUnitSelectClear();

// 'Selects' the unit in the trigger selection system.
void trUnitSelect(string unitScenarioName);

// 'Selects' the unit in the trigger selection system.
void trUnitSelectByID(int unitID);

// Returns true if the specified player is built on the specified socket.
bool trPlayerControlsSocket(int playerID, string objectScenarioName);

// Returns true if the current player is looking at (visiting) the home city of the player specified by the player ID passed in.
bool trIsPlayerVisitingHC(int targetHCPlayerID);

// Returns true if the current player is selecting the building in their HC which has the specified name.
bool trIsPlayerSelectingHCBuilding(string hcBuildingName);

// Returns true when the player has sent a shipment from the home city.
bool trHasPlayerSentHCShipment(int targetHCPlayerID);

// Returns true when the player sends a shipment from home city.
bool trIsPlayerSendingHCShipment(int targetHCPlayerID);

// Returns true if the object is currently being worked.
bool trObjectGettingWorked(string objectScenarioName);

// Moves the selected unit(s) to the given position.
bool trUnitMoveToPoint(float x, float y, float z, int eventID, bool bAttackMove, bool bUnitRun, float runSpeedMultiplier);

// Moves the selected unit(s) to the spot occupied by the given unit.
bool trUnitMoveToUnit(string unitScenarioName, int eventID, bool bAttackMove, bool bUnitRun, float runSpeedMultiplier);

// Finds the specified revealer and sets it to active or inactive.
void trSetRevealerActiveState(string revealerName, bool active);

// Creates a revealer with the given attributes.
void trCreateRevealer(int playerID, string revealerName, vector position, float revealerLOS, bool blackmapOnly);

// Moves all matching units near the selected unit(s) to the given position.
bool trUnitMoveFromArea(float x, float y, float z, int eventID, bool bAttackMove, int player, string unitType, float radius);

// Selects units and makes the build a unit at specified location
bool trUnitBuildUnit(string protoUnitName, vector BVector);

// Tasks the selected unit(s) to perform work on the given unit.
bool trUnitDoWorkOnUnit(string unitScenarioName, int eventID);

void trShowDamage(string a, string b, string c, string d);

// Tasks the selected unit(s) to garrision into another unit.
bool trUnitGarrison(string unitScenarioName, int eventID);

// Sets the age of the specified player.
void trPlayerSetAge(int playerID, int age, bool displayEffect);

// Sets whether the player has access to the HC.
void trPlayerSetHCAccess(int playerID, bool hcAccess);

// Sets the view to the HC if the player specified is the current player.
void trShowHCView(int playerID);

// Sets the view to the world if the player specified is the current player.
void trShowWorldView(int playerID);

// Instantly garrisons units inside another unit without considering distance.
bool trImmediateUnitGarrison(string unitScenarioName);

// Returns the shortest distance between the trRT units and the point.
float trUnitDistanceToPoint(float x, float y, float z);

// Returns the shortest distance between the trRT units and the given unit.
float trUnitDistanceToUnit(string unitScenarioName);

// Returns the shortest distance between the trRT units and the given unit.
float trUnitDistanceToUnitID(int unitID);

float trCountUnitsInArea(string centerUnit, int matchPlayer, string matchType, float range);

// Removes the current control action so the next thing can take effect immediately.  (For IGC)
void trUnitCinematicRemoveControlAction();

// Sets the cinematic animation version for the selected unit(s).
bool trUnitSetAnimation(string AnimName, int versionIndex, bool loop, int eventID, bool destroyOnNextControlAction);

// Returns true if all selected units are alive.
bool trUnitAlive();

// Returns true if all selected units are dead.
bool trUnitDead();

// removes or kills the selected unit(s).
bool trUnitDelete(bool remove);

// destroys the selected unit(s).
void trUnitDestroy();

// creates a new unit.
bool trUnitCreate(string protoName, string scenarioName, float x, float y, float z, int heading, int playerID);

// returns the units heading.
int trUnitGetHeading(string scenarioName);

// sets the units heading.
bool trUnitSetHeading(int degrees);

// set the hitpoints for all selected units.
int trUnitSetHP(float hitpoints);

// returns true if the player can see the selected unit, and it is on screen.
bool trUnitVisToPlayer();

// returns true if the player can see the selected unit, otherwise returns false.
bool trUnitHasLOS(int playerID);

// converts the selected units to player.
void trUnitConvert(int playerID);

// returns the percent complete as 0 to 100
int trUnitPercentComplete();

// returns the percent damaged as 0 to 100
int trUnitPercentDamaged();

// moves units from current position to position specified
void trUnitTeleport(float a, float b, float c);

// does something to highlight the units selected.
void trUnitHighlight(float seconds, bool a);

// changes the proto unit for a given set of units.
void trUnitChangeProtoUnit(string a);

// returns the number of units contained.
int trUnitGetContained();

// returns true if this unit is contained by the specified protounit.
bool trUnitGetIsContained(string protounit);

// ejects all contained units.
int trUnitEjectContained();

// returns if the specified unit is selected.
bool trUnitIsSelected();

// returns if the specified unit is selected.
bool trUnitTypeIsSelected(string a);

// determines if the selected units are owned by the player specified.
bool trUnitIsOwnedBy(int playerID);

// set the stance for the given set of units.
void trUnitSetStance(string a);

// puts the camera in the specified location.
void trCameraCut(vector pos, vector dir, vector up, vector right);

// Clears the waypoints in the trigger selection system.
void trWaypointClear();

// Adds the waypoint into the trigger selection system.
void trWaypointAddPoint(vector a);

// Adds the unit's position as a waypoint in the trigger selection system.
void trWaypointAddUnit(string unitScenarioName);

// returns the current player.
int trCurrentPlayer();

// sets the current player as active or inactive.
void trSetCurrentPlayerStatus(bool active);

// sets the player controls on or off.
void trSetUserControls(bool active);

// returns the number of units for the player.
int trPlayerUnitCount(int playerID);

// returns the number of buildings for the player.
int trPlayerBuildingCount(int playerID);

// returns the number of units and buildings for the player.
int trPlayerUnitAndBuildingCount(int playerID);

// returns the number of units for the player.
int trPlayerUnitCountSpecific(int playerID, string protoName);

// tributes resources to a player.
int trPlayerTribute(int from, string resource, int amount, int to);

// Toggles whether the player's TC can spawn units.
void trPlayerToggleAllowTCSpawning(int playerID, bool allowSpawning);

// Toggles whether the player can spawn new covered wagons.
void trPlayerToggleAllowNewCWSpawning(int playerID, bool allowSpawning);

// returns the number of resources for the player.
int trPlayerResourceCount(int playerID, string resource);

// Returns the current (not total) XP for the player.
int trPlayerCurrentXPCount(int playerID);

// returns true/false if the player has been defeated.
bool trPlayerDefeated(int playerID);

// returns true/false if the player is active.
bool trPlayerActive(int playerID);

// call this when a player is defeated on the local machine (meaning that this func must be called synchronously on all machines, it will not pass around a command.)
void trSetPlayerDefeated(int a);

// call this when a player has won on the local machine (meaning that this func must be called synchronously on all machines, it will not pass around a command.)
void trSetPlayerWon(int a);

// Signal that the game has ended.
void trEndGame();

// sets the diplomacy status between players.
void trPlayerSetDiplomacy(int playerID, int player2ID, string status);

// gets the diplomacy status between players.
string trPlayerGetDiplomacy(int playerID, int player2ID);

// Adds/removes LOS between players.
void trPlayerModifyLOS(int a, bool b, int c);

// returns true if building is being built.
int trPlayerCountBuildingInProgress(int playerID, string protoname);

// Returns true if the proto unit specified is on the cursor and is a building.
bool trBuildingIsOnCursor(string protoname);

// sets the active player.
int trPlayerSetActive(int playerID);

// Completes the specified objective.  Forces a reoccurring objective complete if forceComplete is true.
void trObjectiveComplete(int objectiveID, bool forceComplete, bool playSound);

// Hides the specified objective on the UI.
void trObjectiveHide(int objectiveID);

// Shows the specified objective on the UI.
void trObjectiveShow(int objectiveID);

// 'Discovers' a previously unknown (to the player) objective.
void trObjectiveDiscover(int objectiveID, bool playSound);

// returns true if player is at pop cap.
bool trPlayerAtPopCap(int playerID);

// returns the player population.
int trPlayerGetPopulation(int playerID);

// Sets the unit as speaking or not.
void trSetCinematicUnitSpeaking(string objectScenarioName, bool speaking, int duration);

// sets a handler function for an event id.
bool trEventSetHandler(int eventID, string handler);

// cause an event to occur.
void trEventFire(int eventID);

// Sets whether or not units can do their idle processing.
void trSetUnitIdleProcessing(bool a);

// Sets whether or not units can be drawn obscured or not.
void trSetObscuredUnits(bool a);

// Turns letter box mode on or off.
void trLetterBox(bool onOff);

// Plays the sound associated with the filename.
void trSoundPlayFN(string filename, string a, int b, string c, string d);

// Plays the sound associated with the filename.
void trSoundPlayPaused(string filename, string a, int b, string c, string d);

// creates a high performance sound timer and passes the eventID as data.
void trSoundTimer(int milliseconds, int eventID);

// Fades out current music over a given duration.
void trFadeOutMusic(float duration);

// Plays the next song in the music play list.
void trPlayNextMusicTrack();

// Fades out all sounds over a given duration
void trFadeOutAllSounds(float duration);

// Blocks all sounds from playing from this point forward
void trBlockAllSounds(bool excludeDialog);

// Unblocks all sounds that were previously blocked from playing
void trUnblockAllSounds();

// blocks all ambient sounds from this point forward
void trBlockAllAmbientSounds();

// Unblocks all ambient sounds that were previously blocked from playing
void trUnBlockAllAmbientSounds();

// Plays the sound associated with the filename.
void trSoundPlayDialog(string filename, string event, int ignoreOnAbort, bool subtitle, string portrait, string a);

// Plays the sound associated with the dialogue.
void trSoundPlayDialogue(string stringID, int eventID, bool ignoreOnAbort, int seconds);

// Plays the music file.
void trMusicPlay(string filename, string duration, float a);

// Plays the current music.
void trMusicPlayCurrent();

// Stops the current music.
void trMusicStop();

// sets the current music set.
void trMusicSetCurrentMusicSet(int a);

// Changes the music to mood associated with mood id.
void trMusicSetMood(int moodID);

// Loads a camera track.
void trCamTrackLoad(string filename);

// plays the current camera track.
void trCamTrackPlay(float duration, int eventID);

// displays the message text.
void trMessageSetText(string text, int timeout);

// Changes the chat status.
void trChatSetStatus(bool onOff);

// Changes the chat status.
void trChatSend(int fromID, string message);

// Changes the chat status for one specific player.
void trChatSendToPlayer(int fromID, int toID, string message);

// Changes the chat status, but does not append player.
void trChatSendSpoofed(int fromID, string message);

// Changes the chat status, but does not append player.  Goes to specific player.
void trChatSendSpoofedToPlayer(int fromID, int toID, string message);

// Writes text to the Age3Log
void trWriteToLog(string message);

// pause or unpause the game.
void trGamePause(bool pause);

// start a game using scenario.
void trGameLoadScenario(string scenario);

// pop up a dialog allowing choice to load a scenario.
void trBranchScenario(string a);

// returns true if tech is active for player.
bool trTechStatusActive(int playerID, int techID);

// returns true if tech is being researched for player.
bool trTechStatusResearching(int playerID, int techID);

// returns true if tech's status is techStatus.
bool trTechStatusCheck(int playerID, int techID, int techStatus);

// sets the tech status for the player.
void trTechSetStatus(int playerID, int techID, int status);

// player wins.  If you set directToMenu to true, you go directly to Campaign Menu.
void trYouWin(bool directToMenu);

// player loses, specifies message.
void trYouLose(string text);

// message and sound.
void trShowWinLose(string text, string soundfile, string a, bool b);

// turn sky rendering on/off and set which sky to use.
void trRenderSky(bool render, string skyName);

// controls snow rendering.
void trRenderSnow(float percent);

// controls rain rendering.
void trRenderRain(float percent);

// turn fog and black map on/off.
void trSetFogAndBlackmap(bool fog, bool blackMap);

// add help string.
void trStartGameRecord(string a);

// add help string.
void trStopGameRecord();

// selects the units in the army specified.
void trArmySelect(string army);

// selects the units in the army specified.
void trArmySelectInt(int playerID, int armyID);

// creates the units in the army specified.
bool trArmyDispatch(string parameters, string a, int b, float c, float d, float e, int f, bool g);

// fades to the specified lighting set over fadetime.
void trSetLighting(string setname, float fadetime);

// start a counter that may or may not fire an event.
void trCounterAddTime(string name, int start, int stop, string message, int event);

// start a counter that may or may not fire an event.
void trCounterAddTimeMs(string name, int start, int stop, string message, int event);

// start a counter that may or may not fire an event.
void trCounterAddUnit(string name, int playerid, int count, string protounit, string message, int event);

// start a counter that may or may not fire an event.
void trCounterAddXP(string a, int b, int c, string d, int e);

// abort a counter.
void trCounterAbort(string name);

// returns the abort cinematic status.
bool trCinematicAbort();

// aborts the cinematic.
void trCinematicDoAbort();

// forces models to be in non cinematic mode
void trForceNonCinematicModels(bool a);

// scales the formation size of formations in the game.
void trFormationScale(float scale);

// Returns the number of nuggets gathered by the specified player.
int trGetNumberNuggetsGathered(int a);

// Returns true if the nugget has been collected, the playerID is an optional parameter for querying if the specific player has collected it.
bool trHasNuggetBeenCollected(string a, int b);

// flashes a UI element.
void trUIFlash(string gadget, int name, float flashLimit, float colorR, float colorG);

// stops the flashing of a UI element.
void trUIStopFlash(string gadget);

// flashes a UI element (maybe).
void trUIFlashTech(int a, bool b);

// flashes a UI element (maybe).
void trUIFlashTrain(string a, bool b);

// fade in/out using color specified.
void trUIFadeToColor(int r, int g, int b, int duration, int delay, bool inout, int a);

// modify construction rate.
void trRateConstruction(float rate);

// modify training rate.
void trRateTrain(float rate);

// modify research rate.
void trRateResearch(float rate);

// restore all rates to normal.
void trRatesNormal();

// Sends a Minimap flare to a certain player.
void trMinimapFlare(int playerID, float duration, vector position, bool flash);

// Makes the camera shake.
void trCameraShake(float duration, float strength);

// Resets the black map for a given HUMAN player.
void trPlayerResetBlackMap(int playerID);

// Resets the black map for all HUMAN players.
void trPlayerResetBlackMapForAllPlayers();

// Kills all of the units of a given player.
void trPlayerKillAllUnits(int playerID);

// Kills all of the buildings of a given player.
void trPlayerKillAllBuildings(int playerID);

// returns true if gadget is real.
bool trIsGadgetVisible(string name);

// enters the mode specified.
void trModeEnter(string name);

// advances the campaign.
void trPlayerGrantResources(int player, string resource, int amount);

// Sets the selected unit as having the fake player with the specified index (0-7)
void trUnitPlayerFakify(int fakePlayerIndex);

// Fakifies the army to the specified fake player index.
void trArmyPlayerFakify(string armyname, int fakeplayerindex);

// Sets the selected unit as not having a fake player
void trUnitPlayerDefakify();

// Defakifies the army.
void trArmyPlayerDefakify(string armyname);

// Makes the camera shake.
void trAIFunc(int playerID, string functionName, int param);

int trGetNumberSelectedUnitIDs();

int trGetSelectedUnitID(int index );

// removes protounit from the forbidden list
bool trUnforbidProtounit(int player, string protoname);

// adds protounit to the forbidden list
bool trForbidProtounit(int player, string protoname);

void trSetPauseOnAgeUpgrade(bool a);

void trSetPauseInObjectiveWindow(bool a);

void trSetCounterDisplay(string text);

void trClearCounterDisplay();

// plays movies from the AVI directory
void trPlayMovie(string fileName);

// returns false if a movie is currently playing
bool trIsMovieNotPlaying();

// shows whole map, similar to how revealed mode works
void trRevealEntireMap();

// set an override name for a specific unit
void trUnitChangeName(string name);

// returns whether or not the current chat history has any instance (substring) of this text
bool trChatHistoryContains(string text, int a);

// forces the chat history to reset
void trChatHistoryClear();

// fetch a stat value from the KB
int trGetStatValue(int player, int stat);

// fetch a stat value from the KB and echo to chat
void trEchoStatValue(int player, int stat);

// displays a custom image in a dialog, with a subtitle
void trShowImageDialog(string texture, string subtitle);

// displays dialog with 2 choices, and activates a trigger in response
void trShowChoiceDialog(string maintext, string choice1, int event1, string choice2, int event2);

// modifies proto unit data for this scenario only.
void trModifyProtounit(string unit, int player, int field, float delta);

// does % percent of a unit's total HP in instant typeless damage.
void trDamageUnitPercent(float percent);

// does a specific amount of damage to HP in instant typeless damage.
void trDamageUnit(float amt);

// All units within dist of the selected ref object that match type take dmg
void trDamageUnitsInArea(int player, string unitType, float dist, float damage);

// puts up a big movie-credits style text overlay, optionally in a strange location, and now with a background
void trOverlayText(string message, float time, int x, int y, int width, string background);

// sets one of the trigger scratch variables
void trQuestVarSet(string varname, float value);

// copies value of one of the trigger scratch variables
void trQuestVarCopy(string var1, string var2);

// sets one of the trigger scratch variables within a random range
void trQuestVarSetFromRand(string varname, float minval, float maxval, bool round);

// retrieve value of a trigger scratch variable, returns zero if unset
float trQuestVarGet(string varname);

// chats out the value of one of the trigger scratch variables
void trQuestVarEcho(string varname);

// Grants a number of Scenario VP to a player
void trGrantVP(int player, int number);

// returns the number of victory points for the player.
int trPlayerVPCount(int playerID);

// enables/disables the award of VP's each year.
void trVPAnnualAwards(bool enable);

void trCreateTreaty(int a, int b, int c, bool d, bool e, float f, float g, float h);

// returns the current gameplay mode index
int vcGetGameplayMode();

// checks for victory by being the last allied-unit alive
bool vcCheckConquestVictory();

// Moves the selected unit(s) to face the given unit.
bool trUnitFaceUnit(string unitScenarioName, int eventID);

// Orients the camera to the selected unit, and keeps it locked on that unit. ): puts the camera in the specified location.
void trCameraLockOnUnit(bool enable, int time, int to);

// Moves the camera in the same direction that a particular unit moves.
void trCameraPanWithUnit(bool enable, int trigger);

// Disables (sets active) the trigger specified by the given eventID.
void trDisableTrigger(int eventID);

// Makes a unit invulnerable to damage.  Turn it off to return the unit to normal.
void trUnitMakeInvulnerable(bool enable);

// Makes an action on a unit suspened or not.
void trUnitSuspendAction(string actionName, bool suspend);

// No help 
void trCreateDefendPlan(string armyName, string defendPlanName, float defendX, float defendY, float defendZ, float engageRange, int evaluationFrequency, float gatherdistance);

// No help 
void trCreateAttackPlan(string armyName, string PlanName, int attackPlayerID, float attackX, float attackY, float attackZ, float engageRange, int evaluationFrequency);

// No help 
void trKillAIPlan(int playerID, string planName);

// Adds the units in the specified army to the specified plan.
void trAddArmyToPlan(string armyname, string planname);

// srcArmy units will defend defendedArmyUnits in the given planname.
void trDefendUnits(string srcArmyname, string defendedArmyname, string planname, int evaluationFrequency, float gatherdistance);

// srcArmy units will attack armyToAttack in the given planname.
void trAttackUnits(string srcArmyname, string armyToAttack, string planname);

// playerID will attack armyToAttack, sent via player Comms.
void trAICommsAttackUnits(int playerID, string armyToAttack);

// playerID will defend point(defendX, defendY, defendZ), sent via player Comms.
void trAICommsDefendPoint(int playerID, float defendX, float defendY, float defendZ);

// fromPlayerID will send resource of x amount, sent via player Comms.
void trAICommsRequestTribute(int fromPlayerID, string resource, float amount);

// tell player sendToPlayerID to cancel order, sent via player Comms.
void trAICommsCancelOrder(int sendToPlayerID);

// tell player sendToPlayerID to claim TradePost at (locX, locY, locZ), sent via player Comms.
void trAICommsClaim(int sendToPlayerID, float a, float b, float c);

// tell player sendToPlayerID to train Units of type unitTypeName, sent via player Comms.
void trAICommsTrain(int sendToPlayerID, string unitTypeName);

// Places train on a specified position on the route.
void trTradeRouteSetPosition(int position, float a);

// Enable or disables the unit from showing.
void trTradeRouteToggleState(int position, bool a);

// Sets the specified trade route to the specified level from a trigger.
void trTradeRouteSetLevel(int traderouteindex, int level);

// Enable or disables the shadow far clippping plane.
void trSetShadowFarClip(bool enable, float distance);

// Displays the SPC Note Dlg with the specified title and text.
void trShowSPCNote(string Title, string Text);

// Overrides the culture used for choosing the player's art.
void trPlayerOverrideArtCulture(int playerID, string culture);

// Overrides the civilization used for choosing the player's vocal sound effects.
void trPlayerOverrideSoundCiv(int playerID, string civilization);

`;
