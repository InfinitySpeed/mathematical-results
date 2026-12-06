
#include <algorithm>
#include <vector>
#include <array>
#include <iostream>
#include <map>
#include <set>
#include <string>
#include <cstdint>
#include <cassert>

using namespace std;

using U=uint64_t;
using L=__uint128_t;
constexpr U H=1ULL<<60, W=1ULL<<63;
int main(int argc,char**argv){
 int N=stoi(argv[1]), DEL=stoi(argv[2]), B=1<<DEL;
 set<int> base={3,7,5,13,37,109,19,73,31,11,41,61,151,331,17,257,97,241,673,29,113,43,127,8191,53,157,1613,2731,23,89,397,683,2113,137,953};
 assert(N>8191&&N<=20000000&&DEL>=8&&DEL<=20);
 vector<int> spf(N),pr;
 for(int i=2;i<N;i++){if(!spf[i]){spf[i]=i;pr.push_back(i);}
  for(int p:pr){if((long long)i*p>=N||p>spf[i])break;spf[i*p]=p;}
 }
 auto pm=[](U a,int b,U m){U r=1;for(;b;b>>=1,a=a*a%m)if(b&1)r=r*a%m;return r;};
 map<int,vector<int>> gr;
 for(int q:pr){if(q==2||base.count(q))continue;int d=q-1,k=d;
  while(k>1){int p=spf[k];while(k%p==0)k/=p;while(d%p==0&&pm(2,d/p,q)==1)d/=p;}
  gr[d].push_back(q);
 }
 vector<U> w(B+1);vector<L> wh(B+1);vector<int> active;vector<pair<U,U>> p={{H,W}};
 long long gc=0;cerr<<"primes "<<pr.size()-1<<" base "<<base.size()<<" groups "<<gr.size()<<endl;
 for(auto &[d,qs]:gr){
  vector<U> m(1,W);
  for(auto q:qs){vector<L> t(min((int)m.size()+1,d+1));
   for(int j=0;j<(int)m.size();j++){
    t[j]+=L(m[j])*(q-d+j);
    if(j<d)t[j+1]+=L(m[j])*(d-j);
   }m.resize(t.size());for(size_t j=0;j<t.size();j++)m[j]=t[j]/q;
  }
  vector<pair<int,U>> g;
  for(int j=0;j<(int)m.size();j++){U wc=m[j];if(wc)g.emplace_back(d-j,wc);}
  assert(g.size());
  for(auto &[hh,ww]:p)for(auto [dh,dw]:g){
   U nw=(L(ww)*dw)>>63;if(!nw)continue;
   U nh=(L(hh)*dh+d-1)/d;
   int k=nh>>(60-DEL);
   assert(k>=0&&k<=B);
   if(!w[k])active.push_back(k);
   w[k]+=nw;wh[k]+=L(nw)*nh;
  }
  p.clear();
  for(int k:active){p.emplace_back((wh[k]+w[k]-1)/w[k],w[k]);w[k]=0;wh[k]=0;}
  active.clear();
  if(++gc%2500==0)cerr<<"progress "<<gc<<" entries "<<p.size()<<endl;
 }
 U tot=0;
 cout<<pr.size()-1<<" "<<base.size()<<" "<<p.size()<<endl;
 for(auto [h,w]:p){cout<<h<<" "<<w<<"\n";tot+=w;}cerr<<"discarded_mass_units "<<W-tot<<endl;
}

