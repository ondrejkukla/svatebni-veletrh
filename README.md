# web-template

Šablona pro tvorbu webů v čistém HTML a CSS (firemní weby, promo weby, landing pages, portfolia) s nastavením pro Claude Code.

## Co šablona obsahuje

| Soubor / složka | Obsah |
|---|---|
| `index.html` | minimální stránka: `lang="cs"`, viewport, odkaz na CSS |
| `css/style.css` | malý reset a CSS proměnné pro barvy, fonty a mezery |
| `img/` | složka na obrázky |
| `CLAUDE.md` | pravidla a postup práce pro Claude Code |
| `.claude/skills/impeccable/` | skill Impeccable (návrh a úpravy UI) |
| `.claude/agents/impeccable-*.md` | pomocní agenti Impeccable |
| `.claude/skills/accessibility`, `best-practices`, `core-web-vitals`, `performance`, `seo`, `web-quality-audit` | web-quality-skills (audit před dokončením) |
| `.claude/settings.json` | hooky (Impeccable, kontrola prostředí) a deklarace logo pluginu |
| `.claude/hooks/check-setup.sh` | kontrola prostředí, spouští se při startu každého chatu |
| `.claude/skills/setup/` | skill `/setup`: průvodce instalací a nastavením projektu |
| `.mcp.json` | Playwright MCP pro ověření v prohlížeči |
| `.gitignore` | tajné údaje (`.env`), systémové a editorové soubory, osobní nastavení, pracovní soubory Impeccable a Playwright |
| `.gitattributes` | konce řádků: skripty vždy LF, aby fungovaly i v Git Bash na Windows |

## Rychlý start

Otevři projekt v Claude Code a napiš **`/setup`**. Claude zkontroluje prostředí, vysvětlí, co chybí, se souhlasem to doinstaluje a provede tě nastavením projektu.

Kontrola prostředí navíc běží automaticky při startu každého chatu. Když je vše v pořádku, nic nevypíše; když něco chybí, Claude ti to řekne hned v první odpovědi.

## Požadavky

Vše stačí nainstalovat jednou na počítač. Na Windows spouštěj příkazy `winget` a `irm` v PowerShellu, ostatní v Git Bash.

| Nástroj | K čemu | macOS | Windows |
|---|---|---|---|
| Git (na Windows včetně Git Bash) | klonování, commity; Claude Code na Windows přes Git Bash spouští hooky | `xcode-select --install` | `winget install --id Git.Git -e` |
| Účet na GitHubu | tlačítko **Use this template** | github.com | github.com |
| Claude Code v terminálu (příkaz `claude`) | instalace pluginů; rozšíření ve VS Code příkaz `/plugin` nemá | `curl -fsSL https://claude.ai/install.sh \| bash` | `irm https://claude.ai/install.ps1 \| iex` |
| Node.js LTS (s `npx`) | spouští Playwright MCP, aktualizuje Impeccable | instalátor z nodejs.org, nebo nvm (pozn. 1) | `winget install --id OpenJS.NodeJS.LTS -e` |
| Google Chrome | prohlížeč pro Playwright MCP a export loga do PNG | google.com/chrome | `winget install --id Google.Chrome -e` |
| Python 3.8+ | skripty logo skillu | `xcode-select --install` (obsahuje Python 3.9), nebo python.org | `winget install --id Python.Python.3.12 -e` (pozn. 3) |
| jq | skript `web-quality-audit/scripts/analyze.sh` | součástí macOS 15+, jinak `brew install jq` | `winget install --id jqlang.jq -e` |
| Logo plugin | skill `logo-design` | viz [Logo design skill](#logo-design-skill-globální-instalace) | viz [Logo design skill](#logo-design-skill-globální-instalace) |

Poznámky:
1. **nvm (macOS):** po instalaci musí `~/.zshrc` obsahovat načtení nvm, jinak příkaz `nvm` ani `node` v novém terminálu neexistuje. Instalátor nvm řádky nepřidá, pokud `~/.zshrc` chybí:
   ```bash
   export NVM_DIR="$HOME/.nvm"
   [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
   ```
   Potom `nvm install --lts`.
2. **Po každé instalaci otevři nový terminál a ukonči VS Code úplně** (macOS Cmd+Q, Windows zavřít všechna okna) a spusť ho znovu. Jinak VS Code nezná nové příkazy a například Playwright MCP se nespustí.
3. **Python na Windows:** příkaz `python3` bývá jen odkaz do Microsoft Store. Po instalaci ho vypni v Nastavení › Aplikace › Upřesňující nastavení aplikací › Aliasy spouštění aplikací.
4. **Internet při prvním spuštění:** Playwright MCP se stahuje přes `npx` a hook Impeccable si při prvním běhu stáhne engine do `~/.impeccable/bin/`.

### Kontrola prostředí

```bash
bash .claude/hooks/check-setup.sh --all
```

Na Windows spusť v Git Bash. Vypíše u každé položky `[OK]`, `[CHYBÍ]` nebo `[DOPORUČENO]`.

## Nový projekt

1. Na GitHubu klikni na **Use this template** a vytvoř nový repozitář.
2. Naklonuj ho: `git clone https://github.com/<uzivatel>/<projekt>.git`
3. Otevři složku v Claude Code a potvrď důvěru ke složce. Teprve potom začnou platit hooky z `.claude/settings.json`.
4. Napiš `/setup` a doinstaluj, co chybí, včetně logo pluginu (viz [Logo design skill](#logo-design-skill-globální-instalace)).
5. Schval projektový MCP server `playwright` a příkazem `/mcp` ověř, že je připojený.
6. Spusť `/impeccable init`. Vytvoří `PRODUCT.md` a `DESIGN.md` (značka, barvy, cílová skupina).
7. V `CLAUDE.md` vyplň sekci `[DOPLNIT PRO PROJEKT]`.
8. Pokud něco nefunguje, spusť `/impeccable doctor`.

## Logo design skill (globální instalace)

Skill [`logo-design`](https://github.com/kaankiziltug/logo-design-skill) se do repozitáře záměrně nekopíruje: má kolem 17 MB a obsahuje knihovnu více než 1 400 SVG log třetích stran, která slouží jen jako reference.

Na každém počítači ho nainstaluj jednou, v Claude Code:

```
/plugin marketplace add kaankiziltug/logo-design-skill
/plugin install logo-design@logo-design-skill
```

Z terminálu totéž: `claude plugin marketplace add kaankiziltug/logo-design-skill` a `claude plugin install logo-design@logo-design-skill`.

`.claude/settings.json` plugin jen **deklaruje** (`extraKnownMarketplaces` a `enabledPlugins`). Claude Code ho sám nenainstaluje a po otevření projektu může hlásit, že je povolený, ale není nainstalovaný. Nainstaluj ho ručně, buď jen pro projekt:

```
claude plugin install logo-design@logo-design-skill --scope project
```

nebo globálně příkazy výše.

Požadavky: Python 3.8+; pro export do PNG jeden z nástrojů `cairosvg`, `rsvg-convert`, Inkscape nebo Chrome. Chrome už je mezi požadavky kvůli Playwrightu, takže nic dalšího instalovat nemusíš. Na Windows použij místo `python3` příkaz `python` nebo `py -3`.

## Zdroje a verze skills

| Skill | Zdroj | Verze | Instalace a aktualizace |
|---|---|---|---|
| Impeccable | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 4.13.2 (engine 0.1.36) | `npx impeccable install`, aktualizace `npx impeccable update` |
| web-quality-skills | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills) | commit `afa8da942115f2961fdbfa80807ea0b232ff6c00`, licence MIT | ruční kopie `skills/*` do `.claude/skills/`; aktualizace = nová kopie a změna hashe zde |
| logo-design | [kaankiziltug/logo-design-skill](https://github.com/kaankiziltug/logo-design-skill) | 1.4.5 v době vytvoření šablony | globální plugin, viz výše |
| Playwright MCP | [`@playwright/mcp`](https://github.com/microsoft/playwright-mcp) | `@latest` | `.mcp.json` |

## Bezpečnostní poznámky k Impeccable

- **Hooky běží mimo schvalování modelem.** Claude Code je spouští sám při startu relace, po každé úpravě souboru a na konci odpovědi, i když modelu příkazy zamítneš. Běží bez sandboxu, s tvými právy a přístupem k síti.
- Hook spouští `.claude/skills/impeccable/scripts/impeccable`. Ten při prvním běhu stáhne engine do `~/.impeccable/bin/` a ověří ho proti `scripts/engine-checksums.txt`.
- Vypnutí pro jeden běh: `claude --settings '{"disableAllHooks": true}'`. Natrvalo pro projekt: `"hook": { "enabled": false }` v `.impeccable/config.json`.
- Problémy s nastavením najde `/impeccable doctor`.
- Kontrola prostředí (`.claude/hooks/check-setup.sh`) je také hook, ale jen čte: nic neinstaluje, nemění ani nestahuje.
- **Live mode:** Apply posílá úpravy textů jen agentovi v aktuálním chatu a žádného dalšího agenta nespouští. Proměnná `IMPECCABLE_LIVE_COPY_AGENT=off` Apply úplně vypne.
