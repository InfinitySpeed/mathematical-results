#include <algorithm>
#include <array>
#include <iostream>
#include <numeric>
#include <random>
#include <fstream>
#include <string>
#include <vector>
#include <cassert>
using namespace std;
using Row=array<int,7>;
using R6=array<int,6>;
int main(int argc,char**argv){
 int limit=argc>1?stoi(argv[1]):29;
 vector<int>s(3703),q(617,0);for(int i=1;i<617;i++)q[i*i%617]=1;for(int i=0;i<3703;i++)s[i]=(i%617!=0)&&!q[i%617];s.back()=1;
 for(int side=0;side<2;side++)for(int bit=0;bit<2;bit++){
  vector<int> t=s;if(side==0)t.insert(t.begin(),bit);else t.push_back(bit);
  int n=t.size(), endpoint=side? n-1:0;vector<Row> bad;
  vector<vector<R6>> crit(n);
  for(int d=1;d*6<n;d++)for(int a=0;a+6*d<n;a++){
   Row r{};int sm=0;for(int j=0;j<7;j++){r[j]=a+j*d;sm+=t[r[j]];}
   if(sm==0||sm==7)bad.push_back(r);
   if(sm==1||sm==6){
    int q=0, x=-1;R6 z{};
    for(int v:r)if(t[v]==(sm==1))x=v;else z[q++]=v;crit[x].push_back(z);
   }
  }
  for(int R:{limit}){
   cout<<"case "<<side<<" "<<bit<<" "<<R<<"\n";
   vector<char> allow(n,1);allow[endpoint]=0;vector<int> rounds;int blocked=0;
   while(true){
    vector<int> rem;
    cout<<"round\n";
    for(int x=0;x<n;x++)if(allow[x]){
     auto & v=crit[x];
     auto empty=find_if(v.begin(),v.end(),[&](auto A){return none_of(A.begin(),A.end(),[&](int y){return allow[y];});});
     auto emit=[&](const vector<R6>& vv){cout<<"ban "<<x;for(auto A:vv){int l=min(A[0],x),r=max(A[5],x);cout<<" "<<l<<" "<<(r-l)/6;}cout<<"\n";};
     if(empty!=v.end()){rem.push_back(x);emit({*empty});continue;}
     vector<int> deg(n,0);for(auto A:v)for(int y:A)if(allow[y])deg[y]++;
     mt19937 rng(uint32_t(x)+123765u); int best=0;
     for(int mode=0;mode<64;mode++){
      if(mode>=4 && (best<R-4 || v.size()<size_t(R))) break;
      if(mode>=4) shuffle(v.begin(),v.end(),rng); else
      sort(v.begin(),v.end(),[&](auto A, auto B){
       if(mode==0)return A<B;if(mode==1)return A>B;
       auto score=[&](auto Q){int s=0;for(int y:Q)if(allow[y])s+=deg[y];return s;};
       int sa=score(A),sb=score(B);return sa!=sb?sa<sb:(mode==2?A<B:A>B);
      });
      vector<char> hit(n,0);int p=0;vector<R6> chosen;for(auto A:v){
       bool good=true;for(int y:A)if(allow[y]&&hit[y])good=false;
       if(!good)continue;chosen.push_back(A);p++;for(int y:A)if(allow[y])hit[y]=1;
      }
      best=max(p,best);
      if(p>=R){rem.push_back(x);emit(chosen);break;}
     }
    }
    for(int x:rem)allow[x]=0;
    cout<<"endround\n";
    blocked=count_if(bad.begin(),bad.end(),[&](auto A){return none_of(A.begin(),A.end(),[&](int y){return allow[y];});});
    if(rem.empty())break; rounds.push_back(rem.size());
    if(blocked)break;
   }
   bool found=false;for(auto A:bad)if(none_of(A.begin(),A.end(),[&](int y){return allow[y];})){
    cout<<"blocked "<<A[0]<<" "<<A[1]-A[0]<<"\n";found=true;break;
   }
   if(!found)cout<<"unknown\n";
  }
 }
}
