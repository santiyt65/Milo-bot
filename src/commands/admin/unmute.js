/**
 * Comando: unmute
 * Dessilencia a un usuario
 */
const { hasPermission } = require('../../core/permissions');
const db = require('../../core/database');

module.exports = {
  name: 'unmute',
  description: 'Dessilencia a un usuario (!unmute <usuario>)',
  execute: async (ctx) => {
    if (!hasPermission(ctx.user, 'admin.mute')) {
      await ctx.reply('❌ No tienes permisos para usar este comando.');
      return;
    }

    if (ctx.args.length === 0) {
      await ctx.reply('❌ Uso: !unmute <usuario>');
      return;
    }

    const targetId = ctx.args[0];
    db.updateUser(targetId, { muted: false, muteUntil: null, muteReason: null });
    await ctx.reply(`🔊 Usuario ${targetId} ha sido dessilenciado.`);
  }
};
