@echo off
REM Script de verificación del proyecto Milo Bot (Windows)

echo.
echo 🔍 Verificando estructura de proyecto Milo Bot...
echo.

echo ✅ Archivos principales:
if exist "src\start-baileys.js" (echo   ✓ src\start-baileys.js) else (echo   ✗ src\start-baileys.js)
if exist "src\start-twilio.js" (echo   ✓ src\start-twilio.js) else (echo   ✗ src\start-twilio.js)
if exist "src\start-business-api.js" (echo   ✓ src\start-business-api.js) else (echo   ✗ src\start-business-api.js)

echo.
echo ✅ Core:
if exist "src\core\loader.js" (echo   ✓ src\core\loader.js) else (echo   ✗ src\core\loader.js)
if exist "src\core\database.js" (echo   ✓ src\core\database.js) else (echo   ✗ src\core\database.js)
if exist "src\core\permissions.js" (echo   ✓ src\core\permissions.js) else (echo   ✗ src\core\permissions.js)

echo.
echo ✅ Plataformas:
if exist "src\platforms\baileys.js" (echo   ✓ src\platforms\baileys.js) else (echo   ✗ src\platforms\baileys.js)
if exist "src\platforms\twilio.js" (echo   ✓ src\platforms\twilio.js) else (echo   ✗ src\platforms\twilio.js)
if exist "src\platforms\business-api.js" (echo   ✓ src\platforms\business-api.js) else (echo   ✗ src\platforms\business-api.js)

echo.
echo ✅ Configuración:
if exist "package.json" (echo   ✓ package.json) else (echo   ✗ package.json)
if exist "README.md" (echo   ✓ README.md) else (echo   ✗ README.md)
if exist ".env.example" (echo   ✓ .env.example) else (echo   ✗ .env.example)

echo.
echo 🎉 Verificación completada!
echo.
echo 📝 Próximos pasos:
echo   1. Instala Node.js desde https://nodejs.org/
echo   2. npm install
echo   3. npm start (Baileys), npm run twilio, o npm run business-api
echo.
pause
