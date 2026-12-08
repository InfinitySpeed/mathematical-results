from fractions import Fraction as F
import subprocess,json,time,sys,hashlib
from pathlib import Path
N=int(sys.argv[1])
fn=Path('cap16_finite_wave.json')
data=json.loads(fn.read_text())
assert hashlib.sha256(fn.read_bytes()).hexdigest()==json.loads(Path('cap22_point_parameters_result.json').read_text())['profile_sha256']
fields=[N,data['x']]
for name in ('left','right'):
 t=data[name];fields.append(len(t));fields.extend(v for point in t for v in point)
def atlo(q):
 return sum([F((-1)**k,q**(2*k+1)*(2*k+1)) for k in range(48)])
def athi(q):return atlo(q)+F(1,q**97*97)
pi_lo=F(314159265358979323846,10**20)
assert pi_lo<16*atlo(5)-4*athi(239)
dt=time.monotonic()
raw=int(subprocess.check_output(['./angle_verify'],input=' '.join(map(str,fields)),text=True))
p=F(2*raw,data['x']*500000000000)/pi_lo
print('bins',N,'raw',raw,'p',str(p),float(p),'seconds',time.monotonic()-dt,flush=True)
d=json.loads(Path('cap22_point_parameters_result.json').read_text())
d['angle_raw']=raw;d['angle_bins']=N;d['edge_probability']=str(p);d['pi_lower']=str(pi_lo)
out=Path(f'cap22_params_B{N}.json');out.write_text(json.dumps(d,indent=2))
