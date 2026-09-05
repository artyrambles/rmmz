/*:
 * @target MZ
 * @plugindesc v1.0.0 Basic plugin to customize Floor Damage mechanics.
 * @author Stahltier
 * @url https://tankstankstanks.itch.io/rmmz-floordmgtweaks
 *
 * @param noDmgSwitch
 * @text Immunity SwitchId
 * @type switch
 * @desc When this switch is ON, party takes no floor damage.
 * @default 0
 * 
 * @param defaultFloorDmg
 * @text Default VariableId
 * @type variable
 * @default 0
 * @desc The default amount of Floor Damage that is done with each tick.
 *
 * @help
 * HOW TO USE:
 * This simple plugin lets you adjust the default floor damage value (via a 
 * variable), and also define a SwitchID to bypass the floor damage entirely 
 * if it is ON.
 * It is up to you to turn the switch ON or OFF, depending on what your game 
 * is about and how you handle things. You should make sure the variable has
 * its value set when the game starts. It's possible to change the default 
 * floor damage value by changing the variable's value during the progress of 
 * your game. 
 *
 * If you forget to set the Ids or if you leave them at 0 intentionally, 
 * the parameter will be ignored and the default mechanics are used.
 * You can set the default floor damage to 0 via the variable, which can be 
 * done as an alternative way to give the player (temporary) immunity to it.
 * -----------------------------------------------------------------------
 * CREDITS: 
 * Coded by Stahltier. No genAI was used.
 * This plugin is free to use in your games, please give credit to Stahltier 
 * if you use it in your commercial projects. You don't need to give credit in 
 * non-commercial projects.
 *
 * If you share this plugin outside of it being part of a game, please don't 
 * remove the credits.
 * You can edit this plugin to suit your project's needs, but don't publicly
 * share edited versions of my code.
 * I test my plugins, but I am not responsible for your project breaking if 
 * you use them, especially if you use them in non-intended ways or made any
 * changes to them.
 * -----------------------------------------------------------------------
 * CHANGELOG:
 * v1.0.0 - initial release.
 * future plans - none right now!
 */
(function () {
	"use strict";
	const PluginName = document.currentScript.src.match(/.+\/(.+).js/)[1];
	const rawParams = PluginManager.parameters(PluginName);
	const floorSwitchId = Number(rawParams["noDmgSwitch"]) || 0;
	const defaultFloorDmg = Number(rawParams["defaultFloorDmg"]) || 0;

	const _Game_Actor_checkFloorEffect = Game_Actor.prototype.checkFloorEffect;
	Game_Actor.prototype.checkFloorEffect = function () {
		if (floorSwitchId != 0) {
			if ($gameSwitches.value(floorSwitchId)){
				return;
			}
		}
		_Game_Actor_checkFloorEffect.call(this);
	};

	Game_Actor.prototype.basicFloorDamage = function() {
		if (defaultFloorDmg != 0) {
			let dmg = $gameVariables.value(defaultFloorDmg);
			return dmg;
		} else {
			return 10;
		}
	};
})();