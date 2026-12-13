#include <bits/stdc++.h>
using namespace std;
using K=__uint128_t;
struct Hash{size_t operator()(K k)const{uint64_t x=(uint64_t)k^((uint64_t)(k>>64)*0xc9a8f473222d08c3ULL);x^=x>>31;x*=0x234a28b911fc0da9ULL;return x^(x>>32);}};
int h,D,F;
int pc(int x){return __builtin_popcount(x);}
struct DS { int p[64]; DS(){iota(p,p+64,0);}
 int root(int i){while(i!=p[i])i=p[i]=p[p[i]];return i;}
 bool add(int i,int j){i=root(i);j=root(j);if(i==j)return false; if(i>j)swap(i,j);p[j]=i;return true;}
};
pair<int,int> decode(K s,DS&z){
 int a[32],mask=0;fill(a,a+32,-1);a[1]=0;
 for(int i=1;i<=2*h;i++){
   int u=s&31;s>>=5;if(!u)continue;
   mask|=1<<(i-1);
   if(a[u]>=0)z.p[i]=a[u];else a[u]=i;
 }
 return {mask&F,mask>>h};
}
pair<K,int> transfer(DS z,int a,int b,int c,bool start,bool end){
 int f=c&(c>>1),t=b&c;
 if(end){
  for(int i=0;i<h;i++)if((a&b)>>i&1&&!z.add(1+i,1+h+i))return {0,99};
 }else for(int i=0;i<h;i++)if(c>>i&1){
  int v=2*h+1+i;
  if((i==0||i==h-1)&&!z.add(0,v))return {0,99};
  if((f>>i&1)&&!z.add(v,v+1))return {0,99};
  if((t>>i&1)&&!z.add(1+h+i,v))return {0,99};
 }
 K code=0;int lim=2,lab[64]={};lab[0]=1;
 if(!end)for(int i=0;i<2*h;i++){
  int j=i%h;
  if(!((start||i>=h?c:a)>>j&1))continue;
  int r=z.root(start||i>=h?2*h+1+j:1+j);
  if(!lab[r])lab[r]=lim++;
  code|=K(lab[r])<<(5*i);
 }
 int extra=0;
 int rmask=a|(b<<h)|(c<<(2*h));
 while(rmask){int i=__builtin_ctz(rmask);rmask&=rmask-1;int r=z.root(i+1);if(!lab[r]){lab[r]=1;extra++;}}
 return {code,extra};
}
vector<pair<int,int>> C[1<<14];
void dfs(int i,int a,int mask,int d,bool last,vector<pair<int,int>>&o){
 if(i==h){o.emplace_back(F^mask,d);return;}
 dfs(i+1,a,mask,d,false,o);
 int q=d+(!(a>>i&1))+(last?1:0);
 if(q<=D)dfs(i+1,a,mask|(1<<i),q,true,o);
}
int main(int argc,char**argv){
 h=atoi(argv[1]);D=atoi(argv[2]);if(h<2||h>12||D<0||D>20)return 2;int L=atoi(argv[3]);F=(1<<h)-1;
 unordered_map<K,uint8_t,Hash> V;
 for(int c=0;c<=F;c++){
   int s=F^c;
   auto [u,d]=transfer(DS{},0,0,c,true,false);
   int g=d+pc(s&(s>>1));
   if(g<=D)V[u]=g;
 }
 map<vector<pair<K,uint8_t>>,int> seen;
 for(int m=1;m<=L;m++){
  unordered_map<K,uint8_t,Hash> W;
  vector<pair<K,uint8_t>> keys(V.begin(),V.end());sort(keys.begin(),keys.end());
  if(seen.count(keys)){cout<<"REPEAT "<<seen[keys]<<" "<<m<<endl;break;}
  seen[move(keys)]=m;
  int best=D+1;
  for(auto &[u,o]:V){
   DS ds;auto [a,b]=decode(u,ds);
   if(m>=3){
    int q=o+pc(F&~(a|b));if(q<best){auto [v,e]=transfer(ds,a,b,0,false,true);best=min(best,q+e);}
   }
   auto &cand=C[b];if(cand.empty())dfs(0,b,0,0,false,cand);
   for(auto [c,d]:cand){
    int val=o+d;if(val>D)continue;
    auto [v,e]=transfer(ds,a,b,c,false,false);if(val+e>D)continue;
    auto it=W.find(v);if(it==W.end()||val+e<it->second)W[v]=val+e;
   }
  }
  cout<<h<<" "<<m<<" "<<best<<" "<<V.size()<<endl;
  V.swap(W);
 }
}
