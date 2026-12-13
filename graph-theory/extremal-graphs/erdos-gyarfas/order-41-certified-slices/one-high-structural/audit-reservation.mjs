// Exact local cross-check of the third-start obstruction. Run with Node.js.
function paths(g, at, n, visit, used = [at]) {
  if (n === 0) { visit(used); return; }
  for (const b of g[at]) if (!used.includes(b))
    paths(g, b, n - 1, visit, [...used, b]);
}
for (const kind of [12, 23]) {
  const edges = kind === 12 ? [[0,1],[1,4],[4,5],[1,5]] :
    [[0,1],[1,2],[2,4],[4,5],[2,5]];
  const b = kind === 12 ? 1 : 2;
  for (let len = 1; len <= 4; len++) {
    let count = 0, survivors = 0;
    function test(path) {
      count++;
      const g = Array.from({length: 9}, () => new Set());
      const add = (i,j) => {g[i].add(j); g[j].add(i);};
      for (const [i,j] of edges) add(i,j);
      for (let i=1;i<path.length;i++) add(path[i-1],path[i]);
      if ([...g[5]].some(i => i !== 4 && i !== b)) return;
      const good = [0,1,3], badC = i => i===4 || i===5;
      for (const [i,d] of [[0,kind===12 ? 2 : 3], [1,kind===12 ? 1 : 2], [3,len]]) {
        let min=Infinity, forbidden=false;
        const partners=new Set();
        for (let k=1;k<=4;k++) paths(g,i,k,P=>{
          const j=P[k];
          if (badC(j)) min=Math.min(min,k);
          if (k===4 && !badC(j)) forbidden=true;
          if ((k===2 || k===3) && good.includes(j)) partners.add(j);
        });
        if (min!==d || forbidden || partners.size>1 ||
            [...partners].some(j=>g[i].has(j)) ||
            good.filter(j=>g[i].has(j)).length>1) return;
      }
      survivors++;
    }
    function list(path, left) {
      if (!left) {test([...path,b,5]); return;}
      for (const i of [0,1,2,6,7,8]) if (i!==b && !path.includes(i)) list([...path,i],left-1);
    }
    if (len===1) test([3,5]); else list([3],len-2);
    console.log(kind,len,count,survivors);
    if (count!==[1,1,5,20][len-1] || survivors)
      throw Error("Unexpected result");
  }
}
