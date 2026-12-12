#include "cadical.hpp"
#include <chrono>
#include <cstdlib>
#include <iostream>
#include <sstream>
#include <string>
using namespace std;
struct Deadline final : CaDiCaL::Terminator {
 chrono::steady_clock::time_point end;
 bool terminate() override {return chrono::steady_clock::now() >= end;}
};
int main(int argc,char **argv){
 if(argc!=3){cerr<<"usage: incremental formula.cnf retained_variable_count\n";return 2;}
 CaDiCaL::Solver solver;
 if(!solver.set("quiet",1))return 2;
 int nv=0;
 if(const char *error=solver.read_dimacs(argv[1],nv)){cerr<<error<<'\n';return 2;}
 int kept=atoi(argv[2]);if(kept<1||kept>nv)return 2;
 for(int i=1;i<=kept;i++)solver.freeze(i);
 string line;
 cout<<"ready\n"<<flush;
 while(getline(cin,line)){
  if(line=="quit")break;
  if(line.compare(0,6,"solve ")==0){
   long budget=stol(line.substr(6));if(budget<1)return 2;
   Deadline dl;dl.end=chrono::steady_clock::now()+chrono::milliseconds(budget);
   solver.connect_terminator(&dl);int r=solver.solve();solver.disconnect_terminator();
   if(r==10){
    cout<<"s SATISFIABLE\n";for(int i=1;i<=kept;i++){
     if((i-1)%24==0)cout<<"v ";
     cout<<solver.val(i)<<' ';if(i%24==0||i==kept)cout<<"0\n";
    }
   }else if(r==20)cout<<"s UNSATISFIABLE\n";
   else cout<<"s UNKNOWN\n";
   cout<<".\n"<<flush;
  }else{
   istringstream read(line); int l;bool fin=false;
   while(read>>l){if(fin||abs(l)>nv)return 2;solver.add(l);if(!l)fin=true;}
   if(!fin)return 2;
  }
 }
}
