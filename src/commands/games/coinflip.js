/**
 * Comando: coinflip
 * Lanza una moneda (cara/cruz)
 */
module.exports = {
  name: 'coinflip',
  description: 'Lanza una moneda',
  execute: async (ctx) => {
    const result = Math.random() < 0.5 ? 'Cara 🪙' : 'Cruz 🪙';
    await ctx.reply(`*Resultado: ${result}*`);
  }
};
