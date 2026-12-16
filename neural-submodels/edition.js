const edition = {
  "margins": [
    63,
    549
  ],
  "cover": {
    "title": "Do Neural Models Prefer Their Submodels?",
    "authors": "Álvaro Ribot · Yulia Alexandr · Anna Seigal",
    "source": "arXiv:2610.28439v1 · 20 October 2026",
    "question": "Can a network fit best with a neuron switched off?",
    "context": "A spare neuron opens up new ways to reduce the error. A boundary can block them.",
    "answer": "In a shallow network, a local fit with a spare unit must be exact. Some attention models favour a simpler fit for an open set of targets.",
    "center": "Which targets have a local minimum in the smaller model?",
    "page": 1,
    "from": 294,
    "to": 518,
    "bounds": [
      83,
      277
    ],
    "display": "\\ell_h(f):=\\lVert h-f\\rVert^2"
  },
  "results": [
    {
      "id": "P2.2",
      "label": "Proposition 2.2",
      "name": "Cell bounds",
      "formal": "For any submodel $F'\\subseteq F$ and squared distance in the ambient Hilbert space,$$\\displaystyle F'\\subseteq\\mathrm{Vor}_F(F')\\subseteq\\mathrm{Vor}^{\\mathrm{loc}}_F(F')$$\n$$\\subseteq\\bigcup_{f\\in F'}(f+N_F(f)).$$",
      "plain": "A local fit forces the residual into the normal cone. A global fit is also local.",
      "page": 3,
      "from": 481,
      "to": 524,
      "bounds": [
        63,
        297
      ],
      "uses": [
        "LA.1"
      ]
    },
    {
      "id": "C2.3",
      "label": "Corollary 2.3",
      "name": "Interior tests",
      "formal": "If the union of translated normal cones over $F'$ has empty interior, there is no proximity bias. If the union of global cells has interior, there is bias.",
      "plain": "An outer bound can rule bias out. An inner bound can prove it.",
      "page": 3,
      "from": 635,
      "to": 683,
      "bounds": [
        63,
        297
      ],
      "uses": [
        "P2.2"
      ]
    },
    {
      "id": "P2.4",
      "label": "Proposition 2.4",
      "name": "Dimension test",
      "formal": "For semialgebraic $F'\\subseteq F$ in finite dimensions, equal dimensions imply proximity bias. If $\\dim F'<\\dim F$ and $F'$ lies in the smooth locus of $F$, there is no bias.",
      "plain": "An equal-dimensional piece contains a patch of the model. Smooth lower-dimensional pieces have too few normal directions.",
      "page": 3,
      "from": 283,
      "to": 344,
      "bounds": [
        315,
        549
      ]
    },
    {
      "id": "D3.1",
      "label": "Definition 3.1",
      "name": "MLP",
      "formal": "An MLP of widths $(d_0,\\dots,d_L)$ composes affine layers $A_k(x):=W_kx+b_k$ with coordinatewise activations $\\rho_k$. Its model is the family obtained by varying weights and biases. Here $\\rho_L$ is the identity.",
      "plain": "The paper calls two layers shallow and three or more deep.",
      "page": 4,
      "from": 75,
      "to": 236,
      "bounds": [
        63,
        297
      ]
    },
    {
      "id": "L3.2",
      "label": "Lemma 3.2",
      "name": "Neuron sums",
      "formal": "For a shallow MLP of hidden width $d_1$, $F$ is the sum of $d_1$ copies of the single-neuron cone $C$. Thus $\\mathrm{span}(F)=\\mathrm{span}(C)$.",
      "plain": "Each hidden unit contributes one summand. The output bias can be split among them.",
      "page": 4,
      "from": 693,
      "to": 743,
      "bounds": [
        63,
        297
      ],
      "terms": [
        "D3.1"
      ]
    },
    {
      "id": "E3.3",
      "label": "Example 3.3",
      "name": "Quadratic forms",
      "formal": "With scalar output, square activation, no biases and $d_1<d_0$, the model is the symmetric matrices of rank at most $d_1$. The global cell union of its lower ranks equals those lower ranks under Frobenius distance.",
      "plain": "Spectral truncation uses the full allowance unless the input already has lower rank.",
      "page": 4,
      "from": 284,
      "to": 478,
      "bounds": [
        315,
        549
      ],
      "terms": [
        "D3.1"
      ]
    },
    {
      "id": "T3.4",
      "label": "Theorem 3.4",
      "name": "Shallow fits",
      "formal": "Let $F$ be a shallow MLP with $d_1\\ge2$, nonconstant hidden activation and linear readout. Take $H:=\\overline{\\mathrm{span}(F)}$ under any fixed inner product. Reducing width by one gives $F'$ with$$\\mathrm{Vor}_F(F')=\\mathrm{Vor}^{\\mathrm{loc}}_F(F')=F'.$$The equality also holds for the two closures.",
      "plain": "A local optimum with one unit to spare fits its target exactly.",
      "page": 4,
      "from": 577,
      "to": 704,
      "bounds": [
        315,
        549
      ],
      "uses": [
        "L3.2",
        "P2.2",
        "LB.2",
        "CA.2"
      ],
      "terms": [
        "D3.1"
      ]
    },
    {
      "id": "C3.5",
      "label": "Corollary 3.5",
      "name": "Smaller widths",
      "formal": "Under Theorem 3.4, if $F'$ has empty interior in $H$, neither it nor any smaller nested subnetwork exhibits proximity bias.",
      "plain": "A subset of a set with empty interior still has empty interior.",
      "page": 5,
      "from": 153,
      "to": 201,
      "bounds": [
        63,
        297
      ],
      "uses": [
        "T3.4"
      ],
      "terms": [
        "D3.1"
      ]
    },
    {
      "id": "E3.9",
      "label": "Example 3.9",
      "name": "Linear bottlenecks",
      "formal": "For identity activations the affine map has linear rank at most $r:=\\min_k d_k$. Removing one neuron from a hidden layer attaining $r$ rules out bias toward that reduction. Removing one elsewhere leaves the same model.",
      "plain": "Only a narrowest layer can lower the rank ceiling.",
      "page": 5,
      "from": 577,
      "to": 697,
      "bounds": [
        63,
        297
      ],
      "uses": [
        "T3.4"
      ],
      "terms": [
        "D3.1"
      ]
    },
    {
      "id": "T3.10",
      "label": "Theorem 3.10",
      "name": "Spare path",
      "formal": "In an MLP with continuous nonconstant hidden activations and linear readout, reduce every hidden width by one. In the paper’s polynomial span or compact-support $L^2$ setting,$$\\mathrm{Vor}_F(F')=\\mathrm{Vor}^{\\mathrm{loc}}_F(F')=F'.$$",
      "plain": "A separate path can carry a dense family of directions after taking linear combinations.",
      "page": 5,
      "from": 300,
      "to": 385,
      "bounds": [
        315,
        549
      ],
      "uses": [
        "LB.3",
        "LB.2",
        "LB.4",
        "LB.5"
      ],
      "terms": [
        "D3.1"
      ]
    },
    {
      "id": "P3.11",
      "label": "Proposition 3.11",
      "name": "Last layer",
      "formal": "For an MLP with $L\\ge3$, $d_{L-1}\\ge2$ and arbitrary hidden activations, reduce the last hidden width by one. If each $f\\in F'$ has a representation with complete features, both cell unions equal $F'$.",
      "plain": "One suitable feature representation per function suffices.",
      "page": 6,
      "from": 242,
      "to": 319,
      "bounds": [
        63,
        297
      ],
      "uses": [
        "LB.2"
      ],
      "terms": [
        "D3.1"
      ]
    },
    {
      "id": "C3.12",
      "label": "Corollary 3.12",
      "name": "Width bound",
      "formal": "In Proposition 3.11 let the hidden activations be nonconstant polynomials of degrees $r_j$. Both cell unions equal $F'$ if for every $1\\le k\\le L-2$,$$d_k\\ge\\binom{d_0+r_1\\cdots r_k}{d_0}-1.$$",
      "plain": "Early features plus the constant function can span each required polynomial space.",
      "page": 6,
      "from": 410,
      "to": 461,
      "bounds": [
        63,
        297
      ],
      "uses": [
        "P3.11",
        "LB.4"
      ],
      "terms": [
        "D3.1"
      ]
    },
    {
      "id": "P3.13",
      "label": "Proposition 3.13",
      "name": "First layer",
      "formal": "In a deep MLP with nonconstant polynomial activations let $r_1:=\\deg\\rho_1$. Reducing the first hidden width by one gives no bias if $\\dim F'<\\binom{d_0+r_1}{d_0}$.",
      "plain": "One new unit supplies at least as many independent tests as there are input monomials through degree $r_1$.",
      "page": 15,
      "from": 75,
      "to": 144,
      "bounds": [
        63,
        549
      ],
      "uses": [
        "P2.2",
        "LB.6",
        "LB.4",
        "LB.8",
        "LB.7"
      ],
      "terms": [
        "D3.1"
      ]
    },
    {
      "id": "P3.14",
      "label": "Proposition 3.14",
      "name": "Any layer",
      "formal": "In a deep MLP with nonconstant polynomial activations, reduce hidden width $d_k$ by one. If $\\deg\\rho_k\\ge\\dim F'$, there is no proximity bias toward $F'$.",
      "plain": "Powers of just one varying feature give enough tests.",
      "page": 6,
      "from": 445,
      "to": 507,
      "bounds": [
        315,
        549
      ],
      "uses": [
        "P3.13",
        "LB.8",
        "LB.7",
        "P2.2"
      ],
      "terms": [
        "D3.1"
      ]
    },
    {
      "id": "T3.15",
      "label": "Theorem 3.15",
      "name": "Analytic units",
      "formal": "Take a nonzero finite compactly supported Borel measure $\\mu$ with Lebesgue density and an MLP in $L^2(\\mu,\\mathbb R^{d_L})$ with nonconstant analytic hidden activations. Reduce width $d_k$ by one. If $\\rho_k$ is nonpolynomial there is no bias. If also $k=1$ and $d_L=1$, both cell unions equal $F'$.",
      "plain": "Infinitely many tests exclude an open set of targets. The scalar first-layer case forces exact fit.",
      "page": 6,
      "from": 635,
      "to": 745,
      "bounds": [
        315,
        549
      ],
      "uses": [
        "LB.7",
        "LB.12",
        "LB.11",
        "CA.2",
        "LB.13"
      ],
      "terms": [
        "D3.1"
      ]
    },
    {
      "id": "Q3.16",
      "label": "Conjecture 3.16",
      "name": "Open conjecture",
      "formal": "For a polynomial MLP and a proper submodel obtained by making some hidden neurons inactive, the authors conjecture that $\\dim F'<\\dim F$ suffices to exclude proximity bias.",
      "plain": "The general low-degree case remains open.",
      "page": 7,
      "from": 281,
      "to": 341,
      "bounds": [
        63,
        297
      ],
      "terms": [
        "D3.1"
      ]
    },
    {
      "id": "T4.1",
      "label": "Theorem 4.1",
      "name": "Lower ranks",
      "formal": "For lightning attention on $t>1$ tokens with $1<a\\le d$, there is no proximity bias in $\\mathcal X_a$ toward $\\mathcal X_s$ for any $s<a$.",
      "plain": "A spare rank permits signed rank-one perturbations.",
      "page": 7,
      "from": 282,
      "to": 307,
      "bounds": [
        315,
        549
      ],
      "uses": [
        "PD.4",
        "PD.5"
      ]
    },
    {
      "id": "P4.2",
      "label": "Proposition 4.2",
      "name": "Vector output",
      "formal": "For $t>1$, $d>1$, $a=1$ and $d'>1$, there is no proximity bias toward the real singular locus of $\\mathcal X_1$.",
      "plain": "Even the exceptional aligned factors leave a positive dimension gap.",
      "page": 7,
      "from": 606,
      "to": 643,
      "bounds": [
        315,
        549
      ],
      "uses": [
        "PD.7",
        "LD.3",
        "LD.8"
      ]
    },
    {
      "id": "T4.3",
      "label": "Theorem 4.3",
      "name": "Scalar output",
      "formal": "For $t>1$, $a=d'=1$ and $d>1$, there is proximity bias toward $U$, the image of symmetric factors of rank at most one. It is a real boundary. For $d>2$ it is also the real singular locus.",
      "plain": "An eigenvalue restriction creates a boundary even in dimension two, where the projective model is smooth.",
      "page": 8,
      "from": 436,
      "to": 486,
      "bounds": [
        63,
        297
      ],
      "uses": [
        "LD.9",
        "LD.10",
        "LD.11",
        "PD.12"
      ]
    },
    {
      "id": "T4.4",
      "label": "Theorem 4.4",
      "name": "One token",
      "formal": "For $t=1$ write $\\psi(S,V)(x):=(Vx)(x^\\top Sx)$. If $a=d>1$ and $d'>1$, the complex projective singular locus is the image of rank-one $V$ and $\\mathrm{rank}(S)\\le2$, with no bias toward its real counterpart. If $a>1$ and $2a<d$, the singular locus is the projective image of $\\mathrm{rank}(S)\\le2a-1$. There is bias toward inertia $(a,a-1,d-2a+1)$.",
      "plain": "The first regime concerns ambiguous factors. The second also limits eigenvalue signs.",
      "page": 8,
      "from": 457,
      "to": 653,
      "bounds": [
        315,
        549
      ],
      "uses": [
        "PE.2",
        "PE.4",
        "PE.6"
      ]
    },
    {
      "id": "F5",
      "label": "Figure 5",
      "name": "Training curves",
      "formal": "With $d=t=2$, $a=d'=1$, 512 Gaussian inputs and 500 Adam steps, the median ratio of the smaller to larger singular value of $S$ over 30 runs falls rapidly toward zero for lightning attention and more slowly for softmax.",
      "plain": "The plotted statistic measures approach to rank one under this training setup.",
      "page": 9,
      "from": 457,
      "to": 668,
      "bounds": [
        63,
        297
      ]
    },
    {
      "id": "LA.1",
      "label": "Lemma A.1",
      "name": "First order test",
      "formal": "If a Fréchet differentiable loss $\\ell$ on $H$ has a local minimum over $F$ at $f$, then $-\\nabla\\ell(f)\\in N_F(f)$.",
      "plain": "Expand the loss along feasible sequences. Every limiting directional derivative is nonnegative.",
      "page": 12,
      "from": 246,
      "to": 266,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "CA.2",
      "label": "Corollary A.2",
      "name": "Zero normals",
      "formal": "If $N_F(f)=\\{0\\}$ throughout $F'$, both the global and local cell unions equal $F'$.",
      "plain": "Only a zero residual can pass the test.",
      "page": 12,
      "from": 390,
      "to": 405,
      "bounds": [
        63,
        549
      ],
      "uses": [
        "P2.2"
      ]
    },
    {
      "id": "LB.1",
      "label": "Lemma B.1",
      "name": "Polar cone",
      "formal": "A symmetric cone with dense linear span in $H$ has zero polar.",
      "plain": "Testing both signs forces orthogonality to a dense set.",
      "page": 13,
      "from": 114,
      "to": 127,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "LB.2",
      "label": "Lemma B.2",
      "name": "Adding a cone",
      "formal": "If $C$ is a symmetric cone with dense span in $H$ and $F'+C\\subseteq F$, normals vanish on $F'$ and both cell unions equal $F'$. The same conclusions hold for the closures.",
      "plain": "Adding a small multiple of each cone vector realizes it as a tangent.",
      "page": 13,
      "from": 169,
      "to": 222,
      "bounds": [
        63,
        549
      ],
      "uses": [
        "LB.1",
        "P2.2"
      ]
    },
    {
      "id": "LB.3",
      "label": "Lemma B.3",
      "name": "Parallel path",
      "formal": "Reduce every hidden width of an MLP by one to obtain $F'$. The model $\\widetilde C$ of hidden widths all one is a symmetric cone with $F'+\\widetilde C\\subseteq F$.",
      "plain": "Block diagonal weights keep the two computations separate until readout.",
      "page": 13,
      "from": 574,
      "to": 614,
      "bounds": [
        63,
        549
      ],
      "terms": [
        "D3.1"
      ]
    },
    {
      "id": "LB.4",
      "label": "Lemma B.4",
      "name": "Polynomial span",
      "formal": "For a polynomial $\\sigma$ of degree $R\\ge1$, the span of $\\sigma(q)$ over polynomials $q$ of degree at most $n$ equals all polynomials of degree at most $Rn$.",
      "plain": "Extract coefficients after varying the inputs to isolate products of monomials.",
      "page": 13,
      "from": 730,
      "to": 745,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "LB.5",
      "label": "Lemma B.5",
      "name": "Path density",
      "formal": "For continuous nonconstant hidden activations, at least one nonpolynomial, the last hidden outputs of width-one paths span a uniformly dense subspace of $C(K)$ for compact input set $K$.",
      "plain": "A nonpolynomial stage gives universal approximation. Subsequent stages preserve the closed span.",
      "page": 14,
      "from": 225,
      "to": 282,
      "bounds": [
        63,
        549
      ],
      "uses": [
        "LB.4"
      ]
    },
    {
      "id": "LB.6",
      "label": "Lemma B.6",
      "name": "Curve velocities",
      "formal": "For a two-sided curve in $F$ differentiable at zero with $\\gamma(0)=f$, every normal at $f$ is orthogonal to $\\gamma'(0)$.",
      "plain": "Approach zero from both sides.",
      "page": 15,
      "from": 169,
      "to": 203,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "LB.7",
      "label": "Lemma B.7",
      "name": "Constants",
      "formal": "In the MLP setting with biases and ambient closed span, $N_F(c)=\\{0\\}$ for every constant function $c$.",
      "plain": "Output biases translate the whole model by a constant.",
      "page": 15,
      "from": 243,
      "to": 264,
      "bounds": [
        63,
        549
      ],
      "uses": [
        "LB.2"
      ],
      "terms": [
        "D3.1"
      ]
    },
    {
      "id": "LB.8",
      "label": "Lemma B.8",
      "name": "Counting normals",
      "formal": "In dimension $n$, let a semialgebraic parameter set carry semialgebraic maps $\\Phi$ into $F$ and $v_i$ orthogonal to all normals at $\\Phi(\\theta)$. On a semialgebraic subset $S$ of the image suppose these vectors across each fibre span at least $m$ dimensions. The translated normals over $S$ lie in a semialgebraic set of dimension at most $\\dim S+n-m$.",
      "plain": "Each independent test removes a degree of freedom from the residual.",
      "page": 15,
      "from": 347,
      "to": 404,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "PB.9",
      "label": "Proposition B.9",
      "name": "No biases",
      "formal": "For a deep biasless monomial MLP with powers $r_j\\ge1$, reducing the first hidden width by one gives no bias if $\\dim F'<\\binom{d_0+r_1-1}{r_1}$.",
      "plain": "Without offsets only homogeneous monomials enter this count.",
      "page": 16,
      "from": 102,
      "to": 140,
      "bounds": [
        63,
        549
      ],
      "uses": [
        "P3.13",
        "LB.6"
      ],
      "terms": [
        "D3.1"
      ]
    },
    {
      "id": "EB.10",
      "label": "Example B.10",
      "name": "Sharp threshold",
      "formal": "For biasless widths $(2,3,1,1)$ and two cubic activations, reducing width three to two gives a proper submodel of dimension four, equal to the full dimension, with proximity bias.",
      "plain": "Binary cubics of negative discriminant already form an open family of sums of two cubes.",
      "page": 16,
      "from": 268,
      "to": 365,
      "bounds": [
        63,
        549
      ],
      "uses": [
        "P2.4"
      ],
      "terms": [
        "D3.1"
      ]
    },
    {
      "id": "LB.11",
      "label": "Lemma B.11",
      "name": "Feature tests",
      "formal": "Under Theorem 3.15 let $\\eta$ be the input features at the reduced layer and $J$ the downstream Jacobian at the next affine output. For every continuous scalar $\\gamma$ on feature space and every column $Je_\\ell$, the product $Je_\\ell(\\gamma\\circ\\eta)$ lies in $H$ and is orthogonal to all normals at the represented fit.",
      "plain": "Uniform approximation extends the reinserted unit’s test to arbitrary continuous functions of the features.",
      "page": 16,
      "from": 651,
      "to": 711,
      "bounds": [
        63,
        549
      ],
      "uses": [
        "LB.6"
      ]
    },
    {
      "id": "LB.12",
      "label": "Lemma B.12",
      "name": "Analytic zeros",
      "formal": "A nonzero real analytic function on Euclidean space vanishes on a Lebesgue null set. Under Theorem 3.15, for a nonconstant fit some downstream column is nonzero almost everywhere and its products with successive powers of one varying feature are linearly independent to every finite order.",
      "plain": "An analytic feature cannot take only finitely many values on a set of positive measure unless it is constant.",
      "page": 17,
      "from": 103,
      "to": 155,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "LB.13",
      "label": "Lemma B.13",
      "name": "Null slices",
      "formal": "On a compact parameter set in $\\mathbb R^P$, let $A(\\theta):V\\to\\mathbb R^M$ be linear on a finite-dimensional Euclidean space $V$, with rank at least $P+1$. If $A,c$ vary Lipschitz continuously, vectors satisfying $A(\\theta)v=c(\\theta)$ for some parameter form a Lebesgue null set.",
      "plain": "Cover the parameters at scale $\\varepsilon$. The solution tubes shrink in at least one more dimension than the parameter count.",
      "page": 17,
      "from": 242,
      "to": 282,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "PC.1",
      "label": "Proposition C.1",
      "name": "Shorter filters",
      "formal": "For a one-channel biasless one-dimensional CNN with at least two layers and generic polynomial activation of sufficiently high degree vanishing at zero, take semialgebraic $F'\\subseteq F$ of smaller dimension. The local cell union lies in a semialgebraic set of dimension at most $\\dim H-\\dim F+\\dim F'$.",
      "plain": "Shorter filters and the singular locus have no proximity bias.",
      "page": 18,
      "from": 288,
      "to": 336,
      "bounds": [
        63,
        549
      ],
      "uses": [
        "LB.8",
        "P2.2"
      ]
    },
    {
      "id": "PD.1",
      "label": "Proposition D.1",
      "name": "Rank tangents",
      "formal": "For $D_a:=\\{A:\\mathrm{rank}(A)\\le a\\}$ and $A$ of rank $s<a$, the tangent cone equals the tangent space to the rank-$s$ stratum plus $D_{a-s}$.",
      "plain": "Vary the existing factors and add up to $a-s$ new rank-one terms.",
      "page": 18,
      "from": 589,
      "to": 652,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "PD.2",
      "label": "Proposition D.2",
      "name": "Free variations",
      "formal": "For $t>1$, $p=\\phi(A,V)$ and $\\mathrm{rank}(A)<a$, the normal cone at $p$ in $\\mathcal X_a$ lies in $\\mathcal J_{A,V}^\\perp$, where $\\mathcal J$ is the unrestricted differential image.",
      "plain": "Signed rank-one changes span all matrix changes.",
      "page": 19,
      "from": 228,
      "to": 277,
      "bounds": [
        63,
        549
      ],
      "uses": [
        "PD.1"
      ]
    },
    {
      "id": "LD.3",
      "label": "Lemma D.3",
      "name": "Kernel size",
      "formal": "For $t>1$ and nonzero $A,V$, the unrestricted differential image has dimension $d^2+dd'-1$ except when $A=kq^\\top,V=hk^\\top$. Then it has dimension $d^2+dd'-d$.",
      "plain": "Comparing two distinct tokens isolates the extra ambiguity of aligned factors.",
      "page": 19,
      "from": 527,
      "to": 552,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "PD.4",
      "label": "Proposition D.4",
      "name": "Regular rank",
      "formal": "For $t>1$, $1\\le s<a\\le d$, let $U_s$ consist of exact-rank-$s$ outputs admitting a rank-$s$ parametrization with differential image of dimension $\\dim\\mathcal X_d$. There is no bias toward $U_s$.",
      "plain": "The dimension deficit is at least $(d-s)^2$.",
      "page": 19,
      "from": 701,
      "to": 745,
      "bounds": [
        63,
        549
      ],
      "uses": [
        "PD.2",
        "P2.2"
      ]
    },
    {
      "id": "PD.5",
      "label": "Proposition D.5",
      "name": "Aligned factors",
      "formal": "For $t>1$ and $1<a\\le d$, the nonzero outputs $Y$ with $A=kq^\\top,V=hk^\\top$ exhibit no bias in $\\mathcal X_a$.",
      "plain": "The smaller parameter family offsets the larger kernel.",
      "page": 20,
      "from": 215,
      "to": 248,
      "bounds": [
        63,
        549
      ],
      "uses": [
        "LD.3",
        "PD.2"
      ]
    },
    {
      "id": "LD.6",
      "label": "Lemma D.6",
      "name": "Singular sets",
      "formal": "For $t,d>1$ with $a>1$ or $d'>1$, the complex projective singular locus is the projectivized lower-rank model $\\mathcal X_{a-1}^{\\mathbb C}$ if $1<a<d$. For $a=d$ or $a=1,d'>1$ it is the projective image of pairs with both ranks one.",
      "plain": "Singularities can come from the rank constraint or the map from factors to functions.",
      "page": 20,
      "from": 516,
      "to": 597,
      "bounds": [
        63,
        549
      ],
      "uses": [
        "LD.8",
        "PD.7",
        "LD.3"
      ]
    },
    {
      "id": "PD.7",
      "label": "Proposition D.7",
      "name": "Finite fibres",
      "formal": "For $t,d>1$, the complex projective attention map from the product of the rank-constrained and value factors has finite fibres. It is birational for $a>1$ or $d'>1$, and generically two-to-one for $a=d'=1$.",
      "plain": "The two possible preimages exchange linear factors.",
      "page": 20,
      "from": 624,
      "to": 653,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "LD.8",
      "label": "Lemma D.8",
      "name": "Smoothness test",
      "formal": "For a finite birational surjection between irreducible projective varieties, a target point is smooth exactly when it has one preimage, that preimage is smooth and the differential there is injective.",
      "plain": "Check the source, the fibre and the derivative separately.",
      "page": 21,
      "from": 206,
      "to": 242,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "LD.9",
      "label": "Lemma D.9",
      "name": "Symmetric form",
      "formal": "For $t,d>1$, $a=d'=1$, write $A=kq^\\top,V=v^\\top$ and $S:=(vk^\\top+kv^\\top)/2$. The linear map from $q\\otimes S$ to the output is injective. Over the complex numbers the possible $S$ have rank at most two. Over the reals they have at most one eigenvalue of each strict sign.",
      "plain": "Terms involving two different tokens recover the tensor.",
      "page": 23,
      "from": 74,
      "to": 111,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "LD.10",
      "label": "Lemma D.10",
      "name": "Rank two locus",
      "formal": "The complex projective variety of symmetric matrices of rank at most two is smooth for $d=2$. For $d>2$ its singular locus is exactly rank one.",
      "plain": "At rank one all first derivatives of the three-rowed minors vanish.",
      "page": 23,
      "from": 274,
      "to": 291,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "LD.11",
      "label": "Lemma D.11",
      "name": "Kernel block",
      "formal": "Let $S$ be positive semidefinite of rank one and $K:=\\ker S$. In the real symmetric family with at most one eigenvalue of each strict sign, tangents are symmetric matrices whose block on $K$ is negative semidefinite of rank at most one. Normals are positive semidefinite matrices supported on $K$.",
      "plain": "A second positive eigenvalue is forbidden.",
      "page": 23,
      "from": 456,
      "to": 580,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "PD.12",
      "label": "Proposition D.12",
      "name": "Open set of fits",
      "formal": "For $t,d>1$ and $a=d'=1$, the union of global cells over $U$, the image of factors $S$ of rank at most one, contains a nonempty open set.",
      "plain": "Small outward displacements retain a nearest point. Moving the point fills the remaining dimensions.",
      "page": 24,
      "from": 75,
      "to": 103,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "LE.1",
      "label": "Lemma E.1",
      "name": "Factor test",
      "formal": "For one token over the complex numbers a nonzero quadratic $Q_S(x):=x^\\top Sx$ factors into linear forms exactly for rank at most two. Projective fibres are finite and singletons unless $V=hv^\\top$ has rank one and $Q_S$ factors. The affine kernel has dimension $d$ if $v^\\top x$ divides $Q_S$ in this case, and otherwise consists of scaling.",
      "plain": "A common linear factor can move between the value map and the quadratic.",
      "page": 25,
      "from": 438,
      "to": 497,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "PE.2",
      "label": "Proposition E.2",
      "name": "Full rank cap",
      "formal": "For $t=1$, $a=d>1$, $d'>1$, the complex projective singular locus is the image of $\\mathrm{rank}(V)=1$ and $\\mathrm{rank}(S)\\le2$. Its real counterpart has no proximity bias.",
      "plain": "Even the repeated-factor outputs are too few to supply an open set.",
      "page": 25,
      "from": 699,
      "to": 743,
      "bounds": [
        63,
        549
      ],
      "uses": [
        "LE.1",
        "LD.8"
      ]
    },
    {
      "id": "PE.3",
      "label": "Proposition E.3",
      "name": "Allowed signs",
      "formal": "For $1\\le a<d$, symmetric parts of matrices of rank at most $a$ are exactly the complex symmetric matrices of rank at most $\\min(2a,d)$ over the complex numbers. Over the reals each strict sign has multiplicity at most $a$, and this suffices.",
      "plain": "Write the real symmetric part as a difference of two positive semidefinite matrices of ranks at most $a$.",
      "page": 26,
      "from": 495,
      "to": 546,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "PE.4",
      "label": "Proposition E.4",
      "name": "Rank boundary",
      "formal": "For $t=1$, $a>1$, $2a<d$, the complex projective singular locus is the image of symmetric factors of rank at most $2a-1$.",
      "plain": "At rank $2a$ the quadratic is irreducible and its source is smooth.",
      "page": 26,
      "from": 664,
      "to": 685,
      "bounds": [
        63,
        549
      ],
      "uses": [
        "PE.3",
        "LE.1",
        "LD.8"
      ]
    },
    {
      "id": "LE.5",
      "label": "Lemma E.5",
      "name": "Inertia cone",
      "formal": "In the real symmetric family with at most $a$ eigenvalues of each strict sign, take inertia $(a,a-1,d-2a+1)$. The tangent block on the kernel is negative semidefinite of rank at most one, with other blocks free. Normals are positive semidefinite on the kernel and zero elsewhere. Swapping sign counts reverses the inequalities.",
      "plain": "The kernel can gain one negative direction and no positive direction.",
      "page": 27,
      "from": 151,
      "to": 219,
      "bounds": [
        63,
        549
      ]
    },
    {
      "id": "PE.6",
      "label": "Proposition E.6",
      "name": "One-sided fits",
      "formal": "For $t=1$, $a>1$, $2a<d$, the outputs with nonzero $V$ and symmetric inertia $(a,a-1,d-2a+1)$ exhibit proximity bias.",
      "plain": "Varying the boundary point and its outward displacement produces an open family of targets.",
      "page": 27,
      "from": 305,
      "to": 319,
      "bounds": [
        63,
        549
      ],
      "uses": [
        "PD.12",
        "LE.5"
      ]
    },
    {
      "id": "Numerics",
      "label": "Numerical evidence",
      "name": "Sampled ranks",
      "page": 27,
      "to": 744,
      "formal": "Among 10,768 tested polynomial MLP cases, all 7,698 with a dimension drop satisfied the sampled generic inequality. The 3,070 equal-dimensional cases had equality. The modular ranks are uncertified.",
      "plain": "The sampled derivatives give enough independent tests in every dimension-dropping case at generic parameters. Exceptional subsets remain to be checked.",
      "from": 578
    }
  ],
  "scenes": [
    {
      "key": "target",
      "location": "§2 · Squared distance",
      "label": "The target",
      "title": "What does a spare neuron tell us?",
      "intro": "Imagine a teacher producing a target function $h$ [17]. A student can choose any function $f$ in its neural model $F$. Its loss measures the squared distance in a Hilbert space $H$.",
      "answer": "Switch off a hidden neuron to get a smaller family $F'$. A fit in $F'$ must compete with all nearby functions in $F$, including those that use the neuron. This is a question about functions. Different weights may produce the very same fit. Throughout this reading, numbers in brackets follow the paper’s bibliography in printed order.",
      "takeaway": "A candidate in the submodel must withstand improvements from the whole model.",
      "page": 2,
      "from": 243,
      "to": 438,
      "bounds": [
        315,
        549
      ],
      "formula": "\\ell_h(f):=\\lVert h-f\\rVert^2",
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "cells",
      "location": "§2 · Voronoi cells",
      "label": "Open sets",
      "title": "Turn the fitting problem around",
      "intro": "Fix the candidate $f$. Collect the targets for which it wins against every competitor. This is its Voronoi cell [8]. Ask it to win only against nearby competitors and the cell can grow.",
      "answer": "Now let $f$ vary over the submodel. If the union of its local cells contains an open ball of targets, the authors call this <em>proximity bias</em>. The winning fit can change across that ball. In finite-dimensional semialgebraic problems, positive volume gives the same test.",
      "takeaway": "A single target with a simple fit does not establish a preference.",
      "page": 2,
      "from": 444,
      "to": 701,
      "bounds": [
        315,
        549
      ],
      "layout": "lede",
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "curves",
      "location": "§2 · Figure 2",
      "label": "Four curves",
      "title": "A crossing and a cusp behave differently",
      "intro": "Look at the purple regions in Figure 2. Each shows the targets that admit the marked point as a local fit. On the parabola they lie along a line. At the crossing they shrink to a single point.",
      "answer": "At the crossing a fit has to resist motion along both branches, in both directions. At the cusp both branches head right. Targets strictly to the left therefore have a local fit at the tip. The boundary in the last panel has the same advantage. Figure 7 on page 28 gives the exact cells.",
      "takeaway": "Two singular points can have opposite answers.",
      "page": 3,
      "from": 71,
      "to": 262,
      "bounds": [
        63,
        549
      ],
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "normal",
      "location": "§2 · Tangents and normals",
      "label": "The residual",
      "title": "Which directions can improve a fit?",
      "intro": "A tangent direction $v$ is a limit of rescaled feasible displacements from $f$ [27]. Moving along it changes squared loss to first order by $-2\\langle h-f,v\\rangle$. A negative change would disqualify $f$.",
      "answer": "So the residual $h-f$ belongs to the normal cone $N_F(f)$, the set of vectors passing every inequality above. If both signs of $v$ are feasible, the inner product must be zero. Lemma A.1 makes this argument work even without a smooth curve.",
      "takeaway": "Every two-sided direction imposes an equality on the residual.",
      "page": 3,
      "from": 283,
      "to": 477,
      "bounds": [
        63,
        297
      ],
      "formula": "\\langle h-f,v\\rangle\\le0\\quad(v\\in T_F(f))",
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "bounds",
      "location": "§2 · Proposition 2.2",
      "label": "Two tests",
      "title": "How to prove either answer",
      "intro": "Write $\\mathrm{Vor}$ for the union of global cells and $\\mathrm{Vor}^{\\mathrm{loc}}$ for the union of local cells over the indicated submodel.",
      "answer": "Corollary 2.3 gives two routes. To rule out bias, show that even the last set has empty interior. To prove bias, find an open ball in the global cells. A large normal cone alone supplies only a necessary condition.",
      "takeaway": "The proof needs an upper bound for a negative answer and a construction for a positive one.",
      "page": 3,
      "from": 481,
      "to": 524,
      "bounds": [
        63,
        297
      ],
      "result": "P2.2",
      "layout": "theorem",
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "dimension",
      "location": "§2 · Proposition 2.4",
      "label": "Dimension",
      "title": "How many targets can smooth fits reach?",
      "intro": "Suppose the ambient space has dimension $n$ and the model has dimension $m$. At a smooth point, normal vectors have $n-m$ free coordinates. If the fit ranges over a smooth part of dimension $s$, this gives at most $s+n-m$ dimensions in total.",
      "answer": "For $s<m$ this falls short of $n$. Semialgebraic geometry [5] makes the count rigorous. In the equal-dimensional case the smaller family contains a patch of the model away from competing pieces. Targets close enough to that patch have nearest fits there.",
      "takeaway": "Only lower-dimensional pieces at singularities or boundaries need a finer test here.",
      "page": 3,
      "from": 283,
      "to": 344,
      "bounds": [
        315,
        549
      ],
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "quadratic",
      "location": "§3.1 · Example 3.3",
      "label": "A square unit",
      "title": "What can one more unit buy?",
      "intro": "With square activation, no biases and one output, a neuron computes $\\lambda(w^\\top x)^2$. In matrix form it contributes $\\lambda ww^\\top$. With $d_1$ units we can represent any symmetric matrix of rank at most $d_1$.",
      "answer": "In Frobenius distance a best approximation keeps the largest eigenvalues by magnitude [10]. If a nonzero component is left over and a slot is free, adding that component helps. The authors ask how far this reasoning extends beyond matrices [28].",
      "takeaway": "A spare rank can capture a missing component.",
      "page": 4,
      "from": 284,
      "to": 478,
      "bounds": [
        315,
        549
      ],
      "formula": "x^\\top A x=\\sum_{i=1}^{d_1}\\lambda_i(w_i^\\top x)^2",
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Value matrix.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "cone",
      "location": "Appendix B.1 · Lemma B.2",
      "label": "Both signs",
      "title": "Test every possible replacement",
      "intro": "Let $C$ be the functions one neuron can add. An output weight can be tiny and have either sign. Thus for any $g\\in C$ a spare neuron makes $f+\\varepsilon g$ and $f-\\varepsilon g$ feasible for arbitrarily small $\\varepsilon>0$.",
      "answer": "At a local minimum the residual is orthogonal to every $g$. It is therefore orthogonal to every finite linear combination and every limit of such combinations. If these fill $H$, the residual is orthogonal to itself. Lemma B.1 gives the last step.",
      "takeaway": "A single spare unit can test a whole spanning family, one direction at a time.",
      "page": 13,
      "from": 168,
      "to": 280,
      "bounds": [
        63,
        549
      ],
      "formula": "\\langle h-f,g\\rangle=0\\quad(g\\in C)",
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "shallow",
      "location": "§3.1 · Theorem 3.4",
      "label": "Exact fit",
      "title": "The only surviving targets fit exactly",
      "intro": "By Lemma 3.2 every shallow output is a sum of single-neuron functions. The replacements therefore span the same space as the full model. Lemma B.2 applies.",
      "answer": "An exact fit always wins. Conversely, a local fit with a spare neuron has zero residual. Corollary 3.5 rules out proximity bias when the smaller family has empty interior. That qualification matters when reducing width leaves all functions available.",
      "takeaway": "The local and global cells of the smaller family coincide with that family.",
      "page": 4,
      "from": 577,
      "to": 704,
      "bounds": [
        315,
        549
      ],
      "result": "T3.4",
      "layout": "theorem",
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "critical",
      "page": 5,
      "bounds": [
        63,
        297
      ],
      "to": 366,
      "location": "§3.1 · Remark 3.7",
      "label": "Critical points",
      "title": "Can training still stop there?",
      "intro": "A zero gradient in the weights tests only the directions visible at those weights. An inactive unit can hide useful directions. Earlier work finds critical points at subnetworks [19, 29], and gradient noise can favour simpler subnetworks [6].",
      "answer": "Theorem 3.4 tests all nearby functions. If every nearby function can be reached by nearby parameters, a nonzero-loss critical point with a spare unit cannot be a local minimum there. Without that local openness assumption, the function-space argument alone cannot decide what training will do.",
      "takeaway": "Parameter gradients can miss directions available in function space.",
      "from": 246
    },
    {
      "key": "path",
      "location": "Appendix B.2 · Lemma B.3",
      "label": "A path",
      "title": "Can the extra unit act independently?",
      "intro": "In a deep network, changing an early neuron can disturb everything downstream. Reserve one unit in <em>each</em> hidden layer instead [2]. Connect these units only to one another between layers and add their output at the end.",
      "answer": "The block diagonal matrices in Lemma B.3 implement this separation. The old network computes $f$ as before. The new path computes a scalar feature times an arbitrary output vector. To repeat the shallow argument we still have to show that the path functions span enough directions.",
      "takeaway": "A whole unused path can run beside the smaller network.",
      "page": 13,
      "from": 574,
      "to": 663,
      "bounds": [
        63,
        549
      ],
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "density",
      "location": "Appendix B.2 · Theorem 3.10",
      "label": "Path density",
      "title": "Why one path supplies enough tests",
      "intro": "For polynomial activations of degrees $r_j$, composing the activations gives a polynomial of degree $\\prod_j r_j$. Applying it to varying affine inputs spans all polynomials up to that degree by Lemma B.4. This also bounds the degree of the whole network.",
      "answer": "If an activation is nonpolynomial, Lemma B.5 uses universal approximation [23]. Earlier layers can transmit a nonconstant scalar signal. At the nonpolynomial stage one can approximate a bounded nonconstant transform of it. Later stages preserve the closed span. Theorem 3.10 now gives the exact-fit conclusion in both cases.",
      "takeaway": "The path need only span the model after taking linear combinations and limits.",
      "page": 14,
      "from": 290,
      "to": 438,
      "bounds": [
        63,
        549
      ],
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "features",
      "location": "§3.2 · Proposition 3.11",
      "label": "Last layer",
      "title": "What if only the last layer has room?",
      "intro": "Freeze the earlier layers. Their output $h_\\theta$ becomes the input of a shallow network. A replacement neuron sees only those features. Call them complete if all replacements together have dense linear span in $H$.",
      "answer": "Proposition 3.11 needs one complete representation for each smaller fit. For polynomials, Corollary 3.12 gives a sufficient width. After layer $k$, count all monomials through degree $r_1\\cdots r_k$ and subtract one because the bias provides the constant. Each earlier layer needs that many slots.",
      "takeaway": "Sufficient width lets the earlier layers supply a polynomial basis.",
      "page": 6,
      "from": 74,
      "to": 319,
      "bounds": [
        63,
        297
      ],
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "first",
      "location": "Appendix B.2 · Proposition 3.13",
      "label": "First layer",
      "title": "Count the directions that survive",
      "intro": "Put the spare unit in the first hidden layer. Let $z$ be the next affine output and $\\Psi$ the downstream map. A new feature $g$ with outgoing weights $tw$ changes $z$ by $twg$. The derivative of the final output at zero is shown below.",
      "answer": "At a nonconstant fit some column of $D\\Psi(z)$ is a nonzero polynomial vector. Multiplying by it preserves independence of polynomials. With first-layer degree $r_1$, Lemma B.4 gives $m:=\\binom{d_0+r_1}{d_0}$ independent tests. The residual need not vanish for this to help.",
      "takeaway": "A nonzero derivative column preserves every independent polynomial test.",
      "page": 15,
      "from": 509,
      "to": 688,
      "bounds": [
        63,
        549
      ],
      "formula": "\\left.\\frac{d}{dt}\\Psi(z+twg)\\right|_{t=0}=D\\Psi(z)\\,w g",
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters.",
        "g": "Scalar output of the reinserted unit."
      }
    },
    {
      "key": "count",
      "location": "Appendix B.2 · Lemma B.8",
      "label": "Counting",
      "title": "When do the tests suffice?",
      "intro": "Let $n:=\\dim H$. Over a family $S$ of fits, $m$ independent tests leave at most $n-m$ residual dimensions per fit. Lemma B.8 counts tests from every representation of the same function.",
      "answer": "Proposition 3.13 wins when $m>\\dim F'$. Constant fits contribute only themselves by Lemma B.7. For a spare unit in layer $k$, one nonconstant incoming feature gives independent powers from zero through $r_k$. Proposition 3.14 therefore needs only $r_k\\ge\\dim F'$.",
      "takeaway": "The number of independent tests must exceed the dimension of the candidate family.",
      "page": 15,
      "from": 310,
      "to": 450,
      "bounds": [
        63,
        549
      ],
      "formula": "\\dim S+n-m<n\\quad\\text{if }m>\\dim S",
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "sharp",
      "location": "Appendix B.2 · Example B.10",
      "label": "Sharpness",
      "title": "A smaller network can keep four dimensions",
      "intro": "Remove biases. Now only homogeneous monomials count, as Proposition B.9 explains. For binary cubics there are four. The architecture $(2,3,1,1)$ with two cubic activations outputs the cube of a binary cubic $p$.",
      "answer": "Three units can make every $p$. Two already make all cubics of negative discriminant [9]. That is an open family in four coefficient dimensions. Cubing is injective on real polynomials, so both models have dimension four. Proposition 2.4 gives bias even though some functions disappear.",
      "takeaway": "Strict inequality matters because fewer units can leave dimension unchanged.",
      "page": 16,
      "from": 268,
      "to": 365,
      "bounds": [
        63,
        549
      ],
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "analytic",
      "location": "Appendix B.2 · Theorem 3.15",
      "label": "Analytic case",
      "title": "An unlimited supply of tests",
      "intro": "Assume a nonzero finite measure with compact support and a Lebesgue density. All hidden activations are nonconstant and analytic. The layer with the spare unit has a nonpolynomial activation. Lemma B.11 now allows any continuous function of the incoming features in the derivative test.",
      "answer": "For a spare first-layer neuron and scalar output, the features are the inputs. At a nonconstant fit, a nonzero analytic derivative column vanishes only on a null set by Lemma B.12. Orthogonality against its products with every continuous test forces the residual to vanish almost everywhere.",
      "takeaway": "In the scalar first-layer case every local fit in the submodel is exact.",
      "page": 17,
      "from": 352,
      "to": 423,
      "bounds": [
        63,
        549
      ],
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "slices",
      "location": "Appendix B.2 · Lemma B.13",
      "label": "Finite slices",
      "title": "How to count in infinite dimensions",
      "intro": "A later layer may hide part of the input. Instead of trying to force the residual to vanish, count the smaller network’s parameters, say $P$, and use $P+1$ independent tests. Powers of a varying analytic feature supply them.",
      "answer": "Bound the parameters and stay a positive distance from constant functions. Compactness gives a single finite-dimensional space containing enough tests for every fit in that piece. Lemma B.13 makes the allowed targets null on each parallel slice. Each piece is closed with empty interior. Baire’s theorem excludes an open ball in their countable union, even after adding constants.",
      "takeaway": "Finite-dimensional slices rule out bias without asserting exact fit in general.",
      "page": 17,
      "from": 426,
      "to": 665,
      "bounds": [
        63,
        549
      ],
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "filters",
      "location": "Appendix C · Proposition C.1",
      "label": "Convolutions",
      "title": "A different way to count directions",
      "intro": "Consider a one-dimensional, single-channel convolutional network without biases. For generic polynomial activation of sufficiently high degree with zero constant term, the parameter derivative is injective away from zero output [29].",
      "answer": "If there are $m$ parameters the derivative gives $m$ independent tests. Shortening a filter fixes some coefficients at zero, reducing the dimension below $m$. Lemma B.8 excludes bias. Figure 6 shows why a line where branches cross need not attract fits.",
      "takeaway": "The same dimension argument applies to shorter convolution filters.",
      "page": 18,
      "from": 288,
      "to": 336,
      "bounds": [
        63,
        549
      ],
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "evidence",
      "location": "Appendix F · Conjecture 3.16",
      "label": "Numerical evidence",
      "title": "Does every dimension drop suffice?",
      "intro": "Conjecture 3.16 asks this for polynomial MLPs with inactive hidden neurons. The authors sampled derivatives across representations of the same fit and computed ranks modulo a large prime. Their 10,768 cases had three or four layers, hidden widths at most three and quadratic or cubic activations.",
      "answer": "All 7,698 dimension-dropping cases passed the generic test. The other 3,070 kept the dimension. A further 40,000 special subsets from 1,600 cases passed except for constants, already covered by Lemma B.7. Page 28 stresses that the ranks lack certification and the subsets do not exhaust all possibilities.",
      "takeaway": "The experiments support the conjecture without settling every exceptional fit.",
      "page": 27,
      "from": 499,
      "to": 745,
      "bounds": [
        63,
        549
      ],
      "symbols": {
        "S": "Subset of the candidate family.",
        "t": "Scalar perturbation parameter.",
        "d": "Layer width, indexed by layer.",
        "V": "Vector space.",
        "a": "Coefficient.",
        "X": "Input.",
        "h": "Target, or the feature map when indexed by parameters."
      }
    },
    {
      "key": "attention",
      "location": "§4 · Lightning self-attention",
      "label": "The model",
      "title": "Where does rank enter attention?",
      "intro": "Arrange $t$ tokens as columns of $X\\in\\mathbb R^{d\\times t}$. Queries and keys have $a$ rows. They enter only through $A:=K^\\top Q$, of rank at most $a$. The value matrix $V$ has $d'$ rows [16].",
      "answer": "Lightning attention omits the columnwise softmax. Its output is cubic in the input. Write $\\mathcal X_a$ for all such functions under this rank cap. For $t>1$, can a target have its best local fit at a smaller rank $s<a$ throughout an open ball?",
      "takeaway": "The rank constraint acts on the query–key product.",
      "page": 7,
      "from": 382,
      "to": 677,
      "bounds": [
        63,
        297
      ],
      "formula": "\\phi(A,V)(X):=VXX^\\top AX",
      "symbols": {
        "h": "Target or output factor, as indicated.",
        "p": "Boundary point or vector factor as defined locally."
      }
    },
    {
      "key": "rank",
      "location": "Appendix D.1 · Proposition D.2",
      "label": "A spare rank",
      "title": "Which changes fit inside the cap?",
      "intro": "If $A$ has rank $s<a$, add any rank-one matrix with either sign and stay within the cap. Independently, vary $V$ freely. Proposition D.1 describes the full tangent cone, but these particular changes already suffice.",
      "answer": "Rank-one matrices span all matrices. A normal must therefore be orthogonal to the entire unrestricted derivative image, even though many individual matrix changes would exceed the cap. Lemma D.3 computes its dimension by comparing terms from different tokens.",
      "takeaway": "Spare rank gives all first-order orthogonality tests of unrestricted attention.",
      "page": 19,
      "from": 144,
      "to": 355,
      "bounds": [
        63,
        549
      ],
      "symbols": {
        "h": "Target or output factor, as indicated.",
        "p": "Boundary point or vector factor as defined locally."
      }
    },
    {
      "key": "gap",
      "location": "Appendix D.1 · Theorem 4.1",
      "label": "The rank gap",
      "title": "A smaller derivative comes at a price",
      "intro": "Usually the derivative image has dimension $d^2+dd'-1$. The rank-$s$ model has dimension $2sd+dd'-s^2-1$ [16]. Subtracting gives the gap. Proposition D.4 uses it to exclude an open set of targets.",
      "answer": "When $A=kq^\\top$ and $V=hk^\\top$, the derivative loses directions. But sharing $k$ also shrinks the family of fits. Proposition D.5 still gives a gap of at least $(d-1)(d+d'-2)$. The origin has only a proper normal subspace. Together these cases prove Theorem 4.1 for $1<a\\le d$.",
      "takeaway": "Aligned factors do not rescue lower ranks.",
      "page": 20,
      "from": 75,
      "to": 451,
      "bounds": [
        63,
        549
      ],
      "formula": "\\dim\\mathcal X_d-\\dim\\mathcal X_s=(d-s)^2",
      "symbols": {
        "h": "Target or output factor, as indicated.",
        "p": "Boundary point or vector factor as defined locally."
      }
    },
    {
      "key": "singular",
      "location": "Appendix D.2 · Lemma D.6",
      "label": "Singularities",
      "title": "Which singularities did that cover?",
      "intro": "Two factorizations can represent the same output. To remove simple rescaling, treat each factor up to scale. Proposition D.7 finds finite fibres. Where the map is birational, Lemma D.8 tests smoothness by checking uniqueness, smoothness upstairs and injectivity of the derivative [21, 15].",
      "answer": "For $1<a<d$ the real singular locus is the next lower rank model. At $a=d$ it lies inside the rank-one model. Thus Theorem 4.1 covers both. At $a=1$ there is no smaller nonzero rank left to use.",
      "takeaway": "A rank-one cap requires a separate test for singular outputs.",
      "page": 21,
      "from": 254,
      "to": 416,
      "bounds": [
        63,
        549
      ],
      "symbols": {
        "h": "Target or output factor, as indicated.",
        "p": "Boundary point or vector factor as defined locally."
      }
    },
    {
      "key": "vector",
      "location": "Appendix D.3 · Proposition 4.2",
      "label": "Vector values",
      "title": "Why the output dimension matters",
      "intro": "Take $a=1$ and $d>1$. With more than one output coordinate, the nonzero singular fits have both $A$ and $V$ of rank one. Split them according to whether their factors align.",
      "answer": "For each piece, counting the free fit coordinates and allowed residuals leaves at least the gap above. This proves Proposition 4.2 for $d'>1$. At $d'=1$ the gap disappears. That only means the test is inconclusive. A positive answer still needs actual nearest points.",
      "takeaway": "The scalar case escapes the dimension bound.",
      "page": 22,
      "from": 170,
      "to": 469,
      "bounds": [
        63,
        549
      ],
      "formula": "(d-1)(d'-1)",
      "symbols": {
        "h": "Target or output factor, as indicated.",
        "p": "Boundary point or vector factor as defined locally."
      }
    },
    {
      "key": "symmetric",
      "location": "§4.1 · Lemma D.9",
      "label": "Exchange symmetry",
      "title": "Two vectors give one symmetric matrix",
      "intro": "Set $a=d'=1$, $A:=kq^\\top$ and $V:=v^\\top$. The output multiplies $q^\\top X$ by the sum of $(v^\\top x_j)(k^\\top x_j)$ over token columns $x_j$. Exchanging $v$ and $k$ changes nothing.",
      "answer": "Each product is $x_j^\\top Sx_j$ for the symmetric matrix above. With two distinct tokens we can recover $q\\otimes S$ from the cubic coefficients. The proposed submodel $U$ has $\\mathrm{rank}(S)\\le1$, which occurs exactly when $v$ and $k$ are dependent.",
      "takeaway": "The relevant reduction is alignment of two vectors, even though the rank cap stays one.",
      "page": 8,
      "from": 259,
      "to": 434,
      "bounds": [
        63,
        297
      ],
      "formula": "S:=\\tfrac12(vk^\\top+kv^\\top)",
      "symbols": {
        "h": "Target or output factor, as indicated.",
        "p": "Boundary point or vector factor as defined locally."
      }
    },
    {
      "key": "signs",
      "location": "Appendix D.4 · Lemma D.9",
      "label": "Allowed signs",
      "title": "Why real factors leave a boundary",
      "intro": "Put $p:=(v+k)/2$ and $r:=(v-k)/2$. Expanding gives the identity below. The matrix can have at most one positive and one negative eigenvalue. Conversely the spectral decomposition realizes every such matrix.",
      "answer": "A positive rank-one matrix has used up its positive allowance. On its kernel, a new eigenvalue can emerge only on the negative side. Lemma D.11 makes this precise. In Figure 4 the dotted portions satisfy the algebraic equations but admit no real factors.",
      "takeaway": "An eigenvalue sign constraint leaves feasible motion on only one side.",
      "page": 23,
      "from": 168,
      "to": 235,
      "bounds": [
        63,
        549
      ],
      "formula": "S=pp^\\top-rr^\\top",
      "symbols": {
        "h": "Target or output factor, as indicated.",
        "p": "Half the sum of the value and key vectors."
      }
    },
    {
      "key": "nearest",
      "location": "Appendix D.4 · Proposition D.12",
      "label": "Nearest points",
      "title": "Do outward targets really stay closest?",
      "intro": "Fix a nonzero boundary output $p$ and a small outward displacement $w$ built from a positive definite matrix on the kernel. A first-order inequality alone cannot prove a minimum. The proof controls the next order by taking the Schur complement of the positive block.",
      "answer": "For nearby feasible $x$, this gives $\\langle w,x-p\\rangle\\le c\\lVert x-p\\rVert^2$ with $2c<1$ after shrinking $w$. The difference above is positive for $x\\ne p$. Points outside the neighbourhood also lose when $w$ is small. Thus $p$ is a global fit.",
      "takeaway": "A quadratic bound turns a candidate normal into a genuine nearest-point direction.",
      "page": 24,
      "from": 283,
      "to": 498,
      "bounds": [
        63,
        549
      ],
      "formula": "\\|x-p\\|^2-2\\langle w,x-p\\rangle",
      "symbols": {
        "h": "Target or output factor, as indicated.",
        "p": "Boundary point or vector factor as defined locally."
      }
    },
    {
      "key": "open",
      "location": "Appendix D.4 · Theorem 4.3",
      "label": "An open set",
      "title": "One nearest point is still too few",
      "intro": "Let the boundary point move. Inside the unrestricted symmetric model the boundary has codimension $\\binom d2$. That is exactly the dimension of symmetric matrices on the $(d-1)$-dimensional kernel. Positive definite matrices occupy an open subset of that space.",
      "answer": "Include directions normal to the unrestricted model too. Now the allowed displacements occupy an open part of the normal bundle. Near zero the derivative of $(p,w)\\mapsto p+w$ adds complementary tangent and normal vectors. The inverse function theorem gives an open set of targets. Proposition D.12 proves more than local optimality.",
      "takeaway": "An open set of targets has global fits on the boundary.",
      "page": 24,
      "from": 503,
      "to": 688,
      "bounds": [
        63,
        549
      ],
      "symbols": {
        "h": "Target or output factor, as indicated.",
        "p": "Boundary point or vector factor as defined locally."
      }
    },
    {
      "key": "pictures",
      "location": "§4.1 · Figure 4",
      "label": "Two boundaries",
      "title": "Which part of the picture explains bias?",
      "intro": "Compare the middle and right panels. Both have rank cap one and scalar output. Blue shows the real model. Magenta marks the special locus. The dotted continuation records points admitted by the algebraic closure alone.",
      "answer": "In the middle, $d=2$ and every symmetric matrix has rank at most two. The projective algebraic model is smooth. On the right, $d=3$ and rank one is singular by Lemma D.10. Both have a real boundary and both exhibit bias by Theorem 4.3.",
      "takeaway": "The boundary persists when the algebraic singularity disappears.",
      "page": 8,
      "from": 74,
      "to": 240,
      "bounds": [
        63,
        549
      ],
      "symbols": {
        "h": "Target or output factor, as indicated.",
        "p": "Boundary point or vector factor as defined locally."
      }
    },
    {
      "key": "factor",
      "location": "Appendix E.1 · Lemma E.1",
      "label": "A quadratic",
      "title": "What changes with a single token?",
      "intro": "Now $X$ is a single vector $x$. The skew part of $A$ drops out. Write $S:=(A+A^\\top)/2$. A linear value map multiplies a quadratic, as shown below.",
      "answer": "Over the complex numbers a nonzero quadratic factors into linear forms exactly at rank at most two. A factor can then trade places with a rank-one value map. For $a=d>1$ and $d'>1$ this creates singularities. Proposition E.2 finds no proximity bias there, even when a repeated factor enlarges the derivative kernel.",
      "takeaway": "Ambiguous factorization creates singular fits without attracting an open set.",
      "page": 25,
      "from": 409,
      "to": 498,
      "bounds": [
        63,
        549
      ],
      "formula": "\\psi(S,V)(x):=(Vx)(x^\\top Sx)",
      "symbols": {
        "h": "Target or output factor, as indicated.",
        "p": "Boundary point or vector factor as defined locally.",
        "S": "Symmetric part of the query–key matrix."
      }
    },
    {
      "key": "inertia",
      "location": "Appendix E.2 · Proposition E.3",
      "label": "Sign counts",
      "title": "A rank cap limits both signs",
      "intro": "Suppose $a<d$. The symmetric part of $K^\\top Q$ is a difference of two positive semidefinite matrices, each of rank at most $a$. Conversely one can pair positive and negative spectral terms to build such factors.",
      "answer": "Over the complex numbers the only restriction is rank at most $\\min(2a,d)$. Over the reals there can be at most $a$ eigenvalues of either strict sign. With $a>1$ and $2a<d$, Proposition E.4 locates the complex projective singular locus at symmetric rank at most $2a-1$.",
      "takeaway": "Real feasibility records the signs as well as the rank.",
      "page": 26,
      "from": 494,
      "to": 622,
      "bounds": [
        63,
        549
      ],
      "symbols": {
        "h": "Target or output factor, as indicated.",
        "p": "Boundary point or vector factor as defined locally."
      }
    },
    {
      "key": "boundary",
      "location": "Appendix E.2 · Proposition E.6",
      "label": "The second exception",
      "title": "Which rank drop creates a preference?",
      "intro": "Take $a>1$ and $2a<d$. At a symmetric factor with $a$ positive and $a-1$ negative eigenvalues, the remaining $d-2a+1$ eigenvalues vanish. One negative direction can still appear. A positive one cannot.",
      "answer": "Lemma E.5 recovers the same one-sided kernel block as before. The rank $2a-1$ exceeds two, so the quadratic is irreducible. Local coordinates work again. Proposition E.6 repeats the open-set construction of Proposition D.12. This is the second regime of Theorem 4.4.",
      "takeaway": "The sign constraint gives a preferred boundary in the stated rank-constrained regime.",
      "page": 27,
      "from": 124,
      "to": 460,
      "bounds": [
        63,
        549
      ],
      "symbols": {
        "h": "Target or output factor, as indicated.",
        "p": "Boundary point or vector factor as defined locally."
      }
    },
    {
      "key": "experiment",
      "location": "§4.3 · Experimental setup",
      "label": "A matched test",
      "title": "Does softmax change the trajectory?",
      "intro": "Use two tokens in dimension two, rank cap one and scalar output. The teacher’s symmetric matrix has eigenvalues $1$ and $0.2$. Real lightning factors cannot give two positive eigenvalues. The initialization has eigenvalues $1$ and $-0.05$.",
      "answer": "Both models see the same 512 standard Gaussian inputs, labels and initial parameters. Each trains $k,q,v$ for 500 Adam steps with squared loss. The only architectural change is columnwise softmax on the scores. The authors track the smaller singular value of $S$ divided by the larger one.",
      "takeaway": "The ratio approaches zero as the nonzero symmetric factor approaches rank one.",
      "page": 9,
      "from": 271,
      "to": 446,
      "bounds": [
        63,
        297
      ],
      "symbols": {
        "h": "Target or output factor, as indicated.",
        "p": "Boundary point or vector factor as defined locally.",
        "S": "Symmetric part of the outer product of the learned value and key vectors."
      }
    },
    {
      "key": "curvesfit",
      "location": "§4.3 · Figure 5",
      "label": "Thirty runs",
      "title": "What the curves can tell us",
      "intro": "The thick lines are medians across 30 runs. Shading gives the interquartile ranges and faint lines show eight runs. Lightning attention approaches zero rapidly. The softmax median falls initially, rises again and approaches zero more slowly.",
      "answer": "Theorem 4.3 is consistent with the lightning curve. It establishes the existence of an open family of targets, without predicting which fit Adam reaches or how fast. The softmax comparison is evidence from this experiment. Its proximity bias remains an open question.",
      "takeaway": "Training trajectories and nearest-point geometry answer different questions.",
      "page": 9,
      "from": 457,
      "to": 668,
      "bounds": [
        63,
        297
      ],
      "layout": "finale",
      "symbols": {
        "h": "Target or output factor, as indicated.",
        "p": "Boundary point or vector factor as defined locally."
      }
    }
  ],
  "groups": [
    [
      0,
      "Fit"
    ],
    [
      1,
      "Proximity bias"
    ],
    [
      7,
      "Spare units"
    ],
    [
      14,
      "Dimension tests"
    ],
    [
      21,
      "Several tokens"
    ],
    [
      31,
      "One token"
    ],
    [
      34,
      "Training"
    ]
  ],
  "references": [
    {
      "a": "Alexandr, Y., Duan, H., and Montúfar, G",
      "t": "Algebraic invariants of lightning self-attention",
      "v": "2026",
      "role": "Describes polynomial invariants of the attention model studied in §4."
    },
    {
      "a": "Alexandr, Y. and Montúfar, G",
      "t": "Constraining the outputs of ReLU neural networks",
      "v": "In Bülte, C., Burger, M., Hein, M., Kutyniok, G., Pokutta, S., and Steinwart, I., editors, Theoretical Foundations of Deep Learning. Springer, Cham. To appear, 2027",
      "role": "Motivates the construction of a separate path through the hidden layers."
    },
    {
      "a": "Amari, S.-i., Park, H., and Ozeki, T",
      "t": "Singularities affect dynamics of learning in neuromanifolds",
      "v": "Neural Computation, 18(5):1007–1065, 2006",
      "role": "Shows how singularities can slow learning."
    },
    {
      "a": "Arora, S., Cohen, N., Hu, W., and Luo, Y",
      "t": "Implicit regularization in deep matrix factorization",
      "v": "In Advances in Neural Information Processing Systems, volume 32, 2019",
      "role": "Gives an example of implicit regularization in deep matrix products."
    },
    {
      "a": "Bochnak, J., Coste, M., and Roy, M.-F",
      "t": "Real algebraic geometry",
      "v": "Springer Science & Business Media, 1998",
      "role": "Supplies the dimension facts for closures and frontiers in Proposition 2.4."
    },
    {
      "a": "Chen, F., Kunin, D., Yamamura, A., and Ganguli, S",
      "t": "Stochastic collapse: How gradient noise attracts SGD dynamics towards simpler subnetworks",
      "v": "Advances in Neural Information Processing Systems, 36:35027–35063, 2023",
      "role": "Explains how stochastic gradient noise can favour simpler subnetworks."
    },
    {
      "a": "Chizat, L. and Bach, F",
      "t": "Implicit bias of gradient descent for wide two-layer neural networks trained with the logistic loss",
      "v": "In Proceedings of the Thirty-Third Conference on Learning Theory, volume 125 of Proceedings of Machine Learning Research, pages 1305–1338. PMLR, 2020",
      "role": "Studies implicit bias for wide networks under logistic loss."
    },
    {
      "a": "Cifuentes, D., Ranestad, K., Sturmfels, B., and Weinstein, M",
      "t": "Voronoi cells of varieties",
      "v": "Journal of Symbolic Computation, 109:351–366, 2022",
      "role": "Provides the geometric notion of a Voronoi cell for a variety."
    },
    {
      "a": "Comon, P. and Ottaviani, G",
      "t": "On the typical rank of real binary forms",
      "v": "Linear and multilinear algebra, 60(6):657–667, 2012",
      "role": "Classifies real binary forms used in the sharpness example B.10."
    },
    {
      "a": "Eckart, C. and Young, G",
      "t": "The approximation of one matrix by another of lower rank",
      "v": "Psychometrika, 1(3):211–218, 1936",
      "role": "Provides the benchmark for best low-rank matrix approximation."
    },
    {
      "a": "Frankle, J. and Carbin, M",
      "t": "The lottery ticket hypothesis: Finding sparse, trainable neural networks",
      "v": "International Conference on Learning Representations, 2019",
      "role": "Motivates the question with trainable sparse subnetworks."
    },
    {
      "a": "Grosdos, A., Robeva, E., and Zubkov, M",
      "t": "Algebraic geometry of rational neural networks",
      "v": "2025",
      "role": "Extends the geometric study of network outputs to rational activations."
    },
    {
      "a": "Gunasekar, S., Lee, J., Soudry, D., and Srebro, N",
      "t": "Characterizing implicit bias in terms of optimization geometry",
      "v": "In Proceedings of the 35th International Conference on Machine Learning, volume 80 of Proceedings of Machine Learning Research, pages 1832–1841. PMLR, 2018",
      "role": "Connects the optimizer’s geometry to implicit bias."
    },
    {
      "a": "Gunasekar, S., Woodworth, B. E., Bhojanapalli, S., Neyshabur, B., and Srebro, N",
      "t": "Implicit regularization in matrix factorization",
      "v": "In Advances in Neural Information Processing Systems, volume 30, 2017",
      "role": "Studies the rank preference of matrix factorization."
    },
    {
      "a": "Harris, J",
      "t": "Algebraic Geometry: A First Course",
      "v": "Graduate Texts in Mathematics 133, Springer-Verlag, New York, 1992",
      "role": "Gives background on finite morphisms for the smoothness criterion."
    },
    {
      "a": "Henry, N. W., Marchetti, G. L., and Kohn, K",
      "t": "Geometry of lightning self-attention: Identifiability and dimension",
      "v": "In The Thirteenth International Conference on Learning Representations, 2025",
      "role": "Supplies attention dimensions, parameter ambiguities and the comparison with softmax."
    },
    {
      "a": "Hinton, G., Vinyals, O., and Dean, J",
      "t": "Distilling the knowledge in a neural network",
      "v": "arXiv preprint arXiv:1503.02531, 2015",
      "role": "Motivates interpreting a target as a teacher network."
    },
    {
      "a": "Kileel, J., Trager, M., and Bruna, J",
      "t": "On the expressive power of deep polynomial neural networks",
      "v": "In Advances in Neural Information Processing Systems, volume 32, pages 10310–10319, 2019",
      "role": "Studies how polynomial architectures determine the dimension of the function family."
    },
    {
      "a": "Kohn, K., Marchetti, G. L., Shabir, F., Shahverdi, V., and Wang, W",
      "t": "Singular learning and Occam’s razor in deep monomial networks",
      "v": "arXiv preprint arXiv:2606.28464, 2026",
      "role": "Identifies critical parameters in deep monomial networks."
    },
    {
      "a": "Kohn, K., Merkh, T., Montúfar, G., and Trager, M",
      "t": "Geometry of linear convolutional networks",
      "v": "SIAM Journal on Applied Algebra and Geometry, 6(3):368–406, 2022",
      "role": "Provides context for the dataset conditions in Remark 2.5."
    },
    {
      "a": "Kohn, K., Nødland, B. I. U., and Tripoli, P",
      "t": "Secants, bitangents, and their congruences",
      "v": "In Combinatorial Algebraic Geometry: Selected Papers From the 2016 Apprenticeship Program, pages 87–112. Springer, 2017",
      "role": "States the smoothness test used in Lemma D.8."
    },
    {
      "a": "Kubjas, K., Li, J., and Wiesmann, M",
      "t": "Geometry of polynomial neural networks",
      "v": "Algebraic Statistics, 15(2):295–328, 2024",
      "role": "Develops the algebraic description of polynomial network models."
    },
    {
      "a": "Leshno, M., Lin, V. Y., Pinkus, A., and Schocken, S",
      "t": "Multilayer feedforward networks with a nonpolynomial activation function can approximate any function",
      "v": "Neural networks, 6(6):861–867, 1993",
      "role": "Supplies the uniform approximation theorem used for nonpolynomial activations."
    },
    {
      "a": "Marchetti, G. L., Shahverdi, V., Mereta, S., Trager, M., and Kohn, K",
      "t": "Algebra unveils deep learning - an invitation to neuroalgebraic geometry",
      "v": "Forty-second International Conference on Machine Learning Position Paper Track, 2025",
      "role": "Explains the perspective of studying the set of functions an architecture realizes."
    },
    {
      "a": "Mingard, C., Rees, H., Valle-Pérez, G., and Louis, A. A",
      "t": "Deep neural networks have an inbuilt Occam’s razor",
      "v": "Nature Communications, 16(1):220, 2025",
      "role": "Relates the architecture itself to a preference for simplicity."
    },
    {
      "a": "Olikier, G., Mlinarić, P., Absil, P.-A., and Uschmajew, A",
      "t": "The tangent cone to the real determinantal variety: Various expressions and a proof",
      "v": "Set-Valued and Variational Analysis, 34:8, 2026",
      "role": "Supplies the rank-constrained tangent formula in Proposition D.1."
    },
    {
      "a": "Rockafellar, R. T. and Wets, R. J",
      "t": "Variational analysis",
      "v": "Springer, 1998",
      "role": "Provides the tangent and polar cone framework of §2."
    },
    {
      "a": "Seigal, A. and Sturmfels, B",
      "t": "Real rank two geometry",
      "v": "Journal of Algebra, 484:310–333, 2017",
      "role": "Gives the symmetric tensor analogue of the rank approximation example."
    },
    {
      "a": "Shahverdi, V., Marchetti, G. L., and Kohn, K",
      "t": "Learning on a razor’s edge: Identifiability and singularity of polynomial neural networks",
      "v": "In International Conference on Learning Representations, 2026",
      "role": "Connects subnetworks to critical points and supplies the CNN differential bound."
    },
    {
      "a": "Soudry, D., Hoffer, E., Nacson, M. S., Gunasekar, S., and Srebro, N",
      "t": "The implicit bias of gradient descent on separable data",
      "v": "Journal of Machine Learning Research, 19(70):1–57, 2018",
      "role": "Illustrates implicit margin selection on separable data."
    },
    {
      "a": "Valle-Pérez, G., Camargo, C. Q., and Louis, A. A",
      "t": "Deep learning generalizes because the parameter-function map is biased towards simple functions",
      "v": "In International Conference on Learning Representations, 2019",
      "role": "Examines how the parameter map can favour simple functions."
    },
    {
      "a": "Watanabe, S",
      "t": "Algebraic geometry and statistical learning theory",
      "v": "Volume 25, Cambridge University Press, 2009",
      "role": "Provides the statistical framework for singular parameter spaces."
    },
    {
      "a": "Wei, S., Murfet, D., Gong, M., Li, H., Gell-Redman, J., and Quella, T",
      "t": "Deep learning is singular, and that’s good",
      "v": "IEEE Transactions on Neural Networks and Learning Systems, 34(12):10473–10486, 2022",
      "role": "Explains the role of singularities in deep learning."
    }
  ],
  "links": [
    [
      1,
      263.46,
      705.62,
      34.54,
      11.96,
      11
    ],
    [
      1,
      62.0,
      718.13,
      51.13,
      10.85,
      11
    ],
    [
      1,
      117.08,
      718.13,
      21.92,
      10.85,
      11
    ],
    [
      1,
      142.95,
      718.13,
      52.39,
      10.85,
      4
    ],
    [
      1,
      199.29,
      718.13,
      21.92,
      10.85,
      4
    ],
    [
      1,
      225.15,
      718.13,
      70.08,
      10.85,
      29
    ],
    [
      1,
      62.0,
      729.53,
      21.92,
      11.96,
      29
    ],
    [
      1,
      408.44,
      633.89,
      81.09,
      11.96,
      10
    ],
    [
      1,
      494.91,
      633.89,
      21.92,
      11.96,
      10
    ],
    [
      1,
      383.14,
      681.71,
      91.8,
      11.96,
      28
    ],
    [
      1,
      479.2,
      681.71,
      21.92,
      11.96,
      28
    ],
    [
      2,
      161.68,
      397.25,
      58.3,
      11.96,
      30
    ],
    [
      2,
      224.12,
      397.25,
      21.92,
      11.96,
      30
    ],
    [
      2,
      250.19,
      397.25,
      47.81,
      11.96,
      14
    ],
    [
      2,
      62.0,
      409.2,
      24.51,
      11.95,
      14
    ],
    [
      2,
      90.98,
      409.2,
      21.92,
      11.95,
      14
    ],
    [
      2,
      117.37,
      409.2,
      21.92,
      11.95,
      13
    ],
    [
      2,
      143.75,
      409.2,
      75.94,
      11.95,
      7
    ],
    [
      2,
      224.16,
      409.2,
      21.92,
      11.95,
      7
    ],
    [
      2,
      273.31,
      445.07,
      24.68,
      11.95,
      6
    ],
    [
      2,
      62.0,
      457.02,
      24.94,
      11.96,
      6
    ],
    [
      2,
      91.85,
      457.02,
      21.92,
      11.96,
      6
    ],
    [
      2,
      124.26,
      480.93,
      85.17,
      11.96,
      11
    ],
    [
      2,
      212.53,
      480.93,
      21.92,
      11.96,
      11
    ],
    [
      2,
      191.16,
      504.84,
      77.48,
      11.96,
      31
    ],
    [
      2,
      273.31,
      504.84,
      21.92,
      11.96,
      31
    ],
    [
      2,
      62.0,
      516.8,
      62.61,
      11.96,
      25
    ],
    [
      2,
      127.87,
      516.8,
      21.92,
      11.96,
      25
    ],
    [
      2,
      144.98,
      609.98,
      45.99,
      11.96,
      32
    ],
    [
      2,
      195.11,
      609.98,
      21.92,
      11.96,
      32
    ],
    [
      2,
      221.16,
      609.98,
      44.14,
      11.96,
      33
    ],
    [
      2,
      269.44,
      609.98,
      21.92,
      11.96,
      33
    ],
    [
      2,
      105.35,
      633.89,
      57.39,
      11.96,
      3
    ],
    [
      2,
      168.1,
      633.89,
      21.92,
      11.96,
      3
    ],
    [
      2,
      100.39,
      693.67,
      71.0,
      11.95,
      24
    ],
    [
      2,
      175.93,
      693.67,
      21.92,
      11.95,
      24
    ],
    [
      2,
      176.97,
      705.62,
      52.49,
      11.96,
      18
    ],
    [
      2,
      234.73,
      705.62,
      21.92,
      11.96,
      18
    ],
    [
      2,
      264.68,
      705.62,
      33.32,
      11.96,
      22
    ],
    [
      2,
      62.0,
      717.58,
      23.27,
      11.95,
      22
    ],
    [
      2,
      89.61,
      717.58,
      21.92,
      11.95,
      22
    ],
    [
      2,
      118.63,
      717.58,
      52.32,
      11.95,
      16
    ],
    [
      2,
      175.28,
      717.58,
      21.92,
      11.95,
      16
    ],
    [
      2,
      204.3,
      717.58,
      60.8,
      11.95,
      12
    ],
    [
      2,
      269.44,
      717.58,
      21.92,
      11.95,
      12
    ],
    [
      2,
      62.0,
      729.53,
      67.33,
      11.96,
      1
    ],
    [
      2,
      134.54,
      729.53,
      21.92,
      11.96,
      1
    ],
    [
      2,
      505.08,
      86.0,
      44.91,
      10.85,
      29
    ],
    [
      2,
      314.0,
      97.41,
      24.65,
      11.95,
      29
    ],
    [
      2,
      344.37,
      97.41,
      21.92,
      11.95,
      29
    ],
    [
      2,
      437.27,
      133.27,
      52.76,
      11.95,
      19
    ],
    [
      2,
      496.0,
      133.27,
      21.92,
      11.95,
      19
    ],
    [
      2,
      454.88,
      427.36,
      57.34,
      11.95,
      17
    ],
    [
      2,
      516.32,
      427.36,
      21.92,
      11.95,
      17
    ],
    [
      2,
      394.8,
      445.29,
      67.91,
      11.96,
      8
    ],
    [
      2,
      466.8,
      445.29,
      21.92,
      11.96,
      8
    ],
    [
      3,
      202.68,
      295.74,
      92.55,
      11.95,
      27
    ],
    [
      3,
      62.0,
      307.7,
      21.92,
      11.96,
      27
    ],
    [
      3,
      430.29,
      542.16,
      51.25,
      11.95,
      20
    ],
    [
      3,
      485.64,
      542.16,
      21.92,
      11.95,
      20
    ],
    [
      5,
      90.14,
      305.68,
      50.97,
      11.96,
      19
    ],
    [
      5,
      145.07,
      305.68,
      21.92,
      11.96,
      19
    ],
    [
      5,
      489.52,
      272.75,
      60.47,
      11.96,
      2
    ],
    [
      5,
      314.0,
      284.71,
      42.7,
      11.95,
      2
    ],
    [
      5,
      361.91,
      284.71,
      21.92,
      11.95,
      2
    ],
    [
      7,
      208.25,
      394.49,
      55.34,
      11.95,
      16
    ],
    [
      7,
      269.44,
      394.49,
      21.92,
      11.95,
      16
    ],
    [
      9,
      191.52,
      242.77,
      52.44,
      11.96,
      16
    ],
    [
      9,
      248.36,
      242.77,
      21.92,
      11.96,
      16
    ],
    [
      12,
      326.57,
      466.37,
      68.04,
      13.28,
      5
    ],
    [
      12,
      400.11,
      466.37,
      21.92,
      13.28,
      5
    ],
    [
      14,
      333.66,
      163.01,
      57.76,
      11.96,
      23
    ],
    [
      14,
      395.35,
      163.01,
      21.92,
      11.96,
      23
    ],
    [
      16,
      453.21,
      293.17,
      96.78,
      11.96,
      9
    ],
    [
      16,
      65.88,
      304.48,
      21.92,
      12.59,
      9
    ],
    [
      18,
      357.8,
      236.89,
      71.39,
      11.96,
      29
    ],
    [
      18,
      433.8,
      236.89,
      21.92,
      11.96,
      29
    ],
    [
      18,
      418.05,
      352.58,
      71.74,
      11.95,
      29
    ],
    [
      18,
      495.68,
      352.58,
      21.92,
      11.95,
      29
    ],
    [
      18,
      398.46,
      666.49,
      57.43,
      12.94,
      26
    ],
    [
      18,
      460.15,
      666.49,
      21.92,
      12.94,
      26
    ],
    [
      20,
      131.32,
      152.96,
      53.53,
      12.59,
      16
    ],
    [
      20,
      188.69,
      152.96,
      21.92,
      12.59,
      16
    ],
    [
      21,
      394.29,
      178.24,
      51.64,
      11.96,
      21
    ],
    [
      21,
      450.22,
      178.24,
      21.92,
      11.96,
      21
    ],
    [
      21,
      85.86,
      190.2,
      28.95,
      11.95,
      15
    ],
    [
      21,
      118.9,
      190.2,
      21.92,
      11.95,
      15
    ],
    [
      21,
      119.04,
      532.45,
      52.02,
      11.96,
      16
    ],
    [
      21,
      174.14,
      532.45,
      21.92,
      11.96,
      16
    ]
  ],
  "definitions": {
    "Neural model|model": "The set of functions realized as the parameters of a fixed architecture vary.",
    "Submodel|submodels": "A subset of the full function family, for instance the functions realizable with one fewer hidden unit.",
    "MLP|multilayer perceptron": "A sequence of affine maps and coordinatewise activations with a linear readout here.",
    "Inactive neuron|spare neuron|spare unit": "A unit whose contribution can be removed without changing the realized function.",
    "Hilbert space": "A complete inner product space. Its norm determines the distance between functions.",
    "Residual": "The target minus the candidate fit, $h-f$.",
    "Voronoi cell|global cell": "All targets for which a fixed function is a nearest point of the full model.",
    "Local cell|local cells|local Voronoi cell": "Targets for which a given function minimizes distance among sufficiently close functions of the full model.",
    "Proximity bias": "The union of the submodel’s local cells has nonempty interior in the ambient space.",
    "Implicit bias": "A preference evident in training despite the absence of an explicit objective term imposing it.",
    "Semialgebraic|semialgebraic set": "Describable by finite Boolean combinations of real polynomial equalities and inequalities.",
    "Tangent cone|tangent direction": "All limits of feasible displacements divided by positive scales tending to zero.",
    "Normal cone|normals": "The polar of the tangent cone. Its vectors have nonpositive inner product with every feasible tangent direction.",
    "Symmetric cone": "A family closed under multiplication by every real scalar, including negative ones.",
    "Dense linear span|dense span": "Every ambient vector is a limit of finite linear combinations of the indicated vectors.",
    "Complete features": "With these earlier layers fixed, single last-layer neuron outputs span a dense subspace of the ambient space.",
    "Rank|matrix rank": "The number of independent columns of a matrix.",
    "Lightning attention|lightning self-attention": "Attention with no softmax normalization, so the output is cubic in the token entries.",
    "Fibre|fibres": "All parameter choices that map to a given output, taken up to scaling for projective maps.",
    "Birational": "An algebraic map with a rational inverse on dense open subsets.",
    "Singular locus|singularities": "Points where the algebraic model fails to be smooth. The paper often computes this after complexification and projectivization.",
    "Kernel": "The vectors a linear map sends to zero.",
    "Inertia": "The counts of positive, negative and zero eigenvalues of a real symmetric matrix, in that order.",
    "Schur complement": "For a symmetric block matrix with upper blocks $P,Q$ and lower right block $R$, the reduced block is $R-Q^\\top P^{-1}Q$ when $P$ is invertible.",
    "Normal bundle": "The family of points on a smooth piece together with their perpendicular vectors.",
    "Codimension": "The difference between the containing dimension and the dimension of the subset.",
    "Singular value|singular values": "Square roots of the eigenvalues of the matrix transpose times the matrix, ordered largest first."
  },
  "symbols": {
    "F": "Full function family. A prime denotes the smaller family.",
    "H": "Ambient Hilbert space.",
    "h": "Target function.",
    "f": "Candidate fit.",
    "N": "Normal cone of the model at the indicated point.",
    "t": "Token count in attention.",
    "d": "Dimension of a token. A prime denotes output dimension.",
    "a": "Attention rank cap.",
    "V": "Value matrix.",
    "X": "Matrix of input tokens.",
    "S": "Symmetric factor in the attention model."
  },
  "heights": [
    0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0
  ]
};
