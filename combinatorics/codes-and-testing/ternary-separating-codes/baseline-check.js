// Exact lower witness for the published entropy bound, demonstrating strict improvement.
const assert=require("node:assert/strict");
// F(j/d)^d = 2^j d^d / (j^j (d-j)^(d-j)). Compare to (2683445/1000000)^d.
for(let [j,d] of [[388n,445n],[194n,445n]]){
 let L=2n**j * d**d * 1000000n**d;
 let R=2683445n**d * j**j * (d-j)**(d-j);
 assert(L>R);
}
console.log("p=388/445 in the published maximization proves B > 2.683445 exactly.");