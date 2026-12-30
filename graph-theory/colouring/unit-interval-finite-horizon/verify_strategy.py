"""Replay every physical color option in the supplied winning rank-word DAG."""
from fractions import Fraction
from pathlib import Path

C, K, W = 2, 5, 4

def canonical(word):
    def rename(seq):
        colors = {}
        return tuple((band, colors.setdefault(color, len(colors))) for band, color in seq)
    return min(rename(word), rename((C-1-band, color) for band, color in reversed(word)))

tree = {}
for line in Path(__file__).with_name('strategy-4-5-2.txt').read_text().splitlines():
    marker, band, gap, count, *letters = line.split()
    assert marker == 'S' and int(count) == len(letters)
    tree[tuple(divmod(int(letter), K) for letter in letters)] = (int(band), int(gap))

seen = set()
edges = terminals = 0

def visit(word):
    global edges, terminals
    word = canonical(word)
    if word in seen:
        return
    seen.add(word)
    band, gap = tree[word]
    n = len(word)
    points = [(Fraction(i*(n+1)+j+1,n+1), c) for j,(i,c) in enumerate(word)]
    x = band + (Fraction(gap,n+1)+Fraction(gap+1,n+1))/2
    all_starts = [p for p, _ in points] + [x]
    assert max(sum(p <= q <= p+1 for q in all_starts) for p in all_starts) <= W
    forbidden = {c for p,c in points if abs(p-x)<=1}
    available = set(range(K))-forbidden
    if not available:
        terminals += 1
    for color in available:
        child = list(word)
        child.insert(gap,(band,color))
        edges += 1
        visit(child)

visit(())
assert set(tree) == seen
assert (len(seen), edges, terminals) == (24,42,7)
print('winning strategy: 24 nodes, 42 all-color edges, 7 terminal forced sixth colors')
