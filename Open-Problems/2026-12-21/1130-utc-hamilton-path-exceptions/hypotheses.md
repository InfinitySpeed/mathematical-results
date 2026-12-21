# Hypothesis ledger (four adaptive rounds)

1. **10 assessed.** Five Hamilton-path-conditioned order classes n=3–7 with no terminal edge, then the same five with that edge allowed. Exact subset DP. The original restriction understated the α=2 extremum at n=5–7: allowing the terminal edge yields 3, 4, 4 there, versus 2, 2, 2 without it. Orders are scoped computational hypotheses only. All such labelled graphs can be represented after fixing a path and relabelling; no extrapolation of exact b(2).
2. **6 assessed.** Trial complete attachments to nonincident pieces with two different endpoints in a saturated separator chain. For k=3,...,8, generated designated attachment-location maps and checked uniqueness under every alternating traversal; the first five sizes exhausted, the size-eight run capped at 20,000 maps. No unique witness seen in this template; the cap is not an impossibility proof. This prompted the same-component terminal anchor.
3. **6 assessed.** Distinguish one-piece nesting; multiple unequal pieces; finite excess amplification to a general limit; omission of a separator; omission of a piece terminal; and the unrestricted cycle lift via two degree-two vertices. Analytic constructions and exact cases support all six (see RESULT.md), with 13 multi-piece fixture sequences and 40 + 56 single-deletion checks for recursive and subdivided witnesses.
4. **3 assessed.** Single missing-edge additions on nesting depths 2, 3 and 4: 100 candidates total, no strictly lower independence with all exceptions preserved (six neutral additions). This does not exclude multichord or other gadget improvements.

Total: **25 scoped hypotheses assessed, 25 of the target 50 untested**. A graph/template inside a family is not independently counted as a hypothesis. Deferred: n≥8 exact frontier, multiple simultaneous chord additions, sharp asymptotic upper, exact known-status audit beyond the targeted search, non-clique separators, and longer omission transfers. No claims are made for these.

Outputs:
```json
{
  "fixed": [
    {
      "n": 3,
      "p": 2,
      "e": [
        -1,
        0,
        1,
        -1
      ],
      "ct": [
        0,
        1,
        1,
        0
      ]
    },
    {
      "n": 4,
      "p": 8,
      "e": [
        -1,
        0,
        2,
        -1,
        -1
      ],
      "ct": [
        0,
        1,
        7,
        0,
        0
      ]
    },
    {
      "n": 5,
      "p": 64,
      "e": [
        -1,
        0,
        3,
        3,
        -1,
        -1
      ],
      "ct": [
        0,
        1,
        55,
        8,
        0,
        0
      ]
    },
    {
      "n": 6,
      "p": 1024,
      "e": [
        -1,
        0,
        4,
        4,
        -1,
        -1,
        -1
      ],
      "ct": [
        0,
        1,
        633,
        390,
        0,
        0,
        0
      ]
    },
    {
      "n": 7,
      "p": 32768,
      "e": [
        -1,
        0,
        4,
        5,
        5,
        -1,
        -1,
        -1
      ],
      "ct": [
        0,
        1,
        11246,
        21009,
        512,
        0,
        0,
        0
      ]
    }
  ],
  "nonterminal": [
    {
      "n": 3,
      "p": 1,
      "e": [
        -1,
        -1,
        1,
        -1
      ],
      "ct": [
        0,
        0,
        1,
        0
      ]
    },
    {
      "n": 4,
      "p": 4,
      "e": [
        -1,
        -1,
        2,
        -1,
        -1
      ],
      "ct": [
        0,
        0,
        4,
        0,
        0
      ]
    },
    {
      "n": 5,
      "p": 32,
      "e": [
        -1,
        -1,
        2,
        3,
        -1,
        -1
      ],
      "ct": [
        0,
        0,
        24,
        8,
        0,
        0
      ]
    },
    {
      "n": 6,
      "p": 512,
      "e": [
        -1,
        -1,
        2,
        4,
        -1,
        -1,
        -1
      ],
      "ct": [
        0,
        0,
        242,
        270,
        0,
        0,
        0
      ]
    },
    {
      "n": 7,
      "p": 16384,
      "e": [
        -1,
        -1,
        2,
        5,
        5,
        -1,
        -1,
        -1
      ],
      "ct": [
        0,
        0,
        3978,
        11894,
        512,
        0,
        0,
        0
      ]
    }
  ],
  "incidence": [
    {
      "k": 3,
      "tried": 1,
      "result": null,
      "best": [
        2,
        0
      ],
      "bscore": 2
    },
    {
      "k": 4,
      "tried": 8,
      "result": null,
      "best": [
        2,
        0,
        0
      ],
      "bscore": 2
    },
    {
      "k": 5,
      "tried": 81,
      "result": null,
      "best": [
        2,
        0,
        0,
        0
      ],
      "bscore": 2
    },
    {
      "k": 6,
      "tried": 1024,
      "result": null,
      "best": [
        2,
        0,
        0,
        0,
        0
      ],
      "bscore": 2
    },
    {
      "k": 7,
      "tried": 15625,
      "result": null,
      "best": [
        2,
        0,
        0,
        0,
        0,
        0
      ],
      "bscore": 2
    },
    {
      "k": 8,
      "tried": 20000,
      "result": null,
      "best": [
        2,
        0,
        0,
        0,
        0,
        0,
        0
      ],
      "bscore": 2
    }
  ],
  "control": {
    "out": [
      {
        "i": 1,
        "n": 2,
        "b": 0,
        "subdiv": null
      },
      {
        "i": 2,
        "n": 6,
        "b": 4,
        "subdiv": 8
      },
      {
        "i": 3,
        "n": 10,
        "b": 8,
        "subdiv": 12
      },
      {
        "i": 4,
        "n": 14,
        "b": 12,
        "subdiv": 16
      },
      {
        "i": 5,
        "n": 18,
        "b": 16,
        "subdiv": 20
      }
    ],
    "d": 40,
    "forced": 56,
    "checks": [
      [
        "11",
        9,
        7
      ],
      [
        "12",
        13,
        11
      ],
      [
        "21",
        13,
        11
      ],
      [
        "22",
        17,
        15
      ],
      [
        "111",
        12,
        10
      ],
      [
        "112",
        16,
        14
      ],
      [
        "121",
        16,
        14
      ],
      [
        "211",
        16,
        14
      ],
      [
        "212",
        20,
        18
      ],
      [
        "1111",
        15,
        13
      ],
      [
        "23",
        21,
        19
      ],
      [
        "32",
        21,
        19
      ],
      [
        "11111",
        18,
        16
      ]
    ],
    "chords": [
      {
        "i": 2,
        "count": 6,
        "safe": 0,
        "imp": 0
      },
      {
        "i": 3,
        "count": 28,
        "safe": 2,
        "imp": 0
      },
      {
        "i": 4,
        "count": 66,
        "safe": 4,
        "imp": 0
      }
    ]
  }
}
```
