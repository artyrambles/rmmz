/*:
* @target MZ
* @plugindesc [v1.1.1] Provides dynamic text snippets.
* @author Stahltier
* @base PluginCommonBase
* @url https://tankstankstanks.itch.io/rmmz-message-snippets
*
* @param messageSnippets
* @text Snippet Collection
* @desc Define your message snippets here.
* @type struct<MessageSnippet>[]
* @default []
* 
* @param regexSymbol
* @text Replacement Symbol
* @desc Define a symbol that will surround your placeholders.
* @type string
* @default $
*
* @command parseSnippet
* @text Parse Snippet
* @desc Create a dynamic text snippet and save it to a variable.
* 
* @arg snippetChoice
* @text Choose Snippet...
* @desc Pick a snippet from the ones you've defined.
* @type select
* @default none
* @option none
* @value none
* @option Example Snippet (4 vars)
* @value example_4
*
* @arg inputVariables
* @text IN Variables
* @type variable[]
* @default []
* @desc Specify all the variables that contain input for this snippet.
* 
* @arg outputVariable
* @text OUT Variable
* @type variable
* @default 0
* @desc The plugin will store the final Text Body inside this variable.
* 
* @command parseSnippetVariants
* @text Parse Snippet (With Variants)
* @desc Create a dynamic text snippet and save it to a variable.
* 
* @arg snippetChoice
* @text Choose Snippet...
* @desc Pick a snippet from the ones you've defined.
* @type select
* @default none
* @option none
* @value none
* @option Example Snippet (4 vars)
* @value example_4
* 
* @arg snippetVariant
* @text Choose Variant...
* @type number
* @min 1
* @decimals 0
* @default 1
* @desc Choose a variant of the text snippet (if it has variants). Starts counting at 1. Can type \v[n] instead (see help).
*
* @arg inputVariables
* @text IN Variables
* @type variable[]
* @default
* @desc Specify all the variables that contain input for this snippet.
* 
* @arg outputVariable
* @text OUT Variable
* @type variable
* @default 0
* @desc The plugin will store the final Text Body inside this variable.
*
* @help
* ST_MessageSnippets.js
*
* Provides plugin commands to fill variables with dynamic text snippets.
* Do not change the filename or nothing will work.
*
* ATTENTION =============================================================
*   Since version 1.1.0, this plugin requires PluginCommonBase.js to be
*   added to your project and placed above this one in the plugin list.
*   It is an official free plugin that should be included with new projects 
*   you create. You should only have to simply add and enable it in the plugin
*   manager as it should already exist in your project files.
*   If for some reason you can't find it, try this guide:
*   https://steamcommunity.com/sharedfiles/filedetails/?id=3010550796
*
* USAGE =================================================================
*  1. Make sure PluginCommonBase.js is enabled.
*  2. Enable the plugin in Plugin Manager.
*  3. Define snippets that will contain placeholders.
*  4. Use plugin command from the Event Editor.
*  5. Make sure the same amount of variables are passed into the command
*   as the snippet contains placeholders. The placeholders must be in
*   the same order as the variables, their numbering only is a reminder
*   for you to not mix them up.
*  6. Use the output variable in your Show Message events using the
*   default message box text codes (\V[n]).
* 
* A snippet's Text Body could look like this:
*    Type something here, and use placeholders like $1$ and $2$ and 
*    so on to insert IN Values.
* 
* This means you want to replace the two placeholders with the content
* of a variable each.
* Look at the Snippet Collection and create a new snippet or try the
* included example snippet.
* Give the snippet an ID, for example my_snippet.
* 
* Now define at least two variables and give them values.
* If your snippet has fewer or more placeholders, you should
* have the same amount of variables ready for the Plugin Command.
* (You can give text values to variables via Event Commends by
* choosing the Script option and writing your desired text inside
* quotation marks in that text field. Try to keep text like that
* reasonably short, as variables aren't meant to hold a lot of text.
* It's better to split it up across multiple variables than risk a
* too long variable getting truncated. See screenshots on itch.io
* page for a visual guide!)
* For my test example, I gave the first variable the value "hello"
* and the second one the value "world".
* 
* Now you can use the Plugin Command that comes with this plugin.
* Choose the correct snippet ID, in this case you would pick my_snippet
* and also add the two variables you just defined and gave values to in
* the "IN Variables" command argument.
* 
* Finally, pick a variable as the "OUT Variable" - the plugin will put
* the final text with all the placeholders already replaced with the
* final text in there.
* 
* If you are using v1.1.0 and above of this plugin, snippet variants
* are supported in the new plugin command "Parse Snippet (With Variants)"
* but you can still use the old plugin command if there is only one
* variant in the snippet you made.
* This field supports either picking the variable directly, or using
* another variable's value by right-clicking and choosing "Edit as Text",
* then typing something like \v[4], for example if you want Variable 4
* to decide which variant of the snippet to use. 
* 
* You can then use the \V[n] text code inside a Show Text command for
* example to use this final text. So, if you picked variable 2 as your
* "OUT Variable", you would put \V[2] inside the Show Text command.
* The number is the same number that is displayed when you choose 
* the variable in the plugin command or when you use it in your event 
* commands.
* Playtest and check if the message is being displayed correctly.
* If you picked the same variable values as I did for this guide,
* you should now see the following text being shown in the message:
*    Type something here, and use placeholders like hello and world
*    and so on to insert IN Values.
* 
* PLUGIN PARAMETERS =====================================================
* "Snippet Collection"
*  This is where you define the data of your snippets. Each snippet needs
*  a unique "name" (their ID) and some text that contains placeholders.
*  Try to avoid special symbolds or spaces in your snippet IDs.
*  Each placeholder should have the Replacement Symbols surrounding a number.
*  The plugin looks for placeholders with numbers made up of up to two digits.
*  You probably shouldn't try to stuff even close to 99 placeholders into
*  a single snippet. Instead, split it up into multiple snippets and simply
*  output more than one variable in your Show Text event command.
* 
*  Snippet text doesn't automatically wrap, so you should make sure that
*  it either doesn't spill out of the message box or use some wordwrapping
*  plugins to take care of it. Remember that your text will become longer
*  once the placeholders have their actual value.
* 
*  Since version 1.1.0, you can add multiple text entries to each snippet.
*  In this case, you can choose which variant to use when calling the new
*  plugin command. This could be useful for evolving relationships with an 
*  NPC leading to different variants of the same conversation snippet, or 
*  using different attitudes or tones for NPC/narration text, or a very 
*  simplistic ad-hoc translation system.
*  Maybe you have a daytime variable that goes from 1 to 4 and your event
*  should have a different greeting for each daytime.
*  For backwards compatibility, I didn't change the old plugin command and
*  instead added a new one for choosing a variant of the snippet text. The
*  old plugin command works as it used to, automatically choosing the first
*  variant of the text snippet for convenience if there's more than one.
* 
* "Replacement Symbol"
*  If the default Replacement Symbol is causing conflicts with other
*  plugins, you can change it. It should be a single symbol that doesn't
*  normally come up in your texts.
* 
* JAVASCRIPT DEVS ======================================================
* Feel free to edit the arg options of snippetChoice to add your
* custom defined snippetIds to the plugin command for easy access.
* 
* TERMS OF USE =========================================================
* This plugin is free to use for commercial and non-commercial projects.
* Commercial projects must credit me (Stahltier).
* Do not redistribute edited versions of it.
* 
* No generative AI was used to write this code.
* Do not use this code to train generative AI. Use your brain and learn
* how to write it yourself. If I can do it as a blue collar worker with
* no formal education in programming and dyscalculia, so can you.
*  
* CHANGELOG
* v1.0.0: plugin was created!
* v1.1.0: added variants, restructured code, added new plugin command
* v1.1.1: added failsafe if there's more variables than placeholders
* 
*/

/*~struct~MessageSnippet:
*
* @param snippetId
* @text Snippet ID
* @type string
* @default my_snippet
* @desc Give the snippet a unique ID to call it by.
* 
* @param textBody
* @text Text Body
* @type multiline_string[]
* @default ["Type something here, and use placeholders like $1$ and $2$ and so on to insert IN Values.", "This is a variant of the text that puts $2$ and $1$ in the wrong order, which doesn't matter."]
* @desc The actual message text that will be saved to the OUT Variable. Add multiple entries to create variants.
 */

(() => {
  "use strict";

  const PLUGIN_NAME = "ST_MessageSnippets";

  const parameters = PluginManager.parameters(PLUGIN_NAME);
  const regex_sym = String(parameters["regexSymbol"]);
  const raw_snippets = parameters["messageSnippets"];
  
  let snippetData;
  try {
    snippetData = JSON.parse(raw_snippets|| '[]');
  } catch (e) {
    console.error(`[${PLUGIN_NAME}]  Error parsing array parameter ` + "messageSnippets");
    snippetData = [];
  }
  const snippetDataParsed = snippetData.map(json => {
    try { 
      let parsedjson = JSON.parse(json)
      parsedjson["snippetId"] = String(parsedjson["snippetId"]);
      parsedjson["textBody"] = JSON.parse(parsedjson["textBody"]);
      return parsedjson;
    } catch(e) { return {}; }
  });

  PluginManagerEx.registerCommand(document.currentScript, "parseSnippet", args => {
    const inputVars = args.inputVariables || 0;
    const useInput = inputVars != 0 && Array.isArray(inputVars); // failsafe added in v1.1.1
    const snippetIdIn = args.snippetChoice;
    ST_MessageSnippets.ParseSnippet(snippetIdIn, useInput, inputVars, args.outputVariable);
  });

  PluginManagerEx.registerCommand(document.currentScript, "parseSnippetVariants", args => {
    const inputVars = args.inputVariables || 0;
    const useInput = inputVars != 0 && Array.isArray(inputVars); // failsafe added in v1.1.1
    const snippetIdIn = args.snippetChoice;
    ST_MessageSnippets.ParseSnippet(snippetIdIn, useInput, inputVars, args.outputVariable, args.snippetVariant);
  });

  const parseSnippet = function(snippetIdIn, useInput, inputVars, outputVariable, snippetVariant = 0) {
    if (!snippetIdIn || snippetIdIn == "") {
      console.error(`[${PLUGIN_NAME}] No snippet Id was given in the plugin command!`);
      return;
    }
    //console.log(snippetIdIn);
    let foundSnippet = ST_MessageSnippets.FindSnippet(snippetIdIn);

    if (!foundSnippet) {
      console.error(`[${PLUGIN_NAME}] No snippet was defined that matches the given Id in the plugin command!`);
      return;
    }
    const outputVar = outputVariable || 0;
    if (outputVar == 0) {
      console.error(`[${PLUGIN_NAME}] No output variable was defined in plugin command!`);
      return;
    }

    let final_output = foundSnippet.textBody[Number(snippetVariant)];
    //console.log(foundSnippet);
    if (!final_output) {
      // emergency exit
      return;
    }
    let regex_base = new RegExp("(["+ regex_sym +"]\\d{1,}["+ regex_sym +"])", "gi");
    let replace_matches = [];
    replace_matches = final_output.match(regex_base); 
    if (useInput && replace_matches != null) {
      if (replace_matches.length > 0) {
        replace_matches.forEach((mtch, idx) => {
          if (inputVars.length <= idx) { // failsafe added in v1.1.1
            // more input variables than matches found, stop replacing here!
            return;
          }
          //console.log($gameVariables.value(Number(inputVars[idx])), mtch);
          final_output = final_output.replace(mtch, $gameVariables.value(Number(inputVars[idx])));
        });
      }
    }
    //console.log(final_output);
    $gameVariables.setValue(outputVar, final_output);
  }

  window.ST_MessageSnippets = {
    SnippetData : snippetDataParsed,
    ParseSnippet: parseSnippet,
    FindSnippet : (snippetIdIn) => {
      let foundSnippet = {};
      ST_MessageSnippets.SnippetData.forEach(snippet => {
        if (snippet.snippetId == snippetIdIn) {
          foundSnippet = snippet;
        }
      });
      return foundSnippet;
    }
  };

})();
