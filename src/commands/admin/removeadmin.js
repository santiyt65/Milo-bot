/**
 * Comando: removeadmin
 * Remueve el rol de admin de un usuario
 */
const { isOwner, setRole } = require('../../core/permissions');

module.exports = {
  name: 'removeadmin',
  description: 'Remueve permisos de admin (!removeadmin <usuario>)',
  execute: async (ctx) => {
    if (!isOwner(ctx.user)) {
      await ctx.reply('❌ Solo el owner puede usar este comando.');
      return;
    }

    if (ctx.args.length === 0) {
      await ctx.reply('❌ Uso: !removeadmin <usuario>');
      return;
    }

    const targetId = ctx.args[0];
    setRole(targetId, 'user');
    await ctx.reply(`✅ Usuario ${targetId} ahora es usuario normal.`);
  }
};
