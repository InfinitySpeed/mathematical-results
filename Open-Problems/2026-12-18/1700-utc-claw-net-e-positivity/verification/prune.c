#include "gtools.h"
int fhmprune(graph *g,int n,int maxn){
 unsigned a[16]={0},last=1u<<(n-1);
 for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if(ISELEMENT(g+i,j)){a[i]|=1u<<j;a[j]|=1u<<i;}
 // Complement interpretation: triangle plus an isolated vertex.
 for(int v=0;v<n;++v){
   unsigned x=a[v];
   while(x){int i=__builtin_ctz(x);x&=x-1;
      unsigned p=x&~a[i];while(p){int j=__builtin_ctz(p);p&=p-1;if(p&~a[j])return 1;}
   }
 }
 if(n<6)return 0;
 // On six vertices the induced degree sequence (3,3,3,1,1,1) characterizes the net.
 for(unsigned m=31;m<last;){
    unsigned s=m|last, p=s;int one=0,three=0;
    for(;p;p&=p-1){int d=__builtin_popcount(a[__builtin_ctz(p)]&s);if(d==1)++one;else if(d==3)++three;else break;}
    if(one==3&&three==3)return 1;
    unsigned b=m&-m,y=m+b;m=y|(((m^y)>>2)/b);
 }
 (void)maxn;
 return 0;
}
