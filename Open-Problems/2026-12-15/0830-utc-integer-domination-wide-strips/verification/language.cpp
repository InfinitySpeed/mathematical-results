#define main transfer_main
#include "transfer.cpp"
#undef main
#include <functional>
#include <map>
#include <queue>
int main(int argc,char**argv){
 if(argc!=3)return 2;
 const int BUD=stoi(argv[2]);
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



 vector<vector<pair<int,int>>> rev(n);
 for(int u=0;u<n;u++)for(size_t j=0;j<edges[u].size();j++){
  int v=edges[u][j];if(comp[u]==comp[v])rev[v].push_back({u,cost[u][j]});
 }
 vector<int> reach(size_t(n)*(BUD+1),-1);
 vector<int64_t> count(BUD+1);int source=0;vector<vector<vector<int>>> patterns(BUD+1);
 for(int u=0;u<n;u++){
  vector<pair<int,int>> A;
  for(size_t j=0;j<edges[u].size();j++){int v=edges[u][j],c=cost[u][j];if(c&&comp[u]==comp[v])A.push_back({v,c});}
  if(A.empty())continue;++source;
  vector<pair<int,int>> Q{{u,0}};reach[u*(BUD+1)]=u;
  for(size_t j=0;j<Q.size();j++){
   const auto [v,d]=Q[j];
   for(const auto &[z,c]:rev[v])if(d+c<=BUD&&reach[z*(BUD+1)+d+c]!=u){
     reach[z*(BUD+1)+d+c]=u;Q.push_back({z,d+c});
   }
  }
  for(const auto &[v,c]:A)for(int e=c;e<=BUD;e++)
   if(reach[v*(BUD+1)+(e-c)]==u){
      ++count[e];
      map<vector<int>,int> old;
      vector<int> at{v*(BUD+1)+(e-c)}, accepted;
      vector<int> key;
      for(int l=1;l<=600;l++){
         if(at.empty()){key={l,1};break;}
         if(old.count(at)){key={old[at],l-old[at]};break;}
         old[at]=l;
         if(binary_search(at.begin(),at.end(),u*(BUD+1)))accepted.push_back(l);
         vector<int> nx;
         for(int st:at){
           const int a=st/(BUD+1),d=st%(BUD+1);
           for(size_t j=0;j<edges[a].size();j++){
              int b=edges[a][j],c=cost[a][j];
              if(comp[a]==comp[b]&&c<=d&&reach[b*(BUD+1)+d-c]==u)nx.push_back(b*(BUD+1)+d-c);
           }
         }
         sort(nx.begin(),nx.end());nx.erase(unique(nx.begin(),nx.end()),nx.end());at.swap(nx);
      }
      if(key.empty())throw runtime_error("unary horizon not proven");
      key.insert(key.end(),accepted.begin(),accepted.end());
      patterns[e].push_back(key);
   }
 }
 cout<<"POSITIVE ARCS WITH EXACT RETURN DEFECT";for(auto x:count)cout<<" "<<x;cout<<" sources "<<source<<"\n";
 for(int e=1;e<=BUD;e++){
   auto &v=patterns[e];sort(v.begin(),v.end());v.erase(unique(v.begin(),v.end()),v.end());
   for(auto&a:v){cout<<"PATTERN "<<e;for(int u:a)cout<<" "<<u;cout<<"\n";}
 }
}
