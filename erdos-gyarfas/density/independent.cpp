#include <bits/stdc++.h>
extern "C" {
#include "nauty.h"
}
using std::string; using std::array; using std::unordered_set; using std::max; using std::cout; using std::endl;
using B=uint32_t;
using Adj=array<B,24>;
// Enumerate reachable endpoints of all simple paths of forbidden relevant lengths.
void walk(const Adj &a,int at,B seen,int k,B &forbid) {
 if(k==2 || k==6 || k==14)forbid|=B(1)<<at;
 if(k==14)return;
 for(B p=a[at]&~seen; p; p&=p-1){
   int v=__builtin_ctz(p);
   walk(a,v,seen|(B(1)<<v),k+1,forbid);
 }
}
string canon(const Adj &a,int n) {
 graph g[24],cg[24];
 int lab[24],ptn[24],orbits[24];
 static DEFAULTOPTIONS_GRAPH(options);
 options.getcanon=TRUE;
 statsblk stats;
 EMPTYGRAPH(g,1,n);
 for(int i=0;i<n;++i)for(int j=0;j<i;++j)
 if(a[i]&(B(1)<<j)) ADDONEEDGE(g,i,j,1);
 densenauty(g,lab,ptn,orbits,&options,&stats,1,n,cg);
 string c; c.reserve(n*3);
 for(int i=0;i<n;++i){
   B b=0;
   for(int j=0;j<n;++j) if(ISELEMENT(GRAPHROW(cg,i,1),j)) b|=B(1)<<j;
   for(int k=0;k<3;++k)c.push_back(char((b>>(8*k))&255U));
 }
 return c;
}
int main(int argc,char **argv){
 const int deficit=argc>1?atoi(argv[1]):10, maxord=argc>2?atoi(argv[2]):21;
 unordered_set<string> curr{string(3,'\0')},next;
 for(int n=1;n<maxord;++n){
   next.clear();
   int target=max(0,2*(n+1)-deficit);
   for(const auto &code:curr){
     Adj a={}; int m=0;
     for(int i=0;i<n;++i){
       for(int k=0;k<3;++k)a[i]|=B((unsigned char)code[3*i+k])<<(8*k);
       m+=__builtin_popcount(a[i]);
     }
     m/=2;
     if(m>=target) next.insert(canon(a,n+1));
     if(m+2<target)continue;
     for(int i=0;i<n;++i){
       B forbid=0;
       walk(a,i,B(1)<<i,0,forbid);
       a[n]=B(1)<<i; a[i]|=B(1)<<n;
       if(m+1>=target) next.insert(canon(a,n+1));
       B avail=((B(1)<<n)-1)&~((B(1)<<(i+1))-1)&~forbid;
       for(;avail;avail&=avail-1){
         int j=__builtin_ctz(avail);
         a[n]|=B(1)<<j; a[j]|=B(1)<<n;
         next.insert(canon(a,n+1));
         a[n]^=B(1)<<j; a[j]^=B(1)<<n;
       }
       a[i]^=B(1)<<n; a[n]=0;
     }
   }
   curr.swap(next);
   cout<<(n+1)<<" "<<curr.size()<<endl;
 }
}
