# Extensions for cages and fractional zero forcing

## Girth-five cages
The [original proof](https://github.com/InfinitySpeed/mathematical-results/blob/9f19ba7eee5be5bfeed56e071ddc15047356ceb7/research/bounds-and-certificates/proofs/excess-two-cages.md) remains unchanged, with the explicit order-five squared-norm exclusion in the readable proof. A fresh modular sweep extends the checked no-excess-two range from 12–384 through 465. The separate quotient-product replay matched through 443 in the audit; the second implementation can independently check the full added range.
```sh
g++ -O3 -std=c++20 cage-direct.cpp -o cage-direct
./cage-direct
g++ -O3 -std=c++20 cage-mobius.cpp -o cage-mobius
./cage-mobius 385 465
./cage-mobius 386 464
```
This excludes order k²+3; it does not give a new exact cage order.

## Fractional zero forcing
Use the original repository's 17-vertex D, fort packings and three-vertex port T, based on [Mojallal](https://arxiv.org/html/2612.08785v1#S6). For Q6.1 use two copies of D per hub instead of four, with b hubs forming a path. Thus n=35b, maximum degree ≤8, and Z*≥20b/3 because the same forts survive. In fact maximum nullity M is exactly 6b+1.

For the upper bound on M, any compatible symmetric matrix has disjoint D principal blocks of total rank at least 28b. Congruence eliminates the attachment components in their ranges. In the remaining attachment matrix, a hub's column is supported on the kernels of only its own two D blocks. If r columns are nonzero, they are independent. Using these r columns, split off r rank-two blocks, each with a nonzero off-diagonal and zero kernel diagonal. The Schur correction on the surviving hub matrix is zero: in each paired elimination the inverse has zero hub–hub entry and the surviving hubs couple only to that hub, not its kernel coordinate. Thus the remaining hub matrix still has the off-diagonal graph of the path with r vertices removed. Its rank is at least (b−r)−(r+1), since each path component has nullity at most one by the tridiagonal recurrence. Hence the full rank is at least 28b+2r+(b−r)−(r+1)=29b−1.

For equality, in every D put +1 on edges, diagonal −1 at a_(i,0),p_(i,0), and zero at all other diagonal positions. The kernel is spanned by the two branch vectors -a_(i,0)-p_(i,0)+c_(i,0)+p_(i,1) and the vector -v+sum b_(i,e). The port vector g=1_T is orthogonal to the kernel and any solution of A_D x=g has gᵀx=−2. Each hub has two attachments g and diagonal deg_path(h)−4; taking their Schur complements leaves the signless path Laplacian, of rank b−1. This gives rank 29b−1. Therefore Z*−M≥2b/3−1. Exact matrices were checked for b=1,2,3,4 as additional controls.

For Q6.2 keep the original E gadget and use r independent copies per hub with a single private twin-leaf pair. All original fractional packings and forcing sequences extend, giving Z*=Z=(2r+1)b. The same charge of pairwise disjoint forts to gadgets or leaf pairs gives FT=(r+1)b exactly. Taking r=2 gives FT/Z=3/5 with maximum degree at most 8, a stronger fractional gap at the price of raising the previous degree bound 6. Q6.3 is not settled.
