/**
 * Comando: unban
 * Desbanea un usuario
 */
const { hasPermission } = require('../../core/permissions');
const db = require('../../core/database');

module.exports = {
  name: 'unban',
  description: 'Desbanea un usuario (!unban <usuario>)',
  execute: async (ctx) => {
    if (!hasPermission(ctx.user, 'admin.unban')) {
      await ctx.reply('❌ No tienes permisos para usar este comando.');
      return;
    }

    if (ctx.args.length === 0) {
      await ctx.reply('❌ Uso: !unban <usuario>');
      return;
    }

    const targetId = ctx.args[0];
    db.updateUser(targetId, { banned: false, banReason: null, bannedAt: null, bannedBy: null });
    await ctx.reply(`✅ Usuario ${targetId} ha sido desbaneado.`);
  }
};
