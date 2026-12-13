#include <algorithm>
#include <cassert>
#include <fstream>
#include <iostream>
#include <sstream>
#include <string>
#include <vector>
using namespace std;
struct Cnf{
 int n,off;vector<vector<int>> clauses,watch;vector<int> unit,trail;vector<signed char> val;bool contradiction=false;
 Cnf(int a):n(a),off(a),watch(2*a+1),val(a+1){}
 void add(vector<int> a){
  if(a.empty()){contradiction=true;return;}
  if(a.size()==1){unit.push_back(a[0]);return;}
  int k=clauses.size();
  watch[off+a[0]].push_back(k);watch[off+a[1]].push_back(k);clauses.push_back(move(a));
 }
 int value(int a){return a>0?val[a]:-val[-a];}
 bool set(int a){
  if(value(a))return value(a)>0;
  val[abs(a)]=a>0?1:-1;trail.push_back(a);return true;
 }
 bool prop(const vector<int>& a){
  for(int x:trail) val[abs(x)]=0;trail.clear();
  if(contradiction)return true;
  for(int x:a)if(!set(-x))return true;
  for(int x:unit)if(!set(x))return true;
  for(unsigned q=0;q<trail.size();q++){
   int u=-trail[q];auto& row=watch[off+u];
   for(unsigned p=0;p<row.size();){
    int i=row[p];auto& c=clauses[i];
    if(c[1]==u)swap(c[0],c[1]);
    assert(c[0]==u);int other=c[1];
    if(value(other)>0){++p;continue;}
    unsigned j=2;while(j<c.size()&&value(c[j])<0)j++;
    if(j<c.size()){
      int alt=c[j];swap(c[0],c[j]);
      row[p]=row.back();row.pop_back();watch[off+alt].push_back(i);
    }else{
      if(!set(other))return true;
      ++p;
    }
   }
  }
  return false;
 }
};
int main(int argc,char**argv){
 ifstream f(argv[1]);string p,t;int n,m;
 f>>p>>t>>n>>m;assert(p=="p"&&t=="cnf"&&f.good());
 Cnf cnf(n);vector<int>a;int z,count=0;
 while(count<m&&f>>z){if(z)assert(abs(z)<=n),a.push_back(z);else cnf.add(move(a)),a.clear(),count++;}
 assert(count==m);
 ifstream proof(argv[2]);string row;bool empty=false;int steps=0;
 while(getline(proof,row)){
  if(row.empty()||(!isdigit(row[0])&&row[0]!='-'))continue;
  a.clear();stringstream h(row);bool stop=false;
  while(h>>z){if(!z){stop=true;break;} assert(abs(z)<=n);a.push_back(z);}
  assert(stop);
  sort(a.begin(),a.end());a.erase(unique(a.begin(),a.end()),a.end());
  if(!cnf.prop(a)){cerr<<"not RUP at step "<<steps+1<<"\n";return 1;}
  steps++;empty=a.empty();if(empty)break;cnf.add(a);
 }
 assert(empty);cout<<"RUP checked "<<steps<<" additions\n";
}
