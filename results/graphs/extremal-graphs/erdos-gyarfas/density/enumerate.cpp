#include <bits/stdc++.h>
using namespace std;
using U=uint32_t;
using graph=array<U,24>;
using part=vector<U>;
const U one=1;
int bound=8;
int biggest=16;
int lowbits(U z){return __builtin_popcount(z);}
int low(U z){return __builtin_ctz(z);}
U clear(U z){return z&(z-1);}
part refine(const graph &g,part p) {
  while (true) {
    part q;
    for (U z:p) {
      map<vector<int>,U> m;
      for(U x=z;x;x=clear(x)){
        int v=low(x); vector<int> nums;
        for(U c:p) nums.push_back(lowbits(c&g[v]));
        m[nums]|=(one<<v);
      }
      for(auto &[key,ws]:m) q.push_back(ws);
    }
    if(q.size()==p.size()) return q;
    p.swap(q);
  }
}
string canon_rec(const graph &g,part p) {
  p=refine(g,p);
  int n=0, j=-1, kbest=99;
  for (int i=0;i<(int)p.size();i++) {
    int k=lowbits(p[i]); n+=k;
    if(k>1 && k<kbest) {kbest=k; j=i;}
  }
  if(j<0){
    string s;
    for(int i=1;i<n;i++) for(int k=0;k<i;k++) s.push_back((g[low(p[i])]&p[k])?'1':'0');
    return s;
  }
  string best; U tried=0;
  for(U x=p[j]; x; x=clear(x)){
    int v=low(x); bool twin=false;
    for(U t=tried; t;t=clear(t)) {
      int w=low(t); if(!((g[v]^g[w])&~((one<<v)|(one<<w)))){twin=true;break;}
    }
    if(twin) continue; tried|=one<<v;
    part q=p; q[j]=one<<v; q.insert(q.begin()+j+1,p[j]^q[j]);
    string a=canon_rec(g,move(q));
    if(best.empty()||a<best) best=move(a);
  }
  return best;
}
string canon(const graph &g,int n){
  return canon_rec(g,{(one<<n)-1});
}
bool path(const graph&g,int a,int b,int k,U used){
  if(k==1) return g[a]&(one<<b);
  U z=g[a]&~used;
  for(; z; z=clear(z)) if(path(g,low(z),b,k-1,used|(one<<low(z))))return true;
  return false;
}
int main(int argc, char **argv){
  if(argc>1)bound=atoi(argv[1]);
  if(argc>2)biggest=atoi(argv[2]);
  unordered_set<string> c,q; c.insert("");
  for(int n=1;n<biggest;n++){
    q.clear();
    for(const string &s:c){
      graph g={};int e=0,k=0;
      for(int i=1;i<n;i++) for(int j=0;j<i;j++) if(s[k++]=='1'){g[i]|=one<<j;g[j]|=one<<i;e++;}
      if(e>=2*(n+1)-bound)q.insert(canon(g,n+1));
      if(e+1<2*(n+1)-bound && e+2<2*(n+1)-bound)continue;
      for(int a=0;a<n;a++){
        g[a]|=one<<n;g[n]=one<<a;
        if(e+1>=2*(n+1)-bound)q.insert(canon(g,n+1));
        if(e+2>=2*(n+1)-bound)for(int b=a+1;b<n;b++){
          if((g[a]&g[b])||path(g,a,b,6,(one<<a)|(one<<b)|(one<<n))||(n>=15 && path(g,a,b,14,(one<<a)|(one<<b)|(one<<n))))continue;
          g[b]|=one<<n; g[n]|=one<<b;
          q.insert(canon(g,n+1));
          g[b]^=one<<n;g[n]^=one<<b;
        }
        g[a]^=one<<n; g[n]=0;
      }
    }
    c.swap(q); map<int,int> cnt;
    for(const auto &s:c)cnt[count(s.begin(),s.end(),'1')]++;
    cout<<n+1<<" total "<<c.size(); for(auto [e,k]:cnt)cout<<" "<<e<<":"<<k; cout<<endl;
    if(c.empty())break;
  }
}
