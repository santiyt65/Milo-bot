/**
 * Comando: gamestats
 * Muestra estadísticas de juegos del usuario
 */
const db = require('../../core/database');

module.exports = {
  name: 'gamestats',
  description: 'Muestra tus estadísticas de juegos',
  execute: async (ctx) => {
    const user = db.getUser(ctx.user) || {};

    let msg = `🎮 *Tus Estadísticas de Juegos:*\n\n`;

    msg += `🎯 Adivinanza: ${user.gamesWon || 0} ganadas (${user.totalGuesses || 0} intentos totales)\n`;
    msg += `❓ Trivia: ${user.triviaWon || 0}/${user.triviaPlayed || 0} correctas\n`;
    msg += `🃏 Blackjack: ${user.blackjackWon || 0}/${user.blackjackPlayed || 0} ganadas\n`;

    await ctx.reply(msg);
  }
};
