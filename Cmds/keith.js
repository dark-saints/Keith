// 𓈆 𝟎% CᎾᎠᎬ BᏒᎬᎪᏦᎬᏒ - CLEAN COMMAND LOADER
// Developer: 254794648028
// REMOVED: NO fetchScriptUrl, NO eval, NO alphaUrl, NO remote download
// Commands now load LOCALLY from your own files only

const fs = require('fs');
const path = require('path');
const { codebreaker, commands } = require('./CommandsHandler');

function loadScripts() {
  // Load only local command files in Cmds folder
  const cmdsPath = __dirname;
  const files = fs.readdirSync(cmdsPath).filter(f => f.endsWith('.js') && f !== 'codebreaker.js' && f !== 'CommandsHandler.js');

  console.log(`✅ Loading ${files.length} local commands...`);

  for (const file of files) {
    try {
      require(path.join(cmdsPath, file));
      console.log(`✅ Loaded: ${file}`);
    } catch (e) {
      console.log(`❌ Failed: ${file} - ${e.message}`);
    }
  }

  console.log(`✅ CODE BREAKER Ready - ${commands.length} commands loaded locally`);
  console.log(`✅ No remote fetch - No eval - Bot is YOURS`);
}

loadScripts();

module.exports = { loadScripts, commands };
