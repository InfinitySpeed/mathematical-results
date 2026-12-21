#include<bits/stdc++.h>
using namespace std;
int n; unsigned a[29],reach[29];bool cyc;
void dfs(int s,int v,int d,unsigned mask){
 if(d==5){reach[s]|=1u<<v; if(a[s]>>v&1)cyc=true;return;}
 for(unsigned u=a[v]&~mask;u&&!cyc;u&=u-1){int w=__builtin_ctz(u);dfs(s,w,d+1,mask|(1u<<w));}
}
int main(){string g; long long tested=0,free=0, sat=0, twice=0;map<int,long long> hist;
 while(cin>>g){n=g[0]-63;assert(n<=28&&n>=1); fill(a,a+n,0);fill(reach,reach+n,0);cyc=false;int edges=0,k=0;for(int j=1;j<n;j++)for(int i=0;i<j;i++,k++)if(((g[1+k/6]-63)>>(5-k%6))&1){a[i]|=1u<<j;a[j]|=1u<<i;edges++;}
 tested++;for(int i=0;i<n&&!cyc;i++)dfs(i,i,0,1u<<i);if(cyc)continue;free++;bool good=true;for(int i=0;i<n;i++)if((a[i]|reach[i]|(1u<<i))!=((1u<<n)-1)){good=false;break;}if(!good)continue;
 sat++;if(!hist[edges]++)cout<<"first "<<n<<" "<<edges<<" "<<g<<"\n";
 }
 cout<<"total "<<tested<<" free "<<free<<" saturated "<<sat<<"\n";for(auto [e,c]:hist)cout<<e<<" "<<c<<"\n";
}
