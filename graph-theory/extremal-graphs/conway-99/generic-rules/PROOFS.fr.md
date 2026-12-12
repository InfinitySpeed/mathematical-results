# Conway 99 : 13 règles vérifiées avant de construire le solveur

**Bilan.** Treize filtres de géométrie, de comptage ou de spectre, sans supposer un nombre total de grilles. Ils s'appliquent dès que leur configuration de départ est présente. Un rejet est définitif dans la portée indiquée ; un test passé ne garantit pas que la configuration s'étend à 99 sommets. La borne globale reste **117** et aucun mini-solveur Conway n'a été lancé.

Une **grille** est le graphe des cases du carré 3 × 3, où deux cases sont voisines si elles ont même ligne ou même colonne. Une **ligne** est un triangle du graphe ; son **degré de grille** est le nombre de grilles qui la contiennent. Une ligne **saturée** (rouge) est de degré six. Un **prisme** est constitué de deux triangles disjoints et de trois arêtes qui les relient selon un appariement. Les arêtes entre ces deux triangles sont dites « de liaison ».

## Prismes

### 1. Un prisme hors grille doit avoir un noyau de neuf sommets sans arête rouge

**Rejet.** Écarter un prisme hors grille si l'une de ses neuf arêtes est rouge, ou si, parmi les trois pointes des arêtes de liaison, il y a exactement deux arêtes. Écarter aussi le cas où l'unique arête entre les pointes restantes est rouge.

**Preuve.** Toute arête du prisme est sur un carré latéral. Un carré portant une arête rouge se trouve dans une grille. Dans cette grille, les pointes des deux arêtes opposées des triangles de base sont déterminées par unicité du triangle sur une arête. Elles complètent le prisme, qui serait alors dans la grille. Les trois arêtes de liaison ont trois pointes distinctes. Une pointe ne peut toucher que son propre couple de sommets des bases : sinon une paire non adjacente entre les deux bases aurait un troisième voisin commun. Les neuf sommets forment donc une grille dont seules des arêtes entre pointes peuvent manquer. Deux arêtes entre pointes donneraient une grille privée d'une seule arête, configuration interdite par l'argument spectral de Davis. Trois donnent la grille entière. Enfin, si la seule arête entre pointes est rouge, les deux carrés qui l'utilisent, l'un avec la première base et l'autre avec la seconde, forcent sa pointe à être adjacente aux deux sommets de la troisième liaison. Elle doit donc être la troisième pointe, ce qui contredit l'unicité de l'arête entre pointes.

### 2. Un noyau de prisme hors grille impose des quotas précis aux 90 autres sommets

**Rejet.** Si deux pointes sont reliées, deux sommets extérieurs ayant chacun trois voisins dans le noyau sont déjà impossibles. Plus généralement, si k vaut 0 ou 1 selon le nombre d'arêtes entre les pointes et que N_j compte les sommets extérieurs ayant j voisins dans le noyau, alors aucun j ne dépasse 3, N₂+3N₃=18−5k et N₀=12−3k−N₃.

**Preuve.** Un extérieur voit au plus un sommet des bases au total : les paires entre ces bases ont déjà tous leurs voisins communs. S'il voit un sommet de liaison i et une pointe j, alors i≠j et les pointes i,j ne sont pas reliées ; sinon leur quota de voisins communs est déjà plein. Les paires pointe–pointe demandent 6−k témoins extérieurs et les paires base–pointe en demandent 12−4k, d'où l'identité des paires. Celle des sommets de degré zéro suit du nombre 96−2k d'arêtes du noyau vers l'extérieur. Si k=1, tout triple de voisins extérieur doit contenir les deux pointes reliées ; cette arête ne peut avoir qu'un témoin de triangle.

### 3. Deux triangles ne peuvent partager qu'un petit nombre de partenaires prismatiques

**Rejet.** Pour deux triangles qui se touchent, aucun partenaire commun. Pour deux triangles disjoints avec respectivement 0, 1, 2 ou 3 arêtes de liaison, les plafonds sont **3, 1, 0, 1**. Dans le dernier cas, l'unique partenaire, s'il existe, complète une grille.

**Preuve.** Autour d'un triangle T, les 36 voisins extérieurs se répartissent en trois classes de douze selon leur unique voisin dans T. Chaque classe est un appariement et, entre deux classes, les arêtes forment aussi un appariement. Deux partenaires de T ne peuvent donc pas partager de sommet : leurs sommets dans les autres classes sont déterminés par le premier. Si deux triangles L et M ont une arête de liaison, tout partenaire commun doit contenir la pointe de cette arête. En effet, dans le voisinage du partenaire, L et M occupent déjà toutes les liaisons interclasses de leurs sommets ; les arêtes L–M doivent donc relier des sommets attachés à la même pointe. Avec deux liaisons, cette disposition donnerait une grille privée d'une arête ; avec trois, une grille.

Si L et M sont sans liaison, leurs partenaires communs sont deux à deux sans arête : une arête entre deux partenaires devrait aligner simultanément leurs points d'attache à L et à M, et aurait déjà deux voisins communs. Pour exclure quatre partenaires T_i, donner poids 2 aux six sommets des bases L,M, poids 1 aux douze sommets des quatre partenaires, poids zéro ailleurs. Écrire h pour ce vecteur, A pour l'adjacence et J pour la matrice de 1. Pour W=3I−A+J/9, on a W²=7W et hᵀWh=4. Le carré de la norme de Wh vaut donc 28. Les 18 sommets pondérés en consomment 4, avec valeurs 2/3 sur L,M et −1/3 sur les partenaires. Sur les 81 autres, Wh=8/3−d où d est le nombre pondéré de voisins. Cela donne Σd=216 et Σd²=600. Or 6 de ces sommets au moins voient à la fois L et M : sur les 18 voisins conjoints exigés, les partenaires en utilisent 12. Pour ces 6 sommets d≥4. Pour d entier, d²≥5d−6, et l'écart vaut au moins 2 quand d≥4. D'où Σd²≥606, contradiction.

## Grilles et placements

### 4. Autour d'une grille, quatre facteurs se partagent exactement les paires

**Rejet.** Dans une classe extérieure de dix sommets, une paire ne peut servir deux fois de couple de voisins pour les classes attachées à des cases non adjacentes. Une paire déjà reliée dans cette classe ne peut servir du tout.

**Preuve.** Tout extérieur d'une grille Q a exactement un voisin dans Q. Pour chaque case a, sa classe F_a contient dix sommets et induit un appariement. Entre F_a et F_b, chaque sommet a un voisin de l'autre côté si a et b sont adjacentes, deux sinon, par comptage des voisins communs avec la case b. Fixer a. Chacune des quatre classes F_b pour b non voisine de a fournit dix paires de F_a, toutes distinctes et formant un facteur de cycles. Ces paires ne peuvent être adjacentes dans F_a, car elles ont déjà l'ancre a comme voisin commun. Entre classes, une répétition donnerait trois voisins communs. Les quatre facteurs utilisent ainsi exactement les 40 paires non adjacentes du graphe sur dix points privé de son appariement.

### 5. Deux grilles imposent des tailles exactes aux classes de projection

**Rejet.** Une affectation à une paire de cases ne peut dépasser son quota. Deux points dans une classe double ne peuvent être adjacents ni avoir un troisième voisin commun.

**Preuve.** Tout sommet extérieur aux deux grilles projette sur ses deux uniques voisins. Si les étiquettes sont différentes, elles doivent chacune être propres à l'une des grilles. Le nombre de sommets qui projettent sur une telle paire est son quota de voisins communs (1 ou 2), moins ceux déjà présents dans l'union. Si les étiquettes sont égales, il faut une case commune, avec capacité 14 moins son degré dans l'union. Par exemple, pour deux grilles partageant une ligne, il y a trois classes égales de taille huit, douze classes distinctes de taille un et vingt-quatre de taille deux. Deux points de même classe double ont déjà les deux ancres comme voisins communs.

### 6. Trois grilles autour des mêmes axes n'autorisent que quatre coins alignés

**Rejet.** Trois grilles formant les trois paires d'axes autour d'un même point ne peuvent avoir cinq coins de signes alignés complétés. Sur les 70 choix de quatre, seulement 16 passent les quotas par paires.

**Preuve.** Les trois carrés éloignés du point central sont deux à deux sans arête, par domination des grilles. Chacun des 24 sommets dont les deux étiquettes sont sur les quatre axes restants choisit exactement un point dans chaque carré. Les triples sont distincts, sinon deux extérieurs partageraient trois voisins. Pour deux carrés, si les signes sur l'axe partagé coïncident, la paire a déjà un voisin commun près du point central et exige un témoin extérieur ; sinon elle en exige deux. Les 24 triples ont donc en tout 48 désaccords de signes sur leurs trois axes. Si N_t désigne le nombre de triples à t désaccords, alors N₃=2N₀+N₁. Il n'existe que huit triples entièrement en désaccord. Donc N₀≤4. Le script joint rejoue exactement le cas de quatre.

### 7. Une ligne de degré deux avec deux points standards force deux grilles non mixtes

**Rejet.** Si deux points standards sont sur une ligne de degré deux, ses deux grilles ne peuvent pas avoir de lignes rouges dans les deux directions. Les grilles formées au croisement des deux axes rouges de ces points sont distinctes et disjointes.

**Preuve.** À un point standard, une ligne nonrouge a ses deux grilles exactement avec ses deux axes rouges. Pour un point p sur la ligne de degré deux, les deux perpendiculaires rouges déterminent donc une troisième grille mixte M_p. Pour des p différents, ses sommets hors des deux premières grilles ont des classes de projection distinctes, puisque chacun voit une des perpendiculaires rouges de chaque grille. Les sommets déjà dans les deux premières grilles sont sur des perpendiculaires disjointes. Donc les M_p sont disjointes. Si deux p sont standards, chaque grille d'origine possède au moins deux perpendiculaires rouges. Si elle était mixte, ces lignes rouges seraient exclusives à cette grille parmi les grilles mixtes (règle d'exclusivité de la preuve de 117), alors qu'elles appartiennent aussi aux M_p.

### 8. Un triangle saturé se projette sur une grille en ligne ou en transversal indépendant

**Rejet.** Si un triangle saturé est disjoint d'une grille, ses trois étiquettes de projection ne peuvent induire exactement une ou deux arêtes. Si elles forment une ligne, il faut ajouter la grille forcée par le prisme.

**Preuve.** Les trois étiquettes sont distinctes, car deux voisins du triangle ayant la même ancre auraient deux voisins communs. Si deux étiquettes sont adjacentes, avec leurs deux points du triangle elles font un carré portant une arête rouge. Dans la grille qui contient ce carré, les deux pointes opposées se relient : la troisième étiquette doit compléter la ligne. Les deux triangles reliés en prisme déterminent alors une grille unique.

## Structure et comptages transversaux

### 9. À l'extérieur d'un triangle saturé, le graphe à 60 sommets est très contraint

**Rejet.** Les 60 sommets non voisins du triangle doivent former, pour leurs arêtes sans étiquette partagée, **20 triangles disjoints**. Toutes leurs arêtes restantes se partagent en six appariements parfaits, un par aile. Leur graphe doit avoir **exactement 225 carrés**, même s'il respecte déjà cette factorisation.

**Preuve.** Les six grilles autour du triangle saturé donnent six ailes de six sommets, chacune un prisme. Aucune arête entre ailes : une aile trouve déjà le voisin requis dans le triangle commun. Chaque extérieur à ces 39 points a une étiquette dans chaque aile. Il a exactement un voisin extérieur qui conserve son étiquette dans une aile donnée, car l'arête entre un extérieur et son étiquette a un unique voisin commun : il n'est ni dans le triangle de base, ni dans l'aile (l'extérieur n'y voit qu'un sommet), ni dans une autre aile (elles sont sans arête entre elles). Deux extérieurs adjacents ne peuvent conserver deux étiquettes. Chacun des 60 a degré extérieur huit, donc deux arêtes sans étiquette commune. Toute arête de ce type doit trouver sa pointe à l'extérieur des ailes, et aucune des trois arêtes de son triangle ne peut partager une étiquette, sinon cette étiquette serait un autre voisin commun. Le résidu est donc formé de triangles.

Pour le nombre de carrés, écrire B pour l'incidence 60×36 des étiquettes, C pour l'adjacence des six prismes et X pour l'adjacence sur les 60 extérieurs. BᵀB a 10I sur ses blocs diagonaux, et hors diagonale le bloc 2J−I₃⊗J₂ (un témoin pour deux étiquettes du même indice de base, deux sinon). L'identité de codegrés donne XB+BC=2J−B et X²+X+BBᵀ=12I+2J. Sur l'image de B, on obtient : valeur propre 8 sur les constantes, −2 sur les six contrastes de signe, 1 sur les douze contrastes croisés indice/signe, −1 sur les dix contrastes d'indice restants. Sur le complément de dimension 31, seules 3 et −4 sont possibles ; la trace nulle impose les multiplicités 18 et 13. Le quatrième moment spectral donne 225 carrés. Le contrecontrôle joint a les six appariements, 20 triangles et degré huit, mais 795 carrés : le contrôle spectral le rejette.

### 10. Les triangles rares ne peuvent pas réunir arbitrairement leurs plus hauts degrés

**Rejet.** Dans un ensemble de b points contenant tous les triangles d'une famille choisie, si r_i est le nombre de triangles de cette famille passant par i, toute base candidate {i,j,k} de la famille doit vérifier 2(r_i+r_j+r_k)≤b+3.

**Preuve.** Dans l'union des triangles choisis, les degrés sont 2r_i car une arête n'est dans qu'un triangle. Un point extérieur à un triangle ne peut voir deux de ses sommets. Les trois degrés de la base consomment donc au plus les six incidences internes plus b−3 incidences externes. En sommant, 6 Σr_i²≤(b+3)Σr_i. Exemple dans le rejeu : le profil r=(3,3,3,3,2,1,1,1,1,1,1,1) passe les bornes globales testées, mais y placer un triangle de valeurs (3,3,3) est interdit.

### 11. Un déficit porté par neuf sommets doit être celui d'une grille

**Rejet.** Pour g<121, si δ(v)=11−e(v) et h=121−g, le support de δ a au moins neuf points. Avec exactement neuf, δ=h sur une grille et zéro ailleurs. Plus finement, si le support a t points et δ_i≠h, au moins 31−3t autres points du support ont valeur h−δ_i, quand ce nombre est positif.

**Preuve.** Aδ=3δ+h·1 et Σδ=9h. Fixer i de degré interne m dans le support avec δ_i≠h. Chacun de ses 14−m voisins extérieurs voit au moins deux points du support. Le comptage des voisins communs de i avec les t−1 autres points donne 2t−2−m. Après le minimum extérieur, le surplus vaut 2t−16 ; il se répartit entre les témoins intérieurs I et le surplus extérieur E. Un autre point j qui n'a pas le complément h−δ_i n'admet que des témoins intérieurs, ou extérieurs touchant au moins trois points du support. Il y a au plus I+2E≤4t−32 de telles incidences ; chaque paire doit en avoir au moins une. Cela donne la borne sur les pairs complémentaires et exclut t≤7. À t=8, les sept autres ont tous le même complément ; en réappliquant la règle à l'un d'eux, les huit valeurs seraient h/2, incompatibles avec Σδ=9h. Si toutes les valeurs sont h, t doit être neuf. À t=9, une valeur p>h force quatre valeurs h−p<0, puis quatre p. Les huit valeurs totalisent 4h et la neuvième vaut 5h. Elle impose p=5h. Un point négatif −4h ne peut alors avoir somme de voisins −11h : avec au plus trois autres voisins négatifs, l'équation modulo 5 exigerait quatre. Il reste neuf valeurs toutes égales à h. L'équation d'adjacence impose alors degré quatre à l'intérieur et un voisin intérieur pour chaque extérieur, d'où une grille.

### 12. Neuf déficits impairs n'autorisent que trois nombres d'arêtes

**Rejet.** Si g est pair et qu'exactement neuf sommets ont un déficit impair, ils induisent **6, 10 ou 18 arêtes**. À 18, ils sont une grille.

**Preuve.** Soit O cet ensemble et U=W1_O. Les degrés vers O sont pairs dans O et impairs à l'extérieur, donc U est entier pair. Le vecteur U/2 est un vecteur propre entier de valeur propre −4, de carré de norme 7(18−e(O))/2. Ce carré est pair (la somme des coordonnées vaut zéro), donc e≡18 modulo 4 et e≤18. Un sous-graphe à degrés pairs ne peut avoir exactement deux arêtes. À e=14, la norme carrée serait 14. Pour un vecteur propre entier non nul de norme carrée ≤14, chaque signe a masse absolue au plus sept ; une entrée de module m demande au moins 4m de masse opposée parmi ses voisins. Ainsi toutes les entrées non nulles sont ±1. Si chaque signe a t points, les degrés entre signes sont au moins quatre et deux sommets ont au plus deux voisins communs. Le comptage t·6≤2·t(t−1)/2 donne t≥7 et l'égalité force sept points de chaque signe. Appliqué à U/2, les sept +1 sont dans O et ont degré interne deux. Les deux autres points ont degré interne au plus six ; le total des degrés est donc au plus 26, pas 28. Enfin e=18 donne U=0, donc degrés quatre à l'intérieur et un à l'extérieur, ce qui donne une grille.

### 13. Les intersections de toutes les grilles doivent passer un contrôle de rang

**Rejet.** Pour des grilles candidates Q_i, la matrice M_ij=11|Q_i∩Q_j|−9 doit être positive semi-définie et de rang au plus 54. On peut rejeter un mauvais mineur ou un rang trop grand sans construire les arêtes restantes.

**Preuve.** Par domination, A1_Q=3·1_Q+1. Les vecteurs 1_Q−1/11 sont dans l'espace propre de valeur 3, de dimension 54 ; M est leur matrice de Gram, multipliée par 11. Par exemple, 55 grilles déclarées s'intersecter toutes deux à deux en un seul point donneraient 88I+2J de rang 55. Ce rejet ne demande aucun placement précis des points partagés.

## Ordre conseillé pour une éventuelle implémentation

1. **D'abord les rejets immédiats** : noyau de prisme, quotas de projection, ligne de degré deux et partenaire commun.
2. **Ensuite les contraintes d'ensemble** : factorisation autour d'une grille, coins alignés, triangles rares et rang.
3. **Enfin les vérifications spectrales** : déficit et extérieur du triangle saturé. Elles ne doivent pas être approximées pour éliminer un cas.

Le fichier Python joint vérifie des contrôles finis : le plafond de quatre coins et les 16 choix admissibles au niveau des paires, le rejet d'un triangle sur un profil qui passe les anciens totaux, le contrecontrôle extérieur avec 795 carrés au lieu de 225, le déficit et le rang. Les essais sont des contrôles locaux, sans étude de complétabilité à 99 sommets.

Sources des lemmes de départ : [Davis, intersections et géométrie des grilles](https://github.com/1337isnot1337/conway-99/blob/main/research/grids-and-triangles/grid_intersections.md), [preuve et règles déjà utilisées pour la borne 117](https://github.com/InfinitySpeed/mathematical-results/blob/1fd79d30c9391bd3eb4a1d3a5cd6904d5d02a747/graph-theory/extremal-graphs/conway-99/bound-117/README.md). Certaines coupes prolongent des lemmes déjà en place ; aucune priorité dans la littérature n'est revendiquée.
