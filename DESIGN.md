---
name: Svatební veletrh Říčany
description: Vývazky. Saténově bílé stuhy s vlaštovčím ostřihem, myrta a špendlík na myrtově zeleném poli.
colors:
  myrta-950: "#0b1812"
  myrta-900: "#11241a"
  myrta-800: "#173326"
  myrta-700: "#1f4433"
  myrta-600: "#2c5843"
  myrta-500: "#4a7560"
  myrta-300: "#a3bbad"
  myrta-200: "#c9d7ce"
  myrta-100: "#e4ece6"
  myrta-50: "#f4f7f4"
  saten: "#fdfdfb"
  saten-lesk: "#e3e9e4"
  saten-hrana: "#cdd8d0"
  chyba: "#a3202f"
  chyba-tmavy-rezim: "#ff9aa4"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(3rem, 1.6rem + 5.2vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.125rem, 1.5rem + 2.6vw, 3.25rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title-sm:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 750
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Bricolage Grotesque, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 650
    lineHeight: 1.55
    letterSpacing: "0.14em"
rounded:
  none: "0"
  perla: "50%"
spacing:
  3xs: "0.25rem"
  2xs: "0.5rem"
  xs: "0.75rem"
  s: "1rem"
  m: "1.5rem"
  l: "2rem"
  xl: "3rem"
  2xl: "4.5rem"
  3xl: "7rem"
  sekce: "clamp(4rem, 2.5rem + 5vw, 7.5rem)"
components:
  tlacitko:
    backgroundColor: "{colors.myrta-700}"
    textColor: "{colors.saten}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.5rem"
    height: "3rem"
  tlacitko-hover:
    backgroundColor: "{colors.myrta-600}"
  tlacitko-svetle:
    backgroundColor: "{colors.saten}"
    textColor: "{colors.myrta-900}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.5rem"
    height: "3rem"
  tlacitko-svetle-hover:
    backgroundColor: "{colors.saten-lesk}"
  stuha:
    backgroundColor: "{colors.saten}"
    textColor: "{colors.myrta-900}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.none}"
    padding: "0.75rem 7rem 0.75rem 2.5rem"
    height: "4.5rem"
  stitek:
    backgroundColor: "{colors.myrta-700}"
    textColor: "{colors.saten}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.5rem 1.625rem 0.5rem 1rem"
  stitek-ukazka:
    backgroundColor: "{colors.saten}"
    textColor: "{colors.myrta-900}"
    typography: "{typography.label}"
    padding: "0.5rem 1.625rem 0.5rem 1rem"
  cenova-stuha:
    backgroundColor: "{colors.saten}"
    textColor: "{colors.myrta-900}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "0.75rem 3rem 0.75rem 1.5rem"
  filtr-volba:
    backgroundColor: "{colors.myrta-100}"
    textColor: "{colors.myrta-950}"
    typography: "{typography.body-sm}"
    padding: "0.5rem 1.625rem 0.5rem 1rem"
  filtr-volba-zvolena:
    backgroundColor: "{colors.myrta-700}"
    textColor: "{colors.saten}"
  jmenovka:
    backgroundColor: "{colors.saten}"
    textColor: "{colors.myrta-950}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.none}"
    padding: "3rem 0.75rem 1.5rem"
    height: "7.5rem"
  pole-vstup:
    backgroundColor: "{colors.saten}"
    textColor: "{colors.myrta-950}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1rem"
    height: "3rem"
  ohlas-misto:
    textColor: "{colors.myrta-600}"
    typography: "{typography.title-sm}"
    rounded: "{rounded.none}"
    padding: "1.5rem"
    height: "11rem"
---

# Design System: Svatební veletrh Říčany

## Overview

**Creative North Star: "Vývazky"**

Veletrh je místo, kde se potkávají dvě stuhy: snoubenci a vystavovatelé. Celý systém stojí na jednom předmětu, svatebním vývazku: saténově bílé stuhy s vlaštovčím ostřihem, ratolest myrty kreslená linkou a špendlík s perlovou hlavičkou, to vše na myrtově zelené ploše. Velká pole (úvod, program, pro vystavovatele, ceník, patička) jsou sytě myrtová, světlé sekce leží na téměř bílé myrtové ploše a obsah i akce nesou stuhy.

Hustota je střední a čtivá: velké sekce s velkorysým odsazením, uvnitř přísné mřížky (program jako tabulka s pevnými sloupci, fakta jako dvousloupcový seznam). Hrany jsou ostré, jediné zaoblení má perla špendlíku. Saténový lesk je jemný, vždy jako vodorovný pruh v gradientu, nikdy jako odlesk přes text. Stíny jsou měkké, padají dolů a mají odsazení, jako by stuha ležela kousek nad podkladem.

Svět výslovně odmítá typický svatební web: fotku přes celou šířku, patkový nadpis uprostřed a zlaté linky na krémovém podkladu.

**Key Characteristics:**
- Jedna barevná stupnice (myrta) pro zelená pole i všechny neutrální tóny; satén jako jediný protipól.
- Vlaštovčí ostřih jako podpis tvaru: stuhy, štítky, cenové stuhy, volby filtru, odrážky.
- Jedna groteska s charakterem (Bricolage Grotesque) v těžkých řezech pro nadpisy, prostrkané verzálky pro popisky na stuhách.
- Ostré hrany, měkký stín s odsazením, jemný saténový lesk.
- Jeden orchestrovaný vstup při načtení, jinak klid.

## Colors

Myrtová zeleň od nejhlubší po vybledlou a k ní saténová bílá; mimo tuto stupnici je jen chybová červená.

### Primary
- **Myrtová zeleň** (myrta-700): barva velkých polí (úvod, program, ceník, pro vystavovatele) a hlavní akce na světlé ploše (tlačítko, zvolená volba filtru, štítek). V CSS jako `--color-pole` a `--color-akce`.
- **Hluboká myrta** (myrta-900): oznamovací lišta a patička (`--color-pole-hluboke`), text na stuhách (`--color-stuha-text`), obrysy kresby vývazku a perly špendlíku.

### Secondary
- **Satén** (saten): plocha stuh, štítku s ukázkovými údaji, karet a polí formuláře; text na zelených polích (`--color-pole-text`).
- **Saténový lesk** (saten-lesk): středový pruh gradientu stuhy, hover světlého tlačítka, uzel mašle.
- **Tkaná hrana** (saten-hrana): tenké linky tkaného okraje uvnitř stuhy, obrys a vnitřky oček mašle, jehla špendlíku v programu.

### Neutral
- **Vybledlá myrta** (myrta-50): základní plocha stránky ve světlém režimu (`--color-plocha`).
- **Tónovaná myrta** (myrta-100): tónovaná sekce (ohlasy), stav formuláře, nezvolené volby filtru (`--color-plocha-tonovana`); v tmavém režimu plocha stuh.
- **Myrtová linka** (myrta-200): dělicí linky a rámečky na světlé ploše (`--color-linka`).
- **Šalvějová myrta** (myrta-300): tlumený text na zelených polích (`--color-pole-text-tlumeny`), tlumený text v tmavém režimu.
- **Střední myrta** (myrta-500): výrazná linka (`--color-linka-vyrazna`): rámeček pole formuláře, přerušovaný rámeček ohlasů, přehyb jmenovky; listy myrty ve vývazku.
- **Tlumená myrta** (myrta-600): tlumený text na světlé ploše a na stuhách, linky na zelených polích, hover hlavního tlačítka.
- **Nejhlubší myrta** (myrta-950): hlavní text ve světlém režimu, plocha stránky v tmavém režimu.
- **Chybová červená** (chyba, v tmavém režimu chyba-tmavy-rezim): jen rámeček a hláška nevalidního pole.

### Named Rules
**The Jedna stupnice Rule.** Každý zelený i neutrální tón pochází ze stupnice `--myrta-*`. Šedá, krémová, zlatá ani jiný odstín se nepřidává; nový tón se doplní jako další krok stupnice myrty.

**The Jen přes proměnné Rule.** Barvy, písmo a mezery se v komponentách používají výhradně přes proměnné v `:root`, a to přes významové tokeny (`--color-pole`, `--color-stuha`, `--color-text-tlumeny`…), ne přes kroky stupnice. Tmavý režim pak funguje sám.

**The Satén v noci Rule.** Při `prefers-color-scheme: dark` se přepínají jen významové tokeny: plocha klesne na myrta-950, pole na myrta-800 a stuhy zůstávají saténové, jen ztlumené na myrta-100 s leskem myrta-200. Stuha nikdy nezčerná.

## Typography

**Display Font:** Bricolage Grotesque (variabilní 200–800, lokálně ve `fonts/`, OFL), záloha system-ui
**Body Font:** Bricolage Grotesque, stejná rodina

**Character:** Groteska s charakterem a optickými velikostmi: v těžkých řezech (750–800) se staženým prostrkem je sebevědomá a trochu ručně řezaná, v základním řezu klidná a čtivá. Jedna rodina pro všechno; kontrast nesou váha a velikost, ne druhé písmo.

### Hierarchy
- **Display** (800, plynule 3 až 5,25 rem, řádkování 0.94, prostrk −0.035em): jen `h1` v úvodu.
- **Headline** (800, plynule 2,125 až 3,25 rem, 1.02, −0.025em): nadpisy sekcí; velký zážitek.
- **Title** (800, 1.625rem, 1.1): nadpisy zážitků, ceníku, časy programu, ceny na cenových stuhách, datum v úvodu (750), odkazy v mobilním menu.
- **Title-sm** (700–750, 1.25rem): akce na stuze, otázky v dotazech, jména na jmenovkách, názvy bodů programu.
- **Body** (400, 1.0625rem, 1.55): běžný text, míra nejvýš 62ch (`--mira-textu`), perexy 34–48ch.
- **Body-sm** (400–650, 0.9375rem): poznámky, popisky polí, volby filtru, položky menu na počítači.
- **Label** (650, 0.75rem, prostrk 0.14em, verzálky): popisek na stuze („Pro snoubence“), štítky, obor na jmenovce, místo v programu, legenda filtru, nadpisy v patičce.

### Named Rules
**The Prostrkané verzálky Rule.** Verzálky se sázejí jen ve velikosti label s prostrkem `--tracking-verzalky` a jen jako popisek, který patří k obsahu (komu stuha patří, kde a kdy se zážitek koná, obor vystavovatele). Nad nadpisem sekce nikdy nestojí.

**The Tabulková čísla Rule.** Data, časy a ceny používají `font-variant-numeric: tabular-nums`, aby sloupce programu a ceníku seděly pod sebou.

## Layout

Mobile-first, obsah v obalu široký nejvýš 75rem s okrajem 1.125rem, od 48rem 2rem, od 64rem 4rem. Sekce mají svislé odsazení `--sekce-odsazeni` a střídají světlou plochu se zelenými poli; dvě zelené sekce za sebou nestojí bez důvodu. Mezery jdou po stupnici 3xs až 3xl (0.25 až 7rem).

Na počítači (od 64rem) jsou rozvržení asymetrická: úvod na dvanáctisloupcové mřížce (text sloupce 1–7, fotka v saténovém rámu 9–12), program a dotazy 4 : 8 s lepivým úvodem sekce, návštěva 7 : 5, vystavovatelé 5 : 7, zážitky 1.7 : 1 : 1. Jmenovky se skládají v automatické mřížce (min. 9.5rem, od 48rem 14rem).

Úvod: na mobilu leží stuhy pod sebou s mírným náklonem (−2.5° a +2°) a přesahují okraj obalu, takže obě akce jsou v prvním zobrazení. Na počítači se obě stuhy táhnou přes celou šířku úvodu a kříží se ve středu obalu pod úhly −11° a +9°; vývazek sedí přesně v křížení. Tím se build vědomě odchyluje od kontraktu (křížení jen přes pravou část, −7° a +5°): při mělčích úhlech zakrývalo místo překryvu popisky stuh.

**The Stejná váha Rule.** Cesta pro snoubence a cesta pro vystavovatele mají vždy stejnou velikost, stejný tvar a stejné umístění vůči ose; žádná nesmí být menší, níž nebo tlumenější.

## Elevation & Depth

Hybrid: plochy jsou ploché a hloubku dávají střídání pole a plochy, stuhy a předměty (fotky v rámu, jmenovky, perly špendlíků) ale leží nad podkladem s měkkým stínem, který padá dolů. Stín stuh nese vždy rodič (`filter: drop-shadow` na skupině), protože ořez `clip-path` by stín na samotné stuze uřízl.

### Shadow Vocabulary
- **Stín stuh** (`filter: drop-shadow(0 0.5rem 0.75rem var(--color-stin))`): skupina stuh v úvodu.
- **Stín cenových stuh** (`filter: drop-shadow(0 0.375rem 0.5rem var(--color-stin))`): seznam cen v ceníku a cena stánku.
- **Stín fotky v rámu** (`box-shadow: 0 1rem 2rem var(--color-stin)`): fotky v saténovém rámu na zelených polích.
- **Stín jmenovky** (`box-shadow: 0 0.375rem 0.75rem var(--color-stin-jemny)`): místenky vystavovatelů na světlé ploše.
- **Stín perly** (`box-shadow: 0 0.125rem 0.25rem var(--color-stin)`): hlavičky špendlíků v ose programu.

### Named Rules
**The Stín nese rodič Rule.** Prvek ořezaný vlaštovčím ostřihem nikdy nemá vlastní `box-shadow`; stín dostává jeho obal přes `drop-shadow`, aby kopíroval tvar ostřihu.

## Shapes

Všechny hrany jsou ostré (radius 0); jediný kruh je perla špendlíku. Podpisovým tvarem je vlaštovčí ostřih přes `clip-path`: oboustranný (`--vlastovci-ostrih`, hloubka 1.5rem) u velkých stuh, jednostranný vpravo (`--ostrih-vpravo`, 0.625rem) u štítků a voleb filtru, vpravo s hloubkou 1.5rem u cenových stuh, miniaturní u odrážek výhod. Osa programu je svislá stuha zakončená ostřihem dole. Linky jsou tenké (1px, u polí 1.5px), přehyb jmenovky a rámeček zástupných ohlasů jsou přerušované.

**The Ostřih místo rohu Rule.** Kde jiný systém zaoblí roh, tady se stuha ostřihne. Nový prvek, který má působit jako stuha, dostane jeden z ostřihů v `:root`, ne `border-radius`.

## Components

### Stuha (signature)
Široká saténová stuha jako odkaz na hlavní akci. Satén s vodorovným leskem uprostřed (gradient 178°), tkaný okraj ze dvou tenkých linek 0.3125rem od hrany, oboustranný vlaštovčí ostřih. Obsah: popisek verzálkami nahoře, akce se šipkou pod ním. Hover zvedne stuhu o 0.125rem a posune šipku o 0.25rem. Zaměření je obrys 3px v barvě textu stuhy, vtažený o 0.625rem dovnitř, aby ho ostřih neuřízl.

### Vývazek (signature)
Inline SVG mašle s myrtovou ratolestí, dvěma kvítky a špendlíkem s perlovou hlavičkou. Očka a cípy mají saténové gradienty (satén do myrty 300 jako stín v záhybu), jemný obrys v barvě tkané hrany, vnitřky oček ve stínu tkané hrany; tmavou linkou je kreslená jen myrtová ratolest, listy ve střední myrtě. Barvy mašle jdou přes tokeny stuhy (`--color-stuha`, `-lesk`, `-hrana`), takže se v tmavém režimu ztlumí spolu se stuhami. Dekorativní (`aria-hidden`), bez událostí myši. Sedí v křížení stuh, na počítači 11rem široký.

### Tlačítka
- **Shape:** ostré hrany, výška nejméně 3rem.
- **Hlavní:** myrtová zeleň se saténovým textem, tučně (700), vnitřní okraj 0.75 × 1.5rem; hover zesvětlí na tlumenou myrtu.
- **Světlé (`--svetle`):** satén s hlubokou myrtou na zelených polích; hover saténový lesk.
- **Šipka:** volitelná ikona 1.25rem se při hoveru posune o 0.25rem doprava (180 ms, expo).
- **Focus:** obrys 2px s odsazením 3px; na zelených polích saténový.

### Štítky
- **Štítek:** malá stuha s ostřihem vpravo, verzálky velikosti label, myrtová zeleň se saténovým textem. Nese obsah (kdy a kde se zážitek koná), na fotce zážitku přiléhá k levé hraně.
- **Štítek ukázky (`--ukazka`):** saténová varianta, která na zelených polích zřetelně označuje ukázkové údaje a ceny.

### Cenová stuha
Saténový pruh s ostřihem vpravo; cena (title, tabulková čísla) vlevo, pro koho vpravo tlumeně. Lesk jen u horní a dolní hrany, nikdy přes text. V ceníku přesahuje okraj zeleného bloku doprava.

### Osa programu
Svislá saténová stuha (0.875rem) s leskem uprostřed a ostřihem dole. Každý bod programu má perlu špendlíku (kruh 1rem, satén s obrysem hluboké myrty) a šikmou jehlu. Body tvoří tabulku s pevnými sloupci čas, místo, co (od 48rem), oddělenou linkami pole.

### Volby filtru (chips)
- **Style:** malé stuhy s ostřihem vpravo, tónovaná myrta s textem body-sm 650; hover myrtová linka.
- **State:** zvolená volba je myrtová zeleň se saténovým textem. Filtr je čisté CSS (radio + `:has()`), focus je obrys 2px v barvě textu vtažený dovnitř.

### Jmenovka
Svatební místenka: satén s jemnou linkou a stínem jmenovky, přerušovaný přehyb 1.5rem od horní hrany, jméno (title-sm) a obor (label) na středu.

### Pole formuláře
- **Style:** satén, rámeček 1.5px střední myrty, ostré hrany, výška 3rem; hover ztmaví rámeček.
- **Focus:** obrys 2px bez odsazení a rámeček v barvě zaměření.
- **Error:** rámeček a hláška pod polem v chybové červené; stav formuláře v rámečku na tónované ploše.

### Místo pro ohlas
Přerušovaný rámeček 2px střední myrty bez výplně, popis tlumeně (title-sm 600) a podpis verzálkami. Prázdné místo, dokud nedorazí skutečný ohlas.

### Navigace
Na zelené hlavičce slovní značka (ratolest myrty, název 800, místo verzálkami) a menu. Na mobilu tlačítko s obrysem otevře popover přes celou obrazovku na myrtové zeleni s odkazy velikosti title oddělenými linkami; na počítači vodorovný seznam body-sm 600 s podtržením při hoveru.

### Pohyb
Jeden orchestrovaný vstup: stuha pro snoubence vyjede zleva, stuha pro vystavovatele zprava se zpožděním 120 ms (1100 ms, expo), vývazek se po 700 ms „připíchne“ (650 ms, z měřítka 1.35 a průhlednosti). Přechody stavů trvají 180 ms. Při `prefers-reduced-motion: reduce` se vstup vůbec nespustí a přechody se zkrátí na nulu.

## Do's and Don'ts

### Do:
- **Do** brát všechny zelené a neutrální tóny ze stupnice `--myrta-*` a v komponentách používat významové tokeny.
- **Do** dávat stuhám, štítkům a cenám vlaštovčí ostřih z `:root` a stín přes `drop-shadow` na rodiči.
- **Do** držet obě cesty (snoubenci, vystavovatelé) ve stejné váze, tvaru a pozici.
- **Do** označit každý ukázkový údaj viditelně štítkem ukázky nebo poznámkou.
- **Do** vtáhnout obrys zaměření dovnitř prvku ořezaného přes `clip-path`.
- **Do** psát česky, vykat a za jednopísmennými předložkami a spojkami dávat `&nbsp;`.

### Don't:
- **Don't** používat fotku přes celou šířku, patkový nadpis uprostřed ani zlaté linky na krémovém podkladu.
- **Don't** přidávat šedé, krémové nebo zlaté tóny mimo stupnici myrty.
- **Don't** zaoblovat rohy; jediný kruh je perla špendlíku.
- **Don't** vést saténový lesk přes text ani dávat stín přímo prvku s `clip-path`.
- **Don't** stavět nad nadpis sekce verzálkový popisek.
- **Don't** vymýšlet ohlasy, počty vystavovatelů nebo návštěvníků ani superlativy; místo nich zůstává přerušovaný rámeček.
- **Don't** přidávat další vstupní animace; podpisový pohyb je jen jeden a jen jednou.
