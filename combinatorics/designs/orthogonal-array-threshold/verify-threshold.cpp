// Independent interval-sweep verifier: no producer code or witness list.
#include <cassert>
#include <cstdint>
#include <iostream>
#include <vector>
#include <cmath>
#include <algorithm>
using namespace std;
const int L=153848702,U=160677358;
const int N=(U-L)/4+1;
bool eligible(int n){
 if(n<5||n%2==0)return false;
 if(n%3||n%9==0)return true;
 int s=n/3;
 for(int p=5;p*p<=s;p+=2)if(s%(p*p)==0)return true;
 return false;
}
bool pf7(int n){for(int p=2;p*p<=n;p++)if(n%p==0){int z=1;while(n%p==0){n/=p;z*=p;}if(z<7)return false;}return n==1||n>=7;}
bool earlier(int v){
 for(int a:{5,7})if(v>a&&(v-a)%35==0){int m=(v-a)/35;for(int d=1;d*d<=m;d++)if(m%d==0){
 for(int g:{d,m/d})if(g%4==3&&(m/g)%4==a%4&&pf7(g))return true;
 }}
 const int A[]={215,335,473},B[]={35,55,77};
 for(int j=0;j<3;j++)if(v>B[j]&&(v-B[j])%A[j]==0){int g=(v-B[j])/A[j];if(g%4==1&&pf7(g))return true;}
 return false;
}
int up(int x){return x+(2-x%4+4)%4;}
int main(){
 vector<int> delta(N+1,0);
 auto mark=[&](int a,int b){a=up(max(a,L));b=min(b,U);if(a>b)return;int i=(a-L)/4,j=(b-L)/4;delta[i]++;delta[j+1]--;};
 vector<int> E;for(int x=5;(int64_t)59*x*x<U;x+=2)if(eligible(x))E.push_back(x);
 int64_t pairs=0;
 for(int x:E){
  int lo=max(x,(L-x+59*x-1)/(59*x)),hi=(U-1)/(59*x);
  for(int g=lo+(lo%2==0);g<=hi;g+=2)if(eligible(g)){
   int z=59*x*g;pairs++;if((z+1)%4==2)mark(z+1,z+1);mark(z+5,z+x);
  }
 }
 // Separate unbounded coin-change DP, ordered by allowed denominations.
 vector<int>C(3000,3000);C[0]=0;
 for(int c:{1,13,28,29})for(int i=c;i<(int)C.size();i++)C[i]=min(C[i],C[i-c]+1);
 int live=0,base=0,split=0,prior=0;int64_t probes=0,new_order_witnesses=0;
 for(int i=0;i<N;i++){
 live+=delta[i];int v=L+4*i;if(live>0){base++;continue;}
 bool ok=false;
 for(int x:E){if((int64_t)59*x*x>=v)break;
  int lo=max(x,(v-29*x+59*x-1)/(59*x)),hi=(v-1)/(59*x);
  for(int g=lo+(lo%2==0);g<=hi;g+=2){probes++;if(!eligible(g))continue;
   int d=v-59*x*g;if(d<1||d==3||d%2==0||d>g||(int64_t)d*d>(int64_t)x*g)continue;
   int batches=min(d,g/d),maxbatch=(d+batches-1)/batches;
   assert(d-maxbatch<(int)C.size());
   if(maxbatch+C[d-maxbatch]<=x){ok=true;split++;if(x%3==0&&x%9!=0||g%3==0&&g%9!=0)new_order_witnesses++;break;}
  }if(ok)break;
 }
 if(!ok&&earlier(v)){ok=true;prior++;}
 if(!ok){cerr<<"uncovered "<<v<<"\n";return 1;}
 }
 assert(base+split+prior==N);
 cout<<"PASS "<<N<<" base "<<base<<" split "<<split<<" prior "<<prior<<" pairs "<<pairs<<" probes "<<probes<<" split_new_orders "<<new_order_witnesses<<"\n";
}
