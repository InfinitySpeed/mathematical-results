# Four iterations and exact proof

A template consists of allowed sorted triple multisets on type labels. It is tetrahedron-free if and only if every four-type multiset has at least one forbidden 3-submultiset: use distinct vertices in every type, even if labels repeat. Label old classes 0,1,2. Old types 001,112,022,012 are kept unchanged (cyclic pattern).

1. Enumerate the 24 cyclic-rotation orbits of links of a single added type X. Six potential pair types ordered 00,01,02,11,12,22, and the mask records which are present. Check triples of old vertices that, together with X, could form a tetrahedron. At equal weights, the link score R counts off-diagonal pairs twice, same-class pairs once. Only one legal orbit has R≥5, with R=5, and it consists of the ordinary clone profiles. Symbolic check: writing P_i for the pair i,i+1, the three P_i cannot all occur, because the old triple 012 would close. Each selected P_i forbids the loop ii by the old present type ii(i+1). So if r of the P_i occur, the score is at most 2r+(3−r)=3+r≤5, and equality means two P_i with the only allowable loop.
2. Keep the optimum link (clone 2) and vary the eight choices of double-new old-neighbor mask for XXi. Only the empty set and {0},{2} are legal. Reason: i=1 forbidden by 11XX; both 0 and 2 forbidden by 02XX. Next test an actual extra coupling: Y has the same clone link, and XX0 and XXY are present; vary the eight masks for XYi. These are not the folded double-X tests: e.g. choices containing 0 are now forbidden by XXY0, while without this coupling {0} is legal.
3. Give X the clone-2 link and Y the clone-0 link; vary all eight XYi masks. At most two old neighbors can be met by XY, since adding both 0 and 1 already closes 01XY. As a secondary check, without the second-iteration coupling, the same-clone bound for XY is at most one by the same four-multiset constraints as XX (11XY and 02XY).
4. Analytic stage. If old classes have common weight w/3, and one new type mass x=1−w, the old contribution is 5w³/9; exactly-one-new contribution is Rxw²/3, so at x=0 the derivative is R/3−5/3≤0, equality only for clones. For two clone types of masses s,t let x=s+t. The one-new contribution is always 5xw²/3. Same-clone distribution of the two-new old-neighbor contributions is at most x² w: each XX or YY meets at most one type and XY also meets at most one. For different clones the contribution is at most (x²+2st)w≤3x²w/2. All-new triples XXX,YYY are always forbidden, and XXY and XYY cannot coexist by the four multiset XXYY. Hence possible all-new contribution is at most 3 max(s²t,st²)≤4x³/9. Combining these terms bounds the same-clone density by 5/9−(2/3)x²+(5/9)x³, strictly below 5/9 at x>0; different clones give 5/9−x²/6+x³/18, likewise strictly below 5/9. One legal maximum-score type is the t=0 case. This is a true continuous statement about all allowable masses for this template family, not a grid test.

The 24+24 finite assertions above check discrete link choices, not 48 independent approaches. The model changes after the maximum-score candidates in the first stage are found. These exact local statements have no implication for unrestricted density.

```js
function base03(){
const R=[0,1,2],pairs=R.flatMap(a=>R.filter(b=>b>=a).map(b=>[a,b]));
const key=a=>a.slice().sort((x,y)=>x-y).join("");
const b=new Set(["001","112","022","012"]), p=Object.fromEntries(pairs.map((a,i)=>[key(a),i]));
const rot=(mask,r)=>pairs.reduce((s,a,i)=>s|((mask>>i&1)<<p[key(a.map(a=>(a+r)%3))]),0);
const orbits=Array.from({length:64},(_,i)=>i).filter(i=>i<=rot(i,1)&&i<=rot(i,2));
const wt=i=>pairs.reduce((s,[a,b],k)=>s+((i>>k&1)*(a===b?1:2)),0);
const legal=i=>[...b].every(T=>{const a=[...T].map(Number);return a.some((_,k)=>(i>>p[key(a.filter((_,t)=>t!==k))]&1)===0);});
return {pairs,b:[...b],cases:orbits.map(m=>({m,w:wt(m),legal:legal(m)})),legal:Array.from({length:64},(_,i)=>i).filter(legal),rot:orbits.map(m=>[m,rot(m,1),rot(m,2)])};
}
function rotCheck(){
const R=[0,1,2],base=new Set(["001","112","022","012"]), key=a=>a.slice().sort((x,y)=>x-y).join("");
const P=R.flatMap(a=>R.filter(b=>b>=a).map(b=>[a,b]));
const atoms=n=>Array.from({length:n},(_,i)=>i), quadruples=(a)=>a.flatMap(i=>a.filter(j=>j>=i).flatMap(j=>a.filter(k=>k>=j).flatMap(k=>a.filter(l=>l>=k).map(l=>[i,j,k,l]))));
const w=(B)=>quadruples(atoms(5)).find(q=>q.every((_,j)=>B.has(key(q.filter((_,k)=>k!==j)))));
const cases=[];
for(let mode=0;mode<3;mode++)for(let m=0;m<8;m++){
 const E=new Set(base);
 for(let [b,id] of [[2,3],...(mode>0?[[mode===1?2:0,4]]:[])])for(const p of P)if(base.has(key([...p,b])))E.add(key([...p,id]));
 if(mode===1){E.add("033");E.add("334");} for(let i=0;i<3;i++)if(m>>i&1)E.add(key(mode===0?[3,3,i]:[3,4,i]));
 let fail=w(E);cases.push({mode,m,fail,legal:!fail,size:m.toString(2).replaceAll("0","").length});
}
return cases;
}
const a=base03(),b=rotCheck();
if (a.cases.length!==24 || b.length!==24) throw Error("wrong test count");
if (a.cases.filter(x=>x.legal&&x.w>=5).map(x=>x.m).join()!=="14")throw Error("wrong orbit");
console.log({one:a.cases,extra:b});
```
