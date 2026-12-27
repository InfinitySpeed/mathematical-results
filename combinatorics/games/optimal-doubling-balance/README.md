# Exact optimal balancing under the doubling move

**Status (2026-12-22):** AI-assisted mathematical proof with reproducible checks, not peer-reviewed.

The smallest reachable maximum-minus-minimum for every positive integer configuration with at least three piles is 0, gcd(a), or 2 gcd(a), with explicit conditions. This answers the fourth open question in Freudenberg–Schürenberg (2026), §6.

- [Full proof](RESULT.md)
- [Prior-work comparison](LITERATURE.md)
- [Verification source and instructions](VERIFICATION.md)

21 works/documents inspected (14 direct, 7 adjacent). Prior fair-state existence criteria are credited. The other questions in the paper and shortest-path complexity are not settled.

Reproduce the finite checks with Node.js (`node check-1.mjs`, etc.). These checks complement the written proofs and are not a substitute for them.
