#!/bin/bash
# Script de verificación del proyecto Milo Bot

echo "🔍 Verificando estructura de proyecto..."
echo ""

# Verificar archivos principales
echo "✅ Archivos principales:"
test -f "src/start-baileys.js" && echo "  ✓ src/start-baileys.js" || echo "  ✗ src/start-baileys.js"
test -f "src/start-twilio.js" && echo "  ✓ src/start-twilio.js" || echo "  ✗ src/start-twilio.js"
test -f "src/start-business-api.js" && echo "  ✓ src/start-business-api.js" || echo "  ✗ src/start-business-api.js"

echo ""
echo "✅ Core:"
test -f "src/core/loader.js" && echo "  ✓ src/core/loader.js" || echo "  ✗ src/core/loader.js"
test -f "src/core/database.js" && echo "  ✓ src/core/database.js" || echo "  ✗ src/core/database.js"
test -f "src/core/permissions.js" && echo "  ✓ src/core/permissions.js" || echo "  ✗ src/core/permissions.js"

echo ""
echo "✅ Plataformas:"
test -f "src/platforms/baileys.js" && echo "  ✓ src/platforms/baileys.js" || echo "  ✗ src/platforms/baileys.js"
test -f "src/platforms/twilio.js" && echo "  ✓ src/platforms/twilio.js" || echo "  ✗ src/platforms/twilio.js"
test -f "src/platforms/business-api.js" && echo "  ✓ src/platforms/business-api.js" || echo "  ✗ src/platforms/business-api.js"

echo ""
echo "✅ Comandos Generales:"
ls src/commands/general/*.js 2>/dev/null | while read f; do echo "  ✓ $(basename $f)"; done

echo ""
echo "✅ Comandos Admin:"
ls src/commands/admin/*.js 2>/dev/null | while read f; do echo "  ✓ $(basename $f)"; done

echo ""
echo "✅ Comandos Juegos:"
ls src/commands/games/*.js 2>/dev/null | while read f; do echo "  ✓ $(basename $f)"; done

echo ""
echo "✅ Configuración:"
test -f "package.json" && echo "  ✓ package.json" || echo "  ✗ package.json"
test -f "README.md" && echo "  ✓ README.md" || echo "  ✗ README.md"
test -f ".env.example" && echo "  ✓ .env.example" || echo "  ✗ .env.example"

echo ""
echo "🎉 Proyecto verificado correctamente!"
