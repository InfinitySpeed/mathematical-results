import subprocess,io,zipfile,hashlib,json,sys,copy
from fractions import Fraction
assert not sys.flags.optimize
u='https://zenodo.org/api/records/24730598/files/gcy-p78-autocorrelation-1c-upper-v2.zip/content'
d=open(sys.argv[1],'rb').read() if len(sys.argv)>1 else subprocess.check_output(['curl','-LsSf','--max-time','20',u])
assert hashlib.sha256(d).hexdigest()=='b4c5acdc5d88c775f9cf235b00133153dcb90f178a58d81a6f65d5d11219d7e9'
z=zipfile.ZipFile(io.BytesIO(d)); p=next(x for x in z.namelist() if x.endswith('verify_bundle.py')); ls=z.read(p).decode().splitlines()
met=z.read(next(x for x in z.namelist() if x.endswith('cert_1c_upper_nonlinear.json')))
assert hashlib.sha256(met).hexdigest()=='f1471a02e88a27d5f7b39d24f74a2e9389ad4223fee63af244522a7b15707a71'
parts='\n'.join(ls[255:258]+ls[280:539]+ls[609:1003])
def patch(old,new):
 global parts
 assert parts.count(old)>=1,old
 parts=parts.replace(old,new,1)
patch('lo_p12_fr = Fraction(176, 1000)','lo_p12_fr = Fraction(172, 1000)')
patch('ss_phi_lb = iv_sub(iv_sq(al_iv), iv_mul(curv_iv, T2_S_pt))','ss_phi_lb = iv_sq(al_iv)')
patch('com_loss_ub = iv_div(iv_mul(iv_mul(iv_sub(iv_from_int(1), al_iv), M2_iv), T2_S_pt), iv_scale_int(2, al_iv))','\n        kr=iv_from_int(0)\n        for n in range(1,K_m+1):\n            kr=iv_add(kr,iv_mul(iv_from_frac(max(Fraction(0), ah_fr*w_rat[n]+q_rat[n])),iv_sq(iv_scale_int(n,x_iv))))\n        com_loss_ub=iv_div(iv_mul(kr,T2_S_pt),al_iv)')
patch('JE = iv_add(J_tau_pt, E_1_pt)','JE = J_tau_pt')
patch('iv_scale_int(4, a_max_pt), E_1_pt','iv_scale_int(4, iv_mul(a_max_pt,iv_sub(iv_from_int(1),a_max_pt))), E_1_pt')
patch('iv_scale_int(4, ah), E_1_pt','iv_scale_int(4, iv_mul(ah,iv_sub(iv_from_int(1),ah))), E_1_pt')
patch('if not iv_ge(al_eff, M2_ub):','if not iv_ge(a1_lb, M2_ub):')
patch('rhs_ub = iv_add(iv_sq(ah), iv_mul(iv_sub(iv_from_int(1), ah), M2_ub))','\n        om=iv_sub(iv_from_int(1),ah)\n        kappa=iv_div(T2_r1_pt,iv_scale_int(2,rho2))\n        mh=iv_div(num_2_pt,iv_sub(ah,iv_div(kappa,ah)))\n        lhs1=iv_add(iv_mul(ah,a1_lb),iv_mul(om,M2_ub))\n        lhs2=iv_add(iv_sq(ah),iv_mul(om,mh))\n        rhs_ub=max(lhs1,lhs2,key=lambda s:s[1])')
patch('and iv_lt(a_max_pt, iv_from_int(1))','and iv_lt(a_max_pt, iv_from_frac(Fraction(1,2)))')
patch('rm_max = iv_div(iv_sub(JE, iv_sqrt(disc_max)), iv_scale_int(2, a_max_pt))','rm_max = iv_div(iv_scale_int(2,E_1_pt),iv_add(JE,iv_sqrt(disc_max)))')
space={'Fraction':Fraction}; exec(parts,space); V=space['verify_1c_stdlib']; E=space['VerificationError']
c=json.loads(met)
a,b,S,rho,alo=map(Fraction,('11/2500','1/3','7529/500000','329/200000','807739/2000000'))
c['concentration_params'].update(r=str(a),alpha=str(b),S=str(S),rho=str(rho),r1=str((1+b)*a/2),r2=str((1-b)*a/2),pass12_subintervals=4096,a_min_cert=str(alo))
ext=copy.deepcopy(c['leaves'][0]); al0fr=Fraction(ext['a_lo']); ext['a_lo']=str(alo);ext['a_hi']=str(al0fr);ext['u0']=str(Fraction(ext['u0'])-(al0fr-alo));c['leaves'].insert(0,ext)
c['bound_rational']='205383578429/500000000000'
r=V(c);print('CERTIFIED',r['bound_reduced'])
for zz in ('J_tau_lb','a_max_ub','E_1_ub','min_gap_lo','min_slack_lo'):
 print(zz,space['frac_floor_str'](r[zz],18),space['frac_ceil_str'](r[zz],18))
print('cert bounds', [space['frac_floor_str'](q['gap_lo'],15) for q in r['leaves']])
try:
 c['bound_rational']='410767150/1000000000';V(c);raise RuntimeError('negative control unexpectedly accepted')
except E as e: print('negative control rejected',e)
