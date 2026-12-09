---
name: setup
description: Provede uživatele nastavením prostředí a nového projektu z této šablony (macOS i Windows). Použij, když uživatel napíše /setup, chce „nastavit projekt / prostředí“, něco mu chybí (logo plugin, Node, npx, Chrome, Python, jq, Playwright MCP), nebo když kontext obsahuje hlášku „[setup] Kontrola prostředí šablony: chybí“.
user-invocable: true
---

# Setup šablony

Provádíš uživatele nastavením krok za krokem, česky a srozumitelně i pro začátečníka.
Seznam kontrol je ve skriptu `.claude/hooks/check-setup.sh`, instalační příkazy pro macOS i Windows v `README.md` › „Požadavky“. Neopisuj je z paměti, vždy je načti odtamtud.

## 1. Zjisti stav
- Spusť `bash .claude/hooks/check-setup.sh --all` a výsledek ukaž uživateli (co je OK, co CHYBÍ).
- Zjisti systém (`uname -s`: `Darwin` = macOS, `MINGW*`/`MSYS*` = Windows v Git Bash).
- Pokud nic nechybí, přeskoč na krok 4.

## 2. Doinstaluj, co chybí
- Přečti `README.md` › „Požadavky“ a pro každou chybějící položku vezmi příkaz pro uživatelův systém.
- U každé položky: vysvětli jednou větou, k čemu je, ukaž příkaz a **spusť ho jen s výslovným souhlasem**. Co vyžaduje grafický instalátor, heslo správce nebo nový terminál, nech udělat uživatele a počkej na potvrzení.
- Pořadí: git → Node.js → Chrome → Python → jq → Claude Code v terminálu (pokud chybí a je potřeba pro logo plugin) → logo plugin.
- nvm na macOS: pokud `~/.zshrc` neobsahuje načtení nvm, nabídni přidání řádků z README (poznámka 1). Jiné soubory mimo repozitář neměň.

## 3. Logo plugin
Instaluje se jednou na počítač (pro uživatele, ne do repozitáře). `.claude/settings.json` ho jen deklaruje.
- Je-li příkaz `claude` v PATH: se souhlasem spusť
  `claude plugin marketplace add kaankiziltug/logo-design-skill` a
  `claude plugin install logo-design@logo-design-skill`.
- Jinak dej uživateli na výběr: doinstalovat Claude Code do terminálu (README), nebo spustit `/plugin marketplace add …` a `/plugin install …` v terminálové verzi Claude Code. Ve VS Code příkaz `/plugin` není.
- Potom: nový chat nebo `/reload-plugins`.

## 4. Ověř a řekni, co je potřeba restartovat
- Znovu spusť `bash .claude/hooks/check-setup.sh --all`.
- Když node/npx chybí, ačkoli je Node nainstalovaný: VS Code ukončit úplně (macOS Cmd+Q, Windows zavřít všechna okna) a spustit znovu.

## 5. Nastavení projektu
Postupuj podle `README.md` › „Nový projekt“, od kroku, kde uživatel je:
- složka musí být důvěryhodná (jinak neběží hooky z `.claude/settings.json`),
- schválit MCP server `playwright` a ověřit ho přes `/mcp`,
- `/impeccable init` (vytvoří PRODUCT.md a DESIGN.md),
- vyplnit sekci `[DOPLNIT PRO PROJEKT]` v CLAUDE.md.

## Pravidla
- Nic neinstaluj ani nespouštěj bez souhlasu uživatele.
- Nepoužívej `sudo` a neměň systémová nastavení; když je to nutné, řekni to uživateli.
- Na konci shrň, co je hotové a co uživatel ještě musí udělat sám.
