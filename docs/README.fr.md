# WorldCompiler

[English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · **Français** · [Deutsch](README.de.md)

<p align="center">
  <a href="images/hoenn.jpg"><img src="images/hoenn.jpg" width="54%" alt="Carte de Hoenn dans Pokémon, du volcan aux îles de l’est"></a>
  <a href="images/aincrad.jpg"><img src="images/aincrad.jpg" width="45%" alt="Aincrad, le château flottant de Sword Art Online"></a>
</p>

**Si vous pouviez entrer dans un monde que vous aimez, où iriez-vous en premier ?**

Tracez une route maritime entre les îles de Hoenn. Longez le bord du premier étage d’Aincrad. Ou partez du village que vous avez dessiné dans un carnet. Avec WorldCompiler, vous et votre IA pouvez rassembler des indices, remonter à la source de chaque détail et préparer une carte ensemble.

## Un seul message pour commencer

Remplacez **[nom du monde]** et copiez tout le bloc dans un assistant IA capable de manipuler des fichiers et d’exécuter des commandes sur votre ordinateur.

```text
Aide-moi à créer [nom du monde] avec https://github.com/blessyou617/WorldCompiler
Utilise ma copie locale ou télécharge le projet. Suis les consignes
d’AGENTS.md et lance l’atelier. Reprends le projet de ce monde ou crée-le
s’il n’existe pas encore. Envoie-moi son lien local.
Pour commencer tes recherches, examine les cartes, données et outils disponibles.
Réutilise ce qui convient et crée seulement ce qui manque.
Présente-moi les progrès et les choix essentiels sous forme visuelle,
en français, avec les sources. Garde mes fichiers sur mon ordinateur.
```

**Ce que vous verrez**

1. **Un monde qui prend forme.** Votre IA examine le travail déjà réalisé et vous en propose une synthèse. Ouvrez une référence pour retrouver l’origine d’un détail. Les incertitudes et les contradictions restent visibles.
2. **Un choix éclairé.** Une carte indique un pont. Dans une édition plus récente, un bac assure la traversée. Si l’époque compte, votre IA peut présenter les deux versions côte à côte dans la discussion ou vous envoyer un lien pour les comparer dans l’atelier. Vous pouvez choisir, apporter des précisions ou décider plus tard. Votre IA peut avancer sur d’autres points entre-temps.
3. **Une carte pour reprendre le fil.** Choisissez une carte de travail ou laissez votre IA s’en charger. Des repères numérotés relient alors les lieux aux tâches. Notez vos idées personnelles à part. Une autre IA pourra reprendre le travail à partir du même dossier.

L’interface web est en chinois. Demandez à votre IA de vous guider en français. C’est votre assistant qui mène les recherches. L’atelier enregistre vos données sur votre ordinateur et affiche les cartes que vous lui fournissez. Il ne génère pas de terrain jouable.

<details>
<summary><strong>Essayer sans IA</strong></summary>

[Téléchargez l’archive ZIP](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) et décompressez-la. Il vous faut [Python](https://www.python.org/downloads/) 3.8 ou une version ultérieure et un navigateur récent. Sous Windows, lancez `start-workbench.cmd`. Sous macOS ou Linux, exécutez `python3 workbench.py --open` depuis le dossier décompressé. Laissez le terminal ouvert.

Cliquez sur **打开示例世界** (ouvrir le monde d’exemple), puis suivez **资料库 → 地理证据 → 有争议** (bibliothèque → indices géographiques → points contestés). Deux sources se contredisent sur la direction à prendre depuis un phare pour atteindre un récif. Ouvrez-les toutes les deux. Quel indice permettrait de trancher ?

Arrêtez le serveur avec Ctrl+C. Avant de passer à une autre copie du projet, sauvegardez tout le dossier `worlds/`. Ne l’incluez pas dans vos commits publics.

</details>

<details>
<summary><strong>Comment fonctionne le projet</strong></summary>

[Atelier local](workbench.md) · [Guide de cartographie](mapping-guide.md) · [Interface pour l’IA](agent-api.md) · [Conventions de la carte de référence](base-map.md)

Suivez l’[exercice de reprise de Lanwan](../examples/lanwan/README.md) pour retrouver une version figée de la carte et proposer une correction sans écraser les travaux précédents. Lanwan et Mist Isles sont deux exercices fictifs. Les dossiers contiennent les descriptions rédigées pour ces exercices, sans livres ni pages numérisées à consulter.

[Décisions fondatrices](constitution.md) · [Présentation du produit](product.md) · [Feuille de route](roadmap.md) · [Fonctionnalités vérifiées](status.md) · [Contribuer](../AGENTS.md)

</details>

*Les images de Pokémon et de Sword Art Online illustrent les mondes qui ont inspiré cette page. [Crédits des images](artwork.md)*
