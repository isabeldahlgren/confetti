const edition = {
  "margins": [
    128,
    574
  ],
  "cover": {
    "title": "Ergodicity of the SAMC Sampler\nfor Fully Packed Chain-Ring Polymer Melts",
    "authors": "Jason Cantarella · Seth Nelson",
    "source": "arXiv:2612.17966",
    "page": 1,
    "from": 265,
    "to": 351,
    "question": "Can a random walk through tangled chains and rings get stuck?",
    "context": "Each step adds one bond and removes another. The paper asks whether such steps reach <i>every</i> arrangement.",
    "answer": "They do, whenever long rings can tile the region.",
    "display": "\\Gamma\\to\\Gamma'"
  },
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
      "role": "The formalisation of the proof by the authors."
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
      "key": "i-melt",
      "page": 1,
      "from": 483,
      "to": 519,
      "label": "The model",
      "location": "§1 · The model",
      "title": "A liquid of chains and rings, with no empty space",
      "takeaway": "Every site of the box is used, by a chain or by a ring.",
      "intro": "Polymers are long molecules. In a dense liquid of them, a <i>melt</i>, almost no space is left over. The paper studies the extreme case on a grid: every site is occupied, and neighbouring sites may be joined by an edge. A molecule is either a <i>chain</i>, which has two ends, or a <i>ring</i>, which closes up.",
      "answer": "This $6\\times4$ box holds one chain, whose ends are the open circles, and two rings, which are shaded. The number of chains is fixed and called $k$. The number of rings may change."
    },
    {
      "key": "i-why",
      "page": 1,
      "from": 397,
      "to": 457,
      "label": "The difficulty",
      "location": "§1 · Introduction",
      "title": "In a full box, nothing can wiggle",
      "takeaway": "Full boxes need moves that change the connections, and then it is unclear what can be reached.",
      "intro": "To learn what a typical melt looks like, one wants random configurations. The usual recipe is to start from any configuration and change it a little, at random, many times. But if every site is taken, no molecule has anywhere to move. Even near full packing, local moves need time at least of order $N^3$ to forget the start, for $N$ monomers [1].",
      "answer": "So since the 1980s people have used moves that reconnect molecules instead of shifting them [2, 3, 4, 5]. These are fast, but they raise a new question: <span class=\"key\">can they reach every configuration?</span> If they cannot, the samples are biased and nothing warns you. This has been hard to settle [6, 7, 8, 9, 10]."
    },
    {
      "key": "i-move",
      "page": 1,
      "from": 519,
      "to": 580,
      "label": "One move",
      "location": "§1 · Figure 1",
      "title": "The move: add one edge, then remove one",
      "takeaway": "A swap adds an edge at a chain end and deletes one edge at the site it reaches.",
      "intro": "Take an end $v$ of a chain and join it to a neighbouring site it is not yet joined to. That site now has one edge too many, so delete one of its old edges. This is a <i>swap</i>, the only move of the sampler called SAMC [11].",
      "answer": "The number of chains never changes, but the number of rings can. Above, $v$ is joined to $a$ twice, with a different edge deleted each time: once the end of the chain closes off into a new ring, and once the chain is only rerouted. Joining $v$ to $b$ instead opens a ring and absorbs it into the chain."
    },
    {
      "key": "i-question",
      "page": 2,
      "from": 189,
      "to": 249,
      "label": "The question",
      "location": "§1 · Irreducibility",
      "title": "The question is whether one graph is connected",
      "takeaway": "The sampler reaches everything exactly when the graph of configurations is connected.",
      "intro": "Draw a dot for every configuration, and a line between two dots if one swap turns one into the other. The sampler is a random walk on this graph. It can reach everything exactly when the graph is connected.",
      "formula": "\\left.\\begin{array}{l}\\text{the graph is connected}\\\\[2pt]\\text{every legal swap can occur}\\\\[2pt]\\text{the walk sometimes stays put}\\end{array}\\right\\}\\ \\Longrightarrow\\ \\text{ergodic}",
      "answer": "<i>Ergodic</i> means that, whatever the starting point, the walk forgets it in the long run. The last two conditions, that every legal swap has positive probability and so does staying put, are easy to arrange when designing the sampler. The first is mathematics, and it is what the paper proves. The inventors of SAMC had good experimental evidence for it but no general proof [11]."
    },
    {
      "key": "i-state",
      "page": 2,
      "from": 539,
      "to": 599,
      "label": "States",
      "location": "§2 · The state space",
      "title": "A box small enough to see everything",
      "takeaway": "A state gives every site one or two edges, and exactly 2k sites get one.",
      "intro": "How do you recognise a legal configuration? Count edges at each site. An end of a chain has one and every other site has two. So a <i>state</i> with $k$ chains is a choice of edges in which exactly $2k$ sites have one edge and all others have two. The set of these states is $\\mathcal{O}_k(G)$, where $G$ is the box.",
      "answer": "Here are all ten states of the $3\\times2$ box with $k=1$. Lines are swaps. You can check by eye that the picture is connected. The theorem says that this is no accident."
    },
    {
      "key": "i-thm",
      "page": 2,
      "from": 143,
      "to": 181,
      "label": "Theorem 1.1",
      "location": "§1 · Theorem 1.1",
      "title": "If long rings can tile the box, every state can be reached",
      "layout": "theorem",
      "result": "1.1",
      "takeaway": "Any two fully packed configurations are joined by finitely many swaps.",
      "intro": "The main hypothesis is about the box, not about the two configurations: it must be possible to cover all its sites by rings, each with more than $2k$ sites. The $3\\times2$ box passes when $k=1$, since one ring runs through all six sites and $6>2$.",
      "answer": "<i>Bipartite</i> means that the sites can be coloured black and white so that every edge joins a black site to a white one, like squares of a chessboard. The proof uses one consequence: every ring has an even number of sites."
    },
    {
      "key": "i-boxes",
      "page": 2,
      "from": 250,
      "to": 310,
      "label": "Boxes",
      "location": "§1 · Rectangular boxes",
      "title": "Boxes with an even number of sites qualify",
      "takeaway": "A single ring through all sites is enough, and most boxes with an even number of sites have one.",
      "intro": "For a rectangular box it is enough to find one ring through every site. In the $6\\times4$ box below, go along the bottom row and come back up and down through the columns. The paper notes that such a ring exists whenever the number of sites is even and at least two sides are longer than one.",
      "answer": "The ring has $|V(G)|$ sites, where $V(G)$ is the set of sites, so the condition on its length reads $|V(G)|>2k$. This covers the boxes in the original experiments [11]. If the box wraps around, so that opposite faces are glued, the paper asks for every side to be even."
    },
    {
      "key": "i-undo",
      "page": 2,
      "from": 600,
      "to": 698,
      "label": "Undoing",
      "location": "§2 · Swaps",
      "title": "Every swap can be undone",
      "takeaway": "Swaps are reversible, so it is enough to bring every state to one common place.",
      "intro": "Write $+xy-yz$ for the swap that adds $xy$ and deletes $yz$. Here $x$ is the chain end that acts. Follow the number of edges at each site:",
      "formula": "\\begin{array}{c|ccc}&x&y&z\\\\\\hline\\text{before}&1&d&2\\\\\\text{after}&2&d&1\\end{array}",
      "answer": "So $z$ is the new chain end, and it can take the step back with $+zy-yx$. This also shows when a swap is legal: $z$ must have two edges to begin with, or it would be left with none.</p><p>That simplifies the task. <span class=\"key\">If every state can be brought to one common state, then any two states are joined:</span> go there from the first, and follow the second route backwards."
    },
    {
      "key": "i-landmark",
      "page": 2,
      "from": 506,
      "to": 562,
      "label": "The landmark",
      "location": "§2 · Definition 2.1",
      "title": "Fix a tiling by rings as a landmark",
      "layout": "theorem",
      "result": "2.1",
      "takeaway": "The proof steers every state towards one fixed tiling T.",
      "intro": "If every site has exactly two edges, following them always brings you back to where you started. So a $2$-factor is the same thing as a tiling by rings. By assumption there is one whose rings all have more than $2k$ sites. Fix it and call it $T$.",
      "answer": "A state can never equal $T$, because a state has $2k$ chain ends and $T$ has none. The closest it can come is $T$ with $k$ edges removed. For the $3\\times2$ box and $k=1$, that means the ring of six with one edge missing. There are six such states, and they form the top row in the picture of all ten states."
    },
    {
      "key": "i-overlap",
      "page": 2,
      "from": 699,
      "to": 768,
      "label": "Definition 2.2",
      "location": "§2 · Definition 2.2",
      "title": "Measure closeness by counting shared edges",
      "result": "2.2",
      "takeaway": "The overlap q counts the edges that a state shares with T.",
      "intro": "Lay a state $\\Gamma$ over the landmark $T$. Edges in both are black, edges only in $\\Gamma$ are <span class=\"red\">red</span>, and edges only in $T$ are <span class=\"blue\">blue</span>. So the <i>overlap</i> $q(\\Gamma)$ is the number of black edges.",
      "answer": "On the right $q=4$. How large can $q$ be? The edge counts at the sites add up to $2k\\cdot1+(|V(G)|-2k)\\cdot2$, and this counts each edge twice. So every state has $|V(G)|-k$ edges, and $q$ is at most that. In this box the maximum is $6-1=5$, reached exactly by the six states that lie inside $T$."
    },
    {
      "key": "i-detour",
      "page": 3,
      "from": 62,
      "to": 84,
      "label": "Detours",
      "location": "§2 · Improving sequences",
      "title": "Climbing one swap at a time can get stuck",
      "takeaway": "Sometimes the overlap must fall, or stay level, before it can rise.",
      "intro": "An obvious plan is to keep choosing swaps that raise $q$. In the $3\\times2$ box this works: each of the four lower states is one swap away from the top. But it fails already in the $4\\times3$ box, with $k=1$ and a ring through all twelve sites as $T$:",
      "formula": "\\begin{array}{r|l}113&\\text{states in all}\\\\12&\\text{at the top}\\\\{\\color{#b32b16}10}&\\text{below the top, with no swap that raises }q\\end{array}",
      "answer": "From those ten states one has to move sideways or down first. So the paper calls a <i>sequence</i> of swaps improving if $q$ is larger at its end than at its start, and puts no condition on what happens in between. The counts in this example are ours, not the paper’s."
    },
    {
      "key": "i-nbhd",
      "page": 3,
      "from": 95,
      "to": 170,
      "label": "Definition 2.3",
      "location": "§2 · Definition 2.3",
      "title": "Look at everything below you that you can reach",
      "layout": "theorem",
      "result": "2.3",
      "takeaway": "The neighborhood of a state contains all reachable states that are no higher.",
      "intro": "Think of $q$ as height. The <i>neighborhood</i> $N(\\Gamma)$ is everything that can be reached from $\\Gamma$ and is not higher than $\\Gamma$. The path may go over a hill, since only its end is restricted.",
      "answer": "In the $3\\times2$ box there are only two different neighborhoods. From a top state, with $q=5$, all ten states count. From a lower state, with $q=4$, only the four lower ones do."
    },
    {
      "key": "i-max",
      "page": 3,
      "from": 171,
      "to": 236,
      "label": "Maximality",
      "location": "§2 · Maximality",
      "title": "At a maximal neighborhood, nothing can improve",
      "takeaway": "From a state with a maximal neighborhood, no sequence of swaps can increase q.",
      "intro": "Suppose $\\Gamma$ can reach a higher state $\\Delta$. Then everything in $N(\\Gamma)$ can also be reached from $\\Delta$, by going back through $\\Gamma$, and it lies below $\\Delta$. In addition $\\Delta$ belongs to its own neighborhood but not to that of $\\Gamma$. So the neighborhood has grown:",
      "formula": "\\Gamma\\longrightarrow\\Delta,\\quad q(\\Delta)>q(\\Gamma)\\qquad\\Longrightarrow\\qquad N(\\Gamma)\\subsetneq N(\\Delta)",
      "answer": "There are finitely many states, so this growth must stop at a neighborhood contained in no larger one. Such a neighborhood is called <i>maximal</i>. <span class=\"key\">If $N(\\Gamma)$ is maximal, no sequence of swaps from $\\Gamma$ can increase $q$.</span> Every lemma ahead uses this: find an improving sequence, and you have a contradiction."
    },
    {
      "key": "i-main",
      "page": 3,
      "from": 266,
      "to": 322,
      "label": "Theorem 2.4",
      "location": "§2 · Theorem 2.4",
      "title": "There is only one summit",
      "layout": "theorem",
      "result": "2.4",
      "takeaway": "There is one maximal neighborhood, and every T with k edges removed has it.",
      "intro": "Here $T\\setminus D$ means $T$ with the edges of $D$ removed. In the $3\\times2$ box the set $D$ is a single edge, and there are six choices. All six states have the same neighborhood, namely the whole space.",
      "answer": "This is stronger than Theorem 1.1. It says not only that everything is connected, but also where the meeting point is. A landscape could have several summits with valleys between them. The theorem says that this one does not."
    },
    {
      "key": "i-deduce",
      "page": 3,
      "from": 533,
      "to": 617,
      "label": "Proof of 1.1",
      "location": "§2 · Proof of Theorem 1.1",
      "title": "One summit is enough",
      "takeaway": "Two states lie below the same summit, so a path goes up to it and down again.",
      "intro": "Take any two states $\\Gamma$ and $\\Gamma'$. Each lies in its own neighborhood, and so in some maximal one. By Theorem 2.4 there is only one maximal neighborhood, say $N(\\Delta)$, so both lie in it. That means $\\Delta$ reaches both:",
      "formula": "\\Gamma\\ \\longleftarrow\\cdots\\longleftarrow\\ \\Delta\\ \\longrightarrow\\cdots\\longrightarrow\\ \\Gamma'",
      "answer": "Swaps can be undone, so reverse the left half. Now there is a path from $\\Gamma$ up to $\\Delta$ and down to $\\Gamma'$. This proves Theorem 1.1, once Theorem 2.4 is known. The rest of the proof is about Theorem 2.4."
    },
    {
      "key": "i-plan",
      "page": 3,
      "from": 324,
      "to": 514,
      "label": "The plan",
      "location": "§2 · Proof of Theorem 2.4",
      "title": "Three things to prove about a summit",
      "takeaway": "A top state is a tiling with k gaps, the tiling is T, and all such states are joined.",
      "intro": "Let $\\Gamma$ be a state whose neighborhood is maximal. The proof finds out what $\\Gamma$ looks like, in three steps.",
      "answer": "<ol class=\"steps\"><li>$\\Gamma$ is some tiling $F$ by rings with a set $D$ of $k$ edges removed, and $D$ lies in $T$ as well. This is Lemma 2.5.</li><li>The tiling $F$ is $T$ itself. This is Lemma 2.8.</li><li>Any two states of the form $T\\setminus D$ are joined by swaps. This is Lemma 2.9.</li></ol>All states $T\\setminus D$ have the same overlap, $|V(G)|-k$. If they also reach each other, then they have the same neighborhood. So there is only one maximal neighborhood."
    },
    {
      "key": "i-lem25",
      "page": 3,
      "from": 651,
      "to": 682,
      "label": "Lemma 2.5",
      "location": "§2 · Lemma 2.5",
      "title": "At the top, every chain is a broken ring",
      "layout": "theorem",
      "result": "2.5",
      "takeaway": "At a summit, the chain ends pair up along k missing edges of T.",
      "intro": "In general the two ends of a chain can be far apart. At the top this cannot happen: the $2k$ chain ends form $k$ neighbouring pairs, and each pair is missing just the edge between them. Put those $k$ edges back and only rings remain. They form $F$.",
      "answer": "The proof looks at the edges around a chain end and asks which colours they can have. Anything other than the pattern above allows a swap, or a short sequence of swaps, that raises $q$."
    },
    {
      "key": "i-colours",
      "page": 3,
      "from": 618,
      "to": 719,
      "label": "Red and blue",
      "location": "§2 · Proof of Lemma 2.5",
      "title": "Trade a red edge for a blue one and you climb",
      "takeaway": "A swap that adds a blue edge and deletes a red one raises q by one.",
      "intro": "Blue edges lie in $T$ but not in $\\Gamma$. Red edges lie in $\\Gamma$ but not in $T$. So a swap that adds a blue edge and deletes a red one gains a shared edge and loses none:",
      "formula": "+\\,{\\color{#3567a8}{xy}}-{\\color{#b32b16}{yz}}\\qquad\\Longrightarrow\\qquad q\\ \\text{becomes}\\ q+1",
      "answer": "At a summit this must be impossible. So whenever a chain end $x$ has a blue edge to $y$, and $y$ has a red edge to $z$, the swap must be illegal. The only possible obstacle is that $z$ has just one edge, which makes $z$ a chain end too. <span class=\"key\">This one observation drives the next two scenes.</span>"
    },
    {
      "key": "i-count",
      "page": 4,
      "from": 408,
      "to": 481,
      "label": "Counting",
      "location": "§2 · Proof of Lemma 2.5",
      "title": "Two counts that leave no room",
      "takeaway": "No red or blue edge joins a chain end to an ordinary site.",
      "intro": "Call an edge <i>crossing</i> if it joins a chain end to an ordinary site, one with two edges. Let $b$ and $r$ be the numbers of blue and red crossing edges. Count them from both sides.</p><p>At an ordinary site $y$ there are as many red edges as blue ones, since $y$ has two edges in $\\Gamma$ and two in $T$. If one blue edge at $y$ is crossing, the last scene shows that every red edge at $y$ is crossing too. Hence $b\\le r$.</p><p>At a chain end $x$ with a red crossing edge, that is its only edge in $\\Gamma$, so both its edges in $T$ are blue. Both must be crossing, or a swap would raise $q$. Hence $2r\\le b$.",
      "formula": "2r\\le b\\le r\\qquad\\Longrightarrow\\qquad b=r=0",
      "answer": "So at a summit, the red and blue edges at a chain end lead only to other chain ends."
    },
    {
      "key": "i-case",
      "page": 4,
      "from": 482,
      "to": 677,
      "label": "The last case",
      "location": "§2 · Proof of Lemma 2.5",
      "title": "One bad case is left, and a shuffle removes it",
      "takeaway": "A chain end whose own edge is red can always be improved, after a preparation.",
      "intro": "Suppose the only edge at a chain end $x$ is a red one, $xw$. By the last scene $w$ is also a chain end, and so is $u$ for any blue edge $uw$. We would like to swap $+uw-wx$, trading red for blue. But $x$ has only one edge, so this would leave it with none.</p><p>The cure is to give $x$ a second edge first. The ring of $T$ through $x$ has more than $2k$ sites, so they cannot all be chain ends. Walk along it to an ordinary site $z$. In the shortest case there is one site $v$ in between, with $zv$ in use and $vx$ free:",
      "formula": "\\begin{array}{lll}+xv-vz&\\text{one edge of }T\\text{ in, one out}&q\\ \\text{unchanged}\\\\[3pt]+uw-wx&\\text{now }x\\text{ has an edge to spare}&q\\ \\text{rises by }1\\end{array}",
      "answer": "That contradicts maximality. So the one edge at each chain end lies in $T$, its other edge in $T$ leads to another chain end, and these missing edges pair the ends up. This proves Lemma 2.5, and it is where <i>long</i> rings are needed."
    },
    {
      "key": "i-slide",
      "page": 5,
      "from": 322,
      "to": 396,
      "label": "Lemma 2.6",
      "location": "§2 · Lemma 2.6",
      "title": "A gap can slide along a path",
      "takeaway": "A missing edge moves along a ring by swaps, starting from the far end.",
      "intro": "A <i>gap</i> is an edge of the box that the state does not use. We want to move gaps around a ring. Here are five consecutive edges $e_0,\\ldots,e_4$ of a path, with a $1$ for an edge in use and a $0$ for a gap. The goal is to fill $e_0$ and open $e_3$.",
      "formula": "\\begin{array}{l|cccc|c}&e_0&e_1&e_2&e_3&e_4\\\\\\hline\\text{start}&0&1&0&1&1\\\\+e_2-e_3&0&1&\\color{#b32b16}{1}&\\color{#b32b16}{0}&1\\\\+e_0-e_1&\\color{#b32b16}{1}&\\color{#b32b16}{0}&1&0&1\\end{array}",
      "answer": "The order matters. Deleting $e_3$ is safe because $e_4$ still holds its far site, and deleting $e_1$ is safe because $e_2$ has just been filled. In the other order the first deletion would leave a site with no edges. Lemma 2.6 says that this works for any path that starts with a gap at a chain end, has an edge in use just beyond its far end, and has no other edges of the state at its inner sites."
    },
    {
      "key": "i-transfer",
      "page": 5,
      "from": 559,
      "to": 606,
      "label": "Transfers",
      "location": "§2 · Figure 5",
      "title": "Crossing to the next ring takes two swaps",
      "takeaway": "Two swaps carry a gap from one ring to a neighbouring one.",
      "intro": "Sliding keeps a gap on its own ring. To pass it to another ring, use an edge $bd$ of the box that joins the two. The gap starts at $ab$ and should end at $cd$.",
      "answer": "The first swap, $+bd-dc$, opens the second ring and merges both into one chain. The second, $+ab-bd$, closes the first ring again. The bridge $bd$ is used for one moment only. It is needed that $c$ and $d$ have two edges each at the start."
    },
    {
      "key": "i-lem27",
      "page": 5,
      "from": 664,
      "to": 713,
      "label": "Lemma 2.7",
      "location": "§2 · Lemma 2.7",
      "title": "So a gap can be sent anywhere",
      "layout": "theorem",
      "result": "2.7",
      "takeaway": "From a tiling with k gaps, swaps can open a gap at any chosen edge.",
      "intro": "Slides move a gap around its ring and transfers carry it across. Since the box is connected, one can get from any ring to any other. Together these moves open a gap at any edge $f$ you like.",
      "answer": "One thing can go wrong. If every site of a ring is a chain end, then edges and gaps alternate all the way round and nothing can slide. The paper calls such a ring <i>stuck</i>. But $|V(G)|>2k$, so some other ring has an ordinary site. Passing a gap to a ring like that gives the stuck ring room again."
    },
    {
      "key": "i-lem28",
      "page": 6,
      "from": 435,
      "to": 548,
      "label": "Lemma 2.8",
      "location": "§2 · Lemma 2.8",
      "title": "The tiling at the top must be the landmark",
      "layout": "theorem",
      "result": "2.8",
      "takeaway": "An edge of F outside T could be given up for free, which would raise q.",
      "intro": "Suppose $F\\ne T$. Then $F$ has an edge $f$ that is not in $T$. By Lemma 2.7, swaps lead from $F\\setminus D$ to some $F\\setminus D'$ in which $f$ is one of the $k$ gaps. Before, all $k$ gaps were edges of $T$. Now at least one, $f$, is not. So fewer shared edges are missing: $$q(F\\setminus D')-q(F\\setminus D)=k-|D'\\cap T|=|D'\\setminus T|\\ge1.$$",
      "answer": "The overlap went up, although the neighborhood was maximal. This is a contradiction, so $F=T$."
    },
    {
      "key": "i-lem29",
      "page": 6,
      "from": 574,
      "to": 682,
      "label": "Lemma 2.9",
      "location": "§2 · Lemma 2.9",
      "title": "All broken copies of the landmark are joined",
      "layout": "theorem",
      "result": "2.9",
      "takeaway": "Bring all gaps to one standard arrangement, from either side.",
      "intro": "Do not try to match the gaps of $D$ with those of $D'$. Instead choose one standard arrangement $D_*$ and bring both to it. Pick a ring $C$ of $T$ and let $D_*$ consist of $k$ alternate edges of $C$. There is room, since $C$ has more than $2k$ sites. $$T\\setminus D\\ \\longrightarrow\\cdots\\longrightarrow\\ T\\setminus D_*\\ \\longleftarrow\\cdots\\longleftarrow\\ T\\setminus D'$$",
      "answer": "Gaps are put in place one at a time. A gap already on $C$ slides into position, and a gap elsewhere is first carried next to $C$ and transferred. The ring $C$ is chosen so that the rest of the box stays connected without it, which means gaps outside can move without disturbing those already placed. Reversing the second half finishes the proof."
    },
    {
      "key": "i-knots",
      "page": 7,
      "from": 371,
      "to": 529,
      "label": "Sampling knots",
      "location": "§3 · Example application",
      "title": "Closing the chain gives a random knot",
      "takeaway": "With k = 1, suitable states close up into uniformly random Hamiltonian cycles.",
      "intro": "Run the sampler with one chain in a three-dimensional box, and keep only the states with no rings whose two ends are neighbours. Adding the edge between the ends gives a closed curve through every site, a <i>Hamiltonian cycle</i>. In three dimensions it may be knotted.",
      "formula": "n\\text{ states}\\ \\longrightarrow\\ \\text{one cycle on }n\\text{ sites}",
      "answer": "A cycle on $n$ sites has $n$ edges, and deleting any one of them gives a state. So every cycle comes from the same number of states. The states kept are equally likely, so the cycles are too. The $3\\times2$ box shows it in miniature: its six top states are the six ways of cutting the one cycle. The authors made 4.9 million cycles in 45 regions of two lattices, all satisfying the hypotheses of Theorem 2.4."
    },
    {
      "key": "i-curve",
      "page": 8,
      "from": 427,
      "to": 506,
      "label": "The curve",
      "location": "§3 · Results",
      "title": "Full packing gives a different knotting curve",
      "takeaway": "Fully packed cycles do not follow the curve found at lower density.",
      "intro": "Dai and Doyle found that, for curves filling up to about a quarter of the space, the chance $p$ of being knotted determines the average complexity of the knots [12]. The authors asked whether this holds at full packing. They measured complexity by the average number of crossings and fitted both data sets with $x:=\\ln\\frac{1}{1-p}$:",
      "formula": "\\begin{array}{cc|cc}x&p&\\begin{array}{c}\\text{lower density}\\\\3.29+2.37\\,x^{1.52}\\end{array}&\\begin{array}{c}\\text{fully packed}\\\\3.14+2.80\\,x^{1.24}\\end{array}\\\\\\hline1&63.2\\%&5.7&5.9\\\\3&95.0\\%&15.9&14.1\\\\6&99.8\\%&39.4&29.0\\end{array}",
      "answer": "The curves agree at first and then separate. Within the fully packed data, neither the lattice nor the shape of the region made a difference. The new numbers are upper bounds, which the authors believe to be close to the truth. Part of the difference may come from how the earlier study simplified its knots."
    },
    {
      "key": "i-breaks",
      "page": 9,
      "from": 159,
      "to": 260,
      "label": "When it fails",
      "location": "§4 · Figure 7",
      "title": "One extra site, and the space falls apart",
      "takeaway": "Without a tiling by rings, the space of states can split into pieces.",
      "intro": "Attach one extra site $p$ below the middle of a short side of the $3\\times4$ box. The box alone has 113 states with one chain, all joined. With the extra site there are only six, and swaps join them in three separate pairs.",
      "answer": "The extra site has only one edge, so it can never lie on a ring. Hence no tiling by rings exists, and the theorem does not apply. It is also always a chain end, which fixes almost everything else. A sampler started in one pair would run forever and never see the other four states."
    },
    {
      "key": "i-open",
      "page": 8,
      "from": 533,
      "to": 618,
      "label": "Open questions",
      "location": "§4 · Conclusions",
      "title": "What is still unknown",
      "layout": "finale",
      "takeaway": "It is open which graphs work, and how fast the sampler forgets its start.",
      "intro": "The theorem gives a condition that is enough. No exact description is known of the graphs on which every state can be reached.",
      "answer": "The larger question is speed. The sampler reaches everything eventually, and experiments suggest that it does so efficiently, but nobody has proved how long it takes."
    }
  ],
  "groups": [
    [
      0,
      "Prelude"
    ],
    [
      1,
      "The question"
    ],
    [
      5,
      "The theorem"
    ],
    [
      9,
      "The climb"
    ],
    [
      16,
      "The lemmas"
    ],
    [
      26,
      "What it gives"
    ]
  ],
  "formal": {
    "scenes": [
      {
        "key": "theorem",
        "page": 2,
        "from": 144,
        "to": 179,
        "label": "Theorem 1.1",
        "takeaway": "Any two fully packed configurations are joined by finitely many swaps.",
        "location": "§1 · Theorem 1.1",
        "title": "The theorem, in two languages",
        "intro": "The printed theorem is on the left. Here is the same theorem in Lean. Each step lights up one phrase on the page and the code that says it.",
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
        "intro": "A definition gives a name to something built from earlier notions. This one says what it takes for a graph $F$ to be a $2$-factor of $G$.",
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
        "title": "An assumption with a name",
        "intro": "The paper fixes this assumption at the start of Section 2 and then keeps it in mind. Lean gives it a name, «LongCycles», so that each theorem can ask for it.",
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
        "intro": "The paper speaks of rings and chains, then says “equivalently” and counts degrees. The formalisation takes the second description as its definition.",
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
        "intro": "«SwapAt» does not perform a move. It asks about two graphs and three sites: is $\\Gamma'$ what you get from $\\Gamma$ by the swap $+xy-yz$?",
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
        "title": "A definition that returns a number",
        "intro": "The definitions so far returned a statement, true or false. This one returns a natural number, «ℕ». In the figure, shared edges are black, edges only in $\\Gamma$ are red, and edges only in $T$ are blue.",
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
        "title": "A set, given by a condition",
        "intro": "A neighborhood is a collection of states, so its type is «Set (SimpleGraph V)». Each dot is one of the 113 states of a $4\\times3$ box with $k=1$, placed at height $q$, and lines are swaps. Point at a dot to see its neighborhood.",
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
        "title": "What “maximal” says",
        "intro": "The paper says “maximal under inclusion”. The definition says what that means for a set «N», in two parts joined by «∧».",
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
        "title": "“Unique” becomes an equation",
        "intro": "The theorem is given a gap set «D»: $k$ edges of $T$ whose removal leaves a state. It proves two things about $N(T\\setminus D)$.",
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
        "title": "“There is” comes first",
        "intro": "The claim begins with «∃», so a proof has to produce two objects, a graph «F» and a set of edges «D», and then show that they fit. The figure has $k=2$.",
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
        "title": "Three lines of proof",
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
        "title": "Every phrase becomes an input",
        "intro": "The printed lemma describes a path in several sentences. In Lean each phrase is one more input. The figure follows an example with gaps at $e_0$ and $e_2$.",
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
        "title": "A halfway state with a name",
        "intro": "A transfer is two swaps in a row. The definition first lists what must hold at the start, then asks for a state in the middle.",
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
        "title": "“For every edge” is one more input",
        "intro": "First the box and the tiling, then the state $\\Gamma=F\\setminus D$, then the edge «f». The claim starts at «∃ D'». Click any solid edge to choose $f$.",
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
        "title": "A contradiction, line by line",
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
        "title": "A short statement, once the words exist",
        "intro": "All the notions in this lemma were defined earlier, so the statement is almost a transcription. Here $k=2$.",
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
      }
    ],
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
        2,
        "The vocabulary"
      ],
      [
        7,
        "The landscape"
      ],
      [
        12,
        "The lemmas"
      ],
      [
        19,
        "The verdict"
      ]
    ]
  },
  "twins": {
    "i-melt": [
      "state",
      0
    ],
    "i-why": [
      "theorem",
      0
    ],
    "i-move": [
      "swap",
      0
    ],
    "i-question": [
      "steps",
      0
    ],
    "i-state": [
      "state",
      0
    ],
    "i-thm": [
      "theorem",
      0
    ],
    "i-boxes": [
      "theorem",
      6
    ],
    "i-undo": [
      "swap",
      0
    ],
    "i-landmark": [
      "factor",
      0
    ],
    "i-overlap": [
      "overlap",
      0
    ],
    "i-detour": [
      "overlap",
      0
    ],
    "i-nbhd": [
      "nbhd",
      0
    ],
    "i-max": [
      "maximal",
      0
    ],
    "i-main": [
      "main",
      0
    ],
    "i-deduce": [
      "proof1",
      0
    ],
    "i-plan": [
      "main",
      0
    ],
    "i-lem25": [
      "complete",
      0
    ],
    "i-colours": [
      "count",
      0
    ],
    "i-count": [
      "count",
      0
    ],
    "i-case": [
      "complete",
      0
    ],
    "i-slide": [
      "transport",
      0
    ],
    "i-transfer": [
      "transfer",
      0
    ],
    "i-lem27": [
      "edges",
      0
    ],
    "i-lem28": [
      "FisT",
      0
    ],
    "i-lem29": [
      "gather",
      0
    ],
    "i-knots": [
      "trust",
      3
    ],
    "i-curve": [
      "trust",
      3
    ],
    "i-breaks": [
      "theorem",
      6
    ],
    "i-open": [
      "trust",
      3
    ]
  },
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
