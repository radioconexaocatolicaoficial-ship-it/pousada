@echo off
title Pousada Sao Jose - Site Local
color 0A

echo ========================================
echo   POUSADA SAO JOSE DE ANCHIETA
echo   Iniciando o site...
echo ========================================
echo.

cd /d "%~dp0"

echo [1/3] Verificando arquivos...
if not exist "index.html" (
    echo ERRO: Arquivo index.html nao encontrado!
    pause
    exit
)

echo [2/3] Iniciando servidor HTTP na porta 8000...
start /min cmd /c "python -m http.server 8000"

timeout /t 3 /nobreak >nul

echo [3/3] Iniciando ngrok (tunel publico)...
start /min cmd /c "ngrok http 8000"

timeout /t 5 /nobreak >nul

echo.
echo ========================================
echo   SITE NO AR!
echo ========================================
echo.
echo Aguarde 10 segundos para obter a URL...
timeout /t 10 /nobreak >nul

echo.
echo Obtendo URL publica do ngrok...

REM Obter URL do ngrok
for /f "tokens=*" %%a in ('curl -s http://localhost:4040/api/tunnels ^| findstr "public_url"') do (
    set "url_line=%%a"
)

REM Extrair apenas a URL
for /f "tokens=2 delims=:" %%b in ("%url_line%") do (
    for /f "tokens=1 delims=," %%c in ("%%b") do (
        set "url=%%c"
    )
)

set "url=%url:~2,-1%"

echo.
echo ========================================
echo   URL DO SITE:
echo   %url%
echo ========================================
echo.
echo Abrindo pagina com QR Code...

REM Criar HTML temporario com a URL
echo ^<!DOCTYPE html^> > "%temp%\qrcode-pousada.html"
echo ^<html^>^<head^>^<meta charset="UTF-8"^>^<title^>Pousada - Acesso Rapido^</title^> >> "%temp%\qrcode-pousada.html"
echo ^<style^>body{font-family:Arial;text-align:center;padding:50px;background:linear-gradient(135deg,#667eea,#764ba2);color:white}.box{background:white;color:#333;padding:40px;border-radius:20px;max-width:600px;margin:0 auto;box-shadow:0 20px 60px rgba(0,0,0,0.3)}h1{margin-bottom:20px}img{margin:30px 0;background:white;padding:20px;border-radius:15px}.link{background:#f5f5f5;padding:20px;border-radius:10px;margin:20px 0;word-break:break-all;color:#667eea;font-weight:bold;font-size:18px}.btn{display:inline-block;background:#667eea;color:white;padding:15px 40px;border-radius:30px;text-decoration:none;margin:20px 0;font-weight:bold}.btn:hover{background:#764ba2}^</style^>^</head^> >> "%temp%\qrcode-pousada.html"
echo ^<body^>^<div class="box"^>^<h1^>🏨 Pousada Sao Jose^</h1^> >> "%temp%\qrcode-pousada.html"
echo ^<img src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=%url%" alt="QR Code"^> >> "%temp%\qrcode-pousada.html"
echo ^<div class="link"^>%url%^</div^> >> "%temp%\qrcode-pousada.html"
echo ^<a href="%url%" class="btn" target="_blank"^>Abrir Site^</a^> >> "%temp%\qrcode-pousada.html"
echo ^<p^>Escaneie o QR Code com seu celular/tablet^</p^>^</div^>^</body^>^</html^> >> "%temp%\qrcode-pousada.html"

start "" "%temp%\qrcode-pousada.html"

echo.
echo ========================================
echo   INSTRUCOES:
echo ========================================
echo.
echo 1. Uma pagina com QR Code foi aberta
echo 2. Escaneie o QR Code com seu celular
echo 3. Ou copie a URL e cole no navegador
echo.
echo IMPORTANTE:
echo - NAO FECHE esta janela!
echo - O site so funciona enquanto estiver aberta
echo - Para parar o site, feche esta janela
echo.
echo ========================================
echo   Servidores rodando...
echo   Pressione qualquer tecla para parar
echo ========================================
pause >nul

echo.
echo Parando servidores...
taskkill /f /im python.exe >nul 2>&1
taskkill /f /im ngrok.exe >nul 2>&1
echo Site desligado!
timeout /t 2 /nobreak >nul
