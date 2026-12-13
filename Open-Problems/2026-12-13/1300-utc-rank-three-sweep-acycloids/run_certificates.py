import argparse,itertools,json,os,pathlib,subprocess,tempfile
from cnf import gen
def comps(n):
    if not n:
        yield ();return
    for i in range(1,n+1):
        for p in comps(n-i):
            yield (i,)+p
def shape_set(n):
    return [s for s in comps(n) if 1<len(s)<n and s<=s[::-1]]
def jobs():
    batches=[("n5",5,"general",None,None,False),
             ("n6-rank3",6,"general",3,None,False),
             ("n6-simple-min",6,"simple",None,119,False),
             ("n6-min",6,"general",None,119,False),
             ("n6-unique",6,"general",None,120,True)]
    for label,n,kind,rank,cap,unique in batches:
        for shape in shape_set(n):
            yield label,n,kind,shape,rank,cap,unique
if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("--batch",action="append",default=[])
    p.add_argument("--keep-proofs",type=pathlib.Path)
    args=p.parse_args()
    root=pathlib.Path(__file__).resolve().parent
    with tempfile.TemporaryDirectory() as td:
        td=pathlib.Path(td)
        micro=td/"micro";rup=td/"rup"
        subprocess.run(["cc","-O3","-std=c11",str(root/"microsat-rup.c"),"-o",str(micro)],check=True)
        subprocess.run(["c++","-O3","-std=c++20",str(root/"rup.cpp"),"-o",str(rup)],check=True)
        hit=0
        for label,n,kind,shape,rank,cap,unique in jobs():
            if args.batch and label not in args.batch:continue
            base=gen(n,kind,shape,rank,cap,unique)
            f=td/"input.cnf";q=td/"proof.rup"
            f.write_text(base.dimacs())
            with q.open("w") as proof:subprocess.run([str(micro),str(f)],check=True,stdout=proof)
            r=subprocess.run([str(rup),str(f),str(q)],check=True,capture_output=True,text=True)
            print(label,shape,base.n,len(base.clauses),r.stdout.strip(),flush=True)
            if args.keep_proofs:
                args.keep_proofs.mkdir(parents=True,exist_ok=True)
                name=label+"-"+"-".join(map(str,shape))
                for path,ext in ((f,".cnf"),(q,".rup")):
                    import gzip
                    with gzip.open(args.keep_proofs/(name+ext+".gz"),"wb") as out:out.write(path.read_bytes())
            hit+=1
        print("Exact independent proof obligations replayed:",hit)
