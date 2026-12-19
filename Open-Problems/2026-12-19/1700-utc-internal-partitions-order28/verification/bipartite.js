function bipartiteComplements() {
let count=0,min=Infinity;const p=[];
function check(){let order=2*p.reduce((x,k)=>x+k,0),M=order/2,d=M-2,miss=Array.from({length:order},()=>[]),colour=[],side=[],next=0,odd=0;
 for(const k of p){const L=2*k,o=next;let s='0011'.repeat(Math.floor(L/4));if(L%4)s+='01';const f=L%4?odd++%2:0;
 for(let j=0;j<L;j++){side[o+j]=j%2;colour[o+j]=Number(s[j])^f;miss[o+j]=[o+(j+L-1)%L,o+(j+1)%L];}next+=L;}
 for(let h of [0,1])if(side.filter((v,j)=>v===h&&colour[j]===0).length!==M/2)throw new Error('imbalance');
 for(let i=0;i<order;i++){let own=0;for(let j=0;j<order;j++)if(side[i]!==side[j]&&colour[i]===colour[j]&&!miss[i].includes(j))own++;if(own<d/2)throw new Error('wrong bisection');min=Math.min(own,min);}
 count++;}
 function gen(z,k){if(z===0){check();return;}for(let t=k;t<=z;t++){p.push(t);gen(z-t,t);p.pop();}}
 gen(14,2);return {count,min};
}
console.log(JSON.stringify(bipartiteComplements()));