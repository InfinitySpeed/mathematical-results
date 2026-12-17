#include <bits/stdc++.h>
using namespace std;
struct DLX{
 vector<int>L,R,U,D,C,S,row; vector<int> sol; long long nd=0,maxn; bool timeout=false;
 DLX(int n,long long maxn):L(n+1),R(n+1),U(n+1),D(n+1),C(n+1),S(n+1),row(n+1),maxn(maxn){for(int i=0;i<=n;++i){L[i]=i?i-1:n;R[i]=i<n?i+1:0;U[i]=D[i]=C[i]=i;}}
 void add(int k,int a[]){int first=L.size();for(int j=0;j<6;++j){int i=L.size(),c=a[j]+1;
 L.push_back(first+(j+5)%6);R.push_back(first+(j+1)%6);U.push_back(U[c]);D.push_back(c);U[c]=D[U[c]]=i;C.push_back(c);S[c]++;row.push_back(k);}}
 void cover(int c){R[L[c]]=R[c];L[R[c]]=L[c];for(int i=D[c];i!=c;i=D[i])for(int j=R[i];j!=i;j=R[j]){D[U[j]]=D[j];U[D[j]]=U[j];--S[C[j]];}}
 void unc(int c){for(int i=U[c];i!=c;i=U[i])for(int j=L[i];j!=i;j=L[j]){++S[C[j]];D[U[j]]=U[D[j]]=j;} R[L[c]]=L[R[c]]=c;}
 bool go(){if(++nd>maxn){timeout=true;return false;}if(!R[0])return true;
 int c=R[0];for(int j=R[c];j&&S[c]>1;j=R[j])if(S[j]<S[c])c=j;
 if(!S[c])return false;cover(c);
 for(int i=D[c];i!=c;i=D[i]){sol.push_back(row[i]);for(int j=R[i];j!=i;j=R[j])cover(C[j]);if(go())return true;for(int j=L[i];j!=i;j=L[j])unc(C[j]);sol.pop_back();if(timeout)break;}
 unc(c);return false;}
};
int main(int argc,char**argv){ios::sync_with_stdio(false);cin.tie(nullptr);int n,k; cin>>n>>k;
 int seed=argc>1?atoi(argv[1]):0; long long limit=argc>2?atoll(argv[2]):50000;
 vector<array<int,6>> a(k);for(auto& x:a)for(int&i:x)cin>>i;vector<int> q(k),perm(n);iota(q.begin(),q.end(),0);iota(perm.begin(),perm.end(),0);
 if(seed){mt19937 R(seed);shuffle(q.begin(),q.end(),R);shuffle(perm.begin(),perm.end(),R);}
 DLX d(n,limit);for(int j:q){auto x=a[j];for(int& u:x)u=perm[u];d.add(j,x.data());}
 bool ok=d.go();cout<<(ok?"found":d.timeout?"timeout":"unsat")<<' '<<d.nd;for(int j:d.sol)cout<<' '<<j;cout<<'\n';
}
