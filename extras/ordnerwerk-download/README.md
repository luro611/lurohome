# Ordnerwerk-Download

Hier liegt die Mac-ZIP `Ordnerwerk-<Version>.zip` (nicht in git), zu holen von der GitHub-Release-Seite (https://github.com/luro611/ordnerwerk/releases) oder aus dem Projekt `rsync_Backup_manager`. `src/build.py` nimmt die neueste, berechnet die SHA-256-Summe und legt sie unter `dist/ordnerwerk/download/` ab (nicht in die Website-ZIP, `deploy.sh` überträgt sie). Fehlt die ZIP, zeigt die Seite „gerade nicht bereit“.

Neue Version: neue ZIP hierher kopieren, alte entfernen. Die Versionsnummer kommt aus dem Dateinamen. Das Programm hieß bis 0.3.2 „Spiegelwerk“; die alte Adresse /spiegelwerk/ leitet weiter.
