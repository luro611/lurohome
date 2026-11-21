# Rotorwacht-Download

Hier liegt die Mac-ZIP `Rotorwacht-<Version>-mac.zip` (nicht in git). Gebaut wird sie im Projekt `rotorwacht` mit `scripts/pack.sh` (landet in `rotorwacht/build/`), dann hierher kopieren. `src/build.py` nimmt die neueste, berechnet die SHA-256-Summe und legt sie unter `dist/rotorwacht/download/` ab (nicht in die Website-ZIP, `deploy.sh` überträgt sie). Fehlt die ZIP, zeigt die Seite „gerade nicht bereit“.
