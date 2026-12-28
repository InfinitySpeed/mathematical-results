import json
cases=0
for w in range(1,129):
    for r in range(10001):
        m=r+w; upper=4*r+w
        # independent direct scan of all powers, no assumption about least matching residue
        power=1 << ((m-1).bit_length())
        direct=False
        while power<=upper:
            if (power-m)%3==0:
                direct=True;break
            power*=2
        def dyadic(x): return x>0 and x&(x-1)==0
        predicted=m%3!=0 and not any(dyadic(m-3*j) for j in range(1,(w-1)//4+1))
        assert direct==predicted,(r,w,direct,predicted)
        cases+=1
print(json.dumps({"arbitrary_weight_cases":cases,"failures":0}))
