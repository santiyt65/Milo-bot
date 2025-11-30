/**
 * Comando: stats
 * Muestra estadísticas del bot (usuarios, comandos, uptime)
 */
const { hasPermission } = require('../../core/permissions');
const db = require('../../core/database');

const startTime = Date.now();

module.exports = {
  name: 'stats',
  description: 'Muestra estadísticas del bot',
  execute: async (ctx) => {
    if (!hasPermission(ctx.user, 'admin.stats')) {
      await ctx.reply('❌ No tienes permisos para usar este comando.');
      return;
    }

    const users = db.getAllUsers();
    const userCount = Object.keys(users).length;
    const bannedCount = Object.values(users).filter(u => u.banned).length;
    const admins = Object.values(users).filter(u => u.role && u.role !== 'user').length;

    const uptime = Math.floor((Date.now() - startTime) / 1000);
    const hours = Math.floor(uptime / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = uptime % 60;

    const msg = `📊 *Estadísticas del Bot:*

👥 Usuarios totales: ${userCount}
🚫 Baneados: ${bannedCount}
👮 Admins/Mods: ${admins}

⏱️ Uptime: ${hours}h ${minutes}m ${seconds}s
🤖 Plataforma: ${ctx.platform || 'desconocida'}`;

    await ctx.reply(msg);
  }
};
