# Svatební veletrh Říčany

One-page web svatebního veletrhu. Slouží dvěma skupinám se stejnou vahou: **snoubencům**, kteří si mají koupit vstupenku, a **svatebním dodavatelům**, kteří si mají objednat stánek.

> **Stav:** web je hotový, ale všechny údaje o akci jsou zatím **ukázkové** (datum, místo, program, ceny, vystavovatelé, kontakty). Odkaz na prodej vstupenek a odesílání formuláře jsou připravené k doplnění, viz [Co doplnit](#co-doplnit).

## Spuštění

Web je čisté HTML a CSS bez instalace a sestavování. Pro náhled ho stačí spustit přes jednoduchý server:

```sh
python3 -m http.server 8000
```

Pak ho otevři na adrese http://localhost:8000.

Bez serveru (otevřením `index.html` přímo ze složky) se nemusí správně načíst písmo.

## Struktura

| Soubor / složka | Obsah |
|---|---|
| `index.html` | celá stránka: úvod, program, vystavovatelé, ohlasy, vstupenky a cesta, dotazy, pro vystavovatele, checklist, patička |
| `css/style.css` | styly. Barvy, písma a mezery jsou jen v proměnných v `:root`. Web je vždy světlý (`color-scheme: light`), tmavý režim záměrně nemá |
| `js/main.js` | zavření mobilního menu po kliknutí na odkaz a české chybové hlášky formuláře. Bez JS web funguje také |
| `fonts/` | písma Newsreader (nadpisy) a Instrument Sans (text), WOFF2 s latinkou i českými znaky, a jejich licence `OFL-*.txt` |
| `img/` | zástupné fotky (WebP), favicon a `zdroje.md` s autory a licencí |
| `PRODUCT.md` | produktový kontext: pro koho web je, co má dělat, co je potvrzené |
| `DESIGN.md` | vizuální systém webu (barvy, písmo, komponenty) |
| `index_example.html` | původní inspirace (design manuál a wireframe). Na web nepatří |
| `.impeccable/` | nastavení a podklady návrhového nástroje Impeccable |
| `CLAUDE.md` | pravidla projektu pro Claude Code |

## Co doplnit

Všechna místa jsou v kódu označená komentářem `DOPLNIT`. Najdeš je takhle:

```sh
grep -rn "DOPLNIT" index.html js/
```

1. **Odkaz na prodej vstupenek:** v sekci Vstupenky (`index.html`) nahraď `https://example.com/vstupenky`. Ostatní tlačítka „Koupit vstupenku“ vedou na tuto sekci, takže se mění jen jedno místo.
2. **Odesílání formuláře:** u formuláře s checklistem vyplň `action` adresou skriptu webhostingu, který odesílá poštu. Pak změň `data-napojeno="ne"` na `"ano"`. Dokud je tam `ne`, formulář nic neodešle a zobrazí hlášku s e-mailem.
3. **Údaje o akci:** název, datum, čas, místo, doprava, ceny vstupenek a stánků, program, termín přihlášek a předprodeje.
4. **Vystavovatelé:** jména v seznamu jsou smyšlená. Každá jmenovka má atribut `data-obor` (`saty`, `dorty`, `foto`, `kvetiny`, `mista`), podle kterého funguje filtr. Pro nový obor přidej volbu do filtru a pravidlo do `css/style.css` (blok „Filtrování podle zvoleného oboru“).
5. **Ohlasy:** jen skutečné citace se souhlasem autora. Do té doby zůstávají zástupné rámečky.
6. **Fotografie:** nahradit vlastními (WebP, dvě šířky pro `srcset`, vyplnit `width`, `height` a `alt`). Aktualizovat `img/zdroje.md`.
7. **Patička:** pořadatel a IČO, kontakty, odkazy na sociální sítě, stránky Ochrana osobních údajů, Cookies a Podmínky pro vystavovatele.
8. **Doména a sdílení:** kanonická adresa a absolutní URL obrázku pro `og:image` v hlavičce.
9. **Logo:** zatím se používá slovní značka s ratolestí myrty.
10. **Indexování:** v hlavičce smazat `<meta name="robots" content="noindex">`, aby web začaly zobrazovat vyhledávače.

## Licence podkladů

- Písma **Newsreader** a **Instrument Sans**: SIL Open Font License 1.1 (`fonts/OFL-newsreader.txt`, `fonts/OFL-instrument-sans.txt`). Jsou hostovaná lokálně, nic se nenačítá z Google Fonts.
- **Fotografie:** Unsplash License, autoři v `img/zdroje.md`.

## Hosting a nasazení

Vercel napojený na GitHub repozitář: každý push se nasadí sám. Projekt je statický, bez buildu (Framework Preset „Other“, Build Command prázdný). Produkční je větev `main`, ostatní větve dostanou náhledovou adresu.

Co se nenasadí, určuje `.vercelignore`: soubory `*.md`, předlohy (`index_example.html`, `rozcestnik-hero.html`) a nastavení nástrojů (`.claude/`, `.impeccable/` a další). Na web jde jen `index.html`, `css/`, `js/`, `img/` a `fonts/`.

Na jiný webhosting stačí nahrát tytéž soubory.

## Práce s Claude Code

Projekt vznikl ze šablony pro weby v čistém HTML a CSS. Pravidla (konvence, přístupnost, zákaz cizích CDN, postup práce) jsou v [CLAUDE.md](CLAUDE.md). Návrh a úpravy UI se dělají přes skill `impeccable`, před dokončením se spouští `web-quality-audit`. Nastavení prostředí provede `/setup`.
