/*:
 * @target MZ
 * @plugindesc [v1.0.0] Makes the map's encounter table more useful.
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
  function weighted_random(items, weights) {
    var i;
    for (i = 1; i < weights.length; i++) {
      weights[i] += weights[i - 1];
    }
    var random = Math.random() * weights[weights.length - 1];
    for (i = 0; i < weights.length; i++) {
      if (weights[i] > random) break;
    }
    return items[i];
  }

  PluginManager.registerCommand(pluginName, "GetEncounter", function(args) {
		const useTroops = String(args["mode"]) == 'true';
		const outVarID = Number(args["output"] || 0); 
    //console.log(outVarID);
    if (outVarID == 0) {
      console.warn("There was no variable given in the plugin command to store the result to!");
      return;
    }

    // create a list of the enemies and their weight based on the encounter table
    let enemyList = [];
    let enemyWeights = [];
    if ($gameMap == undefined) {
      console.warn("Tried to use map encounter data, but the map isn't loaded right now!");
      $gameVariables.setValue(outVarID, 0);
      return;
    }
    if ($gameMap.encounterList == undefined) {
      console.log("Tried to use map encounter data, but no encounter table data has been defined!");
      $gameVariables.setValue(outVarID, 0);
      return;
    }
  
    $dataMap.encounterList.forEach((troop) => {
      const troopId = troop.troopId;
      let resultId = 0;
      if (useTroops) {
        resultId = troopId;
      } else {
        resultId = $dataTroops[troopId]["members"][0]["enemyId"];
      } 
      if (resultId > 0) {
        enemyList.push(resultId);
        enemyWeights.push(troop.weight);
      }
    });
    const randomResult = weighted_random(enemyList, enemyWeights);
    $gameVariables.setValue(outVarID, randomResult);
  });

})();