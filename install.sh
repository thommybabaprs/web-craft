#!/usr/bin/env bash
set -euo pipefail

TARGET="antigravity"
FORCE=0

while [[ $# -gt 0 ]]; do
  case "$1" in
    --target)
      TARGET="${2:-}"
      shift 2
      ;;
    --force)
      FORCE=1
      shift
      ;;
    *)
      TARGET="$1"
      shift
      ;;
  esac
done

SKILL_NAME="web-craft"
REPO_TAR_URL="https://github.com/thommybabaprs/web-craft/archive/refs/heads/main.tar.gz"

LOCAL_SKILL_DIR=""
if [[ -n "${BASH_SOURCE[0]:-}" && -f "${BASH_SOURCE[0]}" ]]; then
  SCRIPT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
  if [[ -f "$SCRIPT_ROOT/skills/web-craft/SKILL.md" ]]; then
    LOCAL_SKILL_DIR="$SCRIPT_ROOT/skills/web-craft"
  fi
fi

TEMP_ROOT=""
cleanup() {
  if [[ -n "$TEMP_ROOT" && -d "$TEMP_ROOT" ]]; then
    rm -rf "$TEMP_ROOT"
  fi
}
trap cleanup EXIT

if [[ -n "$LOCAL_SKILL_DIR" ]]; then
  SOURCE_DIR="$LOCAL_SKILL_DIR"
else
  TEMP_ROOT="$(mktemp -d)"
  echo "Downloading web-craft from GitHub..."
  curl -fsSL "$REPO_TAR_URL" | tar -xz -C "$TEMP_ROOT"
  SOURCE_DIR="$TEMP_ROOT/web-craft-main/skills/web-craft"
fi

case "$TARGET" in
  antigravity) DEST="$HOME/.gemini/config/skills/$SKILL_NAME" ;;
  claude)      DEST="$HOME/.claude/skills/$SKILL_NAME" ;;
  cursor)      DEST="$HOME/.cursor/skills/$SKILL_NAME" ;;
  codex)       DEST="$HOME/.codex/skills/$SKILL_NAME" ;;
  project)     DEST="$(pwd)/.agents/skills/$SKILL_NAME" ;;
  *)
    echo "Unknown target: $TARGET (use: antigravity | claude | cursor | codex | project)" >&2
    exit 1
    ;;
esac

if [[ -d "$DEST" ]]; then
  if [[ "$FORCE" -eq 1 ]]; then
    rm -rf "$DEST"
  else
    BACKUP="${DEST}.backup-$(date +%Y%m%d-%H%M%S)"
    cp -R "$DEST" "$BACKUP"
    echo "Backed up existing install to: $BACKUP"
    # Update only skill-managed paths; leave custom user notes/files untouched
    rm -rf "$DEST/SKILL.md" "$DEST/references" "$DEST/scripts" "$DEST/examples"
  fi
fi

mkdir -p "$DEST/references" "$DEST/scripts" "$DEST/examples"
cp "$SOURCE_DIR/SKILL.md" "$DEST/SKILL.md"
cp -R "$SOURCE_DIR/references/." "$DEST/references/"
cp -R "$SOURCE_DIR/scripts/." "$DEST/scripts/"
cp -R "$SOURCE_DIR/examples/." "$DEST/examples/"

echo "Installed $SKILL_NAME to: $DEST"
echo "Target mode: $TARGET (custom files preserved unless --force was used)"
