#include <bits/stdc++.h>
using namespace std;
struct Block{array<int,6> v;array<int,15> pair;uint64_t mask;};
int main(int argc,char**argv){
 if(argc!=4)return 2;
 double secs=stod(argv[2]);int seed=stoi(argv[3]);
 ifstream in(argv[1]);int M;in>>M;
 int q[36][36];int tar[630],idx=0;
 for(int a=0;a<36;a++)for(int b=a+1;b<36;b++){q[a][b]=q[b][a]=idx;in>>tar[idx++];}
 vector<Block> B(M);
 vector<vector<int>> hit(630);
 for(int j=0;j<M;j++){
  auto & b=B[j];b.mask=0;
  for(auto &x:b.v){in>>x;b.mask|=1ull<<x;}
  int c=0;
  for(int x=0;x<6;x++)for(int y=x+1;y<6;y++){int p=q[b.v[x]][b.v[y]];b.pair[c++]=p;hit[p].push_back(j);}
 }
 vector<int> chosen(60,-1);vector<char> used(M,0);int pcount[630]={};int best=INT_MAX,bestpair=0,bestover=0;
 auto cost=[&](int r){
  int value=0;
  for(int i:B[r].pair)value+=2*(pcount[i]-tar[i])+1;
  for(int j:chosen)if(j>=0){int k=__builtin_popcountll(B[r].mask&B[j].mask);if(k>=3)value+=5*(k-2);}
  return value;
 };
 auto add=[&](int id,int sign){
  used[id]=(sign==1);
  for(int p:B[id].pair)pcount[p]+=sign;
 };
 auto place=[&](int at,int id){chosen[at]=id;add(id,1);};
 mt19937 rng(seed);
 auto Rand=[&](int m){return (int)(rng()%m);};
 auto now=[](){return chrono::duration<double>(chrono::steady_clock::now().time_since_epoch()).count();};
 double time0=now();
 long long rounds=0;int stale=0,local=INT_MAX;
 auto restart=[&](){
  chosen.assign(60,-1);used.assign(M,0);fill(pcount,pcount+630,0);
  for(int i=0;i<60;i++){
   int c0=INT_MAX,b0=-1;
   for(int a=0;a<100;a++){int id=Rand(M);if(used[id])continue;int c=cost(id);if(c<c0){c0=c;b0=id;}}
   while(b0<0||used[b0])b0=Rand(M);
   place(i,b0);
  }
  stale=0;local=INT_MAX;
 };
 restart();
 while(true){
  if(!(rounds&63) && now()-time0>secs)break;
  int cs=0,cf=0;
  int weights[60]={};
  for(int j=0;j<630;j++){int d=pcount[j]-tar[j];cs+=d*d;}
  for(int i=0;i<60;i++){
   for(int p:B[chosen[i]].pair)if(pcount[p]>tar[p])weights[i]+=pcount[p]-tar[p];
   for(int j=0;j<i;j++){
    int d=__builtin_popcountll(B[chosen[i]].mask&B[chosen[j]].mask);
    if(d>=3){int a=d-2;cf+=a;weights[i]+=a*5;weights[j]+=a*5;}
   }
  }
  int total=cs+5*cf;
  if(total<best){
   best=total;bestpair=cs;bestover=cf;
   cerr<<"best "<<best<<" pair "<<bestpair<<" overlap "<<bestover<<" at "<<rounds<<endl;
   ofstream out(string(argv[1])+"."+to_string(seed)+".best");out<<best<<" "<<bestpair<<" "<<bestover<<"\n";
   for(int j:chosen){for(int v:B[j].v)out<<v<<" ";out<<"\n";}
   if(best==0)break;
  }
  if(total<local){local=total;stale=0;} else stale++;
  if(stale>6500){restart();rounds++;continue;}
  int at=Rand(60);
  for(int z=0;z<4;z++){int j=Rand(60);if(weights[j]>weights[at])at=j;}
  int prev=chosen[at];
  add(prev,-1);chosen[at]=-1;
  int prevc=cost(prev),cmin=INT_MAX,bb=-1;
  vector<int> debts; for(int p=0;p<630;p++)if(pcount[p]<tar[p]&&!hit[p].empty())debts.push_back(p);
  for(int i=0;i<1000;i++){
   int id;
   if(debts.empty() || (i%10)==0)id=Rand(M);
   else{auto &v=hit[debts[Rand(debts.size())]];id=v[Rand(v.size())];}
   if(used[id]||id==prev)continue;
   int c=cost(id);
   if(c<cmin || (c==cmin&&Rand(4)==0)){cmin=c;bb=id;}
  }
  if(bb<0)bb=prev;
  else if(cmin>prevc && (stale<180||Rand(100)>=min(52,1+stale/100)))bb=prev;
  place(at,bb);rounds++;
 }
 cout<<"rounds "<<rounds<<" best "<<best<<" errors "<<bestpair<<" overlap_excess "<<bestover<<endl;
}
