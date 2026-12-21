#!/usr/bin/env bash
set -euo pipefail

TARGET="antigravity"
if [[ "${1:-}" == "--target" && -n "${2:-}" ]]; then
  TARGET="$2"
elif [[ -n "${1:-}" ]]; then
  TARGET="$1"
fi

SKILL_NAME="web-craft"
REPO_TAR_URL="https://github.com/thommybabaprs/web-craft/archive/refs/heads/main.tar.gz"

LOCAL_DIR=""
if [[ -n "${BASH_SOURCE[0]:-}" && -f "${BASH_SOURCE[0]}" ]]; then
  CANDIDATE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
  if [[ -f "$CANDIDATE/SKILL.md" ]]; then
    LOCAL_DIR="$CANDIDATE"
  fi
fi

TEMP_ROOT=""
cleanup() {
  if [[ -n "$TEMP_ROOT" && -d "$TEMP_ROOT" ]]; then
    rm -rf "$TEMP_ROOT"
  fi
}
trap cleanup EXIT

if [[ -n "$LOCAL_DIR" ]]; then
  SOURCE_DIR="$LOCAL_DIR"
else
  TEMP_ROOT="$(mktemp -d)"
  echo "Downloading web-craft from GitHub..."
  curl -fsSL "$REPO_TAR_URL" | tar -xz -C "$TEMP_ROOT"
  SOURCE_DIR="$TEMP_ROOT/web-craft-main"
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

rm -rf "$DEST"
mkdir -p "$DEST/references" "$DEST/scripts" "$DEST/examples"

cp "$SOURCE_DIR/SKILL.md" "$DEST/SKILL.md"
cp "$SOURCE_DIR/MANDATORY.md" "$DEST/MANDATORY.md"
cp -R "$SOURCE_DIR/references/." "$DEST/references/"
cp -R "$SOURCE_DIR/scripts/." "$DEST/scripts/"
cp -R "$SOURCE_DIR/examples/." "$DEST/examples/"

echo "Installed $SKILL_NAME to: $DEST"
echo "Target mode: $TARGET"
