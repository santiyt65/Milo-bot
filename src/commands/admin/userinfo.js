/**
 * Comando: userinfo
 * Muestra información de un usuario
 */
const db = require('../../core/database');
const { getRole } = require('../../core/permissions');

module.exports = {
  name: 'userinfo',
  description: 'Muestra info de un usuario (!userinfo [usuario])',
  execute: async (ctx) => {
    const targetId = ctx.args[0] || ctx.user;
    const user = db.getUser(targetId);

    if (!user) {
      await ctx.reply(`❌ Usuario ${targetId} no encontrado.`);
      return;
    }

    const role = getRole(targetId);
    const bannedStr = user.banned ? `🚫 Sí (${user.banReason || 'N/A'})` : '✅ No';
    const mutedStr = user.muted ? `🔇 Sí hasta ${new Date(user.muteUntil).toLocaleString('es-ES')}` : '🔊 No';
    const lastActive = user.lastActive ? new Date(user.lastActive).toLocaleString('es-ES') : 'Nunca';

    const msg = `👤 *Información de Usuario:*

ID: \`${targetId}\`
Rol: *${role}*
Plataforma: ${user.platform || 'desconocida'}
Baneado: ${bannedStr}
Silenciado: ${mutedStr}
Último activo: ${lastActive}
Registrado: ${user.createdAt ? new Date(user.createdAt).toLocaleString('es-ES') : 'Desconocido'}`;

    await ctx.reply(msg);
  }
};
