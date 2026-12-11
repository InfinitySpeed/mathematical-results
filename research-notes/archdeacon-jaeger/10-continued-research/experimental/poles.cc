#include<bits/stdc++.h>
using namespace std;
struct R{int a,b;};
vector<R> roots;
int idx[5][5],neg_[20];
vector<array<int,3>> triples;
struct CS{
 int n,m;vector<pair<int,int>>E;
 vector<vector<pair<int,bool>>> A;
 long long nodes=0,maxnodes=3000000;
 bool limit=false;
 CS(int N,vector<pair<int,int>> e):n(N),m(e.size()),E(e),A(N){
   for(int i=0;i<m;i++){auto [u,v]=E[i];A[u].push_back({i,0});if(v>=0)A[v].push_back({i,1});}
 }
 bool solve(vector<int>&d,int v=-1){
  if(++nodes>maxnodes){limit=true;return false;}
  int best=-1;vector<int> states;
  for(int j=0;j<n;j++){
   int c=0;for(auto [e,s]:A[j])c+=d[e]>=0;
   if(c==3)continue;
   if(best>=0 && c==0)continue;
   vector<int> mm;
   for(int k=0;k<(int)triples.size();k++){
     bool ok=true;for(int a=0;a<3;a++){auto[e,s]=A[j][a];int x=triples[k][a];if(s)x=neg_[x];if(d[e]>=0 && d[e]!=x){ok=false;break;}}
     if(ok)mm.push_back(k);
   }
   if(mm.empty()) return false;
   if(best<0||mm.size()<states.size()){best=j;states.swap(mm);if(states.size()==1)break;}
  }
  if(best<0)return true;
  for(int k:states){
   vector<int>add;
   for(int a=0;a<3;a++){auto[e,s]=A[best][a];int x=triples[k][a];if(s)x=neg_[x];if(d[e]<0){d[e]=x;add.push_back(e);}}
   bool ok=true;
   for(int e:add){
    for(int u:{E[e].first,E[e].second}){
     if(u<0||u==best)continue;
     int b[5]={},c=0;
     for(auto[f,s]:A[u])if(d[f]>=0){int x=s?neg_[d[f]]:d[f];b[roots[x].a]++;b[roots[x].b]--;c++;}
     if(c==3 && any_of(b,b+5,[](int a){return a;}))ok=false;
     if(!ok)break;
    }
    if(!ok)break;
   }
   if(ok&&solve(d,best))return true;
   for(int e:add)d[e]=-1;
   if(limit)return false;
  }
  return false;
 }
 int check(array<int,4> s){
  vector<int>d(m,-1);
  for(int i=0;i<4;i++)d[m-4+i]=s[i];
  nodes=0;limit=false;
  bool p=solve(d);
  return limit?-1:int(p);
 }
};
int main(){
 vector<array<int,4>> st;
 for(int i=0;i<5;i++)for(int j=0;j<5;j++)if(i!=j){idx[i][j]=roots.size();roots.push_back({i,j});}
 for(int i=0;i<20;i++)neg_[i]=idx[roots[i].b][roots[i].a];
 for(int a=0;a<5;a++)for(int b=0;b<5;b++)for(int c=0;c<5;c++)if(a!=b&&b!=c&&a!=c)for(int f:{0,1}){
   array<int,3>t={idx[a][b],idx[b][c],idx[c][a]};
   if(f)for(int&x:t)x=neg_[x];triples.push_back(t);
 }
 for(int i=0;i<15;i++){array<int,4> s;for(int j=0;j<4;j++){int a,b;cin>>a>>b;s[j]=idx[a][b];}st.push_back(s);}
 array<int,4>pp={3,4,9,10};
 set<int>good(pp.begin(),pp.end());
 // prioritise spectra labels most often witnessed in nonfacial caps
 vector<int>order={2,12,8,7,6,1,13,14,11,0,5};
 mt19937 gen(93728);
 for(int n=6;n<=30;n+=2){
  int checked=0;set<int>masks;
  for(int it=0;it<1600;){
   vector<int>a(3*n);for(int i=0;i<3*n;i++)a[i]=i/3;
   shuffle(a.begin(),a.end(),gen);
   set<pair<int,int>> ed;bool ok=1;
   for(int i=0;i<3*n;i+=2){auto[u,v]=minmax(a[i],a[i+1]);if(u==v||!ed.insert({u,v}).second){ok=0;break;}}
   if(!ok)continue;
   it++;
   vector<pair<int,int>> E(ed.begin(),ed.end());
   shuffle(E.begin(),E.end(),gen);
   auto [u,v]=E.back();E.pop_back();auto [x,y]=E.back();E.pop_back();
   vector<int>b={u,v,x,y};sort(b.begin(),b.end());if(unique(b.begin(),b.end())!=b.end())continue;
   shuffle(b.begin(),b.end(),gen);
   for(int z:b)E.push_back({z,-1});
   CS s(n,E);checked++;
   int bad=0; bool ou=0;
   for(int j:order){int check=s.check(st[j]);if(check==1){bad++;break;}if(check<0){ou=1;break;}}
   if(!bad&&!ou){
    int mask=0;for(int j:good)if(s.check(st[j])==1)mask|=(1<<j);
    if(mask){cerr<<"FOUND "<<n<<" "<<mask<<"\n";for(auto[p,q]:E)cout<<p<<" "<<q<<"\n";return 0;}
   }
  }
  cerr<<"done "<<n<<" "<<checked<<"\n";
 }
}
