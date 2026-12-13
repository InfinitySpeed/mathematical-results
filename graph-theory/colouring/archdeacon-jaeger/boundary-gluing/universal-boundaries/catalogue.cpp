#include <bits/stdc++.h>
using namespace std;
using U=uint64_t;
U H[15],A[64];int P[15],R[15],O[15],n; U all;
int ee[][2]={{6,2},{9,8},{11,7},{11,8},{13,0},{1,8},{4,7},{12,5},{10,5},{13,1},{3,10},{0,14},{9,3},{13,12},{6,9},{14,10},{5,2},{4,6},{12,11},{14,7}};
U bit(int i){return U(1)<<i;}
bool dfs(int j,U used){
 if(j==15)return true;
 int t=O[j]; U c=all^used;
 for(int k=0;k<j;k++){
   int u=O[k]; if(H[t]&bit(u))c&=A[P[u]];else c&=~A[P[u]];
 }
 while(c){int v=__builtin_ctzll(c);U z=c&-c;c^=z;P[t]=v;if(dfs(j+1,used|z))return true;}
 return false;
}
int main(int argc,char**argv){
 for(auto& row:ee){H[row[0]]|=bit(row[1]);H[row[1]]|=bit(row[0]);}
 vector<int> p;
 for(int a=0;a<15;a++)for(int b=0;b<15;b++)for(int c=0;c<15;c++)for(int d=0;d<15;d++)for(int e=0;e<15;e++)
 if((H[a]&bit(b))&&(H[b]&bit(c))&&(H[c]&bit(d))&&(H[d]&bit(e))&&(H[e]&bit(a))&&set<int>{a,b,c,d,e}.size()==5){p={a,b,c,d,e};goto yes;}
 yes: if(p.empty())return 2;
 U pick=0; for(int i=0;i<5;i++){O[i]=p[i];pick|=bit(p[i]);}
 for(int i=5;i<15;i++){pair<int,int> best{-1,-1};for(int t=0;t<15;t++)if(!(pick&bit(t)))best=max(best,make_pair(__builtin_popcountll(H[t]&pick),t)); O[i]=best.second;pick|=bit(O[i]);}
 string s; long nr=0,hit=0;while(cin>>s){
  n=s[0]-63;if(n<15||n>=63)return 3;all=bit(n)-1;fill(A,A+n,0);
  int t=0;for(int u=1;u<n;u++)for(int v=0;v<u;v++,t++)if((s[1+t/6]-63)>>(5-t%6)&1){A[u]|=bit(v);A[v]|=bit(u);}
  nr++;
  for(int a=0;a<n;a++)for(U b_=A[a];b_;b_&=b_-1){
   int b=__builtin_ctzll(b_);for(U c_=A[b]&~bit(a);c_;c_&=c_-1){
    int c=__builtin_ctzll(c_);for(U d_=A[c]&~(bit(a)|bit(b));d_;d_&=d_-1){
      int d=__builtin_ctzll(d_);for(U e_=(A[d]&A[a])&~(bit(a)|bit(b)|bit(c)|bit(d));e_;e_&=e_-1){
       int e=__builtin_ctzll(e_);P[O[0]]=a;P[O[1]]=b;P[O[2]]=c;P[O[3]]=d;P[O[4]]=e;
       if(dfs(5,bit(a)|bit(b)|bit(c)|bit(d)|bit(e))){hit++;cout<<nr<<" "<<s;for(int i=0;i<15;i++)cout<<" "<<P[i];cout<<"\n";goto done;}
      }
    }
   }
  }
  done:;
 }
 cerr<<hit<<" / "<<nr<<"\n";
}
