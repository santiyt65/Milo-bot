/**
 * Punto de entrada: Business API (Meta)
 * Uso: node src/start-business-api.js
 * Requiere variables de entorno: META_ACCESS_TOKEN, META_PHONE_ID, META_VERIFY_TOKEN, META_BUSINESS_ACCOUNT_ID
 */
const businessApi = require('./platforms/business-api');

console.log('🤖 Milo Bot - Modo Business API (Meta/WhatsApp Cloud)');
console.log('Requiere: META_ACCESS_TOKEN, META_PHONE_ID, META_VERIFY_TOKEN\n');

if (!process.env.META_ACCESS_TOKEN || !process.env.META_PHONE_ID) {
  console.error('❌ Falta configurar variables de entorno de Meta.');
  console.error('Usa: $env:META_ACCESS_TOKEN="tu_token"');
  console.error('     $env:META_PHONE_ID="tu_phone_id"');
  console.error('     $env:META_VERIFY_TOKEN="tu_verify_token"');
  process.exit(1);
}

businessApi.start().catch(err => {
  console.error('Error fatal:', err);
  process.exit(1);
});
