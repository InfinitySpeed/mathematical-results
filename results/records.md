# Public records and best-known entries

[← Results catalogue](README.md)

These are externally listed or acknowledged **best-known bounds or feasible solutions** in the stated scopes. They are the relevant kind of worldwide benchmark record, not proofs of an optimum. “Listed” refers to the linked public record, not a guarantee of rank across every source or after the publication date.

## Externally recorded results

| Scope | Recorded result | Public evidence and local dossier |
| :--- | :--- | :--- |
| ORTEC2022 asymmetric vehicle routing, MonoCost | **13** incumbent-verified improvements; one uses the explicitly corrected-window instance | [Maintainer’s change log](https://github.com/ANR-MAMUT/MAMUT-routing-Ortec2022/blob/main/CHANGELOG.md#2026-12-09) · [Local dossier](../optimization/routing/ortec2022-vrptw/) |
| Poryos2026 Euclidean vehicle routing, Lyon and San Francisco | **256,760.567 m** with 35 routes; **1,201,363.051 m** with 76 routes | [Maintainer verification](https://github.com/ANR-MAMUT/MAMUT-routing-Poryos2026/issues/3) · [Lyon](../optimization/routing/poryos2026-lyon/) · [San Francisco](../optimization/routing/poryos2026-san-francisco/). Metrics are straight-line benchmark distances. |
| CVRPLib XTW-n280 | **42,839** with 17 routes | [Official bound history and attribution](https://galgos.inf.puc-rio.br/cvrplib/en/bounds/774) · [Local dossier](../optimization/routing/cvrplib-xtw-n280/), which preserves the older 42,966 witness, not the official route. |
| Binary covering array, strength 8 on 16 columns | **1,088 rows** versus 1,245 in the earlier comparator (12.6% fewer) | [ca-tools certified table file](https://github.com/chrispbsmolen/ca-tools/blob/main/table/arrays/CA_1088_8_16_2.txt) · [Archived comparison](reference-catalogue.md#covering-designs-covering-codes-and-testing). Not an exact minimum. |

## Historical or superseded

- **Van der Waerden W(7,4):** our checked 10,866, improving 10,845 at the time, was surpassed by Rodrigue Roland's **10,890**. [Catalogue and attribution](https://leapsinbounds.org/constants/van-der-waerden-7-4/) · [Local certificate](../combinatorics/ramsey-theory/van-der-waerden/).
- **Van der Waerden W(9,4):** our checked improvement **31,448 → 31,590** was subsequently surpassed by pinetail-a’s 32,133 and then Rodrigue Roland’s **32,239**. [Catalogue and attribution](https://leapsinbounds.org/constants/van-der-waerden-9-4/).

## Not counted here

A better value against a pinned publication can be a substantial result without public catalogue adoption. [Packomania candidates, EPFL candidates, and mathematical bound improvements](improvements.md) are kept separately. A [published exact result](solved-questions.md), such as the binary orientable sequence maxima, is a different kind of achievement from a ranking.
