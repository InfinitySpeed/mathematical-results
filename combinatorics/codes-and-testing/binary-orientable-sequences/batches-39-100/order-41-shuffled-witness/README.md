# Order 41: shuffled-relaxation witness

This construction retains 1,099,490,708,188 reversal classes, 19 more
than the preceding verified witness. It omits 19,871,012 classes.
The maximum is still open; this is a lower bound.

Run the existing Order-41-relaxed-repair-replay.zip first and supply its
printed working directory to bash replay.sh. The new search uses a
seeded tie shuffle in the relaxed matcher and a bounded near-tight route
expansion. Restricted physical repair enforces the distinct reversal
classes. The two checkers in the replay verify the balance and
connectivity of the retained classes independently. Reproduction used
GCC with libstdc++ on Linux; the witness digest is checked explicitly.
