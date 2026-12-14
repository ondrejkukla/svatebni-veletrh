---
name: Svatební veletrh Říčany
description: Svatební papírnictví na webu, krémový papír, černý inkoust a tenká zlatá linka.
colors:
  inkoust: "#1f1d1a"
  zlato: "#b08a3e"
  sampan: "#a88a57"
  myrta: "#3f5145"
  slonovina: "#faf7f1"
  krem: "#f1ebdf"
  len: "#e3d9c6"
  grafit: "#6a645b"
  bila: "#ffffff"
  chyba: "#a1182c"
typography:
  display:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.25rem, 5.6vw, 3.875rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.875rem, 4.4vw, 2.875rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "1.375rem"
    fontWeight: 500
    lineHeight: 1.25
  number:
    fontFamily: "Newsreader, Georgia, Times New Roman, serif"
    fontSize: "1.875rem"
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  button:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.16em"
  label:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.16em"
rounded:
  none: "0"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.25rem"
  "6": "1.5rem"
  "8": "2rem"
  "12": "3rem"
  "16": "4rem"
  gutter: "clamp(1.125rem, 5vw, 4rem)"
  columns: "clamp(1.75rem, 5vw, 5rem)"
  cards: "clamp(1.125rem, 3vw, 2.25rem)"
  section: "clamp(3.5rem, 9vw, 7rem)"
components:
  button-primary:
    backgroundColor: "{colors.inkoust}"
    textColor: "{colors.slonovina}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 1.5rem"
    height: "3.125rem"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.inkoust}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 1.5rem"
    height: "3.125rem"
  button-outline-hover:
    backgroundColor: "{colors.inkoust}"
    textColor: "{colors.slonovina}"
  button-light:
    backgroundColor: "{colors.slonovina}"
    textColor: "{colors.inkoust}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 1.5rem"
    height: "3.125rem"
  button-light-hover:
    backgroundColor: "{colors.zlato}"
    textColor: "{colors.inkoust}"
  button-disabled:
    backgroundColor: "{colors.len}"
    textColor: "{colors.grafit}"
  filter-chip:
    backgroundColor: "{colors.slonovina}"
    textColor: "{colors.inkoust}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 1rem"
    height: "2.75rem"
  filter-chip-selected:
    backgroundColor: "{colors.inkoust}"
    textColor: "{colors.slonovina}"
  vendor-card:
    backgroundColor: "{colors.slonovina}"
    textColor: "{colors.inkoust}"
    rounded: "{rounded.none}"
  input-email:
    backgroundColor: "{colors.bila}"
    textColor: "{colors.inkoust}"
    rounded: "{rounded.none}"
    padding: "0 1rem"
    height: "3.125rem"
---

# Design System: Svatební veletrh Říčany

Zdroj: design manuál v2.1 (`Design manuál Svatební veletrh Říčany/`) a jeho provedení v `css/style.css`. Kde se web od manuálu odchyluje, je to uvedeno.

## Overview

**Creative North Star: "Svatební papírnictví"**

Web vypadá jako sada svatebních tiskovin: krémový papír, černý inkoust a tenká zlatá linka. Elegance vzniká z prostoru a přesného zarovnání, ne z ozdob. Hlavní roli mají fotografie, barva se drží zpátky.

Rozvržení je redakční. Velké fotografie přes celou šířku střídají klidné textové plochy a informace jako datum, čas a cena jsou vysázené patkovým písmem, protože právě ony jsou hlavním prvkem. Značka působí čistě, profesionálně a vřele.

Vzhled je jen světlý. Tmavý režim systému ho nemění, papír zůstává papírem.

**Key Characteristics:**
- Ostré hrany všude, zaoblení jen v monogramu
- Teplé světlé plochy oddělené tenkou linkou, bez stínů
- Patkové nadpisy a čísla, bezpatkový text
- Prostrkané verzálky jen pro menu, tlačítka a metadata
- Zlatá jen jako linka nebo číslo na tmavém pásu
- Pohyb jako kresba linky, rozlití inkoustu a posun papíru, vždy krátký a s důvodem

## Colors

Paleta papíru a inkoustu: teplé světlé plochy, téměř černý text a jeden zlatý akcent v malé dávce.

### Primary
- **Inkoust** (#1f1d1a): veškerý hlavní text, hlavní tlačítka, tmavé pásy a patička.

### Secondary
- **Zlato** (#b08a3e): linka pod nadpisem, horní hrana důležitých karet, předěly tmavých ploch. Text a čísla jen na inkoustu.
- **Šampaň** (#a88a57): oblouk a prsteny v monogramu, zaměření prvků na tmavém pozadí.

### Tertiary
- **Myrta** (#3f5145): ratolest v monogramu a hláška o úspěchu ve formuláři. Nikde jinde.

### Neutral
- **Slonovina** (#faf7f1): hlavní pozadí, světlý text na inkoustu.
- **Krém** (#f1ebdf): střídající se pásy.
- **Len** (#e3d9c6): rámečky a oddělovače, výplň neaktivního tlačítka.
- **Grafit** (#6a645b): doplňkový text, popisky, metadata.
- **Bílá** (#ffffff): jen vnitřek formulářových polí.
- **Chyba** (#a1182c): jen chybové hlášky a okraj chybného pole.

### Named Rules
**The Gold Line Rule.** Zlatá je na světlém pozadí jen linka, nikdy text. Na slonovině má kontrast 3,0 : 1, na krému méně. Časy programu jsou proto inkoustové v manuálu i na webu.

**The Myrtle Rule.** Zelená patří monogramu a potvrzení úspěchu. Jako barva plochy nebo tlačítka se nepoužívá.

## Typography

**Display Font:** Newsreader (záloha Georgia)
**Body Font:** Instrument Sans (záloha systémové bezpatkové písmo)

**Character:** Klidné redakční patkové písmo s plnou českou diakritikou vedle střízlivého bezpatkového. Obě písma jsou variabilní a hostovaná lokálně v `fonts/`.

### Hierarchy
- **Display** (400, 36–62 px, 1,04): hlavní nadpis stránky na úvodní kartě, jeden na stránku.
- **Headline** (400, 30–46 px, 1,1): nadpisy sekcí. Samostatný redakční blok smí mít až 58 px.
- **Title** (500, 22 px, 1,25): nadpisy karet a položky mobilního menu. Dotazy a jména vystavovatelů jsou menší (19 px).
- **Number** (400, 30 px, 1): časy a ceny, číslice v jedné výšce.
- **Body** (400, 17 px, na mobilu 16 px, 1,65): text, nejvýše 60 znaků na řádek. Úvodní odstavec redakčního bloku má 19 px.
- **Button** (600, 13 px, prostrkání 0,16 em, verzálky): tlačítka.
- **Label** (500, 12 px, prostrkání 0,16 em, verzálky): datum, místo, kategorie, menu, popisek pole.

### Named Rules
**The Upright Rule.** Vše se sází vzpřímeně. Kurzíva, rukopisná ani ozdobná písma se nepoužívají a řezy nepřesahují 600.

**The Caps Rule.** Verzálky patří menu, tlačítkům, filtrům a řádkům metadat. Nadpisy ani odstavce se jimi nesázejí.

**The Czech Spacing Rule.** Za jednopísmennou předložkou a spojkou a uvnitř data, času a ceny je nezlomitelná mezera.

## Layout

Obsah je široký nejvýše 1200 px a má plynulé boční okraje od 18 do 64 px. Fotografie a barevné pásy jdou přes celou šířku okna. Sekce dělí velkorysá svislá mezera 56 až 112 px.

Centrují se jen úvodní a redakční bloky a přehled vystavovatelů. Informace, program a dotazy jsou zarovnané vlevo ve dvou sloupcích, kde užší sloupec nese nadpis a širší obsah.

Styly jdou od mobilu. Od 721 px vznikají sloupce a úvodní karta se přesune na střed fotografie. Od 861 px se menu rozbalí na vlastní řádek pod logem. Od 961 px jsou vystavovatelé po čtyřech (tablet po třech, mobil po dvou).

Na mobilu jsou tlačítka v úvodu přes celou šířku a úvodní karta překrývá spodní okraj fotografie o 112 px. Větší přesah vyrovnává výšku monogramu, aby hlavní tlačítko nekleslo.

## Elevation & Depth

Systém je plochý a stíny nepoužívá. Hloubku nahrazuje střídání slonoviny, krému a inkoustu, tenké linky barvy len a vrstvení papírové karty přes fotografii.

### Named Rules
**The Paper Rule.** Karta leží na fotografii jako papír: plná barva, tenký rámeček, zlatá horní hrana. Stín, průhlednost ani rozostření k ní nepatří. Rozostřuje se jen úvodní fotka pod kartou, postupně podle posunu stránky, a při omezeném pohybu zůstává ostrá.

## Motion

Pohyb vychází z papírnictví: linka se kreslí, inkoust se rozlévá, papír vyjíždí. Má vysvětlit změnu nebo potvrdit akci. Hlavní moment stránky je jediný, kreslený monogram v úvodu.

- **160 ms** (`--duration-fast`): barva textu a rámečku.
- **280 ms** (`--duration-medium`): výplň tlačítka, linka v menu, otevření dotazu, plus a minus, ryska programu.
- **420 ms**: přesun karet po změně filtru (nastaveno v `js/main.js`).
- **500 ms** (`--duration-slow`): prolnutí fotek programu, vyjetí štítku, zvětšení fotky akce, ztmavnutí hlavičky.
- **700 ms** (`--duration-draw`): kreslená linka. Celý monogram trvá 1,5 s.
- **Doběh:** `--ease` pro ovládání a příjezdy, `--ease-draw` pro kreslení monogramu. Bez odskoků a pružení.

### Named Rules
**The Drawn Line Rule.** Kreslí se jen linky, které už na stránce jsou: monogram, předěl pod nadpisem, osa programu, podtržení menu. Žádná nevzniká kvůli animaci.

**The Still Target Rule.** Ovládací prvek při najetí zůstává na místě, hýbe se jen jeho výplň nebo obsah. Sousední prvky se nikdy neposunou.

**The No Reveal Rule.** Sekce, nadpisy ani odstavce se při posunu neodkrývají. Text je čitelný hned.

**The Quiet Mode Rule.** Při omezeném pohybu jsou monogram, linky i osa rovnou hotové, filtr karty jen přepne a fotka se vymění bez prolnutí. Žádná informace nezmizí.

## Shapes

Všechny hrany jsou ostré (poloměr 0): tlačítka, karty, pole i fotografie. Jediné obliny nese monogram s obloukem, ratolestí a dvěma prsteny.

Opakují se tři linky: tenká lněná 1 px pro rámečky a oddělovače, zlatá 2 px pro krátký předěl (56 px široký) a zlatá 3 px pro horní hranu úvodní karty, vstupenek, obálky checklistu a patičky.

Fotografie mají pevné poměry stran: 4 : 5 u karet akcí, 1 : 1 u vystavovatelů, 21 : 8 u širokých pásů, 16 : 7 v úvodu. Na mobilu se karty, pásy i úvod mění na 4 : 3.

## Components

Komponenty jsou střídmé a přesné. Na ovládání reagují rozlitím barvy nebo dokreslením linky, samy se nehýbou (viz Motion).

### Buttons
- **Shape:** ostrý obdélník (poloměr 0), výška 50 px, v hlavičce 44 px.
- **Primary:** inkoustová plocha se slonovinovým textem, vnitřní okraj 24 px po stranách. Na jeden pohled jedno hlavní tlačítko.
- **Hover / Focus:** nová barva se do tlačítka rozlije zleva a po odjetí odteče doprava (280 ms), sousední tlačítka se tak pohnou stejným směrem; u hlavního tlačítka o něco světlejší inkoust. Je to plochá výplň, ne barevný přechod. Zaměření z klávesnice má obrys 2 px s odstupem 3 px, na světlém pozadí inkoustový, na tmavém šampaňský.
- **Outline:** průhledné s inkoustovým rámečkem, při najetí se vyplní inkoustem.
- **Na tmavém pásu:** světlé tlačítko při najetí zezlátne, obrysové se vyplní slonovinou.
- **Disabled:** lněná plocha, grafitový text.

### Chips
- **Style:** filtr kategorií, výška 44 px, slonovinová plocha, lněný rámeček, verzálky, za názvem počet vystavovatelů.
- **State:** vybraný je vyplněný inkoustem. Při najetí ztmavne rámeček. Zlatou spodní linku z manuálu web nepoužívá.
- **Změna filtru:** zbylé karty přejedou na nová místa, přibylé se objeví mírným zvětšením z 96 %.

### Cards / Containers
- **Corner Style:** ostré rohy.
- **Karta vystavovatele:** slonovinová plocha s lněným rámečkem, čtvercová fotografie, pod ní jméno, kategorie a znaménko plus. Při najetí, klepnutí nebo stisku klávesy Enter se prolne druhá fotografie, přes její spodní část vyjede papírový štítek se zlatou horní hranou, rámeček ztmavne a plus se změní v minus. Štítek má dvě krátké části: jednu větu o dodavateli (do 60 znaků) a „U stánku:“ s tím, co si návštěvník vyzkouší. Klepnutím je otevřená nejvýš jedna karta, zavírá ji i Escape.
- **Karta akce:** bez plochy a rámečku, centrovaná. Fotografie, řádek metadat, nadpis, text a obrysové tlačítko. Při najetí se fotografie zvětší o 3 % během 500 ms.
- **Shadow Strategy:** žádné stíny, viz Elevation & Depth.
- **Internal Padding:** 12–16 px u vystavovatelů, 48 px u úvodní karty (na mobilu 24–32 px).

### Inputs / Fields
- **Style:** bílá plocha, grafitový rámeček 1 px, výška 50 px, popisek vždy nad polem.
- **Focus:** stejný inkoustový obrys jako u tlačítek.
- **Error:** červený rámeček a pod polem hláška, která říká, co opravit.

### Navigation
- Hlavička zůstává při posouvání nahoře. Nad úvodní fotkou je slonovinová, po jejím opuštění inkoustová se zlatou spodní linkou, světlým logem a světlým tlačítkem, aby nesplývala se stránkou. Od 861 px má logo uprostřed, tlačítko vstupenek vpravo a menu ve verzálkách na vlastním řádku; odkazu se při najetí zleva dokreslí zlatá linka.
- Na menších šířkách se menu otevírá tlačítkem a položky jsou velké patkové řádky oddělené linkou, pod nimi tlačítko přes celou šířku. Zavírá se i klávesou Escape.

### Program dne
Řádky oddělené lněnou linkou. Vlevo čas patkovým písmem, vpravo tučný název bezpatkovým a pod ním grafitový popis.

- **Osa:** lněná linka 2 px po levé straně, přes kterou se podle posunu stránky kreslí zlatá. Ryska ukazuje vybraný bod.
- **Fotografie:** každý bod má vlastní, ve stejném pořadí jako program. Mění se posunem stránky, najetím, klepnutím i zaměřením z klávesnice. Na počítači a tabletu leží pod tlačítkem v levém sloupci (4 : 3), na mobilu drží při čtení pod hlavičkou (21 : 9).
- **Den akce:** probíhající bod dostane inkoustový štítek „Právě probíhá“ podle pražského času. Bod platí do začátku dalšího.

### Dotazy
Řádky oddělené lněnou linkou se znaménkem plus, které se po otevření změní v minus. Odpověď se plynule rozbalí, v prohlížeči bez podpory se otevře hned.

### Monogram v úvodu
Stojí nad hlavním nadpisem (56 px široký, na mobilu 36 px). Po načtení se jednou nakreslí v pořadí oblouk, stonek, lístky odspodu, prsteny. Stejně se jednou nakreslí na obálce checklistu. V hlavičce a patičce zůstává v klidu a nikde se neopakuje ve smyčce.

### Vstupenky
Orámovaný lístek na inkoustovém pásu se zlatou horní hranou. Typ vstupenky vlevo, cena zlatým patkovým písmem vpravo, pod nimi tlačítka.

## Do's and Don'ts

### Do:
- **Do** brát barvy, písma a mezery jen z proměnných v `:root`.
- **Do** sázet data, časy a ceny písmem Newsreader, aby byly hlavním prvkem. V řádcích metadat zůstává Instrument Sans.
- **Do** držet kontrast textu podle WCAG AA: 4,5 : 1, u velkého textu 3 : 1.
- **Do** dělat dotykové plochy aspoň 44 px vysoké.
- **Do** používat světlé, přirozené a mírně teplé fotografie s klidným místem pro kartu.
- **Do** respektovat nastavení omezeného pohybu a ověřit ho u každé nové animace.

### Don't:
- **Don't** přidávat stíny, přechody, vzory ani ornamenty.
- **Don't** zaoblovat rohy.
- **Don't** přidávat odkrývání sekcí při posunu, 3D naklánění, vlastní kurzor, padající ozdoby ani nekonečné smyčky.
- **Don't** psát zlatou na světlé pozadí.
- **Don't** používat kurzívu, rukopisná písma ani nadpisy ve verzálkách.
- **Don't** klást text přímo přes fotografii. Patří na kartu.
- **Don't** deformovat, otáčet ani přebarvovat logo.
- **Don't** používat plné, barevné ani 3D ikony a emoji. Ikony jsou lineární s tahem 1,5 px a mají textový popisek.
