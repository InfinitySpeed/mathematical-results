#define main census_from_pockets
#include "pockets.cc"
#undef main
int det(array<int,3>a,array<int,3>b,array<int,3>c){
 return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]);
}
void replay(Shape&sh,int w){
 int n=sh.n;auto G=sh.states();unordered_map<U,int>K;int m=G.size();
 for(int i=0;i<m;i++)K[G[i]]=i;
 vector<array<int,3>> C;for(auto [i,b]:sh.A){int s=1-2*b;C.push_back({s*(1-i*i),s*2*i,1+i*i});}C.push_back({0,0,1});
 int ori[13][13][13];for(int i=0;i<=n;i++)for(int j=0;j<=n;j++)for(int k=0;k<=n;k++)
  ori[i][j][k]=det(C[i],C[j],C[k]);
 vector<array<int,3>> faces;
 for(int i=0;i<=n;i++)for(int j=i+1;j<=n;j++)for(int k=j+1;k<=n;k++){
  int s=ori[i][j][k];assert(s);
  if(k<n&&s*ori[i][j][n]>0&&s*ori[j][k][n]>0&&s*ori[k][i][n]>0)continue;
  faces.push_back({i,j,k});
 }
 auto cross=[&](int a,int b,int c,int d){return (long long)ori[a][b][c]*ori[a][b][d]<0&&(long long)ori[c][d][a]*ori[c][d][b]<0;};
 unordered_map<U,vector<int>> M;
 long long nEdge=0,exchange=0;
 vector<vector<int>> H(m);
 for(int i=0;i<m;i++)for(U s=G[i];s;s&=s-1){
  auto& v=M[G[i]^(s&-s)];for(int j:v){H[i].push_back(j);H[j].push_back(i);exchange++;}v.push_back(i);
 }
 for(int z=0;z<m;z++){
  U s=G[z];int spot[64]={},others[64][2];
  for(auto [i,j,k]:faces){
   U a=sh.bt[i][j],b=sh.bt[j][k],c=sh.bt[i][k];
   if(((a|b|c)&s)!=(a|b|c))continue;
   for(auto [e,v]:{pair{a,k},pair{b,i},pair{c,j}})if(e){
    int q=__builtin_ctzll(e);assert(spot[q]<2);others[q][spot[q]++]=v;
   }
  }
  vector<int> F;
  for(U t=s;t;t&=t-1){
   U e=t&-t;int q=__builtin_ctzll(e);assert(spot[q]==2);
   auto [i,j]=sh.edges[q];auto [v,u]=others[q];
   if(!cross(i,j,v,u))continue;
   U cand=sh.bt[v][u];assert(cand&&K.count(s^e^cand));F.push_back(K[s^e^cand]);
  }
  sort(F.begin(),F.end());sort(H[z].begin(),H[z].end());assert(F==H[z]);nEdge+=F.size();
 }
 assert(nEdge==2*exchange);
 cout<<n<<" "<<w<<" "<<m<<" "<<exchange<<endl;
}
int main(int argc,char**argv){
 for(int n=atoi(argv[1]);n<=atoi(argv[2]);n++){
  set<string>S;
  for(int w=0;w<1<<(n-1);w++){Shape sh(n,w);if(sh.ok()&&S.insert(sh.key()).second)replay(sh,w);}
  cout<<"END "<<n<<" "<<S.size()<<endl;
 }
}
