#include <bits/stdc++.h>
using namespace std; using U=uint64_t;
struct Row {U word,conf;};
static inline int pop(U s){return __builtin_popcountll(s);}
static inline U bit(int i){return U(1)<<i;}
vector<Row> rows;
vector<U> seed;
unordered_map<U,vector<int>> buckets;
unordered_set<U> old;
U owner[40][40]{};
uint64_t candidates[10]{};
uint64_t checked[10]{},active[10]{},nodes[10]{},largest[10]{};
int K,mode;
bool found=false;
vector<int> chosen;
void gen(int i,U word,U con,int left){
 if(!left){
  if(old.count(word))return;
  candidates[pop(con)]++;
  int id=rows.size();rows.push_back({word,con});
  buckets[con].push_back(id);return;
 }
 for(int z=i;z<=40-left;z++){
  U both=con;
  for(U q=word;q;q&=q-1)both|=owner[z][__builtin_ctzll(q)];
  if(pop(both)<=K)gen(z+1,word|bit(z),both,left-1);
 }
}
bool clique(vector<int> a,int k,int r){
 nodes[r]++;
 if(a.size()<size_t(k))return false;
 if(k==0)return true;
 if(k==1){chosen.push_back(a.front());return true;}
 // Any added pair must intersect in at most one coordinate.
 while(a.size()>=size_t(k)){
  int x=a.back();a.pop_back();
  vector<int>b;b.reserve(a.size());
  for(int y:a)if(pop(rows[x].word&rows[y].word)<=1)b.push_back(y);
  chosen.push_back(x);
  if(clique(move(b),k-1,r))return true;
  chosen.pop_back();
 }
 return false;
}
void solve(U del,int r){
 checked[r]++;
 vector<int> q;
 for(U s=del;;s=(s-1)&del){
  auto it=buckets.find(s);
  if(it!=buckets.end())q.insert(q.end(),it->second.begin(),it->second.end());
  if(!s)break;
 }
 largest[r]=max(largest[r],uint64_t(q.size()));
 if(q.size()<size_t(r+1))return;
 active[r]++;
 if(mode)reverse(q.begin(),q.end());
 if(clique(move(q),r+1,r)){
  cout<<"WITNESS del "<<del<<" add ";for(int i:chosen)cout<<rows[i].word<<" ";cout<<endl;found=true;
 }
}
void dels(int i,U del,int k,int r){if(found)return;
 if(!k){solve(del,r);return;}
 for(int j=i;j<=45-k;j++)dels(j+1,del|bit(j),k-1,r);
}
int main(int argc,char**argv){
 K=argc>1?atoi(argv[1]):6;mode=argc>2?atoi(argv[2]):0;
 for(int k=0;k<45;k++){
  U x=0;vector<int>a;for(int j=0;j<6;j++){int z;cin>>z;assert(cin&&z>=0&&z<40);x|=bit(z);a.push_back(z);}
  assert(pop(x)==6&&!old.count(x));old.insert(x);seed.push_back(x);
  for(int j:a)for(int l:a)if(j!=l){assert(!owner[j][l]);owner[j][l]=bit(k);}
 }
 gen(0,0,0,6);
 cout<<"POOL";for(int k=0;k<=K;k++)cout<<" "<<candidates[k];cout<<endl;
 for(int k=0;k<=K&&!found;k++){dels(0,0,k,k);cout<<"d="<<k<<" checked="<<checked[k]<<" sufficient_pool="<<active[k]<<" max_pool="<<largest[k]<<" nodes="<<nodes[k]<<endl;}
 return found?10:0;
}
