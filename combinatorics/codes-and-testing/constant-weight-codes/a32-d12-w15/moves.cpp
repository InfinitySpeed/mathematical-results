#include <bits/stdc++.h>
using namespace std;
using U=uint32_t;
using K=__uint128_t;
struct Hash{size_t operator()(K x)const {return hash<uint64_t>{}(uint64_t(x)^(uint64_t(x>>64)*0x9e3779b97f4a7c15ull));}};
using S=array<uint16_t,8>;
struct Sup{S s; uint8_t n;};
K key(S s,int n){K x=0;for(int i=0;i<n;i++)x=(x<<10)|(s[i]+1);return x;}
Sup un(K x){Sup v{};while(x){v.s[v.n++]=(x&1023)-1;x>>=10;}reverse(v.s.begin(),v.s.begin()+v.n);return v;}
vector<U> dfs(span<const U> v,int n){
 if(!n)return {0};
 for(int i=0;i+n<=(int)v.size();i++){
  if(n==1)return {v[i],0};
  vector<U>w;
  for(int j=i+1;j<(int)v.size();j++)if(popcount(v[i]^v[j])>=12)w.push_back(v[j]);
  if((int)w.size()>=n-1){auto z=dfs(w,n-1);if(z.size()){z.push_back(v[i]);return z;}}
 }
 return {};
}
int main(int argc,char**argv){
 const int k=stoi(argv[1]);if(k<1||k>8)return 1;
 vector<U> C; string str; ifstream f("ref.hex"); f>>str; while(f>>str)C.push_back(stoul(str,nullptr,16));
 if(C.size()!=646)return 2;
 array<vector<Sup>,646> G;
 unordered_map<K,vector<U>,Hash>D;
 ifstream h("blockers"+to_string(k)+".tsv");
 while(getline(h,str)){
  istringstream row(str);row>>str;U x=stoul(str,nullptr,16);
  Sup s{};int j;while(row>>j){if(j<0||j>=646||s.n>=k)return 3;s.s[s.n++]=j;}
  if(s.n==0){cerr<<"Unblocked word "<<x<<"\n";return 4;}
  if(D[key(s.s,s.n)].empty())for(int i=0;i<s.n;i++)G[s.s[i]].push_back(s);
  D[key(s.s,s.n)].push_back(x);
 }
 unordered_set<K,Hash> seen;
 vector<K> Q;
 for(auto&[s,ws]:D){seen.insert(s);Q.push_back(s);}
 array<uint64_t,9> sizes{},rich{};vector<U> pool;
 for(size_t p=0;p<Q.size();p++){
  auto a=un(Q[p]);
  sizes[a.n]++;
  pool.clear();
  for(unsigned bit=1;bit<1u<<a.n;bit++){
   K m=0;for(unsigned x=bit;x;x&=x-1)m=(m<<10)|(a.s[countr_zero(x)]+1);
   auto it=D.find(m);if(it!=D.end())pool.insert(pool.end(),it->second.begin(),it->second.end());
  }
  if(pool.size()>a.n){
   rich[a.n]++;
   auto z=dfs(pool,a.n+1);
   if(z.size()){
    set<U> W(C.begin(),C.end()); for(int i=0;i<a.n;i++)W.erase(C[a.s[i]]);
    for(auto x:z)if(x)W.insert(x);
    if(W.size()!=647)return 5;
    for(auto i=W.begin();i!=W.end();i++){if(popcount(*i)!=15)return 6;for(auto j=W.begin();j!=i;j++)if(popcount(*i^*j)<12)return 7;}
    ofstream out("candidate.hex");for(auto w:W)out<<hex<<w<<"\n";
    cout<<"GAIN\n";return 0;
   }
  }
  if(a.n==k)continue;
  for(int q=0;q<a.n;q++)for(auto& b:G[a.s[q]]){
   if(b.n==1)continue;
   Sup s{};int i=0,j=0;
   while((i<a.n||j<b.n)&&s.n<=k){
    if(s.n==k){s.n++;break;}
    if(j==b.n||(i<a.n&&a.s[i]<b.s[j]))s.s[s.n++]=a.s[i++];
    else if(i==a.n||b.s[j]<a.s[i])s.s[s.n++]=b.s[j++];
    else{s.s[s.n++]=a.s[i++];j++;}
   }
   if(s.n>a.n&&s.n<=k){auto w=key(s.s,s.n);if(seen.insert(w).second)Q.push_back(w);}
  }
 }
 for(int i=1;i<=k;i++)cout<<i<<" "<<sizes[i]<<" "<<rich[i]<<"\n";
 cout<<"exact connected supports "<<Q.size()<<"\n";
}
