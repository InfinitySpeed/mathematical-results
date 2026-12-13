#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>
using namespace std;
using U=uint64_t;
constexpr U ALL=(1ull<<36)-1;
int pc(U x){return __builtin_popcountll(x);}
template<class F> void each(U x,F f){for(;x;x&=x-1)f(__builtin_ctzll(x));}
struct Col{U s,one,two;}; 
vector<Col> a; U nearH[36]; int lim,nodes; bool limited; int focus;
vector<int> chosen; vector<pair<int,int>> pairs;
bool match(unsigned rem) {
 if(!rem)return true;
 int i=__builtin_ctz(rem); rem^=1u<<i;
 const auto &x=a[chosen[i]]; const auto &b=a[focus];
 U capx=x.one&~(x.two&b.s);
 for(unsigned t=rem;t;t&=t-1){
   int j=__builtin_ctz(t);const auto& y=a[chosen[j]];
   U capy=y.one&~(y.two&b.s);
   if((x.s&y.s) || (y.s&~capx) || (x.s&~capy))continue;
   pairs.push_back({chosen[i],chosen[j]});
   if(match(rem^(1u<<j)))return true;
   pairs.pop_back();
 }return false;
}
bool visit(U one,U two,const vector<int>& ids, unsigned unmatched){
 if(++nodes>lim){limited=true;return false;}
 if(!one){assert(!two && chosen.size()==8);return match(unmatched);}
 const int left=8-chosen.size();
 if((int)ids.size()<left)return false;
 int cnt[36]={};
 for(int j:ids)each(a[j].s,[&](int i){cnt[i]++;});
 int pivot=-1,score=100000000;
 each(one,[&](int i){int need=1+int((two>>i)&1);int v=2*cnt[i]/need; if(cnt[i]<need){score=-1;return;}if(v<score){score=v;pivot=i;}});
 if(score<0)return false; assert(pivot>=0);
 U bit=1ull<<pivot;
 for(int j:ids)if(a[j].s&bit){
   U s=a[j].s, nexttwo=two&~s, nextone=one&~(s&~two);
   vector<int> next;next.reserve(ids.size());
   for(int k:ids)if(k!=j && !(a[k].s&~nextone) && pc(s&a[k].s)<=1 && (!(two&bit)||!(a[k].s&bit)||k>j))next.push_back(k);
   unsigned u=unmatched|((s&a[focus].s)?0u:1u<<chosen.size());
   chosen.push_back(j);
   if(visit(nextone,nexttwo,next,u))return true;
   chosen.pop_back();
   if(limited)return false;
 }return false;
}
int main(int argc,char**argv){
 int n,m;cin>>n;assert(n==36);
 for(int i=0;i<36;i++){nearH[i]=1ull<<i;for(int j=0,k;j<36;j++){cin>>k;if(k)nearH[i]|=1ull<<j;}}
 cin>>m;
 for(int j=0;j<m;j++){U s=0;for(int i=0,k;i<6;i++){cin>>k;s|=1ull<<k;}U seen=0,tw=0,thr=0;each(s,[&](int i){thr|=tw&nearH[i];tw|=seen&nearH[i];seen|=nearH[i];});assert(!thr && pc(s)==6);a.push_back({s,ALL^tw,ALL^seen});}
 lim=stoi(argv[1]);int maxq=argc>2?stoi(argv[2]):m;int start=argc>3?stoi(argv[3]):0;int stride=argc>4?stoi(argv[4]):1;
 // Exact zero/one/two capacities are encoded as twice-capacity=two and positive=one.
// No global adjacency is assumed.
 for(focus=start;focus<min(maxq,m);focus+=stride){
   auto b=a[focus];nodes=0;limited=false;chosen.clear();pairs.clear();
   vector<int> ids;
   for(int j=0;j<m;j++)if(!(a[j].s&~b.one)&& !(b.s&~a[j].one)&&pc(a[j].s&b.s)<=1)ids.push_back(j);
   bool hit=visit(b.one,b.two,ids,0);
   cout<<focus<<' '<<(hit?'Y':limited?'?':'N')<<' '<<ids.size()<<' '<<nodes;
   if(hit){for(int j:chosen)cout<<' '<<j;cout<<" |";for(auto [i,j]:pairs)cout<<' '<<i<<','<<j;}
   cout<<'\n';
 }
}
