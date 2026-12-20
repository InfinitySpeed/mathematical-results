#include <algorithm>
#include <array>
#include <iostream>
#include <numeric>
#include <random>
#include <vector>
using namespace std;
struct DLX {
 struct Node {int l,r,u,d,c,s;};
 vector<Node> z; vector<int> sol; vector<array<int,2>> label;
 long long visits=0, cap;
 DLX(int primary,int secondary,long long lim):z(primary+secondary+1),cap(lim){
  for(int j=0;j<(int)z.size();j++)z[j]={j,j,j,j,j,0};
  if(primary){z[0].r=1;z[0].l=primary;for(int j=1;j<=primary;j++){z[j].l=j-1;z[j].r=j==primary?0:j+1;}}
 }
 void add(array<int,4> cs,array<int,2> name){
  int i=z.size(), id=label.size();label.push_back(name);
  for(int j=0;j<4;j++){int c=cs[j],p=i+j,u=z[c].u;z.push_back({i+(j+3)%4,i+(j+1)%4,u,c,c,id});z[u].d=p;z[c].u=p;z[c].s++;}
 }
 void cover(int c){z[z[c].l].r=z[c].r;z[z[c].r].l=z[c].l;for(int i=z[c].d;i!=c;i=z[i].d)for(int j=z[i].r;j!=i;j=z[j].r){z[z[j].u].d=z[j].d;z[z[j].d].u=z[j].u;z[z[j].c].s--;}}
 void uncover(int c){for(int i=z[c].u;i!=c;i=z[i].u)for(int j=z[i].l;j!=i;j=z[j].l){z[z[j].u].d=j;z[z[j].d].u=j;z[z[j].c].s++;}z[z[c].l].r=c;z[z[c].r].l=c;}
 bool dfs(){if(++visits>cap)return false;if(!z[0].r)return true;int c=z[0].r;for(int q=z[c].r;q;q=z[q].r)if(z[q].s<z[c].s)c=q;if(!z[c].s)return false;cover(c);
 for(int i=z[c].d;i!=c;i=z[i].d){sol.push_back(z[i].s);for(int j=z[i].r;j!=i;j=z[j].r)cover(z[j].c);if(dfs())return true;for(int j=z[i].l;j!=i;j=z[j].l)uncover(z[j].c);sol.pop_back();if(visits>cap)break;}
 uncover(c);return false;}
};
int lower(int n){for(int m=n;;m++){int z=m/3,l=max(0,n-(m-z));if(3*((l+2)/3)<=min(z,n))return m;}}
int main(int argc,char**argv){
 int lo=stoi(argv[1]), hi=stoi(argv[2]),opt=stoi(argv[3]),tries=stoi(argv[4]);long long limit=stoll(argv[5]);mt19937 gen(78190);
 for(int n=lo;n<=hi;n++){int N=3*n, hiM=(N-1)/2;bool done=false;for(int m=(opt?lower(n):hiM);m<=hiM&&!done;m++){
   long long total=0;bool ex=false;
   for(int t=0;t<tries;t++){vector<array<int,2>> cand;for(int d=1;d<=m;d++)for(int a=0;a+2*d<N;a++)cand.push_back({a,d});
    shuffle(cand.begin(),cand.end(),gen);
    DLX S(N+(m==n?m:0),m==n?0:m,limit);for(auto p:cand){int a=p[0],d=p[1];S.add({a+1,a+d+1,a+2*d+1,N+d},p);}
    bool sat=S.dfs();total+=S.visits;
    if(sat){cout<<n<<" "<<m<<" OK "<<total;for(int i:S.sol)cout<<" "<<S.label[i][0]<<":"<<S.label[i][1];cout<<endl;done=true;break;}
    if(S.visits<=limit){ex=true;cout<<n<<" "<<m<<" EXHAUSTED "<<total<<endl;break;}
   }
   if(!done&&!ex){cout<<n<<" "<<m<<" CAPPED "<<total<<endl;if(opt)break;}
  }
 }
}
