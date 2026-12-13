const text=x=>console.log(JSON.stringify(x));

const valid=new Set(["0,6","1,5","0,5","2,4","1,4","0,4","3,2","3,3","2,2","2,3","1,2","1,3","0,2","0,3","3,0","2,0","1,0","0,0"]);
const results={};let feasible=0,all=0;
for(const k of valid){
 const [m,d]=k.split(",").map(Number),A=42-2*d-4*m;
 let good=0,test=0,max=-1,sharpCount=0;
 for(let f0=0;f0<=11;f0++)for(let f1=0;f1<=33;f1++)for(let f4=0;f4<=33;f4++)for(let f5=0;f5<=11;f5++)for(let f6=0;f6<=5;f6++){
   if(3*f0+f1+f4+3*f5+6*f6!==27+d)continue;
   const s=f0+f1+f4+f5+f6, r=f1+4*f4+5*f5+6*f6;
   const f3=162-r-2*(57-s), f2=57-s-f3;
   if(f2<0||f3<0)continue;
   test++;let goodPort=false;
   for(let p1=0;p1<=Math.min(18,f1);p1++){
      const p3=A-2*18+p1,p2=18-p1-p3;
      if(p2>=0&&p3>=0&&p2<=f2&&p3<=f3){goodPort=true;break;}
   }
   if(!goodPort)continue;
   good++;if(f6>max){max=f6;sharpCount=0;}if(f6===max)sharpCount++;
 }
 feasible+=good;all+=test;results[k]={test,good,max,sharpCount};
}
text({all,feasible,results});

