const edition = {
  "margins": [
    82.8,
    529.2
  ],
  "cover": {
    "title": "More than two thirds of the zeros of the Riemann zeta function are simple and on the critical line",
    "authors": "Levent Alpöge · Ralph Furman",
    "source": "arXiv:2608.13637v2 · 19 August 2026",
    "page": 1,
    "from": 116,
    "to": 141,
    "question": "How many zeros can stray from the critical line?",
    "context": "Off the line, zeros come in mirror pairs, and each pair costs at least four units of a budget that the primes fix.",
    "answer": "At least two thirds of the zeros are simple and on the line.",
    "display": "\\tfrac23",
    "abstract": "We prove unconditionally that at least two thirds of the nontrivial zeros of the Riemann zeta function, counted with multiplicity, are simple and lie on the critical line, and that at least five sixths are distinct; the previous unconditional records are $\\frac{5}{12}$ and $0.6603$. With the Montgomery–Taylor window the constants become $0.6725$ and $0.8362$. The argument makes Montgomery’s 1973 deduction unconditional: the Riemann hypothesis, classically needed to read the zero side as a positive sum over real ordinates, is replaced by a rank–trace inequality applied to a finite compression of Weil’s Hermitian form, with Sylvester’s law of inertia handling off-line pairs. The analytic inputs are those of Aryan and of Baluyot, Goldston, Suriajaya and Turnage-Butterbaugh. The results extend to primitive Dirichlet $L$-functions and are formally verified in Lean 4.",
    "story": [
      {
        "title": "How many zeros can stray?",
        "text": "Imagine a stretch of twelve zeros of $\\zeta$. The Riemann hypothesis puts every one on the critical line. A zero that leaves the line has a mirror image on the other side, as in the two red pairs. Until now, the share proved to be simple and on the line was $5/12$."
      },
      {
        "title": "Give every zero a square.",
        "text": "The paper packs the zeros into one symmetric matrix and squares its eigenvalues. A zero on the line that is simple and well separated adds $1$. A mirror pair adds at least $4$. The primes fix the total at $\\frac43$ per zero, wherever the zeros lie <span class=\"nw\">(Theorem 5.7)</span>. Twelve zeros get $16$. How many pairs fit?"
      },
      {
        "title": "At most a third.",
        "text": "Two pairs fill the budget exactly, and a third would break it. So eight of the twelve are simple and on the line. A rank inequality carries this over to zeros that interact <span class=\"nw\">(Lemma 3.2)</span>. For all zeros, as the height grows, the share that is simple and on the line is at least two thirds <span class=\"nw\">(Theorem A)</span>."
      }
    ]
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
      6,
      "A matrix of zeros"
    ],
    [
      10,
      "Counting eigenvalues"
    ],
    [
      13,
      "What the primes know"
    ],
    [
      17,
      "Two thirds"
    ]
  ],
  "scenes": [
    {
      "key": "counts",
      "page": 1,
      "from": 429,
      "to": 543,
      "label": "The counts",
      "takeaway": "A good zero is simple and lies on the critical line.",
      "location": "§1.1 · Results",
      "title": "Two ways a zero can misbehave",
      "intro": "In 1859 Riemann discovered that the zeros of $\\zeta$ control how the primes are spread out. Each nontrivial zero adds a small wave to the count of primes, and the closer the zeros stay to the critical line $\\operatorname{Re}s=\\frac12$, the more regular the primes are. He guessed that all of them lie exactly on it. More than 160 years later, nobody can prove this.<span style='display:block;height:.55em'></span>So mathematicians ask for a share instead. How many zeros can we be sure are on the line? We also want them to be simple, meaning that $\\zeta$ vanishes there only to first order. Between heights $T$ and $2T$ we keep three tallies.",
      "answer": "Here $N\\approx\\frac{T}{2\\pi}\\log T$ counts all zeros with multiplicity, $N_d$ counts the distinct ones, and $N_0^s$ counts only the good ones. A zero off the line always brings a mirror image, because the functional equation sends $\\rho$ to $1-\\bar\\rho$. Everything from here on is about one fraction. How large must $N_0^s/N$ be?",
      "table": [
        ["Zero configuration", "$N$", "$N_d$", "$N_0^s$"],
        ["Simple zero on the line", "1", "1", "1"],
        ["Double zero on the line", "2", "1", "0"],
        ["Mirror pair off the line", "2", "2", "0"]
      ]
    },
    {
      "key": "main",
      "page": 1,
      "from": 548,
      "to": 613,
      "label": "Main theorem",
      "takeaway": "Two thirds of the zeros are simple and on the line, without any hypothesis.",
      "location": "§1.1 · Theorem A",
      "title": "Two thirds, with no hypothesis",
      "intro": "As $T$ grows, the error $o(1)$ tends to zero. Compare the record for simple zeros on the line over the years [35, 25, 14, 32].",
      "table": [
        ["Year", "Source", "Lower bound"],
        ["1942", "Selberg", "$>0$"],
        ["1974", "Levinson", "$\\tfrac13$"],
        ["1989", "Conrey", "$\\tfrac25$"],
        ["2020", "Pratt et al.", "$\\tfrac5{12}$"],
        ["2026", "This paper", "$\\tfrac23$"]
      ],
      "answer": "Since Levinson the record grew by refining one method. The jump at the end comes from a different idea, which also lifts the distinct zeros from $0.6603$ [39] to $\\frac56$. And here is the curious part. The number $\\frac23$ is not new at all. Montgomery found it in 1973, but he had to assume the Riemann hypothesis [26]. Let us first see how he did it, and then where he needed the hypothesis.",
      "result": "A",
      "layout": "theorem"
    },
    {
      "key": "montgomery",
      "page": 2,
      "from": 672,
      "to": 712,
      "label": "Montgomery’s count",
      "takeaway": "Two sums over multiplicities already bound the simple zeros.",
      "location": "§1.2 · The scalar inequality",
      "title": "Montgomery’s trick needs only two sums",
      "intro": "Suppose all zeros are on the line, with multiplicities $m_\\rho$. Montgomery knew two sums over the distinct zeros, $$\\sum m_\\rho=N,\\qquad\\sum m_\\rho^2\\le\\tfrac43N.$$ The second says that multiplicities are close to $1$ on average, so many must equal $1$. To count them, use an inequality for whole numbers $m\\ge1$.",
      "answer": "The right side is $1$ at $m=1$, then $0$, then $-3$. Sum it over all distinct zeros and the two known sums appear, $$\\#\\{\\text{simple zeros}\\}\\ \\ge\\ 2N-\\tfrac43N\\ =\\ \\tfrac23N.$$ That is the whole argument, up to $o(N)$. In the same way $(m-1)(m-2)\\ge0$ gives $N_d\\ge\\frac56N$ [12]. So where is the Riemann hypothesis? It is hidden in the second sum.",
      "formula": "\\textcolor{#36495f}{\\mathbf 1_{m=1}}\\ \\ge\\ 2m-m^2",
      "aside": {
        "after": "That is the whole argument, up to $o(N)$.",
        "ask": "What does it say about twelve zeros?",
        "toy": true,
        "body": "Let the multiplicities add up to $12$ and their squares to $16$. Then at least $2\\cdot12-16=8$ zeros are simple. Eight simple zeros and two double ones achieve this, since $8+2\\cdot2=12$ and $8+2\\cdot4=16$. These are the numbers of the prelude."
      }
    },
    {
      "key": "obstacle",
      "page": 3,
      "from": 151,
      "to": 267,
      "label": "The obstacle",
      "takeaway": "Off the line, terms of the pair sum can be negative.",
      "location": "§1.3 · Context",
      "title": "One step fails off the line",
      "intro": "The bound on $\\sum m_\\rho^2$ comes from a sum over all pairs of zeros. Each pair is weighted by a kernel $K$ evaluated at the difference of the two zeros, and up to scaling and a harmless weight $K(x)=(\\frac{\\sin x}x)^2$.",
      "answer": "If both zeros are on the line their difference is real. Then $K$ is the square of a real number, and the second sum can be discarded. Off the line the difference is complex, and <span class=\"key\">the square of a complex number can be negative.</span> Nothing may be discarded. Yet the total on the left is still $\\frac43N$. It comes from the primes, and it is known without any hypothesis [2, 5]. Goldston and Suriajaya isolated exactly this obstacle and asked what would follow if it were removed [19, 20]. The answer of the paper is to discard nothing.",
      "formula": "\\tfrac43N\\ \\approx\\ \\underbrace{\\sum_{\\gamma=\\gamma'}K}_{\\ge\\,\\sum m_\\rho^2}\\ +\\ \\textcolor{#b32b16}{\\underbrace{\\sum_{\\gamma\\ne\\gamma'}K}_{\\ge\\,0\\ \\text{on the line}}}"
    },
    {
      "key": "plan",
      "page": 3,
      "from": 528,
      "to": 594,
      "label": "The plan",
      "takeaway": "Three facts about one matrix give the theorem.",
      "location": "§1.6 · Plan",
      "title": "The plan is to let a matrix count",
      "intro": "A sum over all pairs is what appears when you square a matrix. So build one symmetric matrix $\\widetilde G$ with a piece for every zero, and let eigenvalues take the place of multiplicities. Write $\\|\\widetilde G\\|^2$ for the sum of the squared eigenvalues, and $n_+$ for the number of positive eigenvalues of the part that comes from zeros off the line. Three facts about $\\widetilde G$ will do, each up to $o(N)$.",
      "answer": "An inequality for matrices, the big sibling of $\\mathbf 1_{m=1}\\ge2m-m^2$, turns the three facts into the theorem, $$\\textcolor{#36495f}{N_0^s}\\ \\ge\\ 4N-2N-\\tfrac43N\\ =\\ \\tfrac23N.$$ With twelve zeros this reads $48-24-16=8$. The next four scenes build the matrix and prove fact 1. Three more state the inequality and prove fact 2. Then the primes give fact 3, and we collect.",
      "table": [
        ["Fact", "Relation", "Meaning"],
        ["1", "$\\mathrm{tr}\\,\\widetilde G=N$", "Each zero contributes one unit of trace."],
        ["2", "$n_+\\le\\textcolor{#b32b16}{\\#\\text{pairs}}$", "Each pair adds at most one positive eigenvalue."],
        ["3", "$\\|\\widetilde G\\|^2=\\tfrac43N$", "The primes fix the sum of squares."]
      ]
    },
    {
      "key": "explicit",
      "page": 4,
      "from": 181,
      "to": 208,
      "label": "Explicit formula",
      "takeaway": "Sums over zeros can be computed from primes.",
      "location": "§2.1 · Equation (2.2)",
      "title": "Zeros on one side, primes on the other",
      "intro": "Why should primes know anything about zeros? Turn the strip on its side and put $\\gamma_\\rho:=(\\rho-\\frac12)/i$, so that <span class=\"key\">$\\gamma_\\rho$ is real exactly when $\\rho$ is on the line.</span> Now take any smooth even test function $F$ supported in $[-\\log X,\\log X]$, with Fourier transform $\\widehat F$. Weil’s explicit formula [37, 23] says",
      "answer": "On the left are the zeros, wherever they are. On the right is an explicit density with three parts, $\\nu_X=\\mu+\\Pi_X+P_X$. There is the average density $\\mu(\\tau)\\approx\\frac1{2\\pi}\\log\\frac\\tau{2\\pi}$, a small term $\\Pi_X$ from the pole of $\\zeta$, and a wave for each prime power, $$P_X(\\tau)=-\\frac1\\pi\\sum_{n\\le X}\\frac{\\Lambda(n)}{\\sqrt n}\\cos(\\tau\\log n),\\allowbreak\\Lambda(p^k)=\\log p.$$ So any question we can phrase as a sum $\\sum\\widehat F(\\gamma_\\rho)$ has an answer in terms of primes. Our task is to phrase the right one.",
      "formula": "\\sum_\\rho m_\\rho\\,\\widehat F(\\gamma_\\rho)\\ =\\ \\int_{\\mathbb R}\\widehat F(\\tau)\\,\\nu_X(\\tau)\\,d\\tau",
      "symbols": {
        "ξ": "Frequency variable.",
        "P": "Contribution of the primes."
      }
    },
    {
      "key": "vectors",
      "page": 4,
      "from": 573,
      "to": 624,
      "label": "Zeros as vectors",
      "takeaway": "Each zero is sampled at about N points.",
      "location": "§2.2 · Equation (2.9)",
      "title": "Turn every zero into a vector",
      "intro": "One test function gives one number. To tell zeros apart we need many. Zeros at height $T$ are about $2\\pi/L$ apart, where $L:=\\log(T/2\\pi)$. So place sample points $\\alpha_k:=T+2\\pi k/L$ at that same spacing, and choose a bump $\\phi$ on $[-\\frac L2,\\frac L2]$, so that $\\widehat\\phi$ is a peak of width about $1/L$. Each zero is recorded by how strongly every sample point sees it.",
      "answer": "There are $d$ sample points between $T$ and $2T$, about one for each zero, and $v_\\rho$ is large only near the height of $\\rho$. Now look at what the position of the zero does. $$\\begin{aligned}\\textcolor{#36495f}{\\rho\\text{ on the line}}&:\\quad v_\\rho\\text{ is real}\\\\\\textcolor{#b32b16}{\\rho\\text{ off the line}}&:\\quad v_\\rho\\text{ is complex, and }v_{1-\\bar\\rho}=\\overline{v_\\rho}\\end{aligned}$$ The position of a zero has become a property of a vector, and that is something linear algebra can work with.",
      "formula": "v_\\rho:=\\bigl(\\widehat\\phi(\\gamma_\\rho-\\alpha_k)\\bigr)_{0\\le k<d}"
    },
    {
      "key": "matrix",
      "page": 4,
      "from": 679,
      "to": 712,
      "label": "The matrix",
      "takeaway": "One matrix holds every zero, split by position.",
      "location": "§2.3 · Equation (2.10)",
      "title": "One matrix for all the zeros",
      "intro": "Each vector gives a matrix of rank one, $v_\\rho v_\\rho^{\\mathsf T}$. Add them all up, with the zeros on the line in $\\textcolor{#36495f}{P}$ and the others in $\\textcolor{#b32b16}{Q}$. The constant $aL^2$ only normalizes, with $a:=\\frac1L\\int\\phi^2$.",
      "answer": "To see what this matrix measures, pretend that all zeros are on the line and so far apart that their vectors are orthogonal. Then the eigenvalues are exactly the multiplicities, and $$\\operatorname{tr}\\widetilde G=\\sum m_\\rho,\\qquad\\|\\widetilde G\\|^2=\\sum m_\\rho^2.$$ Montgomery’s two sums were the trace and the squared norm of a matrix all along. Both still make sense when zeros crowd together or leave the line, and that is why we switch to the matrix. It is a finite piece of Weil’s Hermitian form [37, 8]. But is the trace still $N$ in general?",
      "formula": "\\widetilde G:=\\frac1{aL^2}\\sum_\\rho m_\\rho\\,v_\\rho v_\\rho^{\\mathsf T}\\ =\\ \\textcolor{#36495f}{P}+\\textcolor{#b32b16}{Q}"
    },
    {
      "key": "weight",
      "page": 5,
      "from": 162,
      "to": 233,
      "label": "Fact 1",
      "takeaway": "With samples at this spacing, every zero has trace one.",
      "location": "§2.3 · Lemma 2.1",
      "title": "Fact 1. Every zero weighs one",
      "intro": "The contribution of one zero to the trace is the sum of the squares of its samples. A zero sitting on a sample point and one halfway between two of them are seen very differently. Yet if we sample at all integers $k$, the sum is always the same, for every complex number $z$.",
      "answer": "The reason is Poisson summation. Sampling with step $2\\pi/L$ produces echoes at the multiples of $L$ on the Fourier side. The function there lives on $(-L,L)$, so no echo reaches $0$. This is Lemma 2.1, and it is why we chose that spacing. Dividing by $aL^2$, every zero has trace $1$, <span class='key'>even off the line.</span> Samples outside $[T,2T)$ are missing, but this costs only about $\\sqrt T$, up to logarithms <span class=\"nw\">(Proposition 4.2),</span> and zeros outside the window hardly leak in <span class=\"nw\">(Proposition 4.3).</span> Hence $$\\operatorname{tr}\\widetilde G=N+o(N).$$ That is fact 1. Next we need the inequality that will put it to use.",
      "formula": "\\sum_{k\\in\\mathbb Z}\\widehat\\phi(z-\\alpha_k)^2\\ =\\ aL^2"
    },
    {
      "key": "ranktrace",
      "page": 5,
      "from": 649,
      "to": 714,
      "label": "Rank and trace",
      "takeaway": "A rank is bounded below by two traces and an index.",
      "location": "§3 · Lemma 3.2",
      "title": "The inequality at the heart of the proof",
      "intro": "Read $\\textcolor{#36495f}{P}$ as the zeros we want to count and $\\textcolor{#b32b16}{Q}$ as everything else. The rank of $P$ is the count. The index $n_+(Q)$ is the number of positive eigenvalues of $Q$, and $P\\succeq0$ means that $P$ has no negative ones. No positivity is asked of $Q$. Its positive eigenvalues only have to be few.",
      "answer": "Try it on two good zeros and one pair, $P=\\textcolor{#36495f}{\\mathrm{diag}(1,1,0)}$ and $Q=\\textcolor{#b32b16}{\\mathrm{diag}(0,0,2)}$. $$\\textcolor{#36495f}{2\\cdot2}+\\textcolor{#b32b16}{4\\cdot2-4\\cdot1}-(\\textcolor{#36495f}{1+1}+\\textcolor{#b32b16}{4})=2=\\operatorname{rank}\\textcolor{#36495f}{P}$$ The pair cancels completely, and the count is exact. The lemma says that nothing worse can happen when the two matrices do not commute. Let us see why.",
      "result": "l32",
      "layout": "theorem",
      "aside": {
        "after": "and the count is exact.",
        "ask": "What if two good zeros nearly collide?",
        "toy": true,
        "body": "Their vectors overlap, and $P$ may have eigenvalues $1.5$ and $0.5$ instead of $1$ and $1$. With $Q=0$ the lemma gives $2\\cdot2-(2.25+0.25)=1.5$. The rank is $2$, so the bound is weaker but still true."
      },
      "symbols": {
        "P": "A Hermitian matrix without negative eigenvalues.",
        "Q": "A Hermitian matrix with few positive eigenvalues.",
        "Π": "An orthogonal projection."
      }
    },
    {
      "key": "tangents",
      "page": 6,
      "from": 82,
      "to": 200,
      "label": "The proof",
      "takeaway": "Every squared eigenvalue lies above a tangent line.",
      "location": "§3 · Proof of Lemma 3.2",
      "title": "Two tangents to a parabola",
      "intro": "To bound squares below by traces, replace each square by a line. The strategy has two steps. First let $P$ and $Q$ be diagonal and treat one eigenvalue at a time. Then check that turning one against the other cannot hurt.",
      "answer": "<b>Diagonal case.</b> Use the tangent at $1$ for eigenvalues $p>0$ of $P$ and the tangent at $2$ for eigenvalues $q>0$ of $Q$, $$\\textcolor{#36495f}{p^2\\ge2p-1},\\qquad\\textcolor{#b32b16}{q^2\\ge4q-4}.$$ There are at most $r$ of the first and $b$ of the second. Adding up gives the lemma. Overlaps of positive eigenvalues help, and negative ones do no harm.<span style='display:block;height:.55em'></span><b>General case.</b> Write $Q=Q_+-Q_-$. The cross term $2\\operatorname{tr}(PQ_+)\\ge0$ helps. The other, $-2\\operatorname{tr}(PQ_-)$, is worst when the eigenvectors line up, by von Neumann’s trace inequality. This is the diagonal case. So, how large is $b$?",
      "symbols": {
        "P": "A Hermitian matrix without negative eigenvalues.",
        "Q": "A Hermitian matrix with few positive eigenvalues.",
        "Π": "An orthogonal projection."
      }
    },
    {
      "key": "blocks",
      "page": 6,
      "from": 362,
      "to": 392,
      "label": "Fact 2",
      "takeaway": "A mirror pair has only one positive eigenvalue.",
      "location": "§4 · Proposition 4.1",
      "title": "Fact 2. A pair buys one positive eigenvalue",
      "intro": "The lemma charges $4$ for every positive eigenvalue of $\\textcolor{#b32b16}{Q}$, so we must bound their number. Take a zero off the line and write $v_\\rho=x+iy$ with $x,y$ real. Its mirror image has the conjugate vector. Add the two pieces and the imaginary parts cancel.",
      "answer": "One plus sign and one minus sign. <span class='key'>Two zeros, but only one positive eigenvalue.</span> Many pairs may overlap, but Sylvester’s law of inertia, in the form of Lemma 3.1, says that overlapping cannot create new plus signs. So $$n_+(\\textcolor{#b32b16}{Q})\\ \\le\\ \\textcolor{#b32b16}{\\#\\text{pairs}}$$ and that is fact 2 <span class=\"nw\">(Proposition 4.1).</span> A pair uses up two of the $N$ zeros and gives only one plus sign in return, and this is what makes straying expensive. Bombieri had seen that the minus signs count the pairs [8]. The plus signs are the new ingredient. Fact 3 is left, and here the primes come in.",
      "formula": "\\textcolor{#b32b16}{v_\\rho v_\\rho^{\\mathsf T}+\\overline{v_\\rho}\\,\\overline{v_\\rho}^{\\mathsf T}}\\ =\\ 2\\,xx^{\\mathsf T}-2\\,yy^{\\mathsf T}",
      "aside": {
        "after": "and this is what makes straying expensive.",
        "ask": "How expensive is one pair?",
        "toy": true,
        "body": "Take the constant window and one isolated pair at distance $2/L$ from the line, about a third of the mean spacing. Its eigenvalues are $1\\pm s$ with $s=\\frac12\\sinh2\\approx1.81$, so about $2.81$ and $-0.81$. They add up to $2$, but their squares add up to about $8.58$. As the pair moves toward the line, $s$ falls to $1$ and the cost falls to $4$, the red square of the prelude."
      }
    },
    {
      "key": "double",
      "page": 8,
      "from": 300,
      "to": 349,
      "label": "The strategy for fact 3",
      "takeaway": "The sum of squares becomes an integral over primes.",
      "location": "§5.2 · Proposition 5.2",
      "title": "Fact 3. Square the matrix and the zeros vanish",
      "intro": "This is the longest part of the paper, but the strategy fits in three lines. First write $\\|\\widetilde G\\|^2$ as an integral that contains primes and no zeros. Then pick out the terms that resonate, which give $1+\\frac13$. Finally show that all other terms cancel. Here is the first step.",
      "answer": "By the explicit formula, each entry of $\\widetilde G$ is an integral against $\\nu_X$, up to the tiny tail from outside the window. Square the entries, add them up, and the samples combine into one kernel, $\\Phi:=\\widehat{\\phi^2}$, once more by Lemma 2.1. It is a narrow peak of width about $1/L$, so only $\\tau'$ close to $\\tau$ matters. The zeros are gone. What remains is a question about the density $\\nu_X$, that is, about the average density and the waves of the primes up to $X=T/2\\pi$. Which of these survive being multiplied and integrated?",
      "formula": "\\|\\widetilde G\\|^2\\ \\approx\\ \\frac1{a^2L^2}\\int_T^{2T}\\!\\!\\int_T^{2T}\\Phi(\\tau-\\tau')^2\\allowbreak{}\\cdot\\nu_X(\\tau)\\,\\nu_X(\\tau')\\,d\\tau\\,d\\tau'"
    },
    {
      "key": "diagonal",
      "page": 9,
      "from": 529,
      "to": 582,
      "label": "What resonates",
      "takeaway": "The average density gives one and the primes add a third.",
      "location": "§5.3 · Propositions 5.3 and 5.4",
      "title": "The primes add one third",
      "intro": "Multiply out $\\nu_X\\nu_X$ with $\\nu_X=\\mu+\\Pi_X+P_X$. Two products survive, the average density with itself and the primes with themselves. With the simplest bump, constant apart from smooth ends, they contribute",
      "answer": "<b>The one.</b> Across the window $\\mu$ is practically the constant $L/2\\pi$. If zeros were spread perfectly evenly, this would be all.<span style='display:block;height:.55em'></span><b>The third.</b> $P_X$ is a sum of waves $\\cos(\\tau\\log n)$. Over a long window a wave resonates only with itself, so only equal prime powers count. The kernel weights $n$ by $L-\\log n$, and Chebyshev and Mertens tell us the rest, $$\\sum_{n\\le X}\\frac{\\Lambda(n)^2}n\\,(L-\\log n)\\allowbreak{}\\approx\\ \\int_0^L u\\,(L-u)\\,du\\ =\\ \\frac{L^3}6.$$ It remains to see that different prime powers do not spoil this.",
      "formula": "\\frac1{L^2}\\Bigl(\\underbrace{\\frac{TL^3}{2\\pi}}_{\\mu\\text{ with }\\mu}+\\underbrace{\\frac T\\pi\\cdot\\frac{L^3}6}_{\\text{Primes with primes}}\\Bigr)\\allowbreak{}=\\ \\Bigl(1+\\frac13\\Bigr)\\frac{TL}{2\\pi}\\ \\approx\\ \\tfrac43N",
      "symbols": {
        "P": "Contribution of the primes."
      }
    },
    {
      "key": "offdiagonal",
      "page": 10,
      "from": 363,
      "to": 411,
      "label": "What cancels",
      "takeaway": "Different primes do not interfere while X is at most T.",
      "location": "§5.3 · Proof of Proposition 5.4",
      "title": "Different primes cancel, as long as X ≤ T",
      "intro": "Two waves with frequencies $\\log n\\ne\\log m$ beat against each other, and integrating over the window leaves a factor $1/(\\log n-\\log m)$. That is dangerous, since neighbours near $X$ have frequencies only about $1/X$ apart. But the factor changes sign when $n$ and $m$ trade places. The inequality of Montgomery and Vaughan [29] turns this into real cancellation.",
      "answer": "Here $\\delta_n$ is the distance from $\\log n$ to its nearest neighbour, and $\\delta_n\\ge\\frac1{2n}$. Applied to our waves <span class=\"nw\">(Lemma 2.2),</span> it bounds everything off the diagonal, $$\\begin{aligned}\\text{Off-diagonal terms}&\\ll L^2X\\\\\\text{Main term}&\\asymp TL^3.\\end{aligned}$$ With $X=T/2\\pi$ we win by a factor $L$. With $X$ much larger than $T$ we would lose, and that single comparison is why the method stops where it does. Beyond it one would have to know how pairs of primes are distributed.",
      "formula": "\\Bigl|\\sum_{n\\ne m}\\frac{x_n\\,\\overline{x_m}}{\\log n-\\log m}\\Bigr|\\ \\le\\ \\frac{3\\pi}2\\sum_n\\frac{|x_n|^2}{\\delta_n}",
      "symbols": {
        "P": "Contribution of the primes."
      }
    },
    {
      "key": "window",
      "page": 11,
      "from": 102,
      "to": 187,
      "label": "The budget",
      "takeaway": "The sum of squares is four thirds of the number of zeros.",
      "location": "§5.4 · Lemma 5.6",
      "title": "The budget is four thirds per zero",
      "intro": "Put the last three scenes together and fact 3 is proved <span class=\"nw\">(Theorem 5.7),</span> $$\\|\\widetilde G\\|^2\\ =\\ \\bigl(\\tfrac43+o(1)\\bigr)N.$$ No zero was asked where it lives. Can we do better with another bump? Let its square have the profile of a window $\\psi$ on $[-\\frac12,\\frac12]$. Then $\\frac43$ becomes",
      "answer": "The first integral is the density and the second the primes. For $\\psi=1$ they are $1$ and $\\frac13$. Minimizing the quotient leads to the equation $\\psi''=-2\\psi$, so the best profile is a cosine, $$\\psi(s)=\\cos(\\sqrt2\\,s),\\qquad R\\approx1.3275<\\tfrac43,$$ the window of Montgomery and Taylor [27, 10]. This small gain is the difference between $0.6667$ and $0.6725$. All three facts are now on the board.",
      "formula": "R(\\psi)\\ =\\ \\frac{\\int\\psi^2+\\iint|u-v|\\,\\psi(u)\\psi(v)\\,du\\,dv}{\\bigl(\\int\\psi\\bigr)^2}"
    },
    {
      "key": "conclusion",
      "page": 11,
      "from": 609,
      "to": 672,
      "label": "The conclusion",
      "takeaway": "The three facts and the inequality leave at least two thirds.",
      "location": "§6 · Proof of Theorem A",
      "title": "Collect the three facts",
      "intro": "One last decision. Split $\\widetilde G=\\textcolor{#36495f}{P_1}+\\textcolor{#b32b16}{Q'}$ so that $P_1$ holds only the zeros that are both simple and on the line. Multiple zeros move to the other side, where each brings one positive eigenvalue, just like a pair. Let $b$ be the number of multiple zeros and pairs together. Now apply Lemma 3.2.",
      "answer": "The middle step is bookkeeping. A good zero has trace at most $1$ and uses one of the $N$ zeros, while a multiple zero or a pair uses at least two. Hence $\\operatorname{tr}\\textcolor{#36495f}{P_1}+2\\textcolor{#b32b16}{b}\\le N$. Fact 2 gave us $b$, and facts 1 and 3 do the rest. With the cosine window, $2-1.3275$ gives $0.6725$.<span style='display:block;height:.55em'></span>For distinct zeros, let $s$ count the good ones. The first two lines also say that $3\\textcolor{#36495f}{s}+4\\textcolor{#b32b16}{b}\\ge\\frac83N$. Subtract $\\textcolor{#36495f}{s}+2\\textcolor{#b32b16}{b}\\le N$ and halve, and out comes $$N_d\\ \\ge\\ \\textcolor{#36495f}{s}+\\textcolor{#b32b16}{b}\\ \\ge\\ \\tfrac56N.$$ This proves Theorem A.",
      "formula": "\\begin{aligned}\\textcolor{#36495f}{N_0^s}&\\ge\\ \\operatorname{rank}\\textcolor{#36495f}{P_1}\\\\&\\ge\\ 2\\operatorname{tr}\\textcolor{#36495f}{P_1}+4\\operatorname{tr}\\textcolor{#b32b16}{Q'}-4\\textcolor{#b32b16}{b}-\\|\\widetilde G\\|^2\\\\&=\\ 4\\operatorname{tr}\\widetilde G-2\\bigl(\\operatorname{tr}\\textcolor{#36495f}{P_1}+2\\textcolor{#b32b16}{b}\\bigr)-\\|\\widetilde G\\|^2\\\\&\\ge\\ 4N-2N-\\tfrac43N\\ =\\ \\tfrac23N\\end{aligned}",
      "aside": {
        "after": "just like a pair.",
        "ask": "Why not keep all zeros on the line together?",
        "body": "With $P$ and $Q$ as before, the lemma gives two thirds for distinct zeros on the line, but it does not say that they are simple. Moving the multiple zeros over charges each of them $4$, the same as a pair, and then only the simple ones are counted."
      }
    },
    {
      "key": "general",
      "page": 12,
      "from": 82,
      "to": 139,
      "label": "Other L-functions",
      "takeaway": "The proof needs only the mirror symmetry and the explicit formula.",
      "location": "§6 · Theorem B",
      "title": "What did we use about zeta?",
      "intro": "Very little. The zeros come in mirror pairs, and an explicit formula ties them to primes. A Dirichlet $L$-function $L(s,\\chi)=\\sum\\chi(n)n^{-s}$, with $\\chi$ a primitive character modulo $q$, has both. Primitive means that $\\chi$ does not come from a smaller modulus.",
      "answer": "In the explicit formula $\\Lambda(n)$ becomes $\\Lambda(n)\\chi(n)$. Since $|\\chi(n)|\\le1$, every estimate survives with constants that depend on $q$, and the last page of the proof does not change by a symbol. The same machine runs on the derivative of the completed zeta function $\\xi$. At least $85.8\\%$ of the zeros of $\\xi'$ are simple and on the line, where $79.874\\%$ was known [14] <span class=\"nw\">(Remark 7.1).</span> If the proof travels so well, why does it stop at two thirds?",
      "result": "B",
      "layout": "theorem",
      "symbols": {
        "L": "The L-function of χ."
      }
    },
    {
      "key": "sharp",
      "page": 13,
      "from": 108,
      "to": 204,
      "label": "Sharpness",
      "takeaway": "Trace and norm alone cannot give more than two thirds.",
      "location": "§7.2 · Sharpness of the three counts",
      "title": "Why it stops at two thirds",
      "intro": "Remember the filled square of the prelude, with eight small tiles and two large ones. Scale it up, and let $\\frac23N$ zeros be simple and on the line while the rest form $\\frac16N$ pairs hugging the line. Trace and norm come out exactly as facts 1 and 3 demand.",
      "answer": "Two numbers cannot rule out this picture, so two numbers cannot prove more. This does not mean that a third of the zeros stray. It means that this argument cannot see them. A better window buys $0.6725$ and no more. Any certificate built from the same information about primes stays below about $0.682$, a ceiling that rests in part on interval arithmetic outside Lean. Nor can the method approach the Riemann hypothesis itself. It overlooks a few stray zeros, and its inputs also hold for functions whose zeros are known to stray, such as the Davenport–Heilbronn function. Going further needs primes beyond $X=T$.",
      "formula": "\\begin{aligned}\\operatorname{tr}\\widetilde G&:\\quad \\textcolor{#36495f}{\\tfrac23N\\cdot1}+\\textcolor{#b32b16}{\\tfrac16N\\cdot2}\\ =\\ N\\\\\\|\\widetilde G\\|^2&:\\quad \\textcolor{#36495f}{\\tfrac23N\\cdot1^2}+\\textcolor{#b32b16}{\\tfrac16N\\cdot2^2}\\ =\\ \\tfrac43N\\end{aligned}"
    },
    {
      "key": "found",
      "page": 18,
      "from": 84,
      "to": 161,
      "label": "How it was found",
      "takeaway": "The idea came from a bound that turned out to be empty.",
      "location": "Appendix B · The route to one half",
      "title": "Found sideways, checked by machine",
      "intro": "According to the paper, the argument was discovered and written by Claude, an AI model developed by Anthropic, in sessions guided by Jarred Sumner. Levent Alpöge and Ralph Furman checked the proof and take responsibility for it. Nobody was looking for two thirds. One agent had been asked to bound the number of minus signs in Weil’s form. The bound turned out to say nothing, so it counted the plus signs instead and arrived at one half. Another agent then found Lemma 3.2, and one half became two thirds.",
      "answer": "Theorem A and Theorem B are also formalized in Lean 4 and, according to the paper, rest only on its three standard axioms. The last third is still open. Montgomery’s full pair correlation conjecture would give $100\\%$ of the zeros, in the sense of proportion [17], but it asks for far more about primes than anyone can prove. What could we learn about pairs of primes that would bring in even a few more?",
      "layout": "finale"
    }
  ],
  "results": [
    {
      "id": "A",
      "label": "Theorem A",
      "page": 1,
      "from": 548,
      "to": 613,
      "formal": "As $T\\to\\infty$,\n@N_0^s(T,2T)\\ge\\bigl(\\tfrac23-o(1)\\bigr)N(T,2T),\n@N_d(T,2T)\\ge\\bigl(\\tfrac56-o(1)\\bigr)N(T,2T).\nWith the Montgomery–Taylor window $\\psi_{\\mathrm{MT}}$ in place of the constant window $\\psi_0$, the constants improve to $0.67250\\ldots$ and $0.83625\\ldots$ respectively.",
      "plain": "Between heights $T$ and $2T$, at least two thirds of the zeros are simple and on the critical line, and at least five sixths are distinct. The same holds between $0$ and $T$.",
      "name": "Two thirds of the zeros",
      "uses": [
        "l21",
        "l31",
        "l32",
        "p41",
        "p42",
        "t57"
      ]
    },
    {
      "id": "B",
      "label": "Theorem B",
      "page": 2,
      "from": 231,
      "to": 257,
      "formal": "Theorem A holds verbatim for $L(s,\\chi)$ in place of $\\zeta(s)$, for any fixed primitive Dirichlet character $\\chi$.",
      "plain": "The same proportions hold for the zeros of every fixed primitive Dirichlet $L$-function.",
      "name": "Dirichlet L-functions",
      "uses": [
        "A",
        "p41",
        "p42",
        "p43",
        "p52",
        "p53",
        "p54",
        "p55",
        "t57"
      ]
    },
    {
      "id": "l21",
      "label": "Lemma 2.1",
      "page": 5,
      "from": 162,
      "to": 233,
      "formal": "For all $z,z'\\in\\mathbb C$,\n@\\sum_{k\\in\\mathbb Z}\\widehat\\phi(z-\\alpha_k)\\,\\widehat\\phi(z'-\\alpha_k)=L\\,\\widehat{\\phi^2}(z-z').\nIn particular $\\sum_{k\\in\\mathbb Z}\\widehat\\phi(z-\\alpha_k)^2=L\\|\\phi\\|_2^2=aL^2$. For $z=z'$ real, truncating to $0\\le k<d$ gives $\\|v_\\rho\\|_2^2\\le aL^2$ for $\\rho$ on the line.",
      "plain": "Sampled at spacing $2\\pi/L$, every zero has the same total weight, wherever it is.",
      "name": "Poisson–Gabor identity"
    },
    {
      "id": "l22",
      "label": "Lemma 2.2",
      "page": 5,
      "from": 368,
      "to": 432,
      "formal": "Let $\\lambda_1,\\ldots,\\lambda_R\\in\\mathbb R$ be distinct, $\\delta_r:=\\min_{s\\ne r}|\\lambda_r-\\lambda_s|$, and $x_r,z_r\\in\\mathbb C$. Then\n@\\Bigl|\\sum_{r\\ne s}\\frac{x_r\\overline{z_s}}{\\lambda_r-\\lambda_s}\\Bigr|\\le\\frac{3\\pi}2\\Bigl(\\sum_r\\frac{|x_r|^2}{\\delta_r}\\Bigr)^{1/2}\\Bigl(\\sum_r\\frac{|z_r|^2}{\\delta_r}\\Bigr)^{1/2}.",
      "plain": "A sum with small denominators is controlled by the gap around each frequency. This is the inequality of Montgomery and Vaughan.",
      "name": "Montgomery–Vaughan"
    },
    {
      "id": "l31",
      "label": "Lemma 3.1",
      "page": 5,
      "from": 578,
      "to": 609,
      "formal": "Let $Q_0$ be a Hermitian form on $\\mathbb C^m$ and $A\\colon\\mathbb C^d\\to\\mathbb C^m$ linear. Then $n_+(A^*Q_0A)\\le n_+(Q_0)$.",
      "plain": "Pulling a form back along a linear map cannot create new positive eigenvalues.",
      "name": "Inertia under pull-back"
    },
    {
      "id": "l32",
      "label": "Lemma 3.2",
      "page": 5,
      "from": 649,
      "to": 714,
      "formal": "Let $P,Q$ be Hermitian $d\\times d$ matrices with $P\\succeq0$, $\\operatorname{rank}P\\le r$ and $n_+(Q)\\le b$. Then\n@r\\ \\ge\\ 2\\operatorname{tr}P+4\\operatorname{tr}Q-4b-\\|P+Q\\|_{\\mathrm{HS}}^2.\nEquality holds if $P=\\Pi_1$, $Q=2\\Pi_2$ for orthogonal projections $\\Pi_1\\perp\\Pi_2$ of ranks $r,b$.",
      "plain": "If the sum of two matrices has large trace, small norm, and the second part has few positive eigenvalues, then the first part has large rank.",
      "name": "Rank–trace inequality"
    },
    {
      "id": "r33",
      "label": "Remark 3.3",
      "page": 6,
      "from": 216,
      "to": 283,
      "formal": "The inequality can also be proved by minimizing $\\|P+UQU^*\\|_{\\mathrm{HS}}^2$ over unitary $U$. At a minimum $P$ and $UQU^*$ commute, and the claim reduces to scalar inequalities.",
      "plain": "A second proof of Lemma 3.2, by reduction to matrices that commute."
    },
    {
      "id": "l34",
      "label": "Lemma 3.4",
      "page": 6,
      "from": 287,
      "to": 301,
      "formal": "If $A,E$ are Hermitian with $\\|E\\|\\le\\theta$, then $n_+(A)\\ge\\#\\{i:\\lambda_i(A+E)>\\theta\\}$.",
      "plain": "A small perturbation can hide only small positive eigenvalues. The printed proofs do not cite this lemma."
    },
    {
      "id": "p41",
      "label": "Proposition 4.1",
      "page": 6,
      "from": 362,
      "to": 392,
      "formal": "$P\\succeq0$ with $\\operatorname{rank}P\\le N_0^*(I')$ and $\\operatorname{tr}P\\le N_0(I')$. Moreover $n_+(Q)\\le\\frac12\\#\\mathrm{off}$.",
      "plain": "Zeros on the line add positive pieces of rank one. A mirror pair adds at most one positive eigenvalue.",
      "name": "Block structure",
      "uses": [
        "l21",
        "l31"
      ]
    },
    {
      "id": "p42",
      "label": "Proposition 4.2",
      "page": 6,
      "from": 512,
      "to": 532,
      "formal": "The trace counts the zeros in the widened window,\n@\\operatorname{tr}\\widetilde G=N(I')+O_\\chi\\bigl(T^{1/2}L^2\\bigr).",
      "plain": "The trace equals the number of zeros up to a much smaller error. Here $\\chi$ is the smooth cut-off used to build $\\phi$.",
      "name": "Trace",
      "uses": [
        "l21"
      ]
    },
    {
      "id": "p43",
      "label": "Proposition 4.3",
      "page": 7,
      "from": 83,
      "to": 101,
      "formal": "$\\|\\widetilde E\\|_1\\ll_\\chi T^{-1/2}$. In particular $\\|\\widetilde E\\|,\\|\\widetilde E\\|_{\\mathrm{HS}}\\le\\|\\widetilde E\\|_1=o(1)$.",
      "plain": "Zeros outside the widened window have almost no influence on the matrix.",
      "name": "Tail",
      "uses": [
        "p42"
      ]
    },
    {
      "id": "r44",
      "label": "Remark 4.4",
      "page": 7,
      "from": 214,
      "to": 260,
      "formal": "The $C^2$ smoothing of $\\phi$ is necessary. For the sharp cut-off $\\phi=\\mathbf 1_{[-L/2,L/2]}$ the bound for the tail is not $o(N)$.",
      "plain": "Without smooth ends the estimate for distant zeros fails."
    },
    {
      "id": "c45",
      "label": "Corollary 4.5",
      "page": 7,
      "from": 264,
      "to": 281,
      "formal": "$\\operatorname{tr}P+2n_+(Q)\\le N(I)+O(\\sqrt T\\log T)$, and $N_0^*(I)\\ge\\operatorname{rank}P-O(\\sqrt T\\log T)$.",
      "plain": "The bounds of Proposition 4.1 in the original window $I=[T,2T)$.",
      "name": "Counts in the window",
      "uses": [
        "p41"
      ]
    },
    {
      "id": "l51",
      "label": "Lemma 5.1",
      "page": 7,
      "from": 600,
      "to": 713,
      "formal": "For $x\\ge2$,\n@\\sum_{n\\le x}\\Lambda(n)\\ll x,\\quad\\sum_{n\\le x}\\frac{\\Lambda(n)}{\\sqrt n\\log n}\\ll\\frac{\\sqrt x}{\\log x},\\quad\\sum_{n\\le x}\\Lambda(n)^2\\ll x\\log x,\n@\\sum_{n\\le x}\\frac{\\Lambda(n)^2}n=\\frac{(\\log x)^2}2+O(\\log x),\\quad\\sum_{n\\le x}\\frac{\\Lambda(n)^2}n\\log\\frac xn=\\frac{(\\log x)^3}6+O\\bigl((\\log x)^2\\bigr),\nand $\\sum_{n\\le x}\\Lambda(n)n^{-1/2}\\le3\\sqrt x$ for $x\\ge x_0$.",
      "plain": "Classical estimates for sums over prime powers.",
      "name": "Sums over primes"
    },
    {
      "id": "p52",
      "label": "Proposition 5.2",
      "page": 8,
      "from": 300,
      "to": 349,
      "formal": "The squared norm is a double integral,\n@\\|\\widetilde G+\\widetilde E\\|_{\\mathrm{HS}}^2=\\frac1{a^2L^2}\\iint_{I\\times I}\\widehat{\\phi^2}(\\tau-\\tau')^2\\,\\nu_X(\\tau)\\nu_X(\\tau')\\,d\\tau\\,d\\tau'+\\mathcal R,\nwhere the error $\\mathcal R$ is $O_\\chi(N\\log L/L^2)$.",
      "plain": "The sum of the squared eigenvalues can be computed from primes. The bound for $\\mathcal E_2$ in the printed proof appears to give an error of $N\\log L/L$ instead of $N\\log L/L^2$, which matches the rate in Remark 6.1. Either is $o(N)$, and the main theorems need no more.",
      "name": "Double integral",
      "uses": [
        "l21",
        "l51"
      ]
    },
    {
      "id": "p53",
      "label": "Proposition 5.3",
      "page": 9,
      "from": 382,
      "to": 421,
      "formal": "With $b:=\\frac1L\\int\\phi^4$ and $\\ell_1:=L+2\\log2-1$,\n@\\mathcal M[\\mu,\\mu]=2\\pi bL\\int_T^{2T}\\mu^2+O(L^2\\log L)=\\frac{bLT\\ell_1^2}{2\\pi}\\bigl(1+O(L^{-2})\\bigr)+O(L^2\\log L).",
      "plain": "The average density of zeros contributes $N$ to leading order when the window is constant.",
      "name": "Archimedean term"
    },
    {
      "id": "p54",
      "label": "Proposition 5.4",
      "page": 9,
      "from": 529,
      "to": 582,
      "formal": "With $g:=\\phi^2*\\phi^2$,\n@\\mathcal M[P_X,P_X]=\\frac T\\pi\\sum_{n\\le X}\\frac{\\Lambda(n)^2}n\\,g(\\log n)+O_\\chi(L^2X).",
      "plain": "Only equal prime powers contribute to the main term. They add $N/3$ when the window is constant.",
      "name": "Prime term",
      "uses": [
        "l22",
        "l51"
      ]
    },
    {
      "id": "p55",
      "label": "Proposition 5.5",
      "page": 10,
      "from": 494,
      "to": 523,
      "formal": "$\\mathcal M[\\mu,P_X]$, $\\mathcal M[\\mu,\\Pi_X]$, $\\mathcal M[P_X,\\Pi_X]$ and $\\mathcal M[\\Pi_X,\\Pi_X]$ are $\\ll_\\chi L^2\\sqrt X$.",
      "plain": "All mixed terms are negligible. For $\\mathcal M[P_X,\\Pi_X]$ the sup bounds quoted in the printed proof appear to give only $O(LX)$, which is still negligible beside the main term $TL^3$.",
      "name": "Cross terms",
      "uses": [
        "l51"
      ]
    },
    {
      "id": "l56",
      "label": "Lemma 5.6",
      "page": 11,
      "from": 102,
      "to": 187,
      "formal": "For even $\\psi\\in C([-\\frac12,\\frac12])$, $\\psi>0$, let\n@R(\\psi):=\\frac{\\int\\psi^2+\\iint|u-v|\\,\\psi(u)\\psi(v)\\,du\\,dv}{\\bigl(\\int\\psi\\bigr)^2},\nwith all integrals over $[-\\frac12,\\frac12]$. Then $R(\\psi_0)=\\frac43$ and $R(\\psi_{\\mathrm{MT}})=\\frac12+\\frac1{\\sqrt2}\\cot\\frac1{\\sqrt2}$.",
      "plain": "The window decides the constant. The flat one gives $4/3$ and the best one about $1.3275$.",
      "name": "Window constant"
    },
    {
      "id": "t57",
      "label": "Theorem 5.7",
      "page": 11,
      "from": 281,
      "to": 301,
      "formal": "The sum of the squared eigenvalues is\n@\\|\\widetilde G\\|_{\\mathrm{HS}}^2=\\bigl(R(\\psi)+O_\\chi(L^{-1})\\bigr)N(T,2T).",
      "plain": "The sum of the squared eigenvalues is a fixed multiple of the number of zeros, wherever the zeros lie. For the constant window the multiple is $4/3$.",
      "name": "Second moment",
      "uses": [
        "p43",
        "p52",
        "p53",
        "p54",
        "p55",
        "l56"
      ]
    },
    {
      "id": "r61",
      "label": "Remark 6.1",
      "page": 12,
      "from": 145,
      "to": 208,
      "formal": "Tracking errors gives $N_0^s(T,2T)\\ge\\bigl(2-R(\\psi)-c_\\psi\\frac{\\log\\log T}{\\log T}\\bigr)N(T,2T)$ for large $T$. With $L$ replaced by $\\lambda\\log(T/2\\pi)$ for fixed $0<\\lambda<1$, the constant $\\frac23$ becomes $2-\\frac1\\lambda-\\frac\\lambda3$.",
      "plain": "How fast the proportion approaches its limit, and what happens with fewer primes. No $\\lambda<1$ improves the constants.",
      "name": "Rate of convergence",
      "uses": [
        "A",
        "p52"
      ]
    },
    {
      "id": "r71",
      "label": "Remark 7.1",
      "page": 14,
      "from": 322,
      "to": 391,
      "formal": "At least the proportion $0.85838$ of the zeros of $\\xi'$ are simple and on the critical line, and at least $0.92919$ are distinct, in the limit $T\\to\\infty$.",
      "plain": "The same argument for the derivative of the completed zeta function. With another window the constants become $0.86864$ and $0.93432$."
    },
    {
      "id": "r72",
      "label": "Remark 7.2",
      "page": 14,
      "from": 596,
      "to": 712,
      "formal": "Averaged over primitive Dirichlet characters modulo $q\\le Q$ with smooth weights, the proportions are at least $0.811$ simple and on the line and at least $0.905$ distinct.",
      "plain": "An average over many $L$-functions allows more primes. The paper records the outcome without details, and it is not part of the Lean formalization."
    }
  ],
  "definitions": {
    "Nontrivial zero|nontrivial zeros": "A zero $\\rho=\\beta+i\\gamma$ of $\\zeta$ with $0<\\beta<1$. The number $\\gamma$ is its height.",
    "Critical line|the line": "The line $\\operatorname{Re}s=\\frac12$.",
    "Riemann hypothesis": "The conjecture that every nontrivial zero of $\\zeta$ lies on the critical line.",
    "Multiplicity|multiplicities": "The order $m_\\rho$ to which $\\zeta$ vanishes at $\\rho$.",
    "Simple zero|simple zeros": "A zero of multiplicity one.",
    "Mirror pair|mirror pairs|mirror zero|mirror image": "Two zeros $\\rho$ and $1-\\bar\\rho$ off the line at the same height. The functional equation provides the second.",
    "Explicit formula": "Weil’s identity between a sum over the zeros and a sum over prime powers.",
    "Pair correlation": "The statistics of differences between zeros. Montgomery evaluated them in a restricted range.",
    "Window|windows": "An even positive function $\\psi$ on $[-\\frac12,\\frac12]$ that shapes the test function $\\phi$. The same word is used for the range of heights $[T,2T)$.",
    "Trace|traces": "The sum of the diagonal entries of a matrix, which is also the sum of its eigenvalues.",
    "Rank": "The number of nonzero eigenvalues of a Hermitian matrix, with multiplicity.",
    "Hermitian form|Hermitian": "A matrix or form equal to its conjugate transpose. Its eigenvalues are real.",
    "Hilbert–Schmidt norm": "For a Hermitian matrix, $\\|R\\|_{\\mathrm{HS}}^2=\\operatorname{tr}R^2$ is the sum of the squared eigenvalues.",
    "Positive index": "The number $n_+(R)$ of strictly positive eigenvalues of $R$.",
    "Law of inertia": "Sylvester’s theorem that a change of basis does not alter the numbers of positive and negative eigenvalues. Lemma 3.1 is the version for an arbitrary linear map.",
    "Von Neumann’s trace inequality": "For positive semidefinite matrices, $\\operatorname{tr}(AB)\\le\\sum a_ib_i$, where the eigenvalues $a_i$ and $b_i$ are both listed in decreasing order.",
    "Poisson summation": "Equates the sum of a function over a lattice with a sum of its Fourier transform over the dual lattice.",
    "Functional equation": "The symmetry of $\\zeta$ under $s\\mapsto1-s$. With complex conjugation it sends a zero $\\rho$ to the zero $1-\\bar\\rho$.",
    "Certificate|certificates": "A lower bound for the proportion of good zeros that uses only the two moments against functions of Fourier support in $[-1,1]$ and the splitting into points on the line and pairs off it.",
    "Primitive": "A Dirichlet character that does not come from a smaller modulus.",
    "Plus sign|plus signs|minus sign|minus signs": "The sign of an eigenvalue of a symmetric matrix.",
    "Unconditional|unconditionally": "Proved without assuming the Riemann hypothesis or any other conjecture."
  },
  "symbols": {
    "ρ": "A nontrivial zero of ζ.",
    "β": "Real part of a zero.",
    "γ": "Height of a zero. With index ρ, the shifted zero, real exactly on the line.",
    "N": "Number of zeros between heights T and 2T.",
    "T": "Height of the window.",
    "L": "log(T/2π).",
    "X": "T/2π, the largest prime power used.",
    "ψ": "The window that shapes the test function.",
    "ϕ": "Smooth bump supported on an interval of length L.",
    "ν": "Density given by the explicit formula.",
    "μ": "Average density of zeros.",
    "Π": "Contribution of the pole at s = 1.",
    "Λ": "log p at powers of a prime p, otherwise 0.",
    "α": "Sample point.",
    "δ": "Gap around a frequency.",
    "G": "The matrix built from all zeros in the window.",
    "P": "The part from zeros on the line.",
    "Q": "The part from zeros off the line.",
    "E": "The part from zeros outside the widened window.",
    "R": "The constant attached to the window.",
    "χ": "Dirichlet character.",
    "Φ": "Narrow peak, the Fourier transform of the squared bump.",
    "K": "Fejér kernel, the square of sin x over x.",
    "ζ": "The Riemann zeta function.",
    "ξ": "The completed zeta function."
  },
  "references": [
    {
      "a": "Anthropic",
      "t": "Learning more about Claude’s mathematical capabilities",
      "v": "blog post and companion documents, August 2026",
      "role": "Gives the full account of how the argument was found, which Appendix B summarizes."
    },
    {
      "a": "F. Aryan",
      "t": "On an extension of the Landau–Gonek formula",
      "v": "J. Number Theory 233 (2022), 389–404",
      "role": "First proves the second moment for the Fejér kernel without the Riemann hypothesis. Theorem 5.7 is this input in matrix form."
    },
    {
      "a": "S. Baier",
      "t": "On the large sieve with sparse sets of moduli",
      "v": "J. Ramanujan Math. Soc. 21 (2006), no. 3, 279–295",
      "role": "Background for the weighted large sieve in Remark 7.2."
    },
    {
      "a": "H. M. Bui, B. Conrey, M. P. Young",
      "t": "More than 41% of the zeros of the zeta function are on the critical line",
      "v": "Acta Arith. 150 (2011), 35–64",
      "role": "One of the steps from Conrey’s two fifths to the earlier record of five twelfths."
    },
    {
      "a": "S. A. C. Baluyot, D. A. Goldston, A. I. Suriajaya, C. L. Turnage-Butterbaugh",
      "t": "An unconditional Montgomery theorem for pair correlation of zeros of the Riemann zeta-function",
      "v": "Acta Arith. 214 (2024), 357–376",
      "role": "Proves Montgomery’s form factor for the sum over all complex zeros, without the Riemann hypothesis."
    },
    {
      "a": "S. A. C. Baluyot, D. A. Goldston, A. I. Suriajaya, C. L. Turnage-Butterbaugh",
      "t": "Pair correlation of zeros of the Riemann zeta function I: proportions of simple zeros and critical zeros",
      "v": "2025",
      "role": "Reaches two thirds when all zeros lie very close to the critical line.",
      "arxiv": "2501.14545"
    },
    {
      "a": "H. M. Bui, D. R. Heath-Brown",
      "t": "On simple zeros of the Riemann zeta-function",
      "v": "Bull. Lond. Math. Soc. 45 (2013), 953–961",
      "role": "Gives the proportion 19/27 of simple zeros under the Riemann hypothesis, used in an extension in Section 7.3."
    },
    {
      "a": "E. Bombieri",
      "t": "Remarks on Weil’s quadratic functional in the theory of prime numbers, I",
      "v": "Atti Accad. Naz. Lincei Rend. Lincei (9) Mat. Appl. 11 (2000), 183–233",
      "role": "Observes that negative eigenvalues of truncations of Weil’s form count the pairs off the line. The paper uses the positive ones."
    },
    {
      "a": "F. P. Boca, A. Zaharescu",
      "t": "The correlations of Farey fractions",
      "v": "J. London Math. Soc. (2) 72 (2005)",
      "role": "Background on Farey points for Remark 7.2."
    },
    {
      "a": "E. Carneiro, V. Chandee, F. Littmann, M. B. Milinovich",
      "t": "Hilbert spaces and the pair correlation of zeros of the Riemann zeta-function",
      "v": "J. Reine Angew. Math. 725 (2017), 143–182",
      "role": "Shows that the Montgomery–Taylor window is optimal among windows."
    },
    {
      "a": "A. Y. Cheer, D. A. Goldston",
      "t": "Simple zeros of the Riemann zeta-function",
      "v": "Proc. Amer. Math. Soc. 118 (1993), 365–372",
      "role": "An improvement of Montgomery’s proportion under the Riemann hypothesis."
    },
    {
      "a": "J. B. Conrey, A. Ghosh, S. M. Gonek",
      "t": "Simple zeros of the Riemann zeta-function",
      "v": "Proc. London Math. Soc. (3) 76 (1998), 497–522",
      "role": "Derives five sixths distinct zeros under the Riemann hypothesis from the inequality for (m−1)(m−2)."
    },
    {
      "a": "A. Chirre, F. Gonçalves, D. de Laat",
      "t": "Pair correlation estimates for the zeros of the zeta function via semidefinite programming",
      "v": "Adv. Math. 361 (2020), 106926",
      "role": "Gives 0.6792 simple zeros under the Riemann hypothesis, using positivity that the present method does not have.",
      "arxiv": "1810.08843"
    },
    {
      "a": "J. B. Conrey",
      "t": "More than two fifths of the zeros of the Riemann zeta function are on the critical line",
      "v": "J. Reine Angew. Math. 399 (1989), 1–26",
      "role": "A milestone for zeros on the line, and the earlier record 79.874% for zeros of ξ′."
    },
    {
      "a": "D. W. Farmer, S. M. Gonek, Y. Lee",
      "t": "Pair correlation of the zeros of the derivative of the Riemann ξ-function",
      "v": "J. Lond. Math. Soc. (2) 90 (2014), no. 1, 241–269",
      "role": "Obtains under the Riemann hypothesis the proportion for ξ′ that Remark 7.1 proves without it."
    },
    {
      "a": "S. Feng",
      "t": "Zeros of the Riemann zeta function on the critical line",
      "v": "J. Number Theory 132 (2012), 511–542",
      "role": "Another step toward the earlier record of five twelfths."
    },
    {
      "a": "D. A. Goldston, J. Lee, J. Schettler, A. I. Suriajaya",
      "t": "Pair correlation conjecture for the zeros of the Riemann zeta-function I: simple and critical zeros",
      "v": "2025",
      "role": "Shows that the full pair correlation conjecture gives 100% simple zeros on the line.",
      "arxiv": "2503.15449"
    },
    {
      "a": "D. A. Goldston, H. L. Montgomery",
      "t": "Pair correlation of zeros and primes in short intervals",
      "v": "in: Analytic Number Theory and Diophantine Problems (Stillwater, 1984), Progr. Math. 70, Birkhäuser, 1987, 183–203",
      "role": "Relates pair correlation beyond support one to primes in short intervals, the information that is missing here."
    },
    {
      "a": "D. A. Goldston, A. I. Suriajaya",
      "t": "Zeta zeros on the critical line",
      "v": "version 2, 2025",
      "role": "Isolates the failure of positivity off the line as the remaining obstacle.",
      "arxiv": "2511.20059"
    },
    {
      "a": "D. A. Goldston, A. I. Suriajaya",
      "t": "Zeta zeros in a narrow vertical box",
      "v": "2026",
      "role": "Reaches two thirds when all zeros lie within o(1/log T) of the line, and poses the question answered here.",
      "arxiv": "2603.28104"
    },
    {
      "a": "D. R. Heath-Brown",
      "t": "Simple zeros of the Riemann zeta-function on the critical line",
      "v": "Bull. London Math. Soc. 11 (1979), 17–18",
      "role": "Notes that the zeros found by Levinson’s method are simple."
    },
    {
      "a": "D. A. Hejhal",
      "t": "On the triple correlation of zeros of the zeta function",
      "v": "Internat. Math. Res. Notices 1994, no. 7, 293–302",
      "role": "Supplies the third trace under the Riemann hypothesis for an extension in Section 7.3."
    },
    {
      "a": "H. Iwaniec, E. Kowalski",
      "t": "Analytic Number Theory",
      "v": "Amer. Math. Soc. Colloq. Publ. 53, Providence, RI, 2004",
      "role": "Reference for the explicit formula and for sums over primes."
    },
    {
      "a": "H. Iwaniec",
      "t": "The large sieve with prime moduli",
      "v": "Rev. Mat. Iberoam. 38 (2022), no. 7, 2337–2354",
      "role": "Related to the weighted large sieve in Remark 7.2."
    },
    {
      "a": "N. Levinson",
      "t": "More than one third of zeros of Riemann’s zeta-function are on σ = 1/2",
      "v": "Advances in Math. 13 (1974), 383–436",
      "role": "Introduced the mollifier method behind the earlier records."
    },
    {
      "a": "H. L. Montgomery",
      "t": "The pair correlation of zeros of the zeta function",
      "v": "in: Analytic Number Theory (St. Louis, 1972), Proc. Sympos. Pure Math. 24, Amer. Math. Soc., 1973, 181–193",
      "role": "Derives two thirds simple zeros under the Riemann hypothesis. The paper makes this deduction unconditional."
    },
    {
      "a": "H. L. Montgomery",
      "t": "Distribution of the zeros of the Riemann zeta function",
      "v": "in: Proceedings of the International Congress of Mathematicians (Vancouver, 1974), Vol. 1, Canad. Math. Congress, 1975, 379–381",
      "role": "Announces the improved constant 0.6725 from the Montgomery–Taylor window."
    },
    {
      "a": "H. L. Montgomery",
      "t": "Ten Lectures on the Interface between Analytic Number Theory and Harmonic Analysis",
      "v": "CBMS Regional Conf. Ser. Math. 84, Amer. Math. Soc., 1994",
      "role": "Reference for the weighted Hilbert inequality."
    },
    {
      "a": "H. L. Montgomery, R. C. Vaughan",
      "t": "Hilbert’s inequality",
      "v": "J. London Math. Soc. (2) 8 (1974), 73–82",
      "role": "Proves the inequality behind Lemma 2.2, which controls the off-diagonal prime terms."
    },
    {
      "a": "H. L. Montgomery, R. C. Vaughan",
      "t": "Multiplicative Number Theory I. Classical Theory",
      "v": "Cambridge Stud. Adv. Math. 97, Cambridge Univ. Press, 2007",
      "role": "Reference for the sums over primes in Lemma 5.1."
    },
    {
      "a": "PrimeNumberTheoremAnd contributors",
      "t": "PrimeNumberTheoremAnd",
      "v": "Lean 4 formalisation project, 2024–",
      "role": "Source of several analytic inputs used in the Lean formalization."
    },
    {
      "a": "K. Pratt, N. Robles, A. Zaharescu, D. Zeindler",
      "t": "More than five-twelfths of the zeros of ζ are on the critical line",
      "v": "Res. Math. Sci. 7 (2020), Paper No. 2, 74 pp",
      "role": "Holds the earlier unconditional record of 5/12 that Theorem A improves."
    },
    {
      "a": "O. Ramaré (with D. S. Ramana)",
      "t": "Arithmetical Aspects of the Large Sieve Inequality",
      "v": "HRI Lecture Notes in Mathematics 1, Hindustan Book Agency, New Delhi, 2009",
      "role": "Background on the large sieve for Remark 7.2."
    },
    {
      "a": "Z. Rudnick, P. Sarnak",
      "t": "Zeros of principal L-functions and random matrix theory",
      "v": "Duke Math. J. 81 (1996), 269–322",
      "role": "Marks the range in which higher moments can be evaluated unconditionally. That range adds nothing here."
    },
    {
      "a": "A. Selberg",
      "t": "On the zeros of Riemann’s zeta-function",
      "v": "Skr. Norske Vid.-Akad. Oslo I 1942, no. 10, 59 pp",
      "role": "First proves that a positive proportion of the zeros lie on the critical line."
    },
    {
      "a": "E. C. Titchmarsh",
      "t": "The Theory of the Riemann Zeta-function",
      "v": "2nd ed., revised by D. R. Heath-Brown, Oxford Univ. Press, 1986",
      "role": "Bounds the number of zeros in a short interval, used in Proposition 4.3."
    },
    {
      "a": "A. Weil",
      "t": "Sur les “formules explicites” de la théorie des nombres premiers",
      "v": "Comm. Sém. Math. Univ. Lund, Tome Supplémentaire (1952), 252–265",
      "role": "Source of the explicit formula and of the Hermitian form whose positivity is equivalent to the Riemann hypothesis."
    },
    {
      "a": "D. Wolke",
      "t": "On the large sieve with primes",
      "v": "Acta Math. Acad. Sci. Hungar. 22 (1971/72), 239–247",
      "role": "Source of the principle for Farey points sharpened in Remark 7.2."
    },
    {
      "a": "X. Wu",
      "t": "Distinct zeros of the Riemann zeta-function",
      "v": "Quart. J. Math. 66 (2015), 759–771",
      "role": "Holds the earlier record 0.6603 for distinct zeros, and 0.86957 for zeros of ξ′ on the line."
    },
    {
      "a": "H. Yoshida",
      "t": "On Hermitian forms attached to zeta functions",
      "v": "in: Zeta Functions in Geometry (Tokyo, 1990), Adv. Stud. Pure Math. 21, Kinokuniya, Tokyo, 1992, 281–325",
      "role": "Studies the positivity of Weil’s form on small support."
    }
  ],
  "links": [
    [
      2,
      159.5,
      99.7,
      45.5,
      9.4,
      10
    ],
    [
      2,
      317.2,
      159.2,
      41.7,
      9.4,
      32
    ],
    [
      2,
      471.0,
      159.2,
      29.3,
      9.4,
      39
    ],
    [
      2,
      330.5,
      173.3,
      34.4,
      9.4,
      26
    ],
    [
      2,
      489.3,
      173.3,
      37.9,
      9.4,
      12
    ],
    [
      2,
      236.6,
      186.3,
      34.4,
      9.4,
      27
    ],
    [
      2,
      118.8,
      212.1,
      42.2,
      9.6,
      13
    ],
    [
      2,
      243.9,
      355.7,
      31.1,
      9.4,
      37
    ],
    [
      2,
      279.7,
      355.7,
      35.2,
      9.4,
      8
    ],
    [
      2,
      365.7,
      508.3,
      34.4,
      9.4,
      26
    ],
    [
      2,
      404.8,
      508.3,
      31.1,
      11.6,
      2
    ],
    [
      2,
      440.5,
      508.3,
      50.9,
      9.4,
      5
    ],
    [
      3,
      109.5,
      97.1,
      26.8,
      9.6,
      35
    ],
    [
      3,
      283.1,
      97.3,
      30.3,
      9.4,
      25
    ],
    [
      3,
      412.9,
      97.3,
      28.8,
      9.4,
      21
    ],
    [
      3,
      494.9,
      97.3,
      32.3,
      9.4,
      14
    ],
    [
      3,
      131.4,
      111.5,
      36.7,
      9.4,
      4
    ],
    [
      3,
      173.3,
      111.5,
      30.0,
      9.4,
      16
    ],
    [
      3,
      208.6,
      111.5,
      41.7,
      9.4,
      32
    ],
    [
      3,
      492.8,
      111.5,
      34.4,
      9.4,
      26
    ],
    [
      3,
      371.4,
      125.6,
      34.4,
      9.4,
      27
    ],
    [
      3,
      410.2,
      125.6,
      29.3,
      9.4,
      11
    ],
    [
      3,
      444.0,
      125.6,
      36.5,
      9.4,
      7
    ],
    [
      3,
      484.9,
      125.5,
      42.2,
      9.6,
      13
    ],
    [
      3,
      169.2,
      177.4,
      31.1,
      11.6,
      2
    ],
    [
      3,
      315.2,
      190.4,
      50.9,
      9.4,
      5
    ],
    [
      3,
      468.7,
      203.4,
      27.5,
      9.4,
      19
    ],
    [
      3,
      499.6,
      203.4,
      27.5,
      9.4,
      20
    ],
    [
      3,
      110.4,
      216.5,
      50.9,
      9.4,
      6
    ],
    [
      3,
      165.4,
      216.5,
      40.4,
      9.4,
      17
    ],
    [
      3,
      128.6,
      294.2,
      35.1,
      9.4,
      15
    ],
    [
      3,
      127.6,
      307.2,
      32.3,
      9.4,
      14
    ],
    [
      3,
      139.7,
      346.0,
      35.2,
      9.4,
      8
    ],
    [
      3,
      243.5,
      555.7,
      50.9,
      9.4,
      5
    ],
    [
      3,
      299.3,
      555.7,
      27.5,
      9.4,
      19
    ],
    [
      3,
      331.7,
      555.7,
      27.5,
      9.4,
      20
    ],
    [
      4,
      350.5,
      84.3,
      25.3,
      9.4,
      23
    ],
    [
      4,
      109.7,
      97.3,
      50.9,
      9.4,
      5
    ],
    [
      4,
      433.9,
      215.5,
      25.3,
      9.4,
      23
    ],
    [
      5,
      357.2,
      442.4,
      31.1,
      9.4,
      29
    ],
    [
      5,
      492.8,
      442.4,
      34.4,
      9.4,
      28
    ],
    [
      7,
      206.8,
      136.8,
      28.1,
      9.4,
      36
    ],
    [
      7,
      158.1,
      600.3,
      31.1,
      9.4,
      30
    ],
    [
      8,
      501.8,
      84.3,
      25.3,
      9.4,
      23
    ],
    [
      12,
      148.6,
      269.6,
      27.5,
      9.4,
      19
    ],
    [
      12,
      184.7,
      269.6,
      27.5,
      9.4,
      20
    ],
    [
      12,
      352.7,
      287.1,
      31.1,
      11.6,
      2
    ],
    [
      12,
      443.4,
      287.1,
      50.9,
      9.4,
      5
    ],
    [
      12,
      120.5,
      307.0,
      27.5,
      9.4,
      20
    ],
    [
      12,
      206.6,
      319.9,
      27.5,
      9.4,
      19
    ],
    [
      12,
      353.0,
      319.9,
      40.4,
      9.4,
      17
    ],
    [
      12,
      142.2,
      386.3,
      50.9,
      9.4,
      6
    ],
    [
      12,
      198.4,
      386.3,
      27.5,
      9.4,
      20
    ],
    [
      12,
      231.0,
      399.5,
      31.1,
      11.6,
      2
    ],
    [
      12,
      371.7,
      477.6,
      27.5,
      9.4,
      19
    ],
    [
      12,
      157.7,
      490.5,
      27.5,
      9.4,
      19
    ],
    [
      12,
      179.9,
      503.5,
      27.5,
      9.4,
      19
    ],
    [
      12,
      278.3,
      503.5,
      27.5,
      9.4,
      20
    ],
    [
      12,
      156.2,
      529.9,
      27.5,
      9.4,
      19
    ],
    [
      12,
      436.8,
      529.9,
      37.9,
      9.4,
      12
    ],
    [
      12,
      376.6,
      555.8,
      35.2,
      9.4,
      8
    ],
    [
      12,
      126.1,
      568.8,
      29.9,
      9.4,
      40
    ],
    [
      12,
      161.6,
      673.4,
      34.4,
      9.4,
      26
    ],
    [
      12,
      200.4,
      673.4,
      31.5,
      9.4,
      18
    ],
    [
      13,
      252.0,
      268.8,
      37.9,
      9.4,
      12
    ],
    [
      13,
      115.5,
      387.9,
      27.0,
      9.4,
      34
    ],
    [
      13,
      186.4,
      494.8,
      40.4,
      9.4,
      17
    ],
    [
      14,
      497.9,
      225.3,
      29.3,
      11.6,
      22
    ],
    [
      14,
      81.8,
      238.5,
      27.0,
      9.4,
      34
    ],
    [
      14,
      338.4,
      266.9,
      36.5,
      9.4,
      7
    ],
    [
      14,
      311.3,
      280.1,
      42.2,
      9.6,
      13
    ],
    [
      14,
      294.1,
      434.2,
      32.3,
      9.4,
      14
    ],
    [
      14,
      492.1,
      447.2,
      35.1,
      9.4,
      15
    ],
    [
      14,
      109.3,
      472.9,
      42.2,
      9.6,
      13
    ],
    [
      14,
      356.4,
      511.9,
      29.3,
      9.4,
      39
    ],
    [
      15,
      478.4,
      84.2,
      31.7,
      9.6,
      38
    ],
    [
      15,
      169.3,
      97.3,
      29.1,
      9.4,
      3
    ],
    [
      15,
      203.9,
      97.3,
      31.1,
      9.4,
      29
    ],
    [
      15,
      240.5,
      97.3,
      35.5,
      9.4,
      33
    ],
    [
      15,
      281.5,
      97.3,
      27.3,
      9.4,
      9
    ],
    [
      15,
      472.7,
      97.3,
      29.9,
      9.4,
      24
    ],
    [
      15,
      167.5,
      337.3,
      34.0,
      10.4,
      31
    ],
    [
      16,
      143.7,
      508.2,
      31.1,
      9.4,
      1
    ],
    [
      17,
      258.2,
      304.1,
      31.1,
      9.4,
      1
    ],
    [
      17,
      315.5,
      547.7,
      50.9,
      9.4,
      5
    ],
    [
      17,
      226.2,
      560.7,
      31.1,
      11.6,
      2
    ],
    [
      17,
      376.7,
      573.6,
      27.5,
      9.4,
      19
    ],
    [
      17,
      409.0,
      573.6,
      27.5,
      9.4,
      20
    ],
    [
      17,
      311.9,
      599.5,
      35.2,
      9.4,
      8
    ],
    [
      19,
      263.2,
      160.8,
      31.1,
      11.6,
      2
    ],
    [
      19,
      299.3,
      160.8,
      50.9,
      9.4,
      5
    ],
    [
      19,
      355.2,
      160.8,
      27.5,
      9.4,
      19
    ],
    [
      19,
      387.7,
      160.8,
      27.5,
      9.4,
      20
    ],
    [
      19,
      313.2,
      597.1,
      50.9,
      9.4,
      5
    ],
    [
      19,
      369.1,
      597.1,
      50.9,
      9.4,
      6
    ],
    [
      19,
      499.6,
      597.1,
      27.5,
      9.4,
      19
    ],
    [
      19,
      81.8,
      610.1,
      27.5,
      9.4,
      20
    ],
    [
      19,
      283.3,
      623.0,
      31.1,
      11.6,
      2
    ],
    [
      19,
      98.9,
      636.0,
      50.9,
      9.4,
      5
    ],
    [
      20,
      490.2,
      149.1,
      34.0,
      10.4,
      31
    ]
  ],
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
    792.0
  ]
};
