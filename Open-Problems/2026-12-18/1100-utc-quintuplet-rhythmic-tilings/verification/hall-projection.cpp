#include <algorithm>
#include <array>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <vector>
using namespace std;
using U=uint64_t;
struct B {array<U,64> a{};};
int main(int argc,char**argv){
 int n=atoi(argv[1]),m=atoi(argv[2]),N=5*n,K=(N-1)/4,g=__builtin_popcount((unsigned)m)/5;
 long long limit=atoll(argv[3]),nodes=0;
 vector<int> id(K+1,-1); int p=N, c;
 if(g){p+=5;for(int j=5;j<=K;j+=5)if(m>>(j/5-1)&1)id[j]=p++;}
 else for(int j=1;j<=K;j++)if(j%5)id[j]=p++;
 c=p;if(g)for(int j=1;j<=K;j++)if(j%5)id[j]=c++;
 vector<vector<int>> rows;vector<pair<int,int>> ap;
 for(int d=1;d<=K;d++)if(id[d]>=0)for(int a=0;a+4*d<N;a++){
  int M=g?5*(32-__builtin_clz((unsigned)m)):K;
  if(d==M&&a> N-1-4*d-a)continue;
  vector<int> b={a,a+d,a+2*d,a+3*d,a+4*d,id[d]};
  if(d%5==0)b.push_back(N+a%5);
  rows.push_back(b);ap.push_back({a,d});
 }
 int r=(rows.size()+63)/64;if(r>64||p>128||n>31)return 2;vector<B> in(c),conf(rows.size());B avail;
 for(int i=0;i<int(rows.size());i++){avail.a[i/64]|=U(1)<<(i%64);for(int j:rows[i])in[j].a[i/64]|=U(1)<<(i%64);}
 for(int i=0;i<int(rows.size());i++)for(int j:rows[i])for(int k=0;k<r;k++)conf[i].a[k]|=in[j].a[k];
 vector<int> W;bool stop=false; long long hallCalls=0,hallReject=0;
 auto checkHall=[&](const B&A,U l,U h){
  array<unsigned,5> rem{};
  for(int v=0;v<N;v++)if((v<64?l>>v:h>>(v-64))&1)rem[v%5]|=1u<<(v/5);
  for(int a=0;a<5;a++)if(__builtin_popcount(rem[a])!=__builtin_popcount(rem[0]))return false;
  unsigned E[5][5][32]={};
  for(int k=0;k<r;k++)for(U mask=A.a[k];mask;mask&=mask-1){
   int j=64*k+__builtin_ctzll(mask);if(rows[j].size()!=6)continue;
   array<int,5> W;for(int i=0;i<5;i++){int v=rows[j][i];W[v%5]=v/5;}
   for(int a=0;a<5;a++)for(int b=a+1;b<5;b++)E[a][b][W[a]]|=1u<<W[b];
  }
  for(int a=0;a<5;a++)for(int b=a+1;b<5;b++){
   array<int,32> matching;matching.fill(-1);
   auto aug=[&](auto&& aug,int v,unsigned& seen)->bool{
    for(unsigned mask=E[a][b][v]&~seen;mask;mask&=mask-1){const int w=__builtin_ctz(mask);
     if(seen>>w&1)continue;seen|=1u<<w;
     if(matching[w]<0||aug(aug,matching[w],seen)){matching[w]=v;return true;}
    }
    return false;
   };
   for(unsigned aleft=rem[a];aleft;aleft&=aleft-1){unsigned seen=0;if(!aug(aug,__builtin_ctz(aleft),seen))return false;}
  }
  return true;
 };
 auto dfs=[&](auto&& dfs,const B&A,U l,U h)->bool{
  if(++nodes>limit){stop=true;return false;}if(!l&&!h)return true;
  if(W.size()>=8&&W.size()%4==0){
   bool ready=true;
   if(g)for(int j=N;j<N+5;j++)if((j<64?l>>j:h>>(j-64))&1)ready=false;
   if(ready){hallCalls++;if(!checkHall(A,l,h)){hallReject++;return false;}}
  }
  int bc=-1,bn=100000;
  for(int k=1;k>=0;k--)for(U s=k?h:l;s;s&=s-1){
   int j=64*k+__builtin_ctzll(s),z=0;
   for(int i=0;i<r&&z<bn;i++)z+=__builtin_popcountll(A.a[i]&in[j].a[i]);
   if(z<bn){bn=z;bc=j;if(!bn)return false;}
  }
  for(int i=r-1;i>=0;i--)for(U s=A.a[i]&in[bc].a[i];s;s&=s-1){
   int j=64*i+__builtin_ctzll(s);B X;for(int q=0;q<r;q++)X.a[q]=A.a[q]&~conf[j].a[q];
   U ll=l,hh=h;for(int q:rows[j])if(q<p){if(q<64)ll&=~(U(1)<<q);else hh&=~(U(1)<<(q-64));}
   W.push_back(j);if(dfs(dfs,X,ll,hh))return true;W.pop_back();if(stop)return false;
  }
  return false;
 };
 U l=(p<64)?(U(1)<<p)-1:-U(1),h=p<=64?0:p==128?-U(1):(U(1)<<(p-64))-1;
 bool ok=dfs(dfs,avail,l,h);
 cout<<n<<" mask="<<m<<" "<<(ok?"SAT":stop?"OPEN":"UNSAT")<<" "<<nodes<<" "<<rows.size()<<" HALL="<<hallCalls<<":"<<hallReject;
 if(ok)for(int j:W)cout<<" "<<ap[j].first<<":"<<ap[j].second;
 cout<<"\n";
}
