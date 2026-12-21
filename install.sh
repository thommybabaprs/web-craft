#!/usr/bin/env bash
set -euo pipefail

TARGET="antigravity"
if [[ "${1:-}" == "--target" && -n "${2:-}" ]]; then
  TARGET="$2"
elif [[ -n "${1:-}" ]]; then
  TARGET="$1"
fi

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_NAME="web-craft"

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

rm -rf "$DEST"
mkdir -p "$DEST/references" "$DEST/scripts" "$DEST/examples"

cp "$SCRIPT_DIR/SKILL.md" "$DEST/SKILL.md"
cp -R "$SCRIPT_DIR/references/." "$DEST/references/"
cp -R "$SCRIPT_DIR/scripts/." "$DEST/scripts/"
cp -R "$SCRIPT_DIR/examples/." "$DEST/examples/"

echo "Installed $SKILL_NAME to: $DEST"
echo "Target mode: $TARGET"
