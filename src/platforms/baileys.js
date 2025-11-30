/**
 * Adaptador Baileys: WhatsApp Web via Baileys
 * Rápido para hobby/desarrollo. Escanea QR desde consola.
 * Instalación: npm install @whiskeysockets/baileys qrcode-terminal
 */
const path = require('path');

let makeWASocket, useSingleFileAuthState, DisconnectReason, isJidUser, Browsers;

try {
  const baileys = require('@whiskeysockets/baileys');
  makeWASocket = baileys.default;
  useSingleFileAuthState = baileys.useSingleFileAuthState;
  DisconnectReason = baileys.DisconnectReason;
  isJidUser = baileys.isJidUser;
  Browsers = baileys.Browsers;
} catch (err) {
  console.error('Baileys no instalado. Ejecuta: npm install @whiskeysockets/baileys qrcode-terminal');
  process.exit(1);
}

const qrcode = require('qrcode-terminal');
const { loadCommands } = require('../core/loader');
const db = require('../core/database');
const { hasPermission } = require('../core/permissions');

const authPath = path.join(__dirname, '..', 'database', 'wa-auth.json');
const { state, saveCreds } = useSingleFileAuthState(authPath);

let sock;
let commands;

async function initialize() {
  commands = loadCommands();
  console.log(`[Baileys] ${commands.size} comandos cargados.`);

  sock = makeWASocket({
    auth: state,
    printQRInTerminal: true,
    browser: Browsers.ubuntu('Chrome')
  });

  sock.ev.on('connection.update', (update) => {
    const { connection, lastDisconnect } = update;
    if (connection === 'close') {
      if (lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut) {
        console.log('[Baileys] Reconectando...');
        initialize();
      } else {
        console.log('[Baileys] Desconexión lógica. Requiere nuevo QR.');
      }
    } else if (connection === 'open') {
      console.log(`[Baileys] ✓ Conectado como ${sock.user.id}`);
    }
  });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('messages.upsert', async (m) => {
    try {
      const msg = m.messages?.[0];
      if (!msg || msg.key.fromMe) return;

      const from = msg.key.remoteJid;
      const text = msg.message?.conversation ||
                   msg.message?.extendedTextMessage?.text ||
                   msg.message?.imageMessage?.caption ||
                   '';

      if (!text.trim()) return;

      // Guardar usuario / chat
      db.setChat(from, { lastMessage: text, timestamp: Date.now() });
      db.setUser(from, { platform: 'whatsapp', lastActive: Date.now() });

      // Procesar comando
      if (text.startsWith('!')) {
        const [cmdName, ...args] = text.slice(1).trim().split(/\s+/);
        const cmd = commands.get(cmdName.toLowerCase());

        // Verificar si usuario está baneado
        const user = db.getUser(from);
        if (user?.banned) {
          await sock.sendMessage(from, { text: '🚫 Estás baneado del bot.' });
          return;
        }

        // Verificar si usuario está silenciado
        if (user?.muted && user?.muteUntil > Date.now()) {
          await sock.sendMessage(from, { text: `🔇 Estás silenciado hasta ${new Date(user.muteUntil).toLocaleString('es-ES')}` });
          return;
        }

        if (cmd) {
          try {
            const ctx = {
              user: from,
              args,
              reply: async (content) => {
                await sock.sendMessage(from, { text: content });
              },
              platform: 'whatsapp'
            };
            await cmd.execute(ctx);
          } catch (err) {
            console.error(`[Baileys] Error ejecutando comando ${cmdName}:`, err);
            await sock.sendMessage(from, { text: `❌ Error: ${err.message}` });
          }
        } else {
          await sock.sendMessage(from, { text: `❌ Comando "${cmdName}" no encontrado. Usa !help para ver comandos.` });
        }
      }
    } catch (err) {
      console.error('[Baileys] Error procesando mensaje:', err);
    }
  });
}

async function send(to, text) {
  if (!sock?.user) throw new Error('Socket no inicializado');
  return sock.sendMessage(to, { text });
}

async function start() {
  console.log('[Baileys] Iniciando...');
  await initialize();
}

module.exports = { start, send };
