# Lot de recherche Erdős–Gyárfás : résultats et relecture

Ce dossier reprend les 100 pistes proposées et fournit un compte rendu numéroté pour chacune. Une piste peut être traitée par un lemme, réfutée dans une version précise, explorée dans un sous-cas, ou rester non testée. Les vérifications de variantes proches ne sont pas 100 découvertes indépendantes. Les contre-exemples aux méthodes ne sont pas des contre-exemples à Erdős–Gyárfás. La conjecture n’est pas résolue.

## Résultat principal
Pour un plus petit contre-exemple, la différence entre le nombre de sommets de degré trois et deux fois celui des sommets de degré supérieur est au moins 8, contre 7 dans notre preuve précédente. À partir de 16 sommets de degré supérieur, la borne passe de 9 à 10 ; à partir de 21, elle passe à 11. À l’égalité 8, le graphe serait biconnexe, tous les sommets de degré supérieur auraient degré exactement 4 et les seules tailles possibles sont 41, 44, 47, 50, 53. Un census exact des 2 060 graphes auxiliaires possibles ramène la largeur de chemin dans cette couche de 35 à au plus 24. Ces restrictions ne ferment aucune de ces tailles pour des graphes arbitraires. Voir la preuve et les deux relectures indépendantes dans le dossier `structure`.

## Ce qui a surtout changé dans les autres pistes
- Un résumé fini qui serait exact pour toutes les puissances de deux et pour des pièces arbitraires est impossible, déjà pour des chemins. Un résumé à frontière avec horizon fixé et information d’intersection conservée est exact.
- Les cycles issus d’un arbre BFS, d’un couplage donné ou d’une contraction ne suffisent pas en général. Les témoins montrent où ces raccourcis échouent sans dire que la conjecture est fausse.
- Une réduction bipartite renforcée répare plusieurs défauts de parité avec des contraintes locales ; le témoin exact active réellement la réparation sur deux lignes. Il s’agit d’un critère suffisant, pas d’une couverture générale.

## Dossiers et lecture
- `Pistes-01-100.md` : formulations initiales, en français.
- `Bilan-01-10.md`, `Bilan-11-30.md`, `Bilan-31-50.md`, `Bilan-51-70.md`, `Bilan-71-90.md`, `Bilan-91-100.md` : preuves, témoins, verdicts et scripts (en anglais, certains scripts inclus dans les fichiers).
- `structure/` : preuve principale, énumérateurs et vérifications.
- `Biparti-deux-défauts.md` : témoin supplémentaire.

Le lot est une étude de recherche, pas une publication évaluée et pas une revendication d’antériorité.
