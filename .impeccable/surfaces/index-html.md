---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Úvodní stránka (one-page web)

Režim: Persuade. Jedna stránka, která stejnou vahou slouží snoubencům (přijít, koupit vstupenku) i vystavovatelům (získat stánek). Všechny údaje jsou zatím zástupné (viz PRODUCT.md), takže žádné vymyšlené ohlasy ani počty. Odkaz na prodej vstupenek a `action` formuláře se doplní později.

## Direction contract

THESIS: Klidná, elegantní a konzervativní svatební stránka podle předlohy index_example.html: světlá slonovinová plocha, patkové nadpisy, inkoustová tlačítka a zlaté drobnosti. Úvod nemá ozdoby, jen text se šipkou a rozdělení uprostřed. Web je vždy světlý (color-scheme: light), tmavou verzi uživatel nechce: na počítači s tmavým režimem systému působila jako „černé pozadí“. Směr si uživatel 14. 12. 2026 zvolil sám po první iteraci „Vývazky“.

OWN-WORLD: Barvy přesně podle předlohy index_example.html: slonovina a krém nesou plochy, len linky, inkoust text i tlačítka (a tmavou oznamovací lištu se zlatou linkou), zlatá jen tenké linky a drobnosti (odrážky, kroužek „nebo“, podtržení odkazů rozcestníku, špendlíky programu), myrtová zelená jen v monogramu (ratolest ve značce a favicon). Žádné zelené plochy ani tlačítka, žádné další odstíny mimo tuto sadu. Nadpisy jsou v Newsreader (vzpřímený, váha 400–500), text v Instrument Sans. Prvky ve tvaru stuhy mimo úvod zůstávají (štítky, cenovky, osa programu), ale jsou bílé nebo lněné. Hrany jsou ostré, stíny jemné a jen u fotek, místenek a špendlíků; stuhy jsou jednobarevné, bez stínu a bez přechodů. Druhá oprava 14. 12. 2026: uživatel označil barevné schéma s myrtou na liště, tlačítkách a šalvějovou polovinou za nesedící.

STORY: Návštěvník během pár vteřin pochopí, že jde o svatební veletrh v Říčanech, a vidí datum, čas a místo. V rozcestníku pozná svou polovinu: snoubenci si koupí vstupenku, vystavovatelé chtějí stánek. Pak projde den (program), dodavatele, ceny a dotazy a odejde s vstupenkou, přihláškou nebo checklistem.

FIRST VIEWPORT: Pod tmavou oznamovací lištou se zlatou linkou je světlé záhlaví se značkou a menu. Záhlaví je přichycené nahoře (position: sticky), lišta při posouvání odjede. V úvodu je vlevo velké patkové h1 „Svatební veletrh Říčany“, datum s časem a místem a krátký perex, vpravo fotka na šířku. Pod nimi je přes celou šířku nízký krémový pás rozcestníku rozdělený uprostřed tenkým švem se zlatým kroužkem „nebo“. Každá polovina je jeden řádek: vlevo popisek a název skupiny (Snoubenci / Vystavovatelé), vpravo podtržený odkaz se šipkou (Koupit vstupenku / Chci vystavovat). Klikací je celá polovina. Na mobilu jsou poloviny pod sebou a oba odkazy jsou v prvním zobrazení.

FORM: Rozcestník je varianta B („pás“), kterou si uživatel vybral ze dvou návrhů podle varianty 1 (rozdělená scéna) z jeho souboru rozcestnik-hero.html. Odmítnutá varianta A byla vysoká scéna s velkými slovy v pozadí a rozbalovacím popisem. Převzato z varianty 1: dvě poloviny vedle sebe, „nebo“ na švu a mírné roztažení poloviny pod myší (flex-grow 1.15). Bez úvodní animace; jediný pohyb je roztažení poloviny a posun šipky, při prefers-reduced-motion vypnutý.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Otevřená rozhodnutí
- Skutečné logo zatím není, používá se slovní značka s ratolestí myrty.
- Zástupné hodnoty: URL prodejce vstupenek, `action` formuláře, všechny údaje o akci.
