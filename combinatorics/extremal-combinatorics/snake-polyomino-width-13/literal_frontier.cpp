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
 int both=s.occ&m;
 if((m&s.full)||(both&mid[m]))return {0,false};
 // Literal contracted graph: new cells 0..H-1, old path components H..H+k-1.
 array<uint32_t,32> g{};
 uint32_t all=m|(((1u<<s.comps)-1u)<<H);
 auto link=[&](int a,int b){g[a]|=1u<<b;g[b]|=1u<<a;};
 for(int h=m&(m<<1);h;h&=h-1){int i=__builtin_ctz(h);link(i,i-1);}
 for(int j=0;j<s.comps;j++){
   int mask=s.group[j]&m;
   if(!mask)return {0,false};
   for(;mask;mask&=mask-1)link(H+j,__builtin_ctz(mask));
 }
 int number=0,ones=0;U out=0;
 uint32_t remaining=all;
 while(remaining){
   uint32_t front=remaining&-remaining;int nv=0,ne2=0,ends=0,isolated=0;
   while(front){
     int i=__builtin_ctz(front);front&=front-1;
     if(!(remaining&(1u<<i)))continue;
     remaining^=1u<<i;nv++;
     int deg=pc[g[i]&M]+__builtin_popcount(g[i]>>H);
     ne2+=deg;
     front|=g[i]&remaining;
     if(i<H){
        if(deg<2)ends|=1<<i;
        if(!deg)isolated=1;
        if(deg==2)out|=2ULL<<(3*i);
     }
   }
   if(ne2!=2*(nv-1))return {0,false};
   number++;
   if(!ends){if(number==1&&!remaining)return {~0ULL,true};return {0,false};}
   int a=__builtin_ctz(ends),b=31-__builtin_clz(ends);
   if(a==b){out|=(isolated?1ULL:3ULL)<<(3*a);ones+=!isolated;}
   else{
     assert(pc[ends]==2);
     out|=4ULL<<(3*a);out|=5ULL<<(3*b);
   }
 }
 if(ones>2)return {0,false};
 #ifndef NDEBUG
  auto chk=decode(out);assert(chk.comps==number&&chk.occ==m);
 #endif
 return {out,number==1};
}
int main(int argc,char**argv){
 H=argc>1?atoi(argv[1]):13;int lim=argc>2?atoi(argv[2]):100;
 int per=argc>3?atoi(argv[3]):40;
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
 vector<int> rename(keys.size(),-1),fnew;vector<char> anew;
 for(size_t i=0;i<keys.size();i++)if(live[i]){rename[i]=anew.size();anew.push_back(acc[i]);}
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
 int T=0;vector<int> ts{0};
 for(int n=1;n<=lim;n++){
   int cur=MIN;for(int i=0;i<N;i++)if(acc[i])cur=max<int>(cur,a[i]);T=max(T,cur);ts.push_back(T);
   cout<<"V "<<H<<" "<<n<<" "<<cur<<" "<<T<<"\n"<<flush;
   for(int p=1;p<=per&&p<n;p++){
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
   b.assign(N,MIN);
   for(int i=0;i<N;i++)if(a[i]!=MIN)for(int j=first[i];j<first[i+1];j++){
      auto e=ed[j];int v=a[i]+(e&15);auto& y=b[e>>4];if(v>y)y=v;
   }
   a.swap(b);
 }
}
