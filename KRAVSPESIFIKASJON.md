# Codex Tracker — Kravspesifikasjon 0.1
**Status:** Alpha 0.1.0 / privat test. 26.12.2026.
**Produktmål:** En universell personlig tracker der registrering er enkel, men avansert analyse er valgfri. Ikke alle registreringer skal bli mål, utfordringer eller prestasjoner.

## 1. Kjerneobjekter og arkitektur
| Objekt | Formål |
|---|---|
| Tracker | Navn, kategori, ikon, farge, valgbare målemetoder, mål, visning, privatmarkering og varslingsregler. |
| Registrering / hendelse | Unik ID, tracker-ID, ISO-tidsstempel, verdifelter, notat og slettestatus. En hendelse kan oppdatere mange målemetoder samtidig. |
| Samling | Navn, beskrivelse, trackerreferanser, favoritt og valgfri datoperiode. Én tracker kan være i flere samlinger uten kopiering av historikk. |
| Dashboard | Brukertilpasset presentasjon av favoritter, samlinger og analysemoduler. Alpha: ett hoveddashboard og visninger om samlinger. |
| Regel / rapport | Senere separat modell for automatisering, varsler, sammenligninger, filtrering og lagrede rapporter. |
| Bruker / tilgang | Senere profil, autentisering, enheter, roller, deling, rettigheter, betalingsstatus. |

Statistikkområdet beregnes fra originalhendelser. Grunnmotoren er i engine.js, separat fra brukergrensesnittet. Datastrukturen har versjon 1. Nye appversjoner må migrere eller bevare tidligere data.

## 2. Målemetoder
- Antall: sum av positive/negative registreringer.
- Countup: tid siden siste faktiske hendelse (ellers startdato).
- Countdown: fast måldato eller gjentakende intervall fra siste faktiske hendelse.
- Mengde og kostnad: sum; varighet i minutter: sum.
- Måling: siste verdi og aritmetisk gjennomsnitt av gyldige målinger.
- Vurdering: valgfri verdi 1–5. Notat: tekst.
- Flere funksjoner kan kombineres i én tracker. Én hendelse kan registrere flere opplysninger. Nedtelling/Countup beregnes automatisk.
- Mål, intervall, visningsperiode, farge og ikon er valgfrie.
- Fase senere: start/stopp-tidtaker, ja/nei-vane, beholdning, egendefinerte underfelt, flere måleenheter per tracker, hendelsesskjema og automatiske formler.

## 3. Navigasjon
1. **Oversikt:** favoritter, samlinger, hurtigregistrering og personlig visning.
2. **Trackere:** Trackere / Samlinger / Maler. Opprett, rediger, filtrer og arkiver.
3. **Historikk:** tidslinje, kalender, rediger, slett til papirkurv, gjenopprett.
4. **Analyse:** periode, valgt målemetode, stolpediagram, periode- og gjennomsnittssammenligning.
5. **Mer:** visning, personvern, sikkerhetskopi, varsler og senere kontoinnstillinger.

Detaljside: Oversikt / Historikk / Statistikk / Visning.
Prinsipp: enkel som standard, avansert ved behov. Registrering skal kreve få trykk. Valg av statistikknivå er uavhengig av hvilke data brukeren velger å samle.

## 4. Statistikk og beregninger
- Totalt, antall registreringer, gjennomsnitt, snittintervall og historikk.
- Skille kalenderdagssnitt (inkludert dager uten registrering) fra snitt per registreringsdag. Ingen registrering er ikke nødvendigvis en observert null; rapportene må vise datadekning.
- Stolpediagram er standard. Alpha: 7/30 dager og året hittil; sammenligning med forrige tilsvarende periode.
- Videre: egendefinert tidsrom, rullerende gjennomsnitt, median, minimum/maksimum, perioderekorder, sammenligning av flere trackere og normalisering ved ulike enheter, tidspunkt/ukedag/tagger, korrelasjon med tydelig forbehold om at den ikke viser årsak.
- Lagrede analyser kan i senere versjon festes på dashboards.

## 5. Varsling og automasjon
På tre nivåer: app, samling, tracker. En tracker kan ha flere regler. Brukeren velger hva, når, hvor ofte, gjentakelse, forhåndsvarsler, stilleperiode, samlerapporter, maksimum pr. dag og diskret innhold. Private varsler av som standard. Overstyring per tracker og deduplisering mellom samlinger. Alpha lagrer enkel regelkonfigurasjon; ingen aktiv varsling. Senere backend/PWA Web Push og sikker autentisering.

## 6. Personvern og oppdateringer
Lokal lagring uten innlogging, med eksport/import. Alpha-private trackere er kun skjult i UI. Det er ikke ekte tilgangskontroll. Senere sikker autentisering, eventuelt kryptert lokal lagring og enhetsbasert opplåsing der støttet, eksplisitte samtykker og sletting, diskret varsling, separate rettigheter for deling og AI. Sikkerhetsfunksjoner skal ikke være betalingslåst. Oppdatering skal bevare historikk og tidligere mål; versjonerte mål og migreringer må bygges før bred lansering.

## 7. Betalingsmodell (hypotese, ikke besluttet)
Test alpha/beta gratis, uten konto eller kjøpskrav. Senere kan gratisversjonen ha fem aktive trackere og to samlinger, prøveperiode 30 dager uten automatisk betaling og Pro-engangskjøp (forslag introduksjonspris 49 kr / ordinær 79–99 kr). Kombinert tracker teller som én. Tidligere data, eksport og personvern må ikke gå tapt ved utløp eller nedgradering. Cloud/AI med løpende kostnader kan tilbys separat. Endelig pris og modell avhenger av brukerfeedback, drift og distribusjon. GitHub Pages bare for privat/ikke-kommersiell testing av appen; kommersiell hosting må etableres før salg.

## 8. Faseplan
| Fase | Leveranse |
|---|---|
| Alpha 0.1 | Felles tracker-motor, alle hovedfaner, samlinger, registrering, historikk, grunnstatistikk, visningsvalg, backup, PWA-grunnlag. |
| Alpha 0.2 | Forbedring etter iPhone-test, rapportbygger, flere perioder, analyser, visningskort, underkategorier, bedre validering og mål. |
| Beta 0.3 | Sikkerhetskopi/restore, flyttbare dashboards, regelmotor, ferdige samlingsmaler, backend for varsler. |
| Beta 0.4 | Konto, skylagring, autentisering, tilgangskontroll, deling, oppdateringsmigreringer og betatesting. |
| Beta 0.5 | Integrasjoner, familie, utfordringer, AI med eksplisitt tillatelse og kostnadskontroll. |
| 1.0 | Stabil produksjon, kommersiell hosting ved behov, priser fastsettes, support, sikkerhet og tilgjengelighet testet. |

## 9. Akseptansekriterier for Alpha
- Samme hendelse oppdaterer Counter, Countup og Countdown uten flere registreringer.
- Datoer og intervall fungerer for tidligere registreringer og måneds-/årsskifte.
- En tracker i to samlinger har én merverdi/hendelseshistorikk, ingen duplikater.
- Bruker kan skjule ekstra data uten å slette historikk.
- Lokale data lagres over reload, og kan eksporteres/importeres med validering.
- Arkiverte data beholdes. Registreringer i papirkurven inngår ikke i statistikk.
- Fem hovedfaner fungerer ved normal mobilbredde uten horisontal scrolling.
- PWA installasjon og offline-funksjon verifiseres på iPhone.
- Ingen påstander om ekte privatlås eller aktive pushvarsler før implementert og testet.

**Teststatus:** Motor og simulert DOM-integrasjon testet. Ekte nettleser-/iPhone-test gjenstår.
