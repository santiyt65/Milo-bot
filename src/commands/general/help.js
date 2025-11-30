/**
 * Comando: help
 * Lista todos los comandos disponibles.
 */
const { loadCommands } = require('../../core/loader');

module.exports = {
  name: 'help',
  description: 'Muestra los comandos disponibles',
  execute: async (ctx) => {
    const commands = loadCommands();
    let msg = '📋 *Comandos disponibles:*\n\n';

    commands.forEach((cmd, name) => {
      msg += `• *!${name}* - ${cmd.description || 'Sin descripción'}\n`;
    });

    msg += '\n✨ Usa !<comando> para ejecutar.';
    await ctx.reply(msg);
  }
};
