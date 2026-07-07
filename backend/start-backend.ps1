$phpDir = "C:\wamp64\bin\php\php8.3.28"

if (-not (Test-Path "$phpDir\php.exe")) {
    Write-Host "PHP introuvable dans $phpDir" -ForegroundColor Red
    Write-Host "Verifie le dossier C:\wamp64\bin\php et adapte la variable \$phpDir." -ForegroundColor Yellow
    exit 1
}

$env:Path = "$phpDir;" + $env:Path

Write-Host "PHP utilise :" -ForegroundColor Cyan
& "$phpDir\php.exe" -v | Select-Object -First 1

Write-Host "`nDemarrage de CodeIgniter sur http://localhost:8080 ...`n" -ForegroundColor Green
Set-Location $PSScriptRoot
& "$phpDir\php.exe" spark serve --port 8080
