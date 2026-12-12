/* GingR-Produktseite: /gingr/ und /en/gingr/ (11.12.2026). Auf der Wechsel-Seite (/gingr/umzug/,
   /en/gingr/switch/) läuft davon nur die Leiste und das Erscheinen der drei Schritte.

   Färbt die Muskelfigur der App so, wie die App es tut, spielt damit eine Beispielwoche ab und lässt die
   App-Bilder in den Telefonen einmal laufen.

   - Die Farbe eines Muskels ist heatColor() aus GymApp src/components/charts/heat-scale.ts:
     Ruhe #33302A (colors.border), voll #F0942E (colors.primary), dazwischen in OKLab gemischt, mit
     12 % als erster sichtbarer Stufe. Eine Form, die für mehrere Muskeln steht (der Deltamuskel),
     nimmt den stärksten davon (muscle-heatmap.tsx, regionIntensity).
   - Ein Satz zählt für den Hauptmuskel 1 und für jeden mithelfenden 0,5 (muscle-weights.ts).
   - Die Woche ist an ihrem Endstand gemessen, von Anfang an (week-body.tsx).

   Ohne JavaScript und bei „Bewegung reduzieren“ steht der Endstand fest im HTML. Die Texte je
   Sprache stehen im Element #gingr-text der Seite. */
(function () {
  'use strict';

  var RUHE = '#33302A';
  var AKZENT = '#F0942E';
  var MIN_TINT = 0.12;

  /* ------------------------------------------------------------ Farbe */
  function hex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function zuLinear(c) { return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  function vonLinear(c) { return c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055; }
  function oklab(rgb) {
    var r = zuLinear(rgb[0] / 255), g = zuLinear(rgb[1] / 255), b = zuLinear(rgb[2] / 255);
    var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    var m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    var s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [
      0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
    ];
  }
  function kanal(c) { var v = Math.max(0, Math.min(255, Math.round(255 * vonLinear(Math.max(0, Math.min(1, c)))))); return (v < 16 ? '0' : '') + v.toString(16); }
  function vonOklab(L, A, B) {
    var l = Math.pow(L + 0.3963377774 * A + 0.2158037573 * B, 3);
    var m = Math.pow(L - 0.1055613458 * A - 0.0638541728 * B, 3);
    var s = Math.pow(L - 0.0894841775 * A - 1.291485548 * B, 3);
    return '#' + kanal(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s) +
      kanal(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s) +
      kanal(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s);
  }
  var LAB_RUHE = oklab(hex(RUHE)), LAB_AKZENT = oklab(hex(AKZENT));
  function farbe(wert) {
    if (!(wert > 0)) return RUHE;
    if (wert >= 1) return AKZENT;
    var k = MIN_TINT + (1 - MIN_TINT) * wert;
    return vonOklab(
      LAB_RUHE[0] + (LAB_AKZENT[0] - LAB_RUHE[0]) * k,
      LAB_RUHE[1] + (LAB_AKZENT[1] - LAB_RUHE[1]) * k,
      LAB_RUHE[2] + (LAB_AKZENT[2] - LAB_RUHE[2]) * k);
  }

  /* ------------------------------------------------------------ Figur */
  // Die Formen der Figur in der Reihenfolge von body-paths.ts, je mit ihren Muskeln.
  var FORMEN = [
    [['chest'], ['obliques'], ['abs'], ['biceps'], ['triceps'], ['upper_back_traps'], ['front_delts', 'side_delts'], ['adductors'], ['quads'], [], ['calves'], ['forearms']],
    [['upper_back_traps'], ['rear_delts', 'side_delts'], ['lats'], ['triceps'], ['lower_back'], ['forearms'], ['glutes'], ['adductors'], ['hamstrings'], ['calves']]
  ];

  function malen(figuren, werte) {
    var svgs = figuren.querySelectorAll('svg');
    for (var seite = 0; seite < 2; seite++) {
      var formen = FORMEN[seite];
      for (var i = 0; i < formen.length; i++) {
        var hoechst = 0;
        for (var j = 0; j < formen[i].length; j++) hoechst = Math.max(hoechst, werte[formen[i][j]] || 0);
        svgs[seite].style.setProperty('--r' + i, farbe(hoechst));
      }
    }
  }

  /* ------------------------------------------------------------ Woche */
  // Haupt- und Hilfsmuskeln aus dem Katalog der App (src/db/seed/exercises).
  var UEBUNG = {
    'bench-press': [['chest'], ['front_delts', 'triceps']],
    'incline-dumbbell-press': [['chest'], ['front_delts', 'triceps']],
    'dumbbell-shoulder-press': [['front_delts'], ['side_delts', 'triceps']],
    'lateral-raise': [['side_delts'], []],
    'triceps-pushdown': [['triceps'], []],
    'pull-up': [['lats'], ['biceps', 'upper_back_traps', 'forearms']],
    'barbell-row': [['lats', 'upper_back_traps'], ['biceps', 'rear_delts', 'lower_back']],
    'lat-pulldown': [['lats'], ['biceps', 'upper_back_traps']],
    'dumbbell-curl': [['biceps'], ['forearms']],
    'dumbbell-bench-press': [['chest'], ['front_delts', 'triceps']],
    'seated-cable-row': [['lats', 'upper_back_traps'], ['biceps', 'rear_delts']],
    'overhead-press': [['front_delts'], ['side_delts', 'triceps', 'abs']],
    'plank': [['abs'], ['obliques', 'lower_back']]
  };
  // Je Training: Übung und Zahl der Sätze.
  var TRAININGS = {
    druecken: [['bench-press', 4], ['incline-dumbbell-press', 3], ['dumbbell-shoulder-press', 3], ['lateral-raise', 3], ['triceps-pushdown', 3]],
    ziehen: [['pull-up', 4], ['barbell-row', 4], ['lat-pulldown', 3], ['dumbbell-curl', 3]],
    oberkoerper: [['dumbbell-bench-press', 3], ['seated-cable-row', 3], ['overhead-press', 3], ['plank', 3]]
  };

  // Sätze je Muskel, jedes Training mit seinem Anteil (0 bis 1, für das Abspielen).
  function last(anteile) {
    var saetze = {};
    // Nur die Trainings selbst: GSAP legt an ein Objekt, das es bewegt, ein eigenes Feld _gsap.
    Object.keys(TRAININGS).forEach(function (name) {
      var anteil = anteile[name] || 0;
      if (!anteil) return;
      TRAININGS[name].forEach(function (zeile) {
        var u = UEBUNG[zeile[0]], n = zeile[1] * anteil;
        u[0].forEach(function (m) { saetze[m] = (saetze[m] || 0) + n; });
        u[1].forEach(function (m) { saetze[m] = (saetze[m] || 0) + n * 0.5; });
      });
    });
    return saetze;
  }
  function geteilt(saetze, durch) {
    var werte = {};
    Object.keys(saetze).forEach(function (m) { werte[m] = saetze[m] / durch; });
    return werte;
  }
  function hoechstes(objekt) {
    var h = 0;
    Object.keys(objekt).forEach(function (k) { h = Math.max(h, objekt[k]); });
    return h || 1;
  }

  /* ------------------------------------------------------------ Start */
  var text = {};
  try { text = JSON.parse(document.getElementById('gingr-text').textContent); } catch (e) { /* bleibt leer */ }
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wurzel = document.documentElement;
  // .bewegt setzt der Kopf der Seite (keine reduzierte Bewegung, Fenster hoch genug); hier kommt GSAP dazu.
  var bewegt = !!(window.gsap && window.ScrollTrigger) && !still && wurzel.classList.contains('bewegt');

  // Die Woche.
  var DIESE = ['druecken', 'ziehen', 'oberkoerper'];
  var endeHoechst = hoechstes(last({ druecken: 1, ziehen: 1, oberkoerper: 1 }));
  var wocheFigur = document.querySelector('[data-figur="woche"]');
  var tage = { druecken: document.querySelector('[data-tag="mo"]'), ziehen: document.querySelector('[data-tag="mi"]'), oberkoerper: document.querySelector('[data-tag="fr"]') };
  var stand = { druecken: 1, ziehen: 1, oberkoerper: 1 };

  function woche() {
    malen(wocheFigur, geteilt(last(stand), endeHoechst));
    DIESE.forEach(function (n) { tage[n].style.setProperty('--da', stand[n].toFixed(3)); });
  }

  // Die Leiste nimmt die Farbe des Feldes, über dem sie liegt. Ohne GSAP, damit das auch ohne Bewegung gilt.
  var felder = Array.prototype.slice.call(document.querySelectorAll('.feld')), leisteWartet = false;
  function leiste() {
    leisteWartet = false;
    var nacht = false, schluss = false;
    for (var i = 0; i < felder.length; i++) {
      var kasten = felder[i].getBoundingClientRect();
      if (kasten.top <= 34 && kasten.bottom > 34) {
        nacht = felder[i].classList.contains('nacht');
        schluss = felder[i].classList.contains('schluss');
        break;
      }
    }
    document.body.classList.toggle('auf-nacht', nacht);
    document.body.classList.toggle('am-schluss', schluss);
  }
  function leisteBald() { if (!leisteWartet) { leisteWartet = true; requestAnimationFrame(leiste); } }
  window.addEventListener('scroll', leisteBald, { passive: true });
  window.addEventListener('resize', leisteBald);
  leiste();

  // Die Wechsel-Seite (/gingr/umzug/, /en/gingr/switch/) hat keine Bühne: dort gilt nur die Leiste, und jeder der
  // drei Schritte kommt, sobald er im Bild ist. Ohne das hier stehen sie von Anfang an da.
  if (!document.querySelector('.start')) {
    var wege = document.querySelectorAll('.wege > li');
    if (wege.length && !still && wurzel.classList.contains('bewegt') && 'IntersectionObserver' in window) {
      wege[0].parentNode.classList.add('bereit');
      var seher = new IntersectionObserver(function (treffer) {
        treffer.forEach(function (t) { if (t.isIntersecting) { t.target.classList.add('da'); seher.unobserve(t.target); } });
      }, { rootMargin: '0px 0px -10% 0px' });
      Array.prototype.forEach.call(wege, function (zeile) { seher.observe(zeile); });
    }
    return;
  }

  // Am Handy ist die Reihe der Freunde zum Wischen; dann ist sie auch mit der Tastatur zu erreichen.
  var reihe = document.querySelector('.handys');
  function reihePruefen() {
    if (reihe.scrollWidth > reihe.clientWidth + 1) { reihe.tabIndex = 0; reihe.setAttribute('role', 'group'); reihe.setAttribute('aria-label', text.reihe || 'Freunde, Tauziehen, Gruppe'); }
    else { reihe.removeAttribute('tabindex'); reihe.removeAttribute('role'); reihe.removeAttribute('aria-label'); }
  }
  reihePruefen();
  window.addEventListener('resize', reihePruefen);

  if (!bewegt) { wurzel.classList.remove('bewegt'); woche(); return; }

  /* ------------------------------------------------------------ Bewegung */
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  var mm = gsap.matchMedia();

  // Die Woche: Montag färbt sich, sobald die Bühne ins Bild kommt, Mittwoch und Freitag mit dem Scrollen.
  stand = { druecken: 0, ziehen: 0, oberkoerper: 0 };
  woche();
  document.querySelector('.woche').classList.add('bereit');
  ScrollTrigger.create({
    trigger: '.woche', start: 'top 55%', once: true,
    onEnter: function () { gsap.to(stand, { druecken: 1, duration: 1.4, ease: 'power2.inOut', onUpdate: woche }); }
  });

  var schritte = gsap.utils.toArray('.schritt');
  gsap.set(schritte.slice(1), { autoAlpha: 0, y: 24 });

  // Am Computer rastet die Woche auf Montag, Mittwoch, Freitag und „Beine fehlen noch“ ein, immer nur einen Schritt
  // in die Richtung, in die gescrollt wird. Am Handy läuft sie ohne Einrasten am Daumen mit und ist kürzer.
  mm.add({ breit: '(min-width: 900px)', schmal: '(max-width: 899px)' }, function (ctx) {
    var breit = ctx.conditions.breit;
    var buehne = { trigger: '.woche', start: 'top top', end: breit ? '+=240%' : '+=170%', pin: true, scrub: breit ? 0.6 : 0.35, anticipatePin: 1 };
    if (breit) buehne.snap = { snapTo: 'labelsDirectional', inertia: false, duration: { min: 0.25, max: 0.6 }, delay: 0.1, ease: 'power2.inOut' };
    var ablauf = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: buehne });
    function wechsel(von, nach, bei) {
      ablauf.to(schritte[von], { autoAlpha: 0, y: -24, duration: 0.25 }, bei)
        .to(schritte[nach], { autoAlpha: 1, y: 0, duration: 0.3 }, bei + 0.2);
    }
    ablauf.addLabel('montag', 0)
      .to(stand, { ziehen: 1, duration: 0.7, onUpdate: woche }, 0.1);
    wechsel(0, 1, 0.1);
    ablauf.addLabel('mittwoch', 1)
      .to(stand, { oberkoerper: 1, duration: 0.7, onUpdate: woche }, 1.1);
    wechsel(1, 2, 1.1);
    ablauf.addLabel('freitag', 2);
    wechsel(2, 3, 2.1);
    ablauf.to({}, { duration: 0.01 }, 2.99)
      .addLabel('beine', 3);
  });

  /* ------------------------------------------------------------ Lebendige Handy-Bilder */
  // Über jedem App-Bild liegt eine Ebene (.ebene) mit Stücken desselben Bildes. Erst diese Klasse blendet sie ein;
  // ohne sie steht das unveränderte Bild da. Jeder Ablauf endet genau im Bild, nur die Pausen-Uhr läuft weiter.
  document.documentElement.classList.add('lebt');
  var ganze = new Intl.NumberFormat(text.zahlen || 'de-DE', { maximumFractionDigits: 0 });
  var KG = ' kg'; // schmales Leerzeichen, wie die App es setzt
  function uhrzeit(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  function ebene(name) { var e = document.querySelector('[data-ebene="' + name + '"]'); return e ? gsap.utils.selector(e) : null; }

  // Training: Satz 3 ist getippt und noch offen, die alte Pause läuft aus. Ein Tipp hakt ihn ab: Rekord mit
  // Medaille, der Punkt der Übung wird gold, Volumen und Sätze zählen weiter, die Pause beginnt bei 3:00.
  var training = (function () {
    var q = ebene('training');
    if (!q) return null;
    var PAUSE = 180;
    var uhr = q('.uhr')[0], linie = q('.linie i')[0], volumen = q('.volumen')[0], saetze = q('.saetze')[0], satznr = q('.satznr')[0];
    var rest = { s: 3 }, vol = { kg: 1700 }, pause = null;
    var steht = '';
    function zeigen() {
      var t = uhrzeit(rest.s);
      if (t !== steht) { steht = t; uhr.textContent = t; }
      gsap.set(linie, { scaleX: Math.max(0.012, rest.s / PAUSE) });
    }
    function vorher() {
      if (pause) pause.kill();
      rest.s = 3; vol.kg = 1700; zeigen();
      volumen.textContent = ganze.format(1700) + KG; saetze.textContent = '2'; satznr.textContent = '3';
      gsap.set(q('.medaille, .voll3'), { scale: 0 });
      gsap.set(q('.nr3, .leer3, .plus3, .punkt4, .volumen, .saetze, .satznr'), { opacity: 1 });
      gsap.set(q('.ring3, .finger'), { opacity: 0, scale: 1 });
      gsap.set(q('.gewicht3'), { filter: 'grayscale(1) brightness(1.17)' });
    }
    vorher();
    var tl = gsap.timeline({ paused: true })
      .to(rest, { s: 1.55, duration: 1.45, ease: 'none', onUpdate: zeigen }, 0)
      .fromTo(q('.finger'), { opacity: 0, scale: 1.7 }, { opacity: 1, scale: 1, duration: 0.2, ease: 'power2.out' }, 1.22)
      .addLabel('tipp', 1.45)
      .to(q('.finger'), { opacity: 0, scale: 0.8, duration: 0.25 }, 'tipp')
      .to(q('.leer3'), { opacity: 0, duration: 0.12 }, 'tipp')
      .to(q('.voll3'), { scale: 1, duration: 0.5, ease: 'back.out(2.6)' }, 'tipp')
      .fromTo(q('.ring3'), { opacity: 0.9, scale: 1 }, { opacity: 0, scale: 1.9, duration: 0.7, ease: 'expo.out' }, 'tipp')
      .to(q('.nr3'), { opacity: 0, duration: 0.15 }, 'tipp+=0.05')
      .to(q('.medaille'), { scale: 1, duration: 0.55, ease: 'back.out(3)' }, 'tipp+=0.1')
      .to(q('.gewicht3'), { filter: 'grayscale(0) brightness(1)', duration: 0.45, ease: 'power1.out' }, 'tipp+=0.05')
      .to(q('.plus3'), { opacity: 0, duration: 0.35 }, 'tipp+=0.25')
      .to(q('.punkt4'), { opacity: 0, duration: 0.3 }, 'tipp+=0.1')
      .to(vol, { kg: 2370, duration: 0.8, ease: 'power2.out', onUpdate: function () { volumen.textContent = ganze.format(vol.kg) + KG; } }, 'tipp+=0.1')
      .call(function () { saetze.textContent = '3'; satznr.textContent = '4'; }, null, 'tipp+=0.12')
      .call(function () {
        // Die neue Pause: die Linie füllt sich, dann läuft die Uhr in echter Zeit weiter, solange das Telefon zu sehen ist.
        if (pause) pause.kill();
        rest.s = PAUSE; steht = uhrzeit(PAUSE); uhr.textContent = steht;
        gsap.to(linie, { scaleX: 1, duration: 0.45, ease: 'power2.out', overwrite: true });
        pause = gsap.to(rest, { s: 0, duration: PAUSE, ease: 'none', delay: 0.45, onUpdate: zeigen });
      }, null, 'tipp+=0.08')
      // Volumen, Sätze und „Satz 4“ stehen jetzt wie im Bild: die Zahlen geben den Blick darauf frei.
      .to(q('.volumen, .saetze, .satznr'), { opacity: 0, duration: 0.3 }, 'tipp+=1.5');
    return {
      spielen: function () { vorher(); tl.play(0); },
      zurueck: function () { tl.pause(0); vorher(); },
      halten: function (an) { if (pause) pause.paused(!an); }
    };
  })();

  // Training fertig: die Medaille springt auf, die drei Säulen des Podests steigen, dein Volumen zählt hoch.
  var fertig = (function () {
    var q = ebene('ende');
    if (!q) return null;
    var saeulen = q('.saeule > .stueck'), du = q('.dukg')[0], kg = { n: 0 };
    function vorher() {
      saeulen.forEach(function (el) { gsap.set(el, { yPercent: +el.parentNode.getAttribute('data-hub') }); });
      gsap.set(q('.orden'), { opacity: 0, scale: 0.3, rotation: -28 });
      gsap.set(q('.ordentext'), { opacity: 0, xPercent: -4 });
      gsap.set(q('.reihe > .stueck'), { opacity: 0, yPercent: 14 });
      gsap.set(du, { opacity: 1 }); kg.n = 0; du.textContent = '0' + KG;
    }
    vorher();
    var tl = gsap.timeline({ paused: true })
      .to(q('.orden'), { opacity: 1, scale: 1, rotation: 0, duration: 0.7, ease: 'back.out(2.2)' }, 0)
      .to(q('.ordentext'), { opacity: 1, xPercent: 0, duration: 0.5, ease: 'power2.out' }, 0.12)
      .to(saeulen[0], { yPercent: 0, duration: 0.8, ease: 'power3.out' }, 0.3)
      .to(saeulen[1], { yPercent: 0, duration: 0.8, ease: 'power3.out' }, 0.42)
      .to(saeulen[2], { yPercent: 0, duration: 0.95, ease: 'back.out(1.25)' }, 0.6)
      .to(kg, { n: 5743, duration: 1.0, ease: 'power2.out', onUpdate: function () { du.textContent = ganze.format(kg.n) + KG; } }, 0.6)
      .to(du, { opacity: 0, duration: 0.25 }, 1.75)
      .to(q('.reihe > .stueck'), { opacity: 1, yPercent: 0, duration: 0.5, stagger: 0.09, ease: 'power2.out' }, 0.75);
    return { spielen: function () { tl.play(0); }, zurueck: function () { tl.pause(0); vorher(); } };
  })();

  // Jeder Ablauf spielt einmal, wenn genug von seinem Telefon im Bild ist, und beginnt erst wieder von vorn,
  // wenn es ganz draußen war. Nichts läuft endlos, bis auf die Pausen-Uhr im Workout.
  function imBild(el, ablauf, schwelle) {
    var lief = false;
    schwelle = schwelle || 0.55;
    var io = new IntersectionObserver(function (e) {
      var teil = e[e.length - 1].intersectionRatio;
      if (teil >= schwelle && !lief) { lief = true; ablauf.spielen(); }
      if (teil === 0 && lief) { lief = false; ablauf.zurueck(); }
      if (ablauf.halten) ablauf.halten(teil > 0);
    }, { threshold: [0, schwelle] });
    io.observe(el);
    return io;
  }
  function podest(q, tl, bei) {
    var saeulen = q('.saeule > .stueck');
    saeulen.forEach(function (el, i) {
      tl.fromTo(el, { yPercent: +el.parentNode.getAttribute('data-hub') }, { yPercent: 0, duration: i === saeulen.length - 1 ? 0.95 : 0.8, ease: i === saeulen.length - 1 ? 'back.out(1.25)' : 'power3.out', immediateRender: true }, bei + i * 0.14);
    });
  }
  // Die Telefone der Freunde sind vom Feldrand angeschnitten, von ihnen ist nie mehr als gut die Hälfte zu sehen.
  function auftritt(name, bauen, schwelle) {
    var q = ebene(name);
    if (!q) return;
    var tl = gsap.timeline({ paused: true });
    bauen(q, tl);
    imBild(q('.lage')[0].parentNode.parentNode, { spielen: function () { tl.play(0); }, zurueck: function () { tl.pause(0); } }, schwelle);
  }
  auftritt('freunde', function (q, tl) {
    tl.fromTo(q('.daumen'), { scale: 1 }, { keyframes: [{ scale: 1.45, duration: 0.18, ease: 'power2.out' }, { scale: 1, duration: 0.45, ease: 'back.out(3)' }], stagger: 0.16 }, 0.25);
    podest(q, tl, 0.35);
    // Zwei ruhige Ringe um die, die gerade trainieren: das liest sich als „jetzt“, danach ist Ruhe.
    tl.fromTo(q('.puls'), { scale: 1, opacity: 0.7 }, { scale: 1.4, opacity: 0, duration: 1, ease: 'power1.out', stagger: 0.1, repeat: 1, repeatDelay: 0.15, immediateRender: false }, 0.75);
  }, 0.35);
  auftritt('tauziehen', function (q, tl) {
    var seile = q('.seil'), gross = seile[0];
    gsap.set(seile, { '--p': 0.5 });
    // Erst ziehst du, dann zieht Lara das Seil auf ihre Seite: der Knopf landet dort, wo er im Bild steht.
    tl.to(gross, { '--p': 0.57, duration: 0.5, ease: 'power2.out' }, 0.3)
      .to(gross, { '--p': +gross.getAttribute('data-p'), duration: 1.5, ease: 'elastic.out(1, 0.55)' }, 0.85);
    seile.slice(1).forEach(function (seil, i) {
      tl.to(seil, { '--p': +seil.getAttribute('data-p'), duration: 0.9, ease: 'back.out(1.6)' }, 1.0 + i * 0.09);
    });
  }, 0.35);
  auftritt('gruppe', function (q, tl) {
    // Die Abzeichen der erreichten Stufen kommen nacheinander, dann füllt sich der Balken zur nächsten.
    tl.fromTo(q('.abz > .stueck'), { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.9)', stagger: 0.11, immediateRender: true }, 0.2)
      .fromTo(q('.fuell i'), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: 'power2.out', immediateRender: true }, 0.75)
      .fromTo(q('.fuell'), { opacity: 1 }, { opacity: 0, duration: 0.25, immediateRender: true }, 2.1);
  }, 0.35);
  auftritt('home', function (q, tl) {
    tl.fromTo(q('.haken'), { scale: 1 }, { keyframes: [{ scale: 1.4, duration: 0.18, ease: 'power2.out' }, { scale: 1, duration: 0.5, ease: 'back.out(3)' }] }, 0.2)
      .fromTo(q('.balken i'), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power3.out', stagger: 0.1, immediateRender: true }, 0.35);
  });
  gsap.utils.toArray('.balken').forEach(function (el) { el.style.setProperty('--f', el.getAttribute('data-f')); });

  /* ------------------------------------------------------------ Das erste Telefon */
  // Wie auf dem Plakat ist das Bild im Telefon am Anfang angehoben: die Karte der Übung beginnt gleich unter der
  // Insel, und der Fensterrand schneidet das Telefon an. Beim Scrollen steigt das Telefon ins Bild und das Bild
  // senkt sich an seinen Platz. Fertig ist es, kurz bevor das Telefon ganz zu sehen ist: so kommt der leere
  // Streifen, der unter dem angehobenen Bild liegt, nie ins Fenster.
  var takte = gsap.utils.toArray('.takt'), telefone = gsap.utils.toArray('.start .tel');
  var tel1 = telefone[0], raster = document.querySelector('.start-raster');
  function senkenEnde() {
    var oben, stil = window.getComputedStyle(tel1);
    if (stil.position === 'sticky') oben = raster.getBoundingClientRect().top + window.pageYOffset + parseFloat(stil.marginTop);
    else oben = tel1.getBoundingClientRect().top + window.pageYOffset;
    return Math.max(80, 0.9 * (oben + tel1.offsetHeight - window.innerHeight));
  }
  gsap.timeline({ scrollTrigger: { start: 0, end: senkenEnde, scrub: 0.4, invalidateOnRefresh: true } })
    // y: 0 gehört dazu: sonst liest GSAP die Anhebung aus dem CSS als Pixel und legt die Prozente obendrauf.
    .fromTo(tel1.querySelector('.hub'), { y: 0, yPercent: -21.3 }, { y: 0, yPercent: 0, duration: 1, ease: 'none' }, 0)
    .fromTo(tel1.querySelector('.maske'), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: 'none' }, 0.75);

  // Das Workout spielt, sobald genug vom Telefon zu sehen ist: am Computer gleich beim Laden.
  if (training) imBild(tel1, training, window.innerWidth >= 900 ? 0.3 : 0.5);

  // Am Computer bleibt das Telefon stehen und dreht sich mit dem Scrollen ein wenig. Beim zweiten Absatz schiebt
  // sich „Training fertig“ wie in der App von unten über das Workout: als eigene Bewegung, die immer zu Ende
  // läuft, damit nie zwei halbe Bildschirme ineinander stehen.
  mm.add('(min-width: 900px)', function () {
    var blatt = '.ende-tel .blatt';
    gsap.set(blatt, { y: 0, yPercent: 101 });
    var wechsel = gsap.timeline({ paused: true, onReverseComplete: function () { if (fertig) fertig.zurueck(); } })
      .to(blatt, { yPercent: 0, duration: 0.55, ease: 'power3.inOut' }, 0)
      .call(function () { if (fertig && !wechsel.reversed()) fertig.spielen(); }, null, 0.3);
    gsap.set(telefone, { transformPerspective: 1600 });
    var dreh = gsap.timeline({ scrollTrigger: { trigger: '.start', start: 'top top', end: 'bottom bottom', scrub: 0.6 } })
      .to(telefone, { rotateY: -10, rotateX: 2.5, duration: 0.24, ease: 'power1.out' }, 0)
      .to(telefone, { rotateY: 8, rotateX: 1, duration: 0.76, ease: 'none' }, 0.24);
    var platz = ScrollTrigger.create({
      trigger: takte[1], start: 'top 58%',
      onEnter: function () { wechsel.play(); },
      onLeaveBack: function () { wechsel.reverse(); }
    });
    return function () { wechsel.kill(); dreh.kill(); platz.kill(); gsap.set(telefone, { clearProps: 'transform' }); gsap.set(blatt, { clearProps: 'transform' }); if (fertig) fertig.zurueck(); };
  });
  // Am Handy stehen die zwei Telefone untereinander, jedes spielt, wenn es im Bild ist.
  mm.add('(max-width: 899px)', function () {
    var b = fertig && imBild(telefone[1], fertig, 0.35);
    return function () { if (b) b.disconnect(); if (fertig) fertig.zurueck(); };
  });

  /* ------------------------------------------------------------ Der Rest der Seite */
  // Die Telefone der Freunde steigen am Computer hinter dem Feldrand ein Stück hoch.
  mm.add('(min-width: 900px)', function () {
    gsap.utils.toArray('.handys .tel').forEach(function (tel, i) {
      gsap.fromTo(tel, { y: 70 + i * 45 }, { y: 0, ease: 'none', scrollTrigger: { trigger: '.handys', start: 'top bottom', end: 'top 30%', scrub: true } });
    });
  });

  // Kostenlos: die drei Zahlen kommen nacheinander, GingR zuletzt.
  var zahlen = gsap.utils.toArray('.zahlen > div');
  gsap.set(zahlen, { autoAlpha: 0, y: 24 });
  ScrollTrigger.create({
    trigger: '.zahlen', start: 'top 78%', once: true,
    onEnter: function () { gsap.to(zahlen, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power2.out', stagger: 0.3 }); }
  });
  gsap.from('.dabei-liste li', { autoAlpha: 0, duration: 0.45, stagger: 0.05, ease: 'power1.out', scrollTrigger: { trigger: '.dabei-satz', start: 'top 80%', once: true } });
  gsap.from('.schluss-bild .tel', { yPercent: 18, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.schluss', start: 'top 65%', once: true } });

  function neuMessen() { ScrollTrigger.refresh(); leiste(); }
  window.addEventListener('load', neuMessen);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(neuMessen);
})();
