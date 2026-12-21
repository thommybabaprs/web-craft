param(
    [ValidateSet("antigravity", "claude", "cursor", "codex", "project")]
    [string]$Target = "antigravity"
)

$ErrorActionPreference = "Stop"

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$SkillName = "web-craft"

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
New-Item -ItemType Directory -Path (Join-Path $Dest "references") -Force | Out-Null
New-Item -ItemType Directory -Path (Join-Path $Dest "scripts") -Force | Out-Null
New-Item -ItemType Directory -Path (Join-Path $Dest "examples") -Force | Out-Null

Copy-Item -Path (Join-Path $ScriptDir "SKILL.md") -Destination (Join-Path $Dest "SKILL.md") -Force
Copy-Item -Path (Join-Path $ScriptDir "references\*") -Destination (Join-Path $Dest "references") -Recurse -Force
Copy-Item -Path (Join-Path $ScriptDir "scripts\*") -Destination (Join-Path $Dest "scripts") -Recurse -Force
Copy-Item -Path (Join-Path $ScriptDir "examples\*") -Destination (Join-Path $Dest "examples") -Recurse -Force

Write-Host "Installed $SkillName to: $Dest" -ForegroundColor Green
Write-Host "Target mode: $Target"
