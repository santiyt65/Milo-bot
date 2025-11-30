/**
 * Comando: dice
 * Tira 1 o más dados
 */
module.exports = {
  name: 'dice',
  description: 'Tira dados (!dice o !dice 3d6)',
  execute: async (ctx) => {
    const arg = ctx.args[0] || '1d6';
    const match = arg.match(/^(\d+)d(\d+)$/i);

    if (!match) {
      await ctx.reply('❌ Uso: !dice [cantidad]d[caras]\nEj: !dice 2d20');
      return;
    }

    const [, num, sides] = match;
    const quantity = parseInt(num);
    const maxSides = parseInt(sides);

    if (quantity <= 0 || quantity > 100) {
      await ctx.reply('❌ Cantidad: 1-100');
      return;
    }

    if (maxSides <= 0 || maxSides > 1000) {
      await ctx.reply('❌ Caras: 1-1000');
      return;
    }

    const rolls = [];
    let total = 0;

    for (let i = 0; i < quantity; i++) {
      const roll = Math.floor(Math.random() * maxSides) + 1;
      rolls.push(roll);
      total += roll;
    }

    const rollStr = rolls.join(', ');
    const msg = `🎲 *Tirada: ${arg}*\nResultados: ${rollStr}\n📊 Total: *${total}*`;
    await ctx.reply(msg);
  }
};
