# Milo Bot — WhatsApp Multiplataforma

Bot de WhatsApp con soporte para **3 plataformas diferentes**. Elige la que mejor se ajuste a tu caso de uso.

---

## 🎯 Opciones de Plataforma

### 1️⃣ **Baileys** (Recomendado para hobby/desarrollo)
- **Ventajas**: Gratuito, sin coste, QR en consola, rápido de configurar
- **Desventajas**: Puede bloquearse si WhatsApp detecta actividad bot; no es oficial
- **Instalación**: 2 minutos
- **Coste**: $0

### 2️⃣ **Twilio** (Recomendado para producción pequeña)
- **Ventajas**: Estable, confiable, webhooks, soporte oficial
- **Desventajas**: Coste ($0.0075 por mensaje aprox.), requiere número de Twilio
- **Instalación**: 15 minutos (requiere crear cuenta Twilio)
- **Coste**: ~$0.01 por mensaje

### 3️⃣ **Business API / Meta** (Recomendado para escala)
- **Ventajas**: Oficial de Meta, webhooks bidireccionales, escalable
- **Desventajas**: Más configuración, coste variable, requiere aprobación de aplicación
- **Instalación**: 30+ minutos
- **Coste**: Variable según volumen

---

## ⚙️ Instalación y Configuración

### Paso 1: Clonar y dependencias

```powershell
cd 'C:\Users\Usuario\Documents\GitHub\Milo-bot'
npm install
```

---

## 🚀 Usar Baileys (Opción 1 - Recomendado inicio)

### Instalación de dependencias específicas:
```powershell
npm install @whiskeysockets/baileys qrcode-terminal
```

### Ejecutar:
```powershell
npm start
# o también:
npm run baileys
# o directamente:
node src/start-baileys.js
```

### Primeras acciones:
1. Se abrirá la consola mostrando un **código QR**.
2. Abre **WhatsApp en tu teléfono** → **Configuración > Dispositivos conectados > Vincular dispositivo**.
3. **Escanea el QR** con tu cámara.
4. El bot estará activo en tu cuenta.

### Probar:
- Envía `!ping` → Responde `🏓 Pong!`
- Envía `!help` → Lista de comandos
- Envía `!echo Hola` → Repite `Hola`

---

## 📞 Usar Twilio (Opción 2)

### Paso 1: Crear cuenta Twilio
1. Ve a https://www.twilio.com/
2. Crea cuenta (versión trial gratuita con $15 de crédito)
3. Ve a **Console** → **Account** y copia:
   - **Account SID**
   - **Auth Token**
4. Ve a **Messaging → Try it out → Send an SMS** y obtén tu **Twilio WhatsApp número** (ej: `whatsapp:+14155552671`)

### Paso 2: Configurar variables de entorno (PowerShell)
```powershell
$env:TWILIO_ACCOUNT_SID = "tu_account_sid_aqui"
$env:TWILIO_AUTH_TOKEN = "tu_auth_token_aqui"
$env:TWILIO_WHATSAPP_NUMBER = "whatsapp:+14155552671"
$env:PORT = "3000"
```

### Paso 3: Ejecutar
```powershell
npm run twilio
# o:
node src/start-twilio.js
```

### Paso 4: Configurar webhook en Twilio
1. En Twilio Console, ve a **Messaging → Settings → Webhook URL for Incoming Messages**
2. Ingresa: `http://tu-ip-publica.com:3000/webhook/twilio` (o usa ngrok para local: `ngrok http 3000`)
3. El bot recibirá mensajes en ese endpoint.

### Probar:
- Envía un WhatsApp al **Twilio WhatsApp número**
- Usa comandos: `!ping`, `!help`, `!echo Mensaje`

---

## 🌐 Usar Business API / Meta (Opción 3)

### Paso 1: Crear app en Meta
1. Ve a https://developers.facebook.com/
2. Crea una nueva app (tipo **Business**)
3. Añade producto **WhatsApp**
4. En **WhatsApp → API Setup**, consigue:
   - **Phone Number ID**
   - **Access Token** (Bearer token para API)
   - **Verify Token** (que tú mismo estableces)

### Paso 2: Configurar variables de entorno (PowerShell)
```powershell
$env:META_ACCESS_TOKEN = "tu_access_token_aqui"
$env:META_PHONE_ID = "tu_phone_id_aqui"
$env:META_VERIFY_TOKEN = "milo_bot_verify_token_2025"
$env:PORT = "3001"
```

### Paso 3: Ejecutar
```powershell
npm run business-api
# o:
node src/start-business-api.js
```

### Paso 4: Configurar webhook en Meta
1. En **Developers Meta** → **WhatsApp → Configuration**
2. En **Webhook URL**, ingresa: `https://tu-dominio.com/webhook/meta`
3. En **Verify Token**, ingresa el mismo de `META_VERIFY_TOKEN`
4. Meta hará GET para verificar; responde automáticamente.

### Probar:
- Envía un WhatsApp al teléfono vinculado en Meta
- Usa comandos: `!ping`, `!help`, `!echo Mensaje`

---

## 📁 Estructura del Proyecto

```
src/
├── core/
│   ├── loader.js       # Carga comandos dinámicamente
│   └── database.js     # Almacenamiento JSON (usuarios, chats)
├── platforms/
│   ├── baileys.js           # Adaptador Baileys
│   ├── twilio.js            # Adaptador Twilio
│   └── business-api.js      # Adaptador Business API
├── commands/
│   ├── general/
│   │   ├── ping.js     # !ping
│   │   ├── help.js     # !help
│   │   └── echo.js     # !echo <msg>
│   ├── games/          # (Crea comandos aquí)
│   └── admin/          # (Crea comandos aquí)
├── database/
│   └── db.json         # Datos persistentes (auto-creado)
├── start-baileys.js    # Punto entrada Baileys
├── start-twilio.js     # Punto entrada Twilio
└── start-business-api.js  # Punto entrada Business API
```

---

## 👮 Sistema de Admin

El bot incluye un sistema de permisos y roles completo:

### Roles
- **owner** — Acceso total (cambia `BOT_OWNER_ID` en variables de entorno)
- **admin** — Puede banear, silenciar, ver stats, hacer broadcast
- **moderator** — Puede silenciar, ver stats
- **user** — Usuario normal

### Comandos Admin Disponibles

| Comando | Descripción | Permisos | Uso |
|---------|-------------|---------|-----|
| `!ban` | Banea a un usuario | admin | `!ban <usuario> [razón]` |
| `!unban` | Desbanea a un usuario | admin | `!unban <usuario>` |
| `!mute` | Silencia temporalmente | admin | `!mute <usuario> <minutos> [razón]` |
| `!unmute` | Dessilencia | admin | `!unmute <usuario>` |
| `!addadmin` | Asigna admin/mod | owner | `!addadmin <usuario> [admin\|moderator]` |
| `!removeadmin` | Remueve permisos | owner | `!removeadmin <usuario>` |
| `!adminlist` | Lista admins | - | `!adminlist` |
| `!stats` | Estadísticas del bot | admin | `!stats` |
| `!userinfo` | Información del usuario | - | `!userinfo [usuario]` |
| `!broadcast` | Envía msg a todos | owner | `!broadcast <mensaje>` |

### Configurar Owner
En PowerShell (Baileys):
```powershell
$env:BOT_OWNER_ID = "tu_numero_aqui"
npm start
```

Para Twilio/Meta, añade a `.env`:
```
BOT_OWNER_ID=numero_de_propietario
```

---

## 🎮 Comandos de Juegos

Juegos divertidos y entretenidos para todos:

| Comando | Descripción | Uso |
|---------|-------------|-----|
| `!dice` | Tira dados | `!dice` o `!dice 3d20` |
| `!coinflip` | Lanza moneda | `!coinflip` |
| `!rps` | Piedra, Papel, Tijera vs Bot | `!rps <piedra\|papel\|tijera>` |
| `!guess` | Adivina número 1-100 | `!guess start` luego `!guess <número>` |
| `!trivia` | Preguntas de trivia | `!trivia start` luego `!trivia a\|b\|c` |
| `!blackjack` | Juego de cartas 21 | `!blackjack start`, `!blackjack hit`, `!blackjack stand` |
| `!gamestats` | Tus estadísticas de juegos | `!gamestats` |

### Ejemplos de Uso

**Dados:**
```
!dice          → Tira 1d6
!dice 3d20     → Tira 3 dados de 20 caras
```

**Adivinanza:**
```
!guess start   → Inicia juego
!guess 50      → Intenta adivinar
!guess stop    → Cancela juego
```

**Trivia:**
```
!trivia start  → Nueva pregunta
!trivia a      → Responde opción A
!trivia skip   → Salta pregunta
```

**Blackjack:**
```
!blackjack start    → Nuevo juego
!blackjack hit      → Pide una carta más
!blackjack stand    → Termina y compara con dealer
```

### Estadísticas

El bot registra automáticamente:
- Adivinanzas ganadas e intentos totales
- Preguntas de trivia correctas
- Juegos de Blackjack ganados
- Puedes ver tus stats con `!gamestats`

---

## 🎮 Crear Nuevos Comandos

Cada comando es un archivo `.js` que exporta `{ name, description, execute }`.

### Ejemplo: Comando `!echo`

Archivo: `src/commands/general/echo.js`
```javascript
module.exports = {
  name: 'echo',
  description: 'Repite el mensaje que escribas',
  execute: async (ctx) => {
    if (ctx.args.length === 0) {
      await ctx.reply('❌ Uso: !echo <mensaje>');
      return;
    }
    const text = ctx.args.join(' ');
    await ctx.reply(`📢 ${text}`);
  }
};
```

El objeto `ctx` proporciona:
- `ctx.user` — ID/número del usuario
- `ctx.args` — Array de argumentos después del comando
- `ctx.platform` — Plataforma ('whatsapp', 'twilio', 'business-api')
- `ctx.reply(text)` — Función para responder

### Ejemplo: Comando con Permisos

```javascript
const { hasPermission } = require('../../core/permissions');

module.exports = {
  name: 'micomando',
  description: 'Mi comando admin',
  execute: async (ctx) => {
    if (!hasPermission(ctx.user, 'admin.ban')) {
      await ctx.reply('❌ No tienes permisos.');
      return;
    }
    // Ejecutar comando...
  }
};
```

---

## 📊 Base de Datos

El bot usa un archivo JSON simple (`src/database/db.json`) para almacenar datos.

### API de Base de Datos

```javascript
const db = require('./src/core/database');

// Usuarios
db.getUser(userId);        // Obtiene datos del usuario
db.setUser(userId, data);  // Crea o reemplaza
db.updateUser(userId, patch);  // Actualiza parcialmente
db.deleteUser(userId);
db.getAllUsers();

// Chats/Grupos
db.getChat(chatId);
db.setChat(chatId, data);
db.updateChat(chatId, patch);
```

**Para producción**: Migra a MongoDB, PostgreSQL o Firebase.

---

## 🔧 Troubleshooting

### "node no se reconoce"
- Instala Node.js desde https://nodejs.org/
- Reinicia PowerShell después de instalar

### Baileys: "Desconexión lógica"
- Escanea QR nuevamente
- Borra carpeta `src/database/wa-auth.json` y reinicia

### Twilio: "Webhook no recibe mensajes"
- Verifica que `PORT` es accesible desde internet
- Usa `ngrok` para exponer local: `ngrok http 3000`
- Actualiza webhook URL en Twilio

### Business API: "Error de verificación"
- Asegúrate que `META_VERIFY_TOKEN` es el mismo en `.env` y Meta Console
- El servidor debe responder al GET de verificación

---

## 📝 Notas

- Cada adaptador carga los mismos comandos desde `src/commands/`
- Los cambios en la base de datos persisten automáticamente
- Para producción con Twilio o Meta, despliega en Heroku, DigitalOcean, AWS o similar
- No guardes tokens en el código; usa variables de entorno

---

## 🤝 Contribuciones

Siéntete libre de:
- Añadir nuevos comandos en `src/commands/`
- Mejorar adaptadores
- Reportar bugs

---

**¡Disfruta usando Milo Bot! 🚀**
