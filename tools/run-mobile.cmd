@echo off
setlocal
cd /d "%~dp0.."
set "PATH=C:\Program Files\nodejs;%PATH%"
if not exist "node_modules\" (
  echo Installing dependencies...
  call "C:\Program Files\nodejs\npm.cmd" install
  if errorlevel 1 exit /b 1
)
echo.
echo Castle PSL - Expo SDK 54
echo Same Wi-Fi: scan the QR code in Expo Go.
echo Connection trouble: use tools\run-mobile-tunnel.cmd
echo.
call "C:\Program Files\nodejs\node.exe" scripts\verify-expo-sdk.mjs
if errorlevel 1 exit /b 1
call "C:\Program Files\nodejs\npx.cmd" expo start --go %*
endlocal
