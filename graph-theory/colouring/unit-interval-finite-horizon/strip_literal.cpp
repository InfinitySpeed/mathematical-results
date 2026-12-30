// Independent literal replay of the finite rank-word game.
// This implementation uses neither clique-profile recurrences nor reflection.
#include <algorithm>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;
using Word = vector<pair<int, int>>;
int W, K, C;
uint64_t nodes = 0;
unordered_map<uint64_t, bool> cache;

// A leading digit 1 makes the encoding injective, including across lengths.
uint64_t canonical(Word& s) {
    int ren[16], next = 0;
    fill(ren, ren + 16, -1);
    uint64_t key = 1;
    for (auto& [band, color] : s) {
        if (ren[color] < 0) ren[color] = next++;
        color = ren[color];
        key = key * (C * K) + band * K + color;
    }
    return key;
}

struct Move { int col, gap, block; };

bool solve(Word s) {
    auto key = canonical(s);
    if (auto it = cache.find(key); it != cache.end()) return it->second;
    ++nodes;
    int n = s.size(), scale = 2 * (n + 1);
    vector<pair<int, int>> points;
    for (int j = 0; j < n; ++j)
        points.push_back({scale * s[j].first + 2 * (j + 1), s[j].second});
    sort(points.begin(), points.end());

    vector<Move> moves;
    for (int col = 0; col < C; ++col) {
        for (int gap = 0; gap <= n; ++gap) {
            int x = scale * col + 2 * gap + 1, mask = 0;
            vector<int> xs;
            for (auto [y, color] : points) {
                xs.push_back(y);
                if (abs(y - x) <= scale) mask |= 1 << color;
            }
            xs.push_back(x);
            sort(xs.begin(), xs.end());
            // Maximal clique = maximum number of starts in a closed unit window.
            bool ok = true;
            for (int a = 0, b = 0; b <= n; ++b) {
                while (xs[b] - xs[a] > scale) ++a;
                if (b - a + 1 > W) { ok = false; break; }
            }
            if (!ok) continue;
            if (mask == (1 << K) - 1) return cache[key] = true;
            moves.push_back({col, gap, mask});
        }
    }
    // Ordering only; all legal moves are retained.
    sort(moves.begin(), moves.end(), [](auto u, auto v) {
        return __builtin_popcount(u.block) > __builtin_popcount(v.block);
    });
    for (auto [col, gap, mask] : moves) {
        bool win = true;
        for (int c = 0; c < K; ++c) {
            if (mask >> c & 1) continue;
            Word t = s;
            t.insert(t.begin() + gap, {col, c});
            if (!solve(t)) { win = false; break; }
        }
        if (win) return cache[key] = true;
    }
    return cache[key] = false;
}

int main(int argc, char** argv) {
    if (argc != 4) return 2;
    W = atoi(argv[1]); K = atoi(argv[2]); C = atoi(argv[3]);
    // All supported states have <=12 digits of base <=18, safely below 2^64.
    if (W < 1 || W > 4 || K < 1 || K > 6 || C < 2 || C > 3) return 2;
    cache.reserve(4000000);
    cout << "literal " << W << ' ' << K << ' ' << C
         << " result " << solve({}) << " states " << nodes << endl;
}
