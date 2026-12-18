#include "gtools.h"
static unsigned rev32(unsigned x) {
 x=((x>>1)&0x55555555u)|((x&0x55555555u)<<1);
 x=((x>>2)&0x33333333u)|((x&0x33333333u)<<2);
 x=((x>>4)&0x0f0f0f0fu)|((x&0x0f0f0f0fu)<<4);
 return __builtin_bswap32(x);
}
int fhmlast(graph *g,int n,int maxn){
 (void)maxn;
 unsigned a[16],L=1u<<(n-1),full=(L<<1)-1;
 for(int i=0;i<n;++i)a[i]=rev32((unsigned)g[i])&full;
 unsigned M=a[n-1];
 for(unsigned v=M;v;v&=v-1){
   unsigned i=__builtin_ctz(v), B=((v&(v-1))&~a[i]);
   for(unsigned x=B;x;x&=x-1)if((x&(x-1))&~a[__builtin_ctz(x)])return 1;
   B=a[i]&~M&~L;
   for(unsigned x=B;x;x&=x-1)if((x&(x-1))&~a[__builtin_ctz(x)])return 1;
 }
 if(n<6)return 0;
 for(int i=0;i<n-2;++i)
 for(unsigned b=a[i]&~((2u<<i)-1);b;b&=b-1){
   int j=__builtin_ctz(b);
   for(unsigned c=(b&(b-1))&a[j];c;c&=c-1){
     int k=__builtin_ctz(c), m=((M>>i)&1u)+((M>>j)&1u)+((M>>k)&1u);
     if(k<n-1&&m!=1)continue;
     unsigned X=a[i]&~(a[j]|a[k]), Y=a[j]&~(a[i]|a[k]), Z=a[k]&~(a[i]|a[j]);
     if(k<n-1){if(X&L)X=L;else if(Y&L)Y=L;else Z&=L;}
     if(!Y||!Z)continue;
     for(;X;X&=X-1){unsigned ap=a[__builtin_ctz(X)];for(unsigned y=Y&~ap;y;y&=y-1)if(Z&~(ap|a[__builtin_ctz(y)]))return 1;}
   }
 }
 return 0;
}
