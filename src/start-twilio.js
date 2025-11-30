/**
 * Punto de entrada: Twilio
 * Uso: node src/start-twilio.js
 * Requiere variables de entorno: TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_WHATSAPP_NUMBER
 */
const twilio = require('./platforms/twilio');

console.log('🤖 Milo Bot - Modo Twilio');
console.log('Requiere: TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_WHATSAPP_NUMBER\n');

if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
  console.error('❌ Falta configurar variables de entorno de Twilio.');
  console.error('Usa: $env:TWILIO_ACCOUNT_SID="tu_sid"');
  console.error('     $env:TWILIO_AUTH_TOKEN="tu_token"');
  console.error('     $env:TWILIO_WHATSAPP_NUMBER="whatsapp:+1234567890"');
  process.exit(1);
}

twilio.start().catch(err => {
  console.error('Error fatal:', err);
  process.exit(1);
});
