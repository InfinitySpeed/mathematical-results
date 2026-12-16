
#include <array>
#include <vector>
#include <iostream>
#include <algorithm>
#include <fstream>
#include <functional>
using namespace std;
using P=array<int,13>;
int main(int argc,char**argv){unsigned long long dig=14695981039346656037ULL;
 int n=stoi(argv[1]),m=3*n/2;ifstream in(argv[2]);int ngr;in>>ngr;
 long long strict=0,nonzero=0,hom=0,one=0,coefs=0,neg=0,qneg=0,errors=0,NF=0;
 for(int k=0;k<ngr;k++){
  vector<vector<pair<int,int>>> adj(n);vector<pair<int,int>> E;
  for(int i=0;i<m;i++){int a,b;in>>a>>b;adj[a].push_back({b,i});adj[b].push_back({a,i});E.push_back({a,b});}
  vector<char> cyclic(1<<m);int cyc=0;
  for(int k=0;k<n;k++){
   function<void(int,int,int)> gen=[&](int a,int W,int S){
    for(auto [b,e]:adj[a])if(b==k&&!(S>>e&1)&&__builtin_popcount((unsigned)W)>=3){if(!cyclic[S|1<<e])cyc++;cyclic[S|1<<e]=true;}
    else if(b>k&&!(W>>b&1)){gen(b,W|1<<b,S|1<<e);}
   };gen(k,1<<k,0);
  }
  for(int i=0;i<m;i++)for(int s=0;s<(1<<m);s++)if(s>>i&1)cyclic[s]|=cyclic[s^(1<<i)];
  vector<P> Z(1<<m);
  for(int s=0;s<(1<<m);s++)if(!cyclic[s]){Z[s][__builtin_popcount((unsigned)s)]++;NF++;}
  for(int b=1;b<(1<<m);b*=2)for(int start=0;start<(1<<m);start+=2*b)for(int j=0;j<b;j++){
   auto &lo=Z[start+j],&hi=Z[start+j+b];for(int d=0;d<n;d++)lo[d]+=hi[d];
  }
  for(int e=0;e<m;e++)for(int f=e+1;f<m;f++){
   auto [a,b]=E[e];auto [c,d]=E[f];if(a==c||a==d||b==c||b==d)continue;hom++;
   int S[4]={0,1<<e,1<<f,(1<<e)|(1<<f)};
   for(int g=-1;g<m;g++){
    if(g==e||g==f)continue;
    int L=g<0?1:2;P I[4][2]={};
    for(int q=0;q<4;q++)for(int i=0;i<n;i++){
     if(g>=0) I[q][1][i]=Z[S[q]|(1<<g)][i];
     I[q][0][i]=Z[S[q]][i]-I[q][1][i];
    }
    long long D[3][25]={};
    for(int s=0;s<L;s++)for(int t=0;t<L;t++)for(int i=0;i<n;i++)for(int j=0;j<n;j++)
     D[s+t][i+j]+=1LL*I[1][s][i]*I[2][t][j]-1LL*I[0][s][i]*I[3][t][j];
    for(int t=0;t<3;t++)for(int d=0;d<2*n-1;d++)dig=(dig^(unsigned long long)D[t][d])*1099511628211ULL;
    if(g==-1){for(int i=0;i<2*n-1;i++){neg+=D[0][i]<0;coefs++;}}else{
     one++;bool prove=false,nz=false;for(int i=0;i<2*n-1;i++){
      long long A=D[0][i],B=D[1][i],C=D[2][i];
      nz|=bool(A||B||C);prove|=(B>=0 && bool(A||B||C))||(B<0&&(__int128)4*A*C>(__int128)B*B);qneg+=B<0;errors+=A<0||C<0||(B<0&&(__int128)4*A*C<(__int128)B*B);coefs+=3;}strict+=prove;nonzero+=nz;
    }
   }
  }
 }
 cout<<n<<" graphs "<<ngr<<" forests "<<NF<<" homogeneous "<<hom<<" one "<<one<<" coefficients "<<coefs<<" negative uniform "<<neg<<" negative middles "<<qneg<<" bad quadratics "<<errors<<" strict "<<strict<<" nonzero "<<nonzero<<" digest "<<dig<<endl;
 if(errors||neg)return 1;
}
