#include <bits/stdc++.h>
using namespace std;
using I=long long;
using V=vector<int>;
int n; vector<V>P;map<V,int> ids;vector<vector<I>>T;int a[16];bool stable[1<<14];I cat[256];V sizes;
void parts(int x,int m,V v={}){if(!x){P.push_back(v);return;}for(int r=min(x,m);r>0;--r){auto u=v;u.push_back(r);parts(x-r,r,u);}}
V conjugate(const V&x){V r(x[0]);for(int j:x)for(int i=0;i<j;++i)++r[i];return r;}
I mat(const V&mu,int step,V rem,map<pair<int,V>,I>&cache){
 while(!rem.empty()&&!rem.back())rem.pop_back();
 if(step==(int)mu.size())return rem.empty();
 if((int)rem.size()<mu[step]||(!rem.empty()&&rem[0]>(int)mu.size()-step))return 0;
 auto key=make_pair(step,rem);auto it=cache.find(key);if(it!=cache.end())return it->second;
 I z=0;int lim=1<<rem.size(),q=mu[step];
 for(int s=(1<<q)-1;s<lim;){V r=rem;for(int j=s;j;j&=j-1)--r[__builtin_ctz((unsigned)j)];sort(r.rbegin(),r.rend());z+=mat(mu,step+1,r,cache);int b=s&-s,y=s+b;s=y|(((s^y)>>2)/b);}
 return cache[key]=z;
}
void basis(){parts(n,n);for(int i=0;i<(int)P.size();++i)ids[P[i]]=i;
 T.assign(P.size(),vector<I>(P.size()));
 for(int i=0;i<(int)P.size();++i)for(int j=i;j<(int)P.size();++j){
  const auto &mu=P[j];const auto r=conjugate(P[i]);if((int)r.size()<mu[0]||r[0]>(int)mu.size())continue;
  map<pair<int,V>,I> ca;T[i][j]=mat(mu,0,r,ca);
 }for(int i=0;i<(int)P.size();++i)assert(T[i][i]==1);
}
void partitions(int x){if(!x){V t=sizes;sort(t.rbegin(),t.rend());++cat[ids.at(t)];return;}
 int b=x&-x,y=x^b;
 for(int s=y;;s=(s-1)&y){if(stable[s|b]){sizes.push_back(1+__builtin_popcount((unsigned)s));partitions(y^s);sizes.pop_back();}if(!s)break;}
}
bool claw(){for(int v=0;v<n;++v)for(int s=a[v];s;s&=s-1){int i=__builtin_ctz((unsigned)s);int x=(s&(s-1))&~a[i];for(;x;x&=x-1){int j=__builtin_ctz((unsigned)x);if((x&(x-1))&~a[j])return true;}}return false;}
bool net(){for(int i=0;i<n;++i)for(int s=a[i]&(~((1<<(i+1))-1));s;s&=s-1){int j=__builtin_ctz((unsigned)s);for(int t=(s&(s-1))&a[j];t;t&=t-1){int k=__builtin_ctz((unsigned)t);
 int x=a[i]&~(a[j]|a[k]),y=a[j]&~(a[i]|a[k]),z=a[k]&~(a[i]|a[j]);
 if(!x||!y||!z)continue;
 for(;x;x&=x-1){int p=__builtin_ctz((unsigned)x);for(int w=y&~a[p];w;w&=w-1){int q=__builtin_ctz((unsigned)w);if(z&~(a[p]|a[q]))return true;}}
 }}return false;}
I checked(__int128 x){if(x<LLONG_MIN||x>LLONG_MAX)abort();return (I)x;}
vector<I> expand(){
 stable[0]=1;for(int s=1;s<(1<<n);++s){int i=__builtin_ctz((unsigned)s),x=s&(s-1);stable[s]=stable[x]&&!(a[i]&x);}
 fill(cat,cat+P.size(),0);partitions((1<<n)-1);
 vector<I> r(cat,cat+P.size());for(int i=0;i<(int)P.size();++i){int last=-1,m=0;for(int q:P[i]){m=q==last?m+1:1;last=q;r[i]=checked((__int128)r[i]*m);}}
 for(int i=0;i<(int)P.size();++i)if(r[i])for(int j=i+1;j<(int)P.size();++j)r[j]=checked((__int128)r[j]-(__int128)r[i]*T[i][j]);return r;
}
int main(int argc,char**argv){assert(argc>=2); n=atoi(argv[1]);assert(n>=1&&n<=13);basis();bool dump=argc>2&&string(argv[2])=="dump";bool allalpha=dump||(argc>2&&string(argv[2])=="all");bool keepnet=argc>2&&string(argv[2])=="net";string g;I all=0,cn=0,nc=0,ok=0,bad=0;I prof[16]={};
 while(cin>>g){assert((int)g.size()==1+(n*(n-1)/2+5)/6&&g[0]==63+n);fill(a,a+n,0);int b=0;
 for(int j=1;j<n;++j)for(int i=0;i<j;++i,++b)if(((g[1+b/6]-63)>>(5-b%6))&1){a[i]|=1<<j;a[j]|=1<<i;}
 ++all;if(claw()){++cn;continue;}if(net()!=keepnet){++nc;continue;}
 ++ok;bool tri=false;for(int i=0;i<n&&!tri;++i)for(int j=i+1;j<n;++j)if(!(a[i]>>j&1)&&((1<<n)-1)&~((1<<(j+1))-1)&~(a[i]|a[j])){tri=true;break;}
 if(!tri&&!allalpha)continue;
 ++prof[0];auto r=expand();
 if(*min_element(r.begin(),r.end())<0){++bad;cout<<"NEGATIVE "<<g<<"\n";} else if(keepnet)cout<<"POSITIVE "<<g<<"\n";
 if(dump){cout<<g;for(I x:r)cout<<' '<<x;cout<<"\n";}
 }
 cerr<<n<<" total="<<all<<" claw="<<cn<<" net_only="<<nc<<" candidates="<<ok<<" expanded="<<prof[0]<<" negatives="<<bad<<"\n";
}
