#include <algorithm>
#include <array>
#include <vector>
#include <unordered_set>
#include <map>
#include <iostream>
#include <cassert>
using namespace std;
using A=array<int,13>; 
struct Hash{size_t operator()(A const& a)const{size_t h=0;for(int x:a)h=h*1000003+x;return h;}};
A trans(A a){A b{};for(int i=0;i<13;i++)for(int j=0;j<13;j++)if(a[i]>>j&1)b[j]|=1<<i;return b;}
A normal(A a){for(int j=0;j<3;j++){sort(a.begin(),a.end());a=trans(a);sort(a.begin(),a.end());a=trans(a);}sort(a.begin(),a.end());return a;}
vector<A> neighbors(A a){vector<A> r;for(int i=0;i<13;i++)for(int j=i+1;j<13;j++)for(int c=a[i]&~a[j];c;c&=c-1)for(int d=a[j]&~a[i];d;d&=d-1){int m=(c&-c)|(d&-d);A b=a;b[i]^=m;b[j]^=m;r.push_back(normal(b));}return r;}
int energy(A const&a){int e=0;for(int i=0;i<13;i++)for(int j=i+1;j<13;j++){int t=__builtin_popcount(a[i]&a[j]);e+=t*(t-1)/2;}return e;}
long long per(A const&a){long long d[8192]={1};for(int m=0;m<8191;m++)if(d[m]){int i=__builtin_popcount((unsigned)m);for(int c=a[i]&~m;c;c&=c-1)d[m|(c&-c)]+=d[m];}return d[8191];}


// Independent inclusion-exclusion computation; |sum| is at most 2^13*4^13.
long long ryser(A const& a) {
    long long total=0;
    for (unsigned m=1;m<8192;m++) {
        long long prod=1;
        for (int row:a) {prod*=__builtin_popcount(m & row);if(!prod)break;}
        total += ((13-__builtin_popcount(m)) & 1) ? -prod : prod;
    }
    return total;
}
bool regular(A const& a) {
    for(int row:a) if(__builtin_popcount((unsigned)row)!=4) return false;
    for(int row:trans(a)) if(__builtin_popcount((unsigned)row)!=4) return false;
    return true;
}
using Part=vector<vector<int>>;
array<unsigned,26> ad;
size_t leaves=0;
A best{};
bool found=false;
void canon_rec(Part P){
 bool changed=true;
 while(changed){changed=false;Part Q;
 for(auto& cell:P){map<vector<int>,vector<int>> M;for(int x:cell){vector<int> sig;for(auto& C:P){unsigned mask=0;for(int y:C)mask|=1u<<y;sig.push_back(__builtin_popcount(ad[x]&mask));}M[sig].push_back(x);}
 changed|=M.size()>1;for(auto &p:M)Q.push_back(move(p.second));}
 P=move(Q);
 }
 int br=-1;for(int i=0;i<(int)P.size();i++)if(P[i].size()>1&&(br<0||P[i].size()<P[br].size()))br=i;
 if(br<0){A x{};for(int i=0;i<13;i++)for(int j=0;j<13;j++)if(ad[P[i][0]]>>P[j+13][0]&1)x[i]|=1<<j;leaves++;if(!found||x<best)best=x,found=true;return;}
 auto C=P[br];for(int v:C){Part Q=P;auto &r=Q[br];r.erase(find(r.begin(),r.end(),v));Q.insert(Q.begin()+br,{v});canon_rec(move(Q));}
}
A canon(A a){ad={};for(int i=0;i<13;i++)for(int j=0;j<13;j++)if(a[i]>>j&1)ad[i]|=1u<<(j+13),ad[j+13]|=1u<<i;Part P(2);for(int i=0;i<13;i++)P[0].push_back(i),P[1].push_back(i+13);found=false;canon_rec(P);return best;}
int main(){A a={1170,113,2584,4372,15,4674,2338,7169,1352,1572,897,2244,4264};assert(regular(a)&&energy(a)==0&&per(a)==3852&&ryser(a)==3852);cout<<"base "<<per(a)<<endl;
A plane=canon(a);assert((a[0]&3)==2 && (a[1]&3)==1);a[0]^=3;a[1]^=3;a=canon(a);
unordered_set<A,Hash> seen{plane,a},prev{a};
for(int depth=1;depth<=3;depth++){long long minp=1e15,mins=1e15;map<int,long long> byE;map<int,size_t> counts;size_t ds=0;A witness{};
for(auto& x:prev){assert(regular(x));auto p=per(x);assert(p==ryser(x));int e=energy(x);counts[e]++;if(e==0)ds++;else if(p<minp){minp=p;witness=x;}if(!byE.count(e)||p<byE[e])byE[e]=p;mins=min(mins,p);}
assert(prev.size()==(depth==1?1:depth==2?55:7118));assert(minp==(depth==1?3908:depth==2?3884:3900));assert(ds==0);cout<<"depth "<<depth<<" frontier "<<prev.size()<<" zeroE "<<ds<<" min "<<mins<<" min_non_design "<<minp<<"\n";for(auto [e,p]:byE)cout<<e<<":"<<counts[e]<<":"<<p<<" ";cout<<endl;for(int x:witness)cout<<x<<" ";cout<<endl;
if(depth==3)break;unordered_set<A,Hash> next;unordered_set<A,Hash> raw;for(auto& x:prev)for(auto& y:neighbors(x))raw.insert(y);cout<<"raw "<<raw.size()<<endl;for(auto& y:raw){auto z=canon(y);if(seen.insert(z).second)next.insert(z);}prev.swap(next);}
}

