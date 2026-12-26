# Codex Tracker — Alpha 0.1.0
26. desember 2026

En mobiltilpasset PWA for fleksible trackere, Countup, Countdown, samlinger og statistikk. Ingen konto, reklame, betalingsmur, tredjeparts-API eller AI i denne testversjonen. Appen har ingen eksterne avhengigheter.

## Installer og test på iPhone (GitHub Pages)
1. Opprett et GitHub-repositorium for privat utvikling / alpha-testing, for eksempel `codex-tracker`.
2. Pakk ut ZIP-filen og legg **innholdet** (index.html, app.js, engine.js, style.css, manifest.webmanifest, sw.js, icons/, README.md, KRAVSPESIFIKASJON.md og tests/) i rotmappen til repositoriet.
3. I GitHub: Settings → Pages → velg Deploy from a branch → main → / (root) → Save.
4. Når Pages er publisert, åpne den tildelte HTTPS-adressen i Safari på iPhone.
5. Del → Legg til på Hjem-skjerm. Åpne appen fra ikonet.
6. Velg «Prøv med eksempeldata», eller opprett en første tracker.

GitHub Pages er til ikke-kommersiell testing; før en kommer til salg/kommersiell SaaS må egnet hosting velges. Ikke legg private registreringer eller sikkerhetskopier inn i repositoriet. Bare kildefiler skal ligge på GitHub.

## Hva er implementert?
- Fem hovedfaner: Oversikt, Trackere, Historikk, Analyse, Mer.
- Trackere med kombinerte funksjoner. Antall (+/−), Countup, fast eller intervallbasert Countdown, mengde, varighet (minutter), måling, kostnad, vurdering og notat.
- Valgfritt mål for antall eller mengde (siste 7 dager, måned eller totalt).
- Registreringsskjema, hurtigknapp, etterregistrering, redigering, papirkurv og gjenoppretting.
- Samlinger med delte trackerreferanser, valgfri datoperiode og favoritter.
- Valg per tracker: hovedverdi, periode, detaljer, lite stolpediagram, ikon, farge, kategori, arkivering.
- Tidslinje og kalender. Analyse med stolpediagram, målemetode, 7/30 dager og år til dato, snittlinje per stolpe, sammenligning mot forrige periode og gjennomsnitt per kalenderdag eller registreringsdag.
- Mørkt/lyst/systemtema, kompakt rutenett eller full bredde.
- Lokal IndexedDB-lagring med localStorage som reserve, JSON-eksport og validert, erstattende import.
- PWA-manifest, ikoner og service worker for offline-støtte etter første vellykkede caching via HTTPS/localhost.

## Viktige begrensninger i Alpha
- Privatmarkering er kun skjuling i grensesnittet, **ikke** PIN, Face ID, kryptering eller sikker tilgangskontroll. Ikke registrer sensitive data i denne alphaen.
- Data er lokale for nettleser/profil/opprinnelse. Sletting av nettleserdata kan slette registreringer. Eksporter jevnlig. JSON-filen inkluderer alle registreringer, også private og arkiverte; oppbevar den sikkert.
- «Ønsker varsel» og valg av intervalldato lagrer konfigurasjon, men påminnelser/pushvarsler sendes ikke.
- Samlingens datoperiode brukes på kortene for additive summer, men detaljanalysen er fortsatt en trackeranalyse på tvers av samlinger. Countup/Countdown bruker siste faktiske hendelse uavhengig av samlingens datoavgrensning.
- Kun målings-/vurderingssnitt er implementert som gjennomsnitt av registrerte verdier. Antall/mengde/kostnad/varighet summeres. Intervaller beregnes mellom hendelser; negative antallskorrigeringer nullstiller ikke intervallet.
- Pro/Free/prøveperiode er ikke håndhevet. Alle funksjonene i alpha er gratis.
- Ingen synkronisering, deling, kontoer, faktisk sikkerhetslås, automatisk timer, automatisering, varslingstjeneste, AI eller widgets ennå.
- En ekte nettleser/iPhone-test var ikke tilgjengelig i utviklingsmiljøet. Kode-, motor- og simulert DOM-test er gjennomført. Se tester.

## Testrekkefølge
1. Start tomt og last inn demo. Undersøk alle fem faner.
2. Opprett «Bilvask test» med antall/countup/countdown, intervall 14 dager, valuta og notat.
3. Gjør én hurtigregistrering og én detaljert registrering med tidligere dato. Sjekk summer og nedtelling.
4. Rediger en registrering, slett til papirkurv og gjenopprett.
5. Lag to samlinger og legg samme tracker i begge. Sjekk at hendelsen ikke dupliseres.
6. Se stolpediagram, endre periode, sammenlign tidligere periode og test gjennomsnittsvalg.
7. Skjul detaljer, bytt tema og visningsperiode. Arkiver og gjenopprett tracker.
8. Lukk og åpne appen. Eksporter JSON, importer den igjen og sjekk verdiene.
9. Etter en vellykket første åpning via HTTPS, prøv flymodus. Verifiser at appen og lagring fortsatt virker.
10. Test iPhone i stående/liggende modus, med mørk modus og stor tekst.

## Teknisk test
- `node tests/engine.test.js` — beregninger og validering.
- `node tests/render.test.js` — grensesnitt-generering og registreringsflyt med simulert DOM og lokal lagring.
- Ekte nettlesertest: installer Playwright og Chromium lokalt, kjør en lokal webserver fra denne mappen (`python -m http.server 8765`), kjør `node tests/browser.test.js`. Alternativt sett miljøvariabel `CHROMIUM_PATH` til installert Chromium. Denne testen ble ikke kjørt fullført i alpha-miljøet fordi Chromium-binærfil manglet.
