# Independent exact replay receipt

The package was first frozen at `ff6b9ac04e85bbda716a5cb9f6c340bb82ae9510`. The inverse and forward kernels differ in the order and organization of counting: the inverse scans candidate outcomes with block lookups; the forward sends one-vacancy state weights into destination arrays. Both agree that at size 12 the sole maximizer has score 17726 and is `(10,9,11,7,8,6,5,4,3,2,1,0)` (zero-based). The inverse counted 159,667,200 outcomes explicitly; the forward counted 1,676,505,600 valid last-car extensions. Both share the proved position upper bound that excludes 319,334,400 other outcomes. Forward size 11 was also reproduced with the immutable source, and the direct witness replay exit was zero. This confirms finite sizes 11 and 12 only.

Size-12 forward output:
```json
{"n":12,"best":17726,"winners":[[10,9,11,7,8,6,5,4,3,2,1,0]],"total":null,"transitions":1676505600,"skip":319334400,"posUpper":[28616,22116,19716,17922,16558,15379,14308,13237,12058,10694,8900,6500]}
```
Size-12 inverse output, rerun from the pinned bytes:
```json
{"n":12,"best":17726,"winners":[[10,9,11,7,8,6,5,4,3,2,1,0]],"total":null,"calls":159667200,"skip":319334400,"posUpper":[28616,22116,19716,17922,16558,15379,14308,13237,12058,10694,8900,6500]}
```
