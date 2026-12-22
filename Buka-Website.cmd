@echo off
title Joy In Life
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js belum terpasang. Unduh versi LTS di https://nodejs.org lalu jalankan file ini lagi.
  start "" https://nodejs.org/en/download
  pause
  exit /b 1
)
if not exist node_modules\next (
  echo Memasang kebutuhan website, hanya sekali. Mohon tunggu...
  call npm install --no-audit --no-fund
  if errorlevel 1 ( echo Pemasangan gagal. Kirim tulisan di atas ke Claude. & pause & exit /b 1 )
)
node scripts\perlu-build.mjs
if errorlevel 1 (
  echo Menyiapkan website, sekitar satu menit...
  call npm run build
  if errorlevel 1 ( echo Gagal menyiapkan website. Kirim tulisan di atas ke Claude. & pause & exit /b 1 )
)
echo.
echo Website berjalan di http://localhost:3210
echo Biarkan jendela ini terbuka. Tutup jendela ini untuk mematikan website.
start "" /min cmd /c "timeout /t 4 >nul & start http://localhost:3210"
call npx next start -p 3210
pause
