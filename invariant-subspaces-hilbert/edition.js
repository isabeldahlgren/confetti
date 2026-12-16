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
        "title": "A chain keeps its tails.",
        "text": "Let $S$ be nilpotent with a cyclic vector $e$, so that $e, Se, S^2e,\\dots$ run down a chain to $0$. From any point onward, the chain spans a subspace that $S$ never leaves. Can a bounded operator on Hilbert space, built as a limit of such chains, have no closed invariant subspace but $\\{0\\}$ and the whole space?",
        "cue": "Scroll or swipe to continue"
      },
      {
        "title": "Couple the copies, barely.",
        "text": "Take many copies of the space and thread one longer chain through them: down each column of a grid and then, with a tiny weight $\\varepsilon$, on to the top of the next. The new operator $S$ stays close to the old one in every copy. Yet polynomials in $S$ can now carry the first copy to the last, and act almost independently on the two.",
        "cue": "Scroll or swipe to continue"
      },
      {
        "title": "In the limit, nothing survives.",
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
      "The problem"
    ],
    [
      3,
      "Blocks"
    ],
    [
      6,
      "The step"
    ],
    [
      13,
      "The tower"
    ],
    [
      15,
      "The contradiction"
    ],
    [
      19,
      "Context"
    ]
  ],
  "scenes": [
    {
      "key": "problem",
      "page": 1,
      "from": 320,
      "to": 447,
      "label": "The question",
      "location": "§1 · The problem",
      "title": "What must every operator leave in place?",
      "takeaway": "On Hilbert space the question had remained open.",
      "intro": "A <i>Hilbert space</i> is a complete space with an inner product, such as $\\ell^2$, the square-summable complex sequences. A linear map $T$ on it is <i>bounded</i> if $\\|Tx\\|\\le C\\|x\\|$ for a constant $C$, and the least such $C$ is its norm $\\|T\\|$. A closed subspace $M$ is <i>invariant</i> if $TM\\subseteq M$. The subspaces $\\{0\\}$ and the whole space always are.",
      "answer": "The <i>invariant subspace problem</i> asks whether every bounded operator on a separable infinite-dimensional complex Hilbert space has another one. For matrices of size at least two the answer is yes, since an eigenvector spans an invariant line. On Banach spaces, which need no inner product, the answer is no: Enflo and Read built operators without invariant subspaces [3, 10, 11], while on the space of Argyros and Haydon every operator has one [1]. Lomonosov's theorem gives one for every non-scalar operator commuting with a nonzero compact operator [6]. On Hilbert space the problem remained open [2, 12].",
      "aside": {
        "after": "On Hilbert space the problem remained open [2, 12].",
        "ask": "Does the shift on ℓ² have invariant subspaces?",
        "body": "The shift sends $(a_0,a_1,\\dots)$ to $(0,a_0,a_1,\\dots)$. It has no eigenvector at all. Still, the sequences with $a_0=0$ form a closed subspace that it maps into itself.",
        "toy": true
      }
    },
    {
      "key": "theorem",
      "page": 1,
      "from": 477,
      "to": 547,
      "label": "The theorem",
      "location": "§1.1 · Theorem 1.1",
      "title": "An operator that leaves nothing in place",
      "takeaway": "Some bounded operator on ℓ² has only the trivial invariant subspaces.",
      "intro": "The paper answers the question in the negative.",
      "answer": "Here $\\ell^2=\\ell^2(\\mathbb N,\\mathbb C)$, and the operator has $\\|T\\|\\le1$. It is a limit of <i>nilpotent</i> matrices $T_n$, those with a vanishing power, on growing spaces $K_0\\subset K_1\\subset\\cdots$. Each step copies the space many times and perturbs the operator very slightly. Two properties of the step, called <i>Reach</i> and <i>Split</i>, later show that any nonzero vector can be moved by polynomials in $T$ to overlap with any other. The theorem also has a formal proof in Lean.",
      "layout": "theorem",
      "result": "t11"
    },
    {
      "key": "block",
      "page": 2,
      "from": 77,
      "to": 144,
      "label": "Blocks",
      "location": "§2 · Fact (B)",
      "title": "A block is a single chain",
      "takeaway": "In a block the invariant subspaces are exactly the tails of the chain.",
      "intro": "The building unit is a <i>block</i> $(K,t)$: a Hilbert space $K$ of finite dimension $d$, an operator $t$ with $t^d=0$, and a <i>cyclic vector</i> $e$, meaning that $e,te,\\dots,t^{d-1}e$ is a basis. The basis need not be orthogonal. So $t$ moves each basis vector one place down a chain, and the last one to $0$.",
      "answer": "The range of $t^k$ is the tail $\\mathrm{span}\\{t^je : j\\ge k\\}$, and it equals $\\ker t^{d-k}$. Every $v\\ne0$ can be written $t^kp(t)e$ with $p(0)\\ne0$, where $t^ke$ is the first basis vector that $v$ uses. Such a $p(t)$ is $p(0)$ times $1$ minus a nilpotent operator, hence invertible. Writing $\\mathbb C[t]$ for the polynomials in $t$, we get Fact (B): $v$ lies in $\\mathrm{ran}\\,t^m$ exactly when $m\\le k$, and $$\\mathbb C[t]v=\\mathrm{ran}\\,t^k.$$ The higher up a vector starts, the more it generates.",
      "aside": {
        "after": "The higher up a vector starts, the more it generates.",
        "ask": "What does a single vector generate when d = 3?",
        "body": "Take $v=te+2t^2e=t(1+2t)e$, so $k=1$. Then $tv=t^2e$, and $v,tv$ span $\\{te,t^2e\\}=\\mathrm{ran}\\,t$. Only the top of the chain, $e$, is out of reach.",
        "toy": true
      }
    },
    {
      "key": "ball",
      "page": 2,
      "from": 145,
      "to": 255,
      "label": "The ball",
      "location": "§2 · Estimates (1)",
      "title": "The moves we are allowed to make",
      "takeaway": "Polynomials in t of norm at most one behave stably under small changes of t.",
      "intro": "Let $I(t):=t^2\\,\\mathbb C[t]$ be the polynomials in $t$ with no constant or linear term, and let $I_1(t)$ be those of operator norm at most $1$. These are the moves used in the final argument. A <i>contraction</i> is an operator of norm at most $1$.",
      "answer": "Each $A\\in I(t)$ is uniquely $p_A(t)\\,t^2$ with $p_A(z)=\\sum_{i\\lt d-2}c_iz^i$. Measure its coefficients by $\\sum(i+1)|c_i|$, and let $L(t)$ be the larger of $1$ and the maximum of this over $I_1(t)$. The maximum is finite because the ball is compact, but $L(t)$ can be enormous. The point of $L$ is that the same polynomial may now be applied to other contractions $X$ and $Y$: by telescoping $X^k-Y^k$, its values move by at most a multiple $L$ or $2L$ of $\\|X-Y\\|$. These are the estimates (1).",
      "result": "e1",
      "layout": "theorem"
    },
    {
      "key": "slots",
      "page": 2,
      "from": 256,
      "to": 315,
      "label": "Slots",
      "location": "§2 · Copies of a block",
      "title": "Many copies, numbered as slots",
      "takeaway": "The next space is D copies of the old one, and the two end copies play special roles.",
      "intro": "The next space is the orthogonal sum $K^D$ of $D\\ge3$ copies of $K$. A vector is a list $v=(v_0,\\dots,v_{D-1})$, and the $j$-th position is called <i>slot</i> $j$. Write $[b]_j$ for the vector with $b$ in slot $j$ and zero elsewhere, and $t\\otimes1$ for $t$ acting in every slot.",
      "answer": "Only the first and last slots will be read off. Set $V^-v:=\\sqrt2\\,v_0$ and $V^+v:=\\sqrt2\\,v_{D-1}$, and let $E_-,E_+$ be the projections onto those two slots. For operators $A_-,A_+$ on $K$, the operator $$A_-\\oplus0\\oplus\\cdots\\oplus0\\oplus A_+$$ applies $A_-$ in the first slot, $A_+$ in the last, and nothing in between. The goal of the next few pages is to build an operator on $K^D$ whose polynomials imitate any such choice."
    },
    {
      "key": "multipliers",
      "page": 2,
      "from": 322,
      "to": 470,
      "label": "Multipliers",
      "location": "§3 · Lemma 3.1",
      "title": "Choose D numbers that cancel to 1",
      "takeaway": "End values −1 and 1, small values between, and a product equal to 1 up to order d.",
      "intro": "Each slot will get a number $u_j$ that scales $t$ there. The two ends need opposite signs, the others must be tiny, and yet their combined effect must disappear.",
      "answer": "For the proof, fix an integer $\\nu\\ge d\\tau^{-d}$. The coefficients of $(1-w)^{-1/\\nu}$ after the first lie in $(0,1/\\nu]$. So the truncation $g$ of $(1-z^2)^{-1/\\nu}$ below degree $d$ has small coefficients and satisfies $(1-z^2)g^\\nu\\equiv1$. Factor $g=\\prod_{i\\lt d}(1-\\lambda_iz)$; small coefficients force $|\\lambda_i|\\le\\tau$. Now take $u_0=-1$, then $\\nu$ copies of each $\\lambda_i$, then $2d-1$ zeros, then $u_{D-1}=1$. The product is $(1+z)(1-z)g^\\nu=(1-z^2)g^\\nu$, and $D=\\nu(d-1)+2d+1$.",
      "result": "l31",
      "layout": "theorem",
      "aside": {
        "after": "and $D=\\nu(d-1)+2d+1$.",
        "ask": "What are the multipliers for d = 3 and τ = ½?",
        "body": "We may take $\\nu=24$. Then $g=1+z^2/24$, so $\\lambda=\\pm i/\\sqrt{24}\\approx\\pm0.204\\,i$. The list is $-1$, then $24$ copies of each, then five zeros, then $1$, so $D=55$.",
        "toy": true
      }
    },
    {
      "key": "step",
      "page": 2,
      "from": 481,
      "to": 549,
      "label": "The step",
      "location": "§3 · Lemma 3.2",
      "title": "One step, three promises",
      "takeaway": "A nearby operator on many copies that can reach across and act on each end separately.",
      "intro": "This lemma does all the work. It turns a block into a much larger one.",
      "answer": "<i>Stay close</i> (a) lets the operators of successive steps converge. <i>Reach</i> (b) says that if $v$ is visibly present in the first slot and $w$ in the last, then some allowed move $A$ carries $v$ towards $w$, with a margin $\\mu\\gt0$ that does not depend on $v$ or $w$. <i>Split</i> (c) says that two unrelated old moves, one for each end slot, can be performed at once by a single new move, up to an error that $\\tau$ controls. The proof builds $S$ and then checks the three claims in turn.",
      "result": "l32",
      "layout": "theorem"
    },
    {
      "key": "shift",
      "page": 2,
      "from": 556,
      "to": 633,
      "label": "The weighted shift",
      "location": "§3 · Proof of Lemma 3.2",
      "title": "A second operator that shifts the slots",
      "takeaway": "A shift twisted by the multipliers commutes with x and collapses to yᴰ.",
      "intro": "Take $D$ and $u_j$ from Lemma 3.1, put $Q:=dD$, and let $x:=t\\otimes1$. Next define $y$, which multiplies by $u_jt$ inside slot $j$ and passes a little of slot $j-1$ forward: $$(yv)_j:=u_j\\,t\\,v_j+\\tau v_{j-1},\\qquad v_{-1}:=0.$$",
      "answer": "Both $xy$ and $yx$ give slot $j$ the value $u_jt^2v_j+\\tau tv_{j-1}$, so $x$ and $y$ commute. Also $x^d=0$. The operator $y-u_ix$ removes the diagonal term in slot $i$, so it pushes vectors supported from slot $i$ onwards one slot further. Applying all $D$ of them empties every slot: $\\prod_i(y-u_ix)=0$. Expanding, the coefficients are those of $\\prod_j(1-u_jz)$, which is $1$ up to order $d$. Since $x^d=0$, only the leading term survives, and therefore $y^D=0$."
    },
    {
      "key": "thread",
      "page": 2,
      "from": 637,
      "to": 715,
      "label": "One chain",
      "location": "§3 · The operator S",
      "title": "Thread the grid into one chain",
      "takeaway": "A tiny jump from the foot of each column to the next turns the grid into a single block.",
      "intro": "Start from $[e]_0$, the cyclic vector in the first slot, and set $g_{ij}:=x^iy^j[e]_0$ for $i\\lt d$ and $j\\lt D$. These $Q=dD$ vectors form a basis of $K^D$: their span contains slot $0$, and applying $y-u_jx$ to slot $j$ produces $\\tau$ times the next slot. Picture them as a grid with $d$ rows and $D$ columns, on which $x$ steps down and $y$ steps right.",
      "answer": "The operator $x$ alone has $D$ separate chains, one per column. Let $R$ send the foot $g_{d-1,j}$ of a column to the head $g_{0,j+1}$ of the next, and every other $g_{ij}$ to $0$. Then choose $\\varepsilon\\gt0$ with $\\varepsilon\\|R\\|\\le\\tau$ and put $$S:=x+\\varepsilon R.$$ Now $S$ runs through all $Q$ vectors in turn, $S^{i+dj}[e]_0=\\varepsilon^jg_{ij}$, and $S^Q=0$. So $(K^D,S)$ is again a block. Moreover $S^d=\\varepsilon y$: after $d$ steps one has moved exactly one column to the right.",
      "symbols": {
        "R": "Sends the foot of each column to the head of the next.",
        "S": "The new operator x + εR."
      }
    },
    {
      "key": "reach",
      "page": 3,
      "from": 108,
      "to": 230,
      "label": "Reach",
      "location": "§3 · Lemma 3.2 (a), (b)",
      "title": "From the first slot to the last",
      "takeaway": "A vector in the first slot starts high on the chain, and the last slot lies at the bottom.",
      "intro": "Property (a) is immediate: $\\|S-x\\|=\\varepsilon\\|R\\|\\le\\tau$. For Reach, look at $S^{d^2}=\\varepsilon^dy^d$. Its range vanishes in slot $0$, because there $y$ acts as $-t$ and $t^d=0$. It kills slot $D-1$, because there $y$ acts as $t$ with nothing further to shift into.",
      "answer": "So a $v$ with $v_0\\ne0$ is not in $\\mathrm{ran}\\,S^{d^2}$: it starts within the first $d^2$ places of the chain. Slot $D-1$ lies in $\\ker S^{d^2}=\\mathrm{ran}\\,S^{Q-d^2}$, the last $d^2$ places. By Fact (B), polynomials in $S$ without constant or linear term carry $v$ to anything sufficiently far below, so some $A_0\\in I(S)$ has $A_0v=[w_{D-1}]_{D-1}$, and $\\langle A_0v,w\\rangle=\\|w_{D-1}\\|^2\\gt0$. Hence $\\varphi(v,w):=\\max_{A\\in I_1(S)}\\mathrm{Re}\\,\\langle Av,w\\rangle$ is positive. It is continuous and the pairs in (b) form a compact set, so it has a positive minimum $\\mu$. No formula for $\\mu$ is needed.",
      "aside": {
        "after": "No formula for $\\mu$ is needed.",
        "ask": "What is μ in the very first step?",
        "body": "Start from $K=\\mathbb C$ and $t=0$, so $d=1$ and we take $D=3$. Then $S$ sends slot $0$ to $1$ to $2$ with a small weight, and the best move is $S^2$ rescaled to norm $1$, times a phase. It gives $\\mathrm{Re}\\,\\langle Av,w\\rangle=|v_0|\\,|w_2|$. Both factors are at least $1/(2\\sqrt2)$, so $\\mu=1/8$.",
        "toy": true
      }
    },
    {
      "key": "sign",
      "page": 3,
      "from": 231,
      "to": 283,
      "label": "A sign on the ends",
      "location": "§3 · Lemma 3.2 (c)",
      "title": "The shift is almost a sign on the two ends",
      "takeaway": "Two combinations of powers of S act almost like x² on a single end slot.",
      "intro": "For Split we need polynomials in $S$ that see only one end. Let $\\sigma:=E_+-E_-$, which is $+1$ on the last slot, $-1$ on the first and $0$ between, and let $Z:=x\\sigma$. Then $\\sigma^2\\pm\\sigma=2E_\\pm$, and therefore $Z^2\\pm xZ=2x^2E_\\pm$.",
      "answer": "Now $y-Z$ only contains the small multipliers and the shift, so $\\|y-Z\\|\\le2\\tau$. Hence $y^2$ is within $6\\tau$ of $Z^2$, and $Sy$ is within $3\\tau$ of $xZ$. The combinations $$W_\\pm:=\\tfrac12\\,(y^2\\pm Sy)$$ are therefore within $\\tfrac92\\tau$ of $x^2E_\\pm$. They are polynomials in $S$, since $y=\\varepsilon^{-1}S^d$: $$W_\\pm=\\tfrac12\\big(\\varepsilon^{-2}S^{2d}\\pm\\varepsilon^{-1}S^{d+1}\\big)\\in I(S).$$ The coefficients are huge, yet the operators are well behaved."
    },
    {
      "key": "split",
      "page": 3,
      "from": 285,
      "to": 353,
      "label": "Split",
      "location": "§3 · Lemma 3.2 (c)",
      "title": "Two moves performed at once",
      "takeaway": "One polynomial in S imitates two unrelated moves on the two end slots.",
      "intro": "Take any $A_-,A_+\\in I_1(t)$ and write $p_\\pm$ for their polynomials $p_{A_\\pm}$. The target is $$\\begin{aligned}C&:=A_-\\oplus0\\oplus\\cdots\\oplus0\\oplus A_+\\\\&=\\sum_\\pm p_\\pm(x)\\,x^2E_\\pm.\\end{aligned}$$",
      "answer": "Replace each $x^2E_\\pm$ by $W_\\pm$ and $p_\\pm(x)$ by $p_\\pm(S)$: $$G_0:=\\sum_\\pm p_\\pm(S)\\,W_\\pm\\in I(S).$$ The estimates (1) apply to the contractions $S$ and $x$, which are $\\tau$ apart, and give $\\|G_0-C\\|\\le12L\\tau$ with $L:=L(t)$. So $G_0$ has norm at most $1+12L\\tau$. Dividing by this number gives $G\\in I_1(S)$ with $\\|G-C\\|\\le24L\\tau$. This finishes Lemma 3.2."
    },
    {
      "key": "choose",
      "page": 3,
      "from": 392,
      "to": 522,
      "label": "The tower",
      "location": "§4 · The construction",
      "title": "Choose each perturbation after seeing the margins",
      "takeaway": "Each τ is so small that all later errors together cannot use up an earlier margin.",
      "intro": "Start with $K_0=\\mathbb C$, $T_0=0$ and $\\tau_0=\\mu_0=1$. Given $(K_n,T_n)$ and the margins $\\mu_0,\\dots,\\mu_n$, first compute $L_n:=L(T_n)$. Then pick $\\tau_{n+1}\\le\\tau_n/2$ so small that $$\\begin{aligned}\\gamma_{n+1}&:=24L_n\\tau_{n+1}\\\\&\\le2^{-n-3}\\min(\\mu_0,\\dots,\\mu_n).\\end{aligned}$$",
      "answer": "Apply Lemma 3.2 with $\\tau=\\tau_{n+1}$ to get $K_{n+1}=K_n^D$, $T_{n+1}=S$ and a new margin $\\mu_{n+1}$. Since $\\tau_m\\le2^{-m}$, the norms stay below $1$, so the lemma applies again. The number $\\gamma_m$ is the error one Split costs at step $m$, and all the errors after step $n$ add up to little: $$\\sum_{m\\gt n}\\gamma_m\\le\\mu_n/4.$$ This is estimate (2). The order matters: $\\mu_n$ is fixed before any later $\\tau$ is chosen.",
      "aside": {
        "after": "$\\mu_n$ is fixed before any later $\\tau$ is chosen.",
        "ask": "How fast do the perturbations shrink?",
        "body": "In the first step $L_0=1$, so $\\tau_1\\le1/192$, and $\\mu_1=1/8$. Now $T_1$ has two tiny weights of size at most $\\tau_1$, so $L_1\\ge192^2$. The next choice must satisfy $\\tau_2\\le1/(128\\cdot24L_1)$, which is below $10^{-8}$.",
        "toy": true
      }
    },
    {
      "key": "limit",
      "page": 3,
      "from": 529,
      "to": 716,
      "label": "The limit operator",
      "location": "§4 · (3) and (4)",
      "title": "Fit all the spaces into ℓ²",
      "takeaway": "With each space placed in the two end slots of the next, the operators converge in norm.",
      "intro": "Embed $K_{m-1}$ into $K_m$ by placing a copy of $b$ in both end slots: $b\\mapsto([b]_0+[b]_{D-1})/\\sqrt2$. Then both readings $V^\\pm_m$ of step $m$ return $b$ exactly, and on all of $K_m$ they lose length only on average: $$\\tfrac12\\sum_\\pm\\|V^\\pm_mv\\|^2\\le\\|v\\|^2.$$",
      "answer": "This is (3). The union of the spaces, completed, is $\\ell^2$. Write $P_m$ for the orthogonal projection onto $K_m$; then $P_m\\xi\\to\\xi$. An operator $A$ on $K_n$ extends to $\\hat A$ on $\\ell^2$ by acting in every copy, and in every copy of copies, without changing its norm. This is not extension by zero, and it respects products. Property (a) gives $\\|\\hat T_{n+1}-\\hat T_n\\|\\le\\tau_{n+1}$, so $T:=\\lim\\hat T_n$ exists, with $\\|T\\|\\le1$ and $\\|T-\\hat T_n\\|\\le2\\tau_{n+1}$. This is (4).",
      "result": "e4",
      "layout": "theorem"
    },
    {
      "key": "setup",
      "page": 4,
      "from": 96,
      "to": 153,
      "label": "The setup",
      "location": "§5 · Proof of Theorem 1.1",
      "title": "Suppose a subspace did survive",
      "takeaway": "It is enough to find one polynomial q with a positive overlap.",
      "intro": "Let $M$ be a closed invariant subspace other than $\\{0\\}$ and $\\ell^2$. Take unit vectors $\\xi\\in M$ and $\\zeta\\perp M$. Each $q(T)\\xi$ stays in $M$, so $\\langle q(T)\\xi,\\zeta\\rangle=0$ for every polynomial $q$. We shall find a $q$ with $$\\mathrm{Re}\\,\\langle q(T)\\xi,\\zeta\\rangle\\gt0.$$",
      "answer": "Fix a level $n$ so high that $a:=P_{n-1}\\xi$ and $b:=P_{n-1}\\zeta$ are within $1/8$ of $\\xi$ and $\\zeta$, and let $\\mu:=\\mu_n$. For a much higher level $N$, set $v:=P_N\\xi$ and $w:=P_N\\zeta$. The truncation error $\\delta_N:=\\|\\xi-v\\|+\\|\\zeta-w\\|$ tends to $0$. The plan has three parts: find good moves on many copies of $K_n$ (<i>Fibers</i>), glue them into one move on $K_N$ (<i>Splitting</i>), and turn that move into a polynomial in $T$ (<i>Limit</i>)."
    },
    {
      "key": "fibers",
      "page": 4,
      "from": 154,
      "to": 248,
      "label": "Fibers",
      "location": "§5 · Fibers",
      "title": "Read the vectors through every branch",
      "takeaway": "On at least half of all branches, Reach applies with the same margin.",
      "intro": "Going down from $K_N$ to $K_n$, at each level one reads either the first or the last slot. A string $s$ of $N-n$ signs records the choices, and $V^s:K_N\\to K_n$ is the composite reading. Let $\\mathbb E_s$ be the average over all $2^{N-n}$ strings.",
      "answer": "By (3), $\\mathbb E_s\\|V^su\\|^2\\le\\|u\\|^2$, and $V^sa=a$. So $\\mathbb E_s\\|V^sv-a\\|^2\\le1/64$, and Chebyshev's inequality shows that $\\|V^sv-a\\|\\ge1/4$ for at most a quarter of the strings. The same holds for $w$ and $b$. On the remaining half, $V^sv$ is close to $a$, which sits in both end slots of $K_n$, so $$\\|V^-_nV^sv\\|\\ge\\tfrac78-\\tfrac{\\sqrt2}4\\gt\\tfrac12,$$ and likewise for $w$ with $V^+_n$. Reach then gives $A_s\\in I_1(T_n)$ with $\\mathrm{Re}\\,\\langle A_sV^sv,V^sw\\rangle\\ge\\mu$. Put $A_s=0$ otherwise. The average $C:=\\mathbb E_s(V^s)^*A_sV^s$ satisfies $\\mathrm{Re}\\,\\langle Cv,w\\rangle\\ge\\mu/2$."
    },
    {
      "key": "splitting",
      "page": 4,
      "from": 249,
      "to": 329,
      "label": "Splitting",
      "location": "§5 · Splitting",
      "title": "Glue the branches, one level at a time",
      "takeaway": "Repeated Split turns the average into a single allowed move on the big space.",
      "intro": "The average $C$ is assembled from separate moves on $2^{N-n}$ branches and need not be a polynomial in $T_N$. The claim is that for any choice of $A_s\\in I_1(T_n)$ there is $A\\in I_1(T_N)$ with $$\\|A-C\\|\\le\\rho_N:=\\sum_{n\\lt m\\le N}\\gamma_m.$$",
      "answer": "Induct on $N$. For $N=n$ take $A=C$. For $N\\gt n$, sort the strings by their last sign. Since $\\tfrac12(V^\\pm)^*BV^\\pm$ is $B$ acting in one end slot, $C$ has the form $C_-\\oplus0\\oplus\\cdots\\oplus0\\oplus C_+$, where $C_-$ and $C_+$ are averages of the same kind one level down. Replacing them by the moves $A_\\pm$ from the induction costs at most $\\rho_{N-1}$. Split, at the top level, then merges $A_-$ and $A_+$ into one move at a further cost $\\gamma_N$. The binary tree of branches is glued from the leaves to the root."
    },
    {
      "key": "contradiction",
      "page": 4,
      "from": 331,
      "to": 413,
      "label": "The contradiction",
      "location": "§5 · Limit",
      "title": "A polynomial in T sees the overlap",
      "takeaway": "The overlap stays above μ/4, so no invariant subspace can separate ξ from ζ.",
      "intro": "Take $A$ from Splitting for the moves found in Fibers. Then $\\mathrm{Re}\\,\\langle Av,w\\rangle\\ge\\mu/2-\\rho_N$. Write $A=p_A(T_N)\\,T_N^2$ and let $q(z):=z^2p_A(z)$, so that $\\hat A=q(\\hat T_N)$.",
      "answer": "Now replace $\\hat T_N$ by $T$: by (1) and (4), $\\|q(T)-\\hat A\\|\\le4L_N\\tau_{N+1}\\le\\gamma_{N+1}$. Replacing $v,w$ by $\\xi,\\zeta$ costs at most $\\delta_N$. So by (2), $$\\begin{aligned}\\mathrm{Re}\\,\\langle q(T)\\xi,\\zeta\\rangle&\\ge\\frac\\mu2-\\rho_N-\\gamma_{N+1}-\\delta_N\\\\&\\ge\\frac\\mu4-\\delta_N\\gt0\\end{aligned}$$ for large $N$. This contradicts $\\zeta\\perp M$. <span class=\"key\">No closed subspace other than $\\{0\\}$ and $\\ell^2$ is invariant under $T$.</span>"
    },
    {
      "key": "lean",
      "page": 4,
      "from": 451,
      "to": 633,
      "label": "Lean",
      "location": "§6 · Formalization",
      "title": "What the machine checked",
      "takeaway": "A Lean 4 proof follows the paper, with one main difference in how T is built.",
      "intro": "The argument has been formalized in Lean 4 [5] on top of the library Mathlib [7]. It follows the paper item by item: blocks and estimates (1), Lemma 3.1, the three parts of Lemma 3.2, the construction, and the three steps of the proof.",
      "answer": "The main difference is that the operators $\\hat A$ are not built. There $T$ is the strong limit of $T_n$ extended by zero, meaning that it converges on each vector rather than in norm, and a few estimates are adjusted to match. The authors report that the development has no unproved placeholders (<i>sorry</i>), declares no axioms of its own and uses only Lean's standard three, and that two external checkers accepted the main theorems. The other differences are recorded in a file of the repository."
    },
    {
      "key": "related",
      "page": 5,
      "from": 138,
      "to": 320,
      "label": "Related work",
      "location": "§7 · Related work and AI use",
      "title": "Where the idea came from",
      "takeaway": "The paper credits an earlier block construction and states that an AI produced the proof.",
      "intro": "While working on the proof, on 5 November 2026, Claude read a construction from OpenAI's October 2026 result on hyperinvariant subspaces, as summarized by Xie, and took inspiration from it [9, 13]. Both build an operator from shift-like blocks whose invariant subspaces form a chain.",
      "answer": "The earlier construction keeps its blocks apart with projections that commute with the operator, which an operator without invariant subspaces cannot have. Here copies are instead coupled by small perturbations, chosen so that polynomials in $T$ still act almost independently on them. In 2023, preprints by Enflo and Neville had announced the opposite conclusion, that invariant subspaces always exist [4, 8]. According to the usage statement, the proof was produced on 14 November 2026 by an internal Claude research model, and Anthropic researchers read and confirmed the argument and worked with Claude on the presentation.",
      "layout": "finale"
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
    "bounded operator|bounded": "A linear map that stretches no vector by more than a fixed factor.",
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
