# Product

<!-- impeccable:product-schema 1 -->

Zdroje: odpovědi zadavatele z 12. 12. 2026 (označeno „potvrzeno“) a design manuál v2.1 ve složce `Design manuál Svatební veletrh Říčany/`. Co je jen z manuálu, je ukázkové, dokud to nepotvrdí klientka.

## Platform

web

## Stack

Čisté HTML a CSS, vanilla JavaScript jen tam, kde je nutný. Bez frameworku, bundleru, npm závislostí a cizích CDN (pravidla v `CLAUDE.md`). Hosting není vybraný.

## Users

- **Hlavní (potvrzeno): páry, které plánují svatbu.** Zjišťují, kdy a kde veletrh je, kolik stojí a koho tam potkají, a mohou si předem objednat lístky do tomboly.
- **Vedlejší: svatební dodavatelé,** kteří zvažují stánek. Potřebují cenu, co je v ní, a cestu k přihlášce.
- S páry chodí i rodiče a prarodiče, web musí zvládnout i oni (manuál, kapitola Přístupnost).

## Product Purpose

Web zve na jednodenní svatební veletrh v Říčanech. Vstup je zdarma (rozhodnutí z 24. 12. 2026), úspěch je proto pár, který přijde. Když se cíle střetnou, mají páry přednost před získáváním vystavovatelů.

## Positioning

Potvrzeno:

- **Osobní a komorní akce:** menší veletrh s časem na rozhovor, ne velké výstaviště.
- **Ruční výběr dodavatelů:** pořadatelka si vystavovatele sama vybírá.

Nepotvrzeno, i když to manuál a současná stránka uvádějí: „první svatební veletrh v Říčanech“ a „jen místní dodavatelé“. Nestavět na tom hlavní sdělení, dokud to klientka nedoloží.

## Operating Context

- Akce má pevný termín, obsah webu se proto mění podle fáze: nábor vystavovatelů, předprodej, den akce, ohlasy po akci.
- Vstup je zdarma. Prodávají se jen lístky do tomboly, 100 Kč za kus (rozhodnutí z 24. 12. 2026). Vstupenky a pokladna z manuálu proto neplatí.
- Vystavovatelé mají na web přibývat průběžně (manuál).
- Checklist pro snoubence se má posílat za e-mail přes newsletterovou službu (manuál).

## Capabilities and Constraints

Hotová je úvodní stránka s programem, filtrem vystavovatelů, ceníkem, dotazy a formulářem. Objednávka lístků do tomboly a přihláška vystavovatele zatím otevírají e-mail, formulář checklistu nic neodesílá.

**Nerozhodnuto nebo nepotvrzeno (údaje z manuálu, zadavatel nepotvrdil žádný):**

| Údaj | Ukázková hodnota |
|---|---|
| Název | Svatební veletrh Říčany (pracovní) |
| Doména a e-mail | svatebniveletrh-ricany.cz, info@svatebniveletrh-ricany.cz |
| Termín | sobota 13. 3. 2027, 10–17 h |
| Místo | Kulturní sál, Masarykovo náměstí, Říčany |
| Lístek do tomboly | 100 Kč; způsob prodeje a ceny v tombole nejasné |
| Stánek | od 2 900 Kč, 2 × 2 m, stůl, dvě židle, elektřina |
| Program, počet a jména vystavovatelů | smyšlené |
| Prodejce lístků do tomboly, newsletterová služba, hosting | nevybráno |
| Pořadatel, IČO, telefon | chybí |

Dokud údaje nejsou potvrzené, zůstává na stránce `noindex`.

**Slovník:** snoubenci, páry, vystavovatelé, dodavatelé, veletrh (ne expo ani show). Tlačítko „Lístek do tomboly“, vstup „zdarma“. Čísla číslicemi.

## Brand Commitments

- Vizuální identitu závazně určuje design manuál v2.1: logo, barvy, písma, komponenty a wireframe.
- Osobnost značky: čistí, profesionální, vřelí.
- Hlas: zkušená svatební koordinátorka, klidně, věcně a lidsky. Párům se vyká. Bez vykřičníků, superlativů bez důkazu a zbytečných anglicismů.

## Evidence on Hand

- Pět fotografií z Unsplash v `img/`, jen jako dočasná náhrada. `stanek.webp` ukazuje cizí značku a na ostrý web nepatří.
- Seznam potřebných snímků je v manuálu v kapitole Fotografie.
- **Chybí a nesmí se vymýšlet:** ohlasy, skuteční vystavovatelé, počty návštěvníků, fotografie z akce, profily na sociálních sítích, checklist v PDF.

## Product Principles

1. Návštěva má přednost: pár vždy rychle najde termín, místo, to, že je vstup zdarma, a cestu k lístku do tomboly.
2. Ukazovat výběr, ne množství: dodavatel je konkrétní člověk nebo firma, ne položka katalogu.
3. Nic nepředstírat: nepotvrzený údaj, ohlas ani nefunkční služba se nevydává za skutečnost.
4. Osobní tón s přesnými údaji: vřelost nenahrazuje datum, cenu ani podmínky.

## Accessibility & Inclusion

WCAG AA (pravidla v `CLAUDE.md`). Podle manuálu navíc text na mobilu alespoň 16 px, dotykové plochy 44 × 44 px a datum, místo i cena vždy jako text.
