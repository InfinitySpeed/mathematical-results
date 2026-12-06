# Résultats mathématiques : guide de lecture

[Accueil en anglais](../README.md) · [Catalogue détaillé](index.md) · [Reproduire les vérifications](verification.md)

Ce dépôt présente des constructions, des bornes, des preuves et des reproductions de résultats déjà connus. Il est lisible sans connaître l’historique des recherches. Les dossiers indiquent **ce qui a été fait, la référence utilisée pour comparer et la portée du résultat**. La recherche et les vérifications ont été assistées par IA.

| Sujet | Où trouver la comparaison |
|---|---|
| Géométrie | [30 configurations de cercles ou de sphères, coordonnées et scores](../packomania/README.md) ; [autres résultats de géométrie](index.md#geometry-and-packing) |
| Optimisation | [Tournées de véhicules, ordonnancement et affectation quadratique](index.md#routing-and-scheduling) |
| Combinatoire | [Plans de couverture, codes, matrices de tests groupés et calendriers du Social Golfer](index.md#designs-codes-and-testing) |
| Graphes | [Coloriages euclidiens, exemples explicites et résultats partiels](index.md#graphs-and-discrete-structures) |
| Autres travaux | [Algèbre, analyse et théorie des nombres](index.md#algebra-analysis-and-number-theory) |

## Trois exemples

- **98 sphères** : le rayon de la plus grosse passe de **0,292236180175 à 0,292729709588218** dans une sphère unité, soit **+0,5075 %** de volume occupé par rapport à la référence. [Scores et vérificateur](../packomania/).
- **Ordonnancement SWV08** : le temps total passe de **1 751 à 1 716**. C’est un planning réalisable, pas une preuve que personne ne peut faire mieux. [Planning et comparaison](../RESULTS-14-VERIFIED.md#ordonnancement-préemptif--3-instances).
- **Affectation quadratique tai256c** : la borne inférieure passe de **44 706 334 à 44 738 918** ; la meilleure solution réalisable citée coûte **44 759 294**. L’optimum reste compris entre les deux. [Preuve exacte](../quadratic-assignment/THREE-BRANCH-PROOF.md).

Une **construction vérifiée** montre qu’on atteint un score. Une **borne** indique qu’on ne peut pas dépasser un seuil dans un sens. Une **reproduction** vérifie un résultat déjà connu. **Soumis** signifie que le dossier a été transmis ; **homologué** demande une confirmation du registre. Les scores du dépôt sont comparés aux références datées des dossiers, pas à un classement en direct.
