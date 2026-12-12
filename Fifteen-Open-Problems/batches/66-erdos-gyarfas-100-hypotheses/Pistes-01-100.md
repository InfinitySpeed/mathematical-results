**100 hypothèses pour fermer Erdős–Gyárfás**, pas pour ajouter 100 petits résultats. Chaque ligne propose un mécanisme qui, s’il est établi dans la portée indiquée, donne une preuve générale. **Elles ne sont ni prouvées ni toutes testées.** Pour certaines, chercher pourquoi elles échouent est le premier test utile.

Je note **G** un hypothétique plus petit contre-exemple, choisi ensuite avec le moins d’arêtes. **ℓ** compte ses sommets de degré 3, **h** ceux de degré ≥4. [Nos preuves](https://github.com/InfinitySpeed/mathematical-results/blob/6e35aca977e452a11f2e27fee5607ba02fcc7bbe/Fifteen-Open-Problems/batches/65-erdos-gyarfas-pathwidth-five/PROOF.md) imposent une largeur de chemin ≥6 et ℓ−2h≥7. [Ducoffe–Dumitru](https://arxiv.org/abs/2609.28594) vérifient tous les graphes jusqu’à 40 sommets. Deux garde-fous : viser **une longueur qui grandit avec la taille du graphe**, pas un plafond universel comme 32 ; et ne jamais confondre une marche fermée avec un cycle simple.

### 1–10 · Contredire les restrictions déjà prouvées

1. **Compter les sommets dans l’autre sens.** La minimalité impose ℓ≤2h+6, par un comptage des chaînes de degré 3. Contradiction immédiate.
2. **Forcer une petite largeur.** Une décomposition des composantes de degré 3 et de leurs attaches donne une largeur de chemin ≤5 pour G.
3. **Faire payer chaque embranchement.** Tout branchement supplémentaire de la décomposition de G force soit un cycle dyadique, soit une réduction ; la décomposition restante devient un chemin de largeur ≤5.
4. **Census adaptatif borné en théorie.** Toute obstruction de largeur 6 ou plus contient un morceau réductible détectable au bord ; le retirer jusqu’à atteindre le cas déjà prouvé.
5. **Borne d’ordre par déficit.** Démontrer que les contraintes sur ℓ−2h, les attaches et leur espacement forcent |V(G)|≤40, même lorsque h varie.
6. **Éliminer le noyau non cubique.** Les sommets de haut degré forcent une réduction sauf si G est cubique ; dans ce dernier cas, une décomposition par couplage force un cycle dyadique.
7. **Éliminer le noyau non biparti.** Un plus court cycle impair dans G force une réduction vers un contre-exemple biparti plus petit ; une seconde réduction par demi-carré exclut aussi le noyau biparti.
8. **Fermer les deux formes de connexité.** Au point d’articulation, réduire l’une des deux moitiés ; sans articulation, exploiter des chemins alternatifs pour fermer un cycle dyadique.
9. **Faire converger deux bornes de largeur.** Trouver une borne supérieure sur la largeur en fonction du déficit et une borne inférieure incompatible, plutôt que pousser les tableaux à largeur 6, 7, etc.
10. **Recoller les cas limites.** Classer conjointement les graphes proches des deux bornes structurelles, puis montrer que s’éloigner de ces limites dans n’importe quelle direction crée un morceau réductible.

### 11–20 · Réduire sans créer de faux cycles

11. **Subdivision dyadique.** G contient toujours une subdivision uniforme, de longueur 2ᵏ par arête et k≥1, d’un plus petit graphe de degré minimal 3. Tout cycle de ce graphe se relève avec sa longueur multipliée par 2ᵏ.
12. **Catalogue universel de pôles.** Trouver un ensemble fini de pièces à bord dont au moins une apparaît dans tout G et dont chaque remplacement conserve l’absence de cycles dyadiques.
13. **Réduction par deux attaches.** Une pièce attachée par deux sommets admet un remplacement plus petit conservant les longueurs pertinentes ; prouver que supprimer ces pièces laisse un noyau qui possède déjà un cycle dyadique.
14. **Réduction par trois attaches.** Chaque noyau non réduit expose une interface à trois sommets sur laquelle on peut raccourcir une pièce sans créer un cycle dyadique artificiel.
15. **Compression des chemins de degré 2.** Après suppression d’un sommet choisi, comprimer ses chaînes avec leurs longueurs exactes ; montrer que le graphe pondéré résultant force une longueur dyadique dans G.
16. **Contrat de réduction par parité.** Trouver une contraction inévitable dont tous les nouveaux cycles utilisent un chemin impair ; ils ne peuvent donc pas être dyadiques.
17. **Remplacement dépendant de l’extérieur.** À défaut d’une pièce universelle, montrer que les chemins réellement présents à l’extérieur laissent toujours au moins un remplacement sûr.
18. **Réduction simultanée.** Deux pièces incompatibles avec une réduction isolée peuvent toujours être remplacées ensemble, chaque côté neutralisant les longueurs dangereuses de l’autre.
19. **Réduction à échelle variable.** Trouver, selon G, un entier k et une suppression dont tous les cycles pairs se relèvent avec facteur 2ᵏ, sans collision de sommets.
20. **Deux formes normales.** Construire deux transformations sûres et prouver que tout graphe irréductible pour les deux contient explicitement un cycle dyadique.

### 21–30 · Obtenir une structure inévitable

21. **Décharge locale.** Concevoir des règles qui obligent un sommet à recevoir une charge impossible, sauf si l’une des configurations réductibles apparaît.
22. **Décharge à plusieurs échelles.** Si aucune obstruction locale n’apparaît, transférer la charge vers des blocs de plus en plus grands jusqu’à une contradiction globale.
23. **Optimiser les attaches.** Montrer que toute disposition des sommets de degré 3 qui échappe à ℓ≤2h+6 possède un cycle dyadique ou admet un échange réducteur.
24. **Composantes induites par les degrés 3.** Prouver que toute composante doit être soit courte et réductible, soit longue et assez ramifiée pour forcer un cycle via ses attaches.
25. **Graphe auxiliaire à arêtes étiquetées.** Ajouter à l’auxiliaire actuel les trajets passant par deux sommets de degré 3, puis montrer qu’un noyau de degré ≥3 se relève à une échelle dyadique commune.
26. **Rotation des voisinages.** Tout G autorise un échange préservant les degrés et réduisant un invariant bien fondé, sans introduire de cycle dyadique.
27. **Densité des jonctions.** Les jonctions trop proches donnent un cycle court ; les jonctions trop espacées obligent à répéter un motif réductible. Rendre ces deux régimes exhaustifs.
28. **Frontière de petits ensembles.** Prouver que chaque G contient un petit sous-ensemble avec une frontière qui permet de le supprimer ou de trouver un cycle dyadique en son sein.
29. **Structure des blocs longs.** Après élimination des pièces locales, montrer que tout bloc restant se décompose en bandes de largeur bornée dont la fermeture force un cycle.
30. **Ambiguïté des attaches.** Deux raccordements réalisant les mêmes degrés doivent soit être équivalents, soit fournir deux chemins dont la réunion est un cycle dyadique.

### 31–40 · Forcer une longueur exacte parmi des cycles simples

31. **Intervalle de longueurs.** Trouver dans tout G un intervalle [a,2a] de longueurs de cycles, ou un intervalle pair de même portée. Il contient une puissance de deux.
32. **Deux chemins par sommets de rupture.** Trouver deux sommets et des chemins dont les paires intérieurement disjointes réalisent des sommes couvrant une puissance de deux.
33. **Choix binaires indépendants.** Construire un cycle avec assez de détours disjoints pour que les sommes de leurs gains successifs atteignent exactement 2ᵏ.
34. **Trois branches et choix de base.** Dans un réseau de chemins à deux terminaux, permettre de faire varier les deux branches utilisées ; prouver qu’une somme réalisable est dyadique.
35. **Intervalles à trous maîtrisés.** Prouver que si une longueur dyadique manque dans un intervalle de cycles, les chemins responsables de ce trou donnent un cycle dyadique ailleurs dans G.
36. **Progressions de pas puissance de deux.** Réunir des progressions de longueurs dont le terme de départ et le pas ont les bonnes divisibilités et dont l’une franchit la puissance suivante.
37. **Éventail de cycles partageant un segment.** Deux cycles d’un même éventail laissent, après retrait du segment commun, un cycle simple de longueur dyadique.
38. **Croiser le cycle le plus court et le plus long.** Une suite d’échanges entre les deux produit des longueurs qui ne peuvent pas sauter toutes les puissances de deux.
39. **Découper sur un plus long chemin.** Les cordes et retours depuis l’extérieur imposent un intervalle fermé de sommes de chemins sans recouvrement intérieur.
40. **Échelles doubles sur une seule branche.** Une construction emboîtée fournit à chaque étape soit une longueur dyadique, soit un système de chemins utilisable à une échelle supérieure ; l’échelle ne peut pas dépasser |V(G)|.

### 41–50 · Dichotomie expansion / séparateurs

41. **Grand séparateur ou grande expansion.** Une classe d’expanseurs à définir force des longueurs dyadiques ; le régime complémentaire fournit toujours une réduction par séparateur.
42. **Fenêtres de croissance BFS.** Toute croissance trop rapide ou trop lente autour d’un sommet donne respectivement deux retours indépendants ou une pièce réductible.
43. **Deux boules qui se rencontrent plusieurs fois.** Le premier recouvrement entre deux boules d’un graphe minimal fournit des raccordements assez variés pour fermer un cycle de longueur cible.
44. **Découpage par niveaux de distance.** Un niveau de faible expansion permet une réduction ; sans tel niveau, deux trajets de longueurs complémentaires se rejoignent.
45. **Découpage par petits séparateurs équilibrés.** Un séparateur de petite taille permet de recombiner les deux côtés ; s’il n’en existe aucun, la forte connexité donne un réseau de détours disjoints.
46. **Extraction d’un cycle à nombreux leviers.** Une forte expansion impose assez de raccourcis disjoints sur un même cycle ; une faible expansion force le retour à la largeur ≤5.
47. **Grands mineurs utilisables.** Un grand modèle de grille ou de mur avec contrôle des longueurs de ses branches donne un cycle dyadique ; l’absence de tels modèles donne une borne de largeur exploitable.
48. **Séparateurs à chemins multiples.** Une petite coupe à spectre pauvre est réductible ; une interface à spectre riche force un raccordement de longueur dyadique entre les côtés.
49. **Croissance des profils.** Si les profils de chemins aux frontières sont trop peu nombreux, deux états égaux permettent une réduction ; s’ils sont trop nombreux, ils forcent la somme cible.
50. **Grand diamètre contre petit diamètre relatif.** Trouver un argument uniforme : le premier cas fournit des zones répétées réductibles, le second assez de chemins courts indépendants pour imposer un cycle dyadique.

Voici les **50 suivantes**. Même règle : pas de petite avancée isolée. Quand une piste commence par une classe spéciale, elle doit aussi traiter le cas où G n’appartient pas à cette classe.

### 51–60 · Couplages, cycles et séparations cubiques

51. **Couplage couvrant essentiel.** Trouver dans G une structure couvrante analogue à un couplage parfait : ses cycles et les liens entre eux donnent soit une longueur dyadique, soit une réduction pour chaque sommet non couvert.
52. **Choisir le couplage, pas le subir.** Dans le noyau cubique, choisir un couplage dont les cycles complémentaires admettent des bascules de longueurs indépendantes ; réduire les sommets de haut degré de manière à préserver cette construction.
53. **Bascule sur deux cycles.** Deux cycles complémentaires reliés par suffisamment d’arêtes admettent une fusion de longueur dyadique ; si aucun couple ne convient, le graphe des raccordements fournit une réduction.
54. **Cycle dominant.** Prouver que G admet un cycle qui touche toutes les arêtes, ou se réduit s’il n’en a pas ; les détours hors cycle fournissent alors la longueur manquante.
55. **Deux facteurs complémentaires.** Trouver deux décompositions en cycles dont les intersections forcent une fermeture dyadique, plutôt qu’exiger qu’une seule décomposition soit bonne.
56. **Boucles du quotient.** Contracter les cycles d’un facteur en sommets ; montrer que le quotient contient toujours un cycle relevable avec la bonne longueur exacte, ou un bloc qu’on peut supprimer.
57. **Décomposition en pièces fortement connexes.** Éliminer les petites coupes par recollement, puis prouver qu’une forte connexité cyclique oblige à disposer de détours disjoints de longueurs complémentaires.
58. **Ouvrir chaque cycle impair.** Choisir une arête à supprimer sur chaque cycle impair d’un facteur ; soit une sélection permet le passage à un noyau biparti plus petit, soit le conflit entre sélections donne un cycle dyadique.
59. **Construire des oreilles puis les réordonner.** Ajouter au graphe des chemins reliant deux sommets déjà présents ; prouver qu’un ordre convenable fait apparaître la longueur cible avant la dernière insertion.
60. **Sommes de deux décompositions.** Comparer une décomposition par couplage et une décomposition par coupes ; leur incompatibilité force une pièce réductible ou un cycle, y compris dans le noyau non cubique.

### 61–70 · Bipartition, parité, demi-carrés

61. **Bipartition maximale.** Dans une coupe qui maximise les arêtes traversantes, prouver que le sous-graphe biparti contient un noyau de degré ≥3, ou que les arêtes non traversantes donnent directement un cycle dyadique. Traiter le noyau par réduction d’échelle.
62. **Noyau à trois voisins distincts.** Dans le modèle biparti, sélectionner des sommets et des relais de façon à obtenir un plus petit graphe de degré ≥3 dont les cycles se relèvent deux fois plus longs ; prouver que l’échec de la sélection force déjà un cycle.
63. **Deux défauts réparables.** Renforcer la réduction qui autorise un sommet de degré 2 : montrer qu’on peut toujours obtenir deux défauts dont la fusion ne crée que des cycles impairs, puis ramener chaque G à ce cadre.
64. **Sélection linéaire locale.** Associer aux jonctions des sous-espaces binaires de poids minimal 3 ; prouver que le système fournit toujours une réduction dyadique ou que son défaut de rang produit un cycle explicite. À comparer à la [réduction linéaire du §7](https://hexagonmath.org/pdf/2612.01080v1).
65. **Rangs des deux côtés.** Si une orientation de la bipartition manque de variables, échanger les côtés ; prouver que l’échec aux deux orientations est incompatible avec les contraintes de G.
66. **Choisir des relais séparés.** Dans le demi-carré coloré, forcer un cycle de longueur 2ᵏ qui ne réemploie aucune couleur, puis montrer que tout G se réduit à ce modèle ou se résout autrement.
67. **Recolorer pour libérer un cycle.** Un cycle du demi-carré ayant une couleur répétée admet un échange local qui enlève une répétition sans changer sa longueur, ou révèle un cycle dyadique ailleurs.
68. **Des défauts impairs qui s’annulent.** Représenter les arêtes responsables de la non-bipartition comme des défauts de parité ; les annuler deux par deux sans ajouter de cycle dyadique artificiel.
69. **Revêtement biparti avec descente.** Prouver que le double revêtement possède un cycle dyadique dont la projection reste simple, ou dont on peut extraire un cycle dyadique simple dans G.
70. **Double revêtement à plusieurs échelles.** Choisir un revêtement selon G pour que les collisions lors de la projection soient elles-mêmes organisées par un facteur 2 ; prouver que la descente finit sur un cycle simple.

### 71–80 · Algèbre qui ne perd pas la simplicité des cycles

71. **Coefficient donné par un déterminant.** Trouver un coefficient de degré 2ᵏ qui détecte un seul cycle simple, plutôt qu’une union de cycles ; prouver qu’au moins un tel coefficient est non nul pour tout G.
72. **Annulation des marches répétées.** Construire une involution qui annule exactement les marches passant deux fois par un sommet, et laisse un terme dyadique non annulé.
73. **Matrice des trajets sans demi-tour.** Extraire des traces de ses puissances une contribution de longueur dyadique provenant d’un cycle simple ; traiter explicitement les marches primitives qui se recoupent.
74. **Isoler par poids indépendants.** Ajouter des poids formels aux sommets pour écarter les répétitions ; montrer qu’une identité matricielle force un monôme simple de degré 2ᵏ.
75. **Produit extérieur avec contrainte de longueur.** Encoder le passage par des sommets distincts en algèbre extérieure ; démontrer une identité de non-annulation qui tient pour toute taille de G.
76. **Cycle minimal dans une classe d’homologie.** Choisir une classe dont un représentant minimal est un seul cycle et dont la longueur doit être une puissance de deux.
77. **Parité des cycles après suppression.** Comptabiliser modulo 2 les cycles dyadiques qui évitent un sommet ou une arête. Prouver qu’une de ces signatures est toujours non nulle, même si le nombre total de cycles est pair.
78. **Recoller des identités sur les séparateurs.** Une identité algébrique locale certifie la fermeture de certains profils ; démontrer sa stabilité par recollement et que tout G se décompose en profils couverts.
79. **Polynôme d’indépendance des détours.** Encoder les détours mutuellement disjoints sur un cycle ; prouver qu’une somme de poids égale à la longueur cible apparaît dans le polynôme d’un cycle de G.
80. **Élimination des collisions par congruences.** Faire circuler une longueur modulo 2ᵏ, mais utiliser des contraintes supplémentaires qui obligent le parcours obtenu à rester simple et de longueur exactement 2ᵏ.

### 81–90 · Prouver une borne qui suit la taille du graphe

81. **Du cycle le plus court à une puissance.** Prouver que tout graphe a un cycle dyadique de longueur au plus une fonction explicite de la longueur de son plus court cycle, sans fixer cette fonction à une constante.
82. **Puissance proche de la longueur d’un cycle pair.** Montrer qu’un plus court cycle pair admet des modifications disjointes atteignant la puissance suivante, ou qu’une autre région fournit une puissance plus petite.
83. **Moins de cycles non dyadiques possibles.** Établir une borne extrémale sur les graphes qui évitent toutes les puissances ≤n : ils ne peuvent pas avoir de sous-graphe de degré minimal 3.
84. **Seuil de densité héréditaire.** Prouver que dans tout graphe sans cycle dyadique, chaque sous-graphe non vide possède un sommet de degré ≤2 ; exploiter les sous-graphes, plutôt qu’une seule moyenne de degré.
85. **Densité conditionnée aux cycles manquants.** Interdire successivement 4, 8, 16, etc. et démontrer une perte de structure à chaque étape jusqu’à rendre le degré minimal 3 impossible.
86. **Obstructions minimales qui décroissent.** Pour une obstruction évitant les puissances jusqu’à 2ᵏ, fabriquer une plus petite obstruction évitant celles jusqu’à 2ᵏ⁻¹, assez petite pour que la descente atteigne un cas fermé.
87. **Familles critiques paramétrées.** Montrer que toute obstruction à profondeur k relève d’une liste structurelle générée par récurrence, puis prouver que chacune contient déjà le cycle suivant ou se réduit.
88. **Espacement des attaches contre ordre minimal.** Prouver que les distances exigées par l’absence des k premières longueurs font croître |V(G)| plus vite que la borne imposée par la minimalité.
89. **Incompatibilité à la dernière échelle.** Démontrer que l’absence de toutes les puissances ≤2ᵏ force une structure dont la taille est au moins 2ᵏ⁺¹, et itérer jusqu’à la plus grande puissance ≤|V(G)|.
90. **Une puissance forcément sous un seuil calculable.** Trouver un seuil dépendant de l’expansion, de la largeur ou de la dispersion des degrés, et démontrer qu’il est toujours atteint dans G, sans supposer de borne uniforme.

### 91–100 · Transformer le calcul en preuve générale

91. **Représentants à frontières réutilisables.** Réduire les profils exacts à des représentants dominants qui suffisent à toute largeur ; prouver que le catalogue de réduction obtenu couvre tout G.
92. **Recherche de règles puis preuve d’inévitabilité.** Extraire des réductions à partir des cas les plus résistants, puis prouver qu’un G de taille arbitraire doit contenir au moins une des règles extraites.
93. **Spectres de chemins compressés avec preuve.** Trouver un résumé fini des longueurs pertinentes qui demeure exact au recollement, quelle que soit la taille ; vérifier une fois pour toutes qu’un état d’échec est impossible.
94. **Automate sur arbres de décomposition.** Étendre la preuve par largeur de chemin aux décompositions ramifiées ; prouver ensuite qu’un graphe minimal possède toujours une décomposition couverte.
95. **Pompage avec descente.** Quand deux frontières sont équivalentes, enlever la portion intermédiaire sans créer de faux cycles dyadiques ; démontrer qu’une telle répétition est inévitable dans tout G.
96. **Certificat d’absence impossible.** Définir les informations qu’un graphe sans cycle dyadique doit exhiber à chaque échelle, puis prouver que ces certificats deviennent incompatibles lorsque le degré minimal est 3.
97. **Extraction automatique d’un invariant.** Chercher une quantité qui décroît strictement sous chaque réduction valide ; prouver formellement que la couverture de ces réductions est exhaustive.
98. **Vérifier l’obstruction abstraite, pas les graphes.** Recoder toute obstruction comme un jeu de contraintes de bord avec symétries ; montrer que le système abstrait, indépendant de l’ordre, est contradictoire.
99. **Recoller deux preuves incomplètes.** Prouver que chaque échec d’une preuve par longueurs entraîne exactement une configuration réductible par la preuve structurelle. L’objectif est que les deux angles morts ne se croisent jamais.
100. **Propriété plus forte qui survit à la réduction.** Trouver un énoncé inductif sur des graphes avec attaches ou défauts : il doit survivre au découpage et, sans défaut, impliquer un cycle dyadique. Établir une réduction pour chaque obstruction minimale à cet énoncé.

**Mon pari : 12 + 21 + 99.** D’abord trouver des pièces qu’on sait réellement enlever sans inventer de cycle. Ensuite prouver qu’un contre-exemple doit en contenir une, ou que le seul moyen de les éviter force déjà un cycle dyadique. C’est le morceau qui manque pour passer de notre preuve à largeur 5 à une preuve pour tous les graphes.
