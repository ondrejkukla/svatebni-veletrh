---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Úvodní stránka (one-page web)

Režim: Persuade. Jedna stránka, která stejnou vahou slouží snoubencům (přijít, koupit vstupenku) i vystavovatelům (získat stánek). Všechny údaje jsou zatím zástupné (viz PRODUCT.md), takže žádné vymyšlené ohlasy ani počty. Odkaz na prodej vstupenek a `action` formuláře se doplní později.

## Direction contract

THESIS: Veletrh je místo, kde se potkávají dvě stuhy, snoubenci a vystavovatelé. Stránka je vývazek: bílé saténové stuhy s vlaštovčím ostřihem, myrta a špendlík na myrtově zeleném poli. Odmítá typický svatební web s fotkou přes celou šířku, patkovým nadpisem uprostřed a zlatými linkami na krémovém podkladu.

OWN-WORLD: Myrtová zeleň jako hlavní pole velkých ploch (úvod, program, pro vystavovatele, patička). Saténově bílé stuhy nesou obsah a akce. Neutrální tóny leží na jedné stupnici od čerstvé po vybledlou zeleň, nic mimo ni. Stuhy mají vlaštovčí ostřih, ratolest myrty je kreslená linkou a špendlík slouží jako značka. Velké nadpisy sází groteska s charakterem, na stuhách prostrkané verzálky a text je ve čtivém písmu. Hrany jsou ostré, saténový lesk je jemný a stín má odsazení.

STORY: Návštěvník během pár vteřin pochopí, že jde o svatební veletrh v Říčanech, a vidí datum, čas a místo. Najde i svou stuhu: snoubenci si koupí vstupenku, vystavovatelé chtějí stánek. Pak projde den (program), dodavatele, ceny a dotazy a odejde s vstupenkou, přihláškou nebo checklistem.

FIRST VIEWPORT: Na myrtově zeleném poli je vlevo nahoře slovní značka a menu. Velké bílé h1 „Svatební veletrh Říčany“ a pod ním datum, čas a místo. Přes pravou část plochy se kříží dvě široké saténové stuhy (asi −7° a +5°). Jedna nese „Pro snoubence“ a tlačítko Koupit vstupenku, druhá „Pro vystavovatele“ a tlačítko Chci vystavovat. Obě mají stejnou váhu. V místě křížení sedí vývazek: uzel, ratolest myrty a špendlík. Na mobilu leží stuhy pod sebou s mírným náklonem a obě tlačítka jsou vidět v prvním zobrazení.

FORM: Vývazky (IMPECCABLE’S PICK, můj seznam č. 1), seed:54f9a0be301033a4. Kázeň převzatá z odmítnutých vyzyvatelů: program jako přísná tabulka s pevnými sloupci; jedna svislá stuha dne 10:00 až 17:00 jako osa programu; plným kontrastem mluví jen aktuální ročník a datum. Signature: při načtení se obě stuhy vysunou z protilehlých stran a vývazek se „připíchne“ do jejich křížení, jen jednou. Bez pohybu při prefers-reduced-motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Otevřená rozhodnutí
- Skutečné logo zatím není, používá se slovní značka.
- Zástupné hodnoty: URL prodejce vstupenek, `action` formuláře, všechny údaje o akci.
