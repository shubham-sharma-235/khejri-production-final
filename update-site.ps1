<#
  update-site.ps1 - copy a new version of the Khejri Journeys site into your EXISTING git repo.

  Why: the zip you receive has no .git folder. Unzipping it as a new folder (or replacing the
  whole folder) makes GitHub Desktop think it's a brand-new repository. This script instead
  mirrors the new code INTO your existing repo folder, so GitHub Desktop just shows the changes.

  It keeps:   .git, node_modules, .next, .vercel, .env, .env.local, .env.*.local
  It deletes: files that no longer exist in the new version (so old pages can't break the build)

  Easiest use: put this file (and update-site.bat) in your repo folder, download the new
  khejri-journeys.zip to your Downloads folder, then double-click update-site.bat.
#>
param(
  [string]$Repo,   # your git repo folder (default: this script's folder, if it is a repo)
  [string]$Source  # new version: a .zip or an unzipped folder (default: newest khejri-journeys*.zip in Downloads)
)

$ErrorActionPreference = "Stop"
function Fail($msg) { Write-Host "`n$msg" -ForegroundColor Red; exit 1 }

# ---------- 1. Find the repo ----------
if (-not $Repo) {
  if (Test-Path (Join-Path $PSScriptRoot ".git")) { $Repo = $PSScriptRoot }
  else {
    Add-Type -AssemblyName System.Windows.Forms
    $dlg = New-Object System.Windows.Forms.FolderBrowserDialog
    $dlg.Description = "Choose your Khejri Journeys GIT REPOSITORY folder (the one GitHub Desktop uses)"
    if ($dlg.ShowDialog() -ne "OK") { Fail "Cancelled." }
    $Repo = $dlg.SelectedPath
  }
}
$Repo = (Resolve-Path $Repo).Path
if (-not (Test-Path (Join-Path $Repo ".git"))) {
  Fail "'$Repo' is not a git repository (no .git folder).`nChoose the folder GitHub Desktop shows under 'Repository > Show in Explorer'."
}
# Safety: only ever mirror into this project's repo, never some other folder
$repoPkg = Join-Path $Repo "package.json"
if (Test-Path $repoPkg) {
  $name = (Get-Content $repoPkg -Raw | ConvertFrom-Json).name
  if ($name -ne "khejri-journeys") { Fail "'$Repo' contains a different project ('$name'). Stopping to keep it safe." }
} else {
  Write-Host "'$Repo' has no package.json - it doesn't look like the Khejri Journeys project." -ForegroundColor Yellow
  if ((Read-Host "Type YES to use it anyway") -cne "YES") { Fail "Cancelled - nothing changed." }
}

# ---------- 2. Find the new version ----------
if (-not $Source) {
  $here = $PSScriptRoot
  if ((Test-Path (Join-Path $here "package.json")) -and -not (Test-Path (Join-Path $here ".git"))) {
    $Source = $here   # script is running from an unzipped new version
  } else {
    $downloads = Join-Path $env:USERPROFILE "Downloads"
    $zip = Get-ChildItem $downloads -Filter "khejri-journeys*.zip" -ErrorAction SilentlyContinue |
      Sort-Object @{ Expression = { $_.Name -like "*windows-offline*" } }, @{ Expression = "LastWriteTime"; Descending = $true } |
      Select-Object -First 1
    if (-not $zip) { Fail "No khejri-journeys*.zip found in $downloads. Pass -Source <zip or folder>." }
    $Source = $zip.FullName
  }
}
$Source = (Resolve-Path $Source).Path

$temp = $null
if ($Source -like "*.zip") {
  $temp = Join-Path $env:TEMP ("khejri-update-" + [guid]::NewGuid())
  Write-Host "Unzipping $Source ..."
  Expand-Archive -Path $Source -DestinationPath $temp
  $Source = $temp
}
# The zip contains a top-level "khejri-journeys" folder - find the folder that has package.json
$pkg = Get-ChildItem $Source -Filter package.json -Recurse -Depth 2 |
  Where-Object { $_.FullName -notmatch "node_modules" } | Select-Object -First 1
if (-not $pkg) { Fail "Couldn't find package.json in the new version." }
$from = $pkg.DirectoryName
if ($from -eq $Repo) { Fail "The new version and the repo are the same folder." }

# ---------- 3. Confirm ----------
Write-Host ""
Write-Host "  New version : $from"
Write-Host "  Your repo   : $Repo" -ForegroundColor Cyan
Write-Host ""
Write-Host "Files in the repo will be replaced with the new version, and files that no longer exist"
Write-Host "will be removed. .git, node_modules, .next, .vercel and your .env files are kept."
$ok = Read-Host "Continue? (y/n)"
if ($ok -ne "y") { Fail "Cancelled - nothing changed." }

# ---------- 4. Mirror ----------
robocopy $from $Repo /MIR /XD .git node_modules .next .vercel /XF .env .env.local .env.development.local .env.production.local .env.test.local /NFL /NDL /NJH /NP | Out-Null
$code = $LASTEXITCODE
if ($temp) { Remove-Item $temp -Recurse -Force -ErrorAction SilentlyContinue }
if ($code -ge 8) { Fail "Copy failed (robocopy exit code $code). Close any editor or terminal using the folder and try again." }

Write-Host "`nDone. Next steps:" -ForegroundColor Green
Write-Host "  1. Open GitHub Desktop - it now lists the changed and deleted files."
Write-Host "  2. Write a summary (e.g. 'Update site'), click 'Commit to main', then 'Push origin'."
Write-Host "  3. Vercel deploys automatically. Optional local check first:  npm install  then  npm run build"
