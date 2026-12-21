#include<bits/stdc++.h>
using namespace std;
struct P{int pos[5],mask;};vector<P>subs;
int n,r,k;using Perm=vector<int>;
int pat(const Perm& w,const P& s) {int p=0;for(int i=1;i<k;i++){int a=0;for(int j=0;j<i;j++)a+=w[s.pos[j]]>w[s.pos[i]];p=p*(i+1)+a;}return p;}
bool match(vector<int>& A,int l,int b,int r){
 if(r==1){for(int i=l;i<(int)A.size();i++)if(!(A[i]&b))return true;return false;}
 if((int)A.size()-l<r)return false;int u=0,c=0;for(int i=l;i<(int)A.size();i++)if(!(A[i]&b))u|=A[i],c++;
 if(c<r||__builtin_popcount(u)<r*k)return false;
 for(int i=l;i<=(int)A.size()-r;i++)if(!(A[i]&b)&&match(A,i+1,b|A[i],r-1))return true;
 return false;
}
void make(int n0){n=n0;subs.clear();P p={};function<void(int,int,int)> go=[&](int i,int j,int m){
 if(i==k){p.mask=m;subs.push_back(p);return;}for(int x=j;x<=n-(k-i);x++){p.pos[i]=x;go(i+1,x+1,m|1<<x);}
 };go(0,0,0);}
bool has(const Perm&w){array<vector<int>,120> A;for(auto s:subs)A[pat(w,s)].push_back(s.mask);
 for(auto &v:A)if(match(v,0,0,r))return true;return false;}
int main(int argc,char**argv){
 r=atoi(argv[1]);k=atoi(argv[2]);int lim=atoi(argv[3]),samples=atoi(argv[4]);make(r*k);vector<Perm> W;Perm w(r*k);iota(w.begin(),w.end(),0);
 if(samples){mt19937 gen(7651+r*23+k);int bad=0;for(int i=0;i<samples;i++){shuffle(w.begin(),w.end(),gen);if(!has(w)){bad++;bool first=bad==1;if(first){for(int x:w)cout<<x<<" ";cout<<"\n";}}}cout<<"sampling "<<r<<" "<<k<<" "<<samples<<" "<<bad<<"\n";return 0;}
 long long considered=0;
 do{considered++; if(!has(w))W.push_back(w);}while(next_permutation(w.begin(),w.end()));
 for(;;){cout<<r<<" "<<k<<" "<<n<<" visited "<<considered<<" avoiding "<<W.size()<<endl;
 if(!W.empty()){ofstream F("avoid-"+to_string(r)+"-"+to_string(k)+"-"+to_string(n)+".txt");for(const auto&w:W){for(int x:w)F<<x<<" ";F<<"\n";}}
 if(W.empty()||n>=lim)break;
 make(n+1);vector<Perm>cur;considered=0;
 for(const auto& v:W)for(int j=0;j<n;j++){Perm u=v;u.insert(u.begin()+j,n-1);considered++;if(!has(u))cur.push_back(u);}
 W.swap(cur);}
}
