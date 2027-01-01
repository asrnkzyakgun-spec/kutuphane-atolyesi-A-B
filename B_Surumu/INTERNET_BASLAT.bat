@echo off
cd /d "%~dp0"
set "KUTUPHANE_DB=%~dp0internet-demo.sqlite"
set "KUTUPHANE_ORIGIN="
echo Cloudflare terminali acik kalmali.
set /p "KUTUPHANE_ORIGIN=Yeni Cloudflare adresi: "
if not defined KUTUPHANE_ORIGIN (
    echo Adres girilmedi.
    pause
    exit /b 1
)
node sunucu.js
pause
