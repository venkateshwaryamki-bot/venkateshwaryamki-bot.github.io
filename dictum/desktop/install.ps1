# Dictum one-step installer for Windows.
# Paste into PowerShell:
#   irm https://raw.githubusercontent.com/venkateshwaryamki-bot/venkateshwaryamki-bot.github.io/main/dictum/desktop/install.ps1 | iex
#
# Downloads Dictum into %LOCALAPPDATA%\Dictum, adds a "Dictum" shortcut to the desktop and starts it.
# start.bat then installs Python (if missing) and Dictum's libraries on first run.

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$Repo = 'https://github.com/venkateshwaryamki-bot/venkateshwaryamki-bot.github.io/archive/refs/heads'
$ZipUrls = @("$Repo/main.zip", "$Repo/ccr-c0b036c6-qbd24o.zip")   # main first; the second is only a fallback
$Dest   = Join-Path $env:LOCALAPPDATA 'Dictum'

function Step($msg) { Write-Host "  > $msg" -ForegroundColor Cyan }

Write-Host ""
Write-Host "  Dictum installer" -ForegroundColor Green
Write-Host ""

try {
    Step "Downloading Dictum..."
    $work = Join-Path $env:TEMP ("dictum-install-" + [guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Path $work | Out-Null
    $src = $null
    foreach ($url in $ZipUrls) {
        try {
            $zip = Join-Path $work 'dictum.zip'
            Invoke-WebRequest -Uri $url -OutFile $zip -UseBasicParsing
            Expand-Archive -Path $zip -DestinationPath $work -Force
            Remove-Item $zip -Force
            $src = Get-ChildItem -Path $work -Directory | Where-Object { Test-Path (Join-Path $_.FullName 'dictum\desktop\dictum.py') } | Select-Object -First 1
            if ($src) { break }
        } catch { }
    }
    if (-not $src) { throw "Couldn't download Dictum." }

    Step "Installing to $Dest ..."
    New-Item -ItemType Directory -Path $Dest -Force | Out-Null
    Copy-Item -Path (Join-Path $src.FullName 'dictum\desktop\*') -Destination $Dest -Recurse -Force
    Get-ChildItem -Path $Dest -Recurse -File | Unblock-File -ErrorAction SilentlyContinue
    Remove-Item -Path $work -Recurse -Force -ErrorAction SilentlyContinue

    Step "Adding a Dictum shortcut to your desktop..."
    try {
        $desktop = [Environment]::GetFolderPath('Desktop')
        $shell = New-Object -ComObject WScript.Shell
        $lnk = $shell.CreateShortcut((Join-Path $desktop 'Dictum.lnk'))
        $lnk.TargetPath = Join-Path $Dest 'start.bat'
        $lnk.WorkingDirectory = $Dest
        $lnk.Description = 'Hold Right Ctrl and talk to type in any app'
        $lnk.Save()
    } catch {
        Write-Host "    (Couldn't create the shortcut - start Dictum from $Dest\start.bat)" -ForegroundColor Yellow
    }

    Write-Host ""
    Write-Host "  Installed. Starting Dictum now..." -ForegroundColor Green
    Write-Host "  Next time, double-click the Dictum icon on your desktop." -ForegroundColor Green
    Write-Host ""
    Start-Process -FilePath (Join-Path $Dest 'start.bat') -WorkingDirectory $Dest
}
catch {
    Write-Host ""
    Write-Host "  Install failed: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "  Check this PC is online and try again." -ForegroundColor Red
}
