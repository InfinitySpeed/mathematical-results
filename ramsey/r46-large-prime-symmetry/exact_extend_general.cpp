#define main saved_main
#include "exact_extend.cpp"
#undef main
struct Search {
 const int q,m;
 const U *g,*h,core;
 const vector<U>& candidates;
 vector<uint8_t> pairs;
 array<U,10> chosen{};
 array<int,10> ids{},edges{};
 vector<U> reds,blues;
 long long witnesses=0;
 int seed;
 U removed;
 Search(int q_,const U *g_,const U *h_,U F,const vector<U>& X,int seed_,U del):
      q(q_),m(q_+1),g(g_),h(h_),core(F),candidates(X),
      pairs(X.size()*X.size()),reds(1<<m),blues(1<<m),seed(seed_),removed(del){
    reds[0]=blues[0]=core;
    for(size_t a=0;a<X.size();a++)for(size_t b=a;b<X.size();b++)
      pairs[a*X.size()+b]=(!has(g,X[a]&X[b],2)?1:0)+(!has(h,core&~(X[a]|X[b]),4)?2:0);
 }
 bool room(int i,int red,int rem) {
     int deg=__builtin_popcountll(chosen[i])+red;
     return deg<=17&&deg+rem>=11;
 }
 void add(int lev,int low,int clique_,int independent_){
     if(lev==m) {
       ++witnesses;
       cout<<"WIT seed "<<seed<<" removed "<<removed;
       for(int i=0;i<m;i++)cout<<" N"<<i<<'='<<chosen[i]<<" newred"<<i<<'='<<edges[i];
       cout<<'\n'<<flush;
       return;
     }
     int all=(1<<lev)-1, rem=m-lev-1;
     for(int a=low;a<(int)candidates.size();a++){
       chosen[lev]=candidates[a];ids[lev]=a;
       int mr=0,mb=0; bool ok=true;
       for(int i=0;i<lev;i++){
         int v=pairs[(size_t)ids[i]*candidates.size()+a];
         if(!v){ok=false;break;} if(v==1)mr|=1<<i; if(v==2)mb|=1<<i;
       }
       if(!ok||!room(lev,__builtin_popcount(mr),rem+__builtin_popcount(all&~(mr|mb))))continue;
       for(int sub=all&~(mr|mb);;sub=(sub-1)&(all&~(mr|mb))){
         int red=mr|sub, blue=all&~red;
         bool fine=room(lev,__builtin_popcount(red),rem);
         for(int i=0;i<lev&&fine;i++){
             int prev=__builtin_popcount((unsigned)edges[i])+((red>>i)&1);
             for(int j=i+1;j<lev;j++)prev+=(edges[j]>>i)&1;
             fine=room(i,prev,rem);
         }
         if(fine){
           for(int ss=red;ss&&fine;ss=(ss-1)&red){
             if(!(clique_&(1<<ss)))continue;
             int k=3-__builtin_popcount((unsigned)ss);
             if(k<=0||has(g,reds[ss]&chosen[lev],k))fine=false;
           }
           for(int ss=blue;ss&&fine;ss=(ss-1)&blue){
             if(!(independent_&(1<<ss)))continue;
             int k=5-__builtin_popcount((unsigned)ss);
             if(k<=0||has(h,blues[ss]&~chosen[lev],k))fine=false;
           }
           if(fine){
              edges[lev]=red;
              int accumr=clique_,accumb=independent_;
              if(lev+1<m){
                int mark=1<<lev;
                for(int sz=0;sz<=all;sz++){
                  reds[sz|mark]=reds[sz]&chosen[lev];blues[sz|mark]=blues[sz]&~chosen[lev];
                  if(!(sz&~red)&&(clique_&(1<<sz)))accumr|=1<<(sz|mark);
                  if(!(sz&~blue)&&(independent_&(1<<sz)))accumb|=1<<(sz|mark);
                }
              }
              add(lev+1,a,accumr,accumb);
           }
         }
         if(!sub)break;
       }
     }
 }
};
int main(int argc,char **argv){
 ifstream in(argv[1]); string s;
 int nr=0,q=atoi(argv[2]), begin=atoi(argv[3]),end=atoi(argv[4]);
 if(q>4)throw runtime_error("this implementation's outside subset flags require q<=4");
 while(in>>s){
  int seed=nr++;
  if(seed<begin)continue;if(seed>=end)break;
  U g[35]{},h[35]{},all=(1ULL<<35)-1;int p=0;
  if(s[0]-63!=35) throw runtime_error("bad seed order");
  for(int j=1;j<35;j++) for(int i=0;i<j;i++,p++){if(((s[1+p/6]-63)>>(5-p%6))&1)g[i]|=1ULL<<j,g[j]|=1ULL<<i;}
  for(int u=0;u<35;u++)h[u]=all&~(g[u]|(1ULL<<u));
  if(has(g,all,4)||has(h,all,6)) throw runtime_error("invalid input graph");
  long long cases=0,ext=0,allnodes=0,allchoices=0,mc=0;
  auto go=[&](auto &recur,int d,int j,U removed)->void{
    if(d==q){
      Cnf z{}; z.mask=all^removed;
      z.mindeg=11-q;z.maxdeg=17;cls(g,z.mask,3,0,z.neg);cls(h,z.mask,5,0,z.pos);
      iota(z.order.begin(),z.order.end(),0);
      array<int,36> counts{};
      for(U c:z.neg)while(c)++counts[get(c)];for(U c:z.pos)while(c)++counts[get(c)];
      sort(z.order.begin(),z.order.end(),[&](int a,int b){return counts[a]>counts[b] || (counts[a]==counts[b]&&a<b);});
      z.solve(0,0);
      Search search(q,g,h,z.mask,z.found,seed,removed);
      search.add(0,0,1,1);
      ++cases;ext+=search.witnesses>0;allnodes+=z.nodes;allchoices+=z.found.size();mc=max(mc,(long long)z.found.size());
    } else for(int i=j;i<=35-q+d;i++)recur(recur,d+1,i+1,removed|(1ULL<<i));
  };
  go(go,0,0,0);
  cout<<"seed "<<seed<<" q "<<q<<" cores "<<cases<<" extensible "<<ext<<" DPLL_nodes "<<allnodes<<" candidate_masks "<<allchoices<<" max_masks "<<mc<<'\n'<<flush;
 }
}
