#include <algorithm>
#include <array>
#include <iostream>
#include <vector>
#include <string>
#include <numeric>
#include <cstdlib>
#include <cstdint>
using namespace std;
void part(int left,int p,int k,vector<int>&w,vector<vector<int>>&P){
 if(!left&&!k){P.push_back(w);return;}if(!k||left<k||left>p*k)return;
 for(int x=p;x;x/=2)if(x<=left){w.push_back(x);part(left-x,x,k-1,w,P);w.pop_back();}
}
template<class A> bool path(const A& E,int u,int z,int k,unsigned used,unsigned pool){
 if(!k)return u==z;
 unsigned S=E[u]&pool&~used;
 if(k>1)S&=~(1u<<z);
 while(S){int v=__builtin_ctz(S);S&=S-1;if(path(E,v,z,k-1,used|(1u<<v),pool))return true;}
 return false;
}
int main(int argc,char**argv){
 if(argc<4)return 2;int m=stoi(argv[1]),d=stoi(argv[2]),n=stoi(argv[3]);
 if(n>23)return 2;
 vector<vector<int>> P,L;vector<int> W;part(m,16,n,W,P);
 for(auto w:P){if(d==4){int a=count(w.begin(),w.end(),w.front());if(a<3||a==n)continue;}
  sort(w.begin(),w.end());do{L.push_back(w);}while(next_permutation(w.begin(),w.end()));
 }
 if(L.empty()){cout<<m<<" "<<d<<" "<<n<<" no weights\n";return 0;}
 uint64_t graphs=0,passedGraph=0,profs=0,live=0;string line;
 while(getline(cin,line)){
  if(line.empty()||line[0]-63!=n)return 3;graphs++;
  array<unsigned,24>A{},dist2{},dist6{},dist3{},dist7{};
  int k=0;
  for(int j=1;j<n;j++)for(int i=0;i<j;i++,k++)if(((int(line.at(1+k/6))-63)>>(5-k%6))&1)A[i]|=1u<<j,A[j]|=1u<<i;
  bool bad=false;unsigned full=(1u<<n)-1;
  for(int i=0;i<n&&!bad;i++){unsigned x=A[i]&~((1u<<(i+1))-1);while(x){int j=__builtin_ctz(x);x&=x-1;if(path(A,i,j,7,1u<<i,full)){bad=true;break;}}}
  if(bad)continue;
  unsigned alive=full;
  while(alive){int z=-1;unsigned x=alive;while(x){int i=__builtin_ctz(x);x&=x-1;if(__builtin_popcount(A[i]&alive)<=2){z=i;break;}}
   if(z<0){bad=true;break;}alive^=1u<<z;
  }
  if(bad)continue;passedGraph++;
  for(const vector<int>&w:L){
   unsigned marks=0,desc=0;array<unsigned,24>eq{};
   bool okay=true;
   for(int i=0;i<n&&okay;i++){
    int u=0,v=0;unsigned J=A[i];
    while(J){int j=__builtin_ctz(J);J&=J-1;u+=max(1,w[j]/w[i]);v+=(w[j]<w[i]);}
    if(u<d-1||u>d||v>1)okay=false;
    if(u==d-1)marks|=1u<<i;
    if(v)desc|=1u<<i;
   }
   if(!okay)continue;profs++;
   for(int i=0;i<n;i++)for(int j=0;j<n;j++)if(w[i]==w[j])eq[i]|=1u<<j;
   for(int i=0;i<n&&okay;i++){
    unsigned p=marks&eq[i]&~((1u<<(i+1))-1);
    if(marks>>i&1)while(p&&okay){int j=__builtin_ctz(p);p&=p-1;
      if(path(A,i,j,1,1u<<i,eq[i])||path(A,i,j,3,1u<<i,eq[i])||path(A,i,j,7,1u<<i,eq[i]))okay=false;}
    p=desc&eq[i]&~((1u<<(i+1))-1);
    if(desc>>i&1)while(p&&okay){int j=__builtin_ctz(p);p&=p-1;
      if(path(A,i,j,2,1u<<i,eq[i])||path(A,i,j,6,1u<<i,eq[i]))okay=false;}
   }
   if(okay){live++;if(live<=3){cout<<"survivor "<<m<<" d"<<d<<" "<<line<<" w";for(int i:w)cout<<" "<<i;cout<<'\n';}}
  }
 }
 cout<<m<<" "<<d<<" "<<n<<" graphs "<<graphs<<" graphPass "<<passedGraph<<" assignments "<<profs<<" survivors "<<live<<endl;
}

