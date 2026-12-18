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
 int r=(rows.size()+63)/64;if(r>64||p>128)return 2;vector<B> in(c),conf(rows.size());B avail;
 for(int i=0;i<int(rows.size());i++){avail.a[i/64]|=U(1)<<(i%64);for(int j:rows[i])in[j].a[i/64]|=U(1)<<(i%64);}
 for(int i=0;i<int(rows.size());i++)for(int j:rows[i])for(int k=0;k<r;k++)conf[i].a[k]|=in[j].a[k];
 vector<int> W;bool stop=false; long long xorCalls=0,xorReject=0;
 struct V{U l=0,h=0,u=0,v=0; V& operator^=(const V&x){l^=x.l;h^=x.h;u^=x.u;v^=x.v;return *this;}};
 vector<V> inc(rows.size());
 for(int i=0;i<int(rows.size());i++)for(int j:rows[i])if(j<p){if(j<64)inc[i].l|=U(1)<<j;else inc[i].h|=U(1)<<(j-64);}
 auto parity=[&](const B&A,U l,U h)->int{
  int cols=__builtin_popcountll(l)+__builtin_popcountll(h), z=0;
  for(int i=0;i<r;i++)z+=__builtin_popcountll(A.a[i]);
  if(z>min(cols+1,106))return 0;
  ++xorCalls;
  array<V,128>M{};vector<V>K;vector<int> ids;ids.reserve(z);
  auto high=[](const V &v){return v.h?127-__builtin_clzll(v.h):v.l?63-__builtin_clzll(v.l):-1;};
  for(int i=0;i<r;i++)for(U s=A.a[i];s;s&=s-1){
   int j=64*i+__builtin_ctzll(s),k=ids.size();ids.push_back(j);V x=inc[j];
   if(k<64)x.u=U(1)<<k;else x.v=U(1)<<(k-64);
   for(;;){int u=high(x);if(u<0){K.push_back(x);break;}
    if(!M[u].l&&!M[u].h){M[u]=x;break;}x^=M[u];
   }
  }
  V x{l,h,0,0};for(;;){int u=high(x);if(u<0)break;if(!M[u].l&&!M[u].h){++xorReject;return -1;}x^=M[u];}
  if(K.size()>4)return 0;
  for(int m=0;m<(1<<K.size());m++){V v=x;for(int j=0;j<int(K.size());j++)if(m>>j&1)v^=K[j];
   vector<int> J;vector<bool>S(c);bool valid=true;
   for(int b=0;b<2&&valid;b++)for(U mask=b?v.v:v.u;mask;mask&=mask-1){
    int j=ids[b*64+__builtin_ctzll(mask)];J.push_back(j);for(int q:rows[j])if(S[q]){valid=false;break;}else S[q]=true;
   }
   if(valid){W.insert(W.end(),J.begin(),J.end());return 1;}
  }
  ++xorReject;return -1;
 };
 auto dfs=[&](auto&& dfs,const B&A,U l,U h)->bool{
  if(++nodes>limit){stop=true;return false;}if(!l&&!h)return true;
  if(W.size()>=8&&W.size()%2==0){int r=parity(A,l,h);if(r)return r>0;}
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
 cout<<n<<" mask="<<m<<" "<<(ok?"SAT":stop?"OPEN":"UNSAT")<<" "<<nodes<<" "<<rows.size()<<" XOR="<<xorCalls<<":"<<xorReject;
 if(ok)for(int j:W)cout<<" "<<ap[j].first<<":"<<ap[j].second;
 cout<<"\n";
}
