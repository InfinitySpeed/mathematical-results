#include <algorithm>
#include <array>
#include <iostream>
#include <vector>
#include <cstdint>
using namespace std;
void run(vector<int> w, unsigned &raw,unsigned &live){
 const int n=w.size();vector<pair<int,int>> pairs;for(int u=0;u<n;u++)for(int v=u+1;v<n;v++)pairs.push_back({u,v});
 for(unsigned mask=0;mask<(1u<<pairs.size());mask++){
  raw++;array<array<bool,8>,8>a{};array<int,8>d{},half{};int deg=3;
  for(unsigned j=0;j<pairs.size();j++)if(mask&(1u<<j)){auto [u,v]=pairs[j];a[u][v]=a[v][u]=true;
   d[u]+=max(1,w[v]/w[u]);d[v]+=max(1,w[u]/w[v]);half[u]+=(w[u]==2*w[v]);half[v]+=(w[v]==2*w[u]);
  }
  for(int u=0;u<n;u++)deg=max(deg,d[u]);
  bool ok=true;for(int u=0;u<n;u++)if(half[u]>1||d[u]+1<deg)ok=false;
  if(!ok)continue;
  for(int u=0;u<n&&ok;u++)for(int v=u+1;v<n&&ok;v++){
   int c=0;for(int x=0;x<n;x++)c+=a[u][x]&&a[v][x];
   if(c>1){ok=false;break;}
   if(w[u]!=w[v]||d[u]==deg||d[v]==deg)continue;
   if(a[u][v]){ok=false;break;}
   for(int x=0;x<n&&ok;x++)for(int y=0;y<n&&ok;y++)if(x!=v&&y!=u&&w[x]==w[u]&&w[y]==w[u]&&a[u][x]&&a[x][y]&&a[y][v])ok=false;
  }
  if(ok){++live;cout<<" survivor degree "<<deg<<" sizes";for(int u=0;u<n;u++)cout<<' '<<w[u];cout<<" mask "<<mask<<'\n';}
 }
}
int main(){for(int s:{1,3,5,7}){unsigned raw=0,live=0;for(int c=0;4*c<=s;c++)for(int b=0;4*c+2*b<=s;b++){
 vector<int>w(c,4);w.insert(w.end(),b,2);w.insert(w.end(),s-4*c-2*b,1);run(w,raw,live);
 }cout<<s<<' '<<raw<<' '<<live<<'\n';}}
