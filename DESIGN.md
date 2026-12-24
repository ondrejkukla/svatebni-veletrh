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
- Ostré hrany všude, obliny jen v logu (ratolest myrty) a v kroužku „nebo“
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
- **Šampaň** (#a88a57): zaměření prvků na tmavém pozadí a posuvník.

### Tertiary
- **Myrta** (#3f5145): logo (ratolest myrty) a hláška o úspěchu ve formuláři. Nikde jinde.

### Neutral
- **Slonovina** (#faf7f1): hlavní pozadí, světlý text na inkoustu.
- **Krém** (#f1ebdf): střídající se pásy. Sekce se střídají tak, aby dvě sousední nikdy neměly stejné pozadí: úvod (fotka), Co můžete očekávat (krém), Program (slonovina), Vystavovatelé (krém), Praktické info (inkoust), Dotazy (slonovina), Vystavujte s námi (krém), Checklist (slonovina).
- **Len** (#e3d9c6): rámečky a oddělovače, výplň neaktivního tlačítka.
- **Grafit** (#6a645b): doplňkový text, popisky, metadata.
- **Bílá** (#ffffff): jen vnitřek formulářových polí.
- **Chyba** (#a1182c): jen chybové hlášky a okraj chybného pole.

### Named Rules
**The Gold Line Rule.** Zlatá je na světlém pozadí jen linka, nikdy text. Na slonovině má kontrast 3,0 : 1, na krému méně. Časy programu jsou proto inkoustové v manuálu i na webu.

**The Myrtle Rule.** Zelená patří logu a potvrzení úspěchu. Jako barva plochy nebo tlačítka se nepoužívá.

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

Centrují se jen úvodní a redakční bloky a přehled vystavovatelů. Informace a program jsou zarovnané vlevo ve dvou sloupcích, kde užší sloupec nese nadpis a širší obsah.

Styly jdou od mobilu. Od 721 px vznikají sloupce a úvodní karta se zúží na 640 px uprostřed. Od 961 px jsou vystavovatelé po čtyřech (tablet po třech, mobil po dvou). Od 1081 px se menu rozbalí na vlastní řádek pod názvem.

Úvodní fotografie je pozadím celého úvodu. Nad ní je nahoře karta s nadpisem a pod kartou rozcestník, obojí na slonovinové ploše. Úvod je vysoký nejméně 90 % okna (`min-height: 90vh`), delší obsah ho prodlouží. Fotka ho celý vyplní (`object-fit: cover`), mezera nad kartou, mezi kartou a rozcestníkem i pod rozcestníkem je stejná.

## Elevation & Depth

Systém je plochý a stíny nepoužívá. Hloubku nahrazuje střídání slonoviny, krému a inkoustu, tenké linky barvy len a vrstvení papírové karty přes fotografii.

### Named Rules
**The Paper Rule.** Karta leží na fotografii jako papír: plná barva, tenký rámeček, zlatá horní hrana. Stín, průhlednost ani rozostření k ní nepatří. Rozostřuje se jen úvodní fotka pod kartou, postupně podle posunu stránky, a při omezeném pohybu zůstává ostrá.

## Motion

Pohyb vychází z papírnictví: linka se kreslí, inkoust se rozlévá, papír vyjíždí. Má vysvětlit změnu nebo potvrdit akci. Hlavní moment stránky je jediný: kreslená myrta v úvodu.

- **160 ms** (`--duration-fast`): barva textu a rámečku.
- **280 ms** (`--duration-medium`): výplň tlačítka, linka v menu, otevření dotazu, plus a minus.
- **420 ms**: přesun karet po změně filtru (nastaveno v `js/main.js`).
- **500 ms** (`--duration-slow`): vyjetí štítku, zvětšení fotky akce, ztmavnutí hlavičky.
- **700 ms** (`--duration-draw`): kreslená linka. Celá myrta trvá 1,3 s.
- **Doběh:** `--ease` pro ovládání a příjezdy, `--ease-draw` pro kreslení myrty. Bez odskoků a pružení.

### Named Rules
**The Drawn Line Rule.** Kreslí se jen linky, které už na stránce jsou: stonek myrty, předěl pod nadpisem, osa programu, podtržení menu. Žádná nevzniká kvůli animaci.

**The Still Target Rule.** Ovládací prvek při najetí zůstává na místě, hýbe se jen jeho výplň nebo obsah. Sousední prvky se nikdy neposunou.

**The No Reveal Rule.** Sekce, nadpisy ani odstavce se při posunu neodkrývají. Text je čitelný hned.

**The Quiet Mode Rule.** Při omezeném pohybu jsou myrta, linky i osa rovnou hotové, filtr karty jen přepne a fotka se vymění bez prolnutí. Žádná informace nezmizí.

## Shapes

Všechny hrany jsou ostré (poloměr 0): tlačítka, karty, pole i fotografie. Obliny nese jen logo, ratolest myrty, a kroužek „nebo“ v rozcestníku.

Opakují se tři linky: tenká lněná 1 px pro rámečky a oddělovače, zlatá 2 px pro krátký předěl (56 px široký) a zlatá 3 px pro horní hranu úvodní karty, lístku do tomboly, obálky checklistu a patičky.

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
- **Stuha** (`button--ribbon`): inkoustové tlačítko s ostřihem vpravo (`--clip-ribbon`, zářez 10 px), stejně jako stuha Tombola v hlavičce. Bez rámečku, obrys zaměření je uvnitř stuhy (odsazení −5 px). Používá se v sekcích Co můžete očekávat, Program dne, Vystavujte s námi a u svatebního checklistu.

### Chips
- **Style:** filtr kategorií jako obdélníky: výška 44 px, slonovinová plocha bez rámečku, verzálky, za názvem počet vystavovatelů. Ostřih vpravo (`--clip-ribbon`) má jen vybraná kategorie, ostatní jsou rovné (`--clip-rectangle`). Vnitřní okraj je u všech stejný, takže se šířka při přepnutí nemění.
- **State:** vybraná kategorie je inkoustová stuha se slonovinovým textem, zářez se dokreslí za 160 ms. Při najetí se plocha zbarví lnem. Zaměření z klávesnice má obrys 2 px v barvě textu uvnitř tlačítka, protože ořez by vnější obrys usekl. Zlatou spodní linku z manuálu web nepoužívá.
- **Změna filtru:** zbylé karty přejedou na nová místa, přibylé se objeví mírným zvětšením z 96 %.

### Cards / Containers
- **Corner Style:** ostré rohy.
- **Karta vystavovatele:** slonovinová plocha s lněným rámečkem, čtvercová fotografie, pod ní jméno, kategorie a znaménko plus. Při najetí, klepnutí nebo stisku klávesy Enter se prolne druhá fotografie, přes její spodní část vyjede papírový štítek se zlatou horní hranou, rámeček ztmavne a plus se změní v minus. Štítek má dvě krátké části: jednu větu o dodavateli (do 60 znaků) a „U stánku:“ s tím, co si návštěvník vyzkouší. Klepnutím je otevřená nejvýš jedna karta, zavírá ji i Escape.
- **Karta akce:** bez plochy a rámečku, centrovaná. Fotografie se stuhou času a místa, nadpis a text. Při najetí se fotografie zvětší o 3 % během 500 ms. První karta (Veletrh dodavatelů) je hlavní (`event--featured`): má stejnou velikost i písmo jako ostatní; odliší ji jen to, že jako jediná má plné tlačítko „Seznam dodavatelů“, které vede na sekci Vystavovatelé (na mobilu je stejné tlačítko pod kartami). Ostatní karty tlačítko nemají. Pod kartami je na všech šířkách odkaz „Celý program“ s jednoduchou šipkou V dolů (`ikona-sipka-dolu`), písmem stejným jako text karet a zlatým podtržením při najetí; vede na program v další sekci. Od 961 px jsou tři stejně široké sloupce a všechny fotky jsou stejně vysoké (20–25 rem). Na tabletu jde přes celou šířku (16 : 9) a zbylé dvě karty jsou pod ní vedle sebe (4 : 5). Na mobilu jsou všechny karty pod sebou.
- **Stuha (`ribbon`):** krémový štítek s ostřihem vpravo (`--size-ribbon-notch`, 10 px), inkoustové verzálky 12 px. Na kartě akce leží na levém okraji fotky 16 px nad jejím spodkem. Převzato z verze „ondrej“.
- **Shadow Strategy:** žádné stíny, viz Elevation & Depth.
- **Internal Padding:** 12–16 px u vystavovatelů, 48 px u úvodní karty (na mobilu 24–32 px).

### Inputs / Fields
- **Style:** bílá plocha, grafitový rámeček 1 px, výška 50 px, popisek vždy nad polem.
- **Focus:** stejný inkoustový obrys jako u tlačítek.
- **Error:** červený rámeček a pod polem hláška, která říká, co opravit.

### Navigation
- Hlavička zůstává při posouvání nahoře. Nad úvodní fotkou je slonovinová, po jejím opuštění inkoustová se zlatou spodní linkou, aby nesplývala se stránkou.
- **Horní řádek (logo):** myrta (28 px, od 721 px 32 px) a vedle ní „Svatební veletrh – Svatba s klidem“ patkovým písmem, uprostřed. Heslo je grafitové, pomlčka zlatá. Na mobilu jsou název a heslo pod sebou (heslo menší, bez pomlčky). Celé logo je odkaz na začátek stránky.
- **Spodní řádek (od 1081 px):** položky menu ve verzálkách a za nimi stuha „Tombola“, vše zarovnané na střed. Odkazu se při najetí zleva dokreslí zlatá linka. Výška celé hlavičky je 110 px (`--size-header`).
- **Stuha Tombola:** inkoustová se slonovinovým textem a ostřihem vpravo (`--clip-ribbon`), výška 44 px. Při najetí světlejší inkoust. Na tmavé hlavičce je slonovinová s inkoustovým textem a při najetí zezlátne. Zaměření z klávesnice má obrys uvnitř stuhy.
- **Do 1080 px:** menu se otevírá tlačítkem Menu v horním řádku. Položky jsou velké patkové řádky oddělené linkou, pod nimi stuha Tombola. Otevírá se jako panel přes obsah stránky (stránka pod ním se neposune), dole ho uzavírá zlatá linka. Rozbalí se i zabalí plynule (280 ms, animace výšky v js/main.js). Zavírá se klávesou Escape nebo klepnutím mimo záhlaví. Když je delší než okno, roluje se uvnitř. Hranice je tak vysoko, protože šest položek a stuha potřebují zhruba 900 px.

### Rozcestník v úvodu
Leží v úvodu nad fotografií, pod úvodní kartou, a je převzatý z verze „ondrej“. Nahrazuje dvojici tlačítek v kartě: dvě slonovinové poloviny v lněném rámečku, vlevo „Snoubenci“ (Lístek do tomboly), vpravo „Vystavovatelé“ (Chci vystavovat). Na šev mezi nimi je posazený kroužek „nebo“ se zlatým obrysem. Každá polovina má nahoře popisek ve verzálkách, pod ním patkový název a vpravo tučný odkaz s jednoduchou šipkou V doprava (`ikona-sipka`, stejný tvar jako šipka dolů u odkazu „Celý program“), v klidu bez podtržení. Klikací je celá polovina a zaměření z klávesnice ji orámuje.

- **Hover:** pozadí poloviny zbéžoví (krém), odkaz dostane zlaté podtržení 2 px (i při zaměření z klávesnice) a šipka se posune o 8 px. Obojí plynule za 280 ms. Od 721 px se polovina pod myší roztáhne na poměr 1,15 : 1 (500 ms).
- **Mobil:** poloviny jsou pod sebou a kroužek leží na vodorovném švu.

### Program dne
Řádky oddělené lněnou linkou. Vlevo čas patkovým písmem, vpravo tučný název bezpatkovým a pod ním grafitový popis.

- **Osa:** lněná linka 2 px po levé straně, přes kterou se podle posunu stránky kreslí zlatá. Body programu nemají žádné zvýraznění při posunu ani při najetí myší (ryska odstraněna na přání uživatele).
- **Den akce:** probíhající bod dostane inkoustový štítek „Právě probíhá“ podle pražského času. Bod platí do začátku dalšího.

### Dotazy
Nadpis je nahoře na střed se zlatou linkou pod ním, stejně jako u sekce „Co můžete očekávat?“. Pod ním je seznam na střed v šířce pro čtení (`--size-text`), text zarovnaný doleva. Řádky oddělené lněnou linkou se znaménkem plus, které se po otevření změní v minus. Odpověď se plynule rozbalí i zabalí (500 ms, `--ease`) ve všech prohlížečích, animaci řídí js/main.js. Při zavírání se minus změní v plus hned. Při omezeném pohybu se odpověď otevře a zavře bez animace.

### Logo: ratolest myrty
Převzaté z verze „ondrej“: šikmá ratolest se šesti lístky na čtvercové mřížce 32 × 32, myrtovou barvou (na tmavém slonovinovou). Nahradilo dřívější monogram s obloukem a prsteny.

- **Hlavička:** myrta v horním řádku před názvem a heslem (viz Navigation).
- **Úvod:** myrta nad hlavním nadpisem (56 px, na mobilu 40 px). Po načtení se jednou nakreslí: stonek odspodu, pak tři páry lístků odspodu nahoru. Stejně se jednou nakreslí na obálce checklistu. Obálka (300 px) od 721 px lícuje s levým okrajem obsahu a text s formulářem s pravým, volné místo je jen mezi nimi. V hlavičce a patičce zůstává v klidu a nikde se neopakuje ve smyčce.
- **Patička:** slonovinová myrta 36 px vedle názvu.
- **Soubory:** `img/logo/myrta.svg` (barevná), `myrta-inkoust.svg`, `myrta-cerna.svg`, `myrta-bila.svg`. Favicona `img/favicon.svg` je převzatá z verze „ondrej“: krémové pozadí a silnější tah, aby byla čitelná i v 16 px. Z ní jsou `favicon.ico`, `apple-touch-icon.png` a ikony v `img/icon-*.png`.

### Vystavujte s námi
Krémový pás bez bočních okrajů. Od 721 px je text vlevo a fotografie vpravo přes celou výšku pásu. Text lícuje levým okrajem s obsahem ostatních sekcí. Na mobilu je fotografie nahoře a text pod ní.

### Patička
Inkoustová se zlatou horní linkou. Nahoře myrta s názvem, kontakt a místo konání. Pod linkou vlevo copyright, vpravo „Web vytvořilo onji.cz“ s tučným slonovinovým odkazem na https://onji.cz (na mobilu pod sebou).

### Navštivte veletrh
Údaje Kdy, Kde, Autem a Vlakem mají místo popisku zlatou ikonu 24 px (kalendář, špendlík, auto, vlak; převzato z verze „ondrej“, tah 1,5 px). Text popisku zůstává jen pro čtečky. Ikona je vlevo a údaj vpravo na stejném řádku.

### Lístek do tomboly
Orámovaný lístek na inkoustovém pásu se zlatou horní hranou (kotva `#tombola`). Vstup na veletrh je zdarma, prodávají se jen lístky do tomboly. Řádek „1 lístek“ vlevo, cena 100 Kč zlatým patkovým písmem vpravo. Pod ním výběr počtu lístků: tlačítka − a + kolem číselného pole (1–50, patkové číslice) a vpravo „Celkem“ se zlatou částkou, kterou přepočítává js/main.js. Tlačítko „Objednat e-mailem“ otevře e-mail s předvyplněným počtem a cenou, vedle obrysové „Otevřít mapu“.

### Rolování k sekcím
Odkazy uvnitř stránky (menu, rozcestník, tlačítka) rolují plynule vlastní animací v js/main.js (500–1000 ms podle vzdálenosti, zrychlení a zpomalení). Firefox totiž plynulé posouvání podle svého nastavení vypíná. Cíl dojede těsně pod záhlaví a kolečko nebo dotyk animaci přeruší. Při omezeném pohybu se skočí hned.

### Mobil (do 720 px): zjednodušení
- **Záhlaví:** vysoké 56 px (`--size-bar`, tablet 76 px). Vlevo jen myrta 28 px (odkaz s plochou 44 × 44 px), vpravo tlačítko Menu. Název a heslo jsou skryté jen vizuálně, čtečka odkaz přečte jako „Svatební veletrh – Svatba s klidem“. Text by opakoval nadpis úvodní karty hned pod záhlavím.
- **Co můžete očekávat:** karty bez vlastních tlačítek, pod nimi jedna inkoustová stuha „Seznam dodavatelů“ na střed. Od 721 px ji nahradí stuha u hlavní karty.
- **Vystavujte s námi:** bez fotografie, jen krémový pás s textem. Fotka má `loading="lazy"`, takže se na mobilu ani nestáhne.
- **Svatební checklist:** bez ozdobné obálky nad nadpisem.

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
