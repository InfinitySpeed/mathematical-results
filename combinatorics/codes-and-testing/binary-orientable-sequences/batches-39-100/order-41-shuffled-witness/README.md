# Order 41: shuffled-relaxation witness

This construction retains 1,099,490,708,188 reversal classes, 19 more
than the preceding verified witness. It omits 19,871,012 classes.
This was an intermediate lower bound; see the exact order-41 result in ../../order-41/

Run the existing Order-41-relaxed-repair-replay.zip first and supply its
printed working directory to bash replay.sh. The new search uses a
seeded tie shuffle in the relaxed matcher and a bounded near-tight route
expansion. Restricted physical repair enforces the distinct reversal
classes. The two checkers in the replay verify the balance and
connectivity of the retained classes independently. Reproduction used
GCC with libstdc++ on Linux; the witness digest is checked explicitly.

## Stronger witness by combining two relaxations

The strongest witness here has period **1,099,490,708,194** (25 bits
above the starting witness) and omits 19,871,006 classes. Run
replay-union.sh with the two replay working directories printed by
the earlier matching-repair replay and by replay.sh, respectively.
The new support combines those routes with the support of a second
relaxed solution in which the first six contested reversal classes
are enforced directly. Both connectivity checks certify the resulting
period with zero detached classes.
