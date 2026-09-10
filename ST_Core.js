/*:
 * @target MZ
 * @plugindesc [v1.1.0] Contains helper functions and constants that my other plugins use.
 * @base PluginCommonBase
 * @author Stahltier
 * @url https://tankstankstanks.itch.io/
 * @help ST_Core.js
 *
 * This plugin provides helper functionality to other plugins
 * as well as some utility functionality for MZ developers.
 * Make sure to put this plugin above other ST_ plugins.
 *
 * If you are a plugin developer, feel free to use its helpers 
 * for your own plugins, but don't redistribute this Core plugin 
 * and instead direct people to my itch.io page where they can 
 * download it if yours depends on it.
 * 
 * This requires PluginCommonBase.js to function.
 * 
 * ============= UTILITY JS SCRIPT CALLS =============
 * 
 * - ST.Core.helpers.DIRS{} = integer
 * -- contains shortcuts for character sprite directions, aka:
 * -- ST.Core.helpers.DOWN
 * -- ST.Core.helpers.UP
 * -- ST.Core.helpers.LEFT
 * -- ST.Core.helpers.RIGHT
 * -- each of these returns an integer number, for use with other
 * -- scripts when like me you can never remember these magic numbers.
 * 
 * - ST.Core.helpers.CompareArrays(array1, array2) = boolean
 * -- checks if two arrays are identical by turning them into strings
 * 
 * - ST.Core.helpers.CompareCoordsArray([x,y], [[x,y],...]) = boolean
 * -- checks if an array containing an X and Y value can be matched to
 * -- an X and Y coordinate in an array of such coordinates.
 * -- example: you have the map position [5,14] and an array of "allowed"
 * -- coordinates like [[6,10],[18,0],[5,11]] this would return FALSE.
 * -- if you instead had something like [[6,10],[5,14],[5,11]] this
 * -- would return TRUE. it only finds the first match, so if the coordinates
 * -- appear in the list of coordinates multiple times, it doesn't matter and
 * -- the return value is still "just" TRUE.
 * 
 * ============= PLUGIN PARAMETERS =============
 * 
 * - Disable TouchUI
 * -- Will turn off the TouchUI setting by default. May interact poorly
 * -- with other plugins that do the same thing, so leave this turned OFF
 * -- if you have other plugins that do this or something similar.
 * 
 * - Menu Disable Switch
 * -- Define a Game Switch that when ON will disable the player's ability
 * -- to open the menu at all. This intercepts at the isMenuEnabled()
 * -- of the Scene_Map and so is extremely reliable. It overrides the
 * -- function in a way that shouldn't interfere with other plugins.
 * 
 * - Debug Mode
 * -- By accessing ST.Core.debugMode some of my plugins show additional
 * -- debug messages if this is ON.
 * 
 * ============= PLUGIN COMMANDS =============
 * 
 * - ActorID into Variable
 * -- Stores an actor's ID into a variable for easy access.
 *
 * - PartyID into Variable
 * -- Same thing as above but going by party position instead.
 * 
 * - Randomize Switch Value
 * -- Give a Game Switch and have its value randomly turned ON of OFF
 * -- when you use this Plugin Command.
 * 
 * - Toggle Switch Value
 * -- The same as above but instead the value gets flipped from ON to OFF
 * -- or OFF to ON.
 * 
 * ============= UTILITY FUNCTIONS =============
 * These are some low-level global functions that complement the existing
 * Javascript library with convenient shortcut functions.
 * 
 * - Array.sample()
 * -- Picks a random element from a given array.
 * 
 * - getRandomInt(number max)
 * -- Does what it says on the tin, exclusive of 0 to the maximum you pass in.
 * 
 * - getRandomIntInclusive(number min, number max)
 * -- Instead gets a random number including the minimum and maximum you pass in.
 * 
 * - normalRandomInt(min, max, mean, stdDev)
 * -- Gives you a weighted random integer. The mean value is the number you want the
 * -- result to be biased towards, and the stdDev is the "power" of the bias, aka
 * -- the higher this value, the more the result is allowed to spread out from the mean.
 * -- For people who know math (which isn't me), this is basically a bell curve formula.
 * -- min and max value are inclusive here!
 * 
 * ============= CHANGELOG =============
 * - v1.0.0: initial release
 * - v1.0.1: compatibility improvement for TouchUI, better documentation
 * - v1.1.0: lots of extra functionality and documentation
 *
 * @param QoLSettings
 * @text -- QoL Settings
 * @type string
 *
 * @param disableTouchUIDefault
 * @text Disable TouchUI
 * @desc Disable the TouchUI by default at game start? Set to false if another plugin already does it.
 * @parent QoLSettings
 * @type boolean
 * @default true
 * 
* @param menuDisableSwitch
* @text Menu Disable Switch
* @desc When this is on, menu won't open normally. Takes \s[x] as argument, too.
* @type switch
* @default 0
 *
 * @param debugMode
 * @text Debug Mode
 * @desc For developers, show additional debug messages in this and dependent plugins.
 * @type boolean
 * @default false
 * 
 * @command ActorIdIntoVariable
 * @text ActorID into Variable
 * @desc Store an actor's ID into a variable for easy access.
 * @arg targetActor
 * @text Choose Actor...
 * @type actor
 * @default 0
 * @arg targetVariable
 * @text Choose Variable...
 * @type variable
 * @default 0
 * 
 * @command PartyIdIntoVariable
 * @text PartyID into Variable
 * @desc Store an actor's ID into a variable for easy access by choosing a party member.
 * @arg targetActor
 * @text Choose party slot...
 * @desc Choose the party slot of the desired actor. Start at 1!
 * @type number
 * @default 1
 * @arg targetVariable
 * @text Choose Variable...
 * @type variable
 * @default 0
 *
 * @command RandomizeSwitchValue
 * @text Randomize Switch
 * @desc Randomize the value of a given switch.
 * @arg switchId
 * @text Choose Switch
 * @type switch
 * @desc Randomize the value of this given switch. Takes \s[x] as argument, too.
 * 
 * @command ToggleSwitch
 * @text Toggle Switch
 * @desc Flips a Switch's current value to the opposite.
 * @arg switchId
 * @text Choose Switch
 * @type switch
 * @desc Flip the value of the Switch to opposite. Takes \s[x] as argument, too.
 * 
 */

var ST = ST || {};
ST.Core = ST.Core || (function (exports) {
	'use strict';
	
	// plugin parameters and commands
	const pluginName = 'ST_Core';
    const parameters = PluginManager.parameters(pluginName);
	
	// plugin params parsing
	const debugMode = String(parameters["debugMode"]) == "true";
	const disableTouchUIDefault = String(parameters["disableTouchUIDefault"]) == "true";
	const menuDisableSwitch = Number(parameters["menuDisableSwitch"]) || 0;

	PluginManager.registerCommand(pluginName, 'ActorIdIntoVariable', args => {
		const variableId = Number(args.targetVariable || 0);
		const actorId = Number(args.targetActor || 0);
    $gameVariables.setValue(variableId, actorId);
  });

	/* alias template for copy-paste
	const _ClassName_methodName = ClassName.prototype.methodName;
	ClassName.prototype.methodName = function(arg1) {
		// Code before original
		_ClassName_methodName.call(this, arg1);
		// Code after original
	};
	*/
	
	const _DataManager_setupNewGame = DataManager.setupNewGame;
	DataManager.setupNewGame = function() {
		_DataManager_setupNewGame.call(this);
		if (disableTouchUIDefault) { 
			ConfigManager.touchUI = false;
		}
	};
	
	// exported methods and constants
	
	const DIRS =  {
		DOWN: 2,
		LEFT: 4,
		RIGHT: 6,
		UP: 8,
	};
	
	const CompareArrays =  function(inArray, compareArray) {
		// compare two arrays by turning them into strings
		if (debugMode) {console.log("["+ pluginName +"] Comparing...",inArray,"to...",compareArray);}
		return JSON.stringify(inArray) === JSON.stringify(compareArray);
	};
	
	const CompareCoordsArray = function(inCoordsArray, compareArray) {
		// send in an array of X,Y and see if it exists inside an array of X,Y coords arrays.
		// only finds the first match!
		for (var i = 0; i < compareArray.length; i++) {
			if (this.CompareArrays(inCoordsArray, compareArray[i])) {
				if (debugMode) {console.log("["+ pluginName +"] Found matching coords at idx: ",i);}
				return true;
			}
		}
		if (debugMode) {console.log("["+ pluginName +"] Found no matching coords.");}
		return false;
	};

	const MergeArrays = function (array1, array2) {
    let arrayMerge = array1.concat(array2)
    return arrayMerge.filter( (item, index) => arrayMerge.indexOf(item) == index);
	};

	
	const AddPropertyToObject = function(baseObject, newProperty) {
		// expects an object and adds it to another object as a new property.
		if (!baseObject) {console.error("["+ pluginName +"] No base object was supplied to add new property to.");}
		const baseObjectType = baseObject.constructor.name; // not used for anything right now
		if (debugMode) {console.log("["+ pluginName +"] Constructor of the object: ",baseObjectType);};
		const propName = newProperty._fieldName;
		const propType = newProperty._fieldType;
		baseObject[propName] = function() {return this["_"+propName];};
		baseObject["_"+propName] = newProperty._defaultValue;
	}

	PluginManagerEx.registerCommand(document.currentScript, "RandomizeSwitchValue", args => {
			$gameSwitches.setValue(args.switchId, [true,false].sample());
			if (debugMode) {console.log("[ST_Core] Set switch's values to:", $gameSwitches.value(args.switchId));}
	});

	PluginManagerEx.registerCommand(document.currentScript, "ToggleSwitch", args => {
			$gameSwitches.setValue(args.switchId, !$gameSwitches.value(args.switchId));
			if (debugMode) {console.log("[ST_Core] Set switch's values to:", $gameSwitches.value(args.switchId));}
	});

	Game_Event.prototype.changePageGraphic = function(pageIndex, newFilename, newIndex) {
    const page = this.event().pages[pageIndex - 1];
		console.log(page);
		const image = page.image;
		image.characterName = newFilename;
		image.characterIndex = newIndex;
		image.tileId = 0;
	};
	
	exports.pluginName = pluginName;
	exports.debugMode = debugMode;
	exports.menuDisableSwitch = menuDisableSwitch;
	exports.helpers = {
		dirs : {
				down: 2,
				left: 4,
				right: 6,
				up: 8,
			},
		DIRS: DIRS,
		CompareArrays : CompareArrays,
		CompareCoordsArray : CompareCoordsArray,
		AddPropertyToObject : AddPropertyToObject,
		MergeArrays: MergeArrays,
	};
	
	return exports;
})({});

// a new object class to provide a template for new properties
function PropertyObject(fieldName, defaultValue, fieldType = "object") {
	this.initialize.apply(this, arguments);
}

PropertyObject.prototype.initialize = function() {
	this.initFields();
};

PropertyObject.prototype.initFields = function() {
	this._fieldName = "property";
	this._fieldType = "number"; // can also be string, boolean, array, or object
	this._defaultValue = 0;
};

PropertyObject.prototype.setup = function(fieldName, defaultValue, fieldType = "object") {
	this._fieldName = fieldName;
	this._fieldType = fieldType;
	this._defaultValue = defaultValue;
};

// new functionality for Arrays
Array.prototype.sample = function(){
  return this[Math.floor(Math.random()*this.length)];
}

// new random int functions
function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function getRandomIntInclusive(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled); // The maximum is inclusive and the minimum is inclusive
}

function normalRandomInt(min = 1, max = 80, mean = 14, stdDev = 5) {
  // this is some math magic creating a very biased bell curve
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();

  const num = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);

  // Scale to mean + stdDev
  let value = mean + stdDev * num;

  // Clamp to range
  value = Math.max(min, Math.min(max, value));

  return Math.round(value);
}

// disable main menu access if switch is ON
ST_Core_is_Menu_Enabled = Scene_Map.prototype.isMenuEnabled;
Scene_Map.prototype.isMenuEnabled = function() {
	return ST_Core_is_Menu_Enabled.call(this) && !ST.Core.menuDisableSwitch;
};
