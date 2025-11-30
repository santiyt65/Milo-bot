/**
 * Adaptador Twilio: WhatsApp via Twilio API
 * Producción-ready, con coste. Webhooks para recibir/enviar.
 * Instalación: npm install twilio express
 * Requiere: TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_WHATSAPP_NUMBER
 */
const express = require('express');
const twilio = require('twilio');
const { loadCommands } = require('../core/loader');
const db = require('../core/database');
const { hasPermission } = require('../core/permissions');

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_WHATSAPP_NUMBER || 'whatsapp:+1234567890';

if (!accountSid || !authToken) {
  console.error('[Twilio] Variables de entorno no configuradas. Requiere TWILIO_ACCOUNT_SID y TWILIO_AUTH_TOKEN');
}

const client = twilio(accountSid, authToken);
const app = express();
app.use(express.urlencoded({ extended: false }));

let commands;

async function initialize() {
  commands = loadCommands();
  console.log(`[Twilio] ${commands.size} comandos cargados.`);
}

// Webhook para mensajes entrantes
app.post('/webhook/twilio', async (req, res) => {
  try {
    const from = req.body.From;
    const text = req.body.Body || '';

    if (!text.trim()) {
      res.sendStatus(200);
      return;
    }

    // Guardar estado
    db.setChat(from, { lastMessage: text, timestamp: Date.now() });
    db.setUser(from, { platform: 'twilio', lastActive: Date.now() });

    // Procesar comando
    if (text.startsWith('!')) {
      const [cmdName, ...args] = text.slice(1).trim().split(/\s+/);
      const cmd = commands.get(cmdName.toLowerCase());

      // Verificar si usuario está baneado
      const user = db.getUser(from);
      if (user?.banned) {
        await send(from, '🚫 Estás baneado del bot.');
        res.sendStatus(200);
        return;
      }

      // Verificar si usuario está silenciado
      if (user?.muted && user?.muteUntil > Date.now()) {
        await send(from, `🔇 Estás silenciado hasta ${new Date(user.muteUntil).toLocaleString('es-ES')}`);
        res.sendStatus(200);
        return;
      }

      if (cmd) {
        const ctx = {
          user: from,
          args,
          reply: async (content) => {
            await send(from, content);
          },
          platform: 'twilio'
        };
        await cmd.execute(ctx);
      } else {
        await send(from, `❌ Comando "${cmdName}" no encontrado. Usa !help para ver comandos.`);
      }
    } else {
      // Mensaje normal: responder amablemente
      await send(from, `👋 Hola! Escribe !help para ver comandos disponibles.`);
    }

    res.sendStatus(200);
  } catch (err) {
    console.error('[Twilio] Error procesando webhook:', err);
    res.status(500).send('Error interno');
  }
});

async function send(to, text) {
  if (!client) throw new Error('Cliente Twilio no inicializado');
  return client.messages.create({
    from: fromNumber,
    to: to.startsWith('whatsapp:') ? to : `whatsapp:${to}`,
    body: text
  });
}

async function start() {
  console.log('[Twilio] Iniciando...');
  await initialize();

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`[Twilio] ✓ Escuchando en puerto ${port}`);
    console.log(`[Twilio] Configura webhook en Twilio: POST http://tu-dominio.com/webhook/twilio`);
  });
}

module.exports = { start, send, app };
