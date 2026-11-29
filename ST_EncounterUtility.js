/*:
 * @target MZ
 * @plugindesc [v1.1.0] Makes the map's encounter table more useful.
 * @author Stahltier
 * @url https://tankstankstanks.itch.io/
 * @help ST_EncounterUtility.js
 *
 * This small utility plugin helps you make the vanilla map's encounter
 * table more useful.
 *
 * You can simply define troops as usual in the map's encounters, 
 * and this plugin will either read the troops, or the first enemy 
 * of each troop.
 * It then creates a pool of enemies/troops and picks one of them in a 
 * weighted random manner.
 * The weight is the value you define in the encounter table and 
 * it doesn't need to add up to 100 or anything. The plugin can
 * handle any arbitrary sum of weights just fine, and will weigh
 * its pick relative to the sum of the weights you provided.
 * 
 * What you do with the information of the enemy that ended up
 * being picked is up to you. Depending on whether you chose 
 * TROOP mode or ENEMY mode, the result from the plugin command 
 * will contain either a database troop ID or a database enemy ID.
 * The three region values that you define in the encounter table
 * entries can also be used for anything, but this would be pretty
 * project-specific so I didn't include a special functionality
 * for them in this plugin. Let me know if this is extra data
 * you would find useful and I can add another plugin command
 * that fetches the expanded data from the table.
 * 
 * Since v1.1.0, there is now also a second plugin command,
 * "Get Encounter (Extended)", which gives you both the troop
 * and the first enemy of that troop in a variable each.
 * There's also a third one, "Get Encounter (+Regions)" which
 * functions like the Extended command but also stores the
 * region IDs in a variable. It gets stored as an array, so
 * the new plugin command "Get Regions from Variable" lets
 * you easily access one of the (up to) three region IDs that
 * can be defined in the encounter table.
 * Note that if there are fewer regions than 3 and you try to
 * retrieve for example the third one, the command instead
 * gets the last available region or gives you 0 if there are
 * no regions defined at all.
 * 
 * Generally, the error/edge case handling of this plugin will
 * make sure there is no crashes but the resulting variable
 * will receive the value of 0 if a valid variable was chosen.
 * If no valid variable was chosen ("None", aka ID 0), the plugin
 * will output a warning in the developer console for you to
 * check and fix.
 * 
 * IMPORTANT!
 * This plugin also disables the normal random encounter system on
 * all maps, unless you tag them with <VanillaSpawns> in the map
 * note box. Use the plugin parameter "Disable Vanilla Spawns?" to
 * control this behavior. If you turn this parameter OFF, RPGM
 * will still process the map random encounters like it does without
 * this plugin, as the plugin doesn't directly alter the way the
 * engine does the normal random encounters.
 * 
 * The reason why I made this is that I wanted a more vanilla-feeling
 * and therefore less maintenance-heavy way to create a map monster
 * spawner. In my project, I used the result of the random pick to
 * spawn an event on the map.
 * A very simple example use with minimal coding:
 * You could create events on the map that run around and when the
 * player touches them, you use the result of the plugin command in 
 * the Battle Processing event command to decide which troop is
 * encountered when this happens.
 * 
 * LICENSE & CREDITS
 * You are free to use this plugin in your RPG Maker projects (both non-
 * -commercial and commercial) as long as you give credit to Stahltier.
 * Don't use my plugins for training AI models.
 * You are allowed to edit the code for your own needs, but don't re-
 * -upload modified versions of this plugin without my permission.
 * This plugin is free and must not be sold or purchased.
 * No generative AI was used at any point of creating this code.
 * The weighted random function in this plugin is not written by me and
 * its author is credited via a hyperlink in the comment right above it.
 * 
 * CHANGELOG
 * - 1.0.0: first release
 * - 1.1.0: added Extended plugin commands to store both troop & enemy
 *          + region IDs instead of having to pick one of them. also
 *          refactored the functions a little to have reusable parts.
 *          + plugin command to retrieve region ID from result variable.
 *          + added license and credits section
 * 
 * @param vanillaSpawns
 * @text Disable Vanilla Spawns?
 * @type boolean
 * @default true
 * @on ON
 * @off OFF
 * @desc Only use the default random encounter system on maps tagged <VanillaSpawns>?
 * 
 * @command GetEncounter
 * @text Get Encounter
 * @desc Picks an encounter from the map's table and returns its info in a variable.
 * @arg mode
 * @text Selection Mode
 * @desc Pick which kind of data from the table?
 * @type boolean
 * @default true
 * @on TROOP
 * @off ENEMY
 * @arg output
 * @text Result Variable
 * @type variable
 * @default 0
 * @desc Which variable should receive the randomly picked troop/enemy ID?
 * 
 * @command GetEncounterEx
 * @text Get Encounter (Extended)
 * @desc Picks an encounter from the map's table and returns its info in a variable. Stores both troop and enemy.
 * @arg outputTroop
 * @text Troop Result Variable
 * @type variable
 * @default 0
 * @desc Which variable should receive the randomly picked troop ID?
 * @arg outputEnemy
 * @text Enemy Result Variable
 * @type variable
 * @default 0
 * @desc Which variable should receive the randomly picked enemy ID from the result troop?
 * 
 * @command GetEncounterFull
 * @text Get Encounter (+Regions)
 * @desc Picks an encounter from the map's table and returns its ID + Regions in variables.
 * @arg mode
 * @text Selection Mode
 * @desc Pick which kind of data from the table?
 * @type select
 * @default TROOP
 * @option TROOP
 * @option ENEMY
 * @option BOTH
 * @arg outputTroop
 * @text Troop Result Variable
 * @type variable
 * @default 0
 * @desc Which variable should receive the randomly picked troop ID? Only needed if Mode is BOTH or TROOP.
 * @arg outputEnemy
 * @text Enemy Result Variable
 * @type variable
 * @default 0
 * @desc Which variable should receive the randomly picked troop's first enemy? Only needed if Mode is BOTH or ENEMY.
 * @arg outputRegion
 * @text Regions Result Variable
 * @type variable
 * @default 0
 * @desc Which variable should receive the troop's region IDs?
 * 
 * @command GetRegions
 * @text Get Regions from Variable
 * @desc Retrieves 1 of the 3 region IDs that were stored in a variable previously.
 * @arg inputID
 * @text Stored Regions Variable
 * @type variable
 * @default 0
 * @desc Which variable contains the previously stored region IDs?
 * @arg regionIdx
 * @text Region Index
 * @type number
 * @default 1
 * @decimals 0
 * @min 1
 * @max 3
 * @desc Which of the 3 possible region IDs do you want to retrieve?
 * @arg outputID
 * @text Result Variable
 * @type variable
 * @default 0
 * @desc Which variable should receive the selected regionID?
 */

(() => {
  'use strict';

  const pluginName = "ST_EncounterUtility";
  const parameters = PluginManager.parameters(pluginName);
  const disableVanillaSpawns = String(parameters["vanillaSpawns"]) == 'true';

  const _Game_Player_executeEncounter = Game_Player.prototype.executeEncounter;
  Game_Player.prototype.executeEncounter = function() {
    // patched to immediately abort if this map isn't enabled for random encounters without overworld spawns.
    if(!$dataMap.meta.VanillaSpawns && disableVanillaSpawns) {
      return false;
    }
    _Game_Player_executeEncounter.call(this);
  };

  // given two arrays (one with the items, the other with the weights), this picks a weighted random item
  // function credit: https://stackoverflow.com/a/55671924
  const weighted_random = function(items, weights) {
    var i;
    for (i = 1; i < weights.length; i++) {
      weights[i] += weights[i - 1];
    }
    var random = Math.random() * weights[weights.length - 1];
    for (i = 0; i < weights.length; i++) {
      if (weights[i] > random) break;
    }
    return items[i];
  };

  // modified version of above function that also returns the index of the item it picked
  const weighted_random_idx = function(items, weights) {
    var i;
    for (i = 1; i < weights.length; i++) {
      weights[i] += weights[i - 1];
    }
    var random = Math.random() * weights[weights.length - 1];
    for (i = 0; i < weights.length; i++) {
      if (weights[i] > random) break;
    }
    return [items[i], i];
  };

  const get_encounter = function(useTroops = true, keepIdx = false){
    let enemies = [];
    let weights = [];

    $dataMap.encounterList.forEach((troop) => {
      const troopId = troop.troopId;
      let resultId = 0;
      if (useTroops) {
        resultId = troopId;
      } else {
        resultId = $dataTroops[troopId]["members"][0]["enemyId"];
      } 
      if (resultId > 0) {
        enemies.push(resultId);
        weights.push(troop.weight);
      }
    });

    if (keepIdx) {
      const randomResult = weighted_random_idx(enemies, weights);
      return randomResult;
    } else {
      const randomResult = weighted_random(enemies, weights);
      return randomResult;
    }
  };

  const check_var = function(checkVar) {
    //console.log(outVarID);
    if (checkVar == 0) {
      console.warn("There was no variable given in the plugin command to store the result to!");
      return false;
    }
    return true;
  };

  const check_map = function(outVar = 0) {
    let check = true;
    if ($gameMap == undefined) {
      console.warn("Tried to use map encounter data, but the map isn't loaded right now!");
      $gameVariables.setValue(outVar, 0);
      check = false;
    }
    if ($dataMap.encounterList == undefined || $dataMap.encounterList.length <= 0) {
      console.log("Tried to use map encounter data, but no encounter table data has been defined!");
      $gameVariables.setValue(outVar, 0);
      check = false;
    }
    return check;
  };

  PluginManager.registerCommand(pluginName, "GetEncounter", function(args) {
		const useTroops = String(args["mode"]) == 'true';
		const outVarID = Number(args["output"] || 0); 
    
    // refactored this function in 1.1.0
    if (!check_var(outVarID)) return;
    if (!check_map(outVarID)) return;

    const randomResult = get_encounter(useTroops);
    $gameVariables.setValue(outVarID, randomResult);
  });

  PluginManager.registerCommand(pluginName, "GetEncounterEx", function(args) {
		const outTroopID = Number(args["outputTroop"] || 0); 
    const outEnemyID = Number(args["outputEnemy"] || 0); 
    
    if (!check_var(outTroopID)) return;
    if (!check_var(outEnemyID)) return;
    if (!check_map(outTroopID)) return;

    const randomResult =  get_encounter(true);
    const randomResultEnemy = $dataTroops[randomResult]["members"][0]["enemyId"];
    
    $gameVariables.setValue(outTroopID, randomResult);
    $gameVariables.setValue(outEnemyID, randomResultEnemy);
  });

  PluginManager.registerCommand(pluginName, "GetEncounterFull", function(args) {
		const outTroopID = Number(args["outputTroop"] || 0); 
    const outEnemyID = Number(args["outputEnemy"] || 0); 
    const outRegionsID = Number(args["outputRegion"] || 0); 
    const mode = String(args["mode"] || "TROOP");
    
    if (!check_var(outTroopID) && mode != "ENEMY") return;
    if (!check_var(outEnemyID) && mode != "TROOP") return; // don't need enemy variable for troop mode
    if (!check_map(outTroopID)) return;

    const randomResult =  get_encounter(true, true);
    const randomResultEnemy = $dataTroops[randomResult[0]]["members"][0]["enemyId"];
    const randomResultRegions = $dataMap.encounterList[randomResult[1]].regionSet;
    if (!Array.isArray(randomResultRegions)) {
      // no regions were defined, just store 0 in there
      $gameVariables.setValue(outRegionsID,0);
    } else {
      // at least 1 region was defined
      $gameVariables.setValue(outRegionsID, randomResultRegions);
    }
    
    if (mode != "ENEMY") {$gameVariables.setValue(outTroopID, randomResult[0]);}
    if (mode != "TROOP") {$gameVariables.setValue(outEnemyID, randomResultEnemy);}
  });

  PluginManager.registerCommand(pluginName, "GetRegions", function(args) {
		const outVarID = Number(args["outputID"] || 0);
		const inIdx = Number(args["regionIdx"] || 0) - 1; 
    const inVarID = Number(args["inputID"] || 0);

    if (!check_var(outVarID)) return;
    if (!check_var(inVarID)) return;
    if (inIdx < 0 || inIdx >= 3) {
      console.warn("Picked an invalid region index from the variable!");
      $gameVariables.setValue(outVarID, 0);
      return;
    }
    if (!check_map(outVarID)) return;
    if (!Array.isArray($gameVariables.value(inVarID))) {
      // entire map or no regions are stored
      $gameVariables.setValue(outVarID, 0);
      return;
    }
    if ($gameVariables.value(inVarID).length-1 < inIdx) {
      // not enough regions were stored in this variable, just pick the highest idx available
      console.log("Fewer regions were stored in the variable than you tried to retrieve.");
      $gameVariables.setValue(outVarID, $gameVariables.value(inVarID)[$gameVariables.value(inVarID).length-1]);
      return;
    }
    $gameVariables.setValue(outVarID, $gameVariables.value(inVarID)[inIdx]);
  });

})();