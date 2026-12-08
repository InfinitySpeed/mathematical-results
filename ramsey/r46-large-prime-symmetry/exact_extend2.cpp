#include <bits/stdc++.h>
using namespace std; using U=uint64_t;
struct Cnf {
 U mask; int mindeg,maxdeg;
 vector<U> pos,neg,found; array<int,36> order;
 unsigned long long nodes=0;
 void solve(U r,U b){ // r=RED assigned, b=BLUE assigned
  ++nodes;
  while(true){
   if(r&b || __builtin_popcountll(r)>maxdeg || __builtin_popcountll(mask&~b)<mindeg)return;
   U mustR=0,mustB=0;
   for(U c:pos) if(!(c&r)) {
     U t=c&~b; if(!t)return; if(!(t&(t-1)))mustR|=t;
   }
   for(U c:neg) if(!(c&b)) {
     U t=c&~r; if(!t)return; if(!(t&(t-1)))mustB|=t;
   }
   U free=mask&~(r|b);
   if(__builtin_popcountll(r)==maxdeg)mustB|=free;
   if(__builtin_popcountll(mask&~b)==mindeg)mustR|=free;
   if(!(mustB|mustR))break;
   r|=mustR;b|=mustB;
  }
  U free=mask&~(r|b);
  if(!free){found.push_back(r);return;}
  int v=0;while(!(free&(1ULL<<order[v])))++v;
  U a=1ULL<<order[v]; solve(r|a,b);solve(r,b|a);
 }
};
int get(U&s){int r=__builtin_ctzll(s);s&=s-1;return r;}
void cls(const U* g,U s,int k,U acc,vector<U> &v){
 if(!k){v.push_back(acc);return;}
 while(__builtin_popcountll(s)>=k){auto u=get(s);cls(g,s&g[u],k-1,acc|(1ULL<<u),v);}
}
bool has(const U *g,U s,int k){
 if(k==1)return s;
 if(k==2){while(s){auto u=get(s);if(s&g[u])return true;}return false;}
 while(__builtin_popcountll(s)>=k){auto u=get(s);if(has(g,s&g[u],k-1))return true;}
 return false;
}
int main(int argc,char **argv){
 ifstream in(argv[1]); string s;
 int nr=0,q=atoi(argv[2]), candidates=0,last=0;
 while(in>>s){
  U g[35]{},h[35]{},all=(1ULL<<35)-1;int p=0;
  if(s[0]-63!=35) throw runtime_error("bad seed order");
  for(int j=1;j<35;j++) for(int i=0;i<j;i++,p++){if(((s[1+p/6]-63)>>(5-p%6))&1)g[i]|=1ULL<<j,g[j]|=1ULL<<i;}
  for(int u=0;u<35;u++)h[u]=all&~(g[u]|(1ULL<<u));
  if(has(g,all,4)||has(h,all,6)) throw runtime_error("invalid input graph");
  for(int del=0;del<35;del++)for(int del2=del+1;del2<35;del2++){
   Cnf z{}; z.mask=all^(1ULL<<del)^(1ULL<<del2);
   z.mindeg=11-q;z.maxdeg=17;cls(g,z.mask,3,0,z.neg);cls(h,z.mask,5,0,z.pos);
   iota(z.order.begin(),z.order.end(),0);
   array<int,36> counts{};
   for(U c:z.neg)while(c)++counts[get(c)];for(U c:z.pos)while(c)++counts[get(c)];
   sort(z.order.begin(),z.order.end(),[&](int a,int b){return counts[a]>counts[b] || (counts[a]==counts[b]&&a<b);});
   z.solve(0,0);
   bool ext=false;
   int J=z.found.size();
   vector<uint8_t> status((size_t)J*J);
   for(int a=0;a<J;a++)for(int b=a;b<J;b++){
      U x=z.found[a],y=z.found[b];
      status[(size_t)a*J+b]=(!has(g,x&y,2) ? 1:0) + (!has(h,z.mask&~(x|y),4) ? 2:0);
   }
   for(int a=0;a<J;a++)for(int b=a;b<J;b++){
     int ab=status[(size_t)a*J+b]; if(!ab)continue;
     for(int c=b;c<J;c++){
      int ac=status[(size_t)a*J+c],bc=status[(size_t)b*J+c]; if(!ac||!bc)continue;
      U x=z.found[a],y=z.found[b],w=z.found[c];
      for(int pat=0;pat<8;pat++){
        int r1=pat&1,r2=(pat>>1)&1,r3=(pat>>2)&1;
        if(!(ab&(r1?1:2))||!(ac&(r2?1:2))||!(bc&(r3?1:2)))continue;
        if(pat==7 && (x&y&w))continue;
        if(pat==0 && has(h,z.mask&~(x|y|w),3))continue;
        int d1=r1+r2+__builtin_popcountll(x),d2=r1+r3+__builtin_popcountll(y),d3=r2+r3+__builtin_popcountll(w);
        if(d1<11||d2<11||d3<11||d1>17||d2>17||d3>17)continue;
        ext=true;cout<<"WIT seed "<<nr<<" del "<<del<<" "<<del2<<" N "<<x<<" "<<y<<" "<<w<<" pat "<<pat<<"\n";
      }
     }
   }
   cout<<"case "<<nr<<' '<<del<<' '<<del2<<" extension "<<ext<<" choices "<<z.found.size()<<" nodes "<<z.nodes<<'\n'<<flush;
   ++candidates;last+=ext;
  }
  ++nr;
 }
 cout<<"total "<<candidates<<" extendible "<<last<<"\n";
}
