#define main transfer_main
#include "transfer.cpp"
#undef main
#include <functional>
#include <queue>
int main(int argc,char**argv){
 if(argc!=2)return 2;
 ifstream f(argv[1]);int h,k,p,s,n;f>>h>>k>>p>>s>>n;Grid g(h,k);assert(n==g.at.back());
 vector<int>P(n);for(int &v:P)f>>v;assert(f);
 vector<vector<int>> edges(n),back(n);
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
   if(x!=minval[base+u])continue;
   auto gather=[&](auto &recur,int d,int j)->void{
    if(j==h){if(P[d]==x){edges[d].push_back(v);back[v].push_back(d);total++;}return;}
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
 vector<int> depth(n,-1),critIds;vector<char> crit(id,0);
 cout<<"ZERO "<<total<<" states "<<n<<" components "<<id<<"\n";
 for(int i=0;i<id;i++){
  const auto &m=members[i];
  const int a=m.front();
  if(m.size()==1&&find(edges[a].begin(),edges[a].end(),a)==edges[a].end())continue;
  crit[i]=1;critIds.push_back(i);vector<int> q{a};depth[a]=0;int period=0,e=0;bool simple=true;
  for(size_t j=0;j<q.size();j++){
   const int u=q[j];int deg=0;
   for(int w:edges[u])if(comp[w]==i){
    ++e;++deg;
    if(depth[w]<0){depth[w]=depth[u]+1;q.push_back(w);}
    else period=gcd(period,abs(depth[u]+1-depth[w]));
   }
   if(deg!=1)simple=false;
  }
  cout<<"CRITICAL "<<m.size()<<" period "<<period<<" edges "<<e<<" "<<(simple?"simple":"complex")<<" root "<<a<<"\n";
  if(simple){
   cout<<"states";
   int x=a;
   do {
    const int b=upper_bound(g.at.begin(),g.at.end(),x)-g.at.begin()-1;
    cout<<" "<<x<<":"<<b;
    auto it=find_if(edges[x].begin(),edges[x].end(),[&](int w){return comp[w]==i;});assert(it!=edges[x].end());x=*it;
   }while(x!=a);
   cout<<"\n";
  }
  if(!simple){
   const int N=m.size(),W=(N+63)/64;vector<int> pos(n,-1);
   for(int j=0;j<N;j++)pos[m[j]]=j;
   using Q=vector<uint64_t>;
   vector<Q> hists;
   Q curr(N*W),next(N*W);for(int j=0;j<N;j++)curr[j*W+j/64]|=1ull<<(j%64);
   vector<int> accepted;
   bool found=false;
   for(int t=0;t<=420;t++){
    bool cyc=false;for(int j=0;j<N;j++)cyc|=(curr[j*W+j/64]>>(j%64))&1ull;
    if(cyc){accepted.push_back(t);if(t==7){for(int j=0;j<N;j++)if((curr[j*W+j/64]>>(j%64))&1ull){cout<<"SEVENROOT "<<m[j]<<"\n";break;}}}
    if(t>=period&&hists[t-period]==curr){
     cout<<"LANGUAGE "<<t-period<<" "<<t<<" p "<<period<<" accepted";for(int a:accepted)cout<<" "<<a;cout<<"\n";
     found=true;break;
    }
    hists.push_back(curr);fill(next.begin(),next.end(),0);
    for(int u=0;u<N;u++)for(int x:edges[m[u]])if(comp[x]==i)
      for(int w=0;w<W;w++)next[u*W+w]|=curr[pos[x]*W+w];
    curr.swap(next);
   }
   if(!found)cout<<"LANGUAGE no full-period repetition through 420\n";
  }
 }
 vector<int> HE(id,0),HV(id,0);for(int i=0;i<id;i++)HV[i]=!crit[i];
 for(int i=0;i<id;i++)for(int u:members[i])for(int v:edges[u])if(comp[v]!=i){
  const int j=comp[v];assert(j>i);
  HE[j]=max(HE[j],HE[i]+1);HV[j]=max(HV[j],HV[i]+!crit[j]);
 }
 cout<<"STABILITY "<<*max_element(HE.begin(),HE.end())+1<<" "<<*max_element(HV.begin(),HV.end())<<"\n";
}
