#include <bits/stdc++.h>
using namespace std;
using u32=uint32_t; using u64=uint64_t;
struct Bits{
 vector<vector<u64>> a; size_t N;
 Bits(size_t n):N(n){while(n>1){n=(n+63)/64;a.emplace_back(n,0);}}
 bool empty(){return a.back()[0]==0;}
 void set(u32 i){for(size_t k=0;k<a.size();k++){auto &x=a[k][i>>6];u64 m=1ull<<(i&63);if(x&m)return;bool z=x==0;x|=m;if(!z)return;i>>=6;}}
 void reset(u32 i){for(size_t k=0;k<a.size();k++){auto &x=a[k][i>>6];x&=~(1ull<<(i&63));if(x)return;i>>=6;}}
 u32 pop(){u32 i=0;for(int k=(int)a.size()-1;k>=0;k--)i=(i<<6)+__builtin_ctzll(a[k][i]);reset(i);return i;}
};
struct Engine{
 int s,tw;u32 N;vector<u32> pw;vector<u64> words;vector<u32> R;vector<uint8_t> state,tr,rt;vector<u64> sm0,sm1,rm0,rm1;u32 sumN;u64 req0,req1,lastw[32]={};Bits* q;u32 maxSel=0;u64 shortcutYes=0,shortcutNo=0,slow=0;u64 n=0,m=0,tries=0,blocked=0,vis=0,hash=1469598103934665603ull;
 int pref[4][4]={{2,3,0,1},{2,3,0,1},{0,1,2,3},{0,1,2,3}},last[4]={3,0,1,2},pcol[2][4][3],pdig[2][4][4],firstdig[4]={2,3,0,1};
 Engine(int s_,int tw_):s(s_),tw(tw_){pw.resize(s);pw[s-1]=1;for(int i=s-2;i>=0;i--)pw[i]=3*pw[i+1];N=4*pw[0];
 for(int t=0;t<2;t++)for(int p=0;p<4;p++){int k=0;for(int c: (t?last:pref[p]))if(c!=p){pcol[t][p][k]=c;pdig[t][p][c]=k++;}}
 words.resize(N);R.resize(N);state.resize(N);tr.resize((3ull*N-1)/2);rt.resize((3ull*N-1)/2);sumN=(3ull*(N/81)-1)/2;sm0.resize(sumN);sm1.resize(sumN);rm0.resize(sumN);rm1.resize(sumN);q=new Bits(N);
 for(u32 i=0;i<N;i++){u32 r=i/pw[0],j=i%pw[0];int f=pref[0][r],p=f;u64 w=f;for(int k=1;k<s;k++){r=j/pw[k];j%=pw[k];int c=pcol[k==s-1][p][r];w|=(u64)c<<(2*k);p=c;}
 words[i]=w;if(f==(p+tw)%4)state[i]=2;else m++;}
 }
 inline int get(u64 w,int k){return (w>>(2*k))&3;}
 inline u32 neighbor(u32 i,u64 w,int k,int c){int old=get(w,k);long long j=i;if(k==0)j+=(firstdig[c]-firstdig[old])*(long long)pw[0];else{int p=get(w,k-1);j+=(pdig[k==s-1][p][c]-pdig[k==s-1][p][old])*(long long)pw[k];}
 if(k+1<s){int b=get(w,k+1);j+=(pdig[k+1==s-1][c][b]-pdig[k+1==s-1][old][b])*(long long)pw[k+1];}return j;}
 inline pair<u64,u64> signature(u64 w,u32 R){u64 a=0,b=0;for(int k=0;k<s;k++)if(R>>k&1){int t=4*k+get(w,k);if(t<64)a|=1ull<<t;else b|=1ull<<(t-64);}return {a,b};}
 inline void addTrie(u32 i){auto sig=signature(words[i],(1u<<s)-1);u32 r=i/pw[0],j=i%pw[0],t=1+r;tr[0]=tr[t]=1;sm0[0]|=sig.first;sm1[0]|=sig.second;if(t<sumN){sm0[t]|=sig.first;sm1[t]|=sig.second;}for(int k=1;k<s;k++){r=j/pw[k];j%=pw[k];t=3*t+2+r;tr[t]=1;if(t<sumN){sm0[t]|=sig.first;sm1[t]|=sig.second;}}}
 bool match(u32 t,int k,int p,u64 w,u32 r){vis++;if(!tr[t]||(t<sumN&&((sm0[t]&req0)!=req0||(sm1[t]&req1)!=req1)))return false;if(k==s)return true;int c=get(w,k),lastp=k==s-1;
 if(r>>k&1){if(k==0)return match(1+firstdig[c],1,c,w,r);if(c==p)return false;return match(3*t+2+pdig[lastp][p][c],k+1,c,w,r);}
 if(k==0){for(int d=0;d<4;d++)if(match(1+d,1,pref[0][d],w,r))return true;}else{for(int d=0;d<3;d++)if(match(3*t+2+d,k+1,pcol[lastp][p][d],w,r))return true;}return false;
 }
 inline u32 minCompatible(u64 w,u32 R){int p=-1,f=-1;u32 rank=0;for(int k=0;k<s;k++){int actual=get(w,k),fixed=(R>>k)&1,next=(k+1<s&&(R>>(k+1)&1))?get(w,k+1):-1,tail=(R>>(s-1)&1)?get(w,s-1):-1;int z=-1;if(k==0){for(int c:pref[0])if((!fixed||c==actual)&&c!=next&&(tail<0||c!=(tail+tw)%4)){z=c;break;}if(z<0)abort();rank+=firstdig[z]*pw[0];f=z;}else {for(int d=0;d<3;d++){int c=pcol[k==s-1][p][d];if((!fixed||c==actual)&&c!=next&&(k<s-1||f!=(c+tw)%4)){z=c;rank+=d*pw[k];break;}}if(z<0)abort();}p=z;}if(state[rank]==2)abort();return rank;}
 inline u32 nextCompatible(u64 w,u32 R,u32 j){u64 z=words[j];int tail=(R>>(s-1)&1)?get(w,s-1):-1;for(int k=s-1;k>=0;k--){if(R>>k&1)continue;int p=k?get(z,k-1):-1,f=get(z,0),next=(k+1<s&&(R>>(k+1)&1))?get(w,k+1):-1,old=get(z,k),start=k?pdig[k==s-1][p][old]+1:firstdig[old]+1,limit=k?3:4;for(int d=start;d<limit;d++){int c=k?pcol[k==s-1][p][d]:pref[0][d];if(c==next||(k==0&&tail>=0&&c==(tail+tw)%4)||(k==s-1&&f==(c+tw)%4))continue;u32 rank=k?j/(3*pw[k])*(3*pw[k]):0;rank+=d*pw[k];if(k==0)f=c;p=c;for(int t=k+1;t<s;t++){int actual=get(w,t),fixed=(R>>t)&1,nxt=(t+1<s&&(R>>(t+1)&1))?get(w,t+1):-1,chosen=-1;for(int h=0;h<3;h++){int b=pcol[t==s-1][p][h];if((!fixed||b==actual)&&b!=nxt&&(t<s-1||f!=(b+tw)%4)){chosen=b;rank+=h*pw[t];break;}}if(chosen<0)abort();p=chosen;}if(rank<=j||state[rank]==2)abort();return rank;}}return N;}
 inline bool available(u32 i){u64 mask=0;for(int k=0;k<s;k++)if(R[i]>>k&1)mask|=3ull<<(2*k);for(u64 t=n;t>0&&t+32>n;t--)if(((lastw[t%32]^words[i])&mask)==0)return false;u32 j=minCompatible(words[i],R[i]);for(int t=0;t<32;t++){if(j>=N||j>maxSel){shortcutNo++;return true;}if(state[j]==1){shortcutYes++;return false;}j=nextCompatible(words[i],R[i],j);}slow++;auto rq=signature(words[i],R[i]);req0=rq.first;req1=rq.second;int fw=0,rw=0;for(int k=0;k<s;k++){if(R[i]>>k&1){fw+=(s-k)*(s-k);rw+=(k+1)*(k+1);}}if(rw>fw)return !revMatch(0,s-1,0,words[i],R[i]);if(maxSel>=N/2){int a=get(words[i],0);if(R[i]&1)return !match(1+firstdig[a],1,a,words[i],R[i]);return !match(3,1,0,words[i],R[i])&&!match(4,1,1,words[i],R[i]);}return !match(0,0,0,words[i],R[i]);}
 inline void addReverse(u64 w){auto sig=signature(w,(1u<<s)-1);int p=get(w,s-1);u32 t=1+p;rt[0]=rt[t]=1;rm0[0]|=sig.first;rm1[0]|=sig.second;if(t<sumN){rm0[t]|=sig.first;rm1[t]|=sig.second;}for(int k=s-2;k>=0;k--){int c=get(w,k),d=c-(c>p);t=3*t+2+d;rt[t]=1;if(t<sumN){rm0[t]|=sig.first;rm1[t]|=sig.second;}p=c;}}
 bool revMatch(u32 t,int k,int p,u64 w,u32 r){vis++;if(!rt[t]||(t<sumN&&((rm0[t]&req0)!=req0||(rm1[t]&req1)!=req1)))return false;if(k<0)return true;int c=get(w,k);if(r>>k&1){if(k==s-1)return revMatch(1+c,k-1,c,w,r);if(c==p)return false;return revMatch(3*t+2+c-(c>p),k-1,c,w,r);}if(k==s-1){for(int d=0;d<4;d++)if(revMatch(1+d,k-1,d,w,r))return true;}else{for(int d=0;d<3;d++){int a=d+(d>=p);if(revMatch(3*t+2+d,k-1,a,w,r))return true;}}return false;}
 inline void append(u32 i){maxSel=max(maxSel,i);state[i]=1;n++;u64 w=words[i];lastw[n%32]=w;hash^=w;hash*=1099511628211ull;addTrie(i);addReverse(w);
 for(int k=0;k<s;k++){int a=get(w,k);int l=k?get(w,k-1):-1,r=k+1<s?get(w,k+1):-1;for(int c=0;c<4;c++)if(c!=a&&c!=l&&c!=r){u32 j=neighbor(i,w,k,c);if(j>=N||words[j]!=(w^((u64)(a^c)<<(2*k))))abort();if(!state[j]&&!(R[j]>>k&1)){R[j]|=1u<<k;q->set(j);}}}}
 void run(bool seed){if(seed){for(u32 i=0;i<N/2;i++)if(!state[i])append(i);cerr<<"seeded "<<n<<"/"<<m<<"\n";}else q->set(0);
 u64 next=n+1000000;while(!q->empty()){u32 i=q->pop();if(state[i])continue;tries++;if(n&&!available(i)){blocked++;continue;}append(i);if(n>=next){cerr<<"progress "<<n<<"/"<<m<<" tries "<<tries<<" visits "<<vis<<"\n";next+=1000000;}}
 cout<<"{\"s\":"<<s<<",\"tw\":"<<tw<<",\"seed\":"<<seed<<",\"m\":"<<m<<",\"n\":"<<n<<",\"tries\":"<<tries<<",\"blocked\":"<<blocked<<",\"vis\":"<<vis<<",\"hash\":\""<<hex<<hash<<"\"}\n";
 }
};
int main(int ac,char**av){int s=atoi(av[1]),tw=ac>2?atoi(av[2]):1;bool seed=ac>3?atoi(av[3]):false;Engine e(s,tw);e.run(seed);}
