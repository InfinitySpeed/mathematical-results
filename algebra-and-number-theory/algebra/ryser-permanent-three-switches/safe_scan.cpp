#include <algorithm>
#include <array>
#include <vector>
#include <unordered_set>
#include <map>
#include <iostream>
using namespace std;
using A=array<int,13>; 
struct Hash{size_t operator()(A const& a)const{size_t h=0;for(int x:a)h=h*1000003+x;return h;}};
A trans(A a){A b{};for(int i=0;i<13;i++)for(int j=0;j<13;j++)if(a[i]>>j&1)b[j]|=1<<i;return b;}
A normal(A a){for(int j=0;j<3;j++){sort(a.begin(),a.end());a=trans(a);sort(a.begin(),a.end());a=trans(a);}sort(a.begin(),a.end());return a;}
vector<A> neighbors(A a){vector<A> r;for(int i=0;i<13;i++)for(int j=i+1;j<13;j++)for(int c=a[i]&~a[j];c;c&=c-1)for(int d=a[j]&~a[i];d;d&=d-1){int m=(c&-c)|(d&-d);A b=a;b[i]^=m;b[j]^=m;r.push_back(normal(b));}return r;}
int energy(A const&a){int e=0;for(int i=0;i<13;i++)for(int j=i+1;j<13;j++){int t=__builtin_popcount(a[i]&a[j]);e+=t*(t-1)/2;}return e;}
long long per(A const&a){long long d[8192]={1};for(int m=0;m<8191;m++)if(d[m]){int i=__builtin_popcount((unsigned)m);for(int c=a[i]&~m;c;c&=c-1)d[m|(c&-c)]+=d[m];}return d[8191];}
int main(){A a={1170,113,2584,4372,15,4674,2338,7169,1352,1572,897,2244,4264};cout<<"base "<<per(a)<<endl;
a[0]^=3;a[1]^=3;a=normal(a);
unordered_set<A,Hash> seen{a},prev{a};
for(int depth=1;depth<=3;depth++){long long minp=1e15,mins=1e15;map<int,long long> byE;size_t ds=0;A witness{};
for(auto& x:prev){auto p=per(x);int e=energy(x);if(e==0)ds++;else if(p<minp){minp=p;witness=x;}if(!byE.count(e)||p<byE[e])byE[e]=p;mins=min(mins,p);}
cout<<"depth "<<depth<<" frontier "<<prev.size()<<" zeroE "<<ds<<" min "<<mins<<" min_non_design "<<minp<<"\n";for(auto [e,p]:byE)cout<<e<<":"<<p<<" ";cout<<endl;for(int x:witness)cout<<x<<" ";cout<<endl;
if(depth==3)break;unordered_set<A,Hash> next;for(auto& x:prev)for(auto& y:neighbors(x))if(seen.insert(y).second)next.insert(y);prev.swap(next);}
}

