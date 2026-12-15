#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <limits>
#include <queue>
#include <vector>
using namespace std;
using Row=array<int64_t,4>;
constexpr int64_t inf=1LL<<55;
constexpr Row blank={inf,inf,inf,inf};
inline int lump(int i,int j){if(!i)return j;if(!j)return i;return 1+(i+j-2)%3;}
void add(Row& t,const Row& a,const Row& b){
 for(int i=0;i<4;++i)if(a[i]!=inf)
 for(int j=0;j<4;++j)if(b[j]!=inf){
  int k=lump(i,j); t[k]=min(t[k],a[i]+b[j]);
 }
}
int main(int argc,char**argv){
 int n=atoi(argv[1]);assert(n>1&&n<=19);
 int lim=1<<(n-1);
 vector<Row> p(size_t(lim)*n,blank), a=p;
 auto off=[&](int m,int v){return size_t(m)*n+v;};
 auto left=[&](int v){return (v+n-1)%n;};
 auto right=[&](int v){return (v+1)%n;};
 p[0][2]=1;
 for(int h=0;h<4*n;++h){
  vector<Row> z(p.begin(),p.begin()+n);
  for(int v=0;v<n;++v){add(p[v],z[left(v)],z[left(v)]);add(p[v],z[right(v)],z[right(v)]);}
 }
 for(int m=0;m<lim;++m){
  if(m){
   if(!(m&(m-1)))p[off(m,__builtin_ctz(m)+1)][0]=0;
   for(int v=0;v<n;++v){
    Row z=blank;
    for(int s=(m-1)&m;s;s=(s-1)&m) if(s<(m^s)) add(z,p[off(s,v)],p[off(m^s,v)]);
    for(int w:{left(v),right(v)})for(int c=0;c<4;++c)p[off(m,w)][c]=min(p[off(m,w)][c],z[c]);
   }
   using Ent=pair<int64_t,int>;
   priority_queue<Ent,vector<Ent>,greater<Ent>> Q;
   for(int v=0;v<n;++v)for(int c=0;c<4;++c)if(p[off(m,v)][c]!=inf)Q.emplace(p[off(m,v)][c],4*v+c);
   while(!Q.empty()){auto [b,s]=Q.top();Q.pop();int v=s/4,i=s%4;
    if(p[off(m,v)][i]!=b)continue;
    for(int j=1;j<=3;++j)if(p[v][j]!=inf){
     int c=lump(i,j);int64_t y=b+p[v][j];
     for(int w:{left(v),right(v)})if(y<p[off(m,w)][c]){
       p[off(m,w)][c]=y;Q.emplace(y,4*w+c);
     }
    }
   }
  }
  for(int v=0;v<n;++v){
   Row z=p[off(m,v)];
   // A nonempty forest is one tree plus a nonempty remaining forest, with proper mask parts.
   for(int s=(m-1)&m;s;s=(s-1)&m)add(z,p[off(s,v)],a[off(m^s,v)]);
   for(int j=0;j<3;++j){Row prev=z;add(z,prev,p[v]);}
   a[off(m,v)]=z;
  }
 }
 int64_t hi[3]={};uint64_t hash=0xcbf29ce484222325ULL;
 for(int m=1;m<lim;++m)for(int j=1;j<=3;++j){
  int64_t q=inf;
  for(int v=0;v<n;++v)q=min(q,a[off(m,v)][j]);
  assert(q<inf);if(argc>2)cerr<<m<<" "<<j<<" "<<q<<endl;hash=(hash^uint64_t(q))*0x100000001b3ULL;
  int64_t e=q-3+__builtin_popcount(m);
  if(e>=0)hi[e%3]=max(hi[e%3],e);
 }
 cout<<n<<" "<<hi[0]<<" "<<hi[1]<<" "<<hi[2]<<" "<<hex<<hash<<endl;
}

