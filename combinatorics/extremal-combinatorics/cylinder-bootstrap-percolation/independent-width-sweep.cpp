#include <bits/stdc++.h>
using namespace std;
using K=__uint128_t;
struct Hash { size_t operator()(K k) const {uint64_t x=(uint64_t)k^((uint64_t)(k>>64)*0xde99cc57613bad17ULL);x^=x>>31;x*=0x2aae2ad291f12349ULL;return x^(x>>32);} };
struct St{int d; vector<int> w;};
int h,D,F,force,pivot,cline;
int pc(int x){return __builtin_popcount(x);}
struct DS { int p[64]; DS(){iota(p,p+64,0);}
 int root(int i){while(i!=p[i])i=p[i]=p[p[i]];return i;}
 bool add(int i,int j){i=root(i);j=root(j);if(i==j)return false; if(i>j)swap(i,j);p[j]=i;return true;}
};
int decode(K s,DS&z){
 int a[32],mask=0;fill(a,a+32,-1);a[1]=0;
 for(int i=1;i<=h;i++){
   int u=s&31;s>>=5;if(!u)continue;
   mask|=1<<(i-1);
   if(a[u]>=0)z.p[i]=a[u];else a[u]=i;
 }
 return mask;
}
pair<K,int> transfer(DS z,int a,int b,bool marked,bool end){
 int f=b& (b>>1);
 if(marked&&(f||(!force&&(b&1)&&(b>>(h-1)&1))))return {0,99};
 int ar=a&b;
 for(int i=0;i<h;i++)if(b>>i&1){
  int v=h+1+i;
  if(marked&&!z.add(0,v))return {0,99};
  if((f>>i&1)&&!z.add(v,v+1))return {0,99};
  if((ar>>i&1)&&!z.add(1+i,v))return {0,99};
 }
 if((!force||(force==2 && cline==pivot))&&(b&1)&&(b>>(h-1)&1)&&!z.add(h+1,2*h))return {0,99};
 K code=0;int lim=2,lab[64]={};lab[0]=1;
 if(!end)for(int i=0;i<h;i++)if(b>>i&1){
  int r=z.root(h+1+i);
  if(!lab[r])lab[r]=lim++;
  code|=K(lab[r])<<(5*i);
 }
 int extra=0;
 for(int i=0;i<h;i++)if(a>>i&1){int r=z.root(1+i);if(!lab[r]){lab[r]=1;extra++;}}
 for(int i=0;i<h;i++)if(b>>i&1){int r=z.root(h+1+i);if(!lab[r]){lab[r]=1;extra++;}}
 return {code,extra};
}
unordered_map<int,vector<pair<int,int>>> C[3];
void dfs(int i,int a,int spin,int mask,int d,bool last,bool first,vector<pair<int,int>>&o){
 if(i==h){
  if(!force&&last&&first)++d;
  if(d<=D)o.emplace_back(F^mask,d);
  return;
 }
 int take=force&&i==0?(spin==2?0:1-spin):force&&i==h-1?(spin==2?0:spin):-1;
 if(take!=1)dfs(i+1,a,spin,mask,d,false,i?first:false,o);
 int q=d+(!(a>>i&1))+(last?1:0);
 if(q<=D&&take!=0)dfs(i+1,a,spin,mask|(1<<i),q,true,i?first:true,o);
}
int main(int argc,char**argv){
 h=atoi(argv[1]);D=atoi(argv[2]);if(h<3||h>24||D<0||D>20)return 2;int L=atoi(argv[3]);force=argc<5?1:string(argv[4])=="full"?0:2;pivot=force==2?atoi(argv[4]):9999;F=(1<<h)-1;
 unordered_map<K,St,Hash> V;
 for(int b=F/3;b<=F/3;b++){
   if(force&&((b&1)||!(b>>(h-1)&1)))continue;
   auto [u,d]=transfer(DS{},0,b,true,false);
   int s=F^b,g=d+pc(s&(s>>1))+(!force&&(s&1)&&(s>>(h-1)&1)?1:0);
   if(g<=D)V[u]={g,{b}};
 }
 map<vector<pair<K,int>>,int> seen;
 for(int n=2;n<=L;n++){
  unordered_map<K,St,Hash> W;
  cline=n-1;int phase=cline==pivot?2:(cline+(cline>pivot))%2;vector<pair<K,int>> keys;keys.reserve(V.size()+1);
  keys.emplace_back(K(-1),force?phase:0);for(auto &[u,o]:V)keys.emplace_back(u,o.d);
  sort(keys.begin(),keys.end()); if (V.size()>1800000){cout<<"CAP "<<n<<" "<<V.size()<<endl;return 0;}
  if(n>pivot+2||force!=2)if(seen.count(keys)){cout<<"REPEAT "<<seen[keys]<<" "<<n<<endl;break;}
  if(n>pivot+2||force!=2)seen[move(keys)]=n;
  int best=D+1;vector<int> bpath;
  for(auto &[u,o]:V){
   DS ds;int a=decode(u,ds);
   auto &cand=C[phase][a];if(cand.empty())dfs(0,a,phase,0,0,false,false,cand);
   for(auto [b,d]:cand){
    int val=o.d+d;if(val>D)continue;
    if(val<best){
      auto [v,e]=transfer(ds,a,b,true,true);
      if(val+e<best){best=val+e;bpath=o.w;bpath.push_back(b);}
    }
    auto [v,e]=transfer(ds,a,b,false,false);if(val+e>D)continue;
    auto it=W.find(v);if(it==W.end()||val+e<it->second.d){
      auto wf=o.w;wf.push_back(b);W[v]={val+e,move(wf)};
    }
   }
  }
  cout<<h<<" "<<n<<" "<<best<<" "<<V.size();
  for(int m:bpath)cout<<" "<<m;cout<<endl;
  V.swap(W);
 }
}
