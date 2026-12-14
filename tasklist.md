# Tasklist: web Svatební veletrh Říčany

Stav k 12. 12. 2026. Veletrh je podle manuálu 13. 3. 2027 a předprodej končí 28. 2. 2027.

Kdo: **K** = klientka / pořadatelka, **V** = vývoj webu, **F** = fotograf nebo grafik.

## Hotovo

- [x] Úvodní stránka podle wireframu z design manuálu (`index.html`, `css/style.css`)
- [x] Barvy, písma a mezery z manuálu jako CSS proměnné
- [x] Písma Newsreader a Instrument Sans hostovaná lokálně
- [x] Mobilní menu, filtr vystavovatelů, kontrola e-mailu ve formuláři (`js/main.js`)
- [x] Favicon z monogramu
- [x] Oživení stránky: živý program dne, představení vystavovatelů, kreslený monogram, plynulý filtr, hover efekty
- [x] Vzhled a chování ověřené na 375, 768 a 1280 px

## 1. Rozhodnutí, která brzdí ostatní

- [ ] **K** Potvrdit datum, čas, místo a přesnou adresu sálu
- [ ] **K** Potvrdit název značky (v manuálu je označený jako pracovní)
- [ ] **K** Vybrat prodejce vstupenek a dodat odkaz na předprodej
- [ ] **K** Potvrdit ceny vstupenek. Manuál si odporuje: v dotazech slibuje levnější předprodej, ceník má ale jen jednu cenu. Větu o slevě jsem proto na web nedal.
- [ ] **K** Vybrat službu na rozesílání newsletteru a checklistu
- [ ] **K** Zaregistrovat doménu (manuál počítá se `svatebniveletrh-ricany.cz`) a zřídit schránku `info@…`. Dokud neexistuje, nefungují objednávky, přihlášky ani kontakt.
- [ ] **K + V** Zvolit hosting

## 2. Obsah

Všechny údaje na stránce jsou zatím ukázkové z manuálu.

- [ ] **K** Program dne: časy, názvy, účinkující
- [ ] **K** Seznam vystavovatelů: název, kategorie, logo nebo fotka, souhlas se zveřejněním. Osm současných je smyšlených.
- [ ] **K** Ke každému vystavovateli jedna věta (do 60 znaků) a co si u stánku páry vyzkouší. Teď je na kartách ukázkový text.
- [ ] **K** Ověřit tvrzení: „přes 40 dodavatelů“, „první svatební veletrh v Říčanech“, „prvních 50 párů dostane welcome drink“, parkování zdarma, 20 minut z Prahy, tombola s každou vstupenkou
- [ ] **K** Podmínky pro vystavovatele: cena stánku od 2 900 Kč, co je v ceně, termín přihlášek (manuál uvádí 31. ledna)
- [ ] **K** Telefon, jméno pořadatele, IČO a sídlo do patičky
- [ ] **K** Skutečné ohlasy se souhlasem autorů. Sekce je v HTML připravená a skrytá atributem `hidden`.
- [ ] **K** Profily na sociálních sítích. Sekce je také připravená a skrytá.
- [ ] **K + F** Svatební checklist v PDF včetně obálky
- [ ] **K** Prezentace pro vystavovatele v PDF

## 3. Fotografie

- [ ] **F** Nafotit nebo získat snímky podle seznamu v kapitole Fotografie. Současné jsou z Unsplash a opakují se.
- [ ] **F** Nahradit `stanek.webp` přednostně: je na něm cizí značka Pottery Barn a manuál ji na ostrém webu zakazuje. Je v kartě Veletrh, v sekci pro vystavovatele a u dvou vystavovatelů.
- [ ] **F** Nahradit fotku u ochutnávek (teď ruce s prstenem místo dortu) a u přehlídky
- [ ] **K + F** Pět fotek k bodům programu, na šířku. Na mobilu se ořezávají na 21 : 9, hlavní motiv proto patří doprostřed. Teď jsou zástupné.
- [ ] **K + F** Dvě fotky ke každému vystavovateli, vhodné pro čtvercový výřez. U druhé překryje štítek spodní třetinu, na mobilu i většinu.
- [ ] **K** Písemný souhlas autorů i lidí na fotkách
- [x] Menší velikosti obrázků pro mobil (`img/mobil/`, `srcset`). Při výměně fotky připravit nové i tam.

## 4. Funkce webu

- [ ] **V** Napojit tlačítka vstupenek na předprodej. Teď vedou k ceníku a objednávka otevře e-mail.
- [ ] **V** Napojit formulář checklistu: adresu služby doplnit do `data-endpoint` v `index.html`. Do té doby nic neodesílá a návštěvníkovi to řekne.
- [ ] **V** Stránka pro vystavovatele s ceníkem a přihláškou (teď jen e-mail)
- [ ] **V** Stránka 404
- [ ] **V** Ověřit odkaz na mapu, až bude známá přesná adresa

## 5. Právní náležitosti

- [ ] **K** Zásady ochrany osobních údajů (newsletter, objednávky, přihlášky, focení na akci)
- [ ] **K** Podmínky pro vystavovatele a obchodní podmínky vstupenek
- [ ] **V** Stránky s těmito texty, odkazy v patičce a u formuláře. Odkazy zatím chybí, aby nevedly do prázdna.
- [ ] **V** Cookies: web teď žádné nepoužívá, lišta není potřeba. Znovu posoudit, až přibude analytika, mapa nebo prodejní widget.

## 6. SEO a sdílení

- [ ] **V** Po potvrzení údajů upravit titulek a popis stránky
- [ ] **V** Strukturovaná data události (schema.org `Event`)
- [ ] **V** Obrázek a popis pro sdílení na sítích (Open Graph), kanonická adresa
- [ ] **V** `robots.txt`, `sitemap.xml`
- [x] Sada ikon z monogramu: prohlížeč, iPhone, Android a jednobarevné verze loga
- [ ] **K** Profil firmy na Google a Mapy.com

## 7. Projekt a design

- [x] `PRODUCT.md` s cíli, publikem a přehledem nepotvrzených údajů
- [x] `DESIGN.md` s vizuálními pravidly a tokeny
- [x] Údaje o projektu v `CLAUDE.md` (doménu a hosting doplnit po rozhodnutí)
- [x] Doinstalovat `jq`
- [x] Doinstalovat logo plugin
- [x] Opravit design manuál: zlatá na světlém pozadí je jen linka, časy programu jsou inkoustové
- [x] Sjednotit v manuálu název písma na Newsreader

## 8. Před spuštěním

- [ ] **V** Zopakovat skript `web-quality-audit` (12. 12. 2026 bez chyb) a provést audit přístupnosti, výkonu a SEO
- [ ] **V** Test na skutečném telefonu, v Safari a Firefoxu, ovládání jen klávesnicí
- [ ] **V** Zkušební nákup vstupenky, přihláška a odeslání formuláře
- [ ] **K** Závěrečná korektura a schválení
- [ ] **V** **Odstranit `noindex` z `index.html`**, jinak web nebude ve vyhledávačích
- [ ] **V** Nasadit, zapnout HTTPS a přesměrování `www`
- [ ] **V** Přidat web do Google Search Console a Seznam Webmasteru

## 9. Po spuštění

- [ ] **K + V** Průběžně doplňovat vystavovatele (web slibuje každý týden)
- [ ] **V** Po 28. 2. 2027 změnit horní lištu o předprodeji
- [ ] **V** Po akci doplnit fotky a ohlasy, zavřít prodej vstupenek
