# [WorldCompiler](https://github.com/blessyou617/WorldCompiler#user-content-wc-fr) · Français

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="images/worlds.fr.jpg">
    <source type="image/webp" srcset="images/worlds.fr.webp">
    <img src="images/worlds.fr.gif" width="100%" alt="Un voyage à travers Aincrad, Orth, le pont de pierre, Water Seven, Shiganshina, Hoenn, la Comté et Poudlard.">
  </picture>
</p>

**Si vous pouviez entrer dans un monde que vous aimez, où iriez-vous en premier ?**

Tracez une route maritime entre les îles de Hoenn. Longez le bord du premier étage d’Aincrad. Ou partez du village que vous avez dessiné dans un carnet.

Avec WorldCompiler et votre propre IA, vous pouvez cartographier l’univers d’un roman, d’un anime, d’un jeu vidéo ou un monde de votre invention. Vous gardez les indices et leurs sources sur votre ordinateur pour vérifier chaque détail.

Si le cœur vous en dit, [racontez-nous où vous iriez](https://github.com/blessyou617/WorldCompiler/discussions). Quelqu’un rêve peut-être de tracer la même route que vous.

## Un seul message pour commencer

Envoyez ce message tel quel à une IA capable de lire et d’écrire des fichiers et d’exécuter des commandes sur votre ordinateur. Vous pouvez préciser le nom du monde, la version qui vous intéresse ou votre souhait de mener un projet indépendant.

```text
Aide-moi à créer un monde en suivant les consignes du fichier AGENTS.md de https://github.com/blessyou617/WorldCompiler
Vérifie avec moi quel monde je veux créer et prépare l’atelier sur mon ordinateur.
Si un projet correspond, reprends le travail déjà réalisé. Commence par la carte de référence et les données géographiques.
```

Par défaut, votre IA cherche des projets qui visent le même objectif. Si la réutilisation est permise, elle poursuit le travail sur une copie locale. Toute publication ou contribution à un autre projet nécessite votre accord.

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

[Décisions fondatrices](constitution.md) · [Présentation du produit](product.md) · [Feuille de route](roadmap.md) · [Fonctionnalités vérifiées](status.md) · [Guide pour l’IA](../AGENTS.md) · [Contribuer](../CONTRIBUTING.md)

</details>

*[Sources et crédits des paysages des huit mondes](artwork.md)*
