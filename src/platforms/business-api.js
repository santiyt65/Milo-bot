/**
 * Adaptador Business API: WhatsApp Cloud API (Meta)
 * Oficial, escalable, con costes. Webhooks bidireccionales.
 * Instalación: npm install express axios
 * Requiere: META_ACCESS_TOKEN, META_PHONE_ID, META_VERIFY_TOKEN, META_BUSINESS_ACCOUNT_ID
 */
const express = require('express');
const axios = require('axios');
const { loadCommands } = require('../core/loader');
const db = require('../core/database');
const { hasPermission } = require('../core/permissions');

const accessToken = process.env.META_ACCESS_TOKEN;
const phoneId = process.env.META_PHONE_ID;
const verifyToken = process.env.META_VERIFY_TOKEN || 'milo_bot_verify_token_2025';
const businessId = process.env.META_BUSINESS_ACCOUNT_ID;

const metaApiUrl = `https://graph.instagram.com/v18.0/${phoneId}/messages`;

const app = express();
app.use(express.json());

let commands;

async function initialize() {
  commands = loadCommands();
  console.log(`[Business API] ${commands.size} comandos cargados.`);
}

// Webhook para verificación inicial
app.get('/webhook/meta', (req, res) => {
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (token === verifyToken) {
    res.status(200).send(challenge);
  } else {
    res.status(403).send('Forbidden');
  }
});

// Webhook para mensajes entrantes
app.post('/webhook/meta', async (req, res) => {
  try {
    const body = req.body;

    if (body.object !== 'whatsapp_business_account') {
      res.sendStatus(200);
      return;
    }

    if (!body.entry || !body.entry[0]) {
      res.sendStatus(200);
      return;
    }

    const changes = body.entry[0].changes || [];

    for (const change of changes) {
      const value = change.value;

      if (value.messages && value.messages[0]) {
        const msg = value.messages[0];
        const from = msg.from;
        const text = msg.text?.body || '';

        if (!text.trim()) continue;

        // Guardar estado
        db.setChat(from, { lastMessage: text, timestamp: Date.now() });
        db.setUser(from, { platform: 'business-api', lastActive: Date.now() });

        // Procesar comando
        if (text.startsWith('!')) {
          const [cmdName, ...args] = text.slice(1).trim().split(/\s+/);
          const cmd = commands.get(cmdName.toLowerCase());

          // Verificar si usuario está baneado
          const user = db.getUser(from);
          if (user?.banned) {
            await send(from, '🚫 Estás baneado del bot.');
            continue;
          }

          // Verificar si usuario está silenciado
          if (user?.muted && user?.muteUntil > Date.now()) {
            await send(from, `🔇 Estás silenciado hasta ${new Date(user.muteUntil).toLocaleString('es-ES')}`);
            continue;
          }

          if (cmd) {
            const ctx = {
              user: from,
              args,
              reply: async (content) => {
                await send(from, content);
              },
              platform: 'business-api'
            };
            await cmd.execute(ctx);
          } else {
            await send(from, `❌ Comando "${cmdName}" no encontrado. Usa !help para ver comandos.`);
          }
        } else {
          await send(from, `👋 Hola! Escribe !help para ver comandos disponibles.`);
        }
      }
    }

    res.sendStatus(200);
  } catch (err) {
    console.error('[Business API] Error procesando webhook:', err);
    res.status(500).send('Error interno');
  }
});

async function send(to, text) {
  if (!accessToken || !phoneId) {
    throw new Error('Credenciales Meta no configuradas');
  }

  return axios.post(metaApiUrl, {
    messaging_product: 'whatsapp',
    to,
    type: 'text',
    text: { body: text }
  }, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
}

async function start() {
  console.log('[Business API] Iniciando...');
  await initialize();

  const port = process.env.PORT || 3001;
  app.listen(port, () => {
    console.log(`[Business API] ✓ Escuchando en puerto ${port}`);
    console.log(`[Business API] Configura webhook en Meta: POST http://tu-dominio.com/webhook/meta`);
    console.log(`[Business API] Token de verificación: ${verifyToken}`);
  });
}

module.exports = { start, send, app };
