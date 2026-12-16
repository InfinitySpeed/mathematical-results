#include <bits/stdc++.h>
using namespace std;
using U=uint32_t;
int n; long long counts[32][128]; long long graphs[32]; uint64_t digest[32];
U full,a[32],sq[32];
int id(U z){return __builtin_ctz(z);}
int pop(U z){return __builtin_popcount(z);}
int cover(U allowed,U todo,int k){
 if(!todo)return 1;
 if(k==0||pop(todo)>4*k)return 0;
 int u=-1,best=99;
 for(U q=todo;q;q&=q-1){int x=id(q),b=pop(a[x]&allowed);if(b<best){best=b;u=x;if(!b)return 0;}}
 for(U w=a[u]&allowed;w;w&=w-1){int v=id(w);allowed^=1u<<v;
     if(cover(allowed,todo&~a[v],k-1))return 1;
 }
 return 0;
}
int domination(){int k=(n+3)/4;while(!cover(full,full,k))++k;return k;}
bool pack(U allowed,U used,int k){
 if(k==0)return true;
 if(pop(allowed)<k)return false;
 while(pop(allowed)>=k){int v=id(allowed);allowed&=allowed-1;
   if(!(a[v]&used) && pack(allowed,used|a[v],k-1))return true;
 }return false;
}
int packing(){int k=n;while(!pack(full,0,k))--k;return k;}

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
 int d0=domination(),p0=packing();
 if(d0>2*p0+1)cout<<"COUNTER "<<s<<" "<<d0<<" "<<p0<<"\n";
 if(d0==2*p0+1)cout<<"TIGHT "<<s<<" "<<d0<<" "<<p0<<"\n";
 if(!fullscan)return;
 for(auto [i,j]:E){
  a[i]^=1u<<j;a[j]^=1u<<i;
  int d=domination(),t=(d+1)/2;
  bool L=pack(full&~a[i],0,t),R=pack(full&~a[j],0,t);
  bool B=L&&R;
  bool z=pack(full&~a[i]&~a[j],0,d/2),p=pack(full,0,t);
  int l=L?t:-1,r=R?t:-1;
  char cls=B?'B':(p&&z)?'A':'F';
  counts[n][cls]++; digest[n]=(digest[n]^uint64_t(cls))*1099511628211ULL;
  if(cls=='F')cout<<cls<<" "<<s<<" "<<i<<" "<<j<<" "<<d<<" "<<p<<" "<<z<<" "<<l<<" "<<r<<"\n";
  a[i]^=1u<<j;a[j]^=1u<<i;
 }
}
int main(int argc,char**argv){for(int i=1;i<argc;i++){ifstream f(argv[i]);string s;while(f>>s)check(s, true); cerr<<n<<" graphs "<<graphs[n]<<" A "<<counts[n]['A']<<" B "<<counts[n]['B']<<" F "<<counts[n]['F']<<" digest "<<digest[n]<<endl;}}
