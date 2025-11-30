const fs = require('fs');
const path = require('path');

function safeReaddir(dir) {
  try {
    return fs.readdirSync(dir, { withFileTypes: true });
  } catch (err) {
    return [];
  }
}

function loadCommands() {
  const commands = new Map();
  const commandsDir = path.join(__dirname, '..', 'commands');

  const categories = safeReaddir(commandsDir)
    .filter(d => d.isDirectory())
    .map(d => d.name);

  const filesAtRoot = safeReaddir(commandsDir)
    .filter(d => d.isFile())
    .map(d => d.name);

  // Cargar por categorías
  categories.forEach(category => {
    const catPath = path.join(commandsDir, category);
    safeReaddir(catPath).forEach(f => {
      if (!f.isFile() || !f.name.endsWith('.js')) return;
      try {
        const cmd = require(path.join(catPath, f.name));
        if (cmd && cmd.name) commands.set(cmd.name, cmd);
      } catch (err) {
        console.warn(`Failed to load command ${f.name}:`, err.message);
      }
    });
  });

  // Cargar raíz
  filesAtRoot.forEach(f => {
    if (!f.endsWith('.js')) return;
    try {
      const cmd = require(path.join(commandsDir, f));
      if (cmd && cmd.name) commands.set(cmd.name, cmd);
    } catch (err) {
      console.warn(`Failed to load command ${f}:`, err.message);
    }
  });

  return commands;
}

module.exports = { loadCommands };
