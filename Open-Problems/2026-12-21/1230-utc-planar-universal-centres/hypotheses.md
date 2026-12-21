# Four rounds of work

1. **4 exact tests.** Enumerate signs at orders 4 through 7 modulo global reflection and record all centre-count histograms. They all pass; move from semicircles to arbitrary two-page paths using forced intersections and winding.
2. **7 tests.** Eight-vertex baseline pattern replay; four independent literal predicate samples at orders 4 through 7 (800 sign assignments per order); geometric transfer to arbitrary two-page fillings; exact extremizer for five vertices in the semicircle class.
3. **6 tests.** Wider integer-knot path search at orders 5,6,7 (48 starts each, exploratory, no counterexample); examine affine parity model ranks through orders 4,5,6 and derive the proof of its sufficiency. No numerical claim from these searches.
4. **5 tests.** Exact arbitrary-drawing parity image tests at orders 4 and 5, limiting approximation transfer, and exploratory higher-order parity searches at orders 6 and 7. Order six had an abstract pattern with no centre *certified by odd parity*; this is a limitation of that test, not a geometric counterexample.

**22 tests, 28 not pursued.** No perfect independence between stages claimed, and enumeration cases are not counted as separate hypotheses. The all-map order-six and -seven cases and the smallest general counterexample remain unresolved.

```json
{
  "semi": [
    {
      "n": 4,
      "bad": 0,
      "covered": 32,
      "hist": {
        "4": 24,
        "10": 8
      }
    },
    {
      "n": 5,
      "bad": 0,
      "covered": 512,
      "hist": {
        "5": 288,
        "6": 64,
        "7": 32,
        "8": 16,
        "9": 32,
        "10": 16,
        "12": 32,
        "13": 32
      }
    },
    {
      "n": 6,
      "bad": 0,
      "covered": 16384,
      "hist": {
        "4": 288,
        "5": 2112,
        "6": 4352,
        "7": 3264,
        "8": 1984,
        "9": 1856,
        "10": 768,
        "11": 768,
        "12": 352,
        "13": 128,
        "14": 256,
        "15": 64,
        "16": 192
      }
    },
    {
      "n": 7,
      "bad": 0,
      "covered": 1048576,
      "hist": {
        "2": 768,
        "3": 2880,
        "4": 20096,
        "5": 65728,
        "6": 155200,
        "7": 228416,
        "8": 222976,
        "9": 148992,
        "10": 93184,
        "11": 50688,
        "12": 27008,
        "13": 12608,
        "14": 7872,
        "15": 5376,
        "16": 2304,
        "17": 1536,
        "18": 1408,
        "19": 1408,
        "20": 128
      }
    }
  ],
  "parity": [
    {
      "N": 64,
      "zero": 0,
      "first": null,
      "h": [
        [
          4,
          7
        ],
        [
          10,
          30
        ],
        [
          12,
          5
        ],
        [
          14,
          18
        ],
        [
          16,
          4
        ]
      ]
    },
    {
      "N": 1048576,
      "zero": 0,
      "first": null,
      "h": [
        [
          5,
          672
        ],
        [
          6,
          3180
        ],
        [
          7,
          2940
        ],
        [
          8,
          5880
        ],
        [
          9,
          13760
        ],
        [
          10,
          16884
        ],
        [
          11,
          23160
        ],
        [
          12,
          27840
        ],
        [
          13,
          40220
        ],
        [
          14,
          49800
        ],
        [
          15,
          60512
        ],
        [
          16,
          63240
        ],
        [
          17,
          66300
        ],
        [
          18,
          76080
        ],
        [
          19,
          78240
        ],
        [
          20,
          79752
        ],
        [
          21,
          75180
        ],
        [
          22,
          73960
        ],
        [
          23,
          65880
        ],
        [
          24,
          52680
        ],
        [
          25,
          54360
        ],
        [
          26,
          37380
        ],
        [
          27,
          28140
        ],
        [
          28,
          17900
        ],
        [
          29,
          14160
        ],
        [
          30,
          9164
        ],
        [
          31,
          4920
        ],
        [
          32,
          3000
        ],
        [
          33,
          1560
        ],
        [
          34,
          960
        ],
        [
          35,
          240
        ],
        [
          36,
          540
        ],
        [
          37,
          60
        ],
        [
          40,
          32
        ]
      ]
    }
  ],
  "literal": {
    "mask": 3312152,
    "lowerEdges": [
      [
        0,
        4
      ],
      [
        0,
        5
      ],
      [
        1,
        4
      ],
      [
        1,
        6
      ],
      [
        2,
        5
      ],
      [
        2,
        7
      ],
      [
        3,
        6
      ],
      [
        3,
        7
      ]
    ],
    "seeds": 3200,
    "threshold": [
      [
        4,
        4
      ],
      [
        5,
        5
      ],
      [
        6,
        4
      ],
      [
        7,
        2
      ]
    ]
  },
  "bends": [
    [
      5,
      5,
      48
    ],
    [
      6,
      4,
      48
    ],
    [
      7,
      2,
      48
    ]
  ],
  "paritySearch": [
    {
      "n": 6,
      "best": 0,
      "cap": 1849,
      "at": "416beb1be44"
    },
    {
      "n": 7,
      "best": 1,
      "cap": 51200,
      "at": "450f37a56f0231f890e86"
    }
  ]
}
```
