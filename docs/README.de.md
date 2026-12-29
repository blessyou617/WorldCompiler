# [WorldCompiler](https://github.com/blessyou617/WorldCompiler#user-content-wc-de) · Deutsch

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="images/worlds.de.jpg">
    <source type="image/webp" srcset="images/worlds.de.webp">
    <img src="images/worlds.de.gif" width="100%" alt="Eine Reise durch acht Welten mit Aincrad, Orth, der Steinbrücke, Water Seven, Shiganshina, Hoenn, dem Auenland und Hogwarts.">
  </picture>
</p>

**Wenn du eine deiner Lieblingswelten betreten könntest, wohin würdest du zuerst gehen?**

Wandere am Rand der ersten Ebene von Aincrad entlang. Zeichne einen Seeweg durch die Inselwelt von Hoenn ein. Oder fang mit dem Dorf an, das du in deinem Notizbuch skizziert hast.

Mit WorldCompiler und deiner eigenen KI kannst du eine Welt aus einem Roman, einem Anime oder einem Spiel kartieren oder dir selbst eine ausdenken. Auf deinem Rechner sammelst du Hinweise und Quellen, damit du jedes Detail nachprüfen kannst.

Wenn du magst, [erzähl uns, wohin du aufbrechen würdest](https://github.com/blessyou617/WorldCompiler/discussions). Vielleicht möchte jemand mit dir den Weg dorthin zeichnen.

## Eine Nachricht genügt

Schick diese Nachricht unverändert an eine KI, die auf deinem Computer Dateien lesen und schreiben sowie Befehle ausführen kann. Du kannst den Namen der Welt und die Version ergänzen oder dazuschreiben, dass du ein eigenes Projekt möchtest.

```text
Hilf mir, eine Welt aufzubauen. Folge der Anleitung in AGENTS.md unter https://github.com/blessyou617/WorldCompiler
Kläre mit mir, welche Welt ich meine, und richte die Werkstatt auf meinem Computer ein.
Falls es ein passendes Projekt gibt, knüpfe daran an. Fang mit der Basiskarte und den geografischen Daten an.
```

Deine KI sucht standardmäßig nach Projekten mit demselben Ziel. Wenn sie die bisherigen Ergebnisse nutzen darf, arbeitet sie an einer lokalen Kopie weiter. Sie braucht deine Zustimmung, bevor sie etwas veröffentlicht oder Beiträge an andere Projekte schickt.

**Das erwartet dich**

1. **Eine Welt nimmt Gestalt an.** Deine KI prüft die bisherigen Arbeiten und fasst die Ergebnisse zusammen. Öffne einen Quellenverweis, um zu sehen, woher ein Detail stammt. Offene Fragen und Widersprüche bleiben sichtbar.
2. **Du kannst die Quellen vergleichen.** Auf einer Karte ist eine Brücke eingezeichnet, in einer späteren Ausgabe eine Fähre. Wenn es auf die Epoche ankommt, kann deine KI beide Versionen im Chat gegenüberstellen oder dir einen Link zum Vergleich in der Werkstatt schicken. Du kannst dich entscheiden, etwas ergänzen oder die Frage offenlassen. Deine KI kann derweil an anderer Stelle weiterarbeiten.
3. **Eine Karte zum Weiterarbeiten.** Wähle selbst eine Arbeitskarte aus oder überlasse das deiner KI. Nummerierte Markierungen verbinden dann die Orte mit den zugehörigen Aufgaben. Halte eigene Ideen getrennt fest. Eine andere KI kann die Arbeit später mit denselben Unterlagen fortsetzen.

Die Bedienoberfläche im Browser ist auf Chinesisch. Bitte deine KI, dich auf Deutsch durch die Schritte zu führen. Die Recherche übernimmt dein eigener Assistent. Die Werkstatt speichert deine Daten lokal und zeigt die Karten an, die du bereitstellst. Sie erzeugt kein spielbares Gelände.

<details>
<summary><strong>Ohne KI ausprobieren</strong></summary>

[Lade die ZIP-Datei herunter](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) und entpacke sie. Du brauchst [Python](https://www.python.org/downloads/) ab Version 3.8 und einen aktuellen Browser. Unter Windows startest du `start-workbench.cmd`. Unter macOS oder Linux führst du im entpackten Ordner `python3 workbench.py --open` aus. Lass das Terminal geöffnet.

Wähle **打开示例世界** (Beispielwelt öffnen) und dann **资料库 → 地理证据 → 有争议** (Bibliothek → Geografische Belege → Umstritten). In welcher Richtung liegt das Riff vom Leuchtturm aus gesehen? Zwei Einträge widersprechen sich. Öffne beide Quellen und überlege, welcher Beleg die Frage klären könnte.

Mit Strg+C beendest du den Server. Sichere den gesamten Ordner `worlds/`, bevor du zu einer anderen Projektkopie wechselst. Halte ihn aus öffentlichen Commits heraus.

</details>

<details>
<summary><strong>So funktioniert das Projekt</strong></summary>

[Lokale Werkstatt](workbench.md) · [Leitfaden zur Kartierung](mapping-guide.md) · [KI-Schnittstelle](agent-api.md) · [Konventionen für die Basiskarte](base-map.md)

Mit der [Anleitung zur Übernahme von Lanwan](../examples/lanwan/README.md) kannst du eine festgeschriebene Kartenversion wiederherstellen und eine Korrektur vorschlagen, ohne frühere Arbeiten zu überschreiben. Lanwan und Mist Isles sind fiktive Übungswelten. Die Unterlagen enthalten eigens für die Übungen verfasste Beschreibungen. Es gibt dazu keine Originalbücher oder Scans.

[Grundsatzentscheidungen](constitution.md) · [Produkt](product.md) · [Roadmap](roadmap.md) · [Geprüfter Funktionsumfang](status.md) · [Anleitung für die KI](../AGENTS.md) · [Mitwirken](../CONTRIBUTING.md)

</details>

*[Quellen und Bildnachweise zu den Landschaften der acht Welten](artwork.md)*
