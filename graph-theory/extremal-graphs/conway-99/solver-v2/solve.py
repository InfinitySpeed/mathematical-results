#!/usr/bin/env python3
"""CPU-only driver. The C++ kernel and DIMACS files do not depend on Python."""
import argparse
import hashlib
from contextlib import contextmanager
import json
from pathlib import Path
import re
import resource
import subprocess as sp
import sys
import time

def digest(p):
    with p.open("rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()

def compact(model, path, n):
    tokens = []
    with model.open() as f:
        for ln in f:
            if ln.startswith("v "):
                tokens.extend(v for v in map(int, ln.split()[1:]) if 0 < abs(v) <= n)
    if {abs(v) for v in tokens if abs(v)>1} != set(range(2, n+1)):
        raise ValueError("solver did not return every edge variable")
    path.write_text("s SATISFIABLE\n" + "".join("v " + " ".join(map(str, tokens[i:i+24])) + " 0\n"
                          for i in range(0, len(tokens), 24)))

def join(base, acc, dst):
    with base.open("rb") as f, dst.open("wb") as o:
        _, _, n, m = f.readline().split()
        o.write(b"p cnf %s %d\n" % (n, int(m)+len(acc)))
        while b := f.read(1 << 20):
            o.write(b)
        for line in acc:
            o.write(line + b"\n")

def paired(a):
    p = argparse.ArgumentParser()
    p.add_argument("work", type=Path)
    p.add_argument("--solver", default="kissat")
    p.add_argument("--incremental",help="optional persistent CaDiCaL bridge executable")
    p.add_argument("--verifier")
    p.add_argument("--kernel", default=str(Path(__file__).with_name("conway").absolute()))
    p.add_argument("--seconds", type=float, default=20)
    p.add_argument("--runs", type=int, default=20)
    p.add_argument("--lazy", action="store_true")
    p.add_argument("--mini", action="store_true")
    p.add_argument("--mini-cut-control", action="store_true")
    p.add_argument("--no-rules", action="store_true")
    p.add_argument("--no-factor", action="store_true")
    p.add_argument("--no-corners", action="store_true")
    p.add_argument("--no-prisms", action="store_true")
    p.add_argument("--no-profile", action="store_true")
    p.add_argument("--no-global", action="store_true")
    p.add_argument("--no-canon", action="store_true")
    p.add_argument("--no-local-filters", action="store_true")
    p.add_argument("--no-root-max", action="store_true")
    p.add_argument("--no-root-prop", action="store_true")
    p.add_argument("--all-factors", action="store_true")
    p.add_argument("--no-spectral", action="store_true")
    p.add_argument("--eager-overlap", action="store_true")
    p.add_argument("--keep-degree", action="store_true")
    p.add_argument("--target", type=int)
    p.add_argument("--axes")
    p.add_argument("--root-triangle",type=int,choices=(0,1))
    p.add_argument("--corner-control", action="store_true")
    p.add_argument("--factor-control", action="store_true")
    p.add_argument("--replay", action="store_true")
    return p.parse_args(a)

def inspect(kernel, opts, model):
    r = sp.run([kernel, "inspect", str(model), *opts], stdout=sp.PIPE, stderr=sp.PIPE)
    if r.returncode not in (10,20):
        raise RuntimeError(r.stderr.decode())
    output = r.stdout.splitlines()
    for line in output:
        if not re.fullmatch(rb"(?:-?[0-9]+ )*0", line):
            raise RuntimeError("invalid emitted clause")
    return r.returncode, output, r.stderr.decode().strip()

def retained(p):
    t = p.target if p.target is not None else (1 if p.mini else 117)
    return (7 if p.mini else 3487)+(0 if p.no_global or not t else (9 if p.mini else 1485))

def options(p):
    o = []
    for k in ("mini", "mini_cut_control", "lazy", "no_rules", "no_factor", "no_corners", "no_prisms", "no_profile", "keep_degree", "corner_control", "factor_control", "no_global", "no_canon", "no_local_filters", "no_root_max", "no_root_prop", "all_factors", "no_spectral", "eager_overlap"):
        if getattr(p,k):
            o += ["--" + k.replace("_","-")]
    for k in ("target", "axes", "root_triangle"):
        if getattr(p,k) is not None:
            o += ["--" + k.replace("_","-"), str(getattr(p,k))]
    return o

def verify(p, cnf, proof):
    if p.verifier is None:
        return "UNSAT_UNVERIFIED"
    rr=sp.run([p.verifier, str(cnf), str(proof)], capture_output=True, timeout=max(30,p.seconds))
    (p.work/"verify.txt").write_bytes(rr.stdout+rr.stderr)
    return "UNSAT_VERIFIED" if b"s VERIFIED" in rr.stdout.splitlines() else "UNSAT_UNVERIFIED"

def replay(p):
    obj = json.loads((p.work/"result.json").read_text())
    base = p.work/"replay-base.cnf"
    sp.run([p.kernel,"gen",str(base),*obj["options"]],check=True)
    if digest(base)!=obj["base_sha256"]:
        raise RuntimeError("base CNF mismatch")
    cuts = {}
    for e in obj["batches"]:
        status, lines, _ = inspect(p.kernel,obj["options"],p.work/e["model"])
        if status != e["inspect"]:
            raise RuntimeError("model status mismatch")
        if status == 20:
            return {"status":"SAT_VERIFIED"}
        cuts.update(dict.fromkeys(lines))
    if obj["status"].startswith("UNSAT"):
        f = p.work/"replay.cnf"
        join(base,cuts,f)
        if digest(f)!=obj["final_cnf_sha256"]:
            raise RuntimeError("final CNF mismatch")
        if "proof_sha256" not in obj:
            return {"status":"UNSAT_UNVERIFIED","cuts":len(cuts)}
        if digest(p.work/"proof.drat")!=obj["proof_sha256"]:
            raise RuntimeError("certificate mismatch")
        return {"status":verify(p,f,p.work/"proof.drat"),"cuts":len(cuts)}
    return {"status":"UNKNOWN","replayed_cuts":len(cuts)}

@contextmanager
def bridge(executable, formula, keep):
    if executable is None:
        yield None
        return
    with sp.Popen([executable,str(formula),str(keep)],stdin=sp.PIPE,stdout=sp.PIPE,
                  bufsize=65536) as proc:
        try:
            if proc.stdout.readline().strip()!=b"ready":
                raise RuntimeError("incremental backend failed to initialize")
            yield proc
        finally:
            if proc.poll() is None:
                try:
                    proc.stdin.write(b"quit\n");proc.stdin.flush()
                    proc.wait(timeout=2)
                except (OSError,sp.TimeoutExpired):
                    proc.kill();proc.wait()

def queried(proc, added, budget, out):
    if budget<=0:raise sp.TimeoutExpired("incremental",0)
    request=b"".join(l+b"\n" for l in added)+("solve %d\n"%max(1,int(budget*1000))).encode()
    proc.stdin.write(request);proc.stdin.flush()
    with out.open("wb") as stream:
        first=proc.stdout.readline().strip()
        code={b"s SATISFIABLE":10,b"s UNSATISFIABLE":20,b"s UNKNOWN":0}.get(first)
        if code is None:raise RuntimeError("invalid incremental result")
        stream.write(first+b"\n")
        while True:
            l=proc.stdout.readline()
            if l==b".\n":break
            if not l or not l.startswith(b"v "):raise RuntimeError("invalid incremental witness")
            stream.write(l)
    return code

def run(p):
    p.work.mkdir(parents=True,exist_ok=False)
    opts=options(p)
    base=p.work/"base.cnf"; cnf=p.work/"final.cnf"
    proof=p.work/"proof.drat"
    start=time.monotonic()
    sp.run([p.kernel,"gen",str(base),*opts],check=True)
    generated=time.monotonic()-start
    cuts={}
    obj={"status":"UNKNOWN","options":opts,"base_sha256":digest(base),"runs":0,"batches":[],
         "generation_seconds":round(generated,5),"cnf_bytes":base.stat().st_size}
    obj["backend"]="incremental" if p.incremental else "restart"
    with bridge(p.incremental,base,retained(p)) as inc:
     for i in range(p.runs):
        if time.monotonic()-start>=p.seconds: break
        out=p.work/f"solver-{i}.txt"; proof.unlink(missing_ok=True)
        try:
            obj["runs"]+=1
            if inc:
                code=queried(inc,pending if i else [],p.seconds-(time.monotonic()-start),out)
            else:
                join(base,cuts,cnf)
                with out.open("wb") as f:
                    code=sp.run([p.solver,"-q",str(cnf),str(proof)],stdout=f,stderr=sp.STDOUT,
                                timeout=max(.01,p.seconds-(time.monotonic()-start))).returncode
        except sp.TimeoutExpired:
            obj["reason"]="time budget";proof.unlink(missing_ok=True);break
        if code==20:
            if inc:
                join(base,cuts,cnf)
                obj["final_cnf_sha256"]=digest(cnf)
                verify_log=p.work/"proof-solver.txt"
                try:
                    with verify_log.open("wb") as f:
                        legal=sp.run([p.solver,"-q",str(cnf),str(proof)],stdout=f,stderr=sp.STDOUT,
                                      timeout=max(.05,p.seconds-(time.monotonic()-start))).returncode
                except sp.TimeoutExpired:
                    legal=0
                if legal!=20:
                    proof.unlink(missing_ok=True)
                    obj["status"]="UNSAT_UNVERIFIED"
                    obj["reason"]="proof backend did not finish on the frozen formula"
                    break
            obj["final_cnf_sha256"]=digest(cnf)
            obj["proof_sha256"]=digest(proof)
            obj["status"]=verify(p,cnf,proof)
            break
        if inc and code==0:
            obj["reason"]="time budget";break
        if code!=10:
            obj["reason"]=f"backend exit {code}";break
        model=p.work/f"model-{i}.txt"
        compact(out,model,retained(p))
        status, lines, info=inspect(p.kernel,opts,model)
        obj["batches"].append({"model":model.name,"inspect":status,"info":info})
        out.unlink()
        if status==20:
            obj["status"]="SAT_VERIFIED";proof.unlink(missing_ok=True);break
        pending=list(dict.fromkeys(l for l in lines if l not in cuts))
        before=len(cuts);cuts.update(dict.fromkeys(pending))
        if before==len(cuts):raise RuntimeError("no progress after a rejected assignment")
    obj["elapsed_seconds"]=round(time.monotonic()-start,5)
    obj["peak_child_rss_kib"]=resource.getrusage(resource.RUSAGE_CHILDREN).ru_maxrss
    obj["cuts"]=len(cuts)
    (p.work/"result.json").write_text(json.dumps(obj,indent=2)+"\n")
    return obj

if __name__=="__main__":
    p=paired(sys.argv[1:])
    result=replay(p) if p.replay else run(p)
    print(json.dumps(result,indent=2))
    sys.exit(0 if result["status"].endswith("_VERIFIED") else 1)
