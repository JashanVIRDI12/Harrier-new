# Packages public_html into public_html.zip (includes hidden .htaccess)
Add-Type -AssemblyName System.IO.Compression.FileSystem
$root = Split-Path -Parent $PSScriptRoot
$src = Join-Path $root "public_html"
$zip = Join-Path $root "public_html.zip"
if (Test-Path -LiteralPath $zip) { Remove-Item -LiteralPath $zip -Force }
[System.IO.Compression.ZipFile]::CreateFromDirectory(
  $src,
  $zip,
  [System.IO.Compression.CompressionLevel]::Optimal,
  $true
)
Write-Host "Zipped $zip"
