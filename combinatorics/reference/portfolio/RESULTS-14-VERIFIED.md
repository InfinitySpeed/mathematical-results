# Covering designs and preemptive job-shop schedules

These constructions attain better values than the cited public comparators. They are not proofs of optimality or claims of acceptance by an external registry.

[Result catalogue](../catalogue/index.md) · [Verification guide](../catalogue/verification.md)

<a name="certificats-reproductibles"></a>

## Reproducible certificates

- Covering designs: [2 certificates](../../designs/covering-designs/benchmark-batch/COVERINGS-01.zip), [6 certificates](../../designs/covering-designs/benchmark-batch/COVERINGS-02.zip), [3 certificates](../../designs/covering-designs/benchmark-batch/COVERINGS-03.zip).
- Scheduling: [3 certificates](../../../optimization/scheduling/preemptive-job-shop/PREEMPTIVE-JOBSHOP.zip).
- [Archive checksums](RESULTS-14-SHA256.txt).

The three scheduling results were sent to the benchmark’s corresponding author; no leaderboard inclusion is claimed. The covering designs are documented here without claiming entry in the Covering Repository.

<a name="couverture-combinatoire--11-instances"></a>

## Covering designs

The goal is to use as few groups as possible while including every required small subset in at least one group. For C(v,k,t), the groups have k elements and must cover every t-element subset of a v-element set. The eleven constructions below belong to the same benchmark family. Several reuse smaller designs by Sarg and FrancoAtzeni, credited in the certificates.

| Instance | Public reference | New upper bound | Reduction |
|---|---:|---:|---:|
| [C(89,21,6)](https://www.coveringrepository.com/history.aspx?id=116560) | 47,017 | 42,606 | 9.38% |
| [C(58,19,7)](https://www.coveringrepository.com/history.aspx?id=117303) | 32,315 | 30,350 | 6.08% |
| [C(80,20,6)](https://www.coveringrepository.com/history.aspx?id=116474) | 33,200 | 31,204 | 6.01% |
| [C(95,22,6)](https://www.coveringrepository.com/history.aspx?id=116643) | 55,205 | 52,058 | 5.70% |
| [C(77,25,8)](https://www.coveringrepository.com/history.aspx?id=118262) | 168,564 | 159,179 | 5.57% |
| [C(94,22,6)](https://www.coveringrepository.com/history.aspx?id=116642) | 51,343 | 49,010 | 4.54% |
| [C(91,22,6)](https://www.coveringrepository.com/history.aspx?id=116639) | 42,544 | 40,874 | 3.93% |
| [C(61,22,8)](https://www.coveringrepository.com/history.aspx?id=118110) | 60,842 | 58,554 | 3.76% |
| [C(86,23,7)](https://www.coveringrepository.com/history.aspx?id=117553) | 144,905 | 139,766 | 3.55% |
| [C(61,23,8)](https://www.coveringrepository.com/history.aspx?id=118153) | 40,009 | 38,764 | 3.11% |
| [C(54,21,8)](https://www.coveringrepository.com/history.aspx?id=118062) | 34,828 | 33,799 | 2.95% |

<a name="ordonnancement-préemptif--3-instances"></a>

## Preemptive job-shop scheduling

**Scope:** the schedules below allow preemption. The comparator disallows it, so this is not a like-for-like record.

The goal is to finish a set of jobs on shared machines as early as possible. Operations may be paused and resumed.

| Instance | Best cited feasible time | New feasible time | Reduction | Share of the gap to the lower bound closed |
|---|---:|---:|---:|---:|
| SWV08 | 1,751 | 1,716 | 2.00% | 23.97% |
| SWV10 | 1,743 | 1,714 | 1.66% | 19.33% |
| SWV09 | 1,655 | 1,639 | 0.97% | 26.23% |

References: [ScheduleOpt solutions](https://github.com/ScheduleOpt/benchmarks/blob/68e5d6ecf1627425f3e3cbf896341aa053c4846/jobshop/solutions/bks.json) and [Boyer and Salazar-Aguilar’s bounds](https://arxiv.org/abs/2611.13473). All schedules were checked for processing times, precedence constraints and machine conflicts.
