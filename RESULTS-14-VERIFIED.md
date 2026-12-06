# 14 améliorations vérifiées, 6 décembre 2026
*6 décembre 2026. Publication des résultats et certificats. Les valeurs améliorent les meilleures références publiques comparables retrouvées au 6 décembre, mais ne constituent ni des preuves d’optimalité ni des homologations par les registres.*

[Catalogue par thème](catalogue/index.md) · [Guide en français](catalogue/fr.md)

## Certificats reproductibles

- Couverture : [2 certificats](COVERINGS-01.zip), [6 certificats](COVERINGS-02.zip), [3 certificats](COVERINGS-03.zip).
- Ordonnancement : [3 certificats](PREEMPTIVE-JOBSHOP.zip).

Les archives contiennent les constructions, les sources et les vérificateurs. Les trois résultats d’ordonnancement ont été envoyés à l’autrice correspondante du benchmark le 6 décembre 2026 ; aucune inscription au classement n’est attestée ici. Les 11 plans de couverture sont documentés dans ce dépôt, sans inscription revendiquée au Covering Repository.

## Couverture combinatoire : 11 instances
On veut le moins de groupes possible pour que chaque petit ensemble soit entièrement inclus dans au moins un groupe. Les constructions explicites, composées de plus petits plans, sont vérifiables.

| Instance | Référence publique | Nouvelle borne | Gain |
|---|---:|---:|---:|
| [C(89,21,6)](https://www.coveringrepository.com/history.aspx?id=116560) | 47 017 | 42 606 | 9,38 % |
| [C(58,19,7)](https://www.coveringrepository.com/history.aspx?id=117303) | 32 315 | 30 350 | 6,08 % |
| [C(80,20,6)](https://www.coveringrepository.com/history.aspx?id=116474) | 33 200 | 31 204 | 6,01 % |
| [C(95,22,6)](https://www.coveringrepository.com/history.aspx?id=116643) | 55 205 | 52 058 | 5,70 % |
| [C(77,25,8)](https://www.coveringrepository.com/history.aspx?id=118262) | 168 564 | 159 179 | 5,57 % |
| [C(94,22,6)](https://www.coveringrepository.com/history.aspx?id=116642) | 51 343 | 49 010 | 4,54 % |
| [C(91,22,6)](https://www.coveringrepository.com/history.aspx?id=116639) | 42 544 | 40 874 | 3,93 % |
| [C(61,22,8)](https://www.coveringrepository.com/history.aspx?id=118110) | 60 842 | 58 554 | 3,76 % |
| [C(86,23,7)](https://www.coveringrepository.com/history.aspx?id=117553) | 144 905 | 139 766 | 3,55 % |
| [C(61,23,8)](https://www.coveringrepository.com/history.aspx?id=118153) | 40 009 | 38 764 | 3,11 % |
| [C(54,21,8)](https://www.coveringrepository.com/history.aspx?id=118062) | 34 828 | 33 799 | 2,95 % |

C(v,k,t) désigne le plus petit nombre de groupes de k points couvrant toutes les combinaisons de t points parmi v. Ces 11 résultats relèvent d’une même famille. Plusieurs réutilisent des plans de plus petite taille de Sarg et FrancoAtzeni, crédités dans les dossiers de preuve.

## Ordonnancement préemptif : 3 instances
Lorsque des travaux partagent des machines, on cherche à finir tous les travaux le plus tôt possible, avec la possibilité de les interrompre et de les reprendre.

| Instance | Meilleure référence réalisable trouvée | Nouveau temps | Gain total | Part de l’écart à la borne inférieure refermée |
|---|---:|---:|---:|---:|
| SWV08 | 1 751 | 1 716 | 2,00 % | 23,97 % |
| SWV10 | 1 743 | 1 714 | 1,66 % | 19,33 % |
| SWV09 | 1 655 | 1 639 | 0,97 % | 26,23 % |

Références : [solutions de ScheduleOpt](https://github.com/ScheduleOpt/benchmarks/blob/68e5de6ecf1627425f3e3cbf896341aa053c4846/jobshop/solutions/bks.json) et [bornes de Boyer et Salazar-Aguilar](https://arxiv.org/abs/2611.13473). Tous les horaires ont passé la vérification des durées, des précédences et de l’absence de conflits sur les machines.
