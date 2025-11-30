/**
 * Comando: ping
 * Responde "Pong" para verificar que el bot está activo.
 */
module.exports = {
  name: 'ping',
  description: 'Verifica que el bot está activo',
  execute: async (ctx) => {
    await ctx.reply('🏓 Pong!');
  }
};
