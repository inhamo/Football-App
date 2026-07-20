@echo off
setlocal
cd /d "%~dp0.."
set "PATH=C:\Program Files\nodejs;%PATH%"
if not exist "node_modules\" (
  call "C:\Program Files\nodejs\npm.cmd" install
  if errorlevel 1 exit /b 1
)
echo Castle PSL - Expo Go tunnel mode
call "C:\Program Files\nodejs\node.exe" scripts\verify-expo-sdk.mjs
if errorlevel 1 exit /b 1
call "C:\Program Files\nodejs\npx.cmd" expo start --go --tunnel %*
endlocal
