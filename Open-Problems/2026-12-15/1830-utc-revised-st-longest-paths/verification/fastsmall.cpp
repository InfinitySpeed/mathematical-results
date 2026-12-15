#define main demo_main
#include "check.cpp"
#undef main
int n; bool alt=false; U full;
vector<U> ss,A;vector<int> chosen;vector<vector<int>> idx;
vector<uint8_t> forbid;vector<int8_t> C;
long long visits=0,dead=0,bad=0,prune=0,pairs=0,lim;
bool stopped=false,hit=false;
bool pairlong(U a,U b) {
 // Both detours needed. Reversal across two cuts is the unique possibility
 // other than two straight splices, impossible without consecutive original neighbors.
 for(int skip=-1;skip<n;skip++){
  if(skip==0||skip==n-1)continue;
  int p[32],N=0;for(int i=0;i<n;i++)if(i!=skip)p[N++]=i;
  for(int j=0;j<N-1;j++){
   if(skip>=0&&p[j+1]==p[j]+1)continue; // take the artificial compressed gap first
   for(int k=0;k<N-1;k++)if(j!=k){
    U u=(1ull<<p[j])|(1ull<<p[k]),v=(1ull<<p[j+1])|(1ull<<p[k+1]);
    if(((a&u)==u&&(b&v)==v)||((b&u)==u&&(a&v)==v))return true;
   }
  }
 }
 return false;
}
bool compat(int j,int k){
 int p=j*ss.size()+k;if(C[p]<0){
   pairs++;
   bool v=alt?pairlong(ss[j],ss[k]):paths(n,{ss[j],ss[k]}).longer;
   C[p]=C[k*ss.size()+j]=!v;
 }
 return C[p];
}
void go(U seen){
 if(stopped||hit)return;
 if(++visits>lim){stopped=true;return;}
 if(A.size()>2&&(alt?chord(n,A):paths(n,A)).longer){bad++;return;}
 if(seen==full){hit=true;for(auto u:A)cout<<" "<<u;cout<<endl;return;}
 int best=-1,nb=INT_MAX;vector<int> cand;
 for(int i=0;i<n;i++)if(!(seen>>i&1)){
  vector<int> trial;
  for(int j:idx[i])if(!forbid[j]){
   bool ok=true;for(int k:chosen)if(!compat(j,k)){ok=false;break;}
   if(ok)trial.push_back(j);else prune++;
   if(int(trial.size())>=nb)break;
  }
  if(trial.empty()){dead++;return;}
  if(int(trial.size())<nb){best=i;nb=trial.size();cand=move(trial);}
  if(nb==1)break;
 }
 for(int j:cand){
   forbid[j]=1;chosen.push_back(j);A.push_back(ss[j]);go(seen|ss[j]);A.pop_back();chosen.pop_back();
   if(stopped||hit)break;
 }
 for(int j:cand)forbid[j]=0;
}
int main(int argc,char**argv){
 n=atoi(argv[1]);lim=atoll(argv[2]);alt=argc>3;full=(1ull<<n)-1;idx.resize(n);
 for(U u=1;u<=full;u++)if(!(u&(u<<1))&&__builtin_popcountll(u)>=3){int j=ss.size();ss.push_back(u);for(int i=0;i<n;i++)if(u>>i&1)idx[i].push_back(j);}
 assert(ss.size()<18000);C.assign(ss.size()*ss.size(),-1);forbid.resize(ss.size());
 if(argc>4){
  mt19937 gen(91334);int controls=atoi(argv[4]);
  for(int k=0;k<controls;k++){int i=gen()%ss.size(),j=gen()%ss.size();assert(pairlong(ss[i],ss[j])==chord(n,{ss[i],ss[j]}).longer);}
  cout<<"pair controls "<<controls<<endl;return 0;
 }
 go(0);cout<<"n "<<n<<" alt "<<alt<<" cards "<<ss.size()<<" visits "<<visits<<" bad "<<bad<<" dead "<<dead<<" pairs "<<pairs<<" prune "<<prune<<" hit "<<hit<<" cap "<<stopped<<endl;
}
