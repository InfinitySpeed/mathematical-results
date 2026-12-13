#include <algorithm>
#include <array>
#include <cassert>
#include <functional>
#include <iostream>
#include <map>
#include <vector>
using namespace std;
int main(){constexpr int n=343; int add[n][n],times[n][7],line[n],dot[n][n]; vector<int> reps;
for(int a=0;a<n;++a)for(int b=0;b<n;++b){add[a][b]=(a%7+b%7)%7+7*((a/7%7+b/7%7)%7)+49*((a/49+b/49)%7);dot[a][b]=(a%7*(b%7)+a/7%7*(b/7%7)+a/49*(b/49))%7;}
for(int a=1;a<n;++a){line[a]=n;for(int k=1;k<7;++k){times[a][k]=add[times[a][k-1]][a];line[a]=min(line[a],times[a][k]);}if(a<times[a][6])reps.push_back(a);}
vector<int> C={1,7,49}, S={0,1,7,8,49,50,56,57}; map<int,int> sizes;map<pair<int,bool>,int> out;map<int,int> stats;array<int,4> count3{};map<int,vector<int>> eg;int tried=0;
function<void(int,const vector<int>&)> dfs=[&](int i,const vector<int>& S){if(C.size()==6){array<bool,n> D{};for(int a:S)for(int b:S)D[add[a][times[b][6]]]=1; int d=count(D.begin(),D.end(),true);bool hom=0;
for(int a=1;a<n&&!hom;++a){hom=true;for(int b=1;b<n;++b)if(!D[b]&&dot[a][b]!=1&&dot[a][b]!=6){hom=false;break;}}
++sizes[d];out[{d,hom}]++;
bool bad4=false,bad3=false;
for(int i=0;i<6;++i)for(int j=i+1;j<6;++j){
 array<bool,n> V{};for(int a=0;a<7;++a)for(int b=0;b<7;++b)V[add[times[C[i]][a]][times[C[j]][b]]]=true;
 int size=0; for(int k=0;k<6;++k)if(V[C[k]]){++size;if(k>j){
 array<bool,n> T{};for(int a:{0,1,6})for(int b:{0,1,6})for(int c:{0,1,6})T[add[add[times[C[i]][a]][times[C[j]][b]]][times[C[k]][c]]]=true;
 if(count(T.begin(),T.end(),true)==25)bad3=true;}}
 bad4|=size>=4;}
++count3[0];if(!bad4){++count3[1];if(!bad3){++count3[2];bool h2=hom;
 for(int a=1;a<n&&!h2;++a){int m=0;for(int b=1;b<n;++b)if(!D[b]){int k=dot[a][b];m|=1<<min(k,7-k);if(m&1||m==14)break;}h2=!(m&1)&&m!=14;}
 if(h2){++count3[3];}else{stats[d]++;for(int c:C)cout<<c<<' ';cout<<'\n';}}}if(!hom&&!eg.count(d))eg[d]=C; return;}
for(int j=i;j<(int)reps.size();++j){int x=reps[j];if(any_of(C.begin(),C.end(),[&](int a){return line[a]==line[x];}))continue;++tried;array<bool,n>A{}; for(int a:S)A[a]=true;vector<int>T=S;for(int a:S){int t=add[a][x];if(A[t])break;T.push_back(t);}if(T.size()!=2*S.size())continue;C.push_back(x);dfs(j+1,T);C.pop_back();}};dfs(0,S);
int h=0,all=0;for(auto [k,num]:out){all+=num;h+=num*k.second;}for(auto v:count3)cerr<<v<<' ';cerr<<"\n"; for(auto [d,k]:stats)cerr<<d<<':'<<k<<' ';cerr<<"\n";cerr<<"totals "<<tried<<' '<<all<<' '<<h<<'\n';}
