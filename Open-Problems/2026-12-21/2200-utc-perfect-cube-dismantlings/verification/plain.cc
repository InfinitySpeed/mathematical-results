#include <algorithm>
#include <array>
#include <bit>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <numeric>
using namespace std;
struct Node {array<int,8> next; unsigned mask=0;Node(){next.fill(-1);}};
vector<Node> tr(1);
int n,co[8],sy[8],g[8][8],seed[8],part,mod,mode;
unsigned long long levels[9],leaves,wins,hist[513],calls[9],first;
uint64_t leftmask,rightmask,ymask,allmask;
bool sep(int l,int r){if(l+1>=r)return true;int low=*min_element(seed+l,seed+r),hi=*max_element(seed+l,seed+r);
 int a=n,b=-1;for(int i=l;i+1<r;i++){a=min(a,seed[i]);b=max(b,seed[i]);if(b-a==i-l&&(a==low||b==hi)&&sep(l,i+1)&&sep(i+1,r))return true;}return false;}
bool avoid(){for(int a=0;a<n;a++)for(int b=a+1;b<n;b++)for(int c=b+1;c<n;c++)for(int d=c+1;d<n;d++){
 int w=seed[a],x=seed[b],y=seed[c],z=seed[d];if((y<w&&w<z&&z<x)||(x<z&&z<w&&w<y))return false;}return true;}
int flood(){uint64_t s[10]={};for(int i=0;i<n;i++)for(int j=0;j<n;j++)s[i+1]|=1ull<<(8*j+g[i][j]);
 bool change;do{change=false;for(int i=1;i<=n;i++){uint64_t x=s[i],y=(x>>8)|(x<<8),z=((x&leftmask)<<1)|((x&rightmask)>>1);uint64_t a=x|((s[i-1]|s[i+1])&y&z&allmask);change|=a!=x;s[i]=a;}}while(change);
 int f=0;for(int i=1;i<=n;i++)f+=popcount(s[i]);return f;}
int literal(){bool s[8][8][8]={};for(int i=0;i<n;i++)for(int j=0;j<n;j++)s[i][j][g[i][j]]=true;
 int a=n*n,old;do{old=a;for(int i=n-1;i>=0;i--)for(int j=n-1;j>=0;j--)for(int k=n-1;k>=0;k--)if(!s[i][j][k]&&((i&&s[i-1][j][k])||(i+1<n&&s[i+1][j][k]))&&((j&&s[i][j-1][k])||(j+1<n&&s[i][j+1][k]))&&((k&&s[i][j][k-1])||(k+1<n&&s[i][j][k+1]))){s[i][j][k]=true;a++;}}while(a!=old);return a;}
void rec(int i,int j,int t){calls[i]++;
 if(j==n){if(!i){if((first++%mod)!=unsigned(part))return;}levels[i+1]++;if(i+1==n){++leaves;int count=mode==2?literal():flood();if(mode==1 && leaves%8191==1 && count!=literal())abort();wins+=count==n*n*n;hist[count]++;return;}rec(i+1,0,0);return;}
 const int u=co[j];unsigned m=tr[t].mask&tr[u].mask;
 while(m){int z=countr_zero(m);m&=m-1;const int v=sy[z],w=tr[v].next[j];if(w<0)continue;
 co[j]=tr[u].next[z];sy[z]=w;g[i][j]=z;rec(i,j+1,tr[t].next[z]);co[j]=u;sy[z]=v;}
}
int main(int argc,char**argv){n=atoi(argv[1]);part=argc>2?atoi(argv[2]):0;mod=argc>3?atoi(argv[3]):1;mode=argc>4?atoi(argv[4]):0;
 for(int y=0;y<n;y++)for(int z=0;z<n;z++){auto m=1ull<<(8*y+z);if(z+1<n)leftmask|=m;if(z)rightmask|=m;allmask|=m;}
 iota(seed,seed+n,0);int p=0;do{bool s=sep(0,n);if(s!=avoid())abort();if(!s)continue;p++;int t=0;for(int i=0;i<n;i++){int z=seed[i],v=tr[t].next[z];if(v<0){v=tr.size();tr[t].next[z]=v;tr[t].mask|=1u<<z;tr.emplace_back();}t=v;}}while(next_permutation(seed,seed+n));
 rec(0,0,0);printf("n=%d part=%d of=%d mode=%d sep=%d leaves=%llu wins=%llu counts",n,part,mod,mode,p,leaves,wins);
 for(int i=1;i<=n;i++)printf(" %llu",levels[i]);printf(" calls");for(int i=0;i<n;i++)printf(" %llu",calls[i]);printf("\nclosure");for(int i=1;i<=n*n*n;i++)if(hist[i])printf(" %d:%llu",i,hist[i]);puts("");}
