#include "gtools.h"
static int claw(int n,int *a){for(int v=0;v<n;++v)for(int s=a[v];s;s&=s-1){int i=__builtin_ctz((unsigned int)s);int x=(s&(s-1))&~a[i];for(;x;x&=x-1){int j=__builtin_ctz((unsigned int)x);if((x&(x-1))&~a[j])return 1;}}return 0;}
static int net(int n,int *a){for(int i=0;i<n;++i)for(int s=a[i]&(~((1<<(i+1))-1));s;s&=s-1){int j=__builtin_ctz((unsigned int)s);for(int t=(s&(s-1))&a[j];t;t&=t-1){int k=__builtin_ctz((unsigned int)t);
 int x=a[i]&~(a[j]|a[k]),y=a[j]&~(a[i]|a[k]),z=a[k]&~(a[i]|a[j]);
 if(!x||!y||!z)continue;
 for(;x;x&=x-1){int p=__builtin_ctz((unsigned int)x);for(int w=y&~a[p];w;w&=w-1){int q=__builtin_ctz((unsigned int)w);if(z&~(a[p]|a[q]))return 1;}}
 }}return 0;}

int fhmfast(graph *g,int n,int maxn){int a[16]={0};for(int i=0;i<n;++i)for(int j=0;j<n;++j)if(ISELEMENT(g+i,j))a[i]|=1<<j; (void)maxn;return claw(n,a)||net(n,a);}
