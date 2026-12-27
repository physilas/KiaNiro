# Kia Niro · Schnellanleitung

Die Anleitung richtet sich an alle, die sich unseren Kia Niro Vollhybrid (HEV) von 2019 mit der Fahrzeugkennung AGF00020 ausleihen. Sie ist unter [physilas.github.io/KiaNiro](https://physilas.github.io/KiaNiro/) erreichbar.

## Als App verwenden

Auf dem iPhone die Seite in Safari öffnen und im Teilen-Menü **Zum Home-Bildschirm** wählen. Unter Android in Chrome das Browsermenü öffnen und **App installieren** oder **Zum Startbildschirm hinzufügen** wählen. Die App nach dem Hinzufügen einmal mit Internetverbindung starten. Danach stehen Kapitel und Stichwortsuche offline bereit.

Die Anleitung sucht beim Öffnen und bei der Rückkehr zur App nach einer neuen Fassung. Über **Einstellungen → Nach Updates suchen** lässt sich auch manuell prüfen. Die App übernimmt neue Fassungen nach Bestätigung.

## Inhalte pflegen

Das Inhaltsverzeichnis führt zu einzelnen Kapitelansichten. Texte, Suche und Design liegen gemeinsam in [`index.html`](index.html). Zum lokalen Prüfen einen kleinen HTTP-Server starten, etwa mit `python3 -m http.server 8000`, und die Seite über `localhost:8000` öffnen. Zusätzliche Suchbegriffe können im Attribut `data-keywords` ergänzt werden.

Das [Web-App-Manifest](manifest.webmanifest) beschreibt die App für die Installation über das Browsermenü. Der [Service Worker](service-worker.js) hält die zuletzt bestätigte Fassung für den Offline-Zugriff vor. Für Updates wird die ausgelieferte HTML-Datei verglichen. Änderungen an der Anleitung brauchen keine zusätzliche Versionsnummer.

Die eigenen Cockpitfotos und die Fahrzeugillustration liegen in [`bilder/`](bilder/). Ein Foto lässt sich mit `<figure>` und `<img>` mit beschreibendem Alternativtext einbinden. Die App speichert diese Bilder im Offline-Cache. Beim Austausch eines Bildes einen neuen Dateinamen verwenden und den Bildpfad im Kapitel ändern, damit die App die neue Fassung erkennt.

Die Bedienelemente können je nach Ausstattung abweichen. Tastenbezeichnungen und Abläufe beim nächsten Abgleich mit dem Fahrzeug präzisieren.
