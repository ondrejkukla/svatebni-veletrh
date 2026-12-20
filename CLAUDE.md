# CLAUDE.md

## Přehled
Šablona pro firemní weby, promo weby, landing pages a portfolia. Obsah webů je česky.
Se mnou komunikuj česky a komentáře v kódu piš česky.
U nového projektu nejdřív spusť `/impeccable init`.

## Technologie
- Čisté HTML a CSS, bez frameworku, bundleru a npm závislostí webu.
- JavaScript jen vanilla a jen tam, kde to bez něj nejde.

## Struktura složek
```
index.html            vstupní stránka
css/style.css         styly, proměnné v :root
img/                  obrázky, ikony; img/logo/ logo (myrta) v SVG, img/mobil/ menší verze fotek
favicon.ico, apple-touch-icon.png, site.webmanifest  ikony webu
js/main.js            mobilní menu, filtr vystavovatelů, formulář
fonts/                lokální písma (woff2)
PRODUCT.md            cíle, publikum, potvrzené a nepotvrzené údaje
DESIGN.md             vizuální pravidla a tokeny
tasklist.md           úkoly do spuštění webu
Design manuál Svatební veletrh Říčany/  zadání: manuál a wireframe, neupravovat
.claude/skills/       Impeccable + web-quality-skills
.claude/agents/       agenti Impeccable
.claude/settings.json hooky (Impeccable, kontrola prostředí), deklarace logo pluginu
.claude/hooks/        check-setup.sh: kontrola prostředí při startu chatu
.mcp.json             Playwright MCP
```

## Konvence
- Odsazení 2 mezery.
- Názvy souborů malými písmeny, kebab-case, bez diakritiky (`o-nas.html`, `hero-tym.webp`).
- Třídy podle BEM: `blok`, `blok__prvek`, `blok--modifikator`.
- CSS mobile-first: základ pro mobil, větší šířky přes `@media (min-width: …)`.

## HTML
- `<html lang="cs">`, sémantické prvky (`header`, `nav`, `main`, `section`, `article`, `footer`).
- Právě jedno `h1` na stránku, úrovně nadpisů nepřeskakovat.
- Každý `img` má `alt` (dekorativní `alt=""`).
- Obrázky ve WebP nebo AVIF, vždy s `width` a `height`; pod záhybem `loading="lazy"`.
- Česká typografie: za jednopísmennými předložkami a spojkami (k, s, v, z, a, i, o, u, i velkými) nezlomitelná mezera `&nbsp;`.

## CSS
- Barvy, fonty a mezery pouze přes CSS proměnné v `:root`, žádné natvrdo zapsané hodnoty.
- `rem` pro velikost písma a mezery.
- Žádné `!important` a žádné ID selektory.
- Layout přes Flexbox a Grid.
- Viditelný `:focus-visible` u všech ovládacích prvků; kontrast textu podle WCAG AA (podrobnosti ve skillu `accessibility`).

## Fonty a knihovny
- Fonty i knihovny hostovat lokálně v repozitáři (GDPR).
- Nic nenačítat z cizích CDN (Google Fonts, unpkg, jsDelivr, cdnjs…).

## Postup práce
0. Když kontext obsahuje hlášku `[setup] Kontrola prostředí šablony: chybí…`, řekni to v první odpovědi a nabídni `/setup`. Nastavení prostředí a nového projektu vždy přes skill `setup`.
1. Nový projekt: `/impeccable init` (vytvoří PRODUCT.md a DESIGN.md).
2. Tvorba a úpravy UI: skill `impeccable`.
3. Návrh loga: skill `logo-design`.
4. Ověření výsledku přes Playwright MCP: screenshot na desktopu (1280 px) a mobilu (375 px), tmavý režim (`prefers-color-scheme: dark`), chyby v konzoli.
5. Před dokončením: skill `web-quality-audit` (přístupnost, výkon, SEO, best practices) a `.claude/skills/web-quality-audit/scripts/analyze.sh .`.
6. `npx lighthouse`, axe ani jiné stahované nástroje nespouštěj bez mého souhlasu.

## Co nikdy nedělat
- Nepřidávat framework, bundler, npm závislosti webu ani zdroje z cizích CDN.
- Nedávat údaje o značce, barvách a cílovce do CLAUDE.md, patří do PRODUCT.md a DESIGN.md.
- Necommitovat bez mého schválení, nikdy nepushovat.
- Neupravovat soubory v `.claude/skills/` (aktualizují se ze zdroje, viz README).

## Projekt
- Název projektu: Svatební veletrh Říčany (pracovní název)
- Doména: svatebniveletrh-ricany.cz (podle manuálu, zatím nepotvrzená)
- Hosting a nasazení: zatím nevybráno
- Stav: hotová úvodní stránka s ukázkovými údaji. Co je potvrzené, je v PRODUCT.md.
- Nepotvrzené údaje nevydávat za skutečné a nevymýšlet ohlasy, vystavovatele ani kontakty.
- `noindex` v `index.html` odstranit až před spuštěním, po potvrzení údajů a s mým souhlasem.
- Dokončené úkoly odškrtávat v `tasklist.md`.

## Logo design
Pro návrh log se používá globální skill `logo-design`. Pokud není dostupný, řekni mi to, nabídni `/setup` a napiš instalační příkazy:
/plugin marketplace add kaankiziltug/logo-design-skill
/plugin install logo-design@logo-design-skill
Skill se v repozitáři nenachází záměrně.
