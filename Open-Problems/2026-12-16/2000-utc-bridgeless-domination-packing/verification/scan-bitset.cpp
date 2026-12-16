#include <bits/stdc++.h>
using namespace std;
using U=uint32_t;
int n; long long counts[32][128]; long long graphs[32]; uint64_t digest[32];
U full,a[32],sq[32];
int id(U z){return __builtin_ctz(z);}
int pop(U z){return __builtin_popcount(z);}
int dom(U todo,int cap){
 if(!todo)return 0;
 if(cap==0||pop(todo)>4*cap)return 99;
 int u=id(todo),low=99;
 U avail=a[u];
 while(avail){int v=id(avail);avail&=avail-1;
   int t=dom(todo&~a[v],min(cap,low-1)-1);
   low=min(low,t+1);
   if(low==1)break;
 }
 return low;
}
int ind(U m,int cap){
 if(!m||cap<=0)return 0;
 int u=id(m);
 if(pop(m)<=1)return 1;
 int incl=1+ind(m&~sq[u],cap-1);
 if(incl==cap)return cap;
 return max(incl,ind(m&~(1u<<u),cap));
}
void square(){for(int i=0;i<n;i++){sq[i]=0;for(U w=a[i];w;w&=w-1)sq[i]|=a[id(w)];}}
void check(const string&s, bool fullscan){
 n=s[0]-63;full=(1u<<n)-1;
 vector<pair<int,int>> E;
 int k=0;
 for(int i=0;i<n;i++)a[i]=1u<<i;
 for(int j=1;j<n;j++)for(int i=0;i<j;i++,k++)if(((s[1+k/6]-63)>>(5-k%6))&1)E.emplace_back(i,j),a[i]|=1u<<j,a[j]|=1u<<i;
 if((int)E.size()!=3*n/2)abort();
 for(int i=0;i<n;i++)if(pop(a[i])!=4)abort();
 bool isBr=false;vector<bool> bridge;
 for(auto [i,j]:E){U reach=1u<<i,old=0;while(old!=reach){old=reach;for(U q=old;q;q&=q-1){int v=id(q);U mask=a[v];if(v==i)mask&=~(1u<<j);if(v==j)mask&=~(1u<<i);reach|=mask;}}bridge.push_back(reach!=full);isBr|=reach!=full;}
 if(isBr)return;graphs[n]++;
 square();
 int d0=dom(full,n),p0=ind(full,n);
 if(d0>2*p0+1)cout<<"COUNTER "<<s<<" "<<d0<<" "<<p0<<"\n";
 if(d0==2*p0+1)cout<<"TIGHT "<<s<<" "<<d0<<" "<<p0<<"\n";
 if(!fullscan)return;
 for(auto [i,j]:E){
  a[i]^=1u<<j;a[j]^=1u<<i;square();
  int d=dom(full,n), t=(d+1)/2;
  int p=ind(full,t),z=ind(full&~a[i]&~a[j],d/2),
  l=ind(full&~a[i],t),r=ind(full&~a[j],t);
  char cls=(l>=t&&r>=t)?'B':(p>=t&&z>=d/2)?'A':'F';
  counts[n][cls]++; digest[n]=(digest[n]^uint64_t(cls))*1099511628211ULL;
  if(cls=='F')cout<<cls<<" "<<s<<" "<<i<<" "<<j<<" "<<d<<" "<<p<<" "<<z<<" "<<l<<" "<<r<<"\n";
  a[i]^=1u<<j;a[j]^=1u<<i;
 }
}
int main(int argc,char**argv){for(int i=1;i<argc;i++){ifstream f(argv[i]);string s;while(f>>s)check(s, true); cerr<<n<<" graphs "<<graphs[n]<<" A "<<counts[n]['A']<<" B "<<counts[n]['B']<<" F "<<counts[n]['F']<<" digest "<<digest[n]<<endl;}}
