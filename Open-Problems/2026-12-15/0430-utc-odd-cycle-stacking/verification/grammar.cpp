#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <vector>
using namespace std;
// Each mask bit denotes one distinguished singleton at an input vertex.
// Each bit in P[v][k] and A[v][k] denotes a possible mask; k is total leaves.
int main(int argc,char**argv){
 int n=atoi(argv[1]), T=atoi(argv[2]), q=argc-3;assert(q<=5);
 int M=1<<q;
 vector<vector<uint32_t>> p(n,vector<uint32_t>(T+1)),A=p;
 p[0][1]=1;for(int j=0;j<q;++j)p[atoi(argv[3+j])][1]|=1u<<(1<<j);
 auto join=[&](uint32_t x,uint32_t y){
   uint32_t z=0;
   while(x){int a=__builtin_ctz(x);x&=x-1;uint32_t t=y;while(t){int b=__builtin_ctz(t);t&=t-1;if(!(a&b))z|=1u<<(a|b);}}
   return z;
 };
 int last=0; int mins[3]={};
 for(int k=1;k<=T;++k){
  if(k>1)for(int v=0;v<n;++v){uint32_t z=0;
    for(int a=1;a<=k/2;++a) z|=join(p[v][a],p[v][k-a]);
    p[(v+1)%n][k]|=z; p[(v+n-1)%n][k]|=z;
  }
  bool ok=false;
  for(int v=0;v<n;++v){A[v][k]=p[v][k];for(int a=1;a<k;++a)A[v][k]|=join(p[v][a],A[v][k-a]);ok|=(A[v][k]>>(M-1))&1u;}
  if(ok&&k>q&&!mins[(k-q)%3])mins[(k-q)%3]=k-q;
  if(k>=q+2&&!ok)last=k;
 }
 cout<<n<<" "<<T;for(int i=3;i<argc;++i)cout<<" "<<argv[i];cout<<" : "<<last<<" minima "<<mins[0]<<" "<<mins[1]<<" "<<mins[2]<<endl;
}

