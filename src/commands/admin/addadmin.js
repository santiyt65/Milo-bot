/**
 * Comando: addadmin
 * Asigna rol de admin a un usuario
 */
const { hasPermission, setRole, isOwner } = require('../../core/permissions');

module.exports = {
  name: 'addadmin',
  description: 'Asigna admin a un usuario (!addadmin <usuario> [rol])',
  execute: async (ctx) => {
    if (!isOwner(ctx.user)) {
      await ctx.reply('❌ Solo el owner puede usar este comando.');
      return;
    }

    if (ctx.args.length === 0) {
      await ctx.reply('❌ Uso: !addadmin <usuario> [rol: admin|moderator]');
      return;
    }

    const targetId = ctx.args[0];
    const role = ctx.args[1] || 'admin';

    if (!['admin', 'moderator'].includes(role)) {
      await ctx.reply('❌ Rol debe ser: admin o moderator');
      return;
    }

    setRole(targetId, role);
    await ctx.reply(`✅ Usuario ${targetId} ahora es ${role}.`);
  }
};
