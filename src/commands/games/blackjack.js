/**
 * Comando: blackjack
 * Juego de cartas simple (21)
 */
const db = require('../../core/database');

// Sesiones activas
const activeSessions = {};

function getCardValue(card) {
  if (card === 'A') return 11;
  if (['J', 'Q', 'K'].includes(card)) return 10;
  return parseInt(card);
}

function dealCard() {
  const cards = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
  return cards[Math.floor(Math.random() * cards.length)];
}

function handValue(hand) {
  let value = hand.reduce((sum, card) => sum + getCardValue(card), 0);
  let aces = hand.filter(c => c === 'A').length;

  while (value > 21 && aces > 0) {
    value -= 10;
    aces--;
  }

  return value;
}

module.exports = {
  name: 'blackjack',
  description: 'Juega Blackjack/21 (!blackjack start, !blackjack hit, !blackjack stand)',
  execute: async (ctx) => {
    const userId = ctx.user;
    const arg = ctx.args[0]?.toLowerCase();

    if (!arg || arg === 'start') {
      const playerHand = [dealCard(), dealCard()];
      const dealerHand = [dealCard(), dealCard()];

      activeSessions[userId] = { playerHand, dealerHand, ended: false };

      const pVal = handValue(playerHand);
      const dShowCard = dealerHand[0];

      let msg = `🃏 *Blackjack/21*\n\n`;
      msg += `Tu mano: ${playerHand.join(', ')} (${pVal})\n`;
      msg += `Carta del dealer: ${dShowCard}\n\n`;

      if (pVal === 21) {
        msg += `🎉 ¡Blackjack! ¡Ganaste!`;
        activeSessions[userId].ended = true;
      } else {
        msg += `Usa !blackjack hit o !blackjack stand`;
      }

      await ctx.reply(msg);
      return;
    }

    const session = activeSessions[userId];
    if (!session) {
      await ctx.reply('❌ No hay juego activo. Usa !blackjack start');
      return;
    }

    if (arg === 'hit') {
      if (session.ended) {
        await ctx.reply('❌ Juego terminado. Usa !blackjack start para nuevo juego');
        return;
      }

      session.playerHand.push(dealCard());
      const pVal = handValue(session.playerHand);

      let msg = `🃏 Tu mano: ${session.playerHand.join(', ')} (${pVal})\n`;

      if (pVal > 21) {
        msg += `💥 *Busted! Perdiste.*`;
        session.ended = true;
      } else if (pVal === 21) {
        msg += `✅ *21! Ganaste!*`;
        session.ended = true;
      } else {
        msg += `Usa !blackjack hit o !blackjack stand`;
      }

      await ctx.reply(msg);
    } else if (arg === 'stand') {
      if (session.ended) {
        await ctx.reply('❌ Juego terminado. Usa !blackjack start para nuevo juego');
        return;
      }

      let dealerVal = handValue(session.dealerHand);
      while (dealerVal < 17) {
        session.dealerHand.push(dealCard());
        dealerVal = handValue(session.dealerHand);
      }

      const pVal = handValue(session.playerHand);
      let result = '';

      if (dealerVal > 21) {
        result = '🎉 Dealer busted. ¡Ganaste!';
      } else if (pVal > dealerVal) {
        result = '🎉 ¡Ganaste!';
      } else if (pVal < dealerVal) {
        result = '💥 Perdiste.';
      } else {
        result = '🤝 Empate!';
      }

      let msg = `🃏 *Resultado:*\n\n`;
      msg += `Tu mano: ${session.playerHand.join(', ')} (${pVal})\n`;
      msg += `Dealer: ${session.dealerHand.join(', ')} (${dealerVal})\n\n`;
      msg += result;

      session.ended = true;
      await ctx.reply(msg);

      // Registrar estadísticas
      const stats = db.getUser(userId) || {};
      stats.blackjackPlayed = (stats.blackjackPlayed || 0) + 1;
      if (result.includes('Ganaste')) stats.blackjackWon = (stats.blackjackWon || 0) + 1;
      db.setUser(userId, stats);
    }
  }
};
