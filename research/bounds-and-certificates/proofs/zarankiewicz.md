# An upper bound for the 25 by 25 Zarankiewicz number
Write (Z(r,c)) for the maximum weight of an (r)-by-(c) binary matrix avoiding an all-ones 3-by-3 submatrix. We prove (Z(25,25)\le258), using the two published exact results (Z(23,24)=230) and (Z(24,24)=240) of Jason Davies. The mathematical implication is short and exact; this note does not formally replay Davies' full computational proofs.
  
Deleting each of (c) columns in turn counts each one exactly (c-1) times. Thus (Z(23,25)\le\lfloor25\cdot230/24\rfloor=239). Apply the same argument to the rows twice: (Z(24,25)\le\lfloor24\cdot239/23\rfloor=249), and (Z(25,25)\le\lfloor25\cdot249/24\rfloor=259).

Every 240-one square of order 24 is 10-regular in both directions. Indeed, removing any line must leave at most 230 ones, so each line has at least ten, and each set of 24 parallel lines has average ten.

Every 249-one 24-by-25 rectangle therefore has column degrees (9,10^{24}). Its smallest column is at most nine by the average, and at least nine because deleting it leaves at most 240. Deletion gives the 240-one square, which is 10-regular.

Suppose a 259-one order-25 square exists. Every row and column has degree at least ten by the bound 249. At least (25-(259-250)=16) rows have degree ten. Delete one such row. The 249-one rectangle's unique degree-nine column must receive a one in the removed row, as every original column has degree at least ten. The remaining nine ones in that row raise exactly nine other columns to degree eleven, while all remaining columns have degree ten. Now delete any row of degree ten. Since the resulting rectangle has no degree-eleven column, that row must meet all nine of the original degree-eleven columns. Three of the at least sixteen degree-ten rows and any three of those nine columns give a forbidden all-ones 3-by-3 submatrix, a contradiction.

[Leaps in Bounds](https://leapsinbounds.org/constants/zarankiewicz-25-3/) lists the checked lower bound 250 and Lean-verified upper bound 283 on 9 December 2026. Already, direct averaging of Davies' premises gives 259 independently of this proof; the novel degree obstruction in this note removes one more unit, not 25 new units beyond that directly derived reference. Therefore the proposed enclosure is 250–258, not an exact value. Further averaging propagates the same result to other sizes and should not be counted separately.

Davies' sources: [23 by 24](https://github.com/jasondavies/zarankiewicz-numbers/blob/7c38abbb38916daac5fc681665ef39b7759e0b0e/z23x24-k33/README.md) and [24 by 24](https://github.com/jasondavies/zarankiewicz-numbers/blob/main/z24-k33/README.md).

## A second degree obstruction, at order 26

Averaging columns in the 24-by-25 bound gives Z(24,26) <= 258; averaging rows gives Z(25,26) <= 268 and Z(26,26) <= 278. In a 258-one 24-by-26 matrix a minimum column has exactly degree 9: by the average it is at most 9, and if it had less, deletion would exceed 249. Removing it gives the 249-one 24-by-25 rectangle from the first proof, so every column of the 258-one rectangle has degree at most 10.

Assume a 278-one square of order 26 exists. By the 25-by-26 bound every line has degree at least 10. The excess over 260 is 18, so at least 8 rows have degree 10. Delete any two of these 8 or more rows: the remaining rectangle has 258 ones and hence all column degrees at most 10. As any such pair may be deleted, an original column of degree 11 or higher must meet all but at most one degree-ten row, and its degree cannot exceed 12. On the column side there must be at least 9 columns of degree 11 or 12 to account for all 18 excess incidences. Any three such columns share at least 8 - 3 = 5 neighbors among the degree-ten rows, contradicting the absence of an all-ones 3-by-3 submatrix. Therefore Z(26,26) <= 277. This is the same problem family, not a second type of problem. Averaging once in each direction also gives 298 at order 27.

## Cleaner rectangular strengthening

In fact Z(25,26) <= 267. If a 25-by-26 matrix has 268 ones, the bounds Z(24,26) <= 258 and Z(25,25) <= 258 imply all lines have degree at least ten. At least seven rows have degree ten. Delete any such row. The 258-one 24-by-26 remainder has all column degrees at most ten, as above. So every original high column has degree exactly eleven and meets every degree-ten row. There are exactly eight high columns, giving a forbidden all-ones 3-by-3 submatrix. With this additional seed, propagate floor-average bounds from both dimension directions to give upper bounds 258, 277, 298, 319, 340 at square orders 25 to 29. This table records consequences of one cluster of ideas, not five independent problems.
