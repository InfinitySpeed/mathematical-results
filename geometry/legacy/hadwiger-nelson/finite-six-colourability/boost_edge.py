from fractions import Fraction as F
import cap22_finite_star as s
import json,time
baseline=s.check(s.p)
print('ball-verified p upper',baseline,flush=True)
rows=s.source_data()
native=s.saturated_boxes()
separate=[r for r in rows if r[3]]
p0=F(baseline['edge_probability_upper'])
print('rows ready',len(rows),len(separate),flush=True)
def can(beta):
 checks=[s.power_certificate(rows,23,beta)]
 for d in range(24,28):
  h=s.large_degree(native,d)
  if h<beta:checks.append(s.power_certificate(separate,d,beta-h))
 assert s.large_degree(native,28)>=beta
 return checks
beta=F(8031,10**12)
proof=can(beta)
eff=p0-2*beta/3
m=(eff.denominator-1)//eff.numerator
assert m == 245592
print('VERIFIED',str(beta),str(p0),str(eff),m,flush=True)
d={'beta':str(beta),'p_upper':str(p0),'effective':str(eff),'edges':m,'certificates':proof}
with open('boost_edge_result.json','w') as f:json.dump(d,f,indent=2)
