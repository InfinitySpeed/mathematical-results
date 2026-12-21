#include<bits/stdc++.h>
using namespace std;int K,R,n,full; using Perm=vector<int>;
vector<vector<int>> idx;
vector<int> by[1024][24];vector<int> bucket[1024];
vector<int> seen;
bool has(int c,int set,int r){
 if(!r)return true;
 if(__builtin_popcount((unsigned)set)<r*K)return false;
 int p=__builtin_ctz(set);
 for(auto t:by[c][p])if((set&t)==t&&has(c,set^t,r-1))return true;
 return has(c,set^(1<<p),r);
}
bool valid(const Perm& w){
 for(int c:seen){bucket[c].clear();for(int i=0;i<n;i++)by[c][i].clear();}seen.clear();
 for(auto &v:idx){int h=0,m=0;for(int j=0;j<K;j++){m|=1<<v[j];for(int i=0;i<j;i++)h=h*2+(w[v[i]]<w[v[j]]);}
 if(bucket[h].empty())seen.push_back(h);bucket[h].push_back(m);
 for(int i:v)by[h][i].push_back(m);
 }
 for(int c:seen)if((int)bucket[c].size()>=R&&has(c,full,R))return false;
 return true;
}
void make(int v){for(int c:seen){bucket[c].clear();for(int i=0;i<n;i++)by[c][i].clear();}seen.clear();n=v;full=(1<<n)-1;idx.clear();
 for(int S=1;S<=full;S++)if(__builtin_popcount((unsigned)S)==K){
  vector<int> p;for(int Q=S;Q;Q&=Q-1)p.push_back(__builtin_ctz(Q));idx.push_back(p);}
}
int main(int argc,char**argv){
 R=atoi(argv[1]);K=atoi(argv[2]);int to=atoi(argv[3]);make(R*K);
 Perm u(n);iota(u.begin(),u.end(),0);vector<Perm> L;long long tries=0;
 do{tries++;if(valid(u))L.push_back(u);}while(next_permutation(u.begin(),u.end()));
 for(;;){
  cout<<R<<" "<<K<<" "<<n<<" visited "<<tries<<" avoiding "<<L.size()<<endl;
  if(L.empty()||n>=to)break;
  make(n+1);tries=0;vector<Perm> out;
  for(Perm v:L){for(int &x:v)x++;for(int i=0;i<n;i++){Perm c=v;c.insert(c.begin()+i,0);tries++;if(valid(c))out.push_back(c);}}
  L.swap(out);
 }
}
