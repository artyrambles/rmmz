/*:
 * @target MZ
 * @plugindesc [0.0.1] Lets you set a default font for the game's name box windows
 * @author Stahltier
 * @orderBefore VisuMZ_0_MessageCore
 * @url https://github.com/artyrambles/rmmz
 *
 * @param nameBoxFontName
 * @text Defalt Font Name
 * @desc Choose a font here to be used in the name boxes. Must be set up with VisuMZ_MessageCore custom fonts.
 * @type string
 * @default
 * 
 * @param nameBoxColor
 * @text Defalt Name Color
 * @desc Choose a default name color from the windowskin.
 * @type color
 * @default 0
 * 
 * @param largerNameText
 * @text Larger text?
 * @desc Make the name text larger than normal?
 * @type boolean
 * @on Yes
 * @off No
 * @default false
 *
 * @help
 * ST_NameBoxFont
 *
 * Lets you set a default font for the game's name box windows as well
 * as some other minor tweaks to that window.
 * I made this plugin for my own projects, but feel free to use it in
 * yours if you find it convenient.
 *
 * Usage:
 *   Type the font name of the custom font you set up in VisuMZ_0_MessageCore 
 *   in the plugin parameter.
 *   This font will be applied to each name box window by default, by 
 *   the "\FontChange<x>" message code being added before the actual text 
 *   in the name box.
 * 
 *   There's also plugin parameters for choosing a default namebox color in a
 *   more developer-friendly way than in VisuMZ's MessageCore, as well as a 
 *   simple font size enlarger if your font is kinda small compared to the
 *   default ones.
 * 
 * Installation:
 *   IMPORTANT! This plugin needs VisuMZ_0_MessageCore to work, but you need
 *   to order my plugin ABOVE VisuMZ's. I am completely overwriting the 
 *   function that controls the redrawing of the Window_NameBox, so any 
 *   other plugin that aliases it needs to go AFTER mine.
 */

(() => {
  "use strict";

  const PLUGIN_NAME = "ST_NameBoxFont";

  const parameters = PluginManager.parameters(PLUGIN_NAME);
  const param = {
    nameBoxFontName: parameters["nameBoxFontName"] || "Default",
    nameBoxColor: parameters["nameBoxColor"] || "0",
    largerNameText: parameters["largerNameText"] == "true",
  };

  const _alias = Window_NameBox.prototype.refresh;
  Window_NameBox.prototype.refresh = function() {
    let inject = "\\FontChange<"+ param.nameBoxFontName +">\\C["+ param.nameBoxColor +"]";
    let inject_post = "\\ResetFont";
    let inject_fs = param.largerNameText ? "\\FS[24]" : "";
    let inject_post_fs = param.largerNameText ? "\\}" : "";
    //_alias.call(this);
    const rect = this.baseTextRect();
    this.contents.clear();
    let oldPadding = this.innerWidth;
    if (param.largerNameText) {
      this.drawTextEx(inject_fs + inject + this._name + inject_post + inject_post_fs, rect.x, rect.y, rect.width + 60);
    } else {
      this.drawTextEx(inject_fs + inject + this._name + inject_post + inject_post_fs, rect.x, rect.y, rect.width);
    }
  };

  const _Window_NameBox_windowWidth = Window_NameBox.prototype.windowWidth; 
  Window_NameBox.prototype.windowWidth = function () {
        if (this._name) {
          const cleanName = (this._name) + "a";
          const textWidth = this.textSizeEx(cleanName).width;
          const padding = this.padding + this.itemPadding();
          const width = Math.ceil(textWidth) + padding * 2;
          return Math.min(width, Graphics.boxWidth);
        } else {
          return _Window_NameBox_windowWidth.call(this);  
        }
  };

})();
