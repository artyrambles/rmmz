//=============================================================================
// RPG Maker MZ - Stahl's Virtual Maps
//=============================================================================

/*:
 * @target MZ
 * @plugindesc [v.1.1.0] Lets you create and recall runtime-only maps from premade template maps. They work like normal maps but are more dynamic.
 * @author Stahltier
 * @url https://tankstankstanks.itch.io/
 *
 * @help ST_VirtualMaps.js
 *
 * This plugin allows you to generate, store, and retrieve map
 * data from maps that don't exist in your database but are
 * based on a database "template" map.
 * 
 * For all intents and purposes, the virtual maps function just
 * like regular maps, which means that you can send your player
 * to them via normal Transfer Player events or the provided
 * plugin command.
 * 
 * Each virtual map "register" is stored per savefile, so your
 * savefiles will be larger than normal. Try not to overdo it,
 * as this may cause unexpected lag or glitches related to the
 * player save data if the file gets too large.
 * 
 * Use the provided plugin commands to generate and retrieve a
 * virtual map.
 * 
 * == CORE SCRIPT CHANGES/ADDITIONS ==
 * 
 * You can access the virtual map register by using $VMAPS in a
 * script call. It is an array of virtual map data, containing 
 * map data objects that are identical to $dataMap objects. 
 * It is accessible from the global namespace.
 * 
 * This plugin adds new properties to the Game_Map object:
 * _isVirtual (boolean)
 * _registerIdx (number)
 * 
 * Respectively, _isVirtual identifies virtual maps by being true,
 * and assuming false as a default, while _registerIdx contains
 * the index of the map data in the $VMAPS register as a shortcut
 * to access it easily and is -1 by default.
 * 
 * No core methods or objects were overwritten but some were extended.
 * 
 * == PLUGIN PARAMETERS ==
 * 
 * Force Compatibility: Turn this ON if you want old savefiles from
 *  before installing this plugin to create the plugin data needed
 *  to function. Leaving it OFF will display a warning but not do
 *  anything else, and therefore the plugin will not function.
 * 
 * Virtual Map Starting ID: The lowest ID your virtual maps should
 *  get assigned. Set this to a high number to avoid interfering with 
 *  your real maps. The default value should be fine.
 * 
 * == PLUGIN COMMANDS ==
 * 
 * Note on using variable values in the input fields of the plugin
 * commands: The fields "New Map Name", "Map Name", "Display Name",
 * and "Map Note" are text fields, but additionally to writing text
 * in them, you can use the text code \V[] to use a variable value
 * that will be inserted in the resulting text that the plugin reads.
 * Example: You put "Dungeon Floor B\V[2]" in the Display Name field,
 * and the plugin will replace \V[2] with the value of variable 2.
 * Leading zeroes in the variable ID are okay, but not needed. The V
 * can be lowercase or uppercase.
 *  
 * Store Virtual Map:
 *  Fill out all the fields to create a copy of a template map that
 *  you need to provide in the arguments.
 *  Everything will be copied, but you can use the Optional Overrides
 *  arguments to change the Display Name, BGM, BGS, and add to the
 *  template map's Note field.
 *  Make sure to fill in the Map Name field. This argument should not
 *  have any spaces or special characters except underscores. Numbers
 *  are fine. You need this name to refer to your virtual map later,
 *  for example in the other plugin commands.
 *  If you need the numerical ID of the map right away, you can also
 *  optionally specify a variable to store it to after the map was
 *  created and stored.
 *  If you have a BGM or BGS on the template map but want there to be
 *  none on the copied map, you must write out "none" (or NONE or None
 *  or any other capitalization, it's not case-sensitive) instead of
 *  picking a sound file. This is not the same as picking "(None)" in
 *  the sound file picker! Writing "none" means that any previously
 *  playing BGM/BGS will stop playing when you enter the map (it's like
 *  clicking the Autoplay checkbox and leaving the file empty).
 * 
 * Get Map ID:
 *  Use this to get the numerical ID of a virtual map by entering
 *  its name that you gave it during creation with the Store Virtual
 *  Map command.
 *  You can leave the name empty to get the ID of the current map,
 *  but this is more of a failsafe/fallback as you can simply also
 *  get the numerical ID of the current virtual map the same way
 *  you can get it for normal maps (via the Control Variables event
 *  command, with the Game Data option).
 * 
 * Transfer to Virtual Map:
 *  This plugin command can be used instead of the Transfer Player
 *  event command if you want to be able to pick an X/Y location
 *  and the direction and fade style of the transfer without needing
 *  to use/set variables.
 * 
 * == CHANGELOG ==
 * v.1.0.0: initial release on github
 * v.1.1.0: added variable handling to text arguments, added additional
 *    handling for overwriting BGM/BGS with None (but still autoplaying)
 * v.1.2.0: you can now also delete virtual maps. Transfer plugin command
 *    now also accepts the numerical map ID as an alternative to the name.
 *    fixed Transfer plugin command not parsing variables in Map Name.
 *  
 * 
 * @param StartingMapId
 * @text Virtual Map Starting ID
 * @type number
 * @desc Which IDs should the virtual maps start at? Set this to a high number to avoid interfering with your real maps.
 * @default 1000
 * @min 1000
 * @decimals 0
 * 
 * @param ForceCompat
 * @text Force Compatibility on Savefiles?
 * @type boolean
 * @desc Should this plugin work on savefiles that have been created before the plugin was installed?
 * @default true
 * @on Yes
 * @off No
 * 
 * @command StoreVirtualMap
 * @text Store Virtual Map
 * @desc Register a new virtual map based on a template map. See help file for more info!
 * @arg TemplateMapId
 * @text Template Map
 * @type map
 * @desc Pick the template map or enter an ID directly via "Edit as Text".
 * @arg NewMapId
 * @text New Map Name
 * @desc Used to retrieve your map. Should be text only with no special characters (except underscore) or spaces.
 * @type string
 * @default my_new_map_01
 * @arg OutputVar
 * @type variable
 * @text ID Output Variable
 * @desc (optional) The newly created map's numerical ID will be stored in this variable if you pick one.
 * @default 0
 * @arg Overrides
 * @text -- Optional Overrides --
 * @arg DisplayName
 * @text Display Name
 * @parent Overrides
 * @desc What map name should be displayed to the player when they enter? Leave empty to not show a display name.
 * @type string
 * @arg MapNote
 * @parent Overrides
 * @text Map Note (append)
 * @desc Type anything that should be added to the virtual map's Note field.
 * @type multiline_string
 * @arg AutoplayBGM
 * @parent Overrides
 * @text Autoplay BGM
 * @desc Pick a BGM to play on this virtual map, if it should be different from the template's.
 * @type file
 * @dir audio/bgm
 * @arg AutoplayBGS
 * @parent Overrides
 * @text Autoplay BGS
 * @desc Pick a BGS to play on this virtual map, if it should be different from the template's.
 * @type file
 * @dir audio/bgs
 * 
 * @command GetMapId
 * @text Get Map ID
 * @desc Get the numerical ID of a virtual map from its assigned name (Map Name) and store it to a game variable.
 * @arg MapName
 * @text Map Name
 * @desc Write the map name that you assigned to it with the Store Virtual Map command. Leave empty to use current map.
 * @default my_new_map_01
 * @type string
 * @arg OutputVar
 * @type variable
 * @text ID Output Variable
 * @desc The numerical ID of the map will be stored in this variable so you can use it for Transfer commands.
 * @default 0
 * 
 * @command VirtualTransfer
 * @text Transfer to Virtual Map
 * @desc Mimics the normal Transfer Player command but lets you pick the map from your virtual ones.
 * @arg UserId
 * @type string
 * @text Map Name
 * @default
 * @desc Specify the name of the virtual map to transfer the player to. Leave empty to use numerical ID instead.
 * @arg MapId
 * @type variable
 * @text Map ID
 * @default 0
 * @desc Pick a variable that contains the numerical ID of your map. Leave at 0 to use Map Name instead.
 * @arg MapLocation
 * @type location
 * @text X/Y Location
 * @desc Pick the template map and an X/Y location on it here. The mapId of this argument is ignored.
 * @arg PlayerDirection
 * @text Direction
 * @type select
 * @default 0
 * @option Retain
 * @value 0
 * @option Down
 * @value 2
 * @option Left
 * @value 4
 * @option Right
 * @value 6
 * @option Up
 * @value 8
 * @arg FadeType
 * @text Fade
 * @type select
 * @default 0
 * @option Black
 * @value 0
 * @option White
 * @value 1
 * @option None
 * @value 2
 * 
 * @command DeleteVirtualMap
 * @text Delete Virtual Map
 * @desc Permanently removes a virtual map from the save file.
 * @arg UserId
 * @type string
 * @text Map Name
 * @default 
 * @desc If you want to use the numerical ID argument instead, leave this empty.
 * @arg MapId
 * @type variable
 * @text Map ID
 * @desc Pick a variable that contains the numerical ID of the map to delete. Leave at 0 to use Map Name.
 * @default 0
 * @arg SuccessSwitch
 * @type switch
 * @text Success Switch ID
 * @default 0
 * @desc (optional) Pick a switch here that should turn on if the map was successfully deleted.
 * 
 */

//-----------------------------------------------------------------------------
// Virtual_Map
//
// The game object class for storing virtual map data.

function Virtual_Maps() {
  this.initialize(...arguments);
}

Virtual_Maps.prototype.initialize = function() {
  this._register = [];
};

Virtual_Maps.prototype.register = function() {
  return this._register || [];
};

Virtual_Maps.prototype.findMap = function(mapId) {
  if (this.register().length > 0) {
    const result = this.register().find(obj => {
      if (obj != null) {
        return obj.vmapId === mapId;
      } else {
        return false;
      }
    });
    return result;
  } else {
    return undefined;
  }
};

Virtual_Maps.prototype.findMapByUserId = function(userId) {
  if (this.register().length > 0) {
    const result = this.register().find(obj => {
      if (obj != null) {
        return obj.userId === userId;
      } else {
        return false;
      }
    });
    return result;
  } else {
    return undefined;
  }
};

Virtual_Maps.prototype.findMapIdByUserId = function(userId) {
  if (this.register().length > 0) {
    const result = this.register().find(obj => {
      if (obj != null) {
        return obj.userId === userId;
      } else {
        return false;
      }
    });
    return result.vmapId;
  } else {
    return 0;
  }
};

$VMAPS = null;

//-----------------------------------------------------------------------------

var ST = ST || {};
ST.VMAPS = (function (exports) {
  'use strict';
  
  const pluginName = 'ST_VirtualMaps';
  const params = PluginManager.parameters(pluginName);
  const startingId = Number(params["StartingMapId"] || 1000);
  const force_compat = params["ForceCompat"] == "true";
  exports.startingId = startingId;
  exports.force_compat = force_compat;

  const replaceVariables = function(input) {
    const varMatch = /[\\][v][\[](?<fid>\d+)[\]]/i;
    const varReplace = /[\\][v][\[]\d+[\]]/gi;
    let replacements = [];
    let foundVars = input.match(varReplace);
    if (foundVars != null) {
      foundVars.forEach((found, idx) => {
        const checkVarId = found.match(varMatch);
        if (checkVarId != null) {
          let varId = Number(checkVarId.groups.fid);
          replacements.push(String($gameVariables.value(varId)));
        }
      });
    }
    let ix = 0;
    const output = input.replace(varReplace, function() {
      if (ix == replacements.length)
        ix = 0;
      return replacements[ix++];
    });
    return output;
  };

  exports.replaceVariables = replaceVariables;

  PluginManager.registerCommand(pluginName, 'StoreVirtualMap', args => {
		const templateMapId = Number(args.TemplateMapId || 0);
		let userId = String(args.NewMapId) || "";
    let displayName = String(args.DisplayName) || "";
    let mapNote = String(args.MapNote) || "";
		const outputVarId = Number(args.OutputVar || 0);
    const autoBGM = String(args.AutoplayBGM) || "";
    const autoBGS = String(args.AutoplayBGS) || "";

    // check userId, displayName, and mapNote for variable input
    userId = ST.VMAPS.replaceVariables(userId);
    displayName = ST.VMAPS.replaceVariables(displayName);
    mapNote = ST.VMAPS.replaceVariables(mapNote);
		
    if (templateMapId <= 0) {
      console.warn("Must pick a valid Template Map!");
      return;
    }
    if (userId == "") {
      console.warn("Must give a valid Map Name!");
      return;
    }
    if ($gameSystem._vmaps.findMapByUserId(userId) != undefined) {
      console.warn("Map Name was already given to a different virtual map! Please pick a unique one.");
      return;
    }

    // todo: more validations
    // ...

    $gameTemp.vmapsData().outputVarId = outputVarId;
    $gameTemp.vmapsData().userId = userId;
    $gameTemp.vmapsData().autoBGM = autoBGM;
    $gameTemp.vmapsData().autoBGS = autoBGS;
    $gameSystem.storeVirtual(templateMapId, mapNote, displayName);
	});

  PluginManager.registerCommand(pluginName, 'DeleteVirtualMap', args => {
    // note: this doesn't actually delete the map, it just sets its data to null in the $VMAPS register.
    // otherwise, the other virtual maps would need to have their registerIdx edited as they're now shuffled around in the array.
    // also prevents reassignment of the same idx, meaning outdated references to the deleted map would instead refer to a different one unpredictably.
    let userId = String(args.UserId) || "";
    userId = ST.VMAPS.replaceVariables(userId);
    const mapIdVar = Number(args.MapId || 0);
    const successSwId = Number(args.SuccessSwitch || 0);

    let useNumId = false;
    if (userId == "") {
      if (mapIdVar != 0) {
        useNumId = true;
      } else {
          if (successSwId > 0) { $gameSwitches.setValue(successSwId, false); }
          return;
      }
    }

    let dataIdx = 0;
    if (!useNumId) {
      dataIdx = $gameSystem._vmaps.findMapByUserId(userId);
    } else {
      dataIdx = $gameSystem._vmaps.findMap($gameVariables.value(mapIdVar));
    }
    if (dataIdx < 0 || dataIdx == undefined) {
      if (successSwId > 0) { $gameSwitches.setValue(successSwId, false); }
      return;
    }
    dataIdx = dataIdx.registerIdx;
    if ($VMAPS[dataIdx] == undefined) {if (successSwId > 0) { $gameSwitches.setValue(successSwId, false); }}
    $VMAPS[dataIdx] = null;
    if (successSwId > 0) { $gameSwitches.setValue(successSwId, true); }
  });

  PluginManager.registerCommand(pluginName, 'VirtualTransfer', args => {
    if ($gameParty.inBattle() || $gameMessage.isBusy()) {
      return false;
    }

    let userId = String(args.UserId) || "";
    userId = ST.VMAPS.replaceVariables(userId);
    const mapIdVar = Number(args.MapId || 0);
    let useNumId = false;
    if (userId == "") {
      if (mapIdVar != 0) {
        useNumId = true;
      } else {
        return false;
      }
    }

    let mapId, x, y, dir, fade;
    const loc = JsonEx.parse(args.MapLocation);
    //console.log(loc);
    x = Number(loc.x || 0);
    y = Number(loc.y || 0);
    if (!useNumId) {
      mapId = $gameSystem._vmaps.findMapIdByUserId(userId);
    } else {
      mapId = $gameVariables.value(mapIdVar);
    }
    if (mapId == 0) {return false;}
    dir = Number(args.PlayerDirection || 0);
    fade = Number(args.FadeType || 0);

    $gamePlayer.reserveTransfer(mapId, x, y, dir, fade);
    $gameMap._interpreter.setWaitMode("transfer");
    return true;
  });

  PluginManager.registerCommand(pluginName, 'GetMapId', args => {
    const outputVar = Number(args.OutputVar || 0);
		let userId = String(args.MapName) || "";
    userId = ST.VMAPS.replaceVariables(userId);
    const v = $gameVariables;

    if (outputVar > 0) {
      if (userId == "") {
        v.setValue(outputVar, $gameMap.mapId());
      } else {
        const result = $gameSystem._vmaps.findMapIdByUserId(userId);
        if (result > 0) {
          v.setValue(outputVar, result);
        } else {
          console.log("Map wasn't found!");
          v.setValue(outputVar, $gameMap.mapId());
        }
      }
    } else {
      console.warn("Input arguments were incomplete...");
    }
  });

  return exports;
})({});

const _ST_Game_System_initialize = Game_System.prototype.initialize;
Game_System.prototype.initialize = function() {
  _ST_Game_System_initialize.apply(this);
  this._vmaps = null;
  this._has_vmaps = true;
};

const _ST_DataManager_createGameObjects = DataManager.createGameObjects;
DataManager.createGameObjects = function() {
  _ST_DataManager_createGameObjects.apply(this);
  $gameSystem._vmaps = new Virtual_Maps();
  $VMAPS = $gameSystem._vmaps._register;
};

const _ST_Game_System_onAfterLoad = Game_System.prototype.onAfterLoad;
Game_System.prototype.onAfterLoad = function() {
  _ST_Game_System_onAfterLoad.apply(this);
  $VMAPS = this._vmaps.register();
};

const _ST_Game_Map_initialize = Game_Map.prototype.initialize;
Game_Map.prototype.initialize = function() {
  _ST_Game_Map_initialize.apply(this);
  this._isVirtual = false;
  this._registerIdx = -1;
};

const _ST_Game_Temp_initialize = Game_Temp.prototype.initialize;
Game_Temp.prototype.initialize = function() {
  _ST_Game_Temp_initialize.apply(this);
  this._vmaps = {};
  this._vmaps._temp = {userId: "", meta: "", displayName: "", outputVarId: 0, autoBGM: "", autoBGS: "", processing: false};
};

Game_Temp.prototype.vmapsData = function() {
  return this._vmaps._temp || {userId: "", meta: "", displayName: "", outputVarId: 0, autoBGM: "", autoBGS: "", processing: false};
};

Game_System.prototype.storeVirtual = function(templateMapId, meta, displayName) {
  if ((this._has_vmaps == undefined)) {
    if (ST.VMAPS.force_compat) {
      console.warn("VMAPS register has not been initialized in this savefile. For compatibility reasons, it will be created now.");
      this._vmaps = new Virtual_Maps();
      this._has_vmaps = true;
      $VMAPS = this._vmaps.register();
    } else {
      console.warn("VMAPS register has not been initialized in this savefile. Cancelling the current operation.");
      return false;
    }
  }

  if ($gameTemp.vmapsData().processing) {
    console.warn("The previous virtual map is still being processed. Please give the interpreter a couple frames before attempting the same operation again.");
    return false;
  }

  if (templateMapId <= 0) {
    console.warn("No valid mapId was given for the template map.");
    return false;
  }
  $gameTemp.vmapsData().meta = meta;
  $gameTemp.vmapsData().displayName = displayName;
  $gameTemp.vmapsData().processing = true;
  DataManager.ST_loadMapData(templateMapId); // <- since this operation is asyncronous, we need to actually let it complete and continue later 
};

Game_System.prototype.storeVirtual_loaded = function(mapData) {
  let tempMapCopy =  JsonEx.parse(JsonEx.stringify(mapData));
  //console.log(tempMapCopy);
  tempMapCopy.isVirtual = true;
  tempMapCopy.registerIdx = $VMAPS.length;
  tempMapCopy.vmapId = $VMAPS.length + ST.VMAPS.startingId;
  tempMapCopy.note = $gameTemp.vmapsData().meta;
  tempMapCopy.displayName = $gameTemp.vmapsData().displayName;
  tempMapCopy.userId = $gameTemp.vmapsData().userId;
  const outputVar = $gameTemp.vmapsData().outputVarId;
  if (outputVar > 0) {$gameVariables.setValue(outputVar, tempMapCopy.vmapId);};
  if ($gameTemp.vmapsData().autoBGM != "" && $gameTemp.vmapsData().autoBGM.toLowerCase() != "none") {
    tempMapCopy.autoplayBgm = true;
    tempMapCopy.bgm.name = $gameTemp.vmapsData().autoBGM;
  } else if ($gameTemp.vmapsData().autoBGS.toLowerCase() == "none") {
    tempMapCopy.autoplayBgm = true;
    tempMapCopy.bgm.name = "";
  }
  if ($gameTemp.vmapsData().autoBGS != "" && $gameTemp.vmapsData().autoBGS.toLowerCase() != "none") {
    tempMapCopy.autoplayBgs = true;
    tempMapCopy.bgs.name = $gameTemp.vmapsData().autoBGS;
  } else if ( $gameTemp.vmapsData().autoBGS.toLowerCase() == "none") {
    tempMapCopy.autoplayBgs = true;
    tempMapCopy.bgs.name = "";
  }
  this._vmaps._register.push(tempMapCopy);
  $gameTemp.vmapsData().processing = false;
}

DataManager.ST_loadMapData = function(mapId) {
  if (mapId > 0) {
    if (mapId >= ST.VMAPS.startingId) {
      const object = $gameSystem._vmaps.findMap(mapId);
      if (this.isMapObject(object)) {
        this.extractMetadata(object);
        this.extractArrayMetadata(object.events);
      } else {
        this.makeEmptyMap();
      }
    }
    const filename = "Map%1.json".format(mapId.padZero(3));
    this.ST_loadDataFile("$gameTemp._vmaps._temp.mapData", filename);
  } else {
      this.makeEmptyMap();
  }
};

DataManager.ST_loadDataFile = function(name, src) {
  const xhr = new XMLHttpRequest();
  const url = "data/" + src;
  window[name] = null;
  xhr.open("GET", url);
  xhr.overrideMimeType("application/json");
  xhr.onload = () => this.ST_onXhrLoad(xhr, name, src, url);
  xhr.onerror = () => this.onXhrError(name, src, url);
  xhr.send();
};

DataManager.ST_onXhrLoad = function(xhr, name, src, url) {
  if (xhr.status < 400) {
      window[name] = JSON.parse(xhr.responseText);
      this.ST_onLoad(window[name]);
  } else {
      this.onXhrError(name, src, url);
  }
};

DataManager.ST_onLoad = function(object) {
  if (this.isMapObject(object)) {
      this.extractMetadata(object);
      this.extractArrayMetadata(object.events);
      //console.log("loaded map data:", object);
      $gameSystem.storeVirtual_loaded(object);
  } else {
      console.log("Tried to load non-map data. Oops.");
  }
};


// this is needed because otherwise the game would look for a datafile that isn't there.
const _ST_DataManager_loadMapData = DataManager.loadMapData;
DataManager.loadMapData = function(mapId) {
  if (mapId >= ST.VMAPS.startingId) {
    //console.log("Looking up vmap data...");
    const object = $gameSystem._vmaps.findMap(mapId);
    if (this.isMapObject(object)) {
      this.extractMetadata(object);
      this.extractArrayMetadata(object.events);
      //console.log("loaded map data:", object);
      $dataMap = object;
    }
  } else {
    _ST_DataManager_loadMapData.apply(this, arguments);
  }
};