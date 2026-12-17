#Requires -Version 5.1
<#
  Build Havoc Cine Installer (the managed installer) locally.

    powershell -File scripts/build-installer.ps1             # build everything, print the exe path
    powershell -File scripts/build-installer.ps1 -Run        # ...and launch the installer
    powershell -File scripts/build-installer.ps1 -SkipApp    # reuse the existing app release build
    powershell -File scripts/build-installer.ps1 -RebuildApp # force a fresh app release build
    powershell -File scripts/build-installer.ps1 -Channel beta   # stamp the build as beta

  Or through pnpm for a plain build: pnpm installer. Pass switches straight through
  (pnpm installer -Run), but a literal "--" reaching PowerShell is rejected as a parameter
  name, so when in doubt call the script directly:
  powershell -File scripts/build-installer.ps1 -Run

  The frontend stamps itself from HAVOC_CHANNEL at build time: only "stable" clears the
  Beta label the app shows in About. -Channel sets it when this script builds the app;
  without it, an existing HAVOC_CHANNEL is respected, and the default is stable.

  Steps:
    1. app release build (pnpm tauri build --no-bundle) when havoc.exe is missing or -RebuildApp
    2. standalone uninstaller (no payload, small)
    3. payload assembly + verification (make-payload.mjs)
    4. Havoc Cine Installer build + embedded-payload verification

  The build lands in installer/src-tauri/target/release/ as
  havoc-cine-installer-v<version>-<channel>-windows.exe (for example
  havoc-cine-installer-v1.0.0-beta-windows.exe), alongside the raw
  havoc-cine-installer.exe the release scripts consume.

  No signing and no staging. scripts/release-beta.ps1 (or pnpm release:stable /
  pnpm release:beta) adds version checks, staging and signing for a local test build.
#>
[CmdletBinding()]
param(
  [switch]$Run,
  [switch]$SkipApp,
  [switch]$RebuildApp,
  [ValidateSet('stable', 'beta')]
  [string]$Channel
)

$ErrorActionPreference = 'Stop'
$repo = Split-Path -Parent $PSScriptRoot
Set-Location $repo

# The channel for the app stamp and the output name: an explicit -Channel wins, then an
# existing HAVOC_CHANNEL, then the documented stable default. The file name is only ever
# stable or beta, so any non-stable stamp is labelled beta to match what the app shows.
$channel = if ($PSBoundParameters.ContainsKey('Channel')) {
  $Channel
} elseif ($env:HAVOC_CHANNEL) {
  $env:HAVOC_CHANNEL
} else {
  'stable'
}
$nameChannel = if ($channel -eq 'stable') { 'stable' } else { 'beta' }

function Step([string]$text) { Write-Host "`n=== $text ===" -ForegroundColor Cyan }
function Invoke-Tool([string]$file, [string[]]$arguments) {
  & $file @arguments
  if ($LASTEXITCODE -ne 0) { throw "$file $($arguments -join ' ') failed with exit $LASTEXITCODE" }
}

if ($SkipApp -and $RebuildApp) { throw 'Use either -SkipApp or -RebuildApp, not both.' }

$appExe = 'src-tauri/target/release/havoc.exe'
$installer = 'installer/src-tauri/target/release/havoc-cine-installer.exe'

# No staged extension runtime means this build ships without extension support. The layer's
# sources are tracked while its jars are gitignored, so a jarless checkout looks "present but
# broken" to capstan-stage and it stops when sh cannot fetch the jars. Point it at a path that
# does not exist so the build takes the documented no-layer path instead.
if (-not (Test-Path -LiteralPath 'src-tauri/resources/capstan/capstan.jar')) {
  if (-not $env:HAVOC_CAPSTAN_OPTIONAL) {
    Write-Host 'No extension runtime staged; building without it (HAVOC_CAPSTAN_OPTIONAL=1).' -ForegroundColor Yellow
    $env:HAVOC_CAPSTAN_OPTIONAL = '1'
  }
  $noLayer = Join-Path $env:TEMP 'havoc-no-capstan-layer'
  Remove-Item -LiteralPath $noLayer -Recurse -Force -ErrorAction SilentlyContinue
  $env:HAVOC_CAPSTAN_SRC = $noLayer
}

# No staged game engine means this build ships tab-only games, which the payload script would
# otherwise refuse. Mirror the capstan fallback.
if (-not (Test-Path -LiteralPath 'src-tauri/resources/pokemon-engine/Havoc Cine.PokemonEngine.exe') -and -not $env:HAVOC_POKEMON_OPTIONAL) {
  Write-Host 'No game engine staged; shipping tab-only games (HAVOC_POKEMON_OPTIONAL=1).' -ForegroundColor Yellow
  $env:HAVOC_POKEMON_OPTIONAL = '1'
}

if (-not $SkipApp) {
  if ((Test-Path -LiteralPath $appExe) -and -not $RebuildApp) {
    Step "App build skipped (found $appExe; pass -RebuildApp to force)"
  } else {
    Step 'App release build (pnpm tauri build --no-bundle)'
    $env:HAVOC_CHANNEL = $channel
    Write-Host "  channel stamp: $env:HAVOC_CHANNEL"
    . (Join-Path $PSScriptRoot 'whisper-build-env.ps1')
    Invoke-Tool 'pnpm' @('tauri', 'build', '--no-bundle', '--features', 'asr-whisper')
  }
}
$payloadCore = if ($env:HAVOC_MUSIC_CORE_EXE) { $env:HAVOC_MUSIC_CORE_EXE } else { $appExe }
if (-not (Test-Path -LiteralPath $payloadCore)) {
  throw "Missing $payloadCore. Build Havoc Cine Core before creating the Installer payload."
}

Step 'Uninstaller build'
Invoke-Tool 'cargo' @('build', '--manifest-path', 'installer/src-tauri/Cargo.toml', '--release',
  '--no-default-features', '--features', 'tauri/custom-protocol', '--bin', 'havoc-cine-uninstall', '--locked')

Step 'Moonshine runtime'
Invoke-Tool 'powershell' @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'scripts/build-moonshine-worker.ps1')

Step 'Payload'
Invoke-Tool 'node' @('installer/scripts/make-payload.mjs')
Invoke-Tool 'node' @('scripts/verify-managed-payload.mjs')

Step 'Installer build'
Invoke-Tool 'cargo' @('build', '--manifest-path', 'installer/src-tauri/Cargo.toml', '--release',
  '--features', 'tauri/custom-protocol', '--bin', 'havoc-cine-installer', '--locked')
Invoke-Tool 'node' @('scripts/verify-managed-payload.mjs', '--embedded')

$version = (Get-Content src-tauri/tauri.conf.json -Raw | ConvertFrom-Json).version
$named = "installer/src-tauri/target/release/havoc-cine-installer-v$version-$nameChannel-windows.exe"
Copy-Item -LiteralPath $installer -Destination $named -Force
Write-Host "`nHavoc Cine Installer $version ($nameChannel) ready:" -ForegroundColor Green
Write-Host "  $((Resolve-Path $named).Path)"
Write-Host "  raw build output: $((Resolve-Path $installer).Path)"

if ($Run) {
  Step 'Launching Havoc Cine Installer'
  Start-Process -FilePath (Resolve-Path $named).Path
}
