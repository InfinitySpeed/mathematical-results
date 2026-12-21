# Hypotheses, four rounds
1. Compare private-color forcing for separate small palettes, reusable paired palettes, and palettes repeated on three rows. Tested by disjointness and parity; the latter cannot obstruct in any assignment. Test candidate pairing formula independently for n=1,…,6: six scoped checks. (9 assessed.)
2. Analyze when a single large list contains at most one obstructed image (false with shared palettes); test two-list containment requirement (proved), and count maximal rectangular incidences independently for n=1,…,5 (five exact enumerations). (7 assessed.)
3. Analyze balanced/nonbalanced incidence components, whether one coefficient works without parity (sharp coefficients differ), and whether fixed-order collision moments have a uniform Poisson approximation despite overlap (proved by row counts). Exhaustive assignment minima for n=1,…,5. (8 assessed.)
4. Sharpness witnesses at n=6,…,12 (seven exact checks), and exact threshold n=1,2 (two proofs). (9 assessed.)

Total 33 hypotheses assessed, 17 left untested. Distinct graph/list configurations inside the enumerations do not add to this count. Remaining hypotheses include exact thresholds n≥3, interactions between parity repair and the rectangular matching bound, and improved asymptotic constants beyond constant factors. Four stages are structural proof/computation, not 50 confirmations.
```json
{
  "rectangular": {
    "result": [
      {
        "n": 1,
        "all": 1,
        "mx": 2,
        "w": [
          1,
          1
        ]
      },
      {
        "n": 2,
        "all": 10,
        "mx": 6,
        "w": [
          3,
          3,
          3
        ]
      },
      {
        "n": 3,
        "all": 126,
        "mx": 8,
        "w": [
          3,
          3,
          5,
          5
        ]
      },
      {
        "n": 4,
        "all": 2002,
        "mx": 12,
        "w": [
          3,
          3,
          3,
          12,
          12
        ]
      },
      {
        "n": 5,
        "all": 38760,
        "mx": 16,
        "w": [
          3,
          3,
          5,
          5,
          24,
          24
        ]
      },
      {
        "n": 6,
        "w": [
          3,
          3,
          3,
          12,
          12,
          48,
          48
        ],
        "mx": 24
      },
      {
        "n": 7,
        "w": [
          3,
          3,
          6,
          6,
          24,
          24,
          96,
          96
        ],
        "mx": 32
      },
      {
        "n": 8,
        "w": [
          3,
          3,
          3,
          12,
          12,
          48,
          48,
          192,
          192
        ],
        "mx": 48
      },
      {
        "n": 9,
        "w": [
          3,
          3,
          6,
          6,
          24,
          24,
          96,
          96,
          384,
          384
        ],
        "mx": 64
      },
      {
        "n": 10,
        "w": [
          3,
          3,
          3,
          12,
          12,
          48,
          48,
          192,
          192,
          768,
          768
        ],
        "mx": 96
      },
      {
        "n": 11,
        "w": [
          3,
          3,
          6,
          6,
          24,
          24,
          96,
          96,
          384,
          384,
          1536,
          1536
        ],
        "mx": 128
      },
      {
        "n": 12,
        "w": [
          3,
          3,
          3,
          12,
          12,
          48,
          48,
          192,
          192,
          768,
          768,
          3072,
          3072
        ],
        "mx": 192
      }
    ],
    "controls": [
      {
        "n": 1,
        "q": 2,
        "pred": 2,
        "ordered": 2,
        "pc": 2
      },
      {
        "n": 2,
        "q": 3,
        "pred": 3,
        "ordered": 6,
        "pc": 3
      },
      {
        "n": 3,
        "q": 4,
        "pred": 24,
        "ordered": 48,
        "pc": 24
      },
      {
        "n": 4,
        "q": 5,
        "pred": 100,
        "ordered": 400,
        "pc": 100
      },
      {
        "n": 5,
        "q": 6,
        "pred": 1350,
        "ordered": 5400,
        "pc": 1350
      },
      {
        "n": 6,
        "q": 7,
        "pred": 9261,
        "ordered": 74088,
        "pc": 9261
      }
    ]
  },
  "minimumInjective": [
    {
      "n": 1,
      "q": 2,
      "cases": 1,
      "best": 2,
      "at": [
        [
          0
        ]
      ]
    },
    {
      "n": 2,
      "q": 3,
      "cases": 4,
      "best": 6,
      "at": [
        [
          0,
          3
        ],
        [
          3,
          0
        ]
      ]
    },
    {
      "n": 3,
      "q": 4,
      "cases": 42,
      "best": 40,
      "at": [
        [
          0,
          2,
          2
        ],
        [
          2,
          0,
          2
        ],
        [
          2,
          2,
          0
        ]
      ]
    },
    {
      "n": 4,
      "q": 5,
      "cases": 1620,
      "best": 384,
      "at": [
        [
          0,
          1,
          2,
          2
        ],
        [
          1,
          0,
          2,
          2
        ],
        [
          2,
          2,
          0,
          1
        ],
        [
          2,
          2,
          1,
          0
        ]
      ]
    },
    {
      "n": 5,
      "q": 6,
      "cases": 222190,
      "best": 4746,
      "at": [
        [
          0,
          1,
          1,
          2,
          2
        ],
        [
          1,
          0,
          2,
          1,
          2
        ],
        [
          1,
          2,
          0,
          2,
          1
        ],
        [
          2,
          1,
          2,
          0,
          1
        ],
        [
          2,
          2,
          1,
          1,
          0
        ]
      ]
    }
  ]
}
```
