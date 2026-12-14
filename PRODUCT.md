# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Statický web v čistém HTML a CSS, vanilla JS jen tam, kde to bez něj nejde. Bez frameworku, bundleru a npm závislostí; fonty a knihovny hostované lokálně, nic z cizích CDN (GDPR). Závazně to určuje CLAUDE.md šablony. Zmínka o šabloně WordPressu v souboru `index_example.html` neplatí.

## Users

Web má stejnou váhou sloužit dvěma skupinám:

- **Snoubenci (páry před svatbou):** plánují svatbu a hledají dodavatele. Na webu se rozhodují, jestli na veletrh přijdou, a potřebují vědět kdy, kde, co tam uvidí a kolik stojí vstup.
- **Vystavovatelé (svatební dodavatelé):** salony, fotografové, cukráři, místa na obřad a další. Na webu se rozhodují, jestli si koupí stánek, a potřebují vědět, jaké páry na akci přijdou, co stánek obsahuje a kolik stojí.

Ani jedna skupina nemá přednost. Žádná z nich nesmí být odsunutá do patičky.

## Product Purpose

Web svatebního veletrhu: akce, kde se snoubenci osobně setkají se svatebními dodavateli. Web funguje, když přivede návštěvníky (vstupenky nebo registrace) a zároveň získá vystavovatele (poptávka nebo přihláška na stánek).

## Positioning

Zatím nerozhodnuto. Inspirace (`index_example.html`) pracuje s myšlenkou „vybraní, místní, osobně“: malý veletrh s pečlivě vybranými místními dodavateli místo velkého katalogového expa. Klientka to nepotvrdila, a dokud to nepotvrdí, nesmí to web tvrdit jako fakt.

## Capabilities and Constraints

Otevřená rozhodnutí. Nic z toho není potvrzené. Na webu se tyto údaje můžou objevit jen jako zřetelně označené zástupné hodnoty:

- název akce a doména (pracovně „Svatební veletrh Říčany“, svatebniveletrh-ricany.cz),
- termín, čas a ročník (pracovně sobota 13. 3. 2027, 10–17 h, první ročník),
- místo konání (pracovně Kulturní sál, Říčany),
- ceny vstupenek a stánků, co stánek obsahuje,
- způsob prodeje vstupenek (inspirace počítá s externím prodejcem a pokladnou na místě),
- program, seznam vystavovatelů, pořadatel a kontakty,
- jestli se akce bude opakovat.

Terminologie, kterou má web používat (tón, slovník, oslovení), zatím stanovená není.

## Evidence on Hand

- `index_example.html`: design manuál a wireframe úvodní stránky, vygenerované mimo tento postup. Slouží **jen jako inspirace** pro obsah i vzhled. Není to podklad klientky ani zdroj faktů a vizuálně nic nezavazuje. Načítá Google Fonts a fotky z Unsplash, a to obojí na ostrý web nepatří.
- Chybí: logo, skutečné fotografie z místa konání nebo od vystavovatelů, seznam vystavovatelů, ohlasy, čísla z minulých ročníků. Nic z toho se nesmí vymýšlet. Ohlasy, počty vystavovatelů a návštěvníků a tvrzení typu „přes 40 dodavatelů“ se na web dostanou až s doloženým podkladem.

## Product Principles

1. **Dvě cesty se stejnou vahou.** Každá klíčová stránka nabízí jasnou cestu pro snoubence (přijít) i pro vystavovatele (vystavovat).
2. **Praktická fakta na prvním místě.** Datum, místo, cena a jak se tam dostat se musí dát najít během pár vteřin. Kvůli nim lidé na web chodí.
3. **Nic nevymýšlet.** Dokud klientka nedodá podklady, jsou údaje zřetelně zástupné. Žádné smyšlené ohlasy, počty ani superlativy bez důkazu.
4. **Inspirace není zadání.** `index_example.html` je jeden z možných směrů, ne vzor ke kopírování.

## Accessibility & Inclusion

WCAG 2.2 AA (kontrast, ovládání klávesnicí, viditelný `:focus-visible`), česká typografie s nezlomitelnými mezerami a obsah v češtině. Web musí plnohodnotně fungovat na mobilu (CLAUDE.md vyžaduje postup mobile-first).
