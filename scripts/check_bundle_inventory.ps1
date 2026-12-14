# Inventory the bundled Proxmark3 client bundle with SHA-256 hashes.
# Exits non-zero if proxmark3.exe or any expected share subdirectory is missing/empty.
param(
    [string]$BundleDir = "src-tauri/binaries/proxmark3"
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path -LiteralPath $BundleDir)) {
    Write-Host "FAIL: bundle dir not found: $BundleDir"
    exit 1
}

$exe = Join-Path $BundleDir "proxmark3.exe"
if (-not (Test-Path -LiteralPath $exe)) {
    Write-Host "FAIL: proxmark3.exe missing"
    exit 1
}

$share = Join-Path $BundleDir "share/proxmark3"
$categories = @("cmdscripts","dictionaries","lualibs","luascripts","pyscripts","resources")

$missing = @()
foreach ($c in $categories) {
    $p = Join-Path $share $c
    if (-not (Test-Path -LiteralPath $p)) { $missing += $c; continue }
    $n = (Get-ChildItem -LiteralPath $p -Recurse -File).Count
    if ($n -eq 0) { $missing += "$c (empty)" }
}
if ($missing.Count -gt 0) {
    Write-Host ("FAIL: missing/empty categories: " + ($missing -join ", "))
    exit 1
}

$dlls = Get-ChildItem -LiteralPath $BundleDir -Filter "*.dll" -Recurse -File
$shareFiles = Get-ChildItem -LiteralPath $share -Recurse -File
$items = @()
$items += (Get-Item -LiteralPath $exe)
$items += $dlls
$items += $shareFiles

Write-Host "Bundle inventory: $BundleDir"
Write-Host ("  proxmark3.exe : 1")
Write-Host ("  DLLs          : " + $dlls.Count)
Write-Host ("  share files   : " + $shareFiles.Count)
foreach ($c in $categories) {
    $p = Join-Path $share $c
    $n = (Get-ChildItem -LiteralPath $p -Recurse -File).Count
    Write-Host ("    " + $c + ": " + $n)
}
Write-Host ("  total files   : " + $items.Count)
Write-Host ""

$hashes = foreach ($f in $items) {
    $h = (Get-FileHash -LiteralPath $f.FullName -Algorithm SHA256).Hash
    [PSCustomObject]@{ Path = $f.FullName.Substring((Resolve-Path $BundleDir).Path.Length + 1); SHA256 = $h }
}
$hashes | Format-Table -AutoSize

exit 0
