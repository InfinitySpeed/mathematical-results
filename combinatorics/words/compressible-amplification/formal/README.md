# Amplification compressible : formalisation et un modèle résolu

**Ce qui est démontré.** Le lemme probabiliste d’amplification et un problème de compression pour les scores linéaires. Il ne s’agit pas d’une méthode universelle pour prouver des inégalités. Le point de départ est apparenté au [tensor power trick classique](https://terrytao.wordpress.com/2008/08/25/tricks-wiki-article-the-tensor-product-trick/).

## 1. Certificat d'amplification

À chaque échelle entière n, un tirage fini donne un score positif Z. Si l’espérance de log Z est au moins n log R moins une perte sous-linéaire, et si l’espérance de Z est au plus l’exponentielle d’un budget sous-linéaire, alors R ≤ 1. Lean vérifie l’étape de Jensen pour les probabilités finies ainsi que l’élimination des deux erreurs. Sous-linéaire est employé au sens unilatéral : pour tout ε > 0, l’erreur est au plus εn pour n assez grand.

## 2. Le piège de l’énoncé général

Si l’encodeur est autorisé à calculer le score avant de le compresser, la compression ne dit rien sur la difficulté du problème. Pour un score s dans [0,1], l’encodeur peut enregistrer ⌊ms⌋ parmi m+1 états, puis restituer ns avec erreur au plus n/m. Prendre m qui tend vers l’infini, même très lentement, donne une perte sous-linéaire. Le lemme Lean `scalar_quantization` vérifie la borne exacte.

Pour éviter ce piège, on impose **un seul encodage, indépendant du score demandé**.

## 3. Critère exact pour des scores linéaires

Un objet x a un profil composé d’un nombre fini de coordonnées réelles h(x). Les requêtes autorisées sont tous les scores Σ wᵢ hᵢ(x), où |wᵢ| ≤ 1. Pour un encodeur donné et une erreur absolue E ≥ 0 :

> Un décodeur existe si et seulement si deux objets qui partagent le même code ont des profils à distance ℓ¹ au plus 2E.

La nécessité vient du choix des poids d’après les signes des différences. La suffisance vient du milieu de l’intervalle des scores compatibles avec le code et la requête ; dans Lean, la formule équivalente « supremum moins E » convient. Ce résultat porte sur l’existence d’un décodeur, pas sur sa complexité. Pour des mots à alphabet fini, le comptage des occurrences donne un encodage exact indépendant des poids, et les requêtes indicatrices montrent qu’aucun encodeur exact ne peut confondre deux comptages différents.

## 4. Optimum calculable pour les mots binaires

Pour des mots de longueur n et une erreur entière r ≥ 0, le minimum exact est **⌊n/(r+1)⌋+1 états**. Deux mots avec k et k' occurrences de 1 ont des profils à distance 2|k−k'|. Les comptages 0, r+1, 2(r+1), … doivent tous avoir des codes distincts. Inversement, regrouper r+1 comptages consécutifs et utiliser leur milieu donne l’erreur annoncée. Le code est ⌊k/(r+1)⌋. Seul le comptage k est nécessaire pour encoder ; ni l’ordre des lettres ni les poids futurs ne sont utilisés.

Par exemple, n = 1 000 000, r = 1 000 : **exactement 1 000 états suffisent et sont nécessaires**. On restitue n’importe quel score additif dont les deux poids sont dans [-1,1], pas le mot lui-même.

## Rejouer

Avec Elan et l’accès à GitHub, dans ce dossier :

```sh
lake update
lake exe cache get
lake env lean CompressibleAmplification.lean
```

Lean 4.33.1 et mathlib au commit épinglé dans `lakefile.toml`. Les principales déclarations se terminent par un audit des axiomes. Le résultat binaire inclut un décodeur explicite, sans recours à un solveur.

The second module `ColoringReduction.lean` formalizes the conflict-graph equivalence. After the cache step, `lake build` checks both modules. The archived axiom reports document the original runs; see `../VERIFICATION.md` for the integration checks.
