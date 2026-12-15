
#include <algorithm>
#include <array>
#include <bit>
#include <cmath>
#include <cstdint>
#include <iostream>
#include <set>
#include <vector>
using namespace std;
using B=unsigned long long;
int s,t,K;
long long visits;
vector<int> prof, order, v, live;
vector<vector<int>> dy, dx;
vector<vector<vector<B>>> bans;
bool go(vector<B> dom){
 ++visits;
 if((int)v.size()==K)return true;
 int row=-1, bc=100;
 for(int i:order)if(live[i]){
   int x=popcount(dom[i]), q=x-live[i];
   if(q<0)return false;
   if(q<bc){bc=q;row=i;}
 }
 B b=dom[row];if(v.empty())b=1;
 while(b){int yy=countr_zero(b);b&=b-1;int pt=row*t+yy;auto D=dom;D[row]&=~((2ULL<<yy)-1);
   for(int a:v){auto &e=bans[a][pt];for(int c:order)if(live[c])D[c]&=~e[c];}
   --live[row];v.push_back(pt);
   if(go(D))return true;
   v.pop_back();live[row]++;
 }
 return false;
}
set<vector<int>> get(int n,int k){
 set<vector<int>> out;
 auto save=[&](vector<int> a){
    vector<int>b=a;for(int u=0;u<n;u++)for(int e:{-1,1}){
     vector<int>c(n);for(int i=0;i<n;i++)c[i]=a[(u+n+e*i)%n];b=min(b,c);
    }out.insert(b);
 };
 if(n==10){
   save(vector<int>(10,1));save({0,2,0,2,0,2,0,2,0,2});return out;
 }
 int m=n/2+1;vector<int>d(n);
 auto rec=[&](auto &self,int i,int rest)->void{
  if(i==n){
   if(rest)return;vector<int>a(n);int at=0;
   for(int j=1;j<n;j++){int b=(at+m)%n;a[b]=a[at]+d[at]-d[(at+1)%n];at=b;}
   int sum=0;for(int z:a)sum+=z;
   if((k-sum)%n)return;
   for(int &z:a){z+=(k-sum)/n;if(z<0)return;}
   save(a);return;
  }
  for(int z=0;z<=rest;z++){d[i]=z;self(self,i+1,rest-z);}
 };
 rec(rec,0,6*n-k*m);return out;
}
void solve(int a,int b,int c){
 s=a;t=b;K=c;visits=0;int n=s*t; auto all=get(s,K);
 dx.assign(s,vector<int>(s));dy.assign(t,vector<int>(t));
 auto ds=[](int a,int b,int n){int z=abs(a-b);return min(z,n-z);};
 for(int i=0;i<s;i++)for(int j=0;j<s;j++)dx[i][j]=ds(i,j,s);
 for(int i=0;i<t;i++)for(int j=0;j<t;j++)dy[i][j]=ds(i,j,t);
 auto len=[](int i,int j){return max(dx[i/t][j/t],dy[i%t][j%t]);};
 bans.assign(n,vector<vector<B>>(n,vector<B>(s)));
 for(int i=0;i<n;i++)for(int j=0;j<i;j++){
   int c=len(i,j);for(int z=0;z<n;z++){
    int a=len(i,z),b=len(j,z);
    if(a+b==c||a+c==b||b+c==a)bans[i][j][z/t]|=1ULL<<(z%t);
   }bans[j][i]=bans[i][j];
 }
 bool sat=false;
 for(auto &P:all){
  live=P;order.clear();v.clear();for(int i=0;i<s;i++)if(P[i])order.push_back(i);
  if(go(vector<B>(s,(1ULL<<t)-1))){sat=true;break;}
 }
 cout<<s<<" "<<t<<" "<<K<<" "<<(sat?"SAT":"UNSAT")<<" "<<all.size()<<" "<<visits<<endl;
}
int main(int argc,char** argv){
 int n=atoi(argv[1]);for(int t=atoi(argv[2]);t<=atoi(argv[3]);t++)solve(n,t,atoi(argv[4]));
}
