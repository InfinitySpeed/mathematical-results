#include <gmpxx.h>
#include <vector>
#include <iostream>
#include <cassert>
#include <chrono>
#include <cstdlib>
using namespace std;
using Z=mpz_class; using P=vector<Z>;
vector<P> C;
P fact;
void init(int d){
 C.resize(d+1); fact.resize(d+1); fact[0]=1;
 for(int i=0;i<=d;i++){C[i].resize(i+1,1);if(i)fact[i]=fact[i-1]*i;for(int j=1;j<i;j++)C[i][j]=C[i-1][j-1]+C[i-1][j];}
}
const Z zero=0;
const Z& choose(int a,int b){return b<0||b>a?zero:C[a][b];}
void add(P& a,const P& b,const Z& s){if(a.size()<b.size())a.resize(b.size());for(size_t i=0;i<b.size();i++)mpz_addmul(a[i].get_mpz_t(),b[i].get_mpz_t(),s.get_mpz_t());}
void product(P& w,const P& a,const P& b,int s){
 for(size_t i=0;i<a.size();i++)if(a[i]!=0)for(size_t j=0;j<b.size();j++)if(b[j]!=0){
 if(s>0)mpz_addmul(w[i+j].get_mpz_t(),a[i].get_mpz_t(),b[j].get_mpz_t());
 else mpz_submul(w[i+j].get_mpz_t(),a[i].get_mpz_t(),b[j].get_mpz_t());
 }
}
P gamma(int r,int n){
 const int h=min(r,(n+r)/2);P G(h+1);
 for(int j=0;j<=h;j++){Z t=0;for(int b=max(0,2*j-r);b<=min(j,n);b++)mpz_addmul(t.get_mpz_t(),C[n][b].get_mpz_t(),C[r][2*j-b].get_mpz_t());G[j]=C[2*j][j]*t;}
 return G;
}
P scale(int r,int n){
 int d=r+n;P G=gamma(r,n), D(G.size());
 for(size_t j=0;j<G.size();j++)G[j]<<=2*(r-j);
 Z falling=1;
 for(size_t i=0;i<D.size();i++){
    for(size_t j=i;j<G.size();j++)mpz_addmul(D[i].get_mpz_t(),G[j].get_mpz_t(),C[j][i].get_mpz_t());
    D[i]*=falling; falling*=(d-2*(long)i)*(d-2*(long)i-1);
 }
 return D;
}
P shift(const P& a,bool upd){if(!upd)return a;P r(a.size()+1);for(size_t i=0;i<a.size();i++)r[i+1]=a[i];return r;}
struct Row{P a,b;};
vector<Row> transfer(int L,int hi){
 vector<Row> W(hi+1); W[0]={{1},{}};W[1]={{1},{1}};
 for(int s=1;s<hi;s++){Z v= -(long)(L+s)*(L+s);W[s+1].a=shift(W[s].a,s&1);W[s+1].b=shift(W[s].b,!(s&1));add(W[s+1].a,W[s-1].a,v);add(W[s+1].b,W[s-1].b,v);}
 return W;
}
Row linear(int s,const P& ss,const vector<Row>& W){
 Row V;for(size_t i=0;i<ss.size();i++)if(s>=2*(int)i){add(V.a,W[s-2*i].a,ss[i]);add(V.b,W[s-2*i].b,ss[i]);}else if(ss[i]!=0)abort();return V;
}
P minor(int k,int n){
 auto W=transfer(n-k,2*k);auto F=linear(2*k-1,scale(k-1,n),W),G=linear(2*k,scale(k,n),W);
 P d(2*k+1);
 // A_odd and B_even have an extra y each; their product has factor U.
 P prod(2*k);product(prod,F.a,G.b,1);for(size_t i=0;i<prod.size();i++)d[i+1]=prod[i];product(d,F.b,G.a,-1);
 for(size_t h=k;h<d.size();h++)if(d[h]!=0){cerr<<"degree "<<k<<" "<<n<<" "<<h<<endl;abort();}d.resize(k);return d;
}
Z sfactor(int k,int n){Z s=1;for(int j=n-k+1;j<=n+k-1;j++){s*=j;if(j<=n)s*=j;}return s;}
int leaves=0,maxdepth=0;
bool positive(const P& b,int dep=0){
 if(b.front()<=0||b.back()<=0)return false; bool ok=true;for(const Z& v:b)if(v<0)ok=false;
 if(ok){leaves++;maxdepth=max(maxdepth,dep);return true;}
 if(dep==48)return false;
 P l(b.size()),r(b.size()),v=b;int n=b.size()-1;
 l[0]=v[0]<<n;r[n]=v[n]<<n;
 for(int i=1;i<=n;i++){for(int j=0;j<=n-i;j++)v[j]+=v[j+1];l[i]=v[0]<<(n-i);r[n-i]=v[n-i]<<(n-i);}
 return positive(l,dep+1)&&positive(r,dep+1);
}
bool strip(int k){
 Z mul=1;for(int v=0;v<k;v++){Z s=sfactor(k,k+v);mpz_lcm(mul.get_mpz_t(),mul.get_mpz_t(),s.get_mpz_t());}
 vector<P> ds(k);for(int v=0;v<k;v++){int n=k+v;Z s=mul/sfactor(k,n);ds[v]=minor(k,n);for(Z& z:ds[v])z*=s;}
 vector<P> dd(k);leaves=0;maxdepth=0;
 for(int i=0;i<k;i++){dd[i]=ds[0];for(int j=0;j<k-i-1;j++)for(int h=0;h<k;h++)ds[j][h]=ds[j+1][h]-ds[j][h];}
 for(int i=0;i<k;i++){P b(k);Z g=0;for(auto& x:dd[i]){mpz_gcd(g.get_mpz_t(),g.get_mpz_t(),x.get_mpz_t());if(g==1)break;}if(!g)abort();for(int j=0;j<k;j++)b[j]=(dd[i][j]/g)*fact[j]*fact[k-1-j];if(!positive(b)){cout<<"FAIL "<<k<<" "<<i<<endl;return false;}}
 // Numerator and reconstruction in n have degrees <=6k-3 and <=4k-2.
 for(int v=k;v<6*k-2;v++){int n=k+v;Z s=sfactor(k,n);P m=minor(k,n),p(k);for(int j=0;j<k;j++)add(p,dd[j],choose(v,j));for(int j=0;j<k;j++)if(p[j]*s!=m[j]*mul){cerr<<"identity "<<k<<" "<<n<<" "<<j<<" "<<p[j]*s<<" "<<m[j]<<endl;abort();}}
 cout<<"PASS k="<<k<<" samples="<<6*k-2<<" rows="<<k<<" leaves="<<leaves<<" depth="<<maxdepth<<endl;
 return true;
}

void primitive(P& a){Z g=0;for(auto& x:a){mpz_gcd(g.get_mpz_t(),g.get_mpz_t(),x.get_mpz_t());if(g==1)return;}if(g>1)for(auto& x:a)x/=g;}
P direct(int k,int n){
 const int d=k+n-1;P H(d+1),G=gamma(k-1,n);
 for(size_t j=0;j<G.size();j++)for(int l=0;l<=d-2*(int)j;l++)mpz_addmul(H[l+j].get_mpz_t(),G[j].get_mpz_t(),C[d-2*j][l].get_mpz_t());
 P prod{1},out(d+1),q(d),p(d+1);
 for(int j=1;j<=d;j++){P w=shift(prod,true);add(w,prod,2*j-1);prod.swap(w);}
 for(int l=0;l<=d;l++){
   add(out,prod,H[l]);
   if(l<d){int c=2*(d-l)-1,e=-2*l-1;q[d-1]=prod[d];
      for(int j=d-2;j>=0;j--)q[j]=prod[j+1]-c*q[j+1];
      if(c*q[0]!=prod[0])abort();
      p[0]=e*q[0];for(int j=1;j<d;j++)p[j]=q[j-1]+e*q[j];p[d]=q[d-1];prod.swap(p);
   }
 }
 P w(d/2+1);for(int j=0;j<=d;j++){
   if((j^d)&1){if(out[j]!=0)abort();}else w[j/2]=((d-j)&2)?-out[j]:out[j];
 }
 primitive(w);return w;
}
bool euclid(P a,P b,int d){
 // a: degree d+1, b: degree d, both with parity equal to degree.
 for(;d>=1;d--){
    int s=d&1;Z A=a.back(),B=b.back();if(A<=0||B<=0)return false;
    P c(a.size());
    for(size_t j=0;j<a.size();j++)c[j]=-a[j]*B;
    for(size_t j=0;j<b.size();j++) mpz_addmul(c[j+s].get_mpz_t(),b[j].get_mpz_t(),A.get_mpz_t());
    if(c.back()!=0)abort();c.pop_back();
    if(c.empty()||c.back()<=0)return false;primitive(c);a.swap(b);b.swap(c);
 }
 return a.back()>0&&b.back()>0;
}
bool prior(int k,int n){
 if(k<=64)return true;
 if(k==n&&(k<=128||k==160||k==192||k==256||k==320||k==400||k==512))return true;
 if(n>=2&&n<=16&&k+n-1<max(64+n,n*n))return true;
 return false;
}

bool minBelow(int k,int n){
 const int d=k+n-1;auto W=transfer(0,d+1);
 auto F=linear(d,scale(k-1,n),W),G=linear(d+1,scale(k,n),W);
 P out(d+2),p(d+1);product(p,F.a,G.b,1); 
 for(size_t j=0;j<p.size();j++)out[j+(d&1)]=p[j];
 // If d is even, A_F,B_G are even and B_F,A_G are odd.
 if(d&1)product(out,F.b,G.a,-1);
 else{P q(d+1);product(q,F.b,G.a,1);for(size_t j=0;j<q.size();j++)out[j+1]-=q[j];}
 while(!out.empty()&&out.back()==0)out.pop_back();if(out.empty())return false;
 primitive(out);int m=out.size()-1;
 for(int j=0;j<=m;j++)out[j]*=fact[j]*fact[m-j];
 return positive(out);
}

int main(int argc,char** argv){
 if(argc<4){cerr<<"usage: verify MODE LO HI [MAX_N for direct-upper]"<<endl;return 3;}
 const string mode=argv[1];const int lo=atoi(argv[2]),hi=atoi(argv[3]);
 if(lo<1||hi<lo)return 3;
 if(mode=="upper"){
  init(8*hi+2);
  for(int k=lo;k<=hi;k++)if(!strip(k))return 2;
  return 0;
 }
 if(mode=="below"||mode=="below-all"){
  init(2*hi+10);int checked=0;
  vector<int> last(hi+1,-1);
  for(int k=lo;k<=hi;k++){
   int count=0;for(int n=1;n<k;n++){
    if(mode=="below"&&prior(k,n))continue;
    bool b=minBelow(k,n);
    if(!(b&&(last[n]==k-1||minBelow(k-1,n)))){cout<<"FAIL BELOW "<<k<<" "<<n<<endl;return 2;}
    checked++; count++;last[n]=k;
   }
   cout<<"PASS BELOW k="<<k<<" count="<<count<<" cumulative="<<checked<<endl;
  }
  return 0;
 }
 if(mode!="direct-below"&&mode!="direct-upper")return 3;
 const int nmax=mode=="direct-below"?hi:(argc>=5?atoi(argv[4]):hi);
 if(nmax<1)return 3;init(hi+nmax+10);int checked=0;
 for(int k=lo;k<=hi;k++){
  int count=0;
  for(int n=mode=="direct-below"?1:k;n<=(mode=="direct-below"?k-1:nmax);n++){
   if(prior(k,n)&&mode=="direct-below")continue;
   if(!euclid(direct(k+1,n),direct(k,n),k+n-1)){cout<<"FAIL DIRECT "<<k<<" "<<n<<endl;return 2;}
   checked++;count++;
  }
  cout<<"PASS DIRECT k="<<k<<" count="<<count<<" cumulative="<<checked<<endl;
 }
}
