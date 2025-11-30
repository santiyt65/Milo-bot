/**
 * Comando: trivia
 * Preguntas de trivia (base de datos JSON simple)
 */
const db = require('../../core/database');

const TRIVIA_QUESTIONS = [
  { question: '¿Cuál es la capital de Francia?', options: ['París', 'Lyon', 'Marsella'], answer: 0 },
  { question: '¿En qué año llegó el hombre a la Luna?', options: ['1965', '1969', '1972'], answer: 1 },
  { question: '¿Cuál es el planeta más grande del sistema solar?', options: ['Saturno', 'Júpiter', 'Neptuno'], answer: 1 },
  { question: '¿Cuántos continentes hay?', options: ['5', '6', '7'], answer: 2 },
  { question: '¿Cuál es el idioma más hablado del mundo?', options: ['Español', 'Inglés', 'Mandarín'], answer: 2 },
  { question: '¿Quién pintó la Mona Lisa?', options: ['Van Gogh', 'Leonardo da Vinci', 'Michelangelo'], answer: 1 },
  { question: '¿Cuál es el río más largo del mundo?', options: ['Nilo', 'Amazonas', 'Yangtsé'], answer: 0 },
  { question: '¿En qué país se encuentran las Pirámides de Giza?', options: ['Irán', 'Egipto', 'Grecia'], answer: 1 },
  { question: '¿Cuál es el metal más pesado?', options: ['Oro', 'Plomo', 'Osmio'], answer: 2 },
  { question: '¿Cuántos lados tiene un hexágono?', options: ['5', '6', '7'], answer: 1 }
];

const activeSessions = {};

module.exports = {
  name: 'trivia',
  description: 'Responde preguntas de trivia (!trivia start o !trivia <a|b|c>)',
  execute: async (ctx) => {
    const userId = ctx.user;
    const arg = ctx.args[0]?.toLowerCase();

    if (!arg || arg === 'start') {
      const q = TRIVIA_QUESTIONS[Math.floor(Math.random() * TRIVIA_QUESTIONS.length)];
      activeSessions[userId] = q;

      let msg = `❓ *Trivia*\n\n${q.question}\n\n`;
      q.options.forEach((opt, idx) => {
        msg += `${String.fromCharCode(97 + idx)}) ${opt}\n`;
      });
      msg += '\nResponde con !trivia a, !trivia b o !trivia c';

      await ctx.reply(msg);
      return;
    }

    if (arg === 'skip') {
      delete activeSessions[userId];
      await ctx.reply('⏭️ Pregunta saltada.');
      return;
    }

    const session = activeSessions[userId];
    if (!session) {
      await ctx.reply('❌ No hay trivia activa. Usa !trivia start');
      return;
    }

    const answerIdx = arg.charCodeAt(0) - 97; // 'a' = 0, 'b' = 1, 'c' = 2

    if (answerIdx < 0 || answerIdx > 2) {
      await ctx.reply('❌ Elige: a, b o c');
      return;
    }

    const correct = answerIdx === session.answer;
    const resultMsg = correct
      ? `✅ *¡Correcto!*\nLa respuesta era: ${session.options[session.answer]}`
      : `❌ *Incorrecto.*\nLa respuesta correcta era: ${session.options[session.answer]}`;

    delete activeSessions[userId];

    // Registrar stats
    const stats = db.getUser(userId) || {};
    stats.triviaPlayed = (stats.triviaPlayed || 0) + 1;
    if (correct) stats.triviaWon = (stats.triviaWon || 0) + 1;
    db.setUser(userId, stats);

    await ctx.reply(resultMsg);
  }
};
