"use strict";
function welcomeView() {
  const started =
    courseUnits() > 0 || Object.keys(saved.reading || {}).length > 0;
  const draft = caseOrder().find((i) => saved.drafts[i]);
  return `<div class="landing"><header class="mast wrap">
 <a href="#welcome" data-go="welcome">${logo}</a>
 <nav><button data-go="home">Mijn leerroute</button><button data-go="sources">Begrippen</button>${badge}</nav></header>
 <main id="main">
 <section class="hero"><div class="hero-photo"><img fetchpriority="high" src="assets/lototo-installatie-tag-v4.webp" alt="Illustratie van een rood veiligheidsslot en een persoonlijk label aan een installatie"></div>
 <div class="wrap"><div class="hero-text">
 <div class="kicker">Praktijktraining &nbsp; / &nbsp; Procesindustrie</div>
 <h1 tabindex="-1">Veilig werken<br>met <span>LOTOTO</span></h1>
 <p>Een pomp staat stil. Kan de leiding al open? Leer gevaarlijke energie herkennen en beslis samen wanneer het werk veilig kan beginnen.</p>
 <div class="hero-actions"><button class="btn" data-action="continue-course">${started ? (nextStage() < 0 ? "Open werkplekkaart" : "Verder met de leerroute") : "Start bij de basis"} ${icon("arrow")}</button>
 <button class="btn" data-level="advanced">Direct naar dilemma’s ${icon("arrow")}</button></div>
 </div></div></section>
 <div class="wrap">
 ${draft !== undefined ? `<button class="resume" data-case="${draft}">${icon("play")} Hervat scenario · ${cases[draft].title} ${icon("arrow")}</button>` : ""}
 <section class="jump"><div class="row"><h2>Zelf een onderdeel kiezen</h2><button data-go="home">Hele leerroute ${icon("arrow")}</button></div>
 <div class="paths">${[
   [
     "gauge",
     'data-go="lab"',
     "Onderzoek de pomp",
     "Wijs in het schema van P-204 aan waar nog energie kan zitten.",
   ],
   [
     "users",
     'data-level="all"',
     "Oefen in de praktijk",
     "Kies uit acht scenario’s over onderhoud, overdracht en tijdsdruk.",
   ],
   [
     "clipboard",
     'data-go="exam"',
     "Toets je kennis",
     "Maak 16 vragen en bekijk welke onderwerpen je nog kunt oefenen.",
   ],
 ]
   .map(
     ([ico, link, title, copy]) =>
       `<button ${link}><span class="pathicon">${icon(ico)}</span><strong>${title}</strong><span>${copy}</span>${icon("arrow")}</button>`,
   )
   .join("")}</div></section>
 <section class="key"><div><div class="kicker">Lock Out</div>Scheid en vergrendel de energiebronnen.</div><div><div class="kicker">Tag Out</div>Markeer wie de beveiliging heeft aangebracht en waarom.</div><div><div class="kicker">Try Out</div>Controleer per bron of de beveiliging werkt.</div></section>
 </div></main>
 <footer class="wrap"><span>Oefenomgeving · Volg op het werk altijd de lokale procedure en bevoegdheden.</span><button data-go="field">Werkplekkaart</button><button data-go="sources">Begrippen & bronnen</button></footer></div>`;
}
