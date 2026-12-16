---
name: Svatební veletrh Říčany
description: Vždy světlá svatební stránka podle předlohy. Slonovina a krém nesou plochy, len linky, inkoust text i tlačítka, zlatá jen jako nit a myrtová zeleň jen v monogramu.
colors:
  inkoust: "#1f1d1a"
  inkoust-hover: "#464441"
  zlato: "#b08a3e"
  myrta: "#3f5145"
  bila: "#ffffff"
  slonovina: "#faf7f1"
  krem: "#f1ebdf"
  len: "#e3d9c6"
  len-tmavy: "#cfc3ab"
  hneda-linka: "#8f8572"
  grafit: "#6a645b"
  grafit-tmavy: "#575148"
  color-chyba: "#a3202f"
typography:
  display:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "clamp(3rem, 1.7rem + 5.4vw, 5.5rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.25rem, 1.6rem + 2.8vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "1.625rem"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  body-large:
    fontFamily: "Instrument Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Instrument Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  body-small:
    fontFamily: "Instrument Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Instrument Sans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.14em"
rounded:
  none: "0"
  kruh: "50%"
spacing:
  space-3xs: "0.25rem"
  space-2xs: "0.5rem"
  space-xs: "0.75rem"
  space-s: "1rem"
  space-m: "1.5rem"
  space-l: "2rem"
  space-xl: "3rem"
  space-2xl: "4.5rem"
  sekce-odsazeni: "clamp(4rem, 2.5rem + 5vw, 7.5rem)"
  obal-max: "75rem"
  vyska-zahlavi: "4.5rem"
  nad-uvodem: "7.75rem (mobil), 6.5rem (od 48rem)"
components:
  tlacitko:
    backgroundColor: "{colors.inkoust}"
    textColor: "{colors.slonovina}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.5rem"
    height: "3rem"
  tlacitko-hover:
    backgroundColor: "{colors.inkoust-hover}"
    textColor: "{colors.slonovina}"
  lista:
    backgroundColor: "{colors.inkoust}"
    textColor: "{colors.slonovina}"
    typography: "{typography.body-small}"
  zahlavi:
    backgroundColor: "{colors.slonovina}"
    textColor: "{colors.inkoust}"
    height: "4.5rem"
  uvod:
    backgroundColor: "{colors.krem}"
    textColor: "{colors.inkoust}"
  cesta:
    backgroundColor: "{colors.slonovina}"
    textColor: "{colors.inkoust}"
    rounded: "{rounded.none}"
    padding: "1rem 1.5rem"
  rozcestnik-nebo:
    backgroundColor: "{colors.slonovina}"
    textColor: "{colors.grafit}"
    rounded: "{rounded.kruh}"
    size: "3.5rem"
  stitek:
    backgroundColor: "{colors.krem}"
    textColor: "{colors.inkoust}"
    typography: "{typography.label}"
    padding: "0.5rem 1.625rem 0.5rem 1rem"
  stitek-ukazka:
    backgroundColor: "{colors.len}"
    textColor: "{colors.inkoust}"
  filtr-volba:
    backgroundColor: "{colors.krem}"
    textColor: "{colors.inkoust}"
    padding: "0.5rem 1.625rem 0.5rem 1rem"
  filtr-volba-hover:
    backgroundColor: "{colors.len}"
  filtr-volba-vybrana:
    backgroundColor: "{colors.inkoust}"
    textColor: "{colors.slonovina}"
  pole-vstup:
    backgroundColor: "{colors.bila}"
    textColor: "{colors.inkoust}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1rem"
    height: "3rem"
  cenova-stuha:
    backgroundColor: "{colors.bila}"
    textColor: "{colors.inkoust}"
    padding: "0.75rem 3rem 0.75rem 1.5rem"
  jmenovka:
    backgroundColor: "{colors.bila}"
    textColor: "{colors.inkoust}"
    rounded: "{rounded.none}"
    padding: "3rem 0.75rem 1.5rem"
---

# Design System: Svatební veletrh Říčany

## Overview

**Creative North Star: „Slonovinové pozvánky“**

Stránka se chová jako tištěná svatební tiskovina: slonovinový a krémový papír, patkové nadpisy, inkoustový text a tenká zlatá nit, která se objeví jen tam, kde by ji grafik na pozvánce vytiskl ražbou. Je klidná, elegantní a konzervativní; nic nebliká, nic se neodráží a jediný pohyb v úvodu je mírné roztažení poloviny rozcestníku pod myší.

Plochy střídají slonovinu (základ) a krém (úvod, pásy programu, ceníku a pro vystavovatele), patička leží na lnu. Úvod má teplý krémový podklad, aby nesplýval se slonovinovou stránkou; slonovinový úvod uživateli připadal prázdný. Hloubku nesou jen předměty, které ji mají i ve skutečnosti: fotka s bílým okrajem jako fotografie na stole, jmenovka jako stolní místenka, stuha s cenou a špendlík v ose programu. Všechno ostatní je ploché a s ostrými hranami.

Web je vždy světlý. Tmavou verzi uživatel odmítl: na počítači s tmavým režimem systému působila jako černé pozadí. Odmítnutá je také varianta rozcestníku se scénou, velkými slovy v pozadí a rozbalovacím popisem, a dřívější schéma s myrtovou lištou, myrtovými tlačítky a šalvějovou polovinou.

**Key Characteristics:**
- Vždy světlý web (`color-scheme: light`), bez tmavého režimu.
- Slonovina a krém nesou plochy, len kreslí linky, inkoust nese text i všechny akce.
- Zlatá jen jako nit a drobnosti, myrtová zeleň jen v monogramu.
- Newsreader na nadpisy, Instrument Sans na text.
- Ostré hrany, kruh jen pro kroužek „nebo“ a hlavičku špendlíku.
- Motiv stuhy s ostřihem vpravo u štítků, filtrů, cen a odrážek.
- Přichycené záhlaví, krémový úvod a v něm rozcestník ze dvou slonovinových polovin.

## Colors

Teplá papírová paleta bez sytých barev: tři světlé plochy, dva odstíny lnu, inkoust a jediná kovová ozdoba.

### Primary
- **Inkoust** (`--inkoust`): text, tlačítka, vybraná volba filtru, oznamovací lišta, obrys zaměření a výběr textu. Přes význam `--color-akce`, `--color-text`, `--color-lista`, `--color-focus`.
- **Inkoust po najetí** (`--inkoust-hover`): jediný stav najetí u tlačítek (`--color-akce-hover`).

### Secondary
- **Zlatá nit** (`--zlato`, význam `--color-ozdoba`): spodní linka oznamovací lišty, podtržení odkazů rozcestníku, obrys kroužku „nebo“, obrys hlavičky špendlíku v programu a odrážky ve tvaru stuhy. Nikdy plocha, text ani tlačítko.

### Tertiary
- **Myrta** (`--myrta`, význam `--color-monogram`): jen ratolest ve slovní značce a favicon.

### Neutral
- **Bílá** (`--bila`, `--color-karta`, `--color-stuha`): okraj fotek, jmenovky, cenové stuhy, vstupní pole, hlavička špendlíku.
- **Slonovina** (`--slonovina`, `--color-plocha`, `--color-cesta`, `--color-akce-text`, `--color-lista-text`): základní plocha stránky, záhlaví, obě poloviny rozcestníku, výplň kroužku „nebo“ a text na inkoustu.
- **Krém** (`--krem`, `--color-uvod`, `--color-plocha-tonovana`, `--color-pole`): podklad úvodu, tónované pásy sekcí, štítky a nevybrané volby filtru.
- **Len** (`--len`, `--color-linka`, `--color-pole-hluboke`, `--color-stitek`): tenké linky na slonovině, plocha patičky, štítek s ukázkovými údaji, volba filtru po najetí.
- **Tmavý len** (`--len-tmavy`, `--color-pole-linka`): linky na krémových plochách, šev mezi polovinami rozcestníku.
- **Hnědá linka** (`--hneda-linka`, `--color-linka-vyrazna`): rámeček tlačítka menu, vstupního pole a stavové zprávy, přerušovaná linka jmenovky a rámečku ohlasu, posuvník.
- **Grafit** (`--grafit`, `--color-text-tlumeny`): tlumený text, perexy, popisky.
- **Tmavý grafit** (`--grafit-tmavy`, `--color-pole-text-tlumeny`): tlumený text na krému a lnu, kde by grafit ztrácel kontrast.
- **Chyba** (`--color-chyba`): rámeček neplatného pole a text chybové hlášky.

### Named Rules
**The Vždy světlý Rule.** Web má `color-scheme: light` a žádný tmavý režim, žádné `prefers-color-scheme: dark` ani tmavé tokeny. Uživatel tmavou verzi odmítl: na počítači s tmavým systémem působila jako černé pozadí.

**The Zlatá nit Rule.** Zlatá (`--color-ozdoba`) je jen linka do 2 px nebo drobnost menší než 1 rem. Kde by zlatá vyplnila plochu nebo nesla text, patří tam inkoust.

**The Myrtový monogram Rule.** Myrtová zeleň (`--color-monogram`) žije jen v ratolesti značky a ve faviconu. Žádné zelené plochy, tlačítka ani linky.

**The Uzavřená sada Rule.** Mimo tokeny v `:root` žádné další odstíny. Každá barva v CSS jde přes významový token `--color-*`.

## Typography

**Display Font:** Newsreader (s Georgia, Times New Roman, serif)
**Body Font:** Instrument Sans (s system-ui, -apple-system, Segoe UI, sans-serif)

**Character:** Vzpřímený patkový Newsreader v lehké váze 400–500 dává nadpisům tichou eleganci tiskoviny, Instrument Sans drží text, popisky a ovládání střízlivé a čitelné. Obě písma jsou variabilní a hostovaná lokálně. Instrument Sans je vědomá volba uživatele, výjimka detektoru overused-font je záměrná.

### Hierarchy
- **Display** (400, `--text-2xl`, 0.98, −0.02 em): jen h1 v úvodu.
- **Headline** (400, `--text-xl`, 1.04, `--tracking-nadpis`): nadpisy sekcí; velký zážitek v sekci „Co vás čeká“.
- **Title** (400–500, `--text-l`, 1.1): názvy polovin rozcestníku, zážitků, ceníku, datum v úvodu, časy programu a ceny. Číslice `lining-nums`, u časů a cen i `tabular-nums`.
- **Body large** (400–600, `--text-m`): perex pro vystavovatele, otázky v dotazech, jména na jmenovkách (Newsreader 500), název značky.
- **Body** (400, `--text-base`, 1.55): běžný text, šířka nejvýše `--mira-textu` (62ch), perexy 36–48ch.
- **Body small** (`--text-s`): poznámky, menu na počítači, popisky polí, ceny „pro koho“.
- **Label** (600–650, `--text-2xs`, `--tracking-verzalky`, verzálky): štítky, místo ve značce, místo v programu, obor na jmenovce, legenda filtru, nadpisy v patičce.

### Named Rules
**The Vzpřímený Newsreader Rule.** Nadpisy jsou vždy Newsreader v řezu normal, váha 400–500. Žádná kurzíva a žádné tučné patkové nadpisy.

**The Verzálky jen v drobném Rule.** Verzálky s prostrkáním 0,14 em jen ve velikosti `--text-2xs` u metadat (místo, čas, obor, popisek). Nadpisy a text verzálkami nikdy.

## Layout

Obsah sedí v obalu `--obal-max` (75 rem) s bočním okrajem `--obal-okraj`, který roste 1,125 → 2 → 4 rem na zlomech 48 rem a 64 rem. CSS je mobile-first; na mobilu je vše v jednom sloupci, na 64 rem se sekce dělí asymetricky (4/8, 7/5, 5/7 z dvanácti dílů). Sekce mají svislé odsazení `--sekce-odsazeni` a střídají slonovinu s krémovými pásy.

Záhlaví je přichycené (`position: sticky`, `top: 0`, `z-index: 5`), oznamovací lišta nad ním při posouvání odjede. Výška záhlaví `--vyska-zahlavi` (4,5 rem) slouží pro `scroll-padding-top` a pro odsazení přichyceného úvodu programu na počítači. Úvod vyplní celé okno pod lištou a záhlavím (`min-height: calc(100svh - var(--nad-uvodem))`), takže při načtení není vidět nadpis další sekce. `--nad-uvodem` je výška lišty a záhlaví zaokrouhlená dolů, aby úvod vždy sahal až ke spodnímu okraji okna. Na počítači horní řádek úvodu zabere zbylou výšku, fotka ji vyplní a rozcestník sedí u spodního okraje.

Úvod leží na krému (`--color-uvod`), aby se oddělil od slonovinového záhlaví a zbytku stránky. Na počítači: vlevo text (sloupce 1–7), vpravo fotka (8–12), pod nimi rozcestník přes celou šířku. Na mobilu je fotka až pod rozcestníkem, aby oba odkazy byly v prvním zobrazení.

Mezery jdou jen po stupnici `--space-3xs` až `--space-2xl` (0,25–4,5 rem).

### Named Rules
**The Přichycené záhlaví Rule.** Každý nový přichycený prvek nebo cíl kotvy počítá s `--vyska-zahlavi`, aby nezajel pod záhlaví.

## Elevation & Depth

Systém je plochý, hloubku mají jen fotky, místenky a špendlíky. Stuhy jsou jednobarevné, bez stínu a bez přechodů (na přání uživatele). Stíny jsou měkké, svislé a vychází z inkoustu se 7 % (`--color-stin-jemny`) nebo 16 % (`--color-stin`) krytí. Žádné tvrdé posunuté stíny a žádné stíny u tlačítek a ploch.

### Shadow Vocabulary
- **Fotografie** (`box-shadow: 0 1rem 2rem var(--color-stin-jemny)`): fotka s bílým okrajem `--space-2xs` v úvodu a u vystavovatelů.
- **Místenka** (`box-shadow: 0 0.375rem 0.75rem var(--color-stin-jemny)`): jmenovky vystavovatelů.
- **Špendlík** (`box-shadow: 0 0.125rem 0.25rem var(--color-stin)`): hlavička špendlíku v ose programu.

### Named Rules
**The Papírový stín Rule.** Stín dostane jen to, co by vrhalo stín i na stole: fotka, místenka, špendlík. Stuhy, plochy, tlačítka a rozcestník jsou ploché.

## Shapes

Hrany jsou ostré (poloměr 0) u všeho: tlačítek, polí, ploch, fotek i jmenovek. Kruh (50 %) mají jen kroužek „nebo“ a hlavička špendlíku. Podpisový tvar je stuha s ostřihem vpravo: `--ostrih-vpravo` (zářez `--stuha-ostrih-maly`) u štítků a voleb filtru, větší zářez `--stuha-ostrih` u cenové stuhy, malá zlatá stuha jako odrážka a svislá bílá stuha s ostřihem dole jako osa programu.

### Named Rules
**The Ostrá hrana Rule.** Žádné zaoblené rohy. Měkkost nese papírová barva a stuha, ne poloměr.

## Components

### Buttons
Inkoustové, střízlivé, s šipkou, která se při najetí posune.
- **Shape:** ostré hrany (0), výška nejméně 3 rem.
- **Primary:** inkoust (`--color-akce`) s textem ve slonovině (`--color-akce-text`), Instrument Sans 600, `--text-base`, odsazení `--space-xs` `--space-m`.
- **Hover / Focus:** pozadí přejde na `--color-akce-hover` za `--cas-kratky`; šipka se posune o `--space-3xs` s `--ease-out-expo`. Zaměření: obrys 2 px `--color-focus`, odsazení 3 px.
- **Secondary (menu, zavřít):** průhledné s rámečkem 1 px `--color-linka-vyrazna`, `--text-s` 600, výška 2,75 rem.

### Chips (filtr oborů)
- **Style:** stuha s ostřihem vpravo, krém (`--color-plocha-tonovana`), inkoustový text, `--text-s` 650.
- **State:** najetí → len (`--color-linka`); vybraná → inkoust s textem ve slonovině. Je to skupina přepínačů, zaměření je obrys 2 px v barvě textu uvnitř volby.

### Cards / Containers
- **Jmenovka (místenka):** bílá (`--color-karta`), rámeček 1 px `--color-linka`, přerušovaná linka přehybu `--color-linka-vyrazna` v horní části, jméno v Newsreader 500, obor jako label, stín Místenka.
- **Ceník:** krémový blok (`--color-pole`) s cenovými stuhami; na počítači stuhy přesahují doprava přes okraj bloku.
- **Ohlas (zástupný):** přerušovaný rámeček 2 px `--color-linka-vyrazna` bez výplně, dokud nejsou skutečné ohlasy.
- **Fotka:** bílý okraj `--space-2xs` a stín Fotografie.

### Inputs / Fields
- **Style:** bílé pole, rámeček 1,5 px `--color-linka-vyrazna`, ostré hrany, výška 3 rem; tlačítko odeslat stojí vedle v jednom řádku.
- **Focus:** obrys 2 px bez odsazení a rámeček v `--color-focus`; najetí ztmaví rámeček na `--color-text-tlumeny`.
- **Error:** rámeček a hláška v `--color-chyba`, hláška `--text-s` 600 pod polem, česky a s návodem na opravu.

### Navigation
- **Oznamovací lišta:** inkoust se slonovinovým textem a zlatou spodní linkou 2 px, `--text-xs`, text a tučný odkaz na společném účaří; zaměření ve slonovině.
- **Záhlaví:** přichycené, slonovina se spodní linkou `--color-linka`; vlevo značka (myrtová ratolest, název v Newsreader 500, místo jako label).
- **Menu na počítači (od 64 rem):** řádek odkazů Instrument Sans 500 `--text-s`, podtržení při najetí.
- **Menu na mobilu:** tlačítko „Menu“ otevře popover přes celou obrazovku na krému; odkazy v Newsreader `--text-l` oddělené linkou `--color-pole-linka`, po kliknutí se popover zavře.

### Rozcestník „pás“ (podpisový prvek)
Nízký pás přes celou šířku pod textem a fotkou úvodu, rozdělený na dvě poloviny: Snoubenci a Vystavovatelé. Poloviny jsou slonovinové karty na krémovém úvodu, pás obtahuje linka 1 px `--color-linka`.
- **Polovina:** slonovina (`--color-cesta`), každá v jednom řádku: vlevo popisek (label v `--color-text-tlumeny`) a název (Newsreader `--text-l`), vpravo odkaz se šipkou podtržený zlatou nití 1 px (při najetí 2 px). Klikací je celá polovina; zaměření je obrys 2 px `--color-focus` vsazený 0,375 rem dovnitř poloviny.
- **Šev a „nebo“:** poloviny dělí linka 1 px `--color-pole-linka`; na švu sedí kroužek „nebo“ (3,5 rem, na mobilu 2,5 rem) ve slonovině se zlatým obrysem 1 px a slovem „nebo“ v Newsreader.
- **Pohyb:** od 48 rem se polovina pod myší roztáhne (`flex-grow: 1.15`) za `--cas-rozcestnik` s `--ease-out-expo` a šipka se posune o `--space-2xs`. Bez úvodní animace; při `prefers-reduced-motion` je pohyb vypnutý.
- **Mobil:** poloviny pod sebou, obě s odkazem v prvním zobrazení.

### Program (osa dne)
Svislá jednobarevná bílá stuha jako osa; každý bod má špendlík s bílou hlavičkou se zlatým obrysem a tenkou jehlou `--color-linka-vyrazna`. Čas v Newsreader `--text-l`, místo jako label, název bodu Instrument Sans 600. Na počítači je úvod programu přichycený pod záhlavím.

### Štítky
Malá stuha s ostřihem vpravo v krému (`--color-pole`), label verzálkami. Na fotkách zážitků nese čas a místo. Varianta s ukázkovými údaji je lněná (`--color-stitek`) a označuje zástupný obsah.

## Do's and Don'ts

### Do:
- **Do** držet web vždy světlý: `color-scheme: light`, slonovina jako základní plocha.
- **Do** používat inkoust (`--color-akce`) pro každou akci a `--color-akce-hover` pro najetí.
- **Do** používat zlatou (`--color-ozdoba`) jen jako linku do 2 px nebo drobnost: podtržení, obrys kroužku, odrážku, špendlík, linku lišty.
- **Do** psát všechny barvy, písma a mezery přes tokeny z `:root`.
- **Do** dávat nadpisy do Newsreaderu 400–500 a text do Instrument Sans.
- **Do** používat stuhu s ostřihem vpravo pro štítky, volby a ceny.
- **Do** počítat s přichyceným záhlavím (`--vyska-zahlavi`) u kotev a přichycených prvků.
- **Do** nechat úvod na krému (`--color-uvod`) a poloviny rozcestníku slonovinové (`--color-cesta`).
- **Do** u rozcestníku zachovat variantu pás: jeden řádek na polovinu, celá polovina klikací, roztažení 1,15 jen na počítači.

### Don't:
- **Don't** přidávat tmavý režim, `prefers-color-scheme: dark` ani tmavé tokeny; uživatel ho odmítl, na tmavém systému působil jako černé pozadí.
- **Don't** dávat myrtovou zeleň na plochy, tlačítka, lištu ani polovinu rozcestníku; jen monogram.
- **Don't** vyplňovat zlatou plochy ani psát zlatou text.
- **Don't** přidávat odstíny mimo sadu v `:root`.
- **Don't** vracet odmítnutou variantu rozcestníku: vysokou scénu, velká slova v pozadí a rozbalovací popis.
- **Don't** zaoblovat rohy; kruh jen pro kroužek „nebo“ a špendlík.
- **Don't** dávat stíny plochám a tlačítkům, ani tvrdé posunuté stíny.
- **Don't** psát nadpisy kurzívou, tučně ani verzálkami, ani dávat nad nadpisy sekcí verzálkové nadtitulky.
