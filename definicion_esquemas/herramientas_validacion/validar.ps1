# Script de validacion XSD usando .NET (sin dependencias externas)
# Uso: powershell -File validar.ps1

$ErrorActionPreference = 'Stop'
$base = $PSScriptRoot

$xsd = Join-Path $base 'contactos.xsd'
$xml = Join-Path $base 'contactos.xml'

$schemas = New-Object System.Xml.Schema.XmlSchemaSet
$schemas.Add($null, $xsd) | Out-Null

$settings = New-Object System.Xml.XmlReaderSettings
$settings.ValidationType = [System.Xml.ValidationType]::Schema
$settings.Schemas = $schemas

$errores = 0
$settings.add_ValidationEventHandler({
    param($sender, $e)
    $script:errores++
    Write-Host ("ERROR linea {0}: {1}" -f $e.Exception.LineNumber, $e.Message) -ForegroundColor Red
})

$reader = [System.Xml.XmlReader]::Create($xml, $settings)
while ($reader.Read()) { }
$reader.Close()

if ($errores -eq 0) {
    Write-Host "OK: $xml valida correctamente contra $xsd" -ForegroundColor Green
} else {
    Write-Host "Total de errores: $errores" -ForegroundColor Yellow
}
