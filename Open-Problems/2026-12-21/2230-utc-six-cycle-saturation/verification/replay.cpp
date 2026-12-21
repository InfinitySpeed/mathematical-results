#include<bits/stdc++.h>
using namespace std;
int main(){string g; long long tested=0, free=0;map<int,long long> h;
 while(cin>>g){int n=g[0]-63,k=0,e=0;uint32_t A[31]={};
 for(int j=1;j<n;j++)for(int i=0;i<j;i++,k++)if(((g[1+k/6]-63)>>(5-k%6))&1)A[i]|=1u<<j,A[j]|=1u<<i,e++;
 bool has[31][31]={};bool cycle=false;tested++;
 // Join two two-edge arms along their central edge; endpoints are the two arm tips.
 for(int c=0;c<n&&!cycle;c++)for(auto ds=A[c]&~((1u<<(c+1))-1);ds&&!cycle;ds&=ds-1){
 int d=__builtin_ctz(ds);auto core=(1u<<c)|(1u<<d);
 for(auto Bs=A[c]&~core;Bs&&!cycle;Bs&=Bs-1){int b=__builtin_ctz(Bs);
 for(auto Es=A[d]&~(core|(1u<<b));Es&&!cycle;Es&=Es-1){int f=__builtin_ctz(Es);auto used=core|(1u<<b)|(1u<<f);
 for(auto Ss=A[b]&~used;Ss&&!cycle;Ss&=Ss-1){int s=__builtin_ctz(Ss);auto ts=A[f]&~(used|(1u<<s));if(A[s]&ts){cycle=true;break;}
 for(;ts;ts&=ts-1){int t=__builtin_ctz(ts);has[s][t]=has[t][s]=true;}
 }}}}
 if(cycle)continue;free++;bool good=true;for(int u=0;u<n;u++)for(int v=u+1;v<n;v++)if(!(A[u]>>v&1)&&!has[u][v])good=false;
 if(good){if(!h[e]++)cout<<"first "<<n<<" "<<e<<" "<<g<<"\n";}
 }
 cout<<"total "<<tested<<" free "<<free<<" saturated ";long long s=0;for(auto [e,c]:h)s+=c;cout<<s<<"\n";for(auto [e,c]:h)cout<<e<<" "<<c<<"\n";
}
