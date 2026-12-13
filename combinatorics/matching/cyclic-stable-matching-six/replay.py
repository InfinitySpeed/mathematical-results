import json,os,subprocess,sys
D=json.load(open("certificates.json"))
def data(label):
    return "\n".join(" ".join(map(str,row)) for row in D[label]["lists"])+"\n"
subprocess.run([sys.executable,"verify_lower.py"],check=True)
raw_success=[0]*4
for label,row in D.items():
    text=data(label)
    other=subprocess.run(["./upper",],input=text+" ".join(map(str,row["upper"]))+"\n",check=True,text=True,capture_output=True)
    assert "matchings=25401600 unblocked=0" in other.stdout
    print(label,other.stdout.strip(),flush=True)
    env=dict(os.environ,FULL_COVER="1")
    scan=subprocess.run(["./deletions","deletions","0","343"],input=text,env=env,check=True,text=True,capture_output=True)
    subtotal=[]
    for line in scan.stdout.splitlines():
        if line.startswith("D "):
            _,i,n,first,*z=line.split()
            assert len(z)==18 and set(z)=={"720"}
            subtotal.append(int(n))
    assert len(subtotal)==343 and min(subtotal)==(138 if label=="I" else 98)
    subprocess.run([sys.executable,"verify_cover.py",label],input=scan.stdout,text=True,check=True)
    r=subprocess.run(["./deletions","robust","0","343","4"],input=text,check=True,text=True,capture_output=True)
    stats=[]
    for line in r.stdout.splitlines():
        if line.startswith("R "):
            _,i,n,*t=line.split()
            stats.append(list(map(int,t)))
    assert len(stats)==343
    for v in range(4):raw_success[v]+=sum(a[4*v+1]-a[4*v+2] for a in stats)
assert raw_success==[10714,59146,151051,194087]
print("Common-certificate table replayed:",raw_success)
