/**
 * Comando: mute
 * Silencia a un usuario (no puede usar comandos temporalmente)
 */
const { hasPermission } = require('../../core/permissions');
const db = require('../../core/database');

module.exports = {
  name: 'mute',
  description: 'Silencia a un usuario por X minutos (!mute <usuario> <minutos> [razón])',
  execute: async (ctx) => {
    if (!hasPermission(ctx.user, 'admin.mute')) {
      await ctx.reply('❌ No tienes permisos para usar este comando.');
      return;
    }

    if (ctx.args.length < 2) {
      await ctx.reply('❌ Uso: !mute <usuario> <minutos> [razón]');
      return;
    }

    const targetId = ctx.args[0];
    const minutes = parseInt(ctx.args[1]);
    const reason = ctx.args.slice(2).join(' ') || 'Sin especificar';

    if (isNaN(minutes) || minutes <= 0) {
      await ctx.reply('❌ Los minutos deben ser un número positivo.');
      return;
    }

    const muteUntil = Date.now() + (minutes * 60 * 1000);
    db.updateUser(targetId, { muted: true, muteUntil, muteReason: reason, mutedBy: ctx.user });

    // Auto-desmutearse después del tiempo
    setTimeout(() => {
      const user = db.getUser(targetId);
      if (user && user.muted && user.muteUntil === muteUntil) {
        db.updateUser(targetId, { muted: false, muteUntil: null });
      }
    }, minutes * 60 * 1000);

    await ctx.reply(`🔇 Usuario ${targetId} ha sido silenciado por ${minutes} minutos.\nRazón: ${reason}`);
  }
};
