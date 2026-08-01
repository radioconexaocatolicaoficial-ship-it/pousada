@echo off
chcp 65001 >nul
title 🏨 Pousada São José - Site Online
color 0A

echo.
echo ═══════════════════════════════════════════════════════════
echo   🏨 POUSADA SÃO JOSÉ DE ANCHIETA
echo   Iniciando site online...
echo ═══════════════════════════════════════════════════════════
echo.

cd /d "%~dp0"

echo ✓ Pasta do projeto: %CD%
echo.

echo [Passo 1/2] Iniciando servidor HTTP local...
start "Servidor HTTP - Pousada" /min cmd /k "title Servidor HTTP (Porta 8000) & echo Servidor HTTP rodando na porta 8000... & python -m http.server 8000"

echo ✓ Servidor iniciado na porta 8000
timeout /t 3 /nobreak >nul

echo.
echo [Passo 2/2] Iniciando túnel público (ngrok)...
start "Ngrok - Pousada" cmd /k "title Ngrok Tunnel & color 0B & echo Aguarde o ngrok conectar... & ngrok http 8000"

echo ✓ Ngrok iniciando...
echo.
echo ═══════════════════════════════════════════════════════════
echo   ⏳ AGUARDE 15 SEGUNDOS...
echo   O ngrok está estabelecendo a conexão pública
echo ═══════════════════════════════════════════════════════════
timeout /t 15 /nobreak

echo.
echo ═══════════════════════════════════════════════════════════
echo   ✅ SITE NO AR!
echo ═══════════════════════════════════════════════════════════
echo.
echo 📋 Obtendo URL pública...
echo.

powershell -Command "try { $response = Invoke-RestMethod -Uri 'http://localhost:4040/api/tunnels' -UseBasicParsing; $url = $response.tunnels[0].public_url; Write-Host ''; Write-Host '╔════════════════════════════════════════════════════════════════╗' -ForegroundColor Green; Write-Host '║  URL DO SEU SITE:' -ForegroundColor Green; Write-Host '║' -ForegroundColor Green; Write-Host \"║  $url\" -ForegroundColor Cyan; Write-Host '║' -ForegroundColor Green; Write-Host '╚════════════════════════════════════════════════════════════════╝' -ForegroundColor Green; Write-Host ''; Write-Host '📱 COMO ACESSAR:' -ForegroundColor Yellow; Write-Host ''; Write-Host '1. Copie a URL acima' -ForegroundColor White; Write-Host '2. Cole no navegador do celular/tablet/computador' -ForegroundColor White; Write-Host '3. Primeira vez: clique em Visit Site no aviso do ngrok' -ForegroundColor White; Write-Host ''; Write-Host '✅ Abrindo página com QR Code...' -ForegroundColor Green; $html = \"<!DOCTYPE html><html><head><meta charset='UTF-8'><title>Pousada - Acesso</title><style>*{margin:0;padding:0;box-sizing:border-box}body{font-family:'Segoe UI',sans-serif;background:linear-gradient(135deg,#667eea 0%%,#764ba2 100%%);min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px}.container{background:white;border-radius:20px;padding:40px;box-shadow:0 20px 60px rgba(0,0,0,0.3);text-align:center;max-width:600px;width:100%%}h1{color:#333;margin-bottom:20px;font-size:32px}.qr{background:white;padding:20px;border-radius:15px;margin:30px auto;display:inline-block;box-shadow:0 4px 15px rgba(0,0,0,0.1)}.link-box{background:#f5f5f5;padding:20px;border-radius:10px;margin:20px 0;word-break:break-all}.link{color:#667eea;font-weight:bold;font-size:16px;text-decoration:none}.btn{display:inline-block;background:linear-gradient(135deg,#667eea 0%%,#764ba2 100%%);color:white;padding:15px 40px;border-radius:30px;text-decoration:none;margin-top:20px;font-weight:bold;font-size:18px}.btn:hover{transform:translateY(-2px);box-shadow:0 5px 20px rgba(102,126,234,0.4)}.info{background:#e8f4f8;padding:20px;border-radius:10px;margin-top:20px;text-align:left;font-size:14px;line-height:1.8}</style></head><body><div class='container'><h1>🏨 Pousada São José</h1><div class='qr'><img src='https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=$url' alt='QR Code'></div><div class='link-box'><a href='$url' class='link' target='_blank'>$url</a></div><a href='$url' class='btn' target='_blank'>🚀 ABRIR SITE</a><div class='info'><strong>📱 Como usar:</strong><br>• <strong>Celular/Tablet:</strong> Escaneie o QR Code<br>• <strong>Computador:</strong> Clique no botão acima<br>• <strong>Compartilhar:</strong> Copie a URL e envie<br><br><strong style='color:#e74c3c'>⚠️ Primeira vez:</strong> O ngrok mostrará um aviso. Clique em 'Visit Site'.</div></div></body></html>\"; $html | Out-File -FilePath \"$env:TEMP\pousada-qrcode.html\" -Encoding UTF8; Start-Process \"$env:TEMP\pousada-qrcode.html\" } catch { Write-Host 'Erro ao obter URL. Aguarde mais alguns segundos e tente novamente.' -ForegroundColor Red }"

echo.
echo ═══════════════════════════════════════════════════════════
echo   💡 DICAS:
echo ═══════════════════════════════════════════════════════════
echo.
echo • NÃO FECHE as janelas do Servidor HTTP e Ngrok
echo • O site só funciona enquanto elas estiverem abertas
echo • Para PARAR o site, feche ambas as janelas
echo • Você pode minimizar esta janela
echo.
echo ═══════════════════════════════════════════════════════════
echo.
echo Pressione qualquer tecla para FECHAR este assistente
echo (o site continuará rodando nas outras janelas)
echo ═══════════════════════════════════════════════════════════
pause >nul

echo.
echo ✓ Assistente fechado. Site continua rodando!
echo   Para parar: feche as janelas "Servidor HTTP" e "Ngrok Tunnel"
timeout /t 3 /nobreak >nul
