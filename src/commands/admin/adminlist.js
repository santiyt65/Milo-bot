/**
 * Comando: adminlist
 * Muestra todos los admins y moderadores
 */
const { listAdmins } = require('../../core/permissions');

module.exports = {
  name: 'adminlist',
  description: 'Muestra lista de admins y moderadores',
  execute: async (ctx) => {
    const admins = listAdmins();
    
    if (Object.keys(admins).length === 0) {
      await ctx.reply('📋 No hay admins o moderadores registrados.');
      return;
    }

    let msg = '📋 *Admins y Moderadores:*\n\n';
    for (const [userId, data] of Object.entries(admins)) {
      const dateStr = new Date(data.setAt).toLocaleString('es-ES');
      msg += `• ${userId} - Rol: *${data.role}* (desde ${dateStr})\n`;
    }

    await ctx.reply(msg);
  }
};
