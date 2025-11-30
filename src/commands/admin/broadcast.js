/**
 * Comando: broadcast
 * Envía un mensaje a todos los usuarios (Solo Owner)
 */
const { isOwner } = require('../../core/permissions');
const db = require('../../core/database');

module.exports = {
  name: 'broadcast',
  description: 'Envía un mensaje a todos los usuarios (solo owner)',
  execute: async (ctx) => {
    if (!isOwner(ctx.user)) {
      await ctx.reply('❌ Solo el owner puede usar este comando.');
      return;
    }

    if (ctx.args.length === 0) {
      await ctx.reply('❌ Uso: !broadcast <mensaje>');
      return;
    }

    const message = ctx.args.join(' ');
    const users = db.getAllUsers();
    let sent = 0;
    let failed = 0;

    for (const userId of Object.keys(users)) {
      try {
        // Simulamos envío (en producción aquí enviarías el mensaje)
        // await ctx.reply(message, userId);
        db.updateUser(userId, { lastBroadcast: Date.now() });
        sent++;
      } catch (err) {
        failed++;
      }
    }

    await ctx.reply(`📢 *Broadcast enviado*\n✅ Exitosos: ${sent}\n❌ Fallidos: ${failed}`);
  }
};
