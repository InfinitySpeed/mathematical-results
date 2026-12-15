#include <algorithm>
#include <cassert>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <numeric>
#include <stdexcept>
#include <vector>
#include <string>
using namespace std;
using Val=int16_t;
const int INF=30000;
struct Grid{
 int h,k,q,N=1;
 vector<vector<int>> B,R,U;
 vector<int> at,W,base;
 Grid(int h0,int k0):h(h0),k(k0),q(k+1){
  for(int j=0;j<h;j++){base.push_back(N);N*=q;}
  if(N>20000)throw runtime_error("width too large for this implementation");
  B.assign(N,vector<int>(h));R=B;U=B;W.resize(N);at={0};
  for(int i=0;i<N;i++){
   for(int j=0;j<h;j++){B[i][j]=(i/base[j])%q;W[i]+=B[i][j];}
   int s=1;
   for(int j=0;j<h;j++){R[i][j]=max(0,k-B[i][j]-(j?B[i][j-1]:0)-(j+1<h?B[i][j+1]:0));U[i][j]=s;s*=R[i][j]+1;}
   at.push_back(at.back()+s);
  }
 }
};
void rows(Grid &g,int limit,const string& save){
 const auto &R=g.R,&B=g.B,&U=g.U;
 const auto &at=g.at,&W=g.W;
 const int N=g.N,h=g.h;const size_t np=size_t(N)*N;
 if(N>19683)throw runtime_error("compressed full pair maps cap");
 vector<uint16_t> in(np);vector<uint32_t> out(np);
 for(int b=0;b<N;b++)for(int c=0;c<N;c++){
  int x=0,y=0;
  for(int j=0;j<h;j++){
   x+=U[b][j]*min(R[b][j],B[c][j]);
   y+=U[c][j]*max(0,R[c][j]-B[b][j]);
  }
  in[size_t(b)*N+c]=x;out[size_t(b)*N+c]=at[c]+y;
 }
 vector<Val> cur(at.back(),INF),next=cur,work=cur;
 for(int b=0;b<N;b++)cur[at[b+1]-1]=W[b];
 vector<vector<Val>> seen;vector<int> costs;
 for(int n=1;n<=limit;n++){
  int val=INF;for(int b=0;b<N;b++)val=min(val,int(cur[at[b]]));
  costs.push_back(val);cout<<val<<" "<<flush;
  for(int m=1;m<n;m++){
   const auto &s=seen[m-1];const int gap=val-costs[m-1];bool ok=true;
   for(size_t j=0;j<cur.size()&&ok;j++)ok=(s[j]==INF?INF:s[j]+gap)==cur[j];
   if(ok){
    cout<<"\nSHIFT "<<m<<" "<<n<<" "<<(n-m)<<" "<<gap<<" "<<cur.size()<<"\n";
    if(!save.empty()){
     ofstream f(save);vector<int> P(cur.size(),INF*1000);
     for(int d=m;d<n;d++)for(size_t j=0;j<P.size();j++)if(seen[d-1][j]!=INF)
       P[j]=min(P[j],(n-m)*seen[d-1][j]-gap*d);
     f<<g.h<<" "<<g.k<<" "<<(n-m)<<" "<<gap<<" "<<P.size()<<"\n";
     for(int p:P){assert(p<INF*1000);f<<p<<" ";}
     f<<"\n";
    }
    return;
   }
  }
  seen.push_back(cur);work=cur;fill(next.begin(),next.end(),INF);
  for(int b=0;b<N;b++){
   for(int j=0;j<h;j++){
    const int s=U[b][j],p=s*(R[b][j]+1);
    for(int a=at[b];a<at[b+1];a+=p)for(int d=s;d<p;d++)work[a+d]=min(work[a+d],work[a+d-s]);
   }
   const auto *from=in.data()+size_t(b)*N;
   const auto *to=out.data()+size_t(b)*N;
   const auto *v=work.data()+at[b];
   for(int c=0;c<N;c++){
    const int t=v[from[c]]+W[c];
    if(t<next[to[c]])next[to[c]]=t;
   }
  }
  cur.swap(next);
 }
 cout<<"\nNO SHIFT\n";
}
void pairs(Grid &g,int n0,int n1){
 const int N=g.N,h=g.h,q=g.q;
 const size_t M=size_t(N)*N;
 const auto &R=g.R,&B=g.B;const auto &W=g.W,&p=g.base;
 vector<uint16_t> require(M);
 for(int b=0;b<N;b++)for(int c=0;c<N;c++){
  int u=0;
  for(int j=0;j<h;j++)u+=p[j]*max(0,R[b][j]-B[c][j]);
  require[size_t(b)*N+c]=u;
 }
 vector<Val> cur(M,INF),next=cur,prev;vector<Val> work(N);
 for(int b=0;b<N;b++)cur[size_t(b)*N]=W[b];
 int low=INF;
 for(int n=1;n<=n1;n++){
  int ans=INF;
  for(int b=0;b<N;b++){
   const auto v=cur.data()+size_t(b)*N;
   for(int a=0;a<N;a++){bool ok=true;for(int j=0;j<h;j++)if(B[a][j]<R[b][j]){ok=false;break;}
    if(ok)ans=min(ans,int(v[a]));}
  }
  cout<<ans<<" "<<flush;
  if(n==n0){prev=cur;low=ans;}
  if(n==n1){
   for(size_t j=0;j<M;j++)if((prev[j]==INF?INF:prev[j]+ans-low)!=cur[j])throw runtime_error("PAIR SHIFT MISMATCH");
   cout<<"\nPAIR SHIFT "<<n0<<" "<<n1<<" "<<ans-low<<" "<<M<<"\n";
   return;
  }
  for(int b=0;b<N;b++){
   copy_n(cur.data()+size_t(b)*N,N,work.data());
   for(int j=0;j<h;j++){
    const int s=p[j],t=s*q;
    for(int a=0;a<N;a+=t)for(int b=t-s-1;b>=0;b--)work[a+b]=min(work[a+b],work[a+b+s]);
   }
   auto need=require.data()+size_t(b)*N;
   for(int c=0;c<N;c++){
    const int v=work[need[c]];
    next[size_t(c)*N+b]=(v==INF?INF:v+W[c]);
   }
  }
  cur.swap(next);
 }
}
int main(int argc,char **argv){
 if(argc<5)return 2;
 Grid g(stoi(argv[1]),stoi(argv[2]));
 const string mode=argv[3];
 if(mode=="row")rows(g,stoi(argv[4]),argc>=6?argv[5]:"");
 else if(mode=="pair"&&argc==6)pairs(g,stoi(argv[4]),stoi(argv[5]));
 else return 2;
}