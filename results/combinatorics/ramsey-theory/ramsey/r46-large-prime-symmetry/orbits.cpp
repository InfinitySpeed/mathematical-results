#include <bits/stdc++.h>
using namespace std;
using K=array<int,15>;
int n,p,k,x[40][40],s[40],b[7]; vector<K> clauses;
void rec(int depth,int start,int d,int nEdges, K x0){
 if(depth==d){sort(x0.begin(),x0.end()); int offset=15-nEdges;K y{}; auto q=unique(x0.begin()+offset,x0.end()); copy(x0.begin()+offset,q,y.end()-(q-(x0.begin()+offset)));clauses.push_back(y);return;}
 for(int u=start;u<=n-d+depth;u++){
   K y=x0;int m=nEdges;for(int z=0;z<depth;z++)y[14-m++]=x[u][b[z]];b[depth]=u;rec(depth+1,u+1,d,m,y);
 }
}
void do_color(int d,int sign,ostream &out){
  clauses.clear();rec(0,0,d,0,K{});
  sort(clauses.begin(),clauses.end());clauses.erase(unique(clauses.begin(),clauses.end()),clauses.end());
  for(auto &c:clauses){for(int v:c)if(v)out<<sign*v<<' ';out<<"0\n";}
}
int main(int argc,char **argv){
 n=atoi(argv[1]);p=atoi(argv[2]);k=atoi(argv[3]);
 for(int u=0;u<n;u++)s[u]=u>=p*k ? u : u/p*p+((u+1)%p);
 int vars=0;
 for(int u=0;u<n;u++)for(int v=u+1;v<n;v++)if(!x[u][v]){
   vars++; int a=u,b=v;
   do{x[a][b]=x[b][a]=vars;a=s[a];b=s[b];}while(!x[a][b]);
 }
 ostringstream o;do_color(4,-1,o);int c=clauses.size();do_color(argc>4?atoi(argv[4]):6,1,o);c+=clauses.size();
 cout<<"p cnf "<<vars<<' '<<c<<"\n"<<o.str();
}
