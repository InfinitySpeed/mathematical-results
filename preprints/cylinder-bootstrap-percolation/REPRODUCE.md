# Companion for the revised cylinder and surface preprint (1.1)

From a clean extracted directory, run `sh replay.sh` (Python 3.10+ and GCC
with C++17 and 128-bit integer support). This checks the source manifest and
runs the exact upper certificate, reduction controls, and constructive panel.
Do not use Python's -O flag. No network, solvers, or older checkout are needed.
Example masks and consolidated logs are enclosed.

- `python3 answer.py 18 9` returns the exact minimum, 61.
- `python3 construct.py 12 9` prints a 40-seed optimal mask and checks it by
  literal threshold-three activation. S denotes a seed, and a dot a healthy
  vertex. The first and last columns are identified, not the first and last rows.
- `python3 verify.py` checks all base frontier periods and upper certificates.
- `python3 check_reduction.py` independently corroborates the exact predicate
  on a finite sample by direct transfer and literal lifting.
- `python3 check_construct.py` independently checks size and activation for
  the advertised sample of 123 witnesses, including long periods.
- `paper.tex` with its two vector PDFs builds under PDFLaTeX (run twice).
  Python with ReportLab can regenerate the figures via `make_figures.py`.
  LaTeX and ReportLab are not needed for the combinatorial checks.

Replayed using GCC 14.2 and Python 3.12.16; both C++ frontiers were also run with undefined-behaviour checks on the length/circumference indicated in the sanitizer logs.
