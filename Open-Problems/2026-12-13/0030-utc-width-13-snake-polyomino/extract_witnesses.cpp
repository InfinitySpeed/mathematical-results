#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;
using U=uint64_t;
struct Sig {int occ=0, full=0, comps=0; array<int,16> group{};};
int H,M;
vector<int> pc,vert,mid;
int find(array<int,16>& d,int a){while(d[a]!=a){d[a]=d[d[a]];a=d[a];}return a;}
Sig decode(U x){
 Sig s;int st[16],sz=0;
 for(int i=0;i<H;i++){
  int t=(x>>(3*i))&7; if(!t)continue;s.occ|=1<<i;
  if(t==2){s.full|=1<<i;continue;}
  if(t==5){assert(sz);s.group[st[--sz]]|=1<<i;continue;}
  if(t==4)st[sz++]=s.comps;
  s.group[s.comps++]=1<<i;
 }
 assert(!sz);return s;
}
pair<U,bool> step(const Sig& s,int m){
 int both=s.occ&m;if((m&s.full)||(both&mid[m]))return {0,false};
 array<int,16> d;
 for(int k=m;k;k&=k-1){int i=__builtin_ctz(k);d[i]=(i && (m>>(i-1)&1))?d[i-1]:i;}
 int comps=pc[m]-pc[m&(m<<1)], dead=0;
 for(int j=0;j<s.comps;j++){
  int z=s.group[j]&m;if(!z){dead++;continue;}
  if(z&(z-1)){
   int a=find(d,__builtin_ctz(z)),b=find(d,31-__builtin_clz(z));
   if(a==b)return {0,false};d[b]=a;comps--;
  }
 }
 if(dead)return {0,false}; // A forgotten component cannot join any cell in this nonempty column.
 array<int,16> ends{}; U out=0;
 for(int k=m;k;k&=k-1){
  int i=__builtin_ctz(k),v=(((m<<1)>>i)&1)+(((m>>1)>>i)&1)+((both>>i)&1);
  if(v==0)out|=1ULL<<(3*i);
  if(v==2)out|=2ULL<<(3*i);
  if(v<2)ends[find(d,i)]|=1<<i;
 }
 int numOpen=0,one=0;
 for(int k=m;k;k&=k-1){
  int i=__builtin_ctz(k),a=ends[i];if(!a)continue;numOpen++;
  int j=__builtin_ctz(a),w=31-__builtin_clz(a);
  if(j==w){
   if(!(out>>(3*j)&7)){out|=3ULL<<(3*j);one++;}
  }else{
   assert(pc[a]==2);out|=4ULL<<(3*j);out|=5ULL<<(3*w);
  }
 }
 if(numOpen!=comps){if(comps==1)return {~0ULL,true};return {0,false};} // 1 denotes sink when flag true
 if(one>2)return {0,false};
 #ifndef NDEBUG
  auto chk=decode(out);assert(chk.comps==comps&&chk.occ==m);
 #endif
 return {out,comps==1};
}
int main(int argc,char**argv){
 H=argc>1?atoi(argv[1]):13;int lim=argc>2?atoi(argv[2]):100;
 int per=argc>3?atoi(argv[3]):40; int trace=argc>4?atoi(argv[4]):0;
 if(H<1||H>15||lim<2||per<1)return 2;
 M=(1<<H)-1;
 pc.resize(M+1);mid.resize(M+1);
 for(int m=0;m<=M;m++){pc[m]=__builtin_popcount(m);mid[m]=m&(m<<1)&(m>>1);}
 vector<U> keys{0};vector<char> acc{1};vector<int> first,init;
 unordered_map<U,int> ix;ix.reserve(700000);ix[0]=0;
 auto obtain=[&](U k,bool a){
   if(k==~0ULL&&a)k=0;else if(!k)return -1;
   auto r=ix.emplace(k,keys.size()); if(r.second){keys.push_back(k);acc.push_back(a);}
   else if(acc[r.first->second]!=a)abort();
   return r.first->second;
 };
 for(int m=1;m<=M;m++){auto [k,a]=step(Sig{},m);int j=obtain(k,a);assert(j>0);init.push_back(j);}
 vector<uint32_t> ed; ed.reserve(H>=13?45000000:18000000);first.push_back(0);first.push_back(0);
 for(size_t i=1;i<keys.size();i++){
  Sig s=decode(keys[i]);int allowed=M^s.full;
  for(int m=allowed;m;m=(m-1)&allowed){
   auto [k,a]=step(s,m);int j=obtain(k,a);
   if(j>=0)ed.push_back((uint32_t(j)<<4)|pc[m]);
  }
  first.push_back(ed.size());
  if(i%50000==0)cerr<<"closure "<<i<<" "<<keys.size()<<" "<<ed.size()<<"\n";
 }
 cerr<<"RAW "<<keys.size()<<" "<<ed.size()<<"\n";
 vector<char> live=acc;vector<int> rev0(keys.size()+1),rev(ed.size());
 for(auto e:ed)rev0[(e>>4)+1]++;
 for(size_t i=1;i<rev0.size();i++)rev0[i]+=rev0[i-1];
 vector<int> aux=rev0;
 for(size_t i=0;i<keys.size();i++)for(int j=first[i];j<first[i+1];j++)rev[aux[ed[j]>>4]++]=i;
 vector<int> q;
 for(size_t i=0;i<keys.size();i++)if(live[i])q.push_back(i);
 for(size_t j=0;j<q.size();j++)for(int i=rev0[q[j]];i<rev0[q[j]+1];i++)if(!live[rev[i]]){live[rev[i]]=1;q.push_back(rev[i]);}
 vector<int>().swap(rev);vector<int>().swap(rev0);vector<int>().swap(aux);
 vector<int> rename(keys.size(),-1),fnew;vector<char> anew;vector<U> liveKeys;
 for(size_t i=0;i<keys.size();i++)if(live[i]){rename[i]=anew.size();anew.push_back(acc[i]);liveKeys.push_back(keys[i]);}
 size_t nw=0;
 for(size_t i=0;i<keys.size();i++)if(live[i]){
   fnew.push_back(nw);
   for(int j=first[i];j<first[i+1];j++){auto z=ed[j];int y=rename[z>>4];if(y>=0)ed[nw++]=(y<<4)|(z&15);}
 }
 fnew.push_back(nw);ed.resize(nw);first.swap(fnew);acc.swap(anew);
 for(auto& x:init)x=rename[x];
 cerr<<"LIVE "<<acc.size()<<" "<<ed.size()<<" accept="<<count(acc.begin(),acc.end(),1)<<"\n";
 ix.clear();ix.rehash(0);vector<U>().swap(keys);
 const int MIN=-30000,N=acc.size();vector<vector<int16_t>> hist;vector<int16_t> a(N,MIN),b;
 for(int m=1;m<=M;m++)if(init[m-1]>=0)a[init[m-1]]=max<int>(a[init[m-1]],pc[m]);
 int T=0;vector<int> ts{0};vector<vector<int32_t>> par; if(trace)par.emplace_back(N,-1);
 for(int n=1;n<=lim;n++){
   int cur=MIN,ending=-1;for(int i=0;i<N;i++)if(acc[i]&&a[i]>cur){cur=a[i];ending=i;}T=max(T,cur);ts.push_back(T);
   cout<<"V "<<H<<" "<<n<<" "<<cur<<" "<<T<<"\n"<<flush;
   if(trace&&n>=trace){
     vector<int> path(n); path[n-1]=ending;
     for(int t=n-1;t>0;t--)path[t-1]=par[t][path[t]];
     cout<<"W "<<n<<" "<<cur;
     for(int t=0;t<n;t++){
       int m=0,id=path[t];
       if(liveKeys[id])m=decode(liveKeys[id]).occ;
       else {
         auto s=decode(liveKeys[path[t-1]]);
         int used=0;for(int t0=0;t0<t;t0++)used+=pc[decode(liveKeys[path[t0]]).occ];
         for(int c=1;c<=M;c++)if(pc[c]==cur-used&&step(s,c).first==~0ULL){m=c;break;}
         if(!m)abort();
       }
       cout<<" "<<m;
     }
     cout<<"\n"<<flush;
     cout<<"P "<<n;
     for(int t=0;t<n;t++)cout<<" "<<path[t];
     cout<<"\n"<<flush;
   }
   for(int p=1;!trace&&p<=per&&p<n;p++){
    int c=ts[n]-ts[n-p];if(c<=0)continue;
    auto& old=hist[(n-p-1)%(per+1)];
    bool up=true,lo=true;
    for(int i=0;i<N;i++){
     if(a[i]!=MIN&&(old[i]==MIN||a[i]>old[i]+c))up=false;
     if(old[i]!=MIN&&(a[i]==MIN||a[i]<old[i]+c))lo=false;
     if(!up&&!lo)break;
    }
    if(up||lo)cout<<(up&&lo?"EQUAL":up?"UP":"DOWN")<<" "<<n-p<<" "<<p<<" "<<c<<"\n"<<flush;
    if(up&&lo)return 0;
   }
   if((int)hist.size()<per+1)hist.push_back(a);else hist[(n-1)%(per+1)]=a;
   b.assign(N,MIN);if(trace)par.emplace_back(N,-1);
   for(int i=0;i<N;i++)if(a[i]!=MIN)for(int j=first[i];j<first[i+1];j++){
      auto e=ed[j];int v=a[i]+(e&15);auto& y=b[e>>4];if(v>y){y=v;if(trace)par.back()[e>>4]=i;}
   }
   a.swap(b);
 }
}
