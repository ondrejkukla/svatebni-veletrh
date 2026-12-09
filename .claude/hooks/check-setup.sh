#!/usr/bin/env bash
# Kontrola prostředí šablony (macOS a Windows/Git Bash).
# Jen čte, nic neinstaluje ani nemění. Vždy končí kódem 0, aby nikdy neblokovala start chatu.
#
# Použití:
#   bash .claude/hooks/check-setup.sh         režim hooku: mlčí, když je vše v pořádku;
#                                             jinak vypíše krátkou zprávu pro Clauda
#   bash .claude/hooks/check-setup.sh --all   tabulka všech položek (pro skill /setup a lidi)
#
# Instalační příkazy pro jednotlivé položky jsou v README.md › Požadavky.

mode="hook"
[ "${1:-}" = "--all" ] && mode="all"

missing=()   # povinné položky, které chybí
rows=()      # řádky tabulky pro --all

# Přidá výsledek jedné kontroly. $1 = OK/CHYBÍ/DOPORUČENO, $2 = název, $3 = detail
add() {
  rows+=("[$1] $2${3:+: $3}")
  [ "$1" = "CHYBÍ" ] && missing+=("$2${3:+ ($3)}")
  return 0
}

# Vypíše první řádek verze příkazu, nebo nic
version_of() {
  "$@" 2>/dev/null | head -n 1
}

# --- Git ---------------------------------------------------------------
if command -v git >/dev/null 2>&1; then
  add "OK" "git" "$(version_of git --version)"
else
  add "CHYBÍ" "git" ""
fi

# --- Node.js a npx (Playwright MCP) -------------------------------------
# Kontroluje PATH procesu Claude Code. Když Node nainstalovaný je, ale tady chybí,
# VS Code nebyl po instalaci restartován a Playwright MCP se nespustí.
node_hint="pokud je nainstalovaný, ukonči VS Code úplně a spusť znovu"
if command -v node >/dev/null 2>&1; then
  add "OK" "node" "$(version_of node -v)"
else
  add "CHYBÍ" "node" "$node_hint"
fi
if command -v npx >/dev/null 2>&1; then
  add "OK" "npx" "$(version_of npx -v)"
else
  add "CHYBÍ" "npx" "$node_hint"
fi

# --- Python 3.8+ (skripty logo skillu) ----------------------------------
# Na Windows bývá python3 jen odkaz do Microsoft Store, proto se každý kandidát opravdu spustí.
python_ok=""
for py in "python3" "python" "py -3"; do
  set -- $py
  command -v "$1" >/dev/null 2>&1 || continue
  if "$@" -c 'import sys; sys.exit(0 if sys.version_info >= (3, 8) else 1)' >/dev/null 2>&1; then
    python_ok="$(version_of "$@" --version) [$py]"
    break
  fi
done
if [ -n "$python_ok" ]; then
  add "OK" "python 3.8+" "$python_ok"
else
  add "CHYBÍ" "python 3.8+" ""
fi

# --- jq (web-quality-audit/scripts/analyze.sh) --------------------------
if command -v jq >/dev/null 2>&1; then
  add "OK" "jq" "$(version_of jq --version)"
else
  add "CHYBÍ" "jq" ""
fi

# --- Google Chrome (prohlížeč pro Playwright MCP a export PNG loga) -----
chrome=""
candidates=(
  "/Applications/Google Chrome.app"
  "$HOME/Applications/Google Chrome.app"
  "/c/Program Files/Google/Chrome/Application/chrome.exe"
  "/c/Program Files (x86)/Google/Chrome/Application/chrome.exe"
)
if [ -n "${LOCALAPPDATA:-}" ] && command -v cygpath >/dev/null 2>&1; then
  candidates+=("$(cygpath -u "$LOCALAPPDATA")/Google/Chrome/Application/chrome.exe")
fi
for c in "${candidates[@]}"; do
  if [ -e "$c" ]; then chrome="$c"; break; fi
done
if [ -n "$chrome" ]; then
  add "OK" "chrome" "$chrome"
else
  add "CHYBÍ" "chrome" ""
fi

# --- Logo design plugin (globální, není v repozitáři) -------------------
plugins_file="${CLAUDE_CONFIG_DIR:-$HOME/.claude}/plugins/installed_plugins.json"
if [ -f "$plugins_file" ] && grep -q '"logo-design@logo-design-skill"' "$plugins_file"; then
  add "OK" "logo plugin" "logo-design@logo-design-skill"
else
  add "CHYBÍ" "logo plugin" "logo-design@logo-design-skill není nainstalovaný"
fi

# --- Claude Code v terminálu (jen doporučení) ---------------------------
# Potřeba jen pro instalaci pluginu z terminálu, ve VS Code příkaz /plugin není.
if command -v claude >/dev/null 2>&1; then
  add "OK" "claude (CLI)" "$(version_of claude --version)"
else
  add "DOPORUČENO" "claude (CLI)" "příkaz claude není v PATH, potřeba pro instalaci pluginu z terminálu"
fi

# --- Výstup ------------------------------------------------------------
if [ "$mode" = "all" ]; then
  printf '%s\n' "${rows[@]}"
  if [ ${#missing[@]} -eq 0 ]; then
    echo "Výsledek: všechny povinné položky jsou v pořádku."
  else
    echo "Výsledek: chybí ${#missing[@]} povinných položek. Instalace viz README.md › Požadavky."
  fi
elif [ ${#missing[@]} -gt 0 ]; then
  echo "[setup] Kontrola prostředí šablony: chybí"
  for m in "${missing[@]}"; do echo "- $m"; done
  echo "Řekni to uživateli hned v první odpovědi a nabídni mu /setup (skill setup), který ho provede instalací."
fi

exit 0
