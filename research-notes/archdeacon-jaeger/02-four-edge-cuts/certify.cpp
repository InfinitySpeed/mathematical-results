#include <bits/stdc++.h>
using namespace std;
using U=uint32_t;
int R[20],A[20],B[20],D[20],rr[1251],nid[5][5];
U ALL=(1<<20)-1;
array<int,4> canonical(array<int,4> v){
 int m[5]={-1,-1,-1,-1,-1}, cnt=0;
 for(int &i:v){int a=A[i],b=B[i]; if(m[a]<0)m[a]=cnt++;if(m[b]<0)m[b]=cnt++;i=nid[m[a]][m[b]];}return v;
}
struct Pole{
 int n,m; vector<array<int,3>> adj; vector<int> p; vector<pair<int,int>> edges; vector<array<int,3>> tuples;
 Pole(string g){
   n=g[0]-63;adj.resize(n);
   vector<vector<int>> ad(n);
   int pos=0;
   for(int j=1;j<n;j++)for(int i=0;i<j;i++,pos++)if(((g[1+pos/6]-63)>>(5-pos%6))&1){
     int k=edges.size();edges.push_back({i,j});ad[i].push_back(k+1);ad[j].push_back(-k-1);
   }
   m=edges.size();
   for(int i=0;i<n;i++){if(ad[i].size()==2){ad[i].push_back(m+1+p.size());p.push_back(i);}copy(ad[i].begin(),ad[i].end(),adj[i].begin());}
   assert(p.size()==4);
   for(int i=0;i<20;i++)for(int j=0;j<20;j++)for(int k=0;k<20;k++)if(R[i]+R[j]+R[k]==0) tuples.push_back({i,j,k});
 }
 U bad_cut(){
  // A connected subset of a cubic graph with <=3 cut edges and >=2 vertices contains a cycle.
  // Disconnected subsets need not be checked: every nontrivial restricted cut has a connected cyclic shore component.
  vector<U> f(n);for(auto [a,b]:edges){f[a]|=1u<<b;f[b]|=1u<<a;}
  U all=(1u<<n)-1;
  for(U x=1;x<all;x++){
    int sz=__builtin_popcount(x);if(sz<3 || (sz==3 && (n<4)))continue;
    int c=0;
    for(U z=x;z;z&=z-1){c+=3-__builtin_popcount(f[__builtin_ctz(z)]&x);if(c>=4)break;}
    if(c>=4)continue;
    U reach=x&-x, q=reach;
    while(q){int v=__builtin_ctz(q);q&=q-1;U w=f[v]&x&~reach;q|=w;reach|=w;}
    if(reach==x)return x;
  }return 0;
 }
 bool solve(vector<U> dom, vector<U> &w) {
  bool changed=1;
  while(changed){
   changed=0;
   for(auto ad:adj){
    U a[3]={},s[3]={}; int ix[3]; bool neg[3];
    for(int k=0;k<3;k++){
      ix[k]=abs(ad[k])-1;neg[k]=ad[k]<0;a[k]=dom[ix[k]];
    }
    for(auto T:tuples){
     int u=neg[0]?D[T[0]]:T[0],v=neg[1]?D[T[1]]:T[1],z=neg[2]?D[T[2]]:T[2];
     U b=1u<<u,c=1u<<v,d=1u<<z;
     if((a[0]&b)&&(a[1]&c)&&(a[2]&d)){s[0]|=b;s[1]|=c;s[2]|=d;}
    }
    for(int k=0;k<3;k++){if(!s[k])return false;if(s[k]!=a[k]){dom[ix[k]]=s[k];changed=1;}}
   }
  }
  int j=-1,best=21;for(int i=0;i<m;i++){int q=__builtin_popcount(dom[i]);if(q>1 && q<best){best=q;j=i;}}
  if(j<0){w=move(dom);return true;}
  for(U q=dom[j];q;q&=q-1){dom[j]=q&-q;if(solve(dom,w))return true;}
  return false;
 }
};
int main(int argc,char**argv){
 for(int i=0,k=0;i<5;i++)for(int j=0;j<5;j++)if(i!=j){A[k]=i;B[k]=j;nid[i][j]=k++;}
 for(int i=0;i<20;i++){D[i]=nid[B[i]][A[i]];R[i]=int(pow(5,A[i]))-int(pow(5,B[i]));}
 set<array<int,4>> C;
 for(int a=0;a<20;a++)for(int b=0;b<20;b++)for(int c=0;c<20;c++)for(int d=0;d<20;d++)if(!(R[a]+R[b]+R[c]+R[d]))C.insert(canonical({a,b,c,d}));
 int mode=argc>1?atoi(argv[1]):0; string g;
 while(cin>>g){
   Pole P(g);if(mode){U bad=P.bad_cut();if(bad){cout<<g<<" CUT "<<bad<<"\n";continue;}}
   bool hit=false;
   for(auto [i,j]:vector<pair<int,int>>{{0,1},{0,2},{0,3}}){
    vector<pair<int,vector<U>>> W;
    int k=0;
    for(auto t:C){
     int q=R[t[i]]+R[t[j]];
     if(find(R,R+20,q)!=R+20){
      vector<U> u(P.m+4,ALL),w;
      for(int l=0;l<4;l++)u[P.m+l]=1u<<t[l];
      if(!P.solve(u,w))break;
      W.push_back({k,w});
     }
     k++;
    }
    if(W.size()==8){
      hit=true;cout<<g<<" "<<i<<" "<<j;
      for(auto &[k,w]:W){cout<<" "<<k;for(int l=0;l<P.m;l++)cout<<" "<<__builtin_ctz(w[l]);}
      cout<<"\n";break;
    }
   }
   if(!hit){U bad=P.bad_cut(); if(bad)cout<<g<<" CUT "<<bad<<"\n";else cout<<g<<" FAIL\n";}
 }
}
