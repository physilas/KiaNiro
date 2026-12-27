# Kia Niro · Schnellanleitung

Die Anleitung richtet sich an alle, die sich unseren Kia Niro Vollhybrid (HEV) von 2019 mit der Fahrzeugkennung AGF00020 ausleihen. Sie ist unter [physilas.github.io/KiaNiro](https://physilas.github.io/KiaNiro/) erreichbar.

Zum Mitnehmen auf der Seite **Für offline speichern** wählen. Die heruntergeladene HTML-Datei im Browser öffnen. Kapitel und Stichwortsuche funktionieren auch ohne Internet.

Das Inhaltsverzeichnis führt zu einzelnen Kapitelansichten. Die Links mit Kapitelkennung funktionieren auch in der heruntergeladenen Datei.

Die Anleitung sucht beim Öffnen und bei der Rückkehr zur App nach einer neuen Fassung. Über **Einstellungen → Nach Updates suchen** lässt sich auch manuell prüfen. Die Website übernimmt neue Fassungen nach Bestätigung. In einer gespeicherten HTML-Kopie lädt der Dialog die neue Datei herunter, die anschließend im Browser geöffnet werden kann.

## Inhalte pflegen

Texte, Suche und Design liegen gemeinsam in [`index.html`](index.html). Zum lokalen Prüfen die Datei im Browser öffnen. Suchbegriffe, die im Kapiteltext fehlen, können im Attribut `data-keywords` ergänzt werden.

Für Updates wird die ausgelieferte HTML-Datei verglichen. Ein Push mit Änderungen an der Anleitung braucht keine zusätzliche Versionsnummer. Auf GitHub Pages steht die neue Fassung nach der Bereitstellung zur Verfügung. Der [Service Worker](service-worker.js) hält die zuletzt bestätigte Fassung für die Website vor. Ein Browser mit Internetzugriff kann auch aus der heruntergeladenen HTML-Kopie den aktuellen Stand auf GitHub abfragen.

Eigene Fotos lassen sich direkt im passenden Kapitel mit `<figure>`, einem `<img>` mit beschreibendem Alternativtext und optional einer Bildunterschrift ergänzen. Damit die einzelne HTML-Datei offline vollständig bleibt, müssen die Bilder als Data-URLs eingebettet werden.

Die Bedienelemente können je nach Ausstattung abweichen. Tastenbezeichnungen und Abläufe beim nächsten Abgleich mit dem Fahrzeug präzisieren.
