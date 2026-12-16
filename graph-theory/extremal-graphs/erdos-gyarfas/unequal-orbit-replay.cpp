#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <cstdint>
using namespace std;
using Mask=uint32_t;
bool wouldPath(const vector<vector<int>>& g,int i,int j,int remain,Mask used){
 if(!remain)return i==j;
 if(i==j)return false;
 for(int u:g[i])if(!(used>>u&1)&&wouldPath(g,u,j,remain-1,used|(1u<<u)))return true;
 return false;
}
int main(int argc,char**argv){
 const int n=stoi(argv[1]),mode=stoi(argv[2]),d=mode==33?3:mode;unsigned long long input=0,live=0;string row;
 while(cin>>row){
   input++;if(int(row[0])-63!=n)return 3;vector<vector<int>> E(n);int b=0;
   for(int j=1;j<n;j++)for(int i=0;i<j;i++,b++)if((row.at(1+b/6)-63)&(1<<(5-b%6))){E[i].push_back(j);E[j].push_back(i);}
   vector<int> deg(n),low;for(int i=0;i<n;i++){deg[i]=E[i].size();if(deg[i]<=2)low.push_back(i);}
   if(d==0&&any_of(deg.begin(),deg.end(),[](int k){return k<2||k>3;}))continue;
   if(d==4&&any_of(deg.begin(),deg.end(),[](int k){return k<2;}))continue;
   bool reject=false;vector<pair<int,int>> lm,ld;
   vector<Mask>I(2*n);for(int i=0;i<2*n;i++)I[i]=1u<<i;
   for(int i:low)for(int j:low)if(i<j){
    bool marks=false,desc=false;
    for(int k:{1,3,7})if(k<n&&wouldPath(E,i,j,k,1u<<i)){marks=true;break;}
    if(d!=0)for(int k:{2,6})if(k<n&&wouldPath(E,i,j,k,1u<<i)){desc=true;break;}
    if(mode==33){if(marks)lm.push_back({i,j});if(desc)ld.push_back({i,j});}
    else if(d==0||d==4){if(marks||desc)reject=true;}
    else {
     bool a=deg[i]==1,b=deg[j]==1;
     auto clause=[&](int f){ // cannot both take color f (0=down, 1=marked)
      if(a&&b){reject=true;return;}
      if(a)I[2*j+f]|=1u<<(2*j+(f^1));
      else if(b)I[2*i+f]|=1u<<(2*i+(f^1));
      else {I[2*i+f]|=1u<<(2*j+(f^1));I[2*j+f]|=1u<<(2*i+(f^1));}
     };
     if(marks)clause(1);if(desc)clause(0);
    }
   }
   if(reject)continue;
   if(mode==33){
    Mask F=0;vector<int> U;for(int u:low)if(deg[u]==1)F|=1u<<u;else U.push_back(u);
    bool ok=false;for(Mask s=0;s<(1u<<U.size());s++){Mask M=F,D=F;for(unsigned i=0;i<U.size();i++)if(s>>i&1)M|=1u<<U[i];else D|=1u<<U[i];
      if(none_of(lm.begin(),lm.end(),[&](auto q){return ((M>>q.first)&(M>>q.second)&1)!=0;})&&none_of(ld.begin(),ld.end(),[&](auto q){return ((D>>q.first)&(D>>q.second)&1)!=0;})){ok=true;break;}}
    if(!ok)reject=true;
   }else if(d==3){for(int k=0;k<2*n;k++)for(int i=0;i<2*n;i++)if(I[i]>>k&1)I[i]|=I[k];
    for(int i:low)if((I[2*i]>>(2*i+1)&1)&&(I[2*i+1]>>(2*i)&1))reject=true;}
   if(reject)continue;
   Mask active=(1u<<n)-1;
   while(active){int v=-1;
    for(int i=0;i<n&&v<0;i++)if(active>>i&1){
     int r=0;for(int j:E[i])r+=active>>j&1;
     if(r<=2)v=i;
    }if(v<0)break;active^=1u<<v;
   }
   if(active)continue;
   for(int i=0;i<n&&!reject;i++)for(int j:E[i])if(i<j&&wouldPath(E,i,j,7,1u<<i)){reject=true;break;}
   if(reject)continue;
   if(++live<=1)cout<<"survivor "<<row<<'\n';
 }
 cout<<n<<" mode "<<mode<<" input "<<input<<" live "<<live<<endl;
}
