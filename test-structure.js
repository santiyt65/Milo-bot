/**
 * Test básico de estructura - Verifica que todos los módulos se cargan
 * Uso: node test-structure.js
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Iniciando pruebas de estructura...\n');

let passed = 0;
let failed = 0;

function testFile(filePath, name) {
  try {
    if (fs.existsSync(filePath)) {
      console.log(`✅ ${name}`);
      passed++;
    } else {
      console.log(`❌ ${name} (archivo no existe)`);
      failed++;
    }
  } catch (err) {
    console.log(`❌ ${name} (${err.message})`);
    failed++;
  }
}

function testModule(modulePath, name) {
  try {
    require(modulePath);
    console.log(`✅ ${name}`);
    passed++;
  } catch (err) {
    console.log(`❌ ${name} (${err.message})`);
    failed++;
  }
}

console.log('📁 Archivos principales:');
testFile(path.join(__dirname, 'src', 'start-baileys.js'), 'start-baileys.js');
testFile(path.join(__dirname, 'src', 'start-twilio.js'), 'start-twilio.js');
testFile(path.join(__dirname, 'src', 'start-business-api.js'), 'start-business-api.js');
testFile(path.join(__dirname, 'package.json'), 'package.json');

console.log('\n🔧 Módulos Core:');
testModule('./src/core/loader', 'loader.js');
testModule('./src/core/database', 'database.js');
testModule('./src/core/permissions', 'permissions.js');

console.log('\n🎮 Comandos Generales:');
testModule('./src/commands/general/ping', 'ping.js');
testModule('./src/commands/general/help', 'help.js');
testModule('./src/commands/general/echo', 'echo.js');

console.log('\n👮 Comandos Admin:');
testModule('./src/commands/admin/ban', 'ban.js');
testModule('./src/commands/admin/unban', 'unban.js');
testModule('./src/commands/admin/mute', 'mute.js');
testModule('./src/commands/admin/unmute', 'unmute.js');
testModule('./src/commands/admin/addadmin', 'addadmin.js');
testModule('./src/commands/admin/removeadmin', 'removeadmin.js');
testModule('./src/commands/admin/adminlist', 'adminlist.js');
testModule('./src/commands/admin/stats', 'stats.js');
testModule('./src/commands/admin/userinfo', 'userinfo.js');
testModule('./src/commands/admin/broadcast', 'broadcast.js');

console.log('\n🎲 Comandos Juegos:');
testModule('./src/commands/games/dice', 'dice.js');
testModule('./src/commands/games/coinflip', 'coinflip.js');
testModule('./src/commands/games/rps', 'rps.js');
testModule('./src/commands/games/guess', 'guess.js');
testModule('./src/commands/games/trivia', 'trivia.js');
testModule('./src/commands/games/blackjack', 'blackjack.js');
testModule('./src/commands/games/gamestats', 'gamestats.js');

console.log('\n' + '='.repeat(50));
console.log(`\n📊 Resultados: ${passed} ✅ / ${failed} ❌\n`);

if (failed === 0) {
  console.log('🎉 ¡Todos los módulos se cargaron correctamente!\n');
  console.log('Próximo paso: npm install && npm start\n');
  process.exit(0);
} else {
  console.log('⚠️ Algunos módulos tienen problemas.\n');
  process.exit(1);
}
