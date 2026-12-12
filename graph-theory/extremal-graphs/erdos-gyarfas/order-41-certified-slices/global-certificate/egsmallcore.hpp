#pragma once
#include "graphChecker.hpp"
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <stdexcept>
class EGSmallCore final: public PartiallyDefinedGraphChecker {
 using U=uint64_t;
 U A[64]{};
 static U b(int i){return U(1)<<i;}
 static int lo(U x){return __builtin_ctzll(x);}
 static int pc(U x){return __builtin_popcountll(x);}
 U peel(U alive,U roots){
   while(alive){
     U del=0;
     for(U x=alive;x;x&=x-1){
       int i=lo(x);if(pc(A[i]&alive)<3-((roots>>i)&1))del|=b(i);
     }
     if(!del)return alive;
     alive^=del;
   }
   return 0;
 }
 void reject(U S){
   static FILE* out=[](){
     const char* p=std::getenv("EG_SMALL_CORE_TAPE");
     if(!p)return (FILE*)nullptr;
     FILE* f=fopen(p,"w");
     if(!f)throw std::runtime_error("cannot open mixed-core tape");
     return f;
   }();
   forbidden_graph_t cl;
   int mn=10,loCount=0;
   for(U q=S;q;q&=q-1){
     int i=lo(q),d=pc(A[i]&S);
     if(d<mn)mn=d;
     if(d==2)++loCount;
     for(U r=(q&~b(i))&A[i];r;r&=r-1){
       int j=lo(r);if(out)fprintf(out,"%d:%d ",i,j);
       cl.push_back({truth_value_true,{i,j}});
     }
   }
   if(mn<2||loCount>2||pc(S)>21||pc(S)<4)throw std::runtime_error("invalid two-defect core");
   if(out)fputc(10,out);
   throw cl;
 }
 void checkComponents(U Q){
   while(Q){
     U f=b(lo(Q)),S=f;Q^=f;
     while(f){
       int i=lo(f);f^=b(i);
       U q=A[i]&Q;Q^=q;f|=q;S|=q;
     }
     int s=pc(S);if(s>=4&&s<=21)reject(S);
   }
 }
 public:
 EGSmallCore(int f):PartiallyDefinedGraphChecker(f){name="EG two-defect cores <=21";}
 void checkProperty(const adjacency_matrix_t &m) override {
   int n=m.size();if(n>63)return;
   U V=b(n)-1;int count=0;
   for(int i=0;i<n;++i){A[i]=0;for(int j=0;j<n;++j)if(m[i][j]==truth_value_true&&i!=j){A[i]|=b(j);++count;}}
   if(count<12)return;
   U core2=peel(V,V);
   if(pc(core2)<4)return;
   U roots[64];int nr=0;
   for(int d=2;d<=4;++d)for(U x=core2;x;x&=x-1)
     if((d==4&&pc(A[lo(x)]&core2)>=4)||pc(A[lo(x)]&core2)==d)roots[nr++]=b(lo(x));
   const char* cap=std::getenv("EG_SMALL_CORE_PAIRS");
   int budget=cap?std::atoi(cap):48;
   for(int i=0;i<nr;++i)for(int j=i;j<nr;++j){
     if(budget--<=0)return;
     U S=peel(core2,roots[i]|roots[j]);if(S)checkComponents(S);
   }
 }
};
