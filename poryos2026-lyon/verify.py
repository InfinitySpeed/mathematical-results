import json
import sys
import mamut_routing_lib as l
from mamut_routing_lib.enums import ObjectiveFunction
p,old,new=sys.argv[1:]
def check(file):
    x=json.load(open(file))
    kw=dict(objective_function=ObjectiveFunction.MONO_COST)
    a=l.evaluate_exact(p,x['routes'],backend='native',**kw)
    b=l.evaluate_exact(p,x['routes'],backend='python',**kw)
    assert a.cost==b.cost and a.display_cost==b.display_cost==x['cost']
    print(x['instance_name'],str(a.cost),a.display_cost,len(x['routes']))
    return a
a,b=check(old),check(new)
assert b.cost<a.cost
