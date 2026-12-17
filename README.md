# GEvol: Graph-Guided Benchmark Evolution for Terminal Agents

[Zhenbang Du](https://zhenbangdu.github.io/),
[Kejing Xia](https://les1a.github.io/),
[Junyu Zhang](https://jyzhang1208.github.io/),
[Shenglong Yao](https://james-yaoshenglong.github.io/home/),
[Zhiyi Shi](https://zhiyiscs.github.io/),
[Zhiwei Zheng](https://zhiwei-zzz.github.io/),
[Jun Luo](https://github.com/striker-lj),
[Xiangchi Yuan](https://xiangchi-yuan.github.io/),
[Dachuan Shi](https://dachuanshi.com/),
[Qirui Jin](https://c-lister.github.io/), and
[Wenke Lee](https://wenke.gtisc.gatech.edu/)

GEvol uses task dependency graphs to evolve existing terminal-agent benchmarks. It composes edits with shared dependencies, compiles those edits into executable tasks, and checks that a single solution satisfies the original and added requirements. An independent agent then attempts the task and supplies feedback for refinement.

![GEvol pipeline from grounded task graph through independent execution feedback](docs/assets/gevol-method.svg)

| Benchmark | Valid evolved tasks | Generation coverage |
| --- | ---: | ---: |
| Terminal-Bench 1.0 | 59 / 80 | 73.8% |
| Terminal-Bench 2.1 | 76 / 89 | 85.4% |

## Preview the website

Open `docs/index.html` from a local checkout. The site includes the method, per-agent results on both benchmarks, an evolved task example, and a copyable BibTeX citation. Its assets are included with the checkout.

The website files are in `docs/`. GitHub Pages is disabled while the site is being reviewed privately.
