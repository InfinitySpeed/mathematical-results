#define main transfer_main
#include "transfer.cpp"
#undef main
#include <functional>
#include <queue>
int main(int argc,char**argv){
 if(argc!=4)return 2;
 const int BUD=stoi(argv[2]),len=stoi(argv[3]);
 ifstream f(argv[1]);int h,k,p,s,n;f>>h>>k>>p>>s>>n;Grid g(h,k);assert(n==g.at.back());
 vector<int>P(n);for(int &v:P)f>>v;assert(f);
 vector<vector<int>> edges(n),back(n),cost(n);
 int64_t total=0;
 vector<int> minval=P;
 for(int b=0;b<g.N;b++){
  int base=g.at[b],end=g.at[b+1];const auto &R=g.R[b],&U=g.U[b];
  for(int i=0;i<g.h;i++){
   const int x=U[i],y=x*(R[i]+1);
   for(int a=base;a<end;a+=y)for(int z=x;z<y;z++)minval[a+z]=min(minval[a+z],minval[a+z-x]);
  }
  for(int c=0;c<g.N;c++){
   int u=0,v=g.at[c];int lim[12];
   for(int j=0;j<h;j++){lim[j]=min(R[j],g.B[c][j]);u+=U[j]*lim[j];v+=g.U[c][j]*max(0,g.R[c][j]-g.B[b][j]);}
   const int x=P[v]+s-p*g.W[c];
   assert(x<=minval[base+u]);
   if(x+BUD<minval[base+u])continue;
   auto gather=[&](auto &recur,int d,int j)->void{
    if(j==h){if(P[d]<=x+BUD){edges[d].push_back(v);cost[d].push_back(P[d]-x);back[v].push_back(d);total++;}return;}
    for(int q=0;q<=lim[j];q++)recur(recur,d+U[j]*q,j+1);
   };
   gather(gather,base,0);
  }
 }
 vector<bool> seen(n,false);
 vector<int> order,comp(n,-1);
 for(int u=0;u<n;u++)if(!seen[u]){
  vector<pair<int,size_t>> st{{u,0}};seen[u]=true;
  while(!st.empty()){
   auto [v,j]=st.back();
   if(j==edges[v].size()){order.push_back(v);st.pop_back();continue;}
   ++st.back().second;
   int w=edges[v][j];if(!seen[w]){seen[w]=true;st.push_back({w,0});}
  }
 }
 int id=0;vector<int> sizes;vector<vector<int>> members;
 for(auto i=order.rbegin();i!=order.rend();i++)if(comp[*i]<0){
  vector<int> todo{*i};comp[*i]=id;
  for(size_t j=0;j<todo.size();j++)for(int w:back[todo[j]])if(comp[w]<0){comp[w]=id;todo.push_back(w);}
  sizes.push_back(todo.size());members.push_back(move(todo));id++;
 }


 int best=BUD+1,scanned=0;uint64_t extension=0;
 vector<int> d(n,BUD+1),next=d;
 for(int u=0;u<n;u++){
  const auto &cc=members[comp[u]];
  if(cc.size()==1&&find(edges[u].begin(),edges[u].end(),u)==edges[u].end())continue;
  ++scanned;
  vector<int> A{u},X;d[u]=0;
  for(int r=0;r<len;r++){
   for(int a:A)for(size_t j=0;j<edges[a].size();j++){
    int b=edges[a][j];if(comp[a]!=comp[b])continue;
    int t=d[a]+cost[a][j];if(t>BUD)continue;
    ++extension;
    if(t<next[b]){if(next[b]>BUD)X.push_back(b);next[b]=t;}
   }
   for(int a:A)d[a]=BUD+1;
   swap(A,X);X.clear();swap(d,next);
  }
  best=min(best,d[u]);
  for(int a:A)d[a]=BUD+1;
 }
 cout<<"DEFECT "<<len<<" cap "<<BUD<<" min-or-sentinel "<<best<<" start "<<scanned<<" extensions "<<extension<<"\n";
}
