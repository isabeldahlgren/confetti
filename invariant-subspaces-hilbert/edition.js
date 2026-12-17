const edition = {
  "margins": [
    79,
    534
  ],
  "cover": {
    "title": "A counterexample to the invariant subspace problem on ℓ²",
    "authors": "Claude (Anthropic)",
    "source": "anthropics/formal-math · 2026",
    "page": 1,
    "from": 194,
    "to": 263,
    "question": "Must every operator on Hilbert space keep some subspace in place?",
    "context": "A matrix always does: an eigenvector spans an invariant line.",
    "answer": "There is a bounded operator on $\\ell^2$ whose only closed invariant subspaces are $\\{0\\}$ and $\\ell^2$.",
    "display": "T M\\subseteq M\\ \\Rightarrow\\ M=\\{0\\}\\ \\text{or}\\ \\ell^2",
    "abstract": "We construct a bounded linear operator $T$ on the Hilbert space $\\ell^2$ whose only closed invariant subspaces are $\\{0\\}$ and $\\ell^2$. The operator is a norm limit of operators $\\hat T_n$ on $\\ell^2$ that extend nilpotent operators $T_n$ on finite-dimensional spaces $K_0\\subset K_1\\subset\\cdots$, each with a cyclic vector, where $K_{n+1}$ is an orthogonal sum of copies of $K_n$, and $T_{n+1}$ is a small perturbation of $T_n$ acting in every copy; we prove that no closed invariant subspace exists other than $\\{0\\}$ and $\\ell^2$ by contradiction.",
    "story": [
      {
        "title": "A chain keeps its tails",
        "text": "Let $S$ be nilpotent with a cyclic vector $e$, so that $e, Se, S^2e,\\dots$ run down a chain to $0$. From any point onward, the chain spans a subspace that $S$ never leaves. Can a bounded operator on Hilbert space, built as a limit of such chains, have no closed invariant subspace but $\\{0\\}$ and the whole space?",
        "cue": "Scroll or swipe to continue"
      },
      {
        "title": "Weak links join the chains",
        "text": "Take many copies of the space and thread one longer chain through them: down each column of a grid and then, with a tiny weight $\\varepsilon$, on to the top of the next. The new operator $S$ stays close to the old one in every copy. Yet polynomials in $S$ can now carry the first copy to the last, and act almost independently on the two.",
        "cue": "Scroll or swipe to continue"
      },
      {
        "title": "Only the trivial subspaces survive",
        "text": "Every finite stage still has its tails. But repeating the step, with perturbations that shrink very fast, gives in the limit an operator $T$ on $\\ell^2$. For all unit vectors $\\xi$ and $\\zeta$, some polynomial $q$ has $\\mathrm{Re}\\,\\langle q(T)\\xi,\\zeta\\rangle>0$, so no closed invariant subspace survives except the two trivial ones <span class=\"nw\">(Theorem 1.1)</span>.",
        "cue": "Scroll to start reading"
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
      "The theorem"
    ],
    [
      3,
      "Strategy"
    ],
    [
      4,
      "Chains"
    ],
    [
      6,
      "The step"
    ],
    [
      12,
      "The tower"
    ],
    [
      14,
      "The contradiction"
    ],
    [
      18,
      "Context"
    ]
  ],
  "scenes": [
    {
      "key": "problem",
      "page": 1,
      "from": 320,
      "to": 501,
      "label": "The theorem",
      "location": "§1 · Theorem 1.1",
      "title": "Does every operator leave something in place?",
      "takeaway": "On Hilbert space the answer is no.",
      "intro": "A complex matrix of size at least two has an eigenvector, and the line through it is mapped into itself. In infinite dimensions eigenvectors can be missing. Is there still always some subspace that stays in place?",
      "answer": "<p>Let $T$ be a bounded operator. A closed subspace $M$ is <i>invariant</i> if $TM\\subseteq M$. The <i>invariant subspace problem</i> asks whether there is always one besides $\\{0\\}$ and the whole space.</p><p>For Banach spaces the answer is no, by examples of Enflo and Read from the 1980s [3, 10, 11]. It depends on the space, since on one found by Argyros and Haydon every operator has an invariant subspace [1]. On Hilbert space, where we can also use orthogonality, the question remained open [2, 12].</p><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"t11\">Theorem 1.1</button> <span class=\"name\">(No nontrivial invariant subspace)</span><b class=\"lead\">.</b> There is a bounded operator $T$ on $\\ell^2$ whose only closed invariant subspaces are $\\{0\\}$ and $\\ell^2$.</p></div><p>Here $\\ell^2$ is the space of square-summable complex sequences. Every separable infinite-dimensional Hilbert space is a copy of it, so the theorem settles the problem.</p>",
      "layout": "stack",
      "aside": {
        "after": "the line through it is mapped into itself.",
        "ask": "Why?",
        "body": "By the fundamental theorem of algebra, the characteristic polynomial $\\det(A-\\lambda I)$ of a complex matrix $A$ has a root $\\lambda$. Then $A-\\lambda I$ is not invertible, so it sends some $v\\ne0$ to $0$. This means that $Av=\\lambda v$, and so $A$ maps every multiple of $v$ to a multiple of $v$. Since the size is at least two, this line is not the whole space."
      }
    },
    {
      "key": "reachable",
      "page": 1,
      "from": 506,
      "to": 547,
      "label": "Reachability",
      "location": "§1.1 · What we must build",
      "title": "Every vector must reach every other",
      "takeaway": "No invariant subspace means that polynomials in T carry any vector towards any other.",
      "intro": "Start from one unit vector $\\xi$ and apply all polynomials in $T$. The closure of the vectors $q(T)\\xi$ is an invariant subspace, and it contains $\\xi$. If only the trivial subspaces are invariant, it must be everything.",
      "answer": "<p>Conversely, let $M$ be a nontrivial closed invariant subspace. Pick unit vectors $\\xi\\in M$ and $\\zeta\\perp M$. Then $\\langle q(T)\\xi,\\zeta\\rangle=0$ for every polynomial $q$. So for every pair of unit vectors $\\xi,\\zeta$ we need a polynomial $q$ such that</p><div class=\"show\">$$\\mathrm{Re}\\,\\langle q(T)\\xi,\\zeta\\rangle\\gt0.$$</div><p>Familiar operators fail this test. Matrices do, and so do all compact operators. Indeed, Lomonosov proved in 1973 that a non-scalar operator which commutes with a nonzero compact one has a nontrivial invariant subspace [6].</p><p>This rules out the simplest plan. If we take larger and larger matrices, pad them with zeros and pass to a limit in norm, the limit is compact. We shall use matrices too, but repeat each of them in infinitely many copies.</p>",
      "aside": {
        "after": "Familiar operators fail this test.",
        "ask": "Does the shift on ℓ² fail it?",
        "body": "The shift sends $(a_0,a_1,\\ldots)$ to $(0,a_0,a_1,\\ldots)$. It has no eigenvector at all. Still, the sequences with $a_0=0$ form a closed subspace that it maps into itself, and no polynomial in the shift leads out of it."
      },
      "layout": "stack"
    },
    {
      "key": "strategy",
      "page": 1,
      "from": 557,
      "to": 659,
      "label": "Proof strategy",
      "location": "§1.2 · Outline",
      "title": "How to preserve a positive margin",
      "takeaway": "Finite stages have invariant subspaces, but a quantitative form of reachability survives the limit.",
      "intro": "We build $T$ as a limit of matrices $T_0,T_1,T_2,\\ldots$ on spaces $K_0\\subset K_1\\subset K_2\\subset\\cdots$ whose dimensions grow. Every matrix has invariant subspaces, so no $T_n$ has the property we want. What can we hope to pass on to the limit?",
      "answer": "<p>An inequality with room to spare. At stage $n$ we ask for a number $\\mu_n\\gt0$ such that, whenever $v$ and $w$ are visibly present in the right places, some polynomial $A$ in $T_n$ of norm at most $1$ satisfies</p><div class=\"show\">$$\\mathrm{Re}\\,\\langle Av,w\\rangle\\ \\ge\\ \\mu_n.$$</div><p>A small change of the operator cannot destroy this. So once $\\mu_n$ is known, we make all later changes so small that they cannot use it up.</p><p>First we study a single matrix, which will be a chain. Then comes the main step: take many copies of a chain and couple them into one longer chain. The result should stay <i>close</i> to the old operator, <i>reach</i> from the first copy to the last, and let us <i>split</i>, that is, act on these two copies independently. Repeating the step gives $T$.</p><p>At the end we suppose that $T$ has an invariant subspace and take $\\xi$ and $\\zeta$ as before. Reach gives many small moves with the same margin, Split merges them into one, and this is a polynomial that sees the overlap.</p>",
      "layout": "stack"
    },
    {
      "key": "block",
      "page": 2,
      "from": 77,
      "to": 142,
      "label": "Chains",
      "location": "§2 · Fact (B)",
      "title": "In a chain, only the tails stay put",
      "takeaway": "A vector generates everything from its first component on.",
      "intro": "The building unit is a <i>block</i> $(K,t)$: a Hilbert space $K$ of finite dimension $d$ and an operator $t$ with $t^d=0$ that runs through a whole basis, starting from one vector $e$. For $d=3$ it looks like this:",
      "formula": "e\\ \\xrightarrow{\\ t\\ }\\ te\\ \\xrightarrow{\\ t\\ }\\ t^2e\\ \\xrightarrow{\\ t\\ }\\ 0",
      "answer": "<p>The basis need not be orthogonal. The range of $t^k$ is the tail spanned by $t^ke,\\ldots,t^{d-1}e$. It is also the kernel of $t^{d-k}$, because exactly these vectors fall off the end after $d-k$ steps.</p><p>What can we reach from a vector $v\\ne0$? Let $t^ke$ be the first basis vector that occurs in $v$. Then $v=t^kp(t)e$ with $p(0)\\ne0$. Such a $p(t)$ is a nonzero number plus a nilpotent operator, so it is invertible, and its inverse is again a polynomial in $t$. Hence the polynomials in $t$ carry $v$ to the whole tail and to nothing else:</p><div class=\"show\">$$\\mathbb C[t]\\,v=\\mathrm{ran}\\,t^k.$$</div><p>This is Fact (B). So the tails are the only invariant subspaces. <span class=\"key\">A vector that starts high on the chain reaches almost everything.</span> Later we shall arrange that every vector starts high.</p>",
      "aside": {
        "after": "the only invariant subspaces.",
        "ask": "What does one vector generate for d = 3?",
        "body": "Take $v=te+2t^2e$, so $k=1$. Then $tv=t^2e$ and $v-2tv=te$. So $v$ generates $te$ and $t^2e$, which is the tail $\\mathrm{ran}\\,t$. Only the top $e$ is out of reach."
      },
      "layout": "stack"
    },
    {
      "key": "ball",
      "page": 2,
      "from": 145,
      "to": 255,
      "label": "The price of a move",
      "location": "§2 · Estimates (1)",
      "title": "Small moves can have huge coefficients",
      "takeaway": "The constant L(t) says how sensitive the polynomials are to a change of the operator.",
      "intro": "Which polynomials may we use? We allow $A=p(t)\\,t^2$ with $\\|A\\|\\le1$, and write $I_1(t)$ for the set of these <i>moves</i>. We take $p$ of degree below $d-2$ (or zero), so each move has a unique representation. The factor $t^2$ will be needed for Split. The norm is bounded, but the coefficients need not be small.",
      "answer": "<p>Take $K=\\mathbb C^3$ with its standard basis, and let $t$ send $e_0$ to $\\omega e_1$ and $e_1$ to $\\omega e_2$, with a tiny weight $\\omega$. Then $t^2$ sends $e_0$ to $\\omega^2e_2$. To obtain a move of norm $1$ we must divide by $\\omega^2$:</p><div class=\"show\">$$A=\\omega^{-2}\\,t^2.$$</div><p>For $\\omega=\\frac1{100}$ the coefficient is already $10\\,000$. If we now replace $t$ by a slightly different operator in this formula, the error is multiplied by such a factor. For each block there is a number $L=L(t)\\ge1$, defined through the largest coefficients of its moves, that controls this. For operators $X$ and $Y$ of norm at most $1$, Estimates (1) give</p><div class=\"show\">$$\\|p(X)X^2-p(Y)Y^2\\|\\ \\le\\ 2L\\,\\|X-Y\\|.$$</div><p>The proof expands $X^k-Y^k$ as a telescoping sum. We have no useful bound for $L$, but it is finite, because the moves form a compact set. That is enough if we keep to an order: <span class=\"key\">first the block, then $L$, and only then the size of the next change.</span></p>",
      "layout": "stack"
    },
    {
      "key": "step",
      "page": 2,
      "from": 257,
      "to": 318,
      "label": "The step",
      "location": "§§2–3 · Lemma 3.2",
      "title": "Many copies, weakly coupled",
      "takeaway": "A nearby operator on many copies that reaches across and acts on both ends independently.",
      "intro": "Now take $D$ copies of $K$. A vector in $K^D$ is a list $v=(v_0,\\ldots,v_{D-1})$, and its places are called <i>slots</i>. Write $t\\otimes1$ for $t$ acting in every slot. Only the two end slots matter in the statement.",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"l32\">Lemma 3.2</button> <span class=\"name\">(The step)</span><b class=\"lead\">.</b> Let $(K,t)$ be a block of dimension $d$, $L=L(t)$, $\\tau\\gt0$ and $\\|t\\|+\\tau\\le1$. Then there are $D\\ge3$, an operator $S$ for which $(K^D,S)$ is again a block, and $\\mu\\gt0$ such that:</p><p>(a) <i>Close.</i> $\\|S-t\\otimes1\\|\\le\\tau$, and so $\\|S\\|\\le1$.</p><p>(b) <i>Reach.</i> If $\\|v\\|,\\|w\\|\\le2$ and $\\sqrt2\\,\\|v_0\\|,\\ \\sqrt2\\,\\|w_{D-1}\\|\\ge\\frac12$, then some $A\\in I_1(S)$ has $\\mathrm{Re}\\,\\langle Av,w\\rangle\\ge\\mu$.</p><p>(c) <i>Split.</i> For all $A_-,A_+\\in I_1(t)$ some $G\\in I_1(S)$ has $$\\|G-(A_-\\oplus0\\oplus\\cdots\\oplus A_+)\\|\\le24L\\tau.$$</p></div><p>The direct sum in (c) applies $A_-$ in the first slot, $A_+$ in the last and $0$ in between.</p><p>Why is this hard? The operator $t\\otimes1$ consists of $D$ separate chains. It never leaves a slot, so it cannot reach, and a polynomial in it does the same in every slot, so it cannot split. A change of size $\\tau$ has to cure both. The next five slides show how.</p>",
      "layout": "stack"
    },
    {
      "key": "multipliers",
      "page": 2,
      "from": 342,
      "to": 470,
      "label": "Multipliers",
      "location": "§3 · Lemma 3.1",
      "title": "Give the two ends opposite signs",
      "takeaway": "Signs −1 and 1 at the ends, tiny numbers between, and a product equal to 1 up to order d.",
      "intro": "Let $x:=t\\otimes1$. To tell the slots apart we add a second operator $y$. In slot $j$ it multiplies $t$ by a number $u_j$, and it also passes a little of each slot on to the next:",
      "formula": "(yv)_j:=u_j\\,t\\,v_j+\\tau\\,v_{j-1},\\quad v_{-1}:=0",
      "answer": "<p>The ends need opposite signs. The middle terms ensure that $y^D=0$.</p><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"l31\">Lemma 3.1</button> <span class=\"name\">(Multipliers)</span><b class=\"lead\">.</b> For $d\\ge1$ and $0\\lt\\tau\\le1$ there are $D\\ge2d+1$ and complex numbers with $u_0=-1$, $u_{D-1}=1$ and $|u_j|\\le\\tau$ otherwise, such that</p><div class=\"show\">$$\\prod_{j}(1-u_jz)\\equiv1\\pmod{z^d}.$$</div></div><p><i>Idea of the proof.</i> The ends alone give $(1+z)(1-z)=1-z^2$. Many tiny factors must undo this. Choose an integer $\\nu\\ge d\\tau^{-d}$ and expand the $\\nu$-th root $(1-z^2)^{-1/\\nu}=1+\\frac1\\nu z^2+\\cdots$. All coefficients after the first are at most $1/\\nu$. Cut the series off below degree $d$. Its $\\nu$-th power still undoes $1-z^2$ up to order $d$. Factor it as $\\prod_i(1-\\lambda_iz)$. Since its coefficients are tiny, so are the $\\lambda_i$. Use each of them $\\nu$ times, and fill up with zeros.</p>",
      "aside": {
        "after": "and fill up with zeros.",
        "ask": "What are the numbers for d = 3 and τ = ½?",
        "body": "Take $\\nu=24$. The series cut off below degree $3$ is $1+z^2/24$, so $\\lambda=\\pm i/\\sqrt{24}\\approx\\pm0.204\\,i$. The list is $-1$, then $24$ copies of each $\\lambda$, then five zeros, then $1$. So $D=55$."
      },
      "layout": "stack"
    },
    {
      "key": "shift",
      "page": 2,
      "from": 481,
      "to": 641,
      "label": "The twist collapses",
      "location": "§3 · Proof of Lemma 3.2",
      "title": "The twisted shift vanishes after <i>D</i> steps",
      "takeaway": "The cancelling multipliers turn a product that vanishes into the single power yᴰ.",
      "intro": "We begin the proof of Lemma 3.2 with the numbers $u_j$ just found. The operators $x$ and $y$ commute, since both $xy$ and $yx$ put $u_jt^2v_j+\\tau\\,tv_{j-1}$ into slot $j$. Also $x^d=0$, because $t^d=0$.",
      "answer": "<p><span class=\"key\">Claim: $y^D=0$.</span> To empty slot $i$, first subtract the part that stays there. In slot $j$,</p><div class=\"show\">$$\\big((y-u_ix)v\\big)_j=(u_j-u_i)\\,t\\,v_j+\\tau\\,v_{j-1}.$$</div><p>For $j=i$ the first term is gone. So if the slots before $i$ are empty, then $y-u_ix$ empties slot $i$ as well. Apply these operators for $i=0,1,\\ldots,D-1$ in turn. Then nothing is left, and so</p><div class=\"show\">$$\\begin{aligned}0&=\\prod_{i}(y-u_ix)\\\\&=y^D+f_1\\,x\\,y^{D-1}+f_2\\,x^2y^{D-2}+\\cdots.\\end{aligned}$$</div><p>Here $1+f_1z+f_2z^2+\\cdots$ is the product $\\prod_j(1-u_jz)$. By Lemma 3.1 the coefficients $f_1,\\ldots,f_{d-1}$ vanish. The remaining terms contain $x^d=0$. Only $y^D$ survives, so it is zero.<span class=\"qed\">$\\square$</span></p><p>The commuting operators $x$ and $y$ now give a grid with $d$ rows and $D$ columns.</p>",
      "layout": "stack"
    },
    {
      "key": "thread",
      "page": 2,
      "from": 643,
      "toPage": 3,
      "to": 105,
      "label": "One long chain",
      "location": "§3 · The operator S",
      "title": "Thread the grid into one chain",
      "takeaway": "A tiny jump from the foot of each column to the next head makes a single block.",
      "intro": "Write $[e]_0$ for $e$ in the first slot. The vectors $g_{ij}:=x^iy^j[e]_0$ with $i\\lt d$ and $j\\lt D$ form a basis. Powers of $x$ fill the first slot, then $y-u_jx$ carries slot $j$ onto the next. Here $d=3$. Each red jump contributes a factor $\\varepsilon$.",
      "answer": "<p>Let $R$ make the red jumps with weight one and vanish elsewhere. For small enough $\\varepsilon\\gt0$,</p><div class=\"show\">$$S:=x+\\varepsilon R,\\qquad \\|S-x\\|=\\varepsilon\\|R\\|\\le\\tau.$$</div><p>This proves (a). The chain from $g_{00}$ visits all $dD$ basis vectors up to scaling, then stops at zero. Thus $(K^D,S)$ is a block.</p><p>Each run of $d$ steps moves one column right with weight $\\varepsilon$, or gives zero in the last column. Thus</p><div class=\"show\">$$S^d=\\varepsilon y.$$</div><p>Since $S$ approximates $x$ and $S^d=\\varepsilon y$, <span class=\"key\">polynomials in $S$ can imitate both operators.</span></p>",
      "symbols": {
        "R": "Sends the foot of each column to the head of the next.",
        "S": "The new operator x + εR."
      },
      "layout": "stack"
    },
    {
      "key": "reach",
      "page": 3,
      "from": 107,
      "to": 228,
      "label": "Reach",
      "location": "§3 · Lemma 3.2 (a), (b)",
      "title": "The first slot starts high, the last lies low",
      "takeaway": "A vector visible in the first slot starts near the top of the chain, and the last slot lies at the bottom.",
      "intro": "For Reach we locate the two end slots on the chain. The identity $S^d=\\varepsilon y$ gives $S^{d^2}=\\varepsilon^dy^d$. In the first slot $y$ acts as $-t$, so $y^d$ leaves nothing there. In the last slot $y$ acts as $t$, so $y^d$ kills whatever is there.",
      "answer": "<p>So if $v_0\\ne0$, then $v$ is not in the range of $S^{d^2}$, and it starts within the first $d^2$ places. The last slot lies in $\\ker S^{d^2}$, the last $d^2$ places. Since $D\\ge2d+1$, these are far apart. By Fact (B) some polynomial $A_0$ in $S$, with a factor $S^2$, carries $v$ to the last slot of $w$ alone, and $\\langle A_0v,w\\rangle=\\|w_{D-1}\\|^2\\gt0$.</p><p>Divide $A_0$ by its norm to get a move. The best overlap $\\mathrm{Re}\\,\\langle Av,w\\rangle$ over all $A\\in I_1(S)$ is thus positive. It depends continuously on $v$ and $w$, and the pairs in (b) form a compact set. So it has a positive minimum $\\mu$, which proves (b).</p>",
      "aside": {
        "after": "which proves (b).",
        "ask": "What is μ in the very first step?",
        "body": "Start from $K=\\mathbb C$ and $t=0$, with $D=3$. Then $S$ leads from slot $0$ to slot $1$ to slot $2$ with a small weight. The best move is $S^2$, rescaled to norm $1$ and times a phase. It gives $\\mathrm{Re}\\,\\langle Av,w\\rangle=|v_0|\\,|w_2|$. Both factors are at least $1/(2\\sqrt2)$, so $\\mu=1/8$."
      },
      "layout": "stack"
    },
    {
      "key": "split",
      "page": 3,
      "from": 230,
      "to": 353,
      "label": "Split",
      "location": "§3 · Lemma 3.2 (c)",
      "title": "One polynomial can act on one end only",
      "takeaway": "The signs at the ends let a polynomial in S pick out a single end slot.",
      "intro": "For Split we are given two moves $A_\\pm=p_\\pm(t)\\,t^2$ on $K$. We want one polynomial in $S$ that nearly applies $A_-$ in the first slot and $A_+$ in the last. Let $E_-$ and $E_+$ be the projections onto these slots. Since $S$ is close to $x$, it is enough to imitate $x^2E_-$ and $x^2E_+$.",
      "answer": "<p>This is what the signs are for. Let $\\sigma:=E_+-E_-$, which is $-1$ on the first slot, $1$ on the last and $0$ between. Then $\\sigma^2\\pm\\sigma=2E_\\pm$. Now $y$ is nearly $x\\sigma$: they differ only by the tiny multipliers and the weak shift, so $\\|y-x\\sigma\\|\\le2\\tau$. Hence</p><div class=\"show\">$$W_\\pm:=\\tfrac12(y^2\\pm Sy)\\approx x^2E_\\pm,$$</div><p>with an error of at most $\\frac92\\tau$. And $W_\\pm$ is a polynomial in $S$, because $y=\\varepsilon^{-1}S^d$:</p><div class=\"show\">$$W_\\pm=\\tfrac12\\big(\\varepsilon^{-2}S^{2d}\\pm\\varepsilon^{-1}S^{d+1}\\big).$$</div><p>Now combine the two and set $G_0:=p_-(S)W_-+p_+(S)W_+$. By Estimates (1), replacing $S$ by $x$ in $p_\\pm$ costs at most $L\\tau$ each time. In total $G_0$ is within $12L\\tau$ of the operator we want. Its norm may slightly exceed $1$, so divide by $1+12L\\tau$. This at most doubles the error, which gives $24L\\tau$ and completes the proof of Lemma 3.2.<span class=\"qed\">$\\square$</span></p>",
      "layout": "stack"
    },
    {
      "key": "choose",
      "page": 3,
      "from": 393,
      "to": 523,
      "label": "The order of choices",
      "location": "§4 · The construction",
      "title": "Repeat, and choose each error last",
      "takeaway": "Each τ is chosen after all earlier margins, so later errors cannot use them up.",
      "intro": "Start with $K_0=\\mathbb C$, $T_0=0$ and $\\mu_0=1$, and apply Lemma 3.2 again and again. One step turns $(K_n,T_n)$ into a block $(K_{n+1},T_{n+1})$ made of many copies, with a new margin $\\mu_{n+1}$. Only the size $\\tau_{n+1}$ of the change is ours to choose.",
      "answer": "<p>When we choose it, the block $T_n$, its constant $L_n:=L(T_n)$ and the margins $\\mu_0,\\ldots,\\mu_n$ are all known. Splitting at this step will cost $24L_n\\tau_{n+1}$. So we take $\\tau_{n+1}\\le\\tau_n/2$, starting from $\\tau_0=1$, and so small that</p><div class=\"show\">$$\\gamma_{n+1}:=24L_n\\tau_{n+1}\\le2^{-n-3}\\min_{0\\le j\\le n}\\mu_j.$$</div><p>The norms never exceed $1$, because $\\tau_1+\\tau_2+\\cdots\\le1$. So Lemma 3.2 can always be applied again. And the cost of all splittings after step $n$ is a geometric series:</p><div class=\"show\">$$\\sum_{m\\gt n}\\gamma_m\\ \\le\\ \\frac{\\mu_n}4.$$</div><p>This is Estimate (2). However many steps follow, three quarters of the margin $\\mu_n$ remain.</p>",
      "aside": {
        "after": "three quarters of the margin $\\mu_n$ remain.",
        "ask": "How small are these numbers?",
        "body": "In the first step $L_0=1$, so $\\tau_1\\le1/192$, and $\\mu_1=1/8$. The chain $T_1$ has two weights of size at most $\\tau_1$, so $L_1\\ge192^2$, as in the example with $\\omega$. The second choice must satisfy $24L_1\\tau_2\\le1/128$. This puts $\\tau_2$ below $10^{-8}$."
      },
      "layout": "stack"
    },
    {
      "key": "limit",
      "page": 3,
      "from": 530,
      "to": 716,
      "label": "The operator T",
      "location": "§4 · (3) and (4)",
      "title": "Every old vector moves to both ends",
      "takeaway": "An old vector sits in both end slots of the next space, so it starts high and can be reached.",
      "intro": "Why do the tails disappear in the limit? The reason is the way in which each space sits inside the next. We place a vector $b$ of $K_n$ in both end slots of $K_{n+1}$:",
      "formula": "b\\ \\longmapsto\\ \\tfrac1{\\sqrt2}\\,(b,0,\\ldots,0,b)",
      "answer": "<p>If $b\\ne0$, the copy in the first slot puts it near the top of the new chain. The copy in the last slot lets it be reached. So even the lowest vector of the old chain, which generated only a line, can now be moved to overlap with every other old vector.</p><p>The union of $K_0\\subset K_1\\subset\\cdots$, completed, is a separable infinite-dimensional Hilbert space, so we may call it $\\ell^2$. A matrix $A$ on $K_n$ acts on all of it: let it act in every slot of $K_{n+1}$, in every slot of every slot of $K_{n+2}$, and so on. This gives an operator $\\hat A$ with the same norm. By (a), $\\hat T_{n+1}$ and $\\hat T_n$ differ by at most $\\tau_{n+1}$. So the limit exists:</p><div class=\"show\">$$\\begin{gathered}T:=\\lim_{n\\to\\infty}\\hat T_n,\\\\ \\|T\\|\\le1,\\qquad \\|T-\\hat T_n\\|\\le2\\tau_{n+1}.\\end{gathered}$$</div><p>This is Estimate (4), and $T$ is the operator of Theorem 1.1. Repeating $T_n$ in infinitely many copies avoids the compactness obstruction.</p>",
      "layout": "stack"
    },
    {
      "key": "setup",
      "page": 4,
      "from": 96,
      "to": 152,
      "label": "The setup",
      "location": "§5 · Proof of Theorem 1.1",
      "title": "Suppose that a subspace survived",
      "takeaway": "Reach applies to nearby vectors, but the margin may be smaller than the distance.",
      "intro": "The operator is built, and it remains to prove the theorem. Let $M$ be a closed invariant subspace of $T$ other than $\\{0\\}$ and $\\ell^2$. Take unit vectors $\\xi\\in M$ and $\\zeta\\perp M$. As we saw, it is enough to find a polynomial $q$ with $\\mathrm{Re}\\,\\langle q(T)\\xi,\\zeta\\rangle\\gt0$.",
      "answer": "<p>Let $P_m$ be the orthogonal projection onto $K_m$. The spaces fill $\\ell^2$, so for some $n$ the vectors $a:=P_{n-1}\\xi$ and $b:=P_{n-1}\\zeta$ are within $\\frac18$ of $\\xi$ and $\\zeta$. In $K_n$ each of them has the same copy in both end slots, so Reach applies to them. With $\\mu:=\\mu_n$, some move $A$ on $K_n$ has</p><div class=\"show\">$$\\mathrm{Re}\\,\\langle Aa,b\\rangle\\ \\ge\\ \\mu.$$</div><p>Are we done? No. The vector $\\xi$ differs from $a$ by up to $\\frac18$, and $\\mu$ may be far smaller than that, so the error could swallow the gain. A larger $n$ does not help, since it changes $\\mu_n$ as well.</p><p>So we keep $n$ fixed and go to a much higher level $N$. There $v:=P_N\\xi$ and $w:=P_N\\zeta$ are as close to $\\xi$ and $\\zeta$ as we like. The space $K_N$ consists of many copies of $K_n$. <span class=\"key\">In each copy we may choose a different move, made for the part of $v$ and $w$ that we see there.</span></p>",
      "layout": "stack"
    },
    {
      "key": "fibers",
      "page": 4,
      "from": 154,
      "to": 248,
      "label": "Fibers",
      "location": "§5 · Fibers",
      "title": "At least half the branches satisfy Reach",
      "takeaway": "An average over branches keeps at least half of the margin μ.",
      "intro": "To descend from $K_N$ to $K_n$, take the first or last slot at each level and multiply by $\\sqrt2$. The choices form a string $s$ of $N-n$ signs, which we call a branch. Write $V^sv\\in K_n$ for what we read along it.",
      "answer": "<p>An old vector has the same copy in both end slots, so $V^sa=a$ on every branch. For other vectors, the mean over all branches satisfies $\\mathbb E_s\\|V^su\\|^2\\le\\|u\\|^2$, which follows from Estimate (3). Apply this to $u=v-a$, which has norm at most $\\frac18$:</p><div class=\"show\">$$\\mathbb E_s\\,\\|V^sv-a\\|^2\\ \\le\\ \\tfrac1{64}.$$</div><p>So $V^sv$ is at distance $\\frac14$ or more from $a$ on at most a quarter of the branches, by Chebyshev’s inequality. The same holds for $w$ and $b$. On the other branches, at least half of them, $V^sv$ and $V^sw$ are so close to $a$ and $b$ that they are visible in both end slots of $K_n$. Then Reach gives a move $A_s$ with</p><div class=\"show\">$$\\mathrm{Re}\\,\\langle A_s\\,V^sv,\\,V^sw\\rangle\\ \\ge\\ \\mu.$$</div><p>On the bad branches put $A_s:=0$. Now average all these moves and let $C:=\\mathbb E_s\\,(V^s)^*A_sV^s$. This operator on $K_N$ satisfies $\\mathrm{Re}\\,\\langle Cv,w\\rangle\\ge\\mu/2$. The margin no longer depends on $N$. But $C$ was put together from many different moves. Is it a polynomial in $T_N$?</p>",
      "layout": "stack"
    },
    {
      "key": "splitting",
      "page": 4,
      "from": 250,
      "to": 329,
      "label": "Splitting",
      "location": "§5 · Splitting",
      "title": "Split merges the branches level by level",
      "takeaway": "Repeated use of Split turns the average into a single move on the big space.",
      "intro": "For $N=n+1$ the factors $\\sqrt2$ cancel the averaging factor $1/2$, so $C=A_-\\oplus0\\oplus\\cdots\\oplus0\\oplus A_+$. Split approximates $C$ by one move. For $N=n+2$, pair the moves by their last sign. Split gives $B_-$ and $B_+$, then $A$.",
      "answer": "<p>The first two merges cost at most $\\gamma_{n+1}$ <i>together</i> because they act in separate slots. The last merge costs at most $\\gamma_{n+2}$.</p><p><span class=\"key\">Claim: for every $N\\ge n$ there is a move $A\\in I_1(T_N)$ with</span></p><div class=\"show\">$$\\|A-C\\|\\ \\le\\ \\gamma_{n+1}+\\gamma_{n+2}+\\cdots+\\gamma_N.$$</div><p><i>Proof.</i> For $N=n$ take $A:=C$. Otherwise group the branches by their top slot. Then $C=C_-\\oplus0\\oplus\\cdots\\oplus0\\oplus C_+$. By induction the two averages on $K_{N-1}$ are each within $\\gamma_{n+1}+\\cdots+\\gamma_{N-1}$ of a move. The direct sum takes the larger error. Now Split merges the two moves into one, at a further cost of $\\gamma_N$.<span class=\"qed\">$\\square$</span></p><p>By Estimate (2) the sum is at most $\\mu/4$, for every $N$.</p>",
      "layout": "stack"
    },
    {
      "key": "contradiction",
      "page": 4,
      "from": 331,
      "to": 415,
      "label": "The contradiction",
      "location": "§5 · Limit",
      "title": "A polynomial in <i>T</i> sees the overlap",
      "takeaway": "A quarter of the margin survives, so ξ and ζ cannot be separated by an invariant subspace.",
      "intro": "We now have a single move $A$ on $K_N$ with $\\mathrm{Re}\\,\\langle Av,w\\rangle\\ge\\mu/2-(\\gamma_{n+1}+\\cdots+\\gamma_N)$. It is a polynomial in $T_N$, say $A=q(T_N)$. It remains to pass from $T_N$ to $T$, and from $v,w$ to $\\xi,\\zeta$.",
      "answer": "<p>The coefficients of $q$ may be enormous, but $L_N$ controls them, and $\\tau_{N+1}$ was chosen after $L_N$. So Estimates (1) and Estimate (4) give</p><div class=\"show\">$$\\|q(T)-q(\\hat T_N)\\|\\le2L_N\\cdot2\\tau_{N+1}\\le\\gamma_{N+1}.$$</div><p>Replacing $v,w$ by $\\xi,\\zeta$ costs at most $\\delta_N:=\\|\\xi-v\\|+\\|\\zeta-w\\|$, which tends to $0$. All the $\\gamma$’s together are at most $\\mu/4$, so for large $N$</p><div class=\"show\">$$\\mathrm{Re}\\,\\langle q(T)\\xi,\\zeta\\rangle\\ \\ge\\ \\frac\\mu2-\\frac\\mu4-\\delta_N\\ \\gt\\ 0.$$</div><p>But $q(T)\\xi$ lies in $M$ and $\\zeta\\perp M$, so this number is zero. The contradiction proves Theorem 1.1.<span class=\"qed\">$\\square$</span></p><p>To sum up, every finite stage is a chain with tails. Each step places the old vectors at both ends of a longer chain, where one can reach the other with a margin. Split makes this margin available to all vectors of $\\ell^2$, and the order of choices protects it in the limit.</p>",
      "layout": "stack"
    },
    {
      "key": "context",
      "page": 4,
      "from": 451,
      "toPage": 5,
      "to": 320,
      "label": "Context",
      "location": "§§6–7 · Formalization and related work",
      "title": "The Lean proof and the earlier construction",
      "takeaway": "The paper reports a Lean 4 proof and credits an earlier block construction.",
      "intro": "In 2023, Enflo and Neville separately announced the opposite conclusion [4, 8].",
      "answer": "<p>The paper reports that its proof has been formalized in Lean 4 [5] with the library Mathlib [7]. The formal proof follows the text item by item. The main difference is that $T$ is obtained from the matrices $T_n$ extended by zero, as a limit on each vector and not in norm. According to the paper, nothing is left unproved, only Lean’s three standard axioms are used, and two external checkers accepted the main theorems.</p><p>The construction draws on OpenAI’s October 2026 work on hyperinvariant subspaces, summarized by Xie [9, 13]. There, too, the invariant subspaces of each block form a chain. But the blocks are kept apart by projections that commute with the operator. The range of such a projection is an invariant subspace, so this cannot work here. The new idea is to couple the copies weakly, and still let polynomials act on them almost independently.</p><p>The author of the paper is Claude. Its usage statement says that an internal research model produced the proof on 14 November 2026, and that researchers at Anthropic read and confirmed the argument.</p>",
      "layout": "stack"
    }
  ],
  "results": [
    {
      "id": "t11",
      "label": "Theorem 1.1",
      "name": "No invariant subspace",
      "page": 1,
      "formal": "There is a bounded operator $T$ on $\\ell^2$ whose only closed invariant subspaces are $\\{0\\}$ and $\\ell^2$.",
      "plain": "The invariant subspace problem on Hilbert space has a negative answer.",
      "from": 477,
      "to": 501,
      "uses": [
        "e1",
        "l32",
        "e2",
        "e3",
        "e4"
      ]
    },
    {
      "id": "blk",
      "label": "Definition of a block",
      "name": "Block",
      "page": 2,
      "formal": "A block $(K,t)$ is a Hilbert space $K$ of dimension $d\\ge1$ with an operator $t$, $t^d=0$, and a vector $e$ such that $e,te,\\dots,t^{d-1}e$ is a basis.",
      "plain": "A finite space on which the operator is one chain.",
      "from": 77,
      "to": 104
    },
    {
      "id": "fb",
      "label": "Fact (B)",
      "name": "Chains in a block",
      "page": 2,
      "formal": "If $v\\ne0$ equals $t^kp(t)e$ with $p(0)\\ne0$, then $v\\in\\mathrm{ran}\\,t^m$ exactly when $m\\le k$, and\n@\\mathbb C[t]v=\\mathrm{ran}\\,t^k.\nAlso $\\mathrm{ran}\\,t^k=\\ker t^{d-k}$.",
      "plain": "A vector generates the whole tail of the chain from its first component on.",
      "from": 91,
      "to": 144,
      "terms": [
        "blk"
      ]
    },
    {
      "id": "e1",
      "label": "Estimates (1)",
      "name": "Polynomial estimates",
      "page": 2,
      "formal": "For $A\\in I_1(t)$, contractions $X,Y$ and $L=L(t)$: $\\|p_A(X)\\|\\le L$, $\\|p_A(X)-p_A(Y)\\|\\le L\\|X-Y\\|$, and\n@\\|p_A(X)X^2-p_A(Y)Y^2\\|\\le2L\\|X-Y\\|.",
      "plain": "The polynomial of an allowed move changes little when its argument changes little.",
      "from": 185,
      "to": 255,
      "terms": [
        "blk"
      ]
    },
    {
      "id": "l31",
      "label": "Lemma 3.1",
      "name": "Multipliers",
      "page": 2,
      "formal": "For $d\\ge1$ and $\\tau\\in(0,1]$ there are $D\\ge2d+1$ and complex numbers with $u_0=-1$, $u_{D-1}=1$, $|u_j|\\le\\tau$ otherwise, and\n@\\prod_j(1-u_jz)\\equiv1\\pmod{z^d}.",
      "plain": "Two opposite signs at the ends and tiny numbers between, cancelling up to order d.",
      "from": 342,
      "to": 373
    },
    {
      "id": "l32",
      "label": "Lemma 3.2",
      "name": "The step",
      "page": 2,
      "formal": "Let $(K,t)$ be a block of dimension $d$, $L=L(t)$, $\\tau\\gt0$ and $\\|t\\|+\\tau\\le1$. There are $D\\ge3$, a block $(K^D,S)$ and $\\mu\\gt0$ such that: <br>(a) $\\|S-t\\otimes1\\|\\le\\tau$, hence $\\|S\\|\\le1$; <br>(b) if $\\|v\\|,\\|w\\|\\le2$ and $\\|V^-v\\|,\\|V^+w\\|\\ge\\tfrac12$, some $A\\in I_1(S)$ has $\\mathrm{Re}\\,\\langle Av,w\\rangle\\ge\\mu$; <br>(c) for $A_\\pm\\in I_1(t)$ some $G\\in I_1(S)$ has\n@\\|G-A_-\\oplus0\\oplus\\cdots\\oplus0\\oplus A_+\\|\\le24L\\tau.",
      "plain": "A block can be copied and perturbed so that it reaches from one end to the other and controls both ends separately.",
      "from": 481,
      "to": 549,
      "uses": [
        "fb",
        "e1",
        "l31"
      ],
      "terms": [
        "blk"
      ]
    },
    {
      "id": "e2",
      "label": "Estimate (2)",
      "name": "Summed errors",
      "page": 3,
      "formal": "With $\\gamma_m=24L_{m-1}\\tau_m$, for every $n$\n@\\sum_{m\\gt n}\\gamma_m\\le\\mu_n/4.",
      "plain": "All later errors together are a quarter of an earlier margin at most.",
      "from": 490,
      "to": 523
    },
    {
      "id": "e3",
      "label": "Estimate (3)",
      "name": "Reading the end slots",
      "page": 3,
      "formal": "For $b\\in K_{m-1}$ one has $V^\\pm_mb=b$, and for $v\\in K_m$\n@\\tfrac12\\sum_\\pm\\|V^\\pm_mv\\|^2\\le\\|v\\|^2.",
      "plain": "The end slots return old vectors exactly and do not lengthen others on average.",
      "from": 541,
      "to": 580
    },
    {
      "id": "e4",
      "label": "Estimate (4)",
      "name": "The limit operator",
      "page": 3,
      "formal": "The limit $T=\\lim\\hat T_n$ exists in norm, $\\|T\\|\\le1$ and\n@\\|T-\\hat T_n\\|\\le2\\tau_{n+1}.",
      "plain": "The finite operators converge quickly to T.",
      "from": 664,
      "to": 716,
      "uses": [
        "l32"
      ]
    }
  ],
  "definitions": {
    "Hilbert space": "A complete vector space with an inner product.",
    "bounded operator|bounded": "A linear map T with ‖Tx‖ ≤ C‖x‖ for some constant C. The least such C is its norm ‖T‖.",
    "contraction|contractions": "An operator of norm at most 1.",
    "invariant subspace|invariant subspaces": "A closed subspace that the operator maps into itself. {0} and the whole space are the trivial ones.",
    "hyperinvariant": "Invariant under every operator that commutes with T.",
    "nilpotent": "Some power of the operator is zero.",
    "cyclic vector": "A vector whose images under the powers of the operator span the space.",
    "block|blocks": "A finite-dimensional Hilbert space with a nilpotent operator and a cyclic vector.",
    "slot|slots": "One of the D copies in an orthogonal sum of copies of a block.",
    "compact": "In finite dimensions, a set that is closed and bounded."
  },
  "symbols": {
    "τ": "The size of the perturbation in one step.",
    "μ": "The margin by which Reach succeeds.",
    "ε": "The small weight of the jump between columns.",
    "ξ": "A unit vector in the invariant subspace M.",
    "ζ": "A unit vector orthogonal to M.",
    "γ": "The error bound 24Lτ of one Split.",
    "ρ": "The errors of all Splits from level n to N.",
    "δ": "The error from truncating ξ and ζ.",
    "ν": "How many times each small multiplier is repeated."
  },
  "references": [
    {
      "a": "S. A. Argyros and R. G. Haydon",
      "t": "A hereditarily indecomposable L∞-space that solves the scalar-plus-compact problem",
      "v": "Acta Math. 206 (2011), 1–54",
      "role": "Cited for a Banach space on which every bounded operator has an invariant subspace. The paper labels it AH11; this folio numbers works in the order of the paper’s list."
    },
    {
      "a": "I. Chalendar and J. R. Partington",
      "t": "Modern approaches to the invariant-subspace problem",
      "v": "Cambridge Tracts in Mathematics 188, Cambridge University Press, 2011",
      "role": "History of the problem and classes of operators with invariant subspaces."
    },
    {
      "a": "P. Enflo",
      "t": "On the invariant subspace problem for Banach spaces",
      "v": "Acta Math. 158 (1987), 213–313",
      "role": "An operator on a Banach space without non-trivial invariant subspaces."
    },
    {
      "a": "P. H. Enflo",
      "t": "On the invariant subspace problem in Hilbert spaces",
      "v": "preprint, 2023",
      "role": "Announced a positive solution on Hilbert space, the opposite of Theorem 1.1.",
      "arxiv": "2305.15442"
    },
    {
      "a": "L. de Moura and S. Ullrich",
      "t": "The Lean 4 theorem prover and programming language",
      "v": "Automated Deduction – CADE 28, Lecture Notes in Comput. Sci. 12699, Springer, 2021, 625–635",
      "role": "The proof assistant used for the formalization."
    },
    {
      "a": "V. I. Lomonosov",
      "t": "Invariant subspaces of the family of operators that commute with a completely continuous operator",
      "v": "Funkcional. Anal. i Priložen. 7 (1973), no. 3, 55–56",
      "role": "Hyperinvariant subspaces for non-scalar operators commuting with a nonzero compact operator."
    },
    {
      "a": "The mathlib Community",
      "t": "The Lean mathematical library",
      "v": "Proceedings of CPP 2020, ACM, 2020, 367–381",
      "role": "The library underlying the formalization."
    },
    {
      "a": "C. W. Neville",
      "t": "A proof of the invariant subspace conjecture for separable Hilbert spaces",
      "v": "preprint, 2023",
      "role": "Announced a positive solution on Hilbert space, the opposite of Theorem 1.1.",
      "arxiv": "2307.08176"
    },
    {
      "a": "OpenAI",
      "t": "Backward intertwiners and a transitive commutant",
      "v": "AI-generated manuscript, 27 September 2026, github.com/openai/math",
      "role": "The block construction that inspired this one."
    },
    {
      "a": "C. J. Read",
      "t": "A solution to the invariant subspace problem",
      "v": "Bull. London Math. Soc. 16 (1984), 337–401",
      "role": "A counterexample on a Banach space."
    },
    {
      "a": "C. J. Read",
      "t": "A solution to the invariant subspace problem on the space ℓ1",
      "v": "Bull. London Math. Soc. 17 (1985), 305–317",
      "role": "A counterexample on ℓ¹."
    },
    {
      "a": "H. Radjavi and P. Rosenthal",
      "t": "Invariant subspaces",
      "v": "2nd ed., Dover, Mineola, NY, 2003",
      "role": "History of the problem and positive results."
    },
    {
      "a": "Y. Xie",
      "t": "What the machine invented: mining new mathematical instruments from OpenAI’s October 2026 release of AI-generated mathematics",
      "v": "preprint, 2026",
      "role": "Its §9.4.3 summarizes the construction through which Claude met the idea.",
      "arxiv": "2610.17090"
    }
  ],
  "links": [
    [
      1,
      378.3,
      345.8,
      27.7,
      10.9,
      3
    ],
    [
      1,
      464.7,
      345.8,
      29.2,
      10.9,
      10
    ],
    [
      1,
      500.5,
      345.8,
      29.2,
      10.9,
      11
    ],
    [
      1,
      386.0,
      371.7,
      27.3,
      10.9,
      1
    ],
    [
      1,
      335.2,
      384.7,
      32.3,
      10.9,
      6
    ],
    [
      1,
      503.6,
      410.6,
      26.2,
      10.9,
      2
    ],
    [
      1,
      471.2,
      410.6,
      27.0,
      10.9,
      12
    ],
    [
      4,
      314.1,
      451.5,
      23.2,
      10.9,
      5
    ],
    [
      4,
      490.9,
      451.5,
      37.9,
      10.9,
      7
    ],
    [
      5,
      309.9,
      151.0,
      27.0,
      10.9,
      13
    ],
    [
      5,
      155.8,
      163.9,
      31.2,
      10.9,
      9
    ],
    [
      5,
      284.9,
      163.9,
      27.0,
      10.9,
      13
    ],
    [
      5,
      247.3,
      228.7,
      27.7,
      10.9,
      4
    ],
    [
      5,
      342.3,
      228.7,
      29.7,
      10.9,
      8
    ]
  ],
  "heights": [
    0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0
  ]
};
