/**
 * Comando: echo
 * Repite el mensaje del usuario.
 */
module.exports = {
  name: 'echo',
  description: 'Repite el mensaje que escribas',
  execute: async (ctx) => {
    if (ctx.args.length === 0) {
      await ctx.reply('❌ Uso: !echo <mensaje>');
      return;
    }
    const text = ctx.args.join(' ');
    await ctx.reply(`📢 ${text}`);
  }
};
