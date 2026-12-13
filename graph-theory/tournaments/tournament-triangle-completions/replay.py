import json,pathlib,subprocess,sys,tempfile
base=pathlib.Path(__file__).resolve().parent
def run(args):return subprocess.check_output(args,cwd=base,text=True)
want=json.loads((base/"expected.json").read_text())
with tempfile.TemporaryDirectory() as td:
    exe=(pathlib.Path(td)/"census")
    subprocess.run(["c++","-O3","-std=c++20",str(base/"orientation_census.cpp"),"-o",str(exe)],check=True)
    got=run([str(exe)])
    assert got.strip()==want["census"].strip()
    print(got,end="")
got=run([sys.executable,"verify_algorithms.py"])
assert got.strip()==want["algorithms"].strip()
print(got,end="")
named=json.loads(run([sys.executable,"named_hypotheses.py"]))
assert named==want["named"]
print("Named graph spectra checked:",len(named))
