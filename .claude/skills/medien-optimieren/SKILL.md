---
name: medien-optimieren
description: Bilder und Videos für böhnpartner.de und Kunden-Demos web-tauglich machen - nach WebP konvertieren, auf sinnvolle Breite skalieren, Videos mit faststart und ohne Tonspur neu kodieren, Favicons erzeugen. Nutzen, wenn neue Fotos/Videos vom Kunden kommen, wenn seiten-check große Dateien oder fehlendes faststart meldet, oder ein Hero-Video mobil nicht startet.
---

# Medien optimieren

Werkzeuge im Container: `ffmpeg` und ImageMagick (`convert`). Originale nie
überschreiben – immer in eine neue Datei schreiben und danach vergleichen.

## Zielwerte

| Einsatz | Max. Breite | Format | Zielgröße |
|---|---|---|---|
| Hero / Vollbreite | 2000 px | WebP q≈78 | < 400 KB |
| Galerie, Leistungen | 1400 px | WebP q≈78 | < 250 KB |
| Porträt, Karten | 900 px | WebP q≈80 | < 150 KB |
| Hero-Video | 1280 px (mobil reicht 720 px) | H.264 MP4, faststart, ohne Ton | < 4 MB |

## Bilder

```bash
# Ein Bild: auf max. 2000 px Breite, WebP, Metadaten (GPS!) entfernen
convert eingang.jpg -auto-orient -resize '2000x>' -strip -quality 78 ausgang.webp

# Ganzer Ordner (Galerie)
for f in roh/*.{jpg,jpeg,png,JPG}; do [ -e "$f" ] || continue
  convert "$f" -auto-orient -resize '1400x>' -strip -quality 78 "ziel/$(basename "${f%.*}").webp"
done
```

- `-strip` entfernt EXIF inkl. **GPS-Koordinaten** – bei Fotos von Kunden
  (oft vom Handy, evtl. vom Privathaus) Pflicht, nicht optional.
- `-auto-orient` vor `-strip`, sonst stehen Handyfotos quer.
- Dateinamen: Kleinbuchstaben, Bindestriche, keine Umlaute
  (`galerie-1.webp`, `nachher-dachbad.webp`) – wie im Rest des Repos.

## Videos (Hero)

```bash
ffmpeg -i eingang.mov -an -vf "scale='min(1280,iw)':-2,fps=30" \
  -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p \
  -movflags +faststart ausgang.mp4
```

- `-movflags +faststart` ist der Fix aus Commit 29689f7: ohne ihn startet das
  Video mobil erst nach komplettem Download oder gar nicht.
- `-an` entfernt Ton: Autoplay funktioniert auf Mobilgeräten nur `muted`,
  Ton kostet nur Bytes.
- `-pix_fmt yuv420p`: sonst spielt Safari das Video evtl. nicht ab.
- Im HTML immer `autoplay muted loop playsinline` + `poster` (Standbild als
  WebP), sonst schwarzer Kasten bis zum Laden.
- Poster aus dem Video: `ffmpeg -ss 1 -i ausgang.mp4 -frames:v 1 -q:v 3 poster.jpg`
  und dann wie oben nach WebP.

## Favicons (aus Logo)

```bash
convert logo.png -resize 32x32 -background none -gravity center -extent 32x32 favicon-32.png
convert logo.png -resize 16x16 -background none -gravity center -extent 16x16 favicon-16.png
convert logo.png -resize 180x180 -background white -gravity center -extent 180x180 apple-touch-icon.png
```

`apple-touch-icon` mit weißem statt transparentem Hintergrund – iOS füllt
Transparenz sonst schwarz.

## Danach

Größen vorher/nachher kurz als Tabelle berichten, Ergebnis optisch prüfen
(Read-Tool auf das Bild), dann Skill `seiten-check` laufen lassen.
