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
int mult=1,serial=0; bool canon=true;
unsigned long long levels[9],leaves,wins,hist[513],calls[9],first;
uint64_t leftmask,rightmask,ymask,allmask;
bool sep(int l,int r){if(l+1>=r)return true;int low=*min_element(seed+l,seed+r),hi=*max_element(seed+l,seed+r);
 int a=n,b=-1;for(int i=l;i+1<r;i++){a=min(a,seed[i]);b=max(b,seed[i]);if(b-a==i-l&&(a==low||b==hi)&&sep(l,i+1)&&sep(i+1,r))return true;}return false;}
bool avoid(){for(int a=0;a<n;a++)for(int b=a+1;b<n;b++)for(int c=b+1;c<n;c++)for(int d=c+1;d<n;d++){
 int w=seed[a],x=seed[b],y=seed[c],z=seed[d];if((y<w&&w<z&&z<x)||(x<z&&z<w&&w<y))return false;}return true;}
int flood(){uint64_t s[10]={};for(int i=0;i<n;i++)for(int j=0;j<n;j++)s[i+1]|=1ull<<(8*j+g[i][j]);
 bool change;do{change=false;for(int i=1;i<=n;i++){uint64_t x=s[i],y=(x>>8)|(x<<8),z=((x&leftmask)<<1)|((x&rightmask)>>1);uint64_t a=x|((s[i-1]|s[i+1])&y&z&allmask);change|=a!=x;s[i]=a;}}while(change);
 int f=0;for(int i=1;i<=n;i++)f+=popcount(s[i]);return f;}
int orient(){
 static int seedcol[8][8],seedsym[8][8],deps[512],queue[512];
 for(int i=0;i<n;i++)for(int j=0;j<n;j++){int k=g[i][j];seedcol[j][k]=i;seedsym[i][k]=j;}
 int tail=0,nn=n*n;
 for(int i=0;i<n;i++)for(int j=0;j<n;j++)for(int k=0;k<n;k++){
   int a=i*nn+j*n+k;
   int t=(i!=seedcol[j][k])+(j!=seedsym[i][k])+(k!=g[i][j]);deps[a]=t;
   if(!t)queue[tail++]=a;
 }
 for(int at=0;at<tail;at++){int a=queue[at],i=a/nn,j=a/n%n,k=a%n;
  if(i && i<=seedcol[j][k] && !--deps[a-nn])queue[tail++]=a-nn;
  if(i+1<n && i>=seedcol[j][k] && !--deps[a+nn])queue[tail++]=a+nn;
  if(j && j<=seedsym[i][k] && !--deps[a-n])queue[tail++]=a-n;
  if(j+1<n && j>=seedsym[i][k] && !--deps[a+n])queue[tail++]=a+n;
  if(k && k<=g[i][j] && !--deps[a-1])queue[tail++]=a-1;
  if(k+1<n && k>=g[i][j] && !--deps[a+1])queue[tail++]=a+1;
 }
 return tail;
}
int literal(){bool s[8][8][8]={};for(int i=0;i<n;i++)for(int j=0;j<n;j++)s[i][j][g[i][j]]=true;
 int a=n*n,old;do{old=a;for(int i=n-1;i>=0;i--)for(int j=n-1;j>=0;j--)for(int k=n-1;k>=0;k--)if(!s[i][j][k]&&((i&&s[i-1][j][k])||(i+1<n&&s[i+1][j][k]))&&((j&&s[i][j-1][k])||(j+1<n&&s[i][j+1][k]))&&((k&&s[i][j][k-1])||(k+1<n&&s[i][j][k+1]))){s[i][j][k]=true;a++;}}while(a!=old);return a;}
int orbit(){vector<array<int,8>> group;for(int a=0;a<2;a++)for(int b=0;b<2;b++)for(int c=0;c<2;c++){array<int,8> p{};
 for(int j=0;j<n;j++){int u=a?n-1-j:j,v=b?n-1-g[0][j]:g[0][j];if(c)swap(u,v);p[u]=v;}
 array<int,8> self{};copy(g[0],g[0]+n,self.begin());if(p<self)return 0;group.push_back(p);}
 sort(group.begin(),group.end());return unique(group.begin(),group.end())-group.begin();}
void layer(int i);
void cell(int i,int j,int t,const unsigned *masks){
 if(j==n){
 if(!i){mult=orbit();if(!mult)return;if(serial++%mod!=part)return;first++;}
 levels[i+1]+=mult;
 if(i+1==n){++calls[i];leaves+=mult;int count=mode==3?orient():mode==2?literal():flood();if((mode==1||mode==3) && calls[i]%8191==1 && count!=literal())abort();wins+=mult*(count==n*n*n);hist[count]+=mult;return;}
 const int u=mult;int a[8],b[8];for(int c=0;c<n;c++){int z=g[i][c];a[c]=co[c];b[z]=sy[z];co[c]=tr[a[c]].next[z];sy[z]=tr[b[z]].next[c];}
 layer(i+1);mult=u;copy(a,a+n,co);copy(b,b+n,sy);return;
 }
 unsigned m=masks[j]&tr[t].mask;while(m){int z=countr_zero(m);m&=m-1;g[i][j]=z;cell(i,j+1,tr[t].next[z],masks);}
}
void layer(int i){unsigned masks[8];for(int j=0;j<n;j++){unsigned m=tr[co[j]].mask, out=0;while(m){int z=countr_zero(m);m&=m-1;if(tr[sy[z]].mask>>j&1)out|=1u<<z;}if(!out)return;masks[j]=out;}cell(i,0,0,masks);}
int main(int argc,char**argv){n=atoi(argv[1]);part=argc>2?atoi(argv[2]):0;mod=argc>3?atoi(argv[3]):1;mode=argc>4?atoi(argv[4]):0;
 for(int y=0;y<n;y++)for(int z=0;z<n;z++){auto m=1ull<<(8*y+z);if(z+1<n)leftmask|=m;if(z)rightmask|=m;allmask|=m;}
 iota(seed,seed+n,0);int p=0;do{bool s=sep(0,n);if(s!=avoid())abort();if(!s)continue;p++;int t=0;for(int i=0;i<n;i++){int z=seed[i],v=tr[t].next[z];if(v<0){v=tr.size();tr[t].next[z]=v;tr[t].mask|=1u<<z;tr.emplace_back();}t=v;}}while(next_permutation(seed,seed+n));
 layer(0);printf("n=%d part=%d of=%d mode=%d sep=%d leaves=%llu wins=%llu counts",n,part,mod,mode,p,leaves,wins);
 for(int i=1;i<=n;i++)printf(" %llu",levels[i]);printf(" calls");for(int i=0;i<n;i++)printf(" %llu",calls[i]);printf("\nclosure");for(int i=1;i<=n*n*n;i++)if(hist[i])printf(" %d:%llu",i,hist[i]);puts("");}
