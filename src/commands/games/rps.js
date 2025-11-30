/**
 * Comando: rps
 * Piedra, Papel, Tijera vs Bot
 */
module.exports = {
  name: 'rps',
  description: 'Piedra, Papel, Tijera (!rps <piedra|papel|tijera>)',
  execute: async (ctx) => {
    if (ctx.args.length === 0) {
      await ctx.reply('❌ Uso: !rps <piedra|papel|tijera>');
      return;
    }

    const choices = ['piedra', 'papel', 'tijera'];
    const userChoice = ctx.args[0].toLowerCase();

    if (!choices.includes(userChoice)) {
      await ctx.reply('❌ Elige: piedra, papel o tijera');
      return;
    }

    const botChoice = choices[Math.floor(Math.random() * choices.length)];

    let result = '🤝 Empate!';
    if (
      (userChoice === 'piedra' && botChoice === 'tijera') ||
      (userChoice === 'papel' && botChoice === 'piedra') ||
      (userChoice === 'tijera' && botChoice === 'papel')
    ) {
      result = '🎉 ¡Ganaste!';
    } else if (userChoice !== botChoice) {
      result = '😢 Perdiste.';
    }

    const msg = `🎮 *Piedra, Papel, Tijera*\n\nTú: ${userChoice}\nBot: ${botChoice}\n\n${result}`;
    await ctx.reply(msg);
  }
};
