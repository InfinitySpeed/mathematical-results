#pragma once
#include "graphChecker.hpp"
#include <cstdint>
#include <cstdlib>
#include <cstdio>
#include <stdexcept>
class EGCycleChecker final: public PartiallyDefinedGraphChecker {
 using U=uint64_t;
 U A[64]{},active=0,sbit=0;
 int n=0,P[64]{},budget=0,lim;
 static U B(int x){return U(1)<<x;}
 static int low(U x){return __builtin_ctzll(x);}
 static int ct(U x){return __builtin_popcountll(x);}
 void found(int k){

   static FILE* tape = []() -> FILE* {
     const char* path=std::getenv("EG_CYCLE_TAPE");
     if(!path)return nullptr;
     FILE* f=std::fopen(path,"w");
     if(!f)throw std::runtime_error("cannot open EG cycle tape");
     return f;
   }();
   if(tape){
     for(int i=0;i<k;i++)std::fprintf(tape,i?" %d":"%d",P[i]);
     std::fputc(10,tape);
   }
   forbidden_graph_t out;
   for(int i=1;i<k;i++)out.push_back({truth_value_true,{P[i-1],P[i]}});
   out.push_back({truth_value_true,{P[k-1],P[0]}});
   throw out;
 }
 void dfs(int x,int d,U available){
   if(--budget==0)throw 1;
   if(d>=8&&(d&(d-1))==0&&(A[x]&sbit))found(d);
   if(d>=lim)return;
   int next=d<8?8:d<16?16:32;
   if(next>lim||d+ct(available)<next)return;
   for(U q=A[x]&available;q;q&=q-1){int y=low(q);P[d]=y;dfs(y,d+1,available&~B(y));}
 }
 public:
 EGCycleChecker(int freq,int limit):PartiallyDefinedGraphChecker(freq),lim(limit){name="EG exact simple cycles";}
 void checkProperty(const adjacency_matrix_t &m) override {
   n=m.size();if(n>63)throw std::runtime_error("EG vertex range");
   active=B(n)-1;bool partial=false;
   for(int i=0;i<n;++i)A[i]=0;
   for(int i=0;i<n;++i)for(int j=0;j<i;++j){
     if(m[i][j]==truth_value_true){A[i]|=B(j);A[j]|=B(i);}
     else if(m[i][j]!=truth_value_false)partial=true;
   }
   for(int i=0;i<n;++i)for(int j=0;j<i;++j){U q=A[i]&A[j];if(ct(q)<2)continue;
     P[0]=i;P[1]=low(q);q&=q-1;P[2]=j;P[3]=low(q);found(4);}

   if(n==41 && std::getenv("EG_PROPER_CORE")){
     U alive=active, removed;
     do{
       removed=0;
       for(U q=alive;q;q&=q-1){int v=low(q); if(ct(A[v]&alive)<3)removed|=B(v);}
       alive&=~removed;
     }while(removed);
     if(alive && alive!=active){
       forbidden_graph_t out;
       for(U q=alive;q;q&=q-1){
         int u=low(q);
         for(U w=A[u]&q&~B(u);w;w&=w-1)
           out.push_back({truth_value_true,{u,low(w)}});
       }
       throw out;
     }
   }
   if(lim<8)return;
   U cut;
   do{cut=0;for(U u=active;u;u&=u-1){int i=low(u);if(ct(A[i]&active)<2)cut|=B(i);}active&=~cut;}while(cut);
   budget=partial?6000:2147483647;
   try{for(U z=active;z;z&=z-1){int s=low(z);sbit=B(s);P[0]=s;dfs(s,1,z&~sbit);}}
   catch(int){if(!partial)throw std::runtime_error("EG final check exceeded limit");}
 }
};
