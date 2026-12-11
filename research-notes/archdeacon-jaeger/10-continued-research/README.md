# Continued research on Archdeacon–Jaeger (O5CDC)
The conjecture is open. This notebook collects proofs of restricted statements, code, experiments, negative results about proof strategies, and reproducibility data. It is not a proof of the conjecture, a literature priority claim, or a peer-reviewed release.
 
## Start here
- [Planar-cut theorem](planar-cut-recolouring/PLANAR-DISK-THEOREM.md): arbitrary-size gluing across four ports, one-sided reductions, and the precise exceptions left by the five-port argument. Run `python3 planar-cut-recolouring/verify_joins_independent.py`.
- [Latest experimental work](experimental): alternative implementations, boundary spectrum sampling, and attempts on the remaining parity cases. Treat these as experiments, not proofs.
- [Archive inventory and hashes](manifest.json): original full replay packages for the work beyond the first nine entries, including the stress-test pack; finite catalogue and cut-width checks; transferable caps and arbitrary wirings; cyclically highly connected families; affine lift obstructions; matching and parity; and the planar-cut recolouring theorem. The inventory includes successfully checked routes and unsuccessful ones.
 
## Recover the exact archives
From this directory, run `python3 restore.py`, or pass the names of individual archive(s). The script copies or reassembles them under `restored/` and verifies the byte length and SHA-256 digest of each. No external service or dependencies are required. Follow the notes inside each archive for source attribution and exact verification commands.
