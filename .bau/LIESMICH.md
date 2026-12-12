# Bau der GingR-Seite

`gingr/index.html` und `en/gingr/index.html` werden erzeugt, nicht von Hand bearbeitet:

    node .bau/bauen.mjs

- `seite.html` ist die Vorlage, deutsch. `{{L:x0,y0,x1,y1}}` setzt einen Kasten im 600er-Raster eines App-Bildes, `{{F:px}}` eine Schriftgröße darin, `{{FARBEN:diese:vorn|hinten}}` den Endstand der Muskelfigur, `{{QR}}`, `{{BANK}}` und `{{SYMBOLE}}` die Zeichnungen aus den `.svg.txt` daneben.
- `en.mjs` macht daraus die englische Seite: Paare deutsch → englisch, die englischen App-Bilder (`gingr-en-1207-…`) und die Lagen, die dort anders sitzen. Der Bau bricht ab, wenn ein deutscher Satz aus `en.mjs` nicht mehr in `seite.html` steht, und meldet deutsche Wörter, die in der englischen Seite stehen geblieben sind. Wer einen Satz ändert, ändert ihn an beiden Stellen.
- Neue englische App-Bilder: `cwebp -q 82 -resize <300|600|990> 0 <bild>.png -o assets/img/gingr-en-1207-<name>-<breite>.webp`, danach mit `mess.mjs <de.png> <en.png> <fenster> x0,y0,x1,y1 …` prüfen, ob die Lagen noch am selben Platz sitzen.
- `vorschau/index.html` und `vorschau/en.html` sind dieselben Seiten als je eine Datei (Schrift, Bilder und Skripte eingebettet), für eine Vorschau, die nichts nachladen darf.
- `teilen.html` + `teilen.mjs` zeichnen die Teilen-Bilder (1200 × 630): `node .bau/teilen.mjs 'http://localhost:8182/.bau/teilen.html?lang=en' assets/img/gingr-en-teilen-figur.jpg`, ohne `?lang=en` das deutsche. Braucht einen lokalen Server auf Port 8182 im Repo-Ordner. Das deutsche Bild `gingr-teilen-figur.jpg` stammt vom Stand vor dem Umbau; neu gezeichnet bricht seine zweite Zeile um, also erst die Laufweite im Blatt der Vorlage anpassen.
- `koerper.mjs` holt die Muskelflächen aus der App (`regionen.json`, `symbole.svg.txt`); `pix.mjs`, `mess.mjs` und `koerper.mjs` lesen aus dem Ordner `GymApp` neben diesem Repo oder aus `GYMAPP=/pfad/`.
- Prüfwerkzeuge: `gang.mjs <ordner> desktop|handy|handygross|klein [still|ohnejs]` (Rundgang in Bildern, `SEITE=/en/gingr/` für die englische Seite), `blick.mjs` (ein Bild an einer Stelle, auch von der Vorschau-Datei mit `CSP=1`), `kontakt.mjs` (Kontaktbogen), `pix.mjs` (Pixel messen). Der Prüf-Browser lädt immer frisch (`cdp.mjs` schaltet den Zwischenspeicher ab), sonst zeigt er nach einer Änderung noch die alte `gingr-seite.css`. Ein iPhone zeigt im Browser rund 390 × 664, dort prüfen.
- `vorschau/` ist erzeugt und steht in `.gitignore`.

Dieser Ordner liegt im Repo, aber nicht auf der Webseite: Jekyll lässt jeden Ordner aus, dessen Name mit einem Punkt beginnt (`_config.yml`).
