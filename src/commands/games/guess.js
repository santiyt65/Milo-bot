/**
 * Comando: guess
 * Adivina números entre 1-100
 * Sistema de sesiones en memoria
 */
const db = require('../../core/database');

// Sesiones activas: { userId: { number, attempts, started } }
const activeSessions = {};

module.exports = {
  name: 'guess',
  description: 'Adivina número 1-100 (!guess start o !guess <número>)',
  execute: async (ctx) => {
    const userId = ctx.user;
    const arg = ctx.args[0]?.toLowerCase();

    if (!arg || arg === 'start') {
      // Iniciar nuevo juego
      const randomNum = Math.floor(Math.random() * 100) + 1;
      activeSessions[userId] = { number: randomNum, attempts: 0, started: Date.now() };
      await ctx.reply('🎯 *Adivinanza iniciada!*\nAdivina un número entre 1 y 100.\nUsa !guess <número>');
      return;
    }

    if (arg === 'stop') {
      delete activeSessions[userId];
      await ctx.reply('❌ Juego cancelado.');
      return;
    }

    const session = activeSessions[userId];
    if (!session) {
      await ctx.reply('❌ No hay juego activo. Usa !guess start');
      return;
    }

    const guess = parseInt(arg);
    if (isNaN(guess) || guess < 1 || guess > 100) {
      await ctx.reply('❌ Ingresa un número entre 1 y 100');
      return;
    }

    session.attempts++;

    if (guess === session.number) {
      const stats = db.getUser(userId) || {};
      stats.gamesWon = (stats.gamesWon || 0) + 1;
      stats.totalGuesses = (stats.totalGuesses || 0) + session.attempts;
      db.setUser(userId, stats);
      delete activeSessions[userId];

      await ctx.reply(`🎉 *¡Ganaste en ${session.attempts} intento(s)!*\nEl número era: ${session.number}`);
      return;
    }

    const hint = guess < session.number ? '📈 Es mayor' : '📉 Es menor';
    await ctx.reply(`${hint}\nIntentos: ${session.attempts}`);
  }
};
