/**
 * Comando: ban
 * Bans un usuario (lo bloquea de usar el bot)
 */
const { hasPermission } = require('../../core/permissions');
const db = require('../../core/database');

module.exports = {
  name: 'ban',
  description: 'Banea un usuario del bot (!ban <usuario> [razón])',
  execute: async (ctx) => {
    if (!hasPermission(ctx.user, 'admin.ban')) {
      await ctx.reply('❌ No tienes permisos para usar este comando.');
      return;
    }

    if (ctx.args.length === 0) {
      await ctx.reply('❌ Uso: !ban <usuario> [razón]');
      return;
    }

    const targetId = ctx.args[0];
    const reason = ctx.args.slice(1).join(' ') || 'Sin especificar';

    db.updateUser(targetId, { banned: true, banReason: reason, bannedAt: Date.now(), bannedBy: ctx.user });
    await ctx.reply(`🚫 Usuario ${targetId} ha sido baneado.\nRazón: ${reason}`);
  }
};
