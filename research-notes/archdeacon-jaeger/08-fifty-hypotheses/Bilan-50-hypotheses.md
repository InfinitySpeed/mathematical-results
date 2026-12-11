# Archdeacon–Jaeger : 50 hypothèses testées

**Verdict : la conjecture générale n’est pas résolue.** Les tests établissent 21 énoncés positifs, un énoncé avec un périmètre explicitement fini, et réfutent 28 énoncés à leur portée précisée. Ce ne sont ni 50 lemmes nouveaux ni un pourcentage d’une preuve générale. Les preuves calculatoires principales sont accompagnées d’un script de rejeu; le journal donne la sortie effective.

Le problème : dans tout graphe sans pont, trouver au plus cinq classes de circuits orientés telles que chaque arête soit empruntée exactement une fois dans chaque sens. Les énoncés ci-dessous traitent principalement des graphes cubiques. Voir [Mattiolo et al.](https://arxiv.org/abs/2510.19411) pour la formulation par racines et [Oum, §9.3](https://arxiv.org/abs/2607.16356v3) pour la distinction avec le double recouvrement ordinaire.

## Cycles et raccordements

`ab` désigne la racine `e_a−e_b`. Pour des racines sortantes `w_i`, poser `P_j=Σ_{i<j} w_i`. Il faut `Σw_i=0`. Les arêtes du cycle se reconstruisent à partir d'une seule racine; la condition est qu'il existe `z` avec `z+P_j` racine pour tous `j` (en inversant si besoin toutes les orientations). « Pur » signifie que le cycle est monochromatique dans l'un des deux passages.

1. **Prouvé.** Toute frontière équilibrée de triangle permet une extension pure. Les trois racines forment un triangle orienté sur trois couleurs; une quatrième sert de couleur commune.
2. **Vérifié exhaustivement.** Pour un carré, si les quatre sommes de racines adjacentes sont des racines, la frontière se relève : 240/240 mots de ce type, sur 1 860 mots équilibrés.
3. **Réfuté.** La condition des sommes adjacentes suffit à longueur arbitraire. À longueur 6, 840/3 600 réussissent; `01 12 01 20 12 20` échoue. À longueur 5, aucun des 240 mots qui satisfont le test ne se relève.
4. **Réfuté.** Utiliser seulement trois couleurs à la frontière assure le relèvement. Le carré `01 02 10 20` échoue.
5. **Réfuté.** Une annulation entre deux ports adjacents suffit à prolonger une solution du mot raccourci. `01 01 10 10` échoue, mais enlever un couple central donne `01 10`, dont les préfixes sont compatibles.
6. **Prouvé.** Si une frontière n'utilise qu'une paire non orientée de couleurs, elle se relève exactement quand les deux orientations alternent. Les préfixes se trouvent sur une droite et trois préfixes distincts ne peuvent pas devenir trois racines colinéaires de même norme.
7. **Réfuté.** Un relèvement quelconque peut toujours être rendu pur en gardant la frontière. Le carré `01 02 20 10` est relévable mais pas pur.
8. **Réfuté.** La compatibilité de chaque sous-ensemble de quatre préfixes suffit. Les cinq préfixes `e_i−e_0`, pour `i=0…4`, sont conjointement impossibles; en retirant `j`, la translation `e_0−e_j` rend les quatre autres racines.
9. **Prouvé par vérification finie exhaustive.** Cinq préfixes suffisent à certifier toute incompatibilité, quelle que soit la longueur du cycle. Dans une famille minimale impossible d'au moins six points, fixer un point à 0. Chacune d'au moins cinq autres contraintes aurait une racine témoin qui échoue uniquement pour elle. Parmi les 15 504 ensembles de cinq racines, aucun ne possède cette propriété pour les 130 déplacements non nuls de `R−R`. Deux formulations indépendantes ont donné le même seuil. Rejouer `replay.py`.
10. **Équivalence prouvée, construction testée.** Pour n'importe quel couplage parfait, fixer seulement les racines de ses arêtes et imposer pour chaque cycle complémentaire son équilibre et le test des préfixes. Les reconstructions des cycles sont ensuite indépendantes. Certificats reconstruits et vérifiés sur K4, K3,3, Petersen, prisme pentagonal et Heawood. L'existence d'une affectation de départ reste à prouver en général.

## Coupures et graphes presque bipartis

Les signatures sont des tuples de racines orientées sur les arêtes d'une coupure; une « fermeture » ajoute un petit graphe aux ports pour reconstituer un graphe cubique.

11. **Prouvé et énuméré.** Parmi 1 860 frontières équilibrées à quatre ports : 720 carrés dirigés (deux fermetures arborescentes, zéro annulation), 720 paires de digones avec une couleur commune (une fermeture, une annulation), 360 avec couleurs disjointes (zéro fermeture, une annulation), 60 digones identiques (zéro fermeture, deux annulations).
12. **Réfuté pour l'information abstraite.** Savoir que chacune des trois fermetures 2+2 est faisable de chaque côté ne suffit pas pour garantir une signature commune : les orbites de carrés et de digones partageant une couleur sont disjointes mais réalisent chaque type de fermeture. Pas de réalisation de ces ensembles exacts par deux graphes affirmée.
13. **Prouvé.** Une frontière équilibrée de longueur k≥3 se ferme par un arbre cubique si et seulement si le multigraphe de ses couleurs est connexe sur les couleurs utilisées et en utilise au moins trois. Dans un sens, recoller les triangles locaux le long de l'arbre donne un tour d'Euler. Dans l'autre, trianguler le polygone du tour d'Euler en éliminant une oreille dont les deux voisins ont des couleurs distinctes, en préservant au moins trois couleurs jusqu'au triangle.
14. **Prouvé.** La taille minimale d'une fermeture en forêt est k−2c sommets trivalents, c étant le maximum de cycles dirigés simples dans une décomposition de la frontière. Trianguler séparément ces cycles; chaque composante d'une forêt fournit un tour d'Euler, donc contient au moins un cycle de la décomposition.
15. **Prouvé.** Au plus deux arêtes monochromatiques pour une bipartition entraîne une coloration des arêtes à trois couleurs dans un cubique sans pont. S'il y a deux défauts, un par côté; les forcer dans un couplage parfait. Une obstruction de Hall sur les sommets restants se traduirait par une coupure d'une arête. Cas connu, retrouvé ici : théorème 2.2 de *Perfect-matching covers of cubic graphs with colouring defect 3*, https://naos-be.zcu.cz/server/api/core/bitstreams/05fedc8f-428a-4f4d-9950-f1d27eae8921/content#page=3.
16. **Prouvé.** Exactement trois défauts, dont deux incidents à un même sommet, entraîne aussi une coloration des arêtes à trois couleurs. Un couplage contenant le troisième défaut laisse les deux autres sur un seul cycle complémentaire; tous les cycles complémentaires sont pairs.
17. **Réfuté.** Trois défauts disjoints suffisent au même résultat. Petersen est un contre-exemple à la coloration des arêtes à trois couleurs, non au recouvrement à cinq.
18. **Prouvé.** Quatre défauts disjoints plus connexité cyclique par au moins six arêtes suffisent à la coloration des arêtes à trois couleurs. Forcer les quatre dans le couplage; Hall sinon expose une coupure d'au plus cinq arêtes entre deux rives cycliques.
19. **Prouvé.** Une pièce cubique bipartie connexe sans pont à quatre ports distincts peut donner la même racine aux deux ports d'une rive et l'opposée aux deux autres. Fermer par deux arêtes entre rives et les forcer dans un couplage par Hall; une obstruction impliquerait un pont de la pièce.
20. **Réfuté.** On peut retirer l'hypothèse de connexité cyclique du cas à quatre défauts. La 2-somme de deux Petersen le long d'une arête défectueuse dans chaque exemplaire présente quatre défauts disjoints et ne peut pas être colorée en trois couleurs.

## Flots modulaires

Le relèvement transforme un flot modulo 5 en racines signées. Pour le flot fixé, le système sur les signes locaux est calculé par propagation des milieux le long d'un arbre puis vérification des autres arêtes.

21. **Prouvé.** Tout flot modulo 5 non nul sur un cubique planaire se relève : intégrer le flot en potentiel sur les faces du dual planaire.
22. **Prouvé.** Dans un plongement orientable fixé, le relèvement existe exactement si tous les cycles du dual ont une période nulle pour le flot.
23. **Prouvé.** Sur un cubique connexe, connaître les classes de valeur absolue {±1} et {±2} fixe le flot à un signe global près : les seules configurations locales de classes sont 112 et 122, et elles fixent les signes relatifs aux trois ports.
24. **Réfuté.** L'ensemble des solutions en signes est affine sur F2. Le flot donné dans le vérificateur sur le cube a trois solutions normalisées : 0, 75, 120; 75 xor 120 = 51 est absent.
25. **Réfuté.** Si un flot est relévable, il se relève dans un plongement de genre minimal. Échelle de Möbius à dix sommets : ce flot n'a qu'un relèvement normalisé, de genre 2, alors que le graphe se plonge au genre 1.
26. **Réfuté.** Un nombre borné d'augmentations le long de cycles simples répare toujours un flot arbitraire. Assembler des pièces de Heawood par 2-sommes suivant un arbre subcubique; les ports internes sont incidents à un même sommet. Un cycle simple passe dans au plus deux pièces-feuilles. Avec L feuilles portant chacune l'obstruction, il faut au moins plafond(L/2) augmentations.
27. **Prouvé.** Multiplier les résidus par un scalaire non nul conserve la relévabilité : la multiplication relabellise la palette modulo 5.
28. **Prouvé.** Pour un flot fixé sur un cubique 3-connexe par sommets, aucun changement de deux signes seulement ne conserve le relèvement. Un cycle passant par un sommet modifié mais pas l'autre impose une nouvelle contribution non nulle.
29. **Prouvé.** Une arête d'un flot relévable peut prendre n'importe quelle racine qui se projette sur son résidu : utiliser une translation commune des cinq couleurs.
30. **Réfuté.** Le relèvement normalisé est unique sur Petersen. Pour les 240 flots non nuls, l'énumération des 512 masques normalisés trouve exactement deux choix de signes par flot.

## Couplages et facteurs 2

Pour rendre un facteur 2 monochromatique, orienter ses cycles, puis fusionner les étiquettes secondaires que chaque arête du couplage identifie. Il faut que le graphe quotient des étiquettes soit sans boucle et 4-coloriable.

31. **Réfuté.** Tout facteur 2 prescrit peut être une classe. K4 avec le facteur hamiltonien produit une boucle.
32. **Réfuté.** Dans tout snark de maille élevée, au moins un facteur 2 peut être une classe. Sur Petersen, les six couplages donnent des quotients avec boucle dans toutes les orientations, même avec palette illimitée.
33. **Réfuté.** Un quotient sans boucle est toujours 4-coloriable. Le cubique hamiltonien de maille 5 sur 20 sommets, cycle 0…19 et cordes (0,16),(1,5),(2,7),(3,13),(4,19),(6,10),(8,18),(9,14),(11,15),(12,17), produit K5.
34. **Réfuté.** Une palette de taille constante suffit dès que le quotient sans boucle est issu d'un cycle hamiltonien. Les plongements orientables à une face de K_(4r+1), fournis par le critère de Xuong (cotree étoile; composante restante paire), donnent des quotients de chromaticité non bornée. Source : https://www.sciencedirect.com/science/article/pii/0095895679900583
35. **Prouvé.** Tout facteur 2 d'un cubique biparti peut être une classe avec trois couleurs. Alterner deux couleurs des arêtes sur chaque cycle et utiliser la troisième sur le couplage, puis assigner les racines du triangle dans le sens de la bipartition.
36. **Réfuté.** Le choix relatif des orientations de cycles du facteur peut être ignoré. Le prisme triangulaire donne un quotient triangle ou un quotient avec boucle suivant ces orientations.
37. **Prouvé.** Pour le Petersen généralisé G(n,k), pgcd(n,k)=1, les deux rails peuvent former une classe si et seulement si pgcd(n,1+k)>1 ou pgcd(n,1−k)>1. Le quotient d'un choix d'orientation est le cycle sur les classes de congruence correspondantes.
38. **Réfuté.** La planarité assure qu'au moins un facteur 2 peut être une classe. Sur le dodécaèdre, les 36 couplages (30 cycles hamiltoniens, 6 de type 5+5+10) produisent tous une boucle quelle que soit l'orientation.
39. **Prouvé.** Le facteur naturel des snarks fleurs impairs J_n donne une classe d'un recouvrement orientable à cinq couleurs pour tout n impair ≥5. Son quotient est une roue. Formule explicite rejouée indépendamment pour les 49 ordres J5 à J101; ce contrôle n'est pas la preuve du cas général.
40. **Réfuté.** La planarité du quotient sans boucle est nécessaire. Un cycle hamiltonien obtenu à partir du plongement à une face de K3,3 donne précisément ce quotient, qui est 2-coloriable : trois couleurs au total.

## Plongements et orientation

Dans les graphes cubiques, un recouvrement orientable décrit un ordre autour de chaque sommet. Les couleurs décrivent alors une coloration des faces du plongement, deux faces partageant une arête devant être différentes.

41. **Prouvé.** L'existence d'un recouvrement orientable à cinq couleurs équivaut à l'existence d'un plongement orientable dont le dual est sans boucle et 5-coloriable.
42. **Réfuté.** Un dual sans boucle peut permettre une face non simple dans le cubique. Les trois coins d'un sommet sont adjacents deux à deux; si une face visite deux coins, l'arête entre eux devient une boucle du dual.
43. **Réfuté.** Chercher au genre minimal suffit. Heawood a genre ordinaire 1 et genre minimal compatible avec cinq couleurs 2. Par recollement à trois arêtes, l'écart est ≥(n−2)/12 dans une famille infinie; preuve ci-dessous.
44. **Réfuté.** Tout plongement de genre minimal est sans boucle dans le dual. Sur K3,3, 36 des 40 rotations de genre 1 ont des boucles.
45. **Réfuté.** Tout dual sans boucle est 5-coloriable. Au genre 1, le dual sans boucle de Heawood est K7.
46. **Réfuté.** On peut exiger un dual simple. Dans les 40 rotations sans boucle de Petersen, le dual contient des arêtes parallèles et se réduit à K5.
47. **Réfuté.** On peut exiger un genre pair. Les 40 rotations sans boucle de Petersen sont toutes de genre 1.
48. **Réfuté.** Inverser un seul sommet permet de passer entre plongements valides. Une inversion fusionne ses trois faces et crée des boucles; une preuve valable sur tout cubique.
49. **Réfuté.** Autoriser deux inversions permet de changer de genre en conservant la validité aux extrémités. L'état intermédiaire est à une inversion des deux extrémités et a genre supérieur d'une unité à chacune.
50. **Réfuté.** Deux sommets rencontrant le même triplet de faces, dans des ordres inverses, suffisent à garantir une double inversion valide. Sur K3,3, partir des ordres lexicographiques, inverser les sommets 0 et 3 : le dual contient alors deux boucles.

## Preuve du piège du genre minimal

Sur Heawood, un plongement torique avec dual sans boucle a sept faces toutes simples, toutes de longueur six : Euler donne sept faces, la maille est six, et la longueur totale vaut 42. Dans le modèle du plan de Fano, deux hexagones qui auraient deux points communs partageraient leur chemin de longueur deux par l'unique droite incidente à ces deux points. Ils occuperaient alors le même coin d'un sommet cubique, ce qui est impossible. Deux faces ne partagent donc au plus qu'un point, puis au plus une arête, car deux arêtes au même sommet seraient à nouveau le même coin. Le dual est donc K7 (21 arêtes réparties sur sept sommets distincts sans parallèles), et ne se colore pas en cinq couleurs. Rejeu : on fournit aussi cinq cycles faciaux orientés explicites qui certifient le genre 2 et sept cycles qui certifient un plongement torique.

Notons g5 le plus petit genre d'un plongement dual 5-coloriable. Couper un graphe cubique le long d'une coupure séparant deux graphes connexes en trois arêtes : les trois racines de la coupure forment un triangle. Chaque couleur de ce triangle traverse la coupure exactement deux fois, dans des sens opposés, avec précisément un circuit traversant. Reconstituer chaque côté par un sommet de fermeture découpe ces trois circuits en deux; tous les autres sont inchangés. Si F, F1, F2 sont les nombres de faces, F=F1+F2−3. Avec n=n1+n2−2, Euler donne l'addition exacte des genres. Réciproquement, recoller les deux plongements optimaux après ajustement commun des couleurs et, si nécessaire, renversement global d'un côté, réalise cette somme. Une chaîne de k pièces Heawood a donc g5=2k et genre ordinaire au plus k, pour n=12k+2.

## Construction supplémentaire : colliers de griffes permutées

Indépendamment du facteur 2 imposé des snarks fleurs, on peut construire un recouvrement orientable pour tout collier de n≥3 griffes (étoiles à trois branches), où chaque joint relie bijectivement les trois extrémités d'une griffe à celles de la suivante. Réindexer les branches pour ne garder qu'une permutation au joint de fermeture. Un état est un triplet des racines des trois arêtes de joint dirigées vers l'avant du collier. Les triplets consécutifs doivent avoir même somme et leurs trois différences coordonnées doivent être non nulles et appartenir aux racines. Ces différences sont les trois branches de la griffe; égalité des sommes les équilibre au centre. Les marches suivantes (notation ab=e_a−e_b) suffisent pour les trois classes de permutations et les deux parités :

| Permutation | Parité | Marche d'états |
|---|---|---|
| identité | paire | 01,12,20 / 02,10,21 / 01,12,20 |
| identité | impaire | 01,02,03 / 02,03,01 / 03,01,02 / 01,02,03 |
| transposition | paire | 01,01,12 / 21,02,02 / 01,12,01 |
| transposition | impaire | 01,01,12 / 31,03,02 / 41,02,04 / 01,12,01 |
| 3-cycle | paire | 01,01,12 / 21,02,02 / 01,12,01 |
| 3-cycle | impaire | 01,02,03 / 02,03,01 |

Chaque paire de parenthèses d'extension « aller puis retour » allonge la marche de deux sans changer la fermeture. Ces six petits certificats ont été vérifiés indépendamment. Nouveauté dans la littérature non établie; notamment, l'existence d'une coloration ordinaire de Petersen n'implique pas automatiquement l'orientation du recouvrement obtenu par tiré-en-arrière. Pour une coloration donnée, l'orientation du tiré-en-arrière est possible exactement lorsque les arêtes dont les deux sommets ont le même sommet-image forment une coupure (parité paire sur tout cycle). Exemple : la coloration de K4 sur une seule étoile de Petersen met toutes ses arêtes dans cet ensemble, et ses triangles font échouer ce tiré-en-arrière spécifique. Voir la distinction avec les colorations fortes dans [Ulyanov, §2.4](https://arxiv.org/html/2501.05348v3#S2.SS4).

## Où la preuve s’arrête

L'assemblage est exact une fois les signatures choisies, mais le fait que chaque pièce possède des bonnes signatures n'en garantit aucune en commun. Les contre-exemples de ce lot écartent trois raccourcis : imposer un flot quelconque et le réparer par un nombre constant de mouvements, choisir d'avance un facteur monochromatique, et se limiter aux plongements proches du genre minimal. Une cible utile est un lemme d'extension qui garantisse une signature commune et préserve une propriété assez forte sous recollement; le critère à cinq préfixes permet de calculer précisément l'échec sur une pièce cyclique, pas d'assurer à lui seul l'existence de la bonne signature globale.

