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
 int anchor=argc>4?atoi(argv[4]):-1; int n=atoi(argv[1]),m=atoi(argv[2]),N=5*n,K=(N-1)/4,g=__builtin_popcount((unsigned)m)/5;
 long long limit=atoll(argv[3]),nodes=0;
 vector<int> id(K+1,-1); int p=N, c;
 if(g){p+=5;for(int j=5;j<=K;j+=5)if(m>>(j/5-1)&1)id[j]=p++;}
 else for(int j=1;j<=K;j++)if(j%5)id[j]=p++;
 c=p;if(g)for(int j=1;j<=K;j++)if(j%5)id[j]=c++;
 vector<vector<int>> rows;vector<pair<int,int>> ap;
 for(int d=1;d<=K;d++)if(id[d]>=0)for(int a=0;a+4*d<N;a++){
  int M=g?5*(32-__builtin_clz((unsigned)m)):K;
  if(d==M&&(a>N-1-4*d-a||anchor>=0&&a!=anchor))continue;
  vector<int> b={a,a+d,a+2*d,a+3*d,a+4*d,id[d]};
  if(d%5==0)b.push_back(N+a%5);
  rows.push_back(b);ap.push_back({a,d});
 }
 int r=(rows.size()+63)/64;if(r>64||p>192)return 2;vector<B> in(c),conf(rows.size());B avail;
 for(int i=0;i<int(rows.size());i++){avail.a[i/64]|=U(1)<<(i%64);for(int j:rows[i])in[j].a[i/64]|=U(1)<<(i%64);}
 for(int i=0;i<int(rows.size());i++)for(int j:rows[i])for(int k=0;k<r;k++)conf[i].a[k]|=in[j].a[k];
 vector<int> W;bool stop=false;
 auto dfs=[&](auto&& dfs,const B&A,array<U,3> P)->bool{
  if(++nodes>limit){stop=true;return false;}if(!P[0]&&!P[1]&&!P[2])return true;
  int bc=-1,bn=100000;
  for(int k=2;k>=0;k--)for(U s=P[k];s;s&=s-1){
   int j=64*k+__builtin_ctzll(s),z=0;
   for(int i=0;i<r&&z<bn;i++)z+=__builtin_popcountll(A.a[i]&in[j].a[i]);
   if(z<bn){bn=z;bc=j;if(!bn)return false;}
  }
  for(int i=r-1;i>=0;i--)for(U s=A.a[i]&in[bc].a[i];s;s&=s-1){
   int j=64*i+__builtin_ctzll(s);B X;for(int q=0;q<r;q++)X.a[q]=A.a[q]&~conf[j].a[q];
   auto Q=P;for(int q:rows[j])if(q<p)Q[q/64]&=~(U(1)<<(q%64));
   W.push_back(j);if(dfs(dfs,X,Q))return true;W.pop_back();if(stop)return false;
  }
  return false;
 };
 array<U,3> init{};for(int j=0;j<p;j++)init[j/64]|=U(1)<<(j%64);
 bool ok=dfs(dfs,avail,init);
 cout<<n<<" mask="<<m<<" "<<(ok?"SAT":stop?"OPEN":"UNSAT")<<" "<<nodes<<" "<<rows.size()<<" anchor="<<anchor;
 if(ok)for(int j:W)cout<<" "<<ap[j].first<<":"<<ap[j].second;
 cout<<"\n";
}

