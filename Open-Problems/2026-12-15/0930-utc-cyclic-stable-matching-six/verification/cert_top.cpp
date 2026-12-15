#include <algorithm>
#include <array>
#include <bit>
#include <cstdint>
#include <iostream>
#include <fstream>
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

int main(int argc,char **argv){
 if(argc!=3)return 2;
 init(); ofstream gaps(argv[1]),cert(argv[2]);
 using U=uint64_t;
 struct H{U a=0,b=0,c=0;void add(int i){if(i<64)a|=1ull<<i;else if(i<128)b|=1ull<<(i-64);else c|=1ull<<(i-128);}
 void del(int i){if(i<64)a&=~(1ull<<i);else if(i<128)b&=~(1ull<<(i-64));else c&=~(1ull<<(i-128));}
 void keep(H q){a&=q.a;b&=q.b;c&=q.c;} bool on()const{return a||b||c;}};
 vector<int>A,B;int idx[18][18];
 for(int a=0;a<18;a++)for(int b=a+1;b<18;b++){idx[a][b]=idx[b][a]=A.size();A.push_back(a);B.push_back(b);}
 H by[6][6][6],all;for(int e=0;e<153;e++)all.add(e);
 for(int a=0;a<6;a++)for(int b=0;b<6;b++)for(int c=0;c<6;c++)for(int e=0;e<153;e++)if(A[e]==a||A[e]==b+6||A[e]==c+12||B[e]==a||B[e]==b+6||B[e]==c+12)by[a][b][c].add(e);
 const U FULL=(1ull<<36)-1;
 long long all2=0,all1=0,missing=0,fullSame=0,fullDiff=0,missSame=0,missDiff=0;
 for(int da=0;da<7;da++)for(int db=0;db<7;db++)for(int dc=0;dc<7;dc++){
  int dels[]{da,db,dc};int rank[3][6][6];
  for(int s=0;s<3;s++)for(int i=0;i<7;i++)if(i!=dels[s]){
   int z=0,j=i-(i>dels[s]),D=dels[(s+1)%3];for(int c:Orig[s][i])if(c!=D)rank[s][j][c-(c>D)]=z++;
  }
  unsigned onetop[18]={}; U top[153]={}; H todo=all;
  for(auto &m:matches){
   if(!todo.on())break;
   unsigned common=(1u<<18)-1;H elig=todo; bool viable=true;
   for(int a=0;a<6&&viable;a++)for(int b=0;b<6&&viable;b++)if(rank[0][a][b]<rank[0][a][m.b[a]])
    for(int c=0;c<6;c++)if(rank[1][b][c]<rank[1][b][m.c[b]]&&rank[2][c][a]<rank[2][c][m.a[c]]){
     common&=(1u<<a)|(1u<<(6+b))|(1u<<(12+c)); elig.keep(by[a][b][c]); if(!elig.on()){viable=false;break;}
    }
   if(!viable)continue;
   auto setTop=[&](int e,U mask){U more=mask&~top[e];if(more)cert<<(da*49+db*7+dc)<<" "<<e<<" "<<(&m-matches.data())<<" "<<more<<"\n";top[e]|=mask;};
   int partner[18];for(int i=0;i<6;i++)partner[i]=m.b[i],partner[6+i]=m.c[i],partner[12+i]=m.a[i];
   for(int j=0;j<3;j++){U w=j==0?elig.a:j==1?elig.b:elig.c;while(w){
    int e=64*j+countr_zero(w);w&=w-1;setTop(e,1ull<<(6*partner[A[e]]+partner[B[e]]));
    if(top[e]==FULL)todo.del(e);
   }}
   if(common){
    unsigned only[18];fill(only,only+18,(1u<<18)-1);
    for(int a=0;a<6;a++)for(int b=0;b<6;b++)if(m.b[a]!=b)for(int c=0;c<6;c++)if(m.c[b]!=c&&m.a[c]!=a){
     unsigned bad=((rank[0][a][b]>rank[0][a][m.b[a]])<<a)|((rank[1][b][c]>rank[1][b][m.c[b]])<<(6+b))|((rank[2][c][a]>rank[2][c][m.a[c]])<<(12+c));
     if(bad&&!(bad&(bad-1)))only[countr_zero(bad)]&=(1u<<a)|(1u<<(6+b))|(1u<<(12+c));
    }
    while(common){int a=countr_zero(common);common&=common-1;onetop[a]|=1u<<partner[a];
     for(int b=0;b<18;b++)if(b!=a&&(only[b]&(1u<<a))){
      int e=idx[a][b];if(top[e]==FULL)continue;
      setTop(e,a<b?(63ull<<(6*partner[a])):(0x41041041ull<<partner[a])); if(top[e]==FULL)todo.del(e);
     }
    }
   }
  }
  int m1=0,m2=0,mt=0;for(auto u:onetop)m1+=u==63;
  for(int e=0;e<153;e++){int s=popcount(top[e]);m2+=s==36;mt+=36-s;
   if(A[e]/6==B[e]/6)fullSame+=s==36,missSame+=36-s;else fullDiff+=s==36,missDiff+=36-s;
  }
  all1+=m1;all2+=m2;missing+=mt;
  for(int e=0;e<153;e++)if(top[e]!=FULL)gaps<<da<<" "<<db<<" "<<dc<<" "<<e<<" "<<(FULL^top[e])<<"\n";
  cout<<da<<" "<<db<<" "<<dc<<" "<<m1<<" "<<m2<<" "<<mt<<endl;
 }
 cout<<"TOTAL "<<all1<<" "<<all2<<" "<<missing<<" "<<fullSame<<" "<<fullDiff<<" "<<missSame<<" "<<missDiff<<endl;
}

