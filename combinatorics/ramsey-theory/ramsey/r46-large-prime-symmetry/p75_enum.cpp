#include <bits/stdc++.h>
using namespace std; using U=uint64_t;
constexpr U B=127;
int low(U &x){int v=__builtin_ctzll(x);x&=x-1;return v;}
bool has(const U *A,U s,int k) {
 if(k<=0)return true;
 if(k==1)return s;
 if(k==2){while(s){int u=low(s);if(A[u]&s)return true;}return false;}
 while(__builtin_popcountll(s)>=k){int u=low(s);if(has(A,s&A[u],k-1))return true;}return false;
}
struct Graph{
 U g[35]{},h[35]{};
 void seti(int a,int t){
  for(int u=0;u<7;u++){
   U r=0;for(int d=1;d<=3;d++)if(t>>(d-1)&1)r|=(1ULL<<((u+d)%7))|(1ULL<<((u+7-d)%7));
   g[a*7+u]=(g[a*7+u]&~(B<<(a*7)))|(r<<(a*7));
  }
 }
 void setx(int a,int b,U m){
  for(int u=0;u<7;u++){
   U r=((m<<u)|(m>>(7-u)))&B;
   g[a*7+u]=(g[a*7+u]&~(B<<(b*7)))|(r<<(b*7));
   for(int v=0;v<7;v++){
    U bit=1ULL<<(a*7+u);
    if((r>>v)&1)g[b*7+v]|=bit;else g[b*7+v]&=~bit;
   }
  }
 }
 bool ok(int n,int a,int b) {
   U mask=(1ULL<<n)-1;
   for(int u=0;u<n;u++)h[u]=mask&~(g[u]|(1ULL<<u));
   return !has(g,mask,a)&&!has(h,mask,b);
 }
 bool final(){
   constexpr U mask=(1ULL<<35)-1;
   for(int u=0;u<35;u++){
     h[u]=mask&~(g[u]|(1ULL<<u));
     int d=__builtin_popcountll(g[u])+(u>=21);
     if(d<11||d>17)return false;
   }
   // Any new violation must include a point in each last block.
   // Use cyclic automorphism to fix one point in A (vertex 21).
   U A=B<<21, B0=B<<28, rest=(1ULL<<28)-1;
   for(U q=g[21]&B0;q;){int v=low(q); if(has(g,g[21]&g[v],2))return false;}
   for(U q=h[21]&B0;q;){int v=low(q); if(has(h,h[21]&h[v],4))return false;}
   return true;
 }
};
int rot(int x){int a=x;for(int i=1;i<7;i++){a=((a<<1)|(a>>6))&127;if(a<x)return a;}return x;}
int minrot(int x){int a=x,r=x;for(int i=1;i<7;i++){a=((a<<1)|(a>>6))&127;r=min(r,a);}return r;}
vector<int> ys[7][7], yscan[7][7], as[7][7], ascan[7][7], ab[7];
const vector<int> types={1,2,3,4,5,6};
int main(){
 Graph p;
 for(int a:types)for(int b:types){
   p.seti(0,a);p.seti(1,b);
   for(int x=0;x<128;x++){
     p.setx(0,1,x);
     if(p.ok(14,4,5)){ys[a][b].push_back(x);if(minrot(x)==x)yscan[a][b].push_back(x);}
     if(p.ok(14,4,6)){as[a][b].push_back(x);if(minrot(x)==x)ascan[a][b].push_back(x);}
     if(a==1 && __builtin_popcount(b)==1 && p.ok(14,3,6))ab[b].push_back(x);
   }
 }
 for(int x:{1,2,4})cerr<<"AB slope "<<x<<" raw combinations "<<ab[x].size()<<"\n";
 long long seen=0,total=0,totalA=0,totalB=0,totalCross=0,wit=0;
 Graph G;
 for(int a:types) for(int b:types)if(b>=a) for(int c:types)if(c>=b){
  G.seti(0,a);G.seti(1,b);G.seti(2,c);
  int cc=0,rA=0,rB=0;
  for(int x:yscan[a][b])for(int y:yscan[a][c])for(int z:ys[b][c]){
   G.setx(0,1,x);G.setx(0,2,y);G.setx(1,2,z);++seen;
   if(!G.ok(21,4,5))continue;
   ++cc;++total;
   auto attachments = [&](int t){
     vector<array<int,3>> out;
     G.seti(3,t);
     for(int d:ascan[a][t])for(int e:as[b][t])for(int f:as[c][t]){
       int D=2*__builtin_popcount(t)+__builtin_popcount(d)+__builtin_popcount(e)+__builtin_popcount(f)+1;
       if(D<8||D>17)continue; // At most three links across A and B.
       G.setx(0,3,d);G.setx(1,3,e);G.setx(2,3,f);
       if(G.ok(28,4,6))out.push_back({d,e,f});
     }
     return out;
   };
   const auto at=attachments(1);totalA+=at.size();rA+=at.size();
   if(at.empty())continue;
   for(int t:{1,2,4}){
    auto bt=attachments(t);totalB+=bt.size();rB+=bt.size();
    if(bt.empty())continue;
    G.seti(3,1);G.seti(4,t);
    for(const auto&A:at){
      G.setx(0,3,A[0]);G.setx(1,3,A[1]);G.setx(2,3,A[2]);
      for(const auto&Bb:bt){
        G.setx(0,4,Bb[0]);G.setx(1,4,Bb[1]);G.setx(2,4,Bb[2]);
        for(int w:ab[t]){
           G.setx(3,4,w);++totalCross;
           if(!G.final())continue;
           // Direct full two-color check on all 35 moved vertices.
           if(!G.ok(35,4,6))throw runtime_error("bad local decision");
           ++wit;
           cout<<"WIT "<<a<<" "<<b<<" "<<c<<" "<<x<<" "<<y<<" "<<z<<" : "<<1<<" "<<t<<" "<<w<<" A";
           for(int i:A)cout<<" "<<i;cout<<" B";for(int i:Bb)cout<<" "<<i;cout<<"\n"<<flush;
           for(int i=0;i<36;i++)for(int j=0;j<36;j++){
              int v=(i==35||j==35)?(i!=j&&min(i,j)>=21):((G.g[i]>>j)&1);
              cout<<v<<(j==35?'\n':' ');
           }
           cout<<flush;
        }
      }
    }
   }
  }
  cerr<<"types "<<a<<" "<<b<<" "<<c<<" Y "<<cc<<" A "<<rA<<" B "<<rB<<"\n"<<flush;
 }
 cerr<<"DONE Y-candidates "<<seen<<" validY "<<total<<" A "<<totalA<<" B "<<totalB<<" matched "<<totalCross<<" WIT "<<wit<<"\n";
}
