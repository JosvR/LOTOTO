# LOTOTO | Deltalinqs Training & Services

**V05.00.00** · Nederlandstalige oefenomgeving voor de haven en procesindustrie.

## Gebruik

- Start bij de basis of open direct de [vier dilemma’s](dist/index.html#cases/advanced). De leerroute bestaat uit acht lessen, een interactieve pomp, een volgordeopdracht, acht scenario’s, een kennistoets en een afdrukbare werkplekkaart.
- Kies een rol voor gerichte aandachtspunten en een passende volgorde binnen de scenario’s. Alle onderdelen blijven toegankelijk voor elke rol.
- Elk scenario bevat vier beslissingen en een vraag voor het gesprek tussen productie, onderhoud en de andere betrokkenen. De kennistoets heeft zestien eigen vragen. De oefennorm is dertien goede antwoorden inclusief alle vier kritieke vragen.
- De voortgang blijft in de browser op hetzelfde webadres. De app bewaart lopende scenario’s. Een lopende kennistoets blijft beschikbaar zolang de pagina open is. De app neemt voltooide onderdelen uit versie 4 over en laat de vorige toetsscore apart zien. De nieuwe toets moet opnieuw worden gemaakt.

De situaties en het pompschema zijn fictief. Deze training geeft geen bevoegdheid of werkvrijgave. Laat vóór gebruik op een locatie de inhoud toetsen aan de actuele procedures, risico’s en bevoegdheden. Bronnen en begrippen staan in de app onder `#sources`.

## Publiceren op Netlify

De hele statische website staat in `dist/`. De app vereist geen installatie, backend, omgevingsvariabelen of build. Voor behoud van het bestaande adres gebruik je het [bestaande Netlify-project](https://app.netlify.com/projects/lototo-industrie-website).

| Instelling | Waarde |
| --- | --- |
| GitHub | [JosvR/LOTOTO](https://github.com/JosvR/LOTOTO) |
| Production branch | `main` |
| Base directory | repository-root |
| Package directory | leeg |
| Build command | leeg |
| Publish directory | `dist` |

`netlify.toml` bevat de publicatiemap en de HTTP-headers. Controleer voor automatische publicatie de repositorykoppeling onder **Project configuration → Build & deploy → Continuous deployment**. Voor handmatige publicatie kun je bij **Deploys** de map met `index.html` uploaden. De navigatie gebruikt URL-fragmenten en alle bestanden staan lokaal in de publicatiemap.

## Onderhoud

- Lokaal bekijken kan met `python3 -m http.server 3000 --directory dist`. Open daarna `http://localhost:3000`.
- Het versienummer komt uit `application-version` in `dist/index.html`. De weergave rechtsboven wordt hieruit opgebouwd.
- Bewerk de vragen in `dist/content.js`. De app wisselt de antwoordposities en bewaart de index van het oorspronkelijke antwoord. Houd bij wijzigingen rekening met eerder opgeslagen antwoorden.
- Draai `node --test tests/questions.test.mjs` met Node.js 20 of hoger. De tests controleren onder andere op dubbele vragen, antwoordlengtes, aantallen en geldige verwijzingen. Beoordeel daarnaast de inhoud en de zichtbare lengte in de browser.

## Beeld en lettertype

Het [logo](https://www.deltalinqstraining.nl/templates/standaard/images/logo.png) en de blauw- en oranjetinten komen van Deltalinqs Training & Services. De procesillustratie is een schematische tekening voor de training. De bestaande AI-illustratie op de startpagina bevat een veiligheidstag met fictieve gegevens. DM Sans wordt lokaal geladen onder de SIL Open Font License in `dist/assets/DM-Sans-LICENSE.txt`.
