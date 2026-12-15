#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <vector>
#include <queue>
using namespace std;
using Row=array<int64_t,4>;
constexpr int64_t INF=INT64_MAX/4;
const Row none={INF,INF,INF,INF};
int code(int64_t v){return v==0?0:1+v%3;}
bool join(Row& out,const Row& a,const Row& b){
 bool ans=false;
 for(int64_t x:a)if(x<INF)for(int64_t y:b)if(y<INF){
 int64_t z=x+y;int w=code(z);if(z<out[w]){out[w]=z;ans=true;}}
 return ans;
}
int main(int argc,char**argv){
 int n=atoi(argv[1]);assert(n>=3&&n<=19&&n%2==1);
 int M=1<<(n-1);
 vector<Row> P(size_t(n)*M,none), A(size_t(n)*M,none);
 auto p=[&](int m,int v)->Row&{return P[size_t(m)*n+v];};
 auto a=[&](int m,int v)->Row&{return A[size_t(m)*n+v];};
 p(0,0)[2]=1;
 bool change=true;
 while(change){change=false;for(int u=0;u<n;++u){Row q=none;join(q,p(0,u),p(0,u));
 for(int v:{(u+1)%n,(u+n-1)%n})for(int j=0;j<4;++j)if(q[j]<p(0,v)[j]){p(0,v)[j]=q[j];change=true;}}}
 for(int u=0;u<n;++u){a(0,u)=p(0,u);while(join(a(0,u),p(0,u),a(0,u))){}}
 int64_t end[3]={0,0,0};int which[3]={};uint64_t hash=0xcbf29ce484222325ULL;
 for(int m=1;m<M;++m){
   if(!(m&(m-1)))p(m,__builtin_ctz(m)+1)[0]=0;
   // All production trees first join two nonempty marked sets, or grow by pure siblings.
   for(int u=0;u<n;++u){
     Row q=none;
     for(int s=(m-1)&m;s;s=(s-1)&m){int t=m^s;if(s<t)join(q,p(s,u),p(t,u));}
     for(int v:{(u+1)%n,(u+n-1)%n})for(int j=0;j<4;++j)p(m,v)[j]=min(p(m,v)[j],q[j]);
   }
   change=true;
   while(change){change=false;for(int u=0;u<n;++u){Row q=none;join(q,p(m,u),p(0,u));
    for(int v:{(u+1)%n,(u+n-1)%n})for(int j=0;j<4;++j)if(q[j]<p(m,v)[j]){p(m,v)[j]=q[j];change=true;}}}
   Row best=none;
   for(int u=0;u<n;++u){
     Row q=p(m,u);
     for(int s=(m-1)&m;s;s=(s-1)&m){int t=m^s;if(s<t)join(q,a(s,u),a(t,u));}
     while(join(q,p(0,u),q)){}
     a(m,u)=q;for(int j=0;j<4;++j)best[j]=min(best[j],q[j]);
   }
   for(int j=1;j<=3;++j){if(argc>2)cerr<<m<<" "<<j<<" "<<best[j]<<endl;assert(best[j]<INF);hash=(hash^uint64_t(best[j]))*0x100000001b3ULL;
   int64_t e=best[j]-3+__builtin_popcount(m);
   if(e>=0&&e>end[e%3]){end[e%3]=e;which[e%3]=m;}
   }
 }
 int64_t t=n+1;while(t<=end[t%3])++t;
 int64_t e=*max_element(end,end+3);
 cout<<"C"<<n<<" masks="<<M<<" first="<<t<<" eventual="<<max(e+1,int64_t(n+1));
 cout<<" residue_endpoints="<<end[0]<<","<<end[1]<<","<<end[2];
 cout<<" maximizing_masks="<<which[0]<<","<<which[1]<<","<<which[2]<<" hash="<<hex<<hash<<dec<<endl;
}

