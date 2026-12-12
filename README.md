# lurohome.de

Quelle der Website [lurohome.de](https://lurohome.de): eine Übersicht meiner Hobbyprojekte und je eine Projektseite, zum Beispiel [lurohome.de/mediadb](https://lurohome.de/mediadb/). Statische Seiten ohne Cookies, Tracking oder externe Schriften, auf Deutsch und Englisch.

## Aufbau
- `src/home.html`: Übersichtsseite (die Projektkarten trägt `build.py` ein)
- `src/<projekt>.html`: Projektseite, landet unter `lurohome.de/<projekt>/`, zum Beispiel `src/mediadb.html`
- `src/vibecoding.html`: Beitrag „Vibecoding: Mein Segen, meine Zweifel und meine Sucht“ (DE/EN), landet unter `lurohome.de/vibecoding/`, verlinkt oben auf der Startseite
- Tipps (`lurohome.de/tipps/`): Anleitungen aus dem Repo [homelab-tipps](https://github.com/luro611/homelab-tipps). `build.py` liest die Markdown-Dateien (DE/EN) aus dem Ordner `homelab-tipps`, der neben `lurohome` oder eine Ebene höher liegt, und macht daraus je eine Seite unter `tipps/<ordner>/` sowie die Karten auf der Startseite. Neuer Tipp: Ordner im Repo anlegen und in `build.py` bei `TIPPS` eintragen.
- `src/impressum.html`: Impressum, Haftungshinweis und Datenschutz für alle Seiten
- `src/style.css`, `src/script.js`, `src/fonts/`: Gestaltung, Sprach- und Farbumschalter, Schriften (alle Seiten teilen sie)
- `extras/mediadb-subdomain/.htaccess`: Weiterleitung der alten Adresse mediadb.lurohome.de

## Bauen
```
python3 src/build.py
```
Das erzeugt `dist/` und `lurohome-website-<Datum>.zip`. Ältere `lurohome-website-*.zip` im Projektordner löscht das Skript danach selbst. Die Versionsnummer von MediaDB liest das Skript aus `mediadb/VERSION`. Der Ordner `mediadb` liegt daneben oder eine Ebene höher (lokal: `Projekte/Webseiten/lurohome` und `Projekte/mediadb`).

## Hochladen
```
./deploy.sh          # Probelauf: baut und zeigt, was sich ändern würde
./deploy.sh --jetzt  # hochladen, live prüfen, Tag web-<Version> setzen und pushen
```
Hochgeladen wird per FTPS mit `lftp` (`brew install lftp`), Benutzer `f01928aa` nur für den Ordner der Domain. Einstellungen in `.env` (nicht versioniert, Vorlage `.env.beispiel`), das Passwort im macOS-Schlüsselbund (Dienst `web-ftp-lurohome.de`). Dateien auf dem Server, die nicht aus `dist/` kommen, löscht das Skript nicht. Regeln für Uploads: [CLAUDE.md](CLAUDE.md).

Notfalls geht es auch von Hand: Den **Inhalt** der Zip (bzw. von `dist/`) per FTP in den Ordner der Hauptdomain lurohome.de laden. Es wird immer die ganze Seite hochgeladen; vorhandene Dateien einfach überschreiben. Schritt für Schritt: [UMZUG.md](UMZUG.md).

## Versionen
Die Website hat keine Versionsnummer, sondern das **Datum** als Version (`2026.10.18`, bei mehreren Uploads am selben Tag `2026.10.18-2`). `build.py` setzt es automatisch: In jeder Fußzeile steht „Stand 18.10.2026“, beim Darüberfahren mit der Maus Version und Commit (ein `+` heißt: nicht committete Änderungen). Nach dem Hochladen setzt `deploy.sh --jetzt` das Git-Tag `web-<Version>` und pusht es (ohne deploy.sh: den Befehl am Ende der Ausgabe von `build.py` ausführen). So ist jede veröffentlichte Fassung im Repository wiederzufinden.

## Neues Projekt aufnehmen
1. In `src/build.py` bei `PROJEKTE` einen Eintrag ergänzen (Ordner, Name, Kurzbeschreibung, GitHub-Repo, Lizenz).
2. `src/<ordner>.html` anlegen (Vorlage: `src/mediadb.html`), Links zum Impressum mit `../impressum.html`, den Haftungshinweis mitnehmen.
3. In `build.py` bei `SEITEN` eintragen, bauen, hochladen.

## Haftungshinweis
Die hier vorgestellten Programme sind private Hobbyprojekte und werden kostenlos als freie Software bereitgestellt, jeweils unter der Lizenz des Projekts. Eine Gewährleistung wird nicht übernommen, soweit das gesetzlich zulässig ist. Die Nutzung erfolgt auf eigenes Risiko. Die Programme sind nicht in allen Umgebungen getestet. Es besteht keine Verpflichtung zu Support, Fehlerbehebung oder Weiterentwicklung.

Die Schriften stehen unter der SIL Open Font License, siehe `src/fonts/LIZENZEN.txt`.
