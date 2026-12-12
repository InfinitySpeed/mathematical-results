#include <bits/stdc++.h>
using namespace std;
string w,best; vector<string> f; int K,D,maxN; uint64_t nodes=0,budget,bestcount=0; bool cut=false; int ceiling; int64_t P[1001]; uint64_t level[1001]={};
int A[]={1,2048,4194304};
void go(int n){
 ++nodes;++level[n];
 if(n>maxN){maxN=n;best=w;bestcount=0;}
 if(n==maxN)++bestcount;
 if(n==D||nodes==budget){cut=true;return;}
 for(int c=0;c<3&&!cut;++c){
  w.push_back(char('0'+c)); P[n+1]=P[n]+A[c]; bool fail=false;
  for(auto &s:f)if(s.size()<=w.size()&&!w.compare(w.size()-s.size(),s.size(),s)){fail=true;break;}
  if(!fail)for(int i=2;i<=K&&2*i<=n+1;++i)if(2LL*P[n+1-i]==(long long)P[n+1]+P[n+1-2*i]){fail=true;break;}
  
  bool z=(c==0&&n&&w[n-1]=='0');
  if(!fail && ceiling>=z){ceiling-=z;go(n+1);ceiling+=z;}w.pop_back();
 
 }
}
int main(int argc,char**argv){
 K=stoi(argv[1]);D=stoi(argv[2]);budget=stoull(argv[3]);if(D>400)return 3;
 ceiling=stoi(argv[4]);for(int i=5;i<argc;++i)f.push_back(argv[i]);go(0);
 cout << K << " " << D << " " << nodes << " " << maxN << " " << bestcount << " " << cut << " " << best << endl;
 if(!cut){for(int i=0;i<=maxN;++i)cout<<level[i]<<" ";cout<<endl;}
}
