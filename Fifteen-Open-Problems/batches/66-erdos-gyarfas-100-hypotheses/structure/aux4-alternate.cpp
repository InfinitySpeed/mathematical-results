#include <algorithm>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;
using A=vector<unsigned>;
using P=vector<vector<int>>;
int bit(unsigned u){return __builtin_ctz(u);}
int pc(unsigned u){return __builtin_popcount(u);}
bool path(const A& a,int u,int v,int k,unsigned seen){
  if(k==1)return (a[u]>>v)&1u;
  unsigned W=a[u]&~seen;
  while(W){unsigned w=W&-W;W-=w;
    if(path(a,bit(w),v,k-1,seen|w))return true;
  }
  return false;
}
P refine(const A& a,P p) {
  int n=a.size();
  for(;;){
    unsigned color[32];
    for(unsigned i=0;i<p.size();i++)for(int x:p[i])color[x]=i+1;
    P q;
    for(const auto& cls:p) {
      map<unsigned,vector<int>> g;
      for(int x:cls) {
        unsigned W=a[x], h[4], m=0, key=0;
        while(W){unsigned w=W&-W;W-=w;h[m++]=color[bit(w)];}
        sort(h,h+m);
        for(unsigned j=0;j<m;j++)key=key*32+h[j];
        g[key].push_back(x);
      }
      for(auto& [key,part]:g)q.push_back(move(part));
    }
    if(q.size()==p.size())return q;
    p=move(q);
  }
}
void canon(const A& a,P p,A& best){
  p=refine(a,move(p)); int n=a.size();
  int j=0;while(j<(int)p.size()&&p[j].size()==1)j++;
  if(j==(int)p.size()){
    A b(n);
    for(int u=0;u<n;u++)for(int v=0;v<n;v++)if(a[p[u][0]]>>p[v][0]&1u)b[u]|=1u<<v;
    if(best.empty()||b<best)best=move(b);
    return;
  }
  const auto cls=p[j];
  for(int x:cls){
    P q=p; q[j]={x};
    vector<int> rest;for(int y:cls)if(y!=x)rest.push_back(y);
    q.insert(q.begin()+j+1,move(rest));
    canon(a,move(q),best);
  }
}
A canonical(const A& a){
  P p(5), q;for(unsigned i=0;i<a.size();i++)p[pc(a[i])].push_back(i);
  for(auto& s:p)if(!s.empty())q.push_back(move(s));
  A b;canon(a,move(q),b);return b;
}
struct Hash{
  size_t operator()(const A& a) const {
    uint64_t x=0x9e3779b97f4a7c15ull;
    for(auto y:a)x=(x^y)*0xbf58476d1ce4e5b9ull;
    return x;
  }
};
int main(int argc,char**argv){
  assert(argc==3);
  int D=stoi(argv[1]),last=stoi(argv[2]);
  assert(last<31);
  unordered_map<A,int,Hash> q,r;
  q[A{2,1}]=0;if(D)q[A{0,0}]=1;
  for(int n=2;n<=last;n++){
    vector<int> S(D+1);for(const auto& [a,d]:q)S[d]++;
    cout<<n<<" "<<q.size();for(int x:S)cout<<" "<<x;cout<<endl;
    if(q.empty())break;
    r.clear();
    for(const auto& [a,d]:q){
      auto add=[&](unsigned W,int count){
        A b=a;
        for(unsigned J=W;J;J&=J-1)b[bit(J)]|=1u<<n;
        b.push_back(W);
        auto u=canonical(b);
        r.try_emplace(move(u),d+2-count);
      };
      if(d+2<=D)add(0,0);
      for(int u=0;u<n;u++)if(pc(a[u])<4){
        unsigned x=1u<<u;
        if(d+1<=D)add(x,1);
        for(int v=u+1;v<n;v++)if(pc(a[v])<4){
          unsigned y=1u<<v, seen=x|y;
          if((a[u]&a[v])||(n>=7&&path(a,u,v,6,seen))||(n>=15&&path(a,u,v,14,seen)))continue;
          add(seen,2);
        }
      }
    }
    q.swap(r);
  }
}
