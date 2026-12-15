#include <algorithm>
#include <array>
#include <bit>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;
using P=array<int,6>;
const int Orig[3][7][7]={
{{1,3,4,5,0,2,6},{0,1,3,4,5,6,2},{0,2,3,5,4,1,6},{2,1,3,4,5,6,0},{2,1,3,4,5,6,0},{4,5,3,1,6,0,2},{4,0,1,5,6,3,2}},
{{2,0,3,5,4,1,6},{1,2,4,0,5,3,6},{1,2,4,3,5,6,0},{0,3,5,1,6,4,2},{0,3,4,5,6,1,2},{4,3,0,5,6,1,2},{4,3,5,2,1,6,0}},
{{2,3,0,4,1,5,6},{1,2,0,5,6,4,3},{0,1,3,4,5,6,2},{0,3,4,1,5,2,6},{1,3,4,5,6,0,2},{2,3,4,5,6,0,1},{2,5,4,6,1,3,0}}};
struct Match {uint8_t b[6],c[6],a[6];};
vector<Match> matches;
void init(){
 P p{0,1,2,3,4,5};do{P q{0,1,2,3,4,5};do{Match m;for(int a=0;a<6;a++){m.b[a]=p[a];m.c[p[a]]=q[a];m.a[q[a]]=a;} matches.push_back(m);}while(next_permutation(q.begin(),q.end()));}while(next_permutation(p.begin(),p.end()));
}
int main(){
 init();
 long long total[19]={},S=0;
 int min_stable=1<<18,max_stable=0;
 for(int da=0;da<7;da++)for(int db=0;db<7;db++)for(int dc=0;dc<7;dc++){
  int dels[]{da,db,dc};int rank[3][6][6];
  for(int s=0;s<3;s++)for(int i=0;i<7;i++)if(i!=dels[s]){
   int z=0,j=i-(i>dels[s]),D=dels[(s+1)%3];for(int c:Orig[s][i])if(c!=D)rank[s][j][c-(c>D)]=z++;
  }
  int st=0;vector<uint8_t> good(1<<18);
  for(auto &m:matches){
   uint32_t blockers[216];int nbad=0;uint32_t forbidden=0;
   bool stable=true;
   for(int a=0;a<6&&stable;a++)for(int b=0;b<6&&stable;b++)if(m.b[a]!=b)for(int c=0;c<6;c++)if(m.c[b]!=c&&m.a[c]!=a){
    unsigned bad=((rank[0][a][b]>rank[0][a][m.b[a]])<<a)|((rank[1][b][c]>rank[1][b][m.c[b]])<<(6+b))|((rank[2][c][a]>rank[2][c][m.a[c]])<<(12+c));
    if(!bad){stable=false;break;}if(! (bad&(bad-1))) forbidden|=bad;
    blockers[nbad++]=bad;
   }
   if(!stable)continue;
   ++st;
   unsigned free=~forbidden&((1u<<18)-1);
   uint32_t rel[216];int rn=0;
   for(int k=0;k<nbad;k++)if((blockers[k]&free)==blockers[k])rel[rn++]=blockers[k];
   if(rn==0){for(unsigned x=free;;x=(x-1)&free){good[x]=1;if(!x)break;}}
   else for(unsigned x=free;;x=(x-1)&free){
    if(!good[x]){bool ok=true;for(int k=0;k<rn;k++)if((rel[k]&x)==rel[k]){ok=false;break;}if(ok)good[x]=1;}
    if(!x)break;
   }
  }
  int hist[19]={};for(unsigned m=0;m<good.size();m++)if(good[m])hist[popcount(m)]++;
  cout<<da<<" "<<db<<" "<<dc<<" "<<st;for(int i=0;i<=18;i++){cout<<" "<<hist[i];total[i]+=hist[i];}cout<<endl;
  S+=st;min_stable=min(min_stable,st);max_stable=max(max_stable,st);
 }
 cout<<"TOTAL "<<S<<" "<<min_stable<<" "<<max_stable;for(auto q:total)cout<<" "<<q;cout<<endl;
}
