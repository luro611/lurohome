# Spiegelwerk-Download

Hier liegt die Mac-ZIP `Spiegelwerk-<Version>.zip` (nicht in git), gebaut im Projekt `rsync_Backup_manager/Spiegelwerk` (Release, Ergebnis in `build/Build/Products/Release/`). `src/build.py` nimmt die neueste, berechnet die SHA-256-Summe und legt sie unter `dist/spiegelwerk/download/` ab (nicht in die Website-ZIP, `deploy.sh` überträgt sie). Fehlt die ZIP, zeigt die Seite „gerade nicht bereit“.

Neue Version: neue ZIP hierher kopieren, alte entfernen. Versionsnummer kommt aus dem Dateinamen.
