# Soft Études

**92 outils de calcul pour le bâtiment, répartis en 12 familles.** Développé par [Jean-Marie Cardoso](https://github.com/jean-marie-cardoso).

[Ouvrir Soft Études](https://softetudes.fr/) · [Parcourir les 92 outils](https://jean-marie-cardoso.github.io/note-de-calcul/#catalogue) · [Consulter les guides](https://softetudes.fr/guides)

J’ai conçu Soft Études à partir de classeurs Excel de bureau d’études. L’objectif : retrouver un calcul par métier ou par question, comparer des hypothèses et produire une note PDF qui explique le résultat.

## À la une : étude énergétique comparative

[![Maison en coupe : chauffage et eau chaude sur Soft Études](assets/apercu.jpg)](https://softetudes.fr/etude-energetique)

**Conserver la chaudière gaz ou passer à une PAC air/eau ?** Dans l’exemple du rapport, une maison fictive de 120 m² accueille quatre personnes. En tenant compte des 15 000 € de travaux, conserver la chaudière coûte 1 640 € de moins sur cinq ans. La PAC prend l’avantage la sixième année, à tarifs constants, entretien compris, hors aides et financement.

[Tester la simulation](https://softetudes.fr/etude-energetique) · [Ouvrir le calculateur](https://softetudes.fr/?module=etude-comparative-energie) · [Voir le rapport PDF](https://softetudes.fr/etude-energetique/exemple.pdf)

## Trois autres cas concrets

### Peut-on garder les radiateurs en passant à une PAC ?

Dans cet exemple, la pièce demande **1 200 W**. Avec une eau à **55 °C au départ et 45 °C au retour**, le radiateur fournit environ **967 W**. Il manque donc **233 W**. Le calcul permet ensuite de comparer un autre régime d’eau ou un autre nombre d’émetteurs.

[![Radiateur : 967 W disponibles pour 1 200 W demandés, couverture de 80,6 %](assets/radiateur.png)](https://softetudes.fr/?module=radiateurs-regime-eau)

[Tester le calcul radiateur](https://softetudes.fr/?module=radiateurs-regime-eau) · [Lire le guide](https://softetudes.fr/guides/radiateurs-regime-eau)

### Où se concentrent les déperditions ?

Sur ce local fictif, les cloisons représentent **43,1 %** du besoin de chauffage. La vue été permet de repérer les apports qui pèsent le plus sur le besoin de refroidissement.

[![Bilan thermique : 3,42 kW de chauffage et 3,79 kW de froid](assets/bilan.png)](https://softetudes.fr/?module=deperditions)

[Calculer un bilan thermique](https://softetudes.fr/?module=deperditions)

### Quelle branche de VMC demande le plus de pression ?

La cuisine a le plus grand débit. Pourtant, dans cet exemple, le parcours le plus défavorable est celui de la **salle de bains**. Le schéma relie les bouches au caisson et distingue les débits de chaque branche.

[![VMC : cuisine à 120 m³/h, salle de bains et WC à 30 m³/h chacun](assets/vmc.png)](https://softetudes.fr/?module=vmc-individuel)

[Étudier une VMC](https://softetudes.fr/?module=vmc-individuel) · [Lire le guide](https://softetudes.fr/guides/vmc-individuel)

Ces captures proviennent de l’application avec des données d’exemple. Les résultats servent au prédimensionnement. Pour un projet réel, les données du chantier, les prescriptions applicables et les caractéristiques fabricant restent à vérifier.

## Accès par métier

| Famille | Outils | Exemple |
| --- | ---: | --- |
| Air et ventilation | 14 | [Courroies et poulies](https://softetudes.fr/?module=courroies-poulies) |
| Aménagement intérieur | 1 | [Calepinage des plaques de plâtre](https://softetudes.fr/?module=calepinage-placo) |
| Chauffage et chaufferie | 15 | [Sélection d’un circulateur](https://softetudes.fr/?module=circulateur) |
| Eau et réseaux | 9 | [Pompe de relevage](https://softetudes.fr/?module=pompe-relevage) |
| Électricité | 15 | [Section de câble](https://softetudes.fr/?module=section-cable-electrique) |
| Énergie | 4 | [Étude énergétique comparative](https://softetudes.fr/?module=etude-comparative-energie) |
| Gaz, vapeur et air comprimé | 6 | [Dilatation des tuyauteries](https://softetudes.fr/?module=dilatation-tuyauterie) |
| Mécanique | 7 | [Flambage d’Euler](https://softetudes.fr/?module=flambage-euler) |
| Sécurité incendie | 1 | [Pré-étude de protection industrielle](https://softetudes.fr/?module=protection-incendie-industrielle) |
| Solaire thermique | 3 | [Chauffe-eau solaire individuel](https://softetudes.fr/?module=solaire-thermique-ecs) |
| Thermique et froid | 13 | [Chambre froide](https://softetudes.fr/?module=chambre-froide) |
| Utilitaires | 4 | [Conversions d’unités](https://softetudes.fr/?module=conversions-unit%C3%A9s) |

## Mon travail sur le projet

| Domaine | Réalisation |
| --- | --- |
| Développement web | Interfaces en HTML, CSS et JavaScript, schémas SVG liés aux résultats, recherche simultanée dans les outils et les guides. |
| Application et données | API Node.js et Express, stockage PostgreSQL des projets enregistrés, historique des versions et partage d’études. |
| Qualité | Cas de référence, contrôles des unités et des saisies manquantes, tests sur ordinateur et mobile avec Puppeteer, automatisation avec GitHub Actions. |
| Administration système | Exploitation sur VPS Debian, Nginx et systemd, gestion du domaine avec Cloudflare, sauvegardes PostgreSQL et contrôles de disponibilité. |

## À propos de ce dépôt

Ce dépôt contient la présentation publique, les captures et la page GitHub Pages. L’application et ses moteurs de calcul sont maintenus dans un dépôt privé.

Pour signaler un problème, utiliser le retour intégré à l’outil concerné. Dans un exemple public, remplacer les données réelles du projet par des valeurs fictives.
