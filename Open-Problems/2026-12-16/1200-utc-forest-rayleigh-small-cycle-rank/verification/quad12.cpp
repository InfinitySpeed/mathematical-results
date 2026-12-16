
#include <array>
#include <vector>
#include <iostream>
#include <algorithm>
#include <fstream>
#include <numeric>
using namespace std;
using P=array<int,12>;
int pc(int x){return __builtin_popcount(x);}
int rt(const int *p,int a){while(a!=p[a])a=p[a];return a;}
int main(int argc,char**argv){ unsigned long long dig=14695981039346656037ULL;
 ifstream in(argv[1]); int ng;in>>ng;long long tests[3]={},failed[3]={},zeros[3]={},with_neg_tables[3]={},checks[3]={},neg_tables[3]={};int forTs[120]={};long long minWeight=9223372036854775807LL;
 for(int k=0;k<ng;k++){
  int a[18],b[18];for(int i=0;i<18;i++)in>>a[i]>>b[i];
  vector<P> C(1<<18);
  for(int s=0;s<(1<<18);s++){
   int p[12];iota(p,p+12,0);bool ok=true;for(int u=s;u;u&=u-1){int i=__builtin_ctz(u),x=rt(p,a[i]),y=rt(p,b[i]);if(x==y){ok=false;break;}p[x]=y;}
   if(ok){C[s][pc(s)]++;forTs[k]++;}
  }
  for(int i=0;i<18;i++)for(int s=0;s<(1<<18);s++)if(!(s>>i&1))for(int d=0;d<12;d++)C[s][d]+=C[s|1<<i][d];
  for(int e=0;e<18;e++)for(int f=e+1;f<18;f++){
   if(a[e]==a[f]||a[e]==b[f]||b[e]==a[f]||b[e]==b[f])continue;int used=(1<<e)|(1<<f);
   auto run=[&](int G,int H,int J){
    int ds=G<0?0:H<0?1:2,cap=1<<ds,all=used|(G<0?0:1<<G)|(H<0?0:1<<H);
    int V[4][4][12]={};
    for(int s=all;;s=(s-1)&all){
      int t=(s>>e&1)+2*(s>>f&1),x=(G<0?0:(s>>G&1))+(H<0?0:2*(s>>H&1)),shift=pc(s),des=all^s;
      for(int u=des;;u=(u-1)&des){
        int sig=pc(u)&1?-1:1;
        for(int d=shift;d<=11;d++)V[t][x][d-shift]+=sig*C[s|u][d];
        if(!u)break;
      }
      if(!s)break;
    }
    vector<array<long long,23>> D(9);
    for(int x=0;x<cap;x++)for(int y=0;y<cap;y++){
     int p=(x&1)+(y&1),q=(x>>1)+(y>>1);
     for(int d=0;d<12;d++)for(int j=0;j<12;j++)D[p+3*q][d+j]+=1LL*V[1][x][d]*V[2][y][j]-1LL*V[0][x][d]*V[3][y][j];
    }
    for(int t=0;t<3;t++)for(int d=0;d<23;d++){ long long v=(d>=2+t && t<=(ds?2:0))?D[t][d-2-t]:0; dig=(dig^((unsigned long long)v))*1099511628211ULL; }
    tests[ds]++;int neg=0;long long sum=0;
    for(int i=0;i<(ds==0?1:ds==1?3:9);i++)for(int j=0;j<23;j++){neg+=D[i][j]<0;sum+=D[i][j];checks[ds]++;}
    if(ds==1 && neg){
      int fail=0, nt=0;
      for(int degree=0;degree<23;degree++){
       long long a=D[0][degree],b=degree>=1?D[1][degree-1]:0,c=degree>=2?D[2][degree-2]:0;
       if(a<0||c<0||(b<0&&(__int128)4*a*c<(__int128)b*b))fail++;
       if(b<0)nt++;
      }
      neg_tables[ds]+=(fail>0);
      if(fail&&neg_tables[ds]<=10)cout<<"quad failed "<<k<<' '<<e<<' '<<f<<' '<<G<<' '<<fail<<endl;
    }
    if(ds==0) minWeight=min(minWeight,sum);
    if(sum==0)zeros[ds]++;
    if(neg){failed[ds]++;with_neg_tables[ds]+=neg;if(failed[ds]<=10)cout<<"NEG "<<k<<' '<<e<<' '<<f<<' '<<G<<' '<<H<<" coefficients "<<neg<<endl;}
   };
   run(-1,-1,0);for(int g=0;g<18;g++)if(!(used>>g&1)){
     run(g,-1,0);
     
   }
  }
 }
 for(int j=0;j<3;j++)cout<<"SUMMARY "<<j<<' '<<tests[j]<<' '<<failed[j]<<' '<<zeros[j]<<' '<<checks[j]<<' '<<with_neg_tables[j]<<' '<<neg_tables[j]<<endl;
 for(int k=0;k<ng;k++)cout<<forTs[k]<<' ';cout<<endl;cout<<"min unit "<<minWeight<<" digest "<<dig<<endl;
}
