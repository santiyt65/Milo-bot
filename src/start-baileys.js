/**
 * Punto de entrada: Baileys (WhatsApp Web QR-based)
 * Uso: node src/start-baileys.js
 */
const baileys = require('./platforms/baileys');

console.log('🤖 Milo Bot - Modo Baileys (WhatsApp Web)');
console.log('📱 Escanea el código QR con tu teléfono...\n');

baileys.start().catch(err => {
  console.error('Error fatal:', err);
  process.exit(1);
});
