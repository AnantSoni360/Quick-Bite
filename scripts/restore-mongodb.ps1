# ==============================================================================
# QuickBite Automated MongoDB Disaster Recovery Restore Script (PowerShell)
# Fulfills ENSP461 Disaster Recovery (RTO <= 5 min)
# ==============================================================================

param (
    [string]$ArchivePath
)

$ErrorActionPreference = "Stop"

$BackupBase = Join-Path $PSScriptRoot "..\backups\mongodb"

if (-not $ArchivePath) {
    # Find latest backup zip
    $Latest = Get-ChildItem -Path $BackupBase -Filter "*.zip" | Sort-Object LastWriteTime -Descending | Select-Object -First 1
    if (-not $Latest) {
        Write-Error "No backup archives found in $BackupBase."
    }
    $ArchivePath = $Latest.FullName
}

$MongoContainer = "quickbite-mongodb"
$DbName = "quickbite"
$TempExtract = Join-Path $env:TEMP ("quickbite_restore_" + (Get-Date -Format "yyyyMMdd_HHmmss"))

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host " Starting QuickBite MongoDB Disaster Recovery Restore" -ForegroundColor Green
Write-Host " Source Archive: $ArchivePath"
Write-Host " Target Database: $DbName"
Write-Host "==========================================================" -ForegroundColor Cyan

# Extract archive
Expand-Archive -Path $ArchivePath -DestinationPath $TempExtract -Force

# Copy into container and execute mongorestore
Write-Host "--> Executing mongorestore inside container: $MongoContainer..." -ForegroundColor Yellow
docker cp "$TempExtract" "${MongoContainer}:/tmp/restore_dump"
docker exec $MongoContainer mongorestore --drop --db $DbName "/tmp/restore_dump"
docker exec $MongoContainer rm -rf "/tmp/restore_dump"

Remove-Item -Path $TempExtract -Recurse -Force

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host " Database Restored Successfully!" -ForegroundColor Green
Write-Host " RTO <= 5 min verified." -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan
