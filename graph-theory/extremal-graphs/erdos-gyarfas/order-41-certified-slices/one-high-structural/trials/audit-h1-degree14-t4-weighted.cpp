#include <algorithm>
#include <array>
#include <bit>
#include <cstdlib>
#include <iostream>
#include <numeric>
#include <set>
#include <utility>
#include <vector>
using namespace std;
using Edges=vector<pair<int,int>>;
int b,t,d=14,N=26; set<Edges> types; Edges edges;
array<int,6> re;
int ell[9]; unsigned A[32], label[32];
long long cycles=0,eq=0,cap=0,alive=0; int printed=0;
void canon(){
 vector<int> p(b);iota(p.begin(),p.end(),0);
 Edges m=edges;
 do {
  Edges k;
  for(auto [u,v]:edges)k.emplace_back(min(p[u],p[v]),max(p[u],p[v]));
  sort(k.begin(),k.end());m=min(m,k);
 }while(next_permutation(p.begin(),p.end()));
 types.insert(m);
}
void gen(int u);
void fillr(int u,int v,int rem){
 if(v==b){if(!rem)gen(u+1);return;}
 for(int c=0;c<=min(rem,re[v]);c++){
   re[v]-=c;for(int i=0;i<c;i++)edges.emplace_back(u,v);
   fillr(u,v+1,rem-c);
   re[v]+=c;for(int i=0;i<c;i++)edges.pop_back();
 }
}
void gen(int u){
 if(u==b){canon();return;}
 for(int k=0;k<=re[u]/2;k++){
   if(k)edges.emplace_back(u,u);
   fillr(u,u+1,re[u]-2*k);
   if(k)edges.pop_back();
 }
}
void stub(int last,int start) {
 int u=0;
 while(u<b&&re[u]==0)u++;
 if(u==b){canon();return;}
 int a=u==last?start:u;
 for(int v=a;v<b;v++){
   if(!re[v]||(u==v&&re[v]<2))continue;
   re[u]--;re[v]--;edges.emplace_back(u,v);
   stub(u,v);
   edges.pop_back();re[u]++;re[v]++;
 }
}
vector<pair<int,int>> U[6];
set<unsigned> cycle_masks;
void wpaths(int root,int u,unsigned visited,unsigned emask){
 for(auto [v,k]:U[u]){
  unsigned bit=1u<<k;
  if(emask&bit)continue;
  if(v==root){cycle_masks.insert(emask|bit);continue;}
  if(v<root||((visited>>v)&1))continue;
  wpaths(root,v,visited|1u<<v,emask|bit);
 }
}
void weight_masks(){
 cycle_masks.clear();
 for(auto &a:U)a.clear();
 for(int k=0;k<int(edges.size());k++){
  auto [u,v]=edges[k];U[u].emplace_back(v,k);
  if(u!=v)U[v].emplace_back(u,k);
 }
 for(int u=0;u<b;u++)wpaths(u,u,1u<<u,0);
}
bool weight_cycle(){
 for(unsigned mask:cycle_masks){
  int s=0;while(mask){int k=countr_zero(mask);mask&=mask-1;s+=ell[k];}
  if(s==4||s==8||s==16)return true;
 }
 return false;
}
void add(int a,int c){if(a==c||((A[a]>>c)&1))abort();A[a]|=1u<<c;A[c]|=1u<<a;}
bool hascycle(int first,int u,int remaining,unsigned seen){
 if(!remaining)return ((A[u]>>first)&1)!=0;
 unsigned avail=A[u]&~seen&~((1u<<(first+1))-1);
 while(avail){
  int v=countr_zero(avail);avail&=avail-1;
  if(hascycle(first,v,remaining-1,seen|(1u<<v)))return true;
 }
 return false;
}
void related(int first,int u,int remaining,unsigned seen) {
 if(!remaining){if(u>=b)label[first]|=1u<<u;return;}
 unsigned avail=A[u]&~seen;
 while(avail){
   int v=countr_zero(avail);avail&=avail-1;
   related(first,v,remaining-1,seen|(1u<<v));
 }
}
void assess(int n){
 if(n>N||(N-n)%3)return;
 if(weight_cycle()){cycles++;return;}
 fill(A,A+N,0);
 int cur=b;
 for(int k=0;k<int(edges.size());k++){
   auto[u,v]=edges[k];int last=u;
   for(int j=1;j<ell[k];j++){add(last,cur);last=cur++;}
   add(last,v);
 }
 if(cur!=n)abort();
 for(int j=n;j<N;j+=3){add(j,j+1);add(j+1,j+2);add(j+2,j);}
 for(int u=b;u<N;u++){
   label[u]=0;related(u,u,4,1u<<u);
   if(popcount(label[u])>1){eq++;return;}
 }
 int forced=0;for(int u=b;u<N;u++)forced+=popcount(label[u]);
 if(forced%2)abort();
 if(forced/2>d-2*t){cap++;return;}
 alive++;
 if(printed++<10){
   for(int k=0;k<int(edges.size());k++)cerr<<"("<<edges[k].first<<","<<edges[k].second<<","<<ell[k]<<")";
   cerr<<" + "<<(N-n)/3<<" triangles\n";
 }
}
void lengths(int k,int n){
 if(n>N)return;
 if(k==int(edges.size())){assess(n);return;}
 auto[u,v]=edges[k];int lo=(u==v?3:1);
 if(k&&edges[k-1]==edges[k])lo=max(lo,max(2,ell[k-1]));
 for(int j=lo;j<=9;j++){ell[k]=j;lengths(k+1,n+j-1);}
}
int main(int argc,char**argv){
 if(argc<2||argc>3)return 2;t=atoi(argv[1]);if(argc==3)d=atoi(argv[2]);N=40-d;b=40-3*d+2*t;if(N>31||d<10||t<0||2*t>d)return 2;
 if(b<2||b>6)return 2;
 fill(re.begin(),re.end(),3);stub(-1,0);
 for(const auto&A:types){edges=A;sort(edges.begin(),edges.end());weight_masks();lengths(0,b);}
 cout<<"t="<<t<<" core="<<types.size()<<" cycle="<<cycles<<" equality="<<eq<<" cap="<<cap<<" survivors="<<alive<<"\n";
}
