function ok(x,msg){if(!x)throw Error(msg)}function pow(x,n){return x**BigInt(n)}function m(a,b){return[a[0]*b[0],a[1]*b[1]]}function power(a,k){if(k<0)return power([a[1],a[0]],-k);return[pow(a[0],k),pow(a[1],k)]}function le(a,b){return a[0]*b[1]<=b[0]*a[1]}
let t3=[pow(104n,2),pow(105n,2)],A12=[pow(44n,3),pow(18n,4)],s=[481n,500n],B=[999n,1000n];
let tab=[['33',[48n,49n],3,3],['34',[200n,203n],3,4],['35',[104n,105n],3,5],['44',[832n,841n],4,4],['45',[192n,193n],4,5]],T={3:power(t3,4),4:[704n,729n],5:[1n,1n]};for(let[k,r,a,b]of tab)ok(le(power(r,8),m(T[a],T[b])),'edge '+k);ok(le(power([256n,261n],2),T[4]),'bundle');
ok(le(power(t3,12),m(A12,power(B,12))),'type3 slack');ok(le(power(s,12),m(A12,power(m(t3,B),12))),'bad slack');
// Good5: (mu5/beta^5)^(2/5) <= A*B; raise to 60
ok(le(m(power([29n,16n],24),power([2n,3n],40)),m(power(A12,5),power(B,60))),'type5 slack');
ok(le(power([832n,841n],4),m([704n,729n],power(B,4))),'nonbundle slack');
ok(le([8n,9n],power(s,3)),'tail');
let checks=0;for(let b=1;b<=40;b++)for(let a=Math.max(0,2-b);a<=40;a++)for(let j of b===1?[0,1]:[b]){if(b===1&&j===1&&[3,4,5].includes(a))continue;let mu;if(b===1)mu=j===0?[1n,1n]:[2n*pow(2n,a)-BigInt(a+1),pow(2n,a)];else if(b===2&&a<=3)mu=[[1n,1n],[2n,1n],[11n,4n],[13n,4n]][a];else if(b===3&&a<=1)mu=[[3n,1n],[11n,2n]][a];else mu=[pow(2n,b),1n];let k=3*a+6*(b-1);ok(le(m(power(mu,6),[pow(2n,2*a),1n]),m([pow(3n,2*a)*pow(18n,2*(b-1)),1n],power(s,k))),'local');checks++}
console.log({checks,edges:tab.length,stability:true});
