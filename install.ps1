param(
    [ValidateSet("antigravity", "claude", "cursor", "codex", "project")]
    [string]$Target = "antigravity",
    [switch]$Force
)

$ErrorActionPreference = "Stop"

$SkillName = "web-craft"
$RepoZipUrl = "https://github.com/thommybabaprs/web-craft/archive/refs/heads/main.zip"

$LocalSkillDir = $null
if ($MyInvocation.MyCommand.Path) {
    $ScriptRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
    $Candidate = Join-Path $ScriptRoot "skills\web-craft"
    if (Test-Path (Join-Path $Candidate "SKILL.md")) {
        $LocalSkillDir = $Candidate
    }
}

$TempRoot = $null
try {
    if ($LocalSkillDir) {
        $SourceDir = $LocalSkillDir
    } else {
        $TempRoot = Join-Path ([System.IO.Path]::GetTempPath()) ("web-craft-" + [System.Guid]::NewGuid().ToString("N"))
        New-Item -ItemType Directory -Path $TempRoot -Force | Out-Null
        $ZipPath = Join-Path $TempRoot "web-craft.zip"
        Write-Host "Downloading web-craft from GitHub..."
        Invoke-WebRequest -Uri $RepoZipUrl -OutFile $ZipPath -UseBasicParsing
        Expand-Archive -Path $ZipPath -DestinationPath $TempRoot -Force
        $SourceDir = Join-Path $TempRoot "web-craft-main\skills\web-craft"
    }

    switch ($Target) {
        "antigravity" { $Dest = Join-Path $HOME ".gemini\config\skills\$SkillName" }
        "claude"      { $Dest = Join-Path $HOME ".claude\skills\$SkillName" }
        "cursor"      { $Dest = Join-Path $HOME ".cursor\skills\$SkillName" }
        "codex"       { $Dest = Join-Path $HOME ".codex\skills\$SkillName" }
        "project"     { $Dest = Join-Path (Get-Location) ".agents\skills\$SkillName" }
    }

    if (Test-Path $Dest) {
        if ($Force) {
            Remove-Item -Path $Dest -Recurse -Force
        } else {
            $Stamp = Get-Date -Format "yyyyMMdd-HHmmss"
            $Backup = "$Dest.backup-$Stamp"
            Copy-Item -Path $Dest -Destination $Backup -Recurse -Force
            Write-Host "Backed up existing install to: $Backup" -ForegroundColor Yellow
            # Update only skill-managed paths; leave user notes/files untouched
            foreach ($Managed in @("SKILL.md", "references", "scripts", "examples")) {
                $TargetItem = Join-Path $Dest $Managed
                if (Test-Path $TargetItem) {
                    Remove-Item -Path $TargetItem -Recurse -Force
                }
            }
        }
    }

    New-Item -ItemType Directory -Path $Dest -Force | Out-Null
    Copy-Item -Path (Join-Path $SourceDir "SKILL.md") -Destination (Join-Path $Dest "SKILL.md") -Force
    foreach ($Folder in @("references", "scripts", "examples")) {
        $SrcFolder = Join-Path $SourceDir $Folder
        if (Test-Path $SrcFolder) {
            New-Item -ItemType Directory -Path (Join-Path $Dest $Folder) -Force | Out-Null
            Copy-Item -Path (Join-Path $SrcFolder "*") -Destination (Join-Path $Dest $Folder) -Recurse -Force
        }
    }

    Write-Host "Installed $SkillName to: $Dest" -ForegroundColor Green
    Write-Host "Target mode: $Target (existing custom notes preserved unless -Force was used)"
} finally {
    if ($TempRoot -and (Test-Path $TempRoot)) {
        Remove-Item -Path $TempRoot -Recurse -Force -ErrorAction SilentlyContinue
    }
}
