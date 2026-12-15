const edition = {
  "margins": [
    128,
    574
  ],
  "cover": {
    "title": "Ergodicity of the SAMC Sampler\nfor Fully Packed Chain-Ring Polymer Melts",
    "authors": "Jason Cantarella · Seth Nelson",
    "source": "arXiv:2612.17966 · with its Lean 4 formalisation",
    "page": 1,
    "from": 265,
    "to": 351,
    "question": "Can a random walk through tangled chains and rings get stuck?",
    "context": "Each step adds one bond and removes another. The paper asks whether such steps reach <i>every</i> arrangement.",
    "answer": "They do, whenever long rings can tile the region. The proof is also written in Lean, and here you can read the two side by side.",
    "display": "\\Gamma\\to\\Gamma'"
  },
  "groups": [
    [
      0,
      "Prelude"
    ],
    [
      1,
      "The claim"
    ],
    [
      3,
      "The vocabulary"
    ],
    [
      8,
      "The landscape"
    ],
    [
      13,
      "The lemmas"
    ],
    [
      20,
      "The verdict"
    ]
  ],
  "results": [
    {
      "id": "1.1",
      "label": "Theorem 1.1",
      "plain": "If long rings can tile the host graph, then any two fully packed configurations with $k$ chains are joined by finitely many swaps.",
      "page": 2,
      "from": 144,
      "to": 179,
      "formal": "Let $k\\ge 1$. If $G$ is a finite, simple, connected, bipartite graph with a spanning subgraph $F$ which is a union of rings of length $>2k$, then any two fully packed configurations inside $G$ with $k$ chains and an arbitrary number of rings are connected by a finite sequence of swaps."
    },
    {
      "id": "2.1",
      "label": "Definition 2.1",
      "plain": "A $2$-factor is a set of rings that covers every vertex once.",
      "page": 2,
      "from": 506,
      "to": 530,
      "formal": "We call $F\\subseteq G$ a $2$-factor if it is a spanning subgraph of $G$ so that each vertex has degree $2$."
    },
    {
      "id": "2.2",
      "label": "Definition 2.2",
      "to": 766,
      "plain": "The overlap $q$ counts the edges that a state shares with the reference tiling $T$.",
      "page": 2,
      "from": 699,
      "formal": "The edge overlap function $q$ is $q(\\Gamma):=|\\Gamma\\cap T|.$"
    },
    {
      "id": "2.3",
      "label": "Definition 2.3",
      "plain": "The neighborhood of a state contains every reachable state with no larger overlap.",
      "formal": "Let $\\Gamma$ be a state in $G$. We define $N(\\Gamma):=\\{\\Gamma'\\in\\mathcal{O}_k(G): q(\\Gamma')\\le q(\\Gamma),\\ \\text{and}\\ \\Gamma\\to\\Gamma'\\ \\text{by swaps}\\}$.",
      "page": 3,
      "from": 95,
      "to": 163
    },
    {
      "id": "2.4",
      "label": "Theorem 2.4",
      "plain": "There is exactly one maximal neighborhood, and removing any admissible set of $k$ edges from $T$ gives a state that represents it.",
      "page": 3,
      "from": 267,
      "to": 315,
      "formal": "Let $k\\ge1$ and let $G$ be a finite, simple, connected, bipartite graph containing a $2$-factor $T$ with each cycle in $T$ of size greater than $2k$. Then there is a unique maximal neighborhood in $\\mathcal{O}_k(G)$. It equals $N(T\\setminus D)$ for every set $D$ of $k$ edges of $T$ for which $T\\setminus D\\in\\mathcal{O}_k(G)$."
    },
    {
      "id": "2.5",
      "label": "Lemma 2.5",
      "plain": "A state with a maximal neighborhood is a ring tiling $F$ with $k$ edges missing, and those edges also belong to $T$.",
      "page": 3,
      "from": 652,
      "to": 675,
      "formal": "Let $\\Gamma\\in\\mathcal{O}_k(G)$, and suppose that $N(\\Gamma)$ is maximal. Then $\\Gamma=F\\setminus D$, where $F$ is a $2$-factor on $G$ and $D$ is a set of $k$ edges belonging to both $F$ and $T$."
    },
    {
      "id": "2.6",
      "label": "Lemma 2.6",
      "plain": "A gap at the start of a path can be exchanged for a gap at its end without changing anything off the path.",
      "page": 5,
      "from": 323,
      "to": 395,
      "formal": "Let $G$ be a finite simple graph and $\\Gamma\\in\\mathcal{O}_k(G)$. Let $P=v_0,\\ldots,v_{n+1}$ be a simple path in $G$, with edges $e_i=v_iv_{i+1}$ for $0\\le i\\le n$ and $n\\ge1$. Suppose $v_0$ is an endpoint of $\\Gamma$, $e_0$ is unoccupied, and $e_n$ is occupied. Assume that each interior vertex of $P$ has all its $\\Gamma$-edges contained in $P$. Suppose also that there is an occupied edge $e_{n+1}=v_{n+1}c$, distinct from $e_n$, where either $c$ lies outside $P$ or $c=v_0$. Then there is a sequence of swaps leaving $e_0$ occupied and $e_n$ unoccupied, changing only edges of $P$."
    },
    {
      "id": "2.7",
      "label": "Lemma 2.7",
      "plain": "Starting from a ring tiling with $k$ edges missing, swaps can bring a gap to any chosen edge of the tiling.",
      "page": 5,
      "from": 665,
      "to": 713,
      "formal": "Let $G$ be a finite, simple, connected, bipartite graph, let $k\\ge1$, and suppose $|V(G)|>2k$. Let $F$ be any $2$-factor of $G$ and let $D$ be a set of $k$ edges of $F$ such that $\\Gamma=F\\setminus D\\in\\mathcal{O}_k(G)$. For every edge $f$ of $\\Gamma$, there is a set $D'$ of $k$ edges of $F$, with $f\\in D'$ and $F\\setminus D'\\in\\mathcal{O}_k(G)$, such that $F\\setminus D$ and $F\\setminus D'$ are connected by swaps."
    },
    {
      "id": "2.8",
      "label": "Lemma 2.8",
      "plain": "If such a state has a maximal neighborhood, its ring tiling is $T$ itself.",
      "to": 459,
      "formal": "Let $F$ be a $2$-factor of $G$ and let $D$ be a set of $k$ edges belonging to both $F$ and $T$, with $\\Gamma=F\\setminus D\\in\\mathcal{O}_k(G)$. If $N(\\Gamma)$ is maximal, then $F=T$.",
      "page": 6,
      "from": 435
    },
    {
      "id": "2.9",
      "label": "Lemma 2.9",
      "plain": "All the ways of removing $k$ edges from $T$ are joined to one another by swaps.",
      "page": 6,
      "from": 574,
      "to": 601,
      "formal": "Any two states $T\\setminus D,\\ T\\setminus D'\\in\\mathcal{O}_k(G)$, obtained by removing $k$ edges of $T$, are connected by a sequence of swaps."
    }
  ],
  "definitions": {
    "chain|chains": "A path with at least one edge. It has two ends.",
    "ring|rings": "A closed cycle of edges.",
    "state|states": "A spanning subgraph of $G$ made of chains and rings. With $k$ chains, exactly $2k$ vertices have degree $1$ and the rest have degree $2$.",
    "endpoint|chain end|chain ends|endpoints": "A vertex of degree $1$ in the current state.",
    "swap|swaps": "The move $+xy-yz$: an endpoint $x$ gains the edge $xy$, and the edge $yz$ is deleted, so that the result is again a state.",
    "host graph|host": "The graph $G$ of allowed sites and bonds.",
    "2-factor": "A spanning subgraph in which every vertex has degree $2$.",
    "occupied": "An edge of $G$ is occupied if it belongs to the current state $\\Gamma$.",
    "overlap": "$q(\\Gamma):=|\\Gamma\\cap T|$, the number of edges shared with the reference $2$-factor $T$.",
    "neighborhood|neighborhoods": "$N(\\Gamma)$ is the set of states reachable from $\\Gamma$ whose overlap is at most $q(\\Gamma)$.",
    "maximal": "Not strictly contained in any other neighborhood of a state.",
    "improving": "A sequence of swaps is improving if it ends with a larger overlap $q$ than it began with.",
    "crossing": "An edge is crossing if it joins an endpoint to a vertex that is not an endpoint.",
    "slide|slides": "A swap that moves a gap to the next edge along a path.",
    "gap|gaps": "An edge of the host graph that is not occupied.",
    "transfer|transfers": "Two swaps that move a gap from one ring of $F$ to another.",
    "stuck": "A ring of the tiling is stuck if each of its vertices is an endpoint of the current state.",
    "bipartite": "A graph whose vertices can be coloured with two colours so that every edge joins different colours.",
    "ergodic|ergodicity": "On a finite state space: every state can be reached from every other, and the chain does not cycle with a fixed period.",
    "irreducibility": "Every state can be reached from every other with positive probability.",
    "aperiodicity": "Returns to a state are not confined to multiples of a fixed number larger than one.",
    "hypothesis (Lean)": "An assumption with a name. Its name stands for a proof of it.",
    "goal (Lean)": "The statement that remains to be proved, written after ⊢.",
    "kernel": "The small part of Lean that checks every proof."
  },
  "symbols": {},
  "references": [
    {
      "a": "P. G. de Gennes",
      "t": "Reptation of a polymer chain in the presence of fixed obstacles",
      "v": "The Journal of Chemical Physics 55 (1971), 572–579",
      "role": "Cited for the cubic growth of relaxation time under local moves."
    },
    {
      "a": "M. L. Mansfield",
      "t": "Monte Carlo studies of polymer chain dimensions in the melt",
      "v": "The Journal of Chemical Physics 77 (1982), 1554–1559",
      "role": "An early sampler with nonlocal moves and the origin of the backbite move."
    },
    {
      "a": "O. F. Olaj and W. Lantschbauer",
      "t": "Simulation of chain arrangement in bulk polymer, 1. Chain dimensions and distribution of the end-to-end distance",
      "v": "Die Makromolekulare Chemie, Rapid Communications 3 (1982), 847–858",
      "role": "An early nonlocal sampling method."
    },
    {
      "a": "W. G. Madden",
      "t": "Numerical tests of a pseudoreactive algorithm for lattice chains",
      "v": "The Journal of Chemical Physics 88 (1988), 3934–3943",
      "role": "An early nonlocal sampling method."
    },
    {
      "a": "J. M. Deutsch",
      "t": "Long range moves for high density polymer simulations",
      "v": "The Journal of Chemical Physics 106 (1997), 8849–8854",
      "role": "An early nonlocal sampling method."
    },
    {
      "a": "M. L. Mansfield",
      "t": "Knots in Hamilton cycles",
      "v": "Macromolecules 27 (1994), 5924–5926",
      "role": "On the difficulty of ergodicity, and the exponential decay of the unknot probability."
    },
    {
      "a": "A. D. Sokal",
      "t": "Monte Carlo methods for the self-avoiding walk",
      "v": "in Monte Carlo and Molecular Dynamics Simulations in Polymer Science, Oxford University Press (1995), 47–124",
      "role": "Cited for the difficulty of establishing ergodicity."
    },
    {
      "a": "R. Oberdorf, A. Ferguson, J. L. Jacobsen and J. Kondev",
      "t": "Secondary structures in long compact polymers",
      "v": "Physical Review E 74 (2006), 051801",
      "role": "Cited for the difficulty of establishing ergodicity."
    },
    {
      "a": "M. L. Mansfield",
      "t": "Unbiased sampling of lattice Hamilton path ensembles",
      "v": "The Journal of Chemical Physics 125 (2006), 154103",
      "role": "Cited for the difficulty of establishing ergodicity."
    },
    {
      "a": "J. L. Jacobsen",
      "t": "Unbiased sampling of globular lattice proteins in three dimensions",
      "v": "Physical Review Letters 100 (2008), 118102",
      "role": "Cited for the difficulty of establishing ergodicity."
    },
    {
      "a": "E. Fornasa, F. Slongo and C. Micheletti",
      "t": "Self-assembly Monte Carlo reveals localized entanglement in giant polymer melts",
      "v": "Nature Communications 17 (2026), 7918",
      "role": "Introduced the sampler studied here and reported that a general proof of ergodicity was lacking."
    },
    {
      "a": "L. Dai and P. S. Doyle",
      "t": "Universal knot spectra for confined polymers",
      "v": "Macromolecules 51 (2018), 6327–6333",
      "role": "The master curve that Section 3 tests at full packing."
    },
    {
      "a": "A. Kazazi",
      "t": "Connectivity of the reconfiguration graph of Hamiltonian paths",
      "v": "preprint, 2026",
      "arxiv": "2610.05068",
      "role": "Recent progress on the related question for Hamiltonian paths."
    },
    {
      "a": "A. Kazazi",
      "t": "Reconfiguration of Hamiltonian cycles in rectangular grid graphs",
      "v": "preprint, 2026",
      "arxiv": "2601.06731",
      "role": "Recent progress on the related question for Hamiltonian cycles."
    },
    {
      "a": "A. Kazazi",
      "t": "Reconfiguration of Hamiltonian Cycles and Paths in Rectangular Grid Graphs",
      "v": "Ph.D. thesis, York University, Toronto, 2025",
      "role": "Recent progress on the related question."
    },
    {
      "a": "J. Cantarella and S. Nelson",
      "t": "Connectivity of the SAMC state space: A Lean 4 formalization",
      "v": "2026, github.com/designbynumbers/samc-lean",
      "role": "The Lean development shown throughout this reading."
    },
    {
      "a": "N. Metropolis, A. W. Rosenbluth, M. N. Rosenbluth, A. H. Teller and E. Teller",
      "t": "Equation of state calculations by fast computing machines",
      "v": "The Journal of Chemical Physics 21 (1953), 1087–1092",
      "role": "The acceptance rule used in the sampling runs."
    },
    {
      "a": "H. Schumacher and J. Cantarella",
      "t": "Knoodle",
      "v": "github.com/HenrikSchumacher/Knoodle",
      "role": "Software that simplifies and identifies the sampled knots."
    },
    {
      "a": "L. H. Kauffman",
      "t": "State models and the Jones polynomial",
      "v": "Topology 26 (1987), 395–407",
      "role": "Gives the lower bound on crossing number from the span of the Jones polynomial."
    },
    {
      "a": "K. Murasugi",
      "t": "Jones polynomials and classical conjectures in knot theory",
      "v": "Topology 26 (1987), 187–194",
      "role": "Gives the lower bound on crossing number from the span of the Jones polynomial."
    },
    {
      "a": "R. C. Lua, A. L. Borovinskiy and A. Y. Grosberg",
      "t": "Fractal and statistical properties of large compact polymers: a computational study",
      "v": "Polymer 45 (2004), 717–731",
      "role": "Proposes the exponential decay model for the unknot probability."
    },
    {
      "a": "J. Cantarella, H. Schumacher and C. Shonkwiler",
      "t": "Hard unknots are often easy from a different perspective",
      "v": "preprint, 2026",
      "arxiv": "2607.28772",
      "role": "Evidence that Knoodle is effective at reducing crossing number."
    },
    {
      "a": "J. Cantarella and S. Nelson",
      "t": "Knotting of fully packed Hamilton cycles sampled by SAMC: Replication bundle and raw data",
      "v": "Zenodo, 2026, doi:10.5281/zenodo.24870992",
      "role": "The programs and raw data for Section 3."
    }
  ],
  "links": [
    [
      1,
      163.5,
      421.4,
      7.2,
      10.6,
      1
    ],
    [
      1,
      498.5,
      421.4,
      7.2,
      10.6,
      2
    ],
    [
      1,
      509.9,
      421.4,
      7.2,
      10.6,
      3
    ],
    [
      1,
      521.3,
      421.4,
      7.2,
      10.6,
      4
    ],
    [
      1,
      532.7,
      421.4,
      7.2,
      10.6,
      5
    ],
    [
      1,
      290.8,
      446,
      7.2,
      10.6,
      6
    ],
    [
      1,
      302.1,
      446,
      7.2,
      10.6,
      7
    ],
    [
      1,
      313.5,
      446,
      7.2,
      10.6,
      8
    ],
    [
      1,
      324.9,
      446,
      7.2,
      10.6,
      9
    ],
    [
      1,
      336.3,
      446,
      12.3,
      10.6,
      10
    ],
    [
      1,
      178.5,
      470.6,
      12.3,
      10.6,
      11
    ],
    [
      2,
      270.9,
      299.3,
      12.3,
      10.6,
      11
    ],
    [
      2,
      515.1,
      373,
      12.3,
      10.6,
      12
    ],
    [
      2,
      462.6,
      422.2,
      12.3,
      10.6,
      13
    ],
    [
      2,
      479.1,
      422.2,
      12.3,
      10.6,
      14
    ],
    [
      2,
      495.6,
      422.2,
      12.3,
      10.6,
      15
    ],
    [
      2,
      499,
      771.4,
      10.8,
      9.3,
      16
    ],
    [
      7,
      420.1,
      297.2,
      12.3,
      10.6,
      12
    ],
    [
      7,
      370.4,
      432.4,
      12.3,
      10.6,
      17
    ],
    [
      7,
      498.3,
      653.6,
      12.3,
      10.6,
      18
    ],
    [
      7,
      529.5,
      764.3,
      12.3,
      10.6,
      19
    ],
    [
      7,
      546,
      764.3,
      12.3,
      10.6,
      20
    ],
    [
      8,
      455.8,
      482,
      12.3,
      10.6,
      22
    ],
    [
      8,
      549.4,
      774,
      6.4,
      9.3,
      6
    ],
    [
      8,
      166.8,
      783.7,
      10.8,
      9.3,
      21
    ],
    [
      9,
      283.7,
      431.9,
      12.3,
      10.6,
      16
    ],
    [
      9,
      354.8,
      519.9,
      12.3,
      10.6,
      23
    ]
  ],
  "scenes": [
    {
      "key": "move",
      "page": 1,
      "from": 483,
      "to": 580,
      "label": "One move",
      "takeaway": "A swap adds one edge at a chain end and removes one edge at the site it reaches.",
      "location": "§1 · Figure 1",
      "title": "One small move, repeated forever",
      "intro": "Every site of this $6\\times4$ box belongs to a chain, which has two ends, or to a ring, which has none. Open circles mark chain ends. Here $k=1$: one chain, winding around two rings.",
      "answer": "A swap adds one edge at a chain end and removes one edge at the site it reaches."
    },
    {
      "key": "theorem",
      "page": 2,
      "from": 144,
      "to": 179,
      "label": "Theorem 1.1",
      "takeaway": "Any two fully packed configurations are joined by finitely many swaps.",
      "location": "§1 · Theorem 1.1",
      "title": "The theorem, in two languages",
      "intro": "The host graph $G$ is the box of allowed sites and bonds. If $G$ can be tiled by long enough rings, the sampler can get from anywhere to anywhere. Step forward and watch each phrase move into its place in Lean.",
      "answer": "Any two fully packed configurations are joined by finitely many swaps.",
      "result": "1.1"
    },
    {
      "key": "factor",
      "page": 2,
      "from": 506,
      "to": 530,
      "label": "2-factor",
      "takeaway": "A definition of a property in Lean is a test that a graph passes or fails.",
      "location": "§2 · Definition 2.1",
      "title": "A definition is a test",
      "intro": "If every site has exactly two edges, following them must eventually bring you back. So a $2$-factor is a set of rings covering every site once.",
      "answer": "A definition of a property in Lean is a test that a graph passes or fails.",
      "result": "2.1"
    },
    {
      "key": "long",
      "page": 2,
      "from": 539,
      "to": 562,
      "label": "Long cycles",
      "takeaway": "Each ring of the reference tiling must be longer than the number of chain ends.",
      "location": "§2 · Standing assumptions",
      "title": "Why the rings must be long",
      "intro": "Fix one tiling $T$ by rings. It is the landmark that every state will be steered towards. Its rings must leave room for the chain ends.",
      "answer": "Each ring of the reference tiling must be longer than the number of chain ends."
    },
    {
      "key": "state",
      "page": 2,
      "from": 551,
      "to": 599,
      "label": "States",
      "takeaway": "A state is recognised by its degrees alone.",
      "location": "§2 · The state space",
      "title": "Chains and rings, seen only through degrees",
      "intro": "The picture speaks of chains and rings. The word equivalently replaces them by counting edges at each site. Lean takes the second description, which is easier to check.",
      "answer": "A state is recognised by its degrees alone."
    },
    {
      "key": "swap",
      "page": 2,
      "from": 601,
      "to": 636,
      "label": "The swap",
      "takeaway": "A legal swap is seven facts that must hold together.",
      "location": "§2 · Swaps",
      "title": "One swap, seven checks",
      "intro": "This is the move of Figure 1 with $x$ for the acting end, $y$ for the site it attacks and $z$ for the site that loses an edge. The paper writes it $+xy-yz$.",
      "answer": "A legal swap is seven facts that must hold together."
    },
    {
      "key": "steps",
      "page": 2,
      "from": 662,
      "to": 697,
      "label": "Many swaps",
      "takeaway": "Reachability is built from two rules: stay put, or take one more step.",
      "location": "§2 · Sequences of swaps",
      "title": "From one step to any number of steps",
      "intro": "To prove a statement beginning with «∃» you must name a witness, here three sites. So a proof of «Swap» tells you which move was made.",
      "answer": "Reachability is built from two rules: stay put, or take one more step."
    },
    {
      "key": "overlap",
      "page": 2,
      "from": 699,
      "to": 765,
      "label": "Overlap",
      "takeaway": "Counting shared edges turns a search into a climb.",
      "location": "§2 · Definition 2.2",
      "title": "How close is a state to the landmark?",
      "intro": "Lay $\\Gamma$ over $T$. Shared edges are black. Edges only in $\\Gamma$ are red, and edges only in $T$ are blue. The overlap $q$ counts the black ones.",
      "answer": "Counting shared edges turns a search into a climb.",
      "result": "2.2"
    },
    {
      "key": "nbhd",
      "page": 3,
      "from": 95,
      "to": 163,
      "label": "Neighborhoods",
      "takeaway": "N(Γ) is everything reachable from Γ that is no higher than Γ.",
      "location": "§2 · Definition 2.3",
      "title": "Everything below, within reach",
      "intro": "Each dot is one of the 113 states of a $4\\times3$ box with $k=1$, placed at height $q$. Lines are swaps. Point at a dot to see its state and its neighborhood.",
      "answer": "N(Γ) is everything reachable from Γ that is no higher than Γ.",
      "result": "2.3"
    },
    {
      "key": "maximal",
      "page": 3,
      "from": 171,
      "to": 232,
      "label": "Maximality",
      "takeaway": "From a state with a maximal neighborhood, no sequence of swaps can increase the overlap.",
      "location": "§2 · Maximality",
      "title": "What “maximal” promises",
      "intro": "If $\\Gamma$ reaches a higher state $\\Delta$, then $N(\\Delta)$ contains $N(\\Gamma)$ and $\\Delta$ itself. Neighborhoods grow as you climb. A maximal one cannot grow.",
      "answer": "From a state with a maximal neighborhood, no sequence of swaps can increase the overlap."
    },
    {
      "key": "main",
      "page": 3,
      "from": 267,
      "to": 315,
      "label": "Theorem 2.4",
      "takeaway": "There is one maximal neighborhood, and every T ∖ D represents it.",
      "location": "§2 · Theorem 2.4",
      "title": "Only one summit",
      "intro": "Removing $k$ edges from $T$ gives a state with the highest possible overlap, $|V|-k$. The theorem says that each such state sees every other state below it.",
      "answer": "There is one maximal neighborhood, and every T ∖ D represents it.",
      "result": "2.4"
    },
    {
      "key": "proof1",
      "page": 3,
      "from": 533,
      "to": 610,
      "label": "Proof of 1.1",
      "takeaway": "Two states meet under one summit, so a path goes up one way and down the other.",
      "location": "§2 · Proof of Theorem 1.1",
      "title": "A proof you can step through",
      "intro": "This panel is what Lean shows its user: known facts above, and after «⊢» what remains to be proved. Each line of the proof changes it. The panels here were printed by Lean from this very proof.",
      "answer": "Two states meet under one summit, so a path goes up one way and down the other."
    },
    {
      "key": "complete",
      "page": 3,
      "from": 652,
      "to": 675,
      "label": "Lemma 2.5",
      "takeaway": "A state with a maximal neighborhood is a ring tiling with k edges missing.",
      "location": "§2 · Lemma 2.5",
      "title": "At the top, every chain is a broken ring",
      "intro": "The two ends of a chain need not be neighbours in general. At a maximal neighborhood, the $2k$ ends pair up along $k$ missing edges of $T$. Put those edges back and only rings remain.",
      "answer": "A state with a maximal neighborhood is a ring tiling with k edges missing.",
      "result": "2.5"
    },
    {
      "key": "count",
      "page": 4,
      "from": 408,
      "to": 481,
      "label": "A double count",
      "takeaway": "b ≤ r and 2r ≤ b force both counts to vanish.",
      "location": "§2 · Proof of Lemma 2.5",
      "title": "Two inequalities leave no room",
      "intro": "An edge is crossing if it joins a chain end to a site that is not one. Let $b$ count the blue crossing edges, in $T$ but not $\\Gamma$, and $r$ the red ones, in $\\Gamma$ but not $T$. With none left, every blue edge at a chain end leads to another chain end.",
      "answer": "b ≤ r and 2r ≤ b force both counts to vanish."
    },
    {
      "key": "transport",
      "page": 5,
      "from": 323,
      "to": 395,
      "label": "Lemma 2.6",
      "takeaway": "A missing edge can be moved along a path, starting from the far end.",
      "location": "§2 · Lemma 2.6",
      "title": "Moving a gap, one slide at a time",
      "intro": "A gap is an unoccupied edge, drawn dashed. In the figure, $e_0$ and $e_2$ are gaps. We want the gap at $e_3$ instead, with $e_0$ filled, without touching the rest of the ring.",
      "answer": "A missing edge can be moved along a path, starting from the far end.",
      "result": "2.6"
    },
    {
      "key": "transfer",
      "page": 5,
      "from": 559,
      "to": 606,
      "label": "Transfers",
      "takeaway": "Two swaps carry a gap from one ring to the next.",
      "location": "§2 · Figure 5",
      "title": "Passing a gap between rings",
      "intro": "A slide moves a gap around its own ring. To cross to a neighbouring ring the state must leave $F$ for one step, through an edge that joins the two.",
      "answer": "Two swaps carry a gap from one ring to the next."
    },
    {
      "key": "edges",
      "page": 5,
      "from": 665,
      "to": 713,
      "label": "Lemma 2.7",
      "takeaway": "The gap can be sent to any chosen edge of the tiling.",
      "location": "§2 · Lemma 2.7",
      "title": "Send a gap anywhere",
      "intro": "Start from a ring tiling with one edge missing. Click any solid edge, and a sequence of swaps will move the gap there.",
      "answer": "The gap can be sent to any chosen edge of the tiling.",
      "result": "2.7"
    },
    {
      "key": "FisT",
      "page": 6,
      "from": 435,
      "to": 548,
      "label": "Lemma 2.8",
      "takeaway": "An edge outside T would be a free improvement, so there is none.",
      "location": "§2 · Lemma 2.8",
      "title": "The tiling must be the landmark itself",
      "intro": "We know that $\\Gamma=F\\setminus D$, that $D$ lies in both tilings, and that $N(\\Gamma)$ is maximal.",
      "answer": "An edge outside T would be a free improvement, so there is none.",
      "result": "2.8"
    },
    {
      "key": "gather",
      "page": 6,
      "from": 574,
      "to": 601,
      "label": "Lemma 2.9",
      "takeaway": "All broken copies of T reach one standard arrangement, so they reach each other.",
      "location": "§2 · Lemma 2.9",
      "title": "Meet at a standard arrangement",
      "intro": "Here $k=2$. The states $T\\setminus D$ and $T\\setminus D'$ have their gaps in different places. Instead of matching gaps one by one, move both states to the same third one.",
      "answer": "All broken copies of T reach one standard arrangement, so they reach each other.",
      "result": "2.9"
    },
    {
      "key": "finding",
      "page": 4,
      "from": 177,
      "to": 227,
      "label": "A correction",
      "takeaway": "Formalising the proof found a case that an earlier drawing had left out.",
      "location": "§2 · Figure 2",
      "title": "Lean objects to a picture",
      "intro": "Figure 2 draws the site below $x$ in Case 1 as a square, meaning “one edge or two”. The formalisation explains why. An earlier reading drew it as a site with two edges.",
      "answer": "Formalising the proof found a case that an earlier drawing had left out."
    },
    {
      "key": "trust",
      "page": 9,
      "from": 432,
      "to": 468,
      "label": "What was checked",
      "takeaway": "Lean checked connectivity by swaps. Probability and the experiments are outside its scope.",
      "location": "AI disclosure · Lean verification",
      "title": "What exactly has been verified?",
      "intro": "Lean's kernel is a small program that rechecks every step of every proof. This command lists whatever was assumed without proof. The project was rebuilt with Lean 4.36.0 for this reading, and this is the reply.",
      "answer": "Lean checked connectivity by swaps. Probability and the experiments are outside its scope."
    },
    {
      "key": "melt",
      "page": 7,
      "from": 273,
      "to": 370,
      "label": "The experiment",
      "takeaway": "Fully packed cycles do not follow the knotting curve found at lower density.",
      "location": "§3 · Example application",
      "title": "What an ergodic sampler buys",
      "intro": "With $k=1$ the theorem covers balls and octahedra cut from the diamond lattice and boxes in the cubic lattice, chosen to satisfy its hypotheses. Joining the two ends of a chain that covers every site gives a closed curve, which may be knotted.",
      "answer": "Fully packed cycles do not follow the knotting curve found at lower density."
    },
    {
      "key": "islands",
      "page": 9,
      "from": 159,
      "to": 260,
      "label": "When it fails",
      "takeaway": "One extra site breaks the hypothesis, and the state space falls apart.",
      "location": "§4 · Figure 7",
      "title": "One extra site, and the world breaks up",
      "intro": "This is the $3\\times4$ box again, with all 113 states in one piece. Now attach a single site $p$ below the middle of a short side.",
      "answer": "One extra site breaks the hypothesis, and the state space falls apart."
    }
  ],
  "heights": [
    0,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419
  ]
};
