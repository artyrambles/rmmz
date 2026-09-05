/*:
 * @author Stahltier
 * @plugindesc v1.1.0 Change "dim" window opacity.
 * @target MZ
 * @url https://tankstankstanks.itch.io/rmmz-dimmedwindow-plugin
 * @help
 * 
 * DESCRIPTION:
 * Control opacity of dimmed windows, it can help giving your game a retro
 * look or just give you full control over the opacity of the gradient.
 * -----------------------------------------------------------------------
 * HOW TO USE:
 * Put this at the end of your plugin list as it overwrites the default 
 * functions from rmmz_managers.js, if it's not working while higher up on 
 * the plugin list!
 *
 * Note that the dim window always covers the entire width of the screen.
 * This is especially relevant if you use it together with Visustella's 
 * Message Core for example, which gives you the <Auto> tag - it won't
 * resize a dimmed window and my plugin doesn't change that.
 * The opacity values must be between 0.0 and 1.0, with 0 being fully
 * transparent and 1 being fully opaque.
 *
 * If you change the opacity via the provided "Change" Plugin Command, it 
 * will override your plugin parameter settings. Use the "Reset" Plugin 
 * Command to change them back to what you set in the plugin parameters.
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
 * v1.1.0 - fixed oversight with variable scope
 * v1.0.0 - initial release.
 * future plans - none right now!
 *
 * @param Color1 Opacity
 * @desc Opacity of the dimmed window content.
 * @type number
 * @decimals 1
 * @default 0.6
 * @min 0
 * @max 1
 *
 * @param Color2 Opacity
 * @desc Opacity of gradient on top and bottom of the window content.
 * @type number
 * @decimals 1
 * @default 0.0
 * @min 0
 * @max 1
 *
 * @command changeDimOpacity
 * @text Change Dimmed Window Opacity
 * @desc Change the dimmed window opacity. This change sticks around until you reset it.
 * @arg opac1
 * @type number
 * @decimals 1
 * @default 1.0
 * @min 0
 * @max 1
 * @text Color1 Opacity
 * @desc Opacity of the dimmed window content.
 * @arg opac2
 * @default 1.0
 * @min 0
 * @max 1
 * @type number
 * @decimals 1
 * @text Color2 Opacity
 * @desc Opacity of gradient on top and bottom of the window content.
 *
 * @command resetDimOpacity
 * @text Reset Dimmed Window Opacity
 * @desc Change the dimmed window's opacities back to your plugin parameters.
 */
(function () {
	"use strict";
	const PluginName = document.currentScript.src.match(/.+\/(.+).js/)[1];
	const rawParams = PluginManager.parameters(PluginName);
	const OP1 = rawParams["Color1 Opacity"];
	const OP2 = rawParams["Color2 Opacity"];
	let OP1_actual = OP1;
	let OP2_actual = OP2;

	// first plugin command (change)
	PluginManager.registerCommand(PluginName, 'changeDimOpacity', (args) => {
		OP1_actual = args.opac1;
		OP2_actual = args.opac2;
	});
	// second plugin command (reset)
	PluginManager.registerCommand(PluginName, 'resetDimOpacity', () => {
		OP1_actual = OP1;
		OP2_actual = OP2;
	});

	ColorManager.dimColor1 = function() {
		return "rgba(0, 0, 0, "+ OP1_actual +")";
	};

	ColorManager.dimColor2 = function() {
		return "rgba(0, 0, 0, "+ OP2_actual +")";
	};
})();