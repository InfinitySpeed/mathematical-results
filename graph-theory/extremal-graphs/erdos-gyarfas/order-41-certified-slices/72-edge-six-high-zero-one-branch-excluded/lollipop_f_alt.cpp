
#include <algorithm>
#include <array>
#include <cstdint>
#include <iostream>
#include <vector>
using namespace std;
struct Search{
uint64_t A[41]={}; vector<int> W; vector<int> leaves; int cur=0;
long long tested=0,seeds=0,pre=0,sat=0,cap=100000000,mx=0;
void edge(int a,int b){A[a]^=1ull<<b;A[b]^=1ull<<a;}
bool path(int a,int b,int len,uint64_t V){
 if(len==1)return A[a]>>b&1;
 uint64_t C=A[a]&~V&~(1ull<<b);
 while(C){int j=__builtin_ctzll(C);C&=C-1;if(path(j,b,len-1,V|(1ull<<j)))return true;}
 return false;
}
 bool join(int a,int b,int len){
  vector<pair<int,uint64_t>> front;
  auto gen=[&](auto&& rec,int v,int r,uint64_t mask)->void{
   if(!r){front.emplace_back(v,mask);return;}
   uint64_t cand=A[v]&~mask&~(1ull<<b);
   while(cand){int u=__builtin_ctzll(cand);cand&=cand-1;rec(rec,u,r-1,mask|(1ull<<u));}
  };
  auto scan=[&](auto&& rec,int v,int r,uint64_t mask)->bool{
   if(!r){for(auto [w,x]:front)if(w==v&&(x&mask)==(1ull<<v))return true;return false;}
   uint64_t cand=A[v]&~mask&~(1ull<<a);
   while(cand){int u=__builtin_ctzll(cand);cand&=cand-1;if(rec(rec,u,r-1,mask|(1ull<<u)))return true;}
   return false;
  };
  gen(gen,a,len/2,1ull<<a);return scan(scan,b,(len+1)/2,1ull<<b);
 }
bool ok(int a,int b){return !A[b]||(!join(a,b,3)&&!join(a,b,7));}
bool extend16(int a,int b){return !A[b]||!path(a,b,15,1ull<<a);}
bool bad(){
 for(int a=0;a<41;a++){uint64_t C=A[a]&~((1ull<<(a+1))-1);while(C){
  int b=__builtin_ctzll(C);C&=C-1;if(path(a,b,31,1ull<<a))return true;
 }}return false;
}
void lay(int i,int next){
 if(++tested>cap||sat)return;
 if(i==(int)W.size()){pre++;sat+=!bad();return;}
 int a=W[i];
 for(int b=35;b<=min(40,next);b++)if(ok(a,b)&&extend16(a,b)){
  edge(a,b);lay(i+1,max(next,b+1));edge(a,b);if(tested>cap||sat)return;
 }
}
void seed(int i,int next){
 if(i==(int)leaves.size()){seeds++;lay(0,next);return;}
 int a=leaves[i];
 for(int b=35;b<=min(39,next);b++)for(int c=b+1;c<=min(40,next+(b==next));c++){
  if(!ok(a,b)||!extend16(a,b))continue;edge(a,b);
  if(ok(a,c)&&extend16(a,c)){edge(a,c);seed(i+1,max(next,c+1));edge(a,c);}
  edge(a,b);if(tested>cap||sat)return;
 }
}
vector<int> leg(int l,int begin=-1){
 vector<int> out;int x=begin;
 if(begin==-1){x=cur++;leaves.push_back(x);}
 for(int j=1;j<=l;j++){edge(x,cur);x=cur++;if(j<l)out.push_back(x);}
 leaves.push_back(x);return out;
}
void build(vector<int> a,vector<int> b={}){
 vector<vector<int>> ps; if(b.size()){int r=cur++;for(int x:b)ps.push_back(leg(x,r));}
 for(int x:a) ps.push_back(leg(x));
 for(auto p:ps)W.insert(W.end(),p.begin(),p.end());
 if(cur!=35)throw 1;seed(0,35);
}
};


struct Weighted{
 vector<pair<int,int>> A[11]; int I[5],J[5]; long long seed=0,nodes=0,pre=0,sat=0,limits=0;
 array<int,5> mate{},dist{}; int m,T;
 void edge(int a,int b,int w){A[a].push_back({b,w});A[b].push_back({a,w});}
 void del(int a,int b){A[a].pop_back();A[b].pop_back();}
 uint64_t lengths(int a,int b,int vis){
  if(a==b)return 1;
  uint64_t x=0;for(auto [j,w]:A[a])if(!(vis>>j&1))x|=lengths(j,b,vis|1<<j)<<w;
  return x&0xffffffffull;
 }
 void submit(int stem,int loop,const vector<int>& cycles){
  seed++;Search Q;Q.cap=3000000;int x=5;
  for(int i=0;i<5;i++){Q.edge(i,35+I[i]);Q.edge(i,35+J[i]);}
  vector<vector<int>> W;
  for(int i=0;i<5;i++)if(i<mate[i]){
   int a=i;vector<int>P;
   for(int j=1;j<dist[i];j++){Q.edge(a,x);a=x++;P.push_back(a);}
   Q.edge(a,mate[i]);W.push_back(P);
  }
  {int a=T;vector<int>P;
   for(int j=1;j<stem;j++){Q.edge(a,x);a=x++;P.push_back(a);}
   Q.edge(a,x);int start=x;
   for(int j=0;j<loop;j++){Q.edge(start+j,start+(j+1)%loop);if(j)P.push_back(start+j);x++;}W.push_back(P);
  }
  for(int k:cycles){int start=x;vector<int>P;for(int j=0;j<k;j++){Q.edge(start+j,start+(j+1)%k);P.push_back(start+j);x++;}W.push_back(P);}
  if(x!=35)throw 1;
  sort(W.begin(),W.end(),[](auto&a,auto&b){return a.size()>b.size();});
  for(auto &P:W)Q.W.insert(Q.W.end(),P.begin(),P.end());
  reverse(Q.W.begin(),Q.W.end());Q.lay(0,41);nodes+=Q.tested;pre+=Q.pre;sat+=Q.sat;limits+=Q.tested>Q.cap;
 }
 void go(int U,int sum){
  if(!U){
   for(int stem=1;sum+stem+3<=33;stem++)for(int loop=3;loop+stem+sum<=33;loop++)if(cyc(loop)||loop==13||(loop==3&&stem>=2)){
   vector<int> cy;
   auto parts=[&](auto&& rec,int l,int s)->void{
    if(!s){submit(stem,loop,cy);return;}
    for(int k=l;k<=s;k++)if(cyc(k)){cy.push_back(k);rec(rec,k,s-k);cy.pop_back();}
   };
   parts(parts,3,33-sum-stem-loop); }return;
  }
  int a=31-__builtin_clz((unsigned)U);U^=1<<a;
  for(int b=a-1;b>=0;b--)if(U>>b&1){
   mate[a]=b;mate[b]=a;uint64_t all=lengths(b,a,1<<b);
   int rem=__builtin_popcount((unsigned)U)/2,maxv=29-sum-rem;
   for(int d=maxv;d>=1;d--){
    if(d<=0)continue;bool bad=false;for(int f:{4,8,16,32})if(f>d&&(all>>(f-d)&1))bad=true;
    if(bad)continue;
    dist[a]=dist[b]=d;edge(a,b,d);go(U^(1<<b),sum+d);del(a,b);
   }
  }
 }
  vector<array<int,5>> autom;
 void init_aut(){
  array<int,6> p={0,1,2,3,4,5};
  do {array<int,5> v{};bool ok=true;
   for(int a=0;a<5;a++){int x=min(p[I[a]],p[J[a]]),y=max(p[I[a]],p[J[a]]),l=0;
    for(;l<5;l++)if(I[l]==x&&J[l]==y)break;
    if(l==5){ok=false;break;}v[a]=l;
   }
   if(ok)autom.push_back(v);
  }while(next_permutation(p.begin(),p.end()));
 }
 bool cyc(int k){return k==5||k==6||k==7||k==9||k==10||k==11||k==12;}
void run(int mask){m=mask;int p=0,j=0;for(int a=0;a<6;a++)for(int b=a+1;b<6;b++,j++)if(mask>>j&1){I[p]=a;J[p]=b;edge(p,5+a,1);edge(p,5+b,1);p++;}
 if(p!=5)throw 2;init_aut();for(T=4;T>=0;T--){bool rep=true;for(auto v:autom)if(v[T]<T){rep=false;break;}if(!rep)continue;mate.fill(-1);go(31^(1<<T),0);}}
};
int main(){
 uint64_t seeds=0,nodes=0,pre=0,sat=0,limits=0;
 for(int m:{31,47,61,107,121,122,617,632,659,662,684,692}){Weighted Q;Q.run(m);seeds+=Q.seed;nodes+=Q.nodes;pre+=Q.pre;sat+=Q.sat;limits+=Q.limits;cout<<m<<' '<<Q.seed<<' '<<Q.nodes<<' '<<Q.pre<<' '<<Q.sat<<' '<<Q.limits<<endl;}
 cerr<<"FINAL "<<seeds<<' '<<nodes<<' '<<pre<<' '<<sat<<' '<<limits<<endl;
}
