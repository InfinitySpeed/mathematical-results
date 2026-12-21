#include<bits/stdc++.h>
using namespace std;
using B=__uint128_t;
int main(int argc,char**argv){
 int s=atoi(argv[1]),t=atoi(argv[2]),j=atoi(argv[3]),n=s+t+j,m=n*(n-1)/2,secs=atoi(argv[4]);assert(m<=128);
 int id[17][17],nx=0;vector<pair<int,int>> E;
 for(int u=0;u<n;u++)for(int v=u+1;v<n;v++){id[u][v]=id[v][u]=nx++;E.push_back({u,v});}
 vector<B>C;
 for(unsigned U=0;U<(1u<<n);U++)if(__builtin_popcount(U)==s){
  unsigned R=((1u<<n)-1)^U;
  for(unsigned X=R;;X=(X-1)&R){
   if(__builtin_popcount(X)==j){unsigned V=R^X;B c=0;
    for(unsigned a=U;a;a&=a-1)for(unsigned b=V;b;b&=b-1)c|=(B)1<<id[__builtin_ctz(a)][__builtin_ctz(b)];C.push_back(c);}
   if(!X)break;
  }
 }
 vector<int> all(C.size());iota(all.begin(),all.end(),0);
 mt19937 gen(41+m);int best=0,runs=0;vector<int> A,next,seq;auto end=chrono::steady_clock::now()+chrono::seconds(secs);
 while(chrono::steady_clock::now()<end){
  A=all;seq.clear();
  while(!A.empty()){
   int masklim=8+(runs%6)*3,leader=-1,bv=INT_MAX;
   for(int it=0;it<masklim;it++){
    B cut=C[A[gen()%A.size()]];int e;
    do{e=gen()%m;}while(!(cut>>e&1));int hit=0;
    for(int k=0;k<min(180,(int)A.size());k++)hit+=int(C[A[gen()%A.size()]]>>e&1);
    hit+=gen()%10;
    if(hit<bv){bv=hit;leader=e;}
   }
   next.clear();for(int i:A)if(!(C[i]>>leader&1))next.push_back(i);A.swap(next);
   seq.push_back(leader);
  }
  if((int)seq.size()>best){
   best=seq.size();cout<<best<<" run "<<runs;
   for(int i:seq)cout<<" "<<E[i].first<<","<<E[i].second;
   cout<<endl;
   if(best==(j+1)*n-(j+1)*(j+2)/2)break;
  }
  runs++;
 }
 cerr<<"runs "<<runs<<" cuts "<<C.size()<<" best "<<best<<endl;
}
