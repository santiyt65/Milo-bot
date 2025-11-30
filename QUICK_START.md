# 🚀 Guía Rápida de Inicio — Milo Bot

## ⚡ Instalación en 3 pasos

### 1. Instala Node.js
- Descarga desde: https://nodejs.org/ (versión LTS recomendada)
- Instala normalmente
- **Reinicia PowerShell después de instalar**

### 2. Instala dependencias
```powershell
cd 'C:\Users\Usuario\Documents\GitHub\Milo-bot'
npm install
```

Esto descargará todas las librerías necesarias (~500MB).

### 3. Ejecuta el bot

**Opción A: Baileys (recomendado para empezar)**
```powershell
npm start
```
Se abrirá un código QR en la consola. Abre WhatsApp en tu teléfono:
- Configuración → Dispositivos conectados → Vincular dispositivo
- Escanea el QR con tu cámara
- ¡Listo! El bot estará activo

---

## 🎯 Prueba Rápida

Después de arrancar, envía un mensaje de WhatsApp al número vinculado:

```
!ping
```

Deberías recibir: `🏓 Pong!`

Otros comandos para probar:
```
!help              → Lista todos los comandos
!dice              → Tira un dado
!coinflip          → Lanza moneda
!gamestats         → Tus estadísticas
```

---

## 🔧 Configurar como Admin/Owner

Para tener acceso a comandos admin:

```powershell
$env:BOT_OWNER_ID = "tu_numero_whatsapp"
npm start
```

Luego puedes usar:
```
!stats             → Ver estadísticas del bot
!userinfo          → Tu información
!addadmin usuario_id admin  → Hacer admin a alguien
```

---

## 🐛 Troubleshooting

### "node no se reconoce"
**Solución:**
1. Instala Node.js desde https://nodejs.org/
2. **Reinicia PowerShell completamente**
3. Vuelve a intentar

### "Cannot find module '@whiskeysockets/baileys'"
**Solución:**
```powershell
npm install @whiskeysockets/baileys qrcode-terminal
npm start
```

### "Error: Client is not initialized"
**Solución:** Espera 3-5 segundos después de escanear el QR para que se complete la conexión.

### "Webhook no recibe mensajes en Twilio"
**Solución:**
1. Usa `ngrok` para exponer local: `ngrok http 3000`
2. Copia la URL generada: `https://xxxx.ngrok.io`
3. En Twilio Console: Messaging → Settings → Webhook URL: `https://xxxx.ngrok.io/webhook/twilio`

### "Meta Business API falla"
**Solución:**
1. Verifica que `META_VERIFY_TOKEN` sea el mismo en código y Meta Console
2. Asegúrate que el servidor escucha en el puerto correcto
3. Usa HTTPS (no HTTP) en producción

---

## 📱 Cambiar entre Plataformas

### De Baileys a Twilio
```powershell
# Detén el bot (Ctrl+C)
$env:TWILIO_ACCOUNT_SID = "tu_sid"
$env:TWILIO_AUTH_TOKEN = "tu_token"
$env:TWILIO_WHATSAPP_NUMBER = "whatsapp:+1234567890"
npm run twilio
```

### De Baileys a Business API
```powershell
# Detén el bot (Ctrl+C)
$env:META_ACCESS_TOKEN = "tu_token"
$env:META_PHONE_ID = "tu_phone_id"
npm run business-api
```

---

## 🎮 Guía de Comandos

### Generales
| Comando | Qué hace |
|---------|----------|
| `!help` | Lista todos los comandos |
| `!ping` | Verifica estado |
| `!echo texto` | Repite tu mensaje |

### Juegos
| Comando | Qué hace |
|---------|----------|
| `!dice` | Tira dado |
| `!coinflip` | Lanza moneda |
| `!rps piedra` | Piedra-Papel-Tijera |
| `!guess start` | Adivina número |
| `!trivia start` | Pregunta de trivia |
| `!blackjack start` | Juego de cartas |
| `!gamestats` | Tus victorias |

### Admin (requiere permisos)
| Comando | Qué hace |
|---------|----------|
| `!stats` | Estadísticas del bot |
| `!userinfo` | Tu información |
| `!ban usuario` | Banea a alguien |
| `!mute usuario 10` | Silencia 10 minutos |
| `!addadmin usuario` | Hace admin (solo owner) |

---

## 💾 Dónde se guardan los datos

- **BD JSON:** `src/database/db.json` (se crea automáticamente)
- **Sesiones Baileys:** `src/database/wa-auth.json`

Puedes borrar `wa-auth.json` si necesitas escanear QR de nuevo.

---

## 📞 Soporte

- **GitHub:** Consulta `README.md` para documentación completa
- **Node.js:** https://nodejs.org/
- **Baileys:** https://github.com/Whiskeysockets/Baileys
- **Twilio:** https://www.twilio.com/
- **Meta:** https://developers.facebook.com/

---

## ✅ Checklist Final

- [ ] Node.js instalado (`node --version` en PowerShell)
- [ ] Proyecto clonado en `C:\Users\Usuario\Documents\GitHub\Milo-bot`
- [ ] `npm install` ejecutado sin errores
- [ ] `npm start` inicia y muestra QR (Baileys)
- [ ] Puedo escanear QR con WhatsApp
- [ ] `!ping` responde `🏓 Pong!`
- [ ] Otros comandos funcionan

🎉 **¡Si todo está verde, tu bot está listo!**
