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

// Sets an AI handler for events.
void aiSetHandler(ref<function(int) -> void> handler, int handlerType);

// Returns the current context player ID.
int xsGetContextPlayer();

// Sets the current context player ID (DO NOT DO THIS IF YOU DO NOT KNOW WHAT YOU ARE DOING).
void xsSetContextPlayer(int playerID);

// Returns the current gametime (in milliseconds).
int xsGetTime();

// Setups a runtime event.  Don't use this.
bool xsAddRuntimeEvent(string foo, string bar, int something);

// Runs the secret XSFID for the function. USE WITH CAUTION.
int xsGetFunctionID(string a);

// CP AI echo.
void aiEcho(string echoString);

// CP AI error.
void aiErrorMessage(string errorString);

// Sets the seed of the random number generator.
void aiRandSetSeed(int seed);

// Returns a random number (mod'ed by max if provided).
int aiRandInt(int max);

// Returns a random location guaranteed to be on the map.
vector aiRandLocation();

// Sets playerID's AI to the given filename.
void aiSet(string filename, int playerID);

// Sets a breakpoint.
void aiBreakpointSet(int a, string b, int c, bool d);

// Restart XS execution after the current breakpoint.
void aiBreakpointGo(int a);

// Gets the player's personality.
string aiGetPersonality();

// Returns the rush boom scale for this ai.
float aiPersonalityGetRushBoom();

// Returns the number of player's in the Personality's history.
int aiPersonalityGetNumberPlayerHistories();

// Creates are player history for the given playername.
int aiPersonalityCreatePlayerHistory(string a);

// Resets the given player history.
bool aiPersonalityResetPlayerHistory(int playerHistoryIndex);

// Returns the name of the index'th player in the Personality's history.
string aiPersonalityGetPlayerHistoryName(int index);

// Returns a playerHistoryIndex if this personality has played searchPlayerName before.
int aiPersonalityGetPlayerHistoryIndex(string searchPlayerName);

// Returns the user value, given the playerHistoryIndex and the userVarName.
float aiPersonalityGetPlayerUserVar(int playerHistoryIndex, string userVarName);

// sets the value, given the playerHistoryIndex, userVarName (max 255 chars), and value.
bool aiPersonalitySetPlayerUserVar(int playerHistoryIndex, string userVarName, float val);

// Returns the number of games played against/with the given the playerHistoryIndex.
int aiPersonalityGetPlayerGamesPlayed(int playerHistoryIndex, int playerRelation);

// Returns the given resource from the gameIndex game. If gameIndex is -1, this will return the avg of all games played.
float aiPersonalityGetGameResource(int playerHistoryIndex, int gameIndex, int resourceID);

bool aiPersonalityGetDidIWinLastGameVS(int playerHistoryIndex);

// Returns the unit count from the gameIndex game. If gameIndex is -1, this will return the avg of all games played.
int aiPersonalityGetGameUnitCount(int playerHistoryIndex, int gameIndex, int unitType);

// Returns the 1st attacktime from the gameIndex game.
int aiPersonalityGetGameFirstAttackTime(int playerHistoryIndex, int gameIndex);

// Returns the total games the given player has won against this AI
int aiPersonalityGetTotalGameWins(int playerHistoryIndex, int playerRelation);

// Returns the script-defined most hated player ID for this player.
int aiGetMostHatedPlayerID();

// Returns the playerID for the player the AI thinks it should be attacking.
int aiCalculateMostHatedPlayerID(int comparePlayerID);

// Sets the script-defined most hated player ID for this player.
void aiSetMostHatedPlayerID(int v);

// Returns the available economy pop for this player.
int aiGetAvailableEconomyPop();

// Returns the current economy pop for this player.
int aiGetCurrentEconomyPop();

// Returns the script-defined economy pop for this player.
int aiGetEconomyPop();

// Set the script-defined economy pop for this player.
void aiSetEconomyPop(int v);

// Returns the script-defined military pop for this player.
int aiGetAvailableMilitaryPop();

// Returns the script-defined military pop for this player.
int aiGetMilitaryPop();

// Set the script-defined military pop for this player.
void aiSetMilitaryPop(int v);

// Returns the economy priority percentage.
float aiGetEconomyPercentage();

// Set the economy priority percentage.
void aiSetEconomyPercentage(float v);

// Returns the militarypriority percentage.
float aiGetMilitaryPercentage();

// Set the military priority percentage.
void aiSetMilitaryPercentage(float v);

// Returns the attack response distance.
float aiGetAttackResponseDistance();

// Set the attack response distance.
void aiSetAttackResponseDistance(float v);

// Returns the number of matching goals.
int aiGoalGetNumber(int goalType, int goalState, bool active);

// Returns the ID of matching goal.
int aiGoalGetIDByIndex(int goalType, int goalState, bool active, int index);

// Returns the number of matching plans.
int aiPlanGetNumber(int planType, int planState, bool active);

// Returns the ID of matching plan.
int aiPlanGetIDByIndex(int planType, int planState, bool active, int index);

// Creates a plan of the given name and type.
int aiPlanCreate(string planName, int typeName);

// Destroys the given plan.
bool aiPlanDestroy(int planID);

// Destroys the plan of the given name.
bool aiPlanDestroyByName(string name);

// Returns the ID of the plan with the given name.
int aiPlanGetID(string name);

// Returns the ID of the first plan containing the given string in its name.
int aiPlanGetIDSubStr(string searchStr);

// Returns the ID of the plan with the given parms.
int aiPlanGetIDByTypeAndVariableType(int planType, int varType, int varID, bool active);

// Returns the ID of the plan with the given active index.
int aiPlanGetIDByActiveIndex(int activeIndex);

// Returns the name of the given plan.
string aiPlanGetName(int planID);

// Returns the type of the given plan.
int aiPlanGetType(int planID);

// Returns the state of the given plan.
int aiPlanGetState(int planID);

// Returns the priority of the given plan.
int aiPlanGetActualPriority(int planID);

// Returns the priority of the given plan.
int aiPlanGetDesiredPriority(int planID);

// Sets the priority of the given plan.
bool aiPlanSetDesiredPriority(int planID, int priority);

// Adds a unit type to the plan.
bool aiPlanAddUnitType(int planID, int unitTypeID, int numberNeed, int numberWant, int numberMax);

// Returns the number of units currently assigned in the given plan.
int aiPlanGetNumberUnits(int planID, int unitTypeID);

// Adds a unit to the plan.
bool aiPlanAddUnit(int planID, int unitID);

// Returns the location for this plan.
vector aiPlanGetLocation(int planID);

// Returns the initial positon that was set for this plan.
vector aiPlanGetInitialPosition(int planID);

// Sets the initial positon for this plan.
void aiPlanSetInitialPosition(int planID, vector initialPosition);

// Sets the waypoints of the given plan to the waypoints of the given path.
bool aiPlanSetWaypoints(int planID, int pathID);

// Adds the waypoint to the given plan.
bool aiPlanAddWaypoint(int planID, vector waypoint);

// Returns the number of values for this variable index.
int aiPlanGetNumberVariableValues(int planID, int planVariableIndex);

// Sets the number of values for this variable.
bool aiPlanSetNumberVariableValues(int planID, int planVariableIndex, int numberValues, bool clearCurrentValues);

// Removes the index-th value of the variable.
bool aiPlanRemoveVariableValue(int planID, int planVariableIndex, int variableIndex);

// Sets the given variable of the given plan.
bool aiPlanSetVariableInt(int planID, int planVariableIndex, int valueIndex, int value);

// Gets the given variable of the given plan.
int aiPlanGetVariableInt(int planID, int planVariableIndex, int valueIndex);

// Sets the given variable of the given plan.
bool aiPlanSetVariableFloat(int planID, int planVariableIndex, int valueIndex, float value);

// Gets the given variable of the given plan.
float aiPlanGetVariableFloat(int planID, int planVariableIndex, int valueIndex);

// Sets the given variable of the given plan.
bool aiPlanSetVariableVector(int planID, int planVariableIndex, int valueIndex, vector value);

// Gets the given variable of the given plan.
vector aiPlanGetVariableVector(int planID, int planVariableIndex, int valueIndex);

// Sets the given variable of the given plan.
bool aiPlanSetVariableBool(int planID, int planVariableIndex, int valueIndex, bool value);

// Gets the given variable of the given plan.
bool aiPlanGetVariableBool(int planID, int planVariableIndex, int valueIndex);

// Sets the given variable of the given plan.
bool aiPlanSetVariableString(int planID, int planVariableIndex, int valueIndex, string value);

// Gets the given variable of the given plan.
string aiPlanGetVariableString(int planID, int planVariableIndex);

// Returns the number of values for this variable index.
int aiPlanGetNumberUserVariableValues(int planID, int planVariableIndex);

// Sets the number of values for this variable.
bool aiPlanSetNumberUserVariableValues(int planID, int planVariableIndex, int numberValues, bool clearCurrentValues);

// Removes all of the user variables from the given plan.
bool aiPlanRemoveUserVariables(int planID);

// Removes the user variable.
bool aiPlanRemoveUserVariable(int planID, int planVariableIndex);

// Removes the index-th value of the user variable.
bool aiPlanRemoveUserVariableValue(int planID, int planVariableIndex, int variableIndex);

// Adds the variable to the given plan.
bool aiPlanAddUserVariableInt(int planID, int planVariableIndex, string name, int numberValues);

// Sets the given variable of the given plan.
bool aiPlanSetUserVariableInt(int planID, int planVariableIndex, int valueIndex, int value);

// Gets the given variable of the given plan.
int aiPlanGetUserVariableInt(int planID, int planVariableIndex, int valueIndex);

// Adds the variable to the given plan.
bool aiPlanAddUserVariableFloat(int planID, int planVariableIndex, string name, int numberValues);

// Sets the given variable of the given plan.
bool aiPlanSetUserVariableFloat(int planID, int planVariableIndex, int valueIndex, float value);

// Gets the given variable of the given plan.
float aiPlanGetUserVariableFloat(int planID, int planVariableIndex, int valueIndex);

// Adds the variable to the given plan.
bool aiPlanAddUserVariableVector(int planID, int planVariableIndex, string name, int numberValues);

// Sets the given variable of the given plan.
bool aiPlanSetUserVariableVector(int planID, int planVariableIndex, int valueIndex, vector value);

// Gets the given variable of the given plan.
vector aiPlanGetUserVariableVector(int planID, int planVariableIndex, int valueIndex);

// Adds the variable to the given plan.
bool aiPlanAddUserVariableBool(int planID, int planVariableIndex, string name, int numberValues);

// Sets the given variable of the given plan.
bool aiPlanSetUserVariableBool(int planID, int planVariableIndex, int valueIndex, bool value);

// Gets the given variable of the given plan.
bool aiPlanGetUserVariableBool(int planID, int planVariableIndex, int valueIndex);

// Adds the variable to the given plan.
bool aiPlanAddUserVariableString(int planID, int planVariableIndex, string name, int numberValues);

// Sets the given variable of the given plan.
bool aiPlanSetUserVariableString(int planID, int planVariableIndex, int valueIndex, string value);

// Gets the given variable of the given plan.
string aiPlanGetUserVariableString(int planID, int planVariableIndex, int valueIndex);

// Gets the active-ness of the given plan.
bool aiPlanGetActive(int planID);

// Sets active on/off for the given plan.
bool aiPlanSetActive(int planID, bool active);

// Gets the noMoreUnits-ness of the given plan.
bool aiPlanGetNoMoreUnits(int planID);

// Sets noMoreUnits on/off for the given plan.
bool aiPlanSetNoMoreUnits(int planID, bool v);

// Gets the orphan-ness of the given plan.
bool aiPlanGetOrphan(int planID);

// Sets orphan on/off for the given plan.
bool aiPlanSetOrphan(int planID, bool orphan);

// Gets the UA response-ness of the given plan.
bool aiPlanGetAllowUnderAttackResponse(int planID);

// Sets under attack response on/off for the given plan.
bool aiPlanSetAllowUnderAttackResponse(int planID, bool uAR);

// Gets the unit stance of the given plan.
int aiPlanGetUnitStance(int planID);

// Sets unit stance for the given plan.
bool aiPlanSetUnitStance(int planID, int stance);

// Sets 'requiresAllNeedUnits' on/off for the given plan.
bool aiPlanSetRequiresAllNeedUnits(int planID, bool rANU);

// Sets event handler function for the given plan and event.
bool aiPlanSetEventHandler(int planID, int eventType, string handlerName);

// Sets the escrow for the plan.
bool aiPlanSetEscrowID(int planID, int escrowID);

// Gets the escrow for the plan.
int aiPlanGetEscrowID(int planID);

// Gets the economy flag of the given plan.
bool aiPlanGetEconomy(int planID);

// Sets economy on/off for the given plan.
bool aiPlanSetEconomy(int planID, bool v);

// Gets the military flag of the given plan.
bool aiPlanGetMilitary(int planID);

// Sets military on/off for the given plan.
bool aiPlanSetMilitary(int planID, bool v);

// Gets the attack flag of the given plan.
bool aiPlanGetAttack(int planID);

// Sets attack flag on/off for the given plan.
bool aiPlanSetAttack(int planID, bool v);

// sets the plan's base id.
bool aiPlanSetBaseID(int planID, int baseID);

// gets the plan's base id.
int aiPlanGetBaseID(int planID);

// Gets the of idle plans of the given type.
int aiGetNumberIdlePlans(int planType);

// gets total aiCost of plan's units, weighted for HP if requested.
float aiPlanGetUnitCost(int planID, bool considerHitPoints);

// enables or disables the chats from this ai player.
void aiCommsAllowChat(bool flag);

// Sends a statement to the designated player.
int aiCommsSendStatement(int targetPlayerID, int promptType);

// Sends a statement to the designated player. Adds a location flare.
int aiCommsSendStatementWithVector(int targetPlayerID, int promptType, vector v);

// Sets the handler for the communications system (invalid name unsets the handler).
bool aiCommsSetEventHandler(string handlerFunctionName);

// get sending player for specified sentence.
int aiCommsGetSendingPlayer(int sentenceID);

// get chat verb for specified sentence.
int aiCommsGetChatVerb(int sentenceID);

// get target type for specified sentence.
int aiCommsGetChatTargetType(int sentenceID);

// get number of items in target list for specified sentence.
int aiCommsGetTargetListCount(int sentenceID);

// get index item from specified sentence.
int aiCommsGetTargetListItem(int sentenceID, int index);

// get target location from specified sentence.
vector aiCommsGetTargetLocation(int sentenceID);

// send a reply to a sentence.
void aiCommsSendReply(int sentenceID, int responseID);

// Sets the handler for given type of event.
bool aiSetHandler(string handlerFunctionName, int type);

// Does a lightweight (no plan) move tasking of the given unit to the given location.
bool aiTaskUnitMove(int unitID, vector position);

// Does a lightweight (no plan) work tasking of the given unit on the given target unit.
bool aiTaskUnitWork(int unitID, int targetUnitID);

// Does a lightweight (no plan) build tasking of the given unit to build the given building.
bool aiTaskUnitBuild(int unitID, int buildingTypeID, vector position);

// Does a lightweight (no plan) train tasking of the given unit for the given target unit type.
bool aiTaskUnitTrain(int unitID, int unitTypeID);

// Does a lightweight (no plan) research tasking of the given unit for the given tech ID.
bool aiTaskUnitResearch(int unitID, int techID);

// Deletes the given unit.
bool aiTaskUnitDelete(int unitID);

// Tributes the given player.
bool aiTribute(int playerID, int resourceID, float amount);

// sells (+100) the given resource.
bool aiSellResourceOnMarket(int resourceID);

// buys (+100) the given resource.
bool aiBuyResourceOnMarket(int resourceID);

// Returns the amount required to buy 100 units of the given resource.
float aiGetMarketBuyCost(int resourceID);

// Returns the amount received for selling 100 units of the given resource.
float aiGetMarketSellCost(int resourceID);

// Returns the RGP weight.
float aiGetResourceGathererPercentageWeight(int rgpIndex);

// Sets the RGP weight.
void aiSetResourceGathererPercentageWeight(int rgpIndex, float weight);

// Normalizes all of the resource gatherer percentages weights to 1.0.
void aiNormalizeResourceGathererPercentageWeights();

// Returns the resource gatherer percentage for the given resource.
float aiGetResourceGathererPercentage(int resourceID, int rgpIndex);

// Sets the resource gatherer percentage for the given resource (if normalized is true, the percentages will be normalized to 1.0).
void aiSetResourceGathererPercentage(int resourceID, float value, bool normalize, int rgpIndex);

// Normalizes all of the resource gatherer percentages to 1.0.
void aiNormalizeResourceGathererPercentages(int rgpIndex);

// Gets the number of plans for the given breakdown.
int aiGetResourceBreakdownNumberPlans(int resourceTypeID, int resourceSubTypeID, int baseID);

// Gets the priority of the plans for the given breakdown.
int aiGetResourceBreakdownPlanPriority(int resourceTypeID, int resourceSubTypeID, int baseID);

// Gets the percentage for the given breakdown.
float aiGetResourceBreakdownPercentage(int resourceTypeID, int resourceSubTypeID, int baseID);

// Sets a subtype breakdown for a resource.
bool aiSetResourceBreakdown(int resourceTypeID, int resourceSubTypeID, int numberPlans, int planPriority, float percentage, int baseID);

// Removes the given breakdown.
bool aiRemoveResourceBreakdown(int resourceTypeID, int resourceSubTypeID, int baseID);

// Returns the auto gather escrow ID.
int aiGetAutoGatherEscrowID();

// Sets the auto gather escrow ID.
void aiSetAutoGatherEscrowID(int escrowID);

// Returns the auto Farm escrow ID.
int aiGetAutoFarmEscrowID();

// Sets the auto Farm escrow ID.
void aiSetAutoFarmEscrowID(int escrowID);

// Returns the per plan farm build limit.
int aiGetFarmLimit();

// Sets the per plan farm build limit.
void aiSetFarmLimit(int limit);

// Returns allow buildings on/off.
bool aiGetAllowBuildings();

// Sets allow buildings on/off.
void aiSetAllowBuildings(bool v);

// CP AI chat to playerID.
void aiChat(int playerID, string chatString);

// Returns the number of unassigned units of the given type.
int aiNumberUnassignedUnits(int typeID);

// Returns the number of unassigned units based on the goal's unit type(s).
int aiNumberUnassignedUnitsByGoal(int goalID);

// adds an opportunity to the list and returns the id.
int aiCreateOpportunity(int type, int targettype, int targetID, int targetPlayerID, int source);

// activates or deactivates an opportunity on the player's opp list.
void aiActivateOpportunity(int opportunityID, bool flag);

// remove an opportunity on the player's opp list.
void aiDestroyOpportunity(int opportunityID);

// finds the best currently scored opp.
void aiFindBestOpportunity();

// gets the source id from this opportunity
int aiGetOpportunitySourceID(int opportunityID);

// gets the source type from this opportunity
int aiGetOpportunitySourceType(int opportunityID);

// gets the radius from this opportunity
float aiGetOpportunityRadius(float opportunityID);

// gets the target playerID from this opportunity
int aiGetOpportunityTargetPlayerID(int opportunityID);

// gets the target type from this opportunity
int aiGetOpportunityTargetType(int opportunityID);

// gets the type from this opportunity
int aiGetOpportunityType(int opportunityID);

// gets the location from this opportunity
vector aiGetOpportunityLocation(int opportunityID);

// gets the target id from this opportunity
int aiGetOpportunityTargetID(int opportunityID);

// sets the target type for this opp.
void aiSetOpportunityTargetType(int opportunityID, int targetType);

// sets the target id for this opp.
void aiSetOpportunityTargetID(int opportunityID, int targetType);

// sets the radius for this opp.
void aiSetOpportunityRadius(int opportunityID, float radius);

// sets the location for this opp.
void aiSetOpportunityLocation(int opportunityID, vector location);

// sets the score for this opp.
bool aiSetOpportunityScore(int oppID, int permission, float affordable, float classscore, float instance, float total);

// Casts the given God power tech, at the specified position.
bool aiCastGodPowerAtPosition(int godPowerTechID, vector pos);

// Get the god power tech id from the given slot.
int aiGetGodPowerTechIDForSlot(int slotID);

// translate a granted tech id into a protopower id
int aiGetGodPowerProtoIDForTechID(int techID);

// get the type for a ProtoPower
int aiGetGodPowerType(int protoPowerID);

// find a valid god power plan to attach to an attack plan
int aiFindBestAttackGodPowerPlan();

// find a valid god power plan to use for town defense
int aiFindBestTownDefenseGodPowerPlan();

// Returns the world difficulty level.
int aiGetWorldDifficulty();

// Sets the world difficulty level.
void aiSetWorldDifficulty(int v);

// Returns the name of the level.
string aiGetWorldDifficultyName(int level);

// Returns the game's mode.
int aiGetGameMode();

// Returns the captain for the given player's team.
int aiGetCaptainPlayerID(int playerID);

// returns whether or not its cool to turn ai autosaves on.
bool aiGetAutosaveOn();

// returns the current resource need for the given resource.
float aiGetCurrentResourceNeed(int resourceID);

// Turns auto gathering of military units at bases on/off.
bool aiSetAutoGatherMilitaryUnits(bool v);

// sets the ai's Explore Danger Threshold value.
bool aiSetExploreDangerThreshold(float value);

// gets the ai's Explore Danger Threshold value.
float aiGetExploreDangerThreshold();

// Sets the RM bool in the AI.
void aiSetRandomMap(bool v);

// sets the pause all age upgrades flag in the AI.
void aiSetPauseAllAgeUpgrades(bool v);

// gets the pause all age upgrades flag from the AI.
bool aiGetPauseAllAgeUpgrades(bool a);

// sets the min number of units in an attack army.
void aiSetMinArmySize(int v);

// sets the min number of needed units to gather aggressive animals.
void aiSetMinNumberNeedForGatheringAggressvies(int v);

// gets the min number of needed units to gather aggressive animals.
int aiGetMinNumberNeedForGatheringAggressives();

// sets the min number of wanted units to gather aggressive animals.
void aiSetMinNumberWantForGatheringAggressives(int v);

// gets the min number of wanted units to gather aggressive animals.
int aiGetMinNumberWantForGatheringAggressives();

// reigns the current player..
void aiResign();

// asks the player if its ok to resign
void aiAttemptResign(int a);

// sets the limit for how many LOS Protounits the AI can build
void aiSetMaxLOSProtoUnitLimit(int limit);

// gets the limit for how many LOS Protounits the AI can build
int aiGetMaxLOSProtoUnitLimit();

// gets the current Pop needs of all the plans.
int aiGetPopNeeds();

// switch the newBaseID to be the main base.
void aiSwitchMainBase(int newBaseID, bool force);

// Sets your default stance for all of your units.
void aiSetDefaultStance(int defaultStance);

// Tells the AI if this is a water map or not.
void aiSetWaterMap(bool v);

// Tells us if the AI thinks this is a water map or not.
bool aiGetWaterMap();

// Is this a certain maptype or not. (AIFishingUseful, AITransportRequired, AITransportUseful)
bool aiIsMapType(string mapType);

// Returns the number of cards in the Current HC.
int aiHCCardsGetTotal();

// Has the cardindex been bought yet?
bool aiHCCardsIsCardBought(int cardIndex);

// Can I buy this card now?
bool aiHCCardsCanIBuyThisCard(int deckIndex, int cardIndex);

// Buy this card now
bool aiHCCardsBuyCard(int cardIndex);

// For this cardIndex, get the age prereq.
int aiHCCardsGetCardAgePrereq(int cardIndex);

// For this cardIndex, get the age prereq.
int aiHCCardsGetCardLevel(int cardIndex);

// For this cardIndex, get the TechID.
int aiHCCardsGetCardTechID(int a);

// For this cardIndex, get the UnitType.
int aiHCCardsGetCardUnitType(int a);

// For this cardIndex, get the UnitCount.
int aiHCCardsGetCardUnitCount(int a);

// For this cardIndex, get the CardCount, -1 is Infinite.
int aiHCCardsGetCardCount(int a);

// Get the best card using the optional cardtype and optional resourcePreference
int aiHCCardsFindBestCard(int cardType, int levelPref, int resourcePref);

// Returns the number of decks in the Current HC.
int aiHCGetNumberDecks();

// Create a new HC Deck with the given name.
int aiHCDeckCreate(string a);

// Makes the deckIndex the current active HC deck.
bool aiHCDeckActivate(int deckIndex);

// Adds the card given to the givenHC Deck.
bool aiHCDeckAddCardToDeck(int deckIndex, int cardIndex);

// Returns the number of cards in the Current HC Deck.
int aiHCDeckGetNumberCards(int deckIndex);

// play this card.
bool aiHCDeckPlayCard(int cardIndex);

// For this card, get the age prereq
int aiHCDeckGetCardAgePrereq(int deckIndex, int cardIndex);

// For this card, get the level
int aiHCDeckGetCardLevel(int deckIndex, int cardIndex);

// For this card, get the techID
int aiHCDeckGetCardTechID(int deckIndex, int cardIndex);

// For this card, get the unitType
int aiHCDeckGetCardUnitType(int deckIndex, int cardIndex);

// For this card, get the unit Count
int aiHCDeckGetCardUnitCount(int deckIndex, int cardIndex);

// Can we play this card from the given deck?
bool aiHCDeckCanPlayCard(int cardIndex);

// Gets how many cards of this type we can send. -1 mean infinite.
int aiHCDeckCardGetCardCount(int deskIndex, int cardIndex);

// Returns the HCGP.
vector aiGetHCGatherPoint();

// Sets the HCGP.
bool aiSetHCGatherPoint();

// returns the score for the given player.
int aiGetScore(int playerID);

// returns the number of teams in the game.
int aiGetNumberTeams();

// Queues the auto savegame.
void aiQueueAutoSavegame(int saveNumber);

// returns true, if this is a multiplayer game.
bool aiIsMultiplayer();

// returns the ID of the fallen explorer; if there isn't one, returns -1
int aiGetFallenExplorerID();

// ransoms the specified explorer using funds from the specified escrow account and spawns it from the specified building.
bool aiRansomExplorer(int explorerID, int escrowID, int sourceBuildingID);

// builds walls around the specified building's colony using the specified escrow.
bool aiBuildWall(int buildingID, int escrowID);

// returns whether it is allowed to build a wall around the specified building's colony, and whether the player can afford it from the specified escrow.
bool aiCanBuildWall(int buildingID, int escrowID);

// returns the wall radius for the specified building's colony.
float aiGetWallRadius(int buildingID);

// returns whether a wall exists around the specified building's colony.
bool aiDoesWallExist(int buildingID);

// returns the current game type (e.g., cGameTypeScenario, cGameTypeRandom, etc).
int aiGetGameType();

// sets the specified tactic on the specified unit.
bool aiUnitSetTactic(int unitID, int tacticID);

// gets the specified unit's current tactic.
int aiUnitGetTactic(int unitID);

// Prevent a resource from being spent by the AI.
void aiResourceLock(int resourceID);

// Allow a resource to be spent by the AI.
void aiResourceUnlock(int resourceID);

// Is this Escrow resource locked.
bool aiResourceIsLocked(int resourceID);

// breaks the treaty using funds from the given escrow.
bool aiBreakTreaty(int escrowID);

// checks whether the given player has a treaty.
bool aiTreatyActive();

// Sets the scripts choice for the AgeX Politician.
void aiSetPoliticianChoice(int age, int puid);

// Gets the scripts choice for the AgeX Politician.
int aiGetPoliticianChoice(int age);

// Call this to make the AI fill out what Politicians are available.
bool aiPopulatePoliticianList();

// Gets the number of Politicans avaiable for AgeX.
int aiGetPoliticianListCount(int age);

// Gets the index'th Politicans avaiable for AgeX.
int aiGetPoliticianListByIndex(int age, int index);

// Gets the last collected nugget's type
int aiGetLastCollectedNuggetType(int playerID);

// Gets the last collected nugget's effect
int aiGetLastCollectedNuggetEffect(int playerID);

// Gets the number of tradeposts controlled by this team (for monopoly victory).
int aiGetNumberTradePostsControlled(int teamID);

// Gets the number of tradeposts needed to make a monopoly win possible.
int aiGetNumberTradePostsNeededForMonopoly();

// Returns true if the monopoly command can be given now.  Does not check cost.
bool aiReadyForTradeMonopoly();

// Executes a trade monopoly command, returns false if it fails.
bool aiDoTradeMonopoly();

// Returns true if a trade monopoly is possible in this game type.
bool aiIsMonopolyAllowed();

// Gets the number of relics controlled by this team (for relic victory).
int aiGetNumberRelicsControlled(int teamID);

// Gets the number of relics needed to make a relic win possible.
int aiGetNumberRelicsNeededForVictory();

// Returns true if a relic capture victory is possible in this game type.
bool aiIsRelicCaptureAllowed();

// Returns true if a King of the Hill victory is possible in this game type.
bool aiIsKOTHAllowed();

// Gets the team that is king of the hill.
int aiGetKOTHController();

// Returns true if this team is king of the hill.
bool aiIsTeamKOTH(int teamID);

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

`;
