#include<bits/stdc++.h>
using namespace std;
using K=__uint128_t;
struct Hash { size_t operator()(K k) const {return hash<uint64_t>{}(uint64_t(k)) ^ (hash<uint64_t>{}(uint64_t(k>>64))*0x9E3779B97F4A7C15ULL); } };
struct Can {
 int n;unsigned A[16];K best=~K(0);int P[16],E[16];
 static unsigned mix(unsigned* A,unsigned M){unsigned C=0;for(;M;M&=M-1)C|=A[__builtin_ctz(M)];return C;}
 void go(int depth, int k,int* cells){
  bool stable=false;while(!stable){
   stable=true;int tmp[16],c=0;
   for(int i=0;i<k;i++){
    unsigned mask=cells[i];if(!(mask&(mask-1))){tmp[c++]=mask;continue;}
    pair<K,unsigned> lot[16];int j=0;
    for(unsigned m=mask;m;m&=m-1){int v=__builtin_ctz(m);K x=0;for(int l=0;l<k;l++)x=x*16+__builtin_popcount(A[v]&cells[l]);lot[j++]={x,1u<<v};}
    sort(lot,lot+j);for(int l=0;l<j;){int b=l+1;unsigned val=lot[l].second;while(b<j&&lot[b].first==lot[l].first)val|=lot[b++].second;tmp[c++]=val;l=b;}
   }
   if(c!=k){stable=false;k=c;copy(tmp,tmp+c,cells);}
  }
  if(k==n){int V[16];for(int i=0;i<n;i++)V[i]=__builtin_ctz(cells[i]);K S=0;int t=0;for(int i=0;i<n;i++)for(int j=0;j<i;j++,t++)if(A[V[i]]>>V[j]&1)S|=K(1)<<t;best=min(best,S);return;}
  int pos=-1;for(int i=0;i<k;i++)if(cells[i]&(cells[i]-1)){if(pos<0||__builtin_popcount(cells[i])<__builtin_popcount(cells[pos]))pos=i;}
  for(unsigned b=cells[pos];b;b&=b-1){unsigned v=b&-b;int C[16];copy(cells,cells+pos,C);C[pos]=v;C[pos+1]=cells[pos]^v;copy(cells+pos+1,cells+k,C+pos+2);go(depth+1,k+1,C);}
 }
 K canon(int n0){n=n0;int d[16]{},C[16],k=0;for(int i=0;i<n;i++)d[__builtin_popcount(A[i])]|=1u<<i;for(int i=0;i<n;i++)if(d[i])C[k++]=d[i];best=~K(0);go(0,k,C);return best;}
};
int main(int argc,char**argv){
 int base=atoi(argv[1]);int n=base+1;int maxedges=argc>2?atoi(argv[2]):100;
 int k,m;unordered_set<K,Hash> keys;long long tests=0;
 while(cin>>k>>m){
  Can G;
  for(int i=0;i<k;i++)G.A[i]=0;for(int a,b,i=0;i<m;i++){cin>>a>>b;G.A[a]|=1u<<b;G.A[b]|=1u<<a;}
  if(k!=base)continue;
  unsigned U=1;
  for(int i=0;i<k;i++)U|=Can::mix(G.A,U);
  if(U!=(1u<<k)-1)continue;
  for(unsigned z=1;z<(1u<<k);z++){
   if(m+__builtin_popcount(z)>maxedges)continue;
   G.A[k]=z;for(unsigned r=z;r;r&=r-1)G.A[__builtin_ctz(r)]|=1u<<k;
   keys.insert(G.canon(n));tests++;
   for(unsigned r=z;r;r&=r-1)G.A[__builtin_ctz(r)]^=1u<<k;
  }
 }
 vector<K> W(keys.begin(),keys.end());sort(W.begin(),W.end());for(K z:W){cout<<n<<" "<<(__builtin_popcountll((uint64_t)z)+__builtin_popcountll((uint64_t)(z>>64)));int t=0;for(int i=0;i<n;i++)for(int j=0;j<i;j++,t++)if(z>>t&1)cout<<" "<<j<<" "<<i;cout<<"\n";}
 cerr<<"order "<<n<<" tested "<<tests<<" unique "<<keys.size()<<" max edges "<<maxedges<<"\n";
}
