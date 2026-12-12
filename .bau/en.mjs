// Die englische Seite /en/gingr/ entsteht aus derselben seite.html wie die deutsche: bauen.mjs ersetzt jedes
// Paar hier (deutsch → englisch) und bricht ab, wenn ein deutscher Text nicht mehr in der Vorlage steht.
// Wer in seite.html einen Satz ändert, ändert ihn auch hier.
//
// Englisch wie in der App (src/i18n/locales/en): „workout“, „sets“, „rest timer“, „trophies“, britisch
// geschrieben („colour“, „grey“), aber „programs“. Kein Preis für Hevy Pro: 3,49 € ist der Preis im deutschen
// App Store, für andere Länder ist er nicht geprüft.
//
// Die Bilder sind assets/store/screenshots-en-2026-12-07 der App. Dort sitzt fast alles am selben Platz wie im
// Deutschen (gemessen am 11.12.2026). Ausnahmen, unten als LAGEN: „Workout done“ (Medaille 4,1 höher, Podest
// 8,2 höher, Übungen 24,5 tiefer, weil zwei Zeilen anders umbrechen), das Podest der Freunde (2,7 tiefer) und
// die Satznummer in der Pausenleiste („Set 4“ ist kürzer als „Satz 4“).

export const PAARE = [
  // Kopf der Seite
  ['<html lang="de">', '<html lang="en">'],
  ['<title>GingR: Sieh, was du trainiert hast | Kostenlose Trainings-App für iPhone und Android</title>',
    '<title>GingR: See what you trained | Free workout app for iPhone and Android</title>'],
  ['content="GingR ist die kostenlose Trainings-App fürs Gym, ohne Abo und ohne Werbung. Jeder Satz färbt deine Muskeln, jede Woche steht neben der letzten, und du siehst, wer von deinen Freunden vorn liegt. Für iPhone und Android."',
    'content="GingR is the free workout app for the gym, with no subscription and no ads. Every set colours your muscles, each week sits next to the last, and you see which of your friends is ahead. For iPhone and Android."'],
  ['<link rel="canonical" href="https://www.ly-webstudio.de/gingr/">', '<link rel="canonical" href="https://www.ly-webstudio.de/en/gingr/">'],
  ['<meta property="og:url" content="https://www.ly-webstudio.de/gingr/">', '<meta property="og:url" content="https://www.ly-webstudio.de/en/gingr/">'],
  ['content="GingR: Sieh, was du trainiert hast."', 'content="GingR: See what you trained."'],
  ['content="Kostenlose Trainings-App fürs Gym, ohne Abo und ohne Werbung. Jeder Satz färbt deine Muskeln, und du siehst, wer von deinen Freunden vorn liegt."',
    'content="Free workout app for the gym, with no subscription and no ads. Every set colours your muscles, and you see which of your friends is ahead."'],
  ['https://www.ly-webstudio.de/assets/img/gingr-teilen-figur.jpg', 'https://www.ly-webstudio.de/assets/img/gingr-en-teilen-figur.jpg'],
  ['content="Die Muskelfigur aus GingR, Oberkörper orange, Beine grau. Daneben der Satz: Sieh, was du trainiert hast."',
    'content="The muscle figure from GingR, upper body orange, legs grey. Next to it the line: See what you trained."'],
  ['<meta property="og:locale" content="de_DE">', '<meta property="og:locale" content="en_US">'],
  ['<meta property="og:locale:alternate" content="en_US">', '<meta property="og:locale:alternate" content="de_DE">'],

  // Leiste
  ['>Zum Inhalt springen</a>', '>Skip to content</a>'],
  ['<a class="marke" href="/gingr/">GingR</a>', '<a class="marke" href="/en/gingr/">GingR</a>'],
  ['aria-label="Sprache und Laden"', 'aria-label="Language and download"'],
  ['<a class="sprache" href="/en/gingr/" hreflang="en" lang="en" aria-label="English">EN</a>',
    '<a class="sprache" href="/gingr/" hreflang="de" lang="de" aria-label="Deutsch">DE</a>'],
  ['>Kostenlos laden</a>', '>Get it free</a>'],
  ['href="/gingr/app/?s=webseite"', 'href="/gingr/app/?s=website"'],

  // Start
  ['aria-label="Deine Gym App."', 'aria-label="Your Gym App."'],
  ['<span class="z1">Deine{{BANK}}</span>', '<span class="z1">Your{{BANK}}</span>'],
  ['>GRATIS<', '>FREE<'],
  ['Kostenlos, ohne Werbung, ohne Abo.<br>Für dich und deine Freunde.', 'Free, no ads, no subscription.<br>For you and your friends.'],
  ['aria-label="QR-Code: öffnet GingR im App Store oder bei Google Play"', 'aria-label="QR code: opens GingR on the App Store or on Google Play"'],
  ['aria-label="Herunterladen"', 'aria-label="Download"'],
  ['ct=webseite', 'ct=website'],
  ['utm_source%3Dwebseite', 'utm_source%3Dwebsite'],
  ['>Im App Store laden</a>', '>Download for iPhone</a>'],
  ['>Bei Google Play laden</a>', '>Download for Android</a>'],

  // Loggen
  ['<h2>Ein Tipp pro&nbsp;Satz.</h2>', '<h2>One tap per&nbsp;set.</h2>'],
  ['Grau steht da, was du letztes Mal geschafft hast. Ein Tipp hakt den Satz ab und startet die Pause. Schaffst du mehr, steht der Rekord gleich am Satz.',
    'Last time’s numbers sit there in grey. One tap ticks the set off and starts the rest timer. Beat them, and the record shows right on the set.'],
  ['alt="Laufendes Workout: Bankdrücken mit Aufwärmsatz und drei abgehakten Sätzen, Satz 3 mit 83,75 kg ist ein Rekord, unten läuft die Pause mit 2:49"',
    'alt="A workout in progress: bench press with a warm-up set and three sets ticked off, set 3 at 83.75 kg is a record, the rest timer below at 2:48"'],
  ['<h2>Am Ende siehst du deinen&nbsp;Platz.</h2>', '<h2>At the end you see your&nbsp;place.</h2>'],
  ['Neue Trophäen stehen oben. Darunter das Podest der Woche und wie viel dir bis zum Nächsten fehlt.',
    'New trophies come first. Below them is the week’s podium and how much you need to reach the next place.'],
  ['alt="Training fertig: Medaille Bank mit Körpergewicht in Gold, darunter das Podest dieser Woche mit Freunden, Platz 9, und die Übungen mit ihren besten Sätzen"',
    'alt="Workout done: the medal Bodyweight bench in Gold, below it this week’s podium with friends, place 9, and the exercises with their best sets"'],

  // Woche
  ['aria-label="Diese Woche: Training am Montag, Mittwoch und Freitag"', 'aria-label="This week: workouts on Monday, Wednesday and Friday"'],
  ['<li class="an" data-tag="mo">Mo</li><li>Di</li><li class="an" data-tag="mi">Mi</li><li>Do</li><li class="an" data-tag="fr">Fr</li><li>Sa</li><li>So</li>',
    '<li class="an" data-tag="mo">Mo</li><li>Tu</li><li class="an" data-tag="mi">We</li><li>Th</li><li class="an" data-tag="fr">Fr</li><li>Sa</li><li>Su</li>'],
  ['>Sieh, was du trainiert hast.</h2>', '>See what you trained.</h2>'],
  ['Jeder Satz färbt deine Muskeln. Montag war Drücken: Brust, Schultern und Trizeps.', 'Every set colours your muscles. Monday was push: chest, shoulders and triceps.'],
  ['<h2>Mittwoch kommt der Rücken dazu.</h2>', '<h2>Wednesday adds your back.</h2>'],
  ['Klimmzüge, Rudern, Latzug, Curls. Rücken und Bizeps werden orange.', 'Pull-ups, rows, lat pulldowns, curls. Back and biceps turn orange.'],
  ['<h2>Freitag wird das Orange kräftiger.</h2>', '<h2>Friday deepens the orange.</h2>'],
  ['Je öfter ein Muskel dran war, desto kräftiger wird seine Farbe.', 'The more often a muscle gets worked, the stronger its colour.'],
  ['<h2>Beine fehlen noch.</h2>', '<h2>Legs are still missing.</h2>'],
  ['Drei Trainings und kein einziger Satz für die Beine. Das siehst du, bevor die Woche vorbei ist.', 'Three workouts and not one set for your legs. You see that before the week is over.'],
  ['aria-label="Die Muskelfigur aus GingR, vorn und hinten: Brust, Schultern, Rücken und Arme orange, die Beine grau"',
    'aria-label="The GingR muscle figure, front and back: chest, shoulders, back and arms orange, the legs grey"'],

  // Freunde
  ['>Wer liegt diese Woche&nbsp;vorn?</h2>', '>Who’s ahead this&nbsp;week?</h2>'],
  ['Podest, Tauziehen und Gruppen. Dabei ist nur, wen du einlädst.', 'Podium, tug of war and groups. Only the people you invite are in it.'],
  ['alt="Freunde: Lara und Ben feiern dein Training von Samstag, darunter wer gerade trainiert und das Podest der letzten Woche mit Finn, Lara und Sophie"',
    'alt="Friends: Lara and Ben celebrate your workout from Saturday, below it who is training right now and last week’s podium with Finn, Lara and Sophie"'],
  ['alt="Tauziehen mit Lara: seit sieben Wochen zusammen, diese Woche 5.743 kg gegen 14.820 kg, darunter Trainings, Volumen, Sätze und die Übungen im Vergleich"',
    'alt="Tug of war with Lara: seven weeks together, this week 5,743 kg against 14,820 kg, below it workouts, volume, sets and the exercises compared"'],
  ['alt="Die Gruppe Handball Herren mit sieben Mitgliedern: ihre Figur stemmt 140 kg, 149 Trainings, nächste Stufe 200 kg in 26 Trainings"',
    'alt="The group Handball Herren with seven members: its figure lifts 140 kg, 149 workouts, next stage 200 kg in 26 more workouts"'],

  // Kein Pro
  ['>GingR hat kein&nbsp;Pro.</h2>', '>GingR has no&nbsp;Pro.</h2>'],
  ['<dt>Routinen kostenlos bei Hevy</dt>', '<dt>free routines on Hevy</dt>'],
  ['Die fünfte und dein kompletter Verlauf kosten Pro, ab 3,49&nbsp;€ im Monat.', 'The fifth one and your full history need Hevy&nbsp;Pro.'],
  ['<dt>Routinen kostenlos bei Strong</dt>', '<dt>free routines on Strong</dt>'],
  ['Mehr gibt es nur mit Strong&nbsp;PRO.', 'For more you need Strong&nbsp;PRO.'],
  ['<dt>kostenlos bei GingR</dt><dd class="gross">Alles</dd>', '<dt>free on GingR</dt><dd class="gross">All</dd>'],
  ['So viele Routinen, wie du willst. Dazu dein ganzer Verlauf, Freunde und Analyse.', 'As many routines as you want. Plus your full history, friends and analytics.'],
  ['Die App läuft auch offline. Ein Konto brauchst du erst für Freunde und für ein zweites Gerät.', 'The app works offline too. You only need an account for friends and for a second device.'],
  ['<a class="mehr" href="/gingr/umzug/">Von Hevy oder Strong? Deine Workouts kommen mit.</a>', '<a class="mehr" href="/en/gingr/switch/">Coming from Hevy or Strong? Your workouts come with you.</a>'],
  ['Hevy und Strong laut ihren Seiten im App Store und auf hevyapp.com, Stand Dezember 2026.', 'Hevy and Strong according to their App Store pages and hevyapp.com, as of December 2026.'],

  // Außerdem dabei
  ['>Außerdem&nbsp;dabei.</h2>', '>Also in the&nbsp;app.</h2>'],
  ['<li>Über 500 Übungen, fast jede mit gezeichneter Bewegung.</li>', '<li>Over 500 exercises, almost all with the movement drawn.</li>'],
  ['<li>Fertige&nbsp;Programme.</li>', '<li>Ready-made&nbsp;programs.</li>'],
  ['<li>Supersätze und Aufwärmsätze.</li>', '<li>Supersets and warm-up&nbsp;sets.</li>'],
  ['<li>Scheiben pro Seite für deine&nbsp;Stange.</li>', '<li>Plates per side for your&nbsp;bar.</li>'],
  ['<li>Links und rechts getrennt&nbsp;loggen.</li>', '<li>Left and right logged&nbsp;separately.</li>'],
  ['<li>Zu zweit ein Workout&nbsp;loggen.</li>', '<li>One workout logged by&nbsp;two.</li>'],
  ['<li>Diese Woche neben der&nbsp;letzten.</li>', '<li>This week next to the&nbsp;last.</li>'],
  ['<li>Trophäen von Bronze bis&nbsp;Platin.</li>', '<li>Trophies from Bronze to&nbsp;Platinum.</li>'],
  ['<li>Pause auf dem Sperrbildschirm.</li>', '<li>Rest timer on the lock&nbsp;screen.</li>'],
  ['<li>Streak mit Flamme im&nbsp;Widget.</li>', '<li>Streak with a flame in the&nbsp;widget.</li>'],
  ['<li>Apple Health und Health&nbsp;Connect.</li>', '<li>Apple Health and Health&nbsp;Connect.</li>'],
  ['<li>Körpergewicht, Maße und&nbsp;Fotos.</li>', '<li>Body weight, measurements and&nbsp;photos.</li>'],
  ['<li>Training als Bild&nbsp;teilen.</li>', '<li>Share a workout as a&nbsp;picture.</li>'],
  ['<li>Export als CSV und&nbsp;JSON.</li>', '<li>Export as CSV and&nbsp;JSON.</li>'],

  // Schluss
  ['>Hol dir GingR.</h2>', '>Get GingR.</h2>'],
  ['Kostenlos, ohne Werbung, ohne Abo.<br>Für iPhone und Android.', 'Free, no ads, no subscription.<br>For iPhone and Android.'],

  // Fuß: Impressum und Datenschutz der App haben einen englischen Teil (#en), AGB, Datenschutz der Webseite
  // und Widerruf gibt es nur auf Deutsch, sie behalten ihren deutschen Namen.
  ['GingR wird von der ly&#8209;webstudio UG (haftungsbeschränkt) in Berlin entwickelt und betrieben. Geschäftsführer ist Leon&nbsp;Brodersen.',
    'GingR is built and run by ly&#8209;webstudio UG (haftungsbeschränkt) in Berlin, Germany. Managing director: Leon&nbsp;Brodersen.'],
  ['<li><a href="/impressum.html">Impressum</a></li>', '<li><a href="/impressum.html#en">Legal notice</a></li>'],
  ['<li><a href="/gingr/datenschutz/">Datenschutz der App</a></li>', '<li><a href="/gingr/datenschutz/#en">App privacy policy</a></li>'],
  ['<li><a href="/agb.html">AGB</a></li>', '<li><a href="/agb.html" hreflang="de" lang="de">AGB</a></li>'],
  ['<li><a href="/datenschutz.html">Datenschutz der Webseite</a></li>', '<li><a href="/datenschutz.html" hreflang="de" lang="de">Datenschutz</a></li>'],
  ['<li><a href="/widerruf.html">Widerruf</a></li>', '<li><a href="/widerruf.html" hreflang="de" lang="de">Widerruf</a></li>'],
  ['HRB&nbsp;285808&nbsp;B. Alle Zahlen auf dieser Seite sind Beispieldaten.', 'HRB&nbsp;285808&nbsp;B. All numbers on this page are sample data.'],
  ['<a class="studio" href="/">', '<a class="studio" href="/en/">'],

  // Was gingr.js braucht, und die Angaben für Suchmaschinen
  ['"zahlen": "de-DE"', '"zahlen": "en-US",\n  "reihe": "Friends, tug of war, group"'],
  ['"url": "https://www.ly-webstudio.de/gingr/",', '"url": "https://www.ly-webstudio.de/en/gingr/",'],
  ['"description": "Kostenlose Trainings-App fürs Gym, für iPhone und Android: jeder Satz färbt die trainierten Muskeln, jede Woche steht neben der letzten, dazu Podest, Tauziehen, Gruppen und Medaillen mit Freunden. Ohne Abo, ohne Werbung."',
    '"description": "Free workout app for the gym, for iPhone and Android: every set colours the muscles you trained, each week sits next to the last, plus podium, tug of war, groups and medals with friends. No subscription, no ads."'],
  ['https://apps.apple.com/de/app/gingr-gym-workout-tracker/id6799707730', 'https://apps.apple.com/app/gingr-gym-workout-tracker/id6799707730'],
  ['"@id": "https://www.ly-webstudio.de/gingr/#seite"', '"@id": "https://www.ly-webstudio.de/en/gingr/#page"'],
  ['"name": "GingR: Sieh, was du trainiert hast"', '"name": "GingR: See what you trained"'],
  ['"inLanguage": "de"', '"inLanguage": "en"'],

  // Zahlen, die auf den Bildern mitlaufen
  ['>1.700&#8239;kg</span>', '>1,700&#8239;kg</span>'],
  ['class="zahl dukg" style="font-size:{{F:17.6}}">5.743', 'class="zahl dukg" style="font-size:{{F:17.6}}">5,743'],

  // Die englischen Bilder
  ['gingr-1207-', 'gingr-en-1207-'],
];

// Wo eine Lage im englischen Bild woanders sitzt: [deutsch, englisch], beides im 600er-Raster.
export const LAGEN = [
  // 02-finish
  ['{{L:30,228,100,320}}', '{{L:30,223.9,100,315.9}}'],
  ['{{L:112,230,500,320}}', '{{L:112,226,590,316}}'],
  ['{{L:207.5,407,392.5,711.8}}', '{{L:207.5,398.8,392.5,703.6}}'],
  ['{{L:393,437,578,711.8}}', '{{L:393,428.8,578,703.6}}'],
  ['{{L:22,430,207,711.8}}', '{{L:22,421.8,207,703.6}}'],
  ['{{L:20,798,580,915}}', '{{L:20,822.5,580,939.5}}'],
  ['{{L:20,930,580,1032}}', '{{L:20,954.5,580,1056.5}}'],
  ['{{L:20,1045,580,1148}}', '{{L:20,1069.5,580,1172.5}}'],
  // 04-friends
  ['{{L:16.5,562,205.4,850.9}}', '{{L:16.5,564.7,205.4,853.6}}'],
  ['{{L:394.6,566,583.5,850.9}}', '{{L:394.6,568.7,583.5,853.6}}'],
  ['{{L:205.5,530,394.5,850.9}}', '{{L:205.5,532.7,394.5,853.6}}'],
  // 01-workout
  ['{{L:428,1230.6,440,1254.6}}', '{{L:376.7,1230.6,388.7,1254.6}}'],
];

// Die Wechsel-Seite /en/gingr/switch/ entsteht aus umzug.html. Was Kopf, Leiste und Fuß mit der Produktseite
// gemeinsam haben, kommt aus PAARE (wie), damit ein Wort nur an einer Stelle steht. Der Weg in Schritt 3 ist der
// der App (src/i18n/locales/en/common.json: „More“, „Import & export“, „From Hevy or Strong“, „Choose CSV file“),
// und die App nennt den Schritt „Import“.
const wie = (de) => {
  const paar = PAARE.find(([d]) => d === de);
  if (!paar) throw new Error('en.mjs: PAARE hat kein Paar mehr für: ' + de.slice(0, 90));
  return paar;
};
export const PAARE_UMZUG = [
  // Kopf der Seite
  wie('<html lang="de">'),
  ['<title>Von Hevy oder Strong zu GingR | ly-webstudio</title>', '<title>From Hevy or Strong to GingR | ly-webstudio</title>'],
  ['content="So nimmst du deine Workouts aus Hevy oder Strong mit zu GingR: CSV exportieren, in GingR laden, fertig. Kostenlos, ohne Werbung, auch ohne Konto."',
    'content="Take your workouts from Hevy or Strong to GingR: export a CSV, import it into GingR, done. Free, no ads, no account needed."'],
  ['<link rel="canonical" href="https://www.ly-webstudio.de/gingr/umzug/">', '<link rel="canonical" href="https://www.ly-webstudio.de/en/gingr/switch/">'],
  ['<meta property="og:url" content="https://www.ly-webstudio.de/gingr/umzug/">', '<meta property="og:url" content="https://www.ly-webstudio.de/en/gingr/switch/">'],
  ['content="Von Hevy oder Strong zu GingR"', 'content="From Hevy or Strong to GingR"'],
  ['content="Deine Workouts kommen mit. Kostenlos, ohne Werbung, auch ohne Konto."', 'content="Your workouts come with you. Free, no ads, no account needed."'],
  wie('https://www.ly-webstudio.de/assets/img/gingr-teilen-figur.jpg'),
  wie('content="Die Muskelfigur aus GingR, Oberkörper orange, Beine grau. Daneben der Satz: Sieh, was du trainiert hast."'),
  wie('<meta property="og:locale" content="de_DE">'),
  wie('<meta property="og:locale:alternate" content="en_US">'),

  // Leiste
  wie('>Zum Inhalt springen</a>'),
  wie('<a class="marke" href="/gingr/">GingR</a>'),
  wie('aria-label="Sprache und Laden"'),
  ['<a class="sprache" href="/en/gingr/switch/" hreflang="en" lang="en" aria-label="English">EN</a>',
    '<a class="sprache" href="/gingr/umzug/" hreflang="de" lang="de" aria-label="Deutsch">DE</a>'],
  wie('>Kostenlos laden</a>'),
  ['href="/gingr/app/?s=umzug"', 'href="/gingr/app/?s=switch"'],

  // Überschrift und Telefon
  ['<span class="z1">Von Hevy oder Strong</span> <span class="z2">zu&nbsp;GingR.</span>', '<span class="z1">From Hevy or Strong</span> <span class="z2">to&nbsp;GingR.</span>'],
  ['Deine Workouts kommen mit.<br>Jeder Satz, jedes Gewicht, jeder Rekord.', 'Your workouts come with you.<br>Every set, every weight, every record.'],
  // Das Telefon ist hier unter dem Rekordsatz abgeschnitten: der Text nennt die Pause nicht, die man nicht sieht.
  ['alt="Laufendes Workout: Bankdrücken mit Aufwärmsatz und drei abgehakten Sätzen, Satz 3 mit 83,75 kg ist ein Rekord"',
    'alt="A workout in progress: bench press with a warm-up set and three sets ticked off, set 3 at 83.75 kg is a record"'],

  // Die drei Schritte
  ['aria-label="Der Umzug in drei Schritten"', 'aria-label="Switching in three steps"'],
  ['</span> Hol dir GingR.</h2>', '</span> Get GingR.</h2>'],
  ['<p class="text">Kostenlos, ohne Werbung, auch ohne Konto.</p>', '<p class="text">Free, no ads, no account needed.</p>'],
  wie('aria-label="QR-Code: öffnet GingR im App Store oder bei Google Play"'),
  wie('aria-label="Herunterladen"'),
  ['{{QR:umzug}}', '{{QR:switch}}'],
  ['ct=umzug', 'ct=switch'],
  ['utm_source%3Dumzug', 'utm_source%3Dswitch'],
  wie('>Im App Store laden</a>'),
  wie('>Bei Google Play laden</a>'),
  ['</span> Aus der alten App exportieren.</h2>', '</span> Export from your old app.</h2>'],
  ['In Hevy: <b>Profil&nbsp;› Einstellungen&nbsp;› Export&nbsp;&amp;&nbsp;Import&nbsp;Data&nbsp;› Export&nbsp;Workouts</b>.', 'In Hevy: <b>Profile&nbsp;› Settings&nbsp;› Export&nbsp;&amp;&nbsp;Import&nbsp;Data&nbsp;› Export&nbsp;Workouts</b>.'],
  ['In Strong: in den Einstellungen die Daten als <b>CSV</b> exportieren.', 'In Strong: open Settings and export your data as <b>CSV</b>.'],
  ['</span> In GingR laden.</h2>', '</span> Import&nbsp;it into&nbsp;GingR.</h2>'],
  ['<b>Mehr&nbsp;› Import&nbsp;&amp;&nbsp;Export&nbsp;› Aus&nbsp;Hevy&nbsp;oder&nbsp;Strong&nbsp;› CSV&#8209;Datei&nbsp;wählen</b>. Du siehst vorher, was ankommt. Dieselbe Datei zweimal zu laden schadet nicht.',
    '<b>More&nbsp;› Import&nbsp;&amp;&nbsp;export&nbsp;› From&nbsp;Hevy&nbsp;or&nbsp;Strong&nbsp;› Choose&nbsp;CSV&nbsp;file</b>. You’ll see a preview before anything is saved. Loading the same file twice does no harm.'],
  ['>Hakt etwas beim&nbsp;Umzug?</h2>', '>Stuck while switching?</h2>'],
  ['Schreib an <a href="mailto:support@ly-webstudio.de">support@ly-webstudio.de</a>, am besten mit der Datei.',
    'Write to <a href="mailto:support@ly-webstudio.de">support@ly-webstudio.de</a>, ideally with the file.'],
  ['<a class="mehr" href="/gingr/">Mehr über GingR</a>', '<a class="mehr" href="/en/gingr/">More about GingR</a>'],

  // Fuß
  wie('GingR wird von der ly&#8209;webstudio UG (haftungsbeschränkt) in Berlin entwickelt und betrieben. Geschäftsführer ist Leon&nbsp;Brodersen.'),
  wie('<li><a href="/impressum.html">Impressum</a></li>'),
  wie('<li><a href="/gingr/datenschutz/">Datenschutz der App</a></li>'),
  wie('<li><a href="/agb.html">AGB</a></li>'),
  wie('<li><a href="/datenschutz.html">Datenschutz der Webseite</a></li>'),
  wie('<li><a href="/widerruf.html">Widerruf</a></li>'),
  wie('HRB&nbsp;285808&nbsp;B. Alle Zahlen auf dieser Seite sind Beispieldaten.'),
  wie('<a class="studio" href="/">'),

  // Die englischen Bilder
  wie('gingr-1207-'),
];
