param(
    [ValidateSet("antigravity", "claude", "cursor", "codex", "project")]
    [string]$Target = "antigravity"
)

$ErrorActionPreference = "Stop"

$SkillName = "web-craft"
$RepoZipUrl = "https://github.com/thommybabaprs/web-craft/archive/refs/heads/main.zip"

$LocalDir = $null
if ($MyInvocation.MyCommand.Path) {
    $Candidate = Split-Path -Parent $MyInvocation.MyCommand.Path
    if (Test-Path (Join-Path $Candidate "SKILL.md")) {
        $LocalDir = $Candidate
    }
}

$TempRoot = $null
try {
    if ($LocalDir) {
        $SourceDir = $LocalDir
    } else {
        $TempRoot = Join-Path ([System.IO.Path]::GetTempPath()) ("web-craft-" + [System.Guid]::NewGuid().ToString("N"))
        New-Item -ItemType Directory -Path $TempRoot -Force | Out-Null
        $ZipPath = Join-Path $TempRoot "web-craft.zip"
        Write-Host "Downloading web-craft from GitHub..."
        Invoke-WebRequest -Uri $RepoZipUrl -OutFile $ZipPath -UseBasicParsing
        Expand-Archive -Path $ZipPath -DestinationPath $TempRoot -Force
        $SourceDir = Join-Path $TempRoot "web-craft-main"
    }

    switch ($Target) {
        "antigravity" { $Dest = Join-Path $HOME ".gemini\config\skills\$SkillName" }
        "claude"      { $Dest = Join-Path $HOME ".claude\skills\$SkillName" }
        "cursor"      { $Dest = Join-Path $HOME ".cursor\skills\$SkillName" }
        "codex"       { $Dest = Join-Path $HOME ".codex\skills\$SkillName" }
        "project"     { $Dest = Join-Path (Get-Location) ".agents\skills\$SkillName" }
    }

    if (Test-Path $Dest) {
        Remove-Item -Path $Dest -Recurse -Force
    }

    New-Item -ItemType Directory -Path $Dest -Force | Out-Null
    foreach ($Folder in @("references", "scripts", "examples")) {
        $SrcFolder = Join-Path $SourceDir $Folder
        if (Test-Path $SrcFolder) {
            New-Item -ItemType Directory -Path (Join-Path $Dest $Folder) -Force | Out-Null
            Copy-Item -Path (Join-Path $SrcFolder "*") -Destination (Join-Path $Dest $Folder) -Recurse -Force
        }
    }
    foreach ($RootFile in @("SKILL.md", "MANDATORY.md")) {
        $SrcFile = Join-Path $SourceDir $RootFile
        if (Test-Path $SrcFile) {
            Copy-Item -Path $SrcFile -Destination (Join-Path $Dest $RootFile) -Force
        }
    }

    Write-Host "Installed $SkillName to: $Dest" -ForegroundColor Green
    Write-Host "Target mode: $Target"
} finally {
    if ($TempRoot -and (Test-Path $TempRoot)) {
        Remove-Item -Path $TempRoot -Recurse -Force -ErrorAction SilentlyContinue
    }
}
