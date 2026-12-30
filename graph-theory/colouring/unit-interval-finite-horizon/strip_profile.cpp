// Independent finite rank-word solver using adjacent-band clique profiles.
#include <bits/stdc++.h>
using namespace std;
using U = uint32_t;
using Key = __uint128_t;

struct Hash {
    size_t operator()(Key x) const {
        auto mix = [](uint64_t z) {
            z = (z ^ (z >> 30)) * 0xbf58476d1ce4e5b9ull;
            z = (z ^ (z >> 27)) * 0x94d049bb133111ebull;
            return z ^ (z >> 31);
        };
        return mix(x) ^ mix((x >> 64) + 0xabcdef);
    }
};
struct State { array<uint8_t,40> v{}; uint8_t n = 0; };
int W, K, C, H;
long long vis = 0, lim;
unordered_map<Key, int16_t, Hash> memo;
int pc(U m) { return __builtin_popcount(m); }

State canon(State s, bool refl) {
    if (refl) {
        reverse(s.v.begin(), s.v.begin() + s.n);
        for (int j = 0; j < s.n; ++j)
            s.v[j] = (C - 1 - s.v[j] / K) * K + s.v[j] % K;
    }
    int next = 0, ren[8];
    fill(ren, ren + K, -1);
    for (int j = 0; j < s.n; ++j) {
        int color = s.v[j] % K;
        if (ren[color] < 0) ren[color] = next++;
        s.v[j] = s.v[j] / K * K + ren[color];
    }
    return s;
}
Key key(State s) {
    Key k = 1;
    for (int j = 0; j < s.n; ++j) k = k * (C * K) + s.v[j];
    return k;
}
State canonical(State s) {
    State a = canon(s,false), b = canon(s,true);
    return key(a) <= key(b) ? a : b;
}
State add(State s, int band, int gap, int color) {
    for (int j = s.n; j > gap; --j) s.v[j] = s.v[j-1];
    s.v[gap] = band * K + color;
    ++s.n;
    return s;
}
struct Move { int i, g, p; U allowed; };

vector<Move> moves(State s) {
    int cnt[10]{}, used = 0;
    U own[10]{};
    for (int j = 0; j < s.n; ++j) {
        int i = s.v[j] / K, c = s.v[j] % K;
        ++cnt[i]; own[i] |= 1u << c;
        used = max(used, c+1);
    }
    int a[10][40]{}, b[10][40]{};
    U pref[10][40]{}, suff[10][40]{};
    for (int i = 0; i < C; ++i) {
        for (int g = 0; g < s.n; ++g)
            pref[i][g+1] = pref[i][g] | ((s.v[g]/K == i) ? 1u << (s.v[g]%K) : 0);
        for (int g = s.n; g > 0; --g)
            suff[i][g-1] = suff[i][g] | ((s.v[g-1]/K == i) ? 1u << (s.v[g-1]%K) : 0);
    }
    // Adjacent bands i,i+1: q(g)=left suffix count + right prefix count.
    // a and b are the maximum q on the prefix and suffix of gaps, respectively.
    for (int i = 0; i < C-1; ++i) {
        int v = cnt[i]; a[i][0] = v;
        for (int g = 1; g <= s.n; ++g) {
            v += (s.v[g-1]/K == i+1) - (s.v[g-1]/K == i);
            a[i][g] = max(a[i][g-1], v);
        }
        v = cnt[i+1]; b[i][s.n] = v;
        for (int g = s.n-1; g >= 0; --g) {
            v += (s.v[g]/K == i) - (s.v[g]/K == i+1);
            b[i][g] = max(b[i][g+1], v);
        }
    }
    vector<Move> out;
    for (int i = 0; i < C; ++i) {
        if (cnt[i] >= W) continue;
        for (int g = 0; g <= s.n; ++g) {
            if ((i && b[i-1][g] >= W) || (i != C-1 && a[i][g] >= W)) continue;
            U m = ((1u << K)-1) & ~(own[i] | (i ? suff[i-1][g] : 0)
                                     | (i+1<C ? pref[i+1][g] : 0));
            // Unused labels are interchangeable, so keep one representative.
            if (used < K) m &= (1u << (used+1))-1;
            int f=pc(m);
            int p=H==0 ? 100*f+20*cnt[i] : H==1 ? 100*f-20*cnt[i]
                       : H==2 ? 100*f+min(g,s.n-g) : 100*f+30*cnt[i]-abs(2*g-s.n);
            out.push_back({i,g,p,m});
        }
    }
    sort(out.begin(),out.end(),[](auto a,auto b){return tie(a.p,a.i,a.g)<tie(b.p,b.i,b.g);});
    return out;
}

int solve(State s) {
    s=canonical(s); Key k=key(s);
    if (auto mi=memo.find(k); mi!=memo.end()) return mi->second>0;
    if (++vis>lim) return -1; // incomplete, never counted as a loss
    for (auto m:moves(s)) {
        if (!m.allowed) { memo.emplace(k,1+m.i*41+m.g); return 1; }
        bool win=true;
        for (int c=0;c<K;++c) {
            if (!(m.allowed>>c&1)) continue;
            int r=solve(add(s,m.i,m.g,c));
            if (r==0) { win=false; break; }
            if (r<0) return -1;
        }
        if (win) { memo.emplace(k,1+m.i*41+m.g); return 1; }
    }
    memo.emplace(k,0); return 0;
}

unordered_set<Key,Hash> dumped;
void dump(State s,ostream& os) {
    s=canonical(s); Key k=key(s);
    if (!dumped.insert(k).second) return;
    int v=memo.at(k)-1, i=v/41, g=v%41;
    os<<"S "<<i<<" "<<g<<" "<<int(s.n);
    for (int j=0;j<s.n;++j) os<<" "<<int(s.v[j]);
    os<<"\n";
    for (auto m:moves(s)) if (m.i==i && m.g==g) {
        for (int c=0;c<K;++c) if (m.allowed>>c&1) dump(add(s,i,g,c),os);
        break;
    }
}
int main(int argc,char**argv) {
    if (argc!=6) return 2;
    W=atoi(argv[1]); K=atoi(argv[2]); C=atoi(argv[3]); lim=atoll(argv[4]); H=atoi(argv[5]);
    if (W<1 || W>4 || K<1 || K>6 || C<2 || C>3 || lim<1) return 2;
    memo.reserve(min(lim,2000000ll));
    int r=solve({});
    cout<<W<<" "<<K<<" "<<C<<" h "<<H<<" result "<<r<<" states "<<vis<<" memo "<<memo.size()<<endl;
    if (r==1) {
        ofstream f("win-full-"+to_string(W)+"-"+to_string(K)+"-"+to_string(C)+".txt");
        dump({},f); cout<<"certificate "<<dumped.size()<<endl;
    }
    return r<0 ? 3 : 0;
}
