const edition = {
  "margins": [
    77.8,
    534.5
  ],
  "cover": {
    "title": "The irrationality exponent\nof π is 2",
    "authors": "OpenAI",
    "source": "September 24, 2026",
    "page": 1,
    "from": 219.7,
    "to": 267.0,
    "question": "How close can a fraction get to $\\pi$?",
    "context": "Follow the fractions on either side of π.",
    "answer": "Infinitely many fractions approximate π within 1/q². Any larger exponent leaves only finitely many.",
    "display": "\\mu(\\pi)=2",
    "abstract": "We prove the conjecture that the irrationality exponent of $\\pi$ is $2$. As a consequence, the classical Flint–Hills series $\\sum_{n\\ge1}1/(n^3\\sin^2n)$ converges, with angles in radians.",
    "story": [
      {
        "title": "How close can a fraction get to $\\pi$?",
        "text": "Start with $3/1$ and $4/1$, on either side of $\\pi$. Adding the numerators and the denominators gives a fraction between them, $7/2$, and completes the red triangle. Now $\\pi$ lies between $3/1$ and $7/2$, so repeat the step with that pair. Each step adds a triangle to the orange path, which closes in on $\\pi$."
      },
      {
        "title": "$355/113$ is surprisingly close.",
        "text": "At step 22, the pair $333/106$ and $22/7$ gives $355/113$, which agrees with $\\pi$ to six decimal places. Every irrational number has infinitely many fractions $p/q$ with error below $1/q^2$. Here the error is even below $1/q^3$. Does that also happen infinitely often for $\\pi$?"
      },
      {
        "title": "No, such luck runs out.",
        "text": "Further along, $208341/66317$ has error below $1/q^2$ but far above $1/q^3$. For every exponent $\\nu>2$, only finitely many fractions come within $1/q^\\nu$ of $\\pi$ <span class=\"nw\">(Theorem 1.1)</span>. So the critical exponent $\\mu(\\pi)$ is $2$. The best earlier upper bound was about $7.1$."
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
      "The question"
    ],
    [
      4,
      "Strategy"
    ],
    [
      5,
      "Interpolation"
    ],
    [
      11,
      "The determinant"
    ],
    [
      15,
      "The exponent 2"
    ],
    [
      17,
      "Flint–Hills"
    ]
  ],
  "scenes": [
    {
      "key": "bound",
      "page": 1,
      "from": 307.8,
      "to": 553.7,
      "label": "The exponent",
      "location": "§1 · Theorem 1.1",
      "title": "How closely can fractions approach π?",
      "takeaway": "Beyond exponent 2, only finitely many fractions come that close to π.",
      "intro": "Every irrational number $x$ has infinitely many fractions $p/q$ with $|x-p/q|<1/q^2$. The question is how much better one can do, infinitely often. This is measured by the <em>irrationality exponent</em> $\\mu(x)$, the supremum of all $\\nu>0$ for which infinitely many reduced fractions with $q\\ge2$ satisfy",
      "formula": "0<\\Big|x-\\frac pq\\Big|<q^{-\\nu}.",
      "layout": "stack",
      "answer": "<p>So $\\mu(x)\\ge2$ for every irrational $x$. Roth showed that every irrational algebraic number has exponent exactly $2$ [19]. For $\\pi$ the same value was expected, and Waldschmidt lists the conjecture among open Diophantine problems [23, p. 265]. The paper proves it.</p><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"t1.1\">Theorem 1.1</button><b class=\"lead\">.</b> The irrationality exponent of $\\pi$ is $2$. More precisely, for every real $\\nu>2$ there is an integer $Q(\\nu)$ such that for all integers $p,q$ with $q\\ge Q(\\nu)$,</p><div class=\"show\">$$\\Big|\\pi-\\frac pq\\Big|\\ \\ge\\ q^{-\\nu}.$$</div></div><p>The fraction need not be reduced. The threshold $Q(\\nu)$ is not effective: the proof shows that it exists but gives no value. The theorem also does not give a bound $c/q^2$ with a fixed $c>0$, which would amount to bounded partial quotients in the continued fraction of $\\pi$.</p>",
      "aside": {
        "after": "with $|x-p/q|<1/q^2$.",
        "ask": "Why does every irrational number reach exponent 2?",
        "body": "Divide $[0,1)$ into $N$ equal parts. Two of the $N+1$ fractional parts of $0,x,2x,\\ldots,Nx$ fall into the same part, so some $1\\le q\\le N$ and integer $p$ satisfy $|qx-p|<1/N$. Then $|x-p/q|<1/(qN)\\le1/q^2$, and letting $N$ grow produces infinitely many such fractions."
      }
    },
    {
      "key": "flint",
      "page": 1,
      "from": 556.3,
      "toPage": 2,
      "to": 195.5,
      "label": "Flint–Hills",
      "location": "§1 · Corollary 1.2",
      "title": "Why the exponent matters",
      "takeaway": "The Flint–Hills series converges once μ(π) < 5/2.",
      "intro": "The Flint–Hills problem [1] asks whether the series",
      "formula": "\\sum_{n\\ge1}\\frac1{n^3\\sin^2n}",
      "layout": "stack",
      "answer": "<p>converges when angles are measured in radians. A term is large only when $n$ is close to a multiple $q\\pi$, and then $|\\sin n|\\approx|n-q\\pi|=q\\,|\\pi-n/q|$. So the size of a large term is a question about rational approximation, and so is the frequency of large terms.</p><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"c1.2\">Corollary 1.2</button><b class=\"lead\">.</b> The classical Flint–Hills series converges.</p></div><p>The bridge was already in place. Alekseyev showed that convergence requires $\\mu(\\pi)\\le5/2$ [1, Corollary 4], and Meiburg proved that $\\mu(\\pi)<5/2$ is sufficient [15, Theorem 2.5]. Theorem 1.1 gives $\\mu(\\pi)=2$, well inside this range. Section 5 of the paper contains a short self-contained proof of the implication.</p><p>The same argument settles a whole family: for $a,b>0$ the series $\\sum_n 1/(n^a|\\sin n|^b)$ converges if and only if $a>\\max\\{1,b\\}$ (Corollary 5.2).</p>"
    },
    {
      "key": "history",
      "page": 2,
      "from": 213.0,
      "to": 516.3,
      "label": "History",
      "location": "§1.1 · Related work",
      "title": "Seventy years of upper bounds",
      "takeaway": "Earlier methods brought the bound from 42 down to about 7.1.",
      "intro": "Mahler gave the first finite bound for $\\mu(\\pi)$ in 1953 [13]. His proof used a nonzero determinant. Later proofs used integrals to lower the bound.",
      "layout": "stack",
      "answer": "<table class=\"bounds\"><thead><tr><th>Year</th><th>Author</th><th>Upper bound</th></tr></thead><tbody><tr><td>1953</td><td>Mahler [13]</td><td>42 (30 eventually)</td></tr><tr><td>1974</td><td>Mignotte [16]</td><td>21 (20 eventually)</td></tr><tr><td>1993</td><td>Hata [8]</td><td>8.0160…</td></tr><tr><td>2008</td><td>Salikhov [20, 21]</td><td>7.6063…</td></tr><tr><td>2020</td><td>Zeilberger and Zudilin [24]</td><td>7.1032…</td></tr><tr><td>2026</td><td>Bai [2]</td><td>7.1018… (claimed)</td></tr></tbody></table><p>Chudnovsky developed the Hermite–Padé approximations behind such estimates [4], and Zudilin describes the arithmetic of denominators behind Hata’s value [25]. None of these bounds is used in the proof. The new argument does not improve an integral. It works with many approximations of $\\pi$ at once, as Roth did for algebraic numbers.</p><p>On the series side, recent work by Dan [5] and López Zapata [12] left convergence undecided. An earlier convergence claim was withdrawn in September 2026 [14]. Carella claims exponent two and even bounded partial quotients [3]. The paper uses neither claim and points out a sign error in the displayed proof of the stronger one.</p>"
    },
    {
      "key": "strategy",
      "page": 2,
      "from": 533.8,
      "toPage": 3,
      "to": 633.8,
      "label": "Proof strategy",
      "location": "§1.2 · Outline",
      "title": "A determinant too small to be nonzero",
      "takeaway": "A nonzero determinant is bounded below arithmetically and above analytically.",
      "intro": "Fix $\\nu>2$ and suppose that infinitely many fractions satisfy $|\\pi-p/q|\\le q^{-\\nu}$. Choose $m$ of them, $p_1/q_1,\\ldots,p_m/q_m$, with rapidly increasing denominators. Each gives a Gaussian rational close to the period $\\omega:=2\\pi i$ of the exponential function:",
      "formula": "r_i:=\\frac{2ip_i}{q_i},\\qquad |r_i-\\omega|\\le 2q_i^{-\\nu}.",
      "layout": "stack",
      "answer": "<p>Take polynomials $P(Y,X_1,\\ldots,X_m)$, substitute at $K$ centers $j=0,\\ldots,K-1$</p><div class=\"show\">$$Y=1+t,\\qquad X_i=jr_i+u_i+\\log(1+t),$$</div><p>and record the Taylor coefficients in $t,u_1,\\ldots,u_m$. If $r_i$ were exactly $\\omega$, then with $z:=j\\omega+\\log(1+t)$ this would read $Y=e^z$, $X_i=z+u_i$, since $e^{j\\omega}=1$. So the matrix is a tiny perturbation of one built from entire functions of $z$, and its minors are <em>interpolation determinants</em> [9].</p><ol class=\"steps\"><li><b>Not zero.</b> Interpolation gives a square minor $\\Delta\\ne0$ using every row (§2).</li><li><b>Not too small.</b> Its entries are Gaussian rationals, so $|\\Delta|$ is bounded below (§3.1).</li><li><b>Too small.</b> Moved to the exact period $\\omega$, $|\\Delta|$ is smaller still (§3.2–3.4).</li></ol><p>For $\\nu>2$ and well-chosen parameters, step 3 beats step 2.</p>"
    },
    {
      "key": "interp",
      "page": 4,
      "from": 262.4,
      "toPage": 5,
      "to": 150.8,
      "label": "Interpolation",
      "location": "§2 · Theorem 2.1",
      "title": "Prescribing Taylor coefficients",
      "takeaway": "With separated weights, polynomials realize all small coefficient packets at all centers.",
      "intro": "Give the variables positive weights $W=(w_0,\\ldots,w_m)$. The $W$-degree of $Y^hX_1^{\\alpha_1}\\cdots X_m^{\\alpha_m}$ is $w_0h+\\sum_iw_i\\alpha_i$, and $P_W(H)$ is the space of polynomials of $W$-degree at most $H$. For weights $V=(v_0,\\ldots,v_m)$, a <em>jet</em> in $J_V(H)$ is a packet of coefficients of $t^su^\\beta$ with $v_0s+\\sum_iv_i\\beta_i<H$.",
      "layout": "stack",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"t2.1\">Theorem 2.1</button> <span class=\"name\">(Separated-weight interpolation)</span><b class=\"lead\">.</b> Let $m,K\\ge1$ and let $w_0,v_0,\\theta$ be positive rationals with $\\theta<1$, $K\\theta^m<1$ and $K(w_0/v_0)\\theta^m<1$. One can choose $w_1,\\ldots,w_m$ successively, each above a threshold depending only on these data and the earlier weights, with the following property. Put $V=(v_0,w_1/\\theta,\\ldots,w_m/\\theta)$. For any points $a_j=(1,c_{j1},\\ldots,c_{jm})$, $0\\le j<K$, whose $i$th coordinates are pairwise distinct for each $i$, the map $P_W(H)\\to\\bigoplus_{j<K}J_V(H)$ given by</p><div class=\"show\">$$P\\mapsto\\Big(P\\big(1+t,\\ c_{j1}+u_1+\\log(1+t),\\ \\ldots\\big)\\Big)_{j<K}$$</div><p>is surjective for all sufficiently large and divisible $H$.</p></div><p>The hypotheses make coefficients outnumber conditions, by the factor $K(w_0/v_0)\\theta^m<1$, but a count cannot show that the conditions are independent. The real content is uniformity: the thresholds for $w_i$ ignore the centers. Both will come from the same approximations, as $w_i=\\lceil\\log q_i\\rceil$ and $c_{ji}=jr_i$. The proof passes through an inequality for curves (§2.2) and positivity (§2.3).</p>"
    },
    {
      "key": "mult",
      "page": 5,
      "from": 167.7,
      "toPage": 6,
      "to": 460.0,
      "label": "Multiplicity",
      "location": "§2.1 · Lemma 2.2",
      "title": "How derivatives measure multiplicity",
      "takeaway": "Vanishing derivatives bound the coordinate weights by the derivative costs.",
      "intro": "Let $Z$ be a subvariety of codimension $k$. A set of $k$ vector fields is a <em>normal basis</em> to $Z$ if, at a general point of $Z$, its vectors span the ambient tangent space modulo the tangent space of $Z$.",
      "layout": "stack",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"l2.2\">Lemma 2.2</button> <span class=\"name\">(Weighted transverse multiplicity)</span><b class=\"lead\">.</b> Give coordinates $x_1,\\ldots,x_d$ weights $\\rho_a>0$, and commuting analytic vector fields $D_1,\\ldots,D_d$ forming a frame, with costs $\\kappa_b>0$. Let $\\varepsilon,N>0$. Suppose that polynomials $f_\\ell$ of weighted degree at most $N$ have $Z$ as a component of their common zeros, of codimension $k\\ge1$, and that $D^\\gamma f_\\ell=0$ on $Z$ whenever $\\sum_b\\kappa_b\\gamma_b<\\varepsilon N$. Then for every coordinate normal basis $A$ and every normal basis $B$ of fields,</p><div class=\"show\">$$\\prod_{a\\in A}\\rho_a\\ \\le\\ 2\\,k!\\,\\varepsilon^{-k}\\prod_{b\\in B}\\kappa_b.$$</div></div><p><i>Idea of proof.</i> On the slice through a general point of $Z$ where only the coordinates in $A$ vary, the zero is isolated. Count its multiplicity twice. From below: the fields in $B$ give local coordinates, and the vanishing derivatives kill every monomial of cost below $\\varepsilon N$. The multiplicity is therefore at least the number of lattice points in a simplex, about $(\\varepsilon N)^k/(k!\\prod_B\\kappa_b)$. From above: a weighted Bézout bound gives at most $N^k/\\prod_A\\rho_a$. Comparing the two proves the lemma. The constant ignores the equations, $Z$ and $N$, so the lemma applies to polynomials that change with $N$.</p>",
      "aside": {
        "after": "gives at most $N^k/\\prod_A\\rho_a$.",
        "ask": "What does it say in one variable?",
        "body": "Take $d=k=1$, $D=\\partial_x$ with cost $\\kappa$, and a polynomial $f$ of weighted degree $N$, so ordinary degree $N/\\rho$. If $f^{(\\gamma)}(x_0)=0$ whenever $\\kappa\\gamma<\\varepsilon N$, then $f$ vanishes at $x_0$ to order about $\\varepsilon N/\\kappa$. This cannot exceed the degree $N/\\rho$, so $\\rho\\le\\kappa/\\varepsilon$, which is the lemma without the factor $2$."
      }
    },
    {
      "key": "curve",
      "page": 6,
      "from": 477.5,
      "toPage": 7,
      "to": 431.1,
      "label": "Curve inequality",
      "location": "§2.2 · Proposition 2.3",
      "title": "Close contact costs degree",
      "takeaway": "Contact with the logarithmic curves at the centers costs weighted degree.",
      "intro": "Put $v_i:=w_i/\\theta$ and choose the weights <em>separated</em>, one at a time: $\\prod_{a\\in A}w_a>C_*\\prod_{b\\in B}v_b$ for index sets of equal size whenever the largest positive index where they differ lies in $A$.",
      "layout": "stack",
      "answer": "<p>For a curve $C$, let $\\deg_WC$ sum $\\max(0,-\\mathrm{ord}_PY/w_0,-\\mathrm{ord}_PX_i/w_i)$ over its points. At a branch $P$ through $a_j$, its contact with the logarithmic curve is</p><div class=\"show\">$$h_P:=\\min\\Big(\\frac{\\mathrm{ord}_P(Y-1)}{v_0},\\ \\frac{\\mathrm{ord}_P(X_i-c_{ji}-\\log Y)}{v_i}\\Big).$$</div><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"p2.3\">Proposition 2.3</button> <span class=\"name\">(Curve inequality)</span><b class=\"lead\">.</b> For a fixed small $\\sigma>0$, every irreducible curve $C$ meeting the affine chart satisfies $\\deg_WC\\ge(1+\\sigma)\\sum_{P\\mapsto a_j}h_P$.</p></div>"
    },
    {
      "key": "persist",
      "page": 7,
      "from": 441.1,
      "toPage": 8,
      "to": 465.9,
      "label": "Vanishing on C",
      "location": "§2.2 · Proof of Proposition 2.3",
      "title": "When derivatives vanish along a curve",
      "takeaway": "A violating curve lies in a component where many derivatives vanish.",
      "intro": "Suppose that a curve $C$ violates the inequality. Counting coefficients gives a nonzero polynomial $F_N$ of $W$-degree at most $N$ that vanishes to $V$-order at least $(1+3\\sigma)N$ at every center. Now differentiate along the commuting frame",
      "formula": "{D_0=Y\\partial_Y+\\sum_{i=1}^m\\partial_{X_i}=(1+t)\\partial_t,}\\allowbreak\\quad{D_i=\\partial_{X_i}=\\partial_{u_i}.}",
      "layout": "stack",
      "answer": "<p>The field $D_0$ moves along the logarithmic curves and the $D_i$ move across them. A derivative never raises the degree, and $D_a$ lowers the order by at most $v_a$. So every $D^\\gamma F_N$ of cost $\\sum_av_a\\gamma_a\\le\\sigma N$ still vanishes to order at least $(1+2\\sigma)Nh_P$ on each branch of $C$. On the curve it has at most $N\\deg_WC$ poles. As $C$ violates the inequality, zeros outnumber poles, so <span class=\"key\">all these derivatives vanish identically on $C$.</span></p><p>Now let $V_r$ be the common zeros of the derivatives of cost at most $r\\sigma N/(m+2)$, for $r=0,\\ldots,m+2$. Nested components containing $C$ have dimensions between $1$ and $m$, and there are $m+3$ levels, so two adjacent ones coincide. Call it $Z$. On $Z$ all derivatives of a further fixed cost vanish, and Lemma 2.2 gives</p><div class=\"show\">$$\\prod_{a\\in A}w_a\\ \\le\\ C_*\\prod_{b\\in B}v_b$$</div><p>for all coordinate and frame normal bases $A$ and $B$ of $Z$. This reverses the separation condition, so something about $Z$ must give way.</p>"
    },
    {
      "key": "residue",
      "page": 8,
      "from": 468.5,
      "toPage": 9,
      "to": 649.4,
      "label": "Residues",
      "location": "§2.2 · Proof of Proposition 2.3",
      "title": "A residue rules out the logarithm",
      "takeaway": "On Z the form dX − dY/Y would vanish; residues force Y to be constant.",
      "intro": "Let $i$ be the largest positive index for which $\\partial_{X_i}$ is not tangent to $Z$. Some coordinate normal basis $A$ contains $i$. If a frame normal basis $B$ left out $D_i$, then $i$ would be the largest index where $A$ and $B$ differ, and the separation condition would contradict the inequality above. So every frame normal basis contains $D_i$.",
      "layout": "stack",
      "answer": "<p>Without $D_i$ the frame spans $\\ker(dX_i-dY/Y)$, which therefore misses the normal directions and contains the whole tangent space of $Z$:</p><div class=\"show\">$$dX_i=\\frac{dY}{Y}\\quad\\text{on }Z.$$</div><p>On $Z$ the coordinate $X_i$ would behave like $\\log Y$. Unless $Y$ is constant, cut $Z$ down to a curve on which it is not. On a complete model of that curve, $Y$ has a zero or a pole $P$, and there</p><div class=\"show\">$$\\mathrm{res}_P\\frac{dY}{Y}=\\mathrm{ord}_PY\\ne0,\\qquad \\mathrm{res}_P\\,dX_i=0,$$</div><p>since an exact form has no residues. So $Y$ is constant on $Z$, and equal to $1$ because $Z$ contains a center.</p><p>In the fiber $Y=1$ the argument runs again with a polynomial in the $X_i$ alone. Separation now leaves one normal basis, so some $X_i$ is constant on the new component, and $C$ meets only one center $a_j$. For $X_l$ not constant on $C$, zeros and poles of $X_l-c_{jl}$ give $\\deg_WC\\ge\\theta^{-1}\\sum h_P>(1+\\sigma)\\sum h_P$, the final contradiction.<span class=\"qed\">$\\square$</span></p>"
    },
    {
      "key": "blowup",
      "page": 9,
      "from": 666.9,
      "toPage": 11,
      "to": 716.6,
      "label": "Positivity",
      "location": "§2.3 · Proof of Theorem 2.1",
      "title": "From curves to coefficients",
      "takeaway": "The curve inequality is nefness on a blowup, and vanishing gives every jet.",
      "intro": "Embed affine space in projective space by all monomials of $W$-degree at most $R$, let $X$ be the closure and $L=\\mathcal O_X(1)$. Then $\\deg(L|_C)=R\\deg_WC$ for every curve $C$. Replace each $\\log(1+t)$ by a long enough Taylor polynomial, so that the local coordinates at $a_j$ become algebraic. This changes neither $h_P$ nor the relevant jets.",
      "layout": "stack",
      "answer": "<p>At each center take the ideal generated by $t^{R/v_0}$ and $(u'_i)^{R/v_i}$, where the $u'_i$ are the new transverse coordinates. The ideal $I$ they form has order $R\\,h_P$ along each branch. Blow up $I$, so that $p\\colon X'\\to X$ and $I\\mathcal O_{X'}=\\mathcal O_{X'}(-E)$, and write $A=p^*L$. For a curve $\\Gamma$ upstairs,</p><div class=\"show\">$$A\\cdot\\Gamma=R\\deg_Wp(\\Gamma),\\qquad E\\cdot\\Gamma=R\\sum_{P\\mapsto a_j}h_P.$$</div><p>Proposition 2.3 therefore says exactly that $A-(1+\\sigma)E$ is <em>nef</em>, that is, nonnegative on every curve. Since $aA-E$ is ample for large $a$, the class $A-E$ is a positive combination of a nef and an ample class, hence ample [11, Corollary 1.4.10]. The pattern is familiar from Seshadri constants [6].</p><p>Serre vanishing now gives $H^1(X,I^n\\otimes L^n)=$ $H^1(X',\\mathcal O_{X'}(n(A-E)))=0$ for large $n$. So global sections of $L^n$ reach every class of local data modulo $I^n$. Every element of $I^n$ has weight at least $nR$, so all jets of weight below $H=nR$ are reached, and the sections come from polynomials of $W$-degree at most $nR$. This proves Theorem 2.1.<span class=\"qed\">$\\square$</span></p>"
    },
    {
      "key": "arith",
      "page": 12,
      "from": 77.5,
      "toPage": 13,
      "to": 716.6,
      "label": "Lower bound",
      "location": "§3.1 · Lemma 3.1",
      "title": "An arithmetic lower bound",
      "takeaway": "Clearing denominators bounds the minor below by about exp(−(1 − b̄)MH).",
      "intro": "Now specialize: $w_i:=\\lceil\\log q_i\\rceil$ and centers $c_{ji}:=jr_i$. Truncate $\\log(1+t)$ to Taylor polynomials $G_i(t)$ and put $x_i:=jr_i+G_i(t)+u_i$. The columns are the monomials $Y^hX^\\alpha$ with $w_0h+w\\alpha\\le H$, where $w\\alpha:=\\sum_iw_i\\alpha_i$. The rows are the triples $(j,s,\\beta)$ with $v_0s+w\\beta/\\theta<H$. The entry is the coefficient of $t^su^\\beta$ in",
      "formula": "P(1+t,x_1,\\ldots,x_m).",
      "layout": "stack",
      "answer": "<p>By Theorem 2.1 the rows are independent, so there is a nonzero square minor $\\Delta_H$ that uses all of them. Let $M$ be its size, and let $\\bar b:=\\frac1{MH}\\sum_{\\text{rows}}w\\beta\\in[0,\\theta]$ be the average transverse weight of a row, measured in units of $H$.</p><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"l3.1\">Lemma 3.1</button> <span class=\"name\">(Arithmetic lower bound)</span><b class=\"lead\">.</b> With $\\Lambda=4\\log2$ and $E_{\\mathrm{ar}}:=\\Lambda F_0m/v_0+\\Lambda\\sum_i1/w_i+\\theta/w_*$, where $w_*:=\\min_iw_i$,</p><div class=\"show\">$$\\frac{\\log|\\Delta_H|}{MH}\\ \\ge\\ -(1-\\bar b)-E_{\\mathrm{ar}}.$$</div></div><p><i>Idea of proof.</i> Multiply the column of $Y^hX^\\alpha$ by $\\prod_iq_i^{\\alpha_i}\\le e^H$ and divide the row $(j,s,\\beta)$ by $\\prod_iq_i^{\\beta_i}\\approx e^{w\\beta}$. The entries become Gaussian integers built from $q_ir_i=2ip_i$, up to denominators from the coefficients $1/k$ of $G_i$, cleared by powers of $\\mathrm{lcm}(1,\\ldots,T)\\le e^{\\Lambda T}$. A nonzero Gaussian integer has modulus at least $1$. Columns cost at most $MH$ in the logarithm, rows give back $MH\\bar b$, and $1-\\bar b$ remains.</p>"
    },
    {
      "key": "translate",
      "page": 14,
      "from": 79.4,
      "toPage": 15,
      "to": 226.5,
      "label": "Exact periods",
      "location": "§3.2 · Lemma 3.2",
      "title": "Moving rows to the exact period",
      "takeaway": "Each row is a sum of exact rows, weighted by powers of the tiny errors.",
      "intro": "For an index $a$ and a column $P=Y^hX^\\alpha$, consider the entire function",
      "formula": "f_{a,P}(z):=[u^a]\\,P(e^z,z+u_1,\\ldots,z+u_m).",
      "layout": "stack",
      "answer": "<p>Explicitly, it is $\\binom{\\alpha}{a}e^{hz}z^{|\\alpha|-|a|}$ if $a\\le\\alpha$, and $0$ otherwise. Since $e^{j\\omega}=1$, put $z:=j\\omega+\\log(1+t)$. A row substitution then reads $Y=e^z$ and $X_i=z+u_i+\\epsilon_i+\\tau_i(t)$, with the small constant $\\epsilon_i:=j(r_i-\\omega)$ and the tail $\\tau_i:=G_i-\\log(1+t)$. Expanding in the $u_i$, and then in $\\epsilon_i$ and $\\tau_i$, writes each row as a combination of <em>exact rows</em> $\\big([t^\\ell]f_{a,P}(j\\omega+\\log(1+t))\\big)_P$ with $a\\ge\\beta$.</p><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"l3.2\">Lemma 3.2</button> <span class=\"name\">(Exact row translation)</span><b class=\"lead\">.</b> Every row $(j,s,\\beta)$ is a sum of at most $Q_H$ multiples of exact rows with $a\\ge\\beta$, $wa\\le H$ and $\\ell\\le s$, where $\\log Q_H=o(H)$. A scalar $\\xi$ that occurs with index $a$ satisfies</p><div class=\"show\">$$|\\xi|\\ \\le\\ \\exp\\{-\\nu\\,w(a-\\beta)+HE_{\\mathrm{tr}}\\},$$</div><p>with an explicit error $E_{\\mathrm{tr}}$ that is small when $F_0$, $v_0$ and $w_*$ are large.</p></div><p>To move from index $\\beta$ up to $a$, a row pays the factor $\\epsilon^{a-\\beta}$, and $|\\epsilon_i|\\le2Kq_i^{-\\nu}\\approx e^{-\\nu w_i}$. This is where the approximations enter. The scalars do not depend on the column, so the determinant can be expanded row by row.</p>"
    },
    {
      "key": "collide",
      "page": 15,
      "from": 243.9,
      "toPage": 16,
      "to": 212.1,
      "label": "Collisions",
      "location": "§3.3 · Lemma 3.3",
      "title": "Why each group needs distinct degrees",
      "takeaway": "Rows with the same index cost a factor exponential in the square of their number.",
      "intro": "Pick one exact row for each row of $\\Delta_H$, and call the resulting matrix $T$. All rows with the same index $a$ test the same functions $f_{a,P}$, only at different points. Expand them around $0$ as $f_{a,P}(z)=\\sum_dc_{a,d,P}(z/R)^d$ with $R=100K$.",
      "layout": "stack",
      "answer": "<p>Expanding $\\det T$ in these power series gives a sum over choices of one degree $d$ per row. If two rows of the same group choose the same $d$, they contribute the same coefficient vector $(c_{a,d,P})_P$, and the term vanishes. Within a group of $n_a$ rows the degrees are therefore distinct, so their sum is at least $0+1+\\cdots+(n_a-1)=\\binom{n_a}2$. Each degree $d$ costs a factor $2^{-d}$, because the points lie in $|z|\\le R/2$.</p><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"l3.3\">Lemma 3.3</button> <span class=\"name\">(Collision estimate)</span><b class=\"lead\">.</b> Let $n_a$ be the number of rows of $T$ with index $a$, and $c=(\\log2)/4$. With an explicit error $E_{\\mathrm{hol}}$ and some $\\rho_H\\to0$ that do not depend on the choices,</p><div class=\"show\">$$|\\det T|\\ \\le\\ \\exp\\Big\\{-c\\sum_an_a^2+MH(E_{\\mathrm{hol}}+\\rho_H)\\Big\\}.$$</div></div><p>This use of Taylor expansion to eliminate repeated degrees goes back to Laurent [10]. Here it acts only within a group.</p>",
      "aside": {
        "after": "Here it acts only within a group.",
        "ask": "What survives for two rows?",
        "body": "Two rows test one function $f=\\sum_dc_dz^d$ at points $z_1,z_2$ on columns $P,Q$. The determinant is $\\sum_{d,e}z_1^dz_2^e\\,(c_{d,P}c_{e,Q}-c_{e,P}c_{d,Q})$, and every term with $d=e$ is zero. The smallest surviving degrees are $\\{0,1\\}$, which gives the factor $z_2-z_1$. With $n$ rows the degrees must be $0,1,\\ldots,n-1$ at least."
      }
    },
    {
      "key": "compare",
      "page": 16,
      "from": 227.9,
      "toPage": 17,
      "to": 309.1,
      "label": "Two cases",
      "location": "§3.4 · Proposition 3.4",
      "title": "Two ways to bound the determinant",
      "takeaway": "In each term, collisions or approximation errors outweigh the arithmetic cost.",
      "intro": "Expand $\\Delta_H$ by Lemma 3.2 into at most $Q_H^M$ terms. Each is a product of scalars times some $\\det T$. Fix a cutoff $0<A<1$ and a fraction $0<\\eta<1$.",
      "layout": "stack",
      "answer": "<p><b>Many small indices.</b> If at least $\\eta M$ rows have $wa\\le AH$, they share at most $D_A(H)\\sim(AH)^m/(m!\\prod_iw_i)$ indices. By Cauchy–Schwarz, $\\sum_an_a^2\\ge(\\eta M)^2/D_A(H)$, and Lemma 3.3 gives a saving of about $cL$ per unit of $MH$, where</p><div class=\"show\">$$L:=\\frac{\\eta^2K\\theta^m}{(m+1)\\,v_0A^m}.$$</div><p><b>Many large indices.</b> Otherwise more than $(1-\\eta)M$ rows have $wa>AH$, and the scalars of Lemma 3.2 give a saving of $\\nu(A(1-\\eta)-\\bar b)$.</p><p>Either saving must exceed the arithmetic cost $1-\\bar b$ of Lemma 3.1. Because $\\bar b\\le\\theta$, the second does so with room</p><div class=\"show\">$$g:=\\nu\\big(A(1-\\eta)-\\theta\\big)-(1-\\theta).$$</div><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"p3.4\">Proposition 3.4</button> <span class=\"name\">(Determinant comparison)</span><b class=\"lead\">.</b> Let $0<A<1$ and $0<\\eta<1$, and let $E_{\\mathrm{an}}:=E_{\\mathrm{tr}}+E_{\\mathrm{hol}}$. The approximations and the hypotheses of Theorem 2.1 cannot hold simultaneously if</p><div class=\"show\">$$g>0,\\qquad E_{\\mathrm{ar}}+E_{\\mathrm{an}}<g,\\qquad cL>1+E_{\\mathrm{ar}}+E_{\\mathrm{an}}.$$</div></div>"
    },
    {
      "key": "two",
      "page": 17,
      "from": 329.4,
      "to": 716.6,
      "label": "Why 2",
      "location": "§4 · Lemma 4.1",
      "title": "Where the exponent 2 comes from",
      "takeaway": "The gap needs ν(A − θ) > 1 − θ, the collisions need A² < θ, and together they need ν > 2.",
      "intro": "Proposition 3.4 makes two demands. The approximation gap $g$ must be positive, which needs $\\nu(A-\\theta)>1-\\theta$. The collision saving $L$ must grow with $m$ while the errors shrink. Section 4 shows that this works when $A^2<\\theta$. The cutoff $A$ is squeezed between $\\theta$ and $\\sqrt\\theta$, and so",
      "formula": "\\nu\\ >\\ \\frac{1-\\theta}{A-\\theta}\\ >\\ \\frac{1-\\theta}{\\sqrt\\theta-\\theta}\\ =\\ 1+\\frac1{\\sqrt\\theta}.",
      "layout": "stack",
      "answer": "<p>As $\\theta\\to1$ the right side decreases to $2$. So every $\\nu>2$ can be reached by taking $\\theta$ close to $1$, while the argument says nothing for $\\nu\\le2$, as it must. (This reformulation is ours; the paper states the two inequalities and their roles.)</p><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"l4.1\">Lemma 4.1</button><b class=\"lead\">.</b> For every real $\\nu>2$ there are positive rationals $\\theta,A,B,C$ with</p><div class=\"show\">$$\\begin{gathered}0<\\theta<A<B<1,\\quad \\nu(A-\\theta)>1-\\theta,\\\\ C>1,\\quad B<1/C,\\quad B<C\\theta<1,\\end{gathered}$$</div><p>and then some $0<\\eta<1$ with $g=\\nu(A(1-\\eta)-\\theta)-(1-\\theta)>0$.</p></div><p><i>Proof.</i> Choose a rational $b$ with $1/2<b<1-1/\\nu$, which is possible exactly because $\\nu>2$. For small $\\delta>0$ put $\\theta=1-\\delta$ and $A=1-b\\delta$. Then $\\nu(A-\\theta)-(1-\\theta)=(\\nu(1-b)-1)\\delta>0$ and $\\theta-A^2=(2b-1)\\delta-b^2\\delta^2>0$. Take $C\\in(A/\\theta,1/A)$, then $B$ between $A$ and $\\min(1/C,C\\theta)$, and $\\eta$ small.<span class=\"qed\">$\\square$</span></p>"
    },
    {
      "key": "proof",
      "page": 18,
      "from": 80.1,
      "toPage": 19,
      "to": 257.3,
      "label": "Proof",
      "location": "§4 · Proof of Theorem 1.1",
      "title": "Choosing the parameters in order",
      "takeaway": "Dimension first, then approximations, then the degree H tends to infinity.",
      "intro": "Fix $\\nu>2$ and suppose that $|\\pi-p/q|\\le q^{-\\nu}$ for arbitrarily large $q$. Take $\\theta,A,B,C,\\eta,g$ from Lemma 4.1, put $\\varepsilon_0:=\\min(g/2,1/2)$, and choose $F_0>2/\\theta$ with $\\nu/F_0<\\varepsilon_0/3$.",
      "layout": "stack",
      "answer": "<p><b>The dimension.</b> For an integer $m$ set</p><div class=\"show\">$$K=\\lfloor C^m\\rfloor,\\qquad w_0=B^{-m},\\qquad v_0=2K\\theta^mw_0.$$</div><p>Then $K\\theta^m<1$ and $K(w_0/v_0)\\theta^m=1/2$, as Theorem 2.1 requires. As $m\\to\\infty$, $K/w_0\\le(CB)^m\\to0$ and $m/v_0\\to0$, while $L=\\eta^2(B/A)^m/(2(m+1))\\to\\infty$. Fix $m$ so that these errors are below $\\varepsilon_0/3$ and $cL>2$.</p><p><b>The approximations.</b> Choose $p_1/q_1,\\ldots,p_m/q_m$ one after another, each $q_i$ so large that $w_i=\\lceil\\log q_i\\rceil$ clears the thresholds of Theorem 2.1 and the remaining errors fall below $\\varepsilon_0/3$. This is possible because the denominators are unbounded and the thresholds do not depend on the centers.</p><p><b>The degree.</b> Now $E_{\\mathrm{ar}}+E_{\\mathrm{an}}<\\varepsilon_0<g$ and $cL>2>1+E_{\\mathrm{ar}}+E_{\\mathrm{an}}$. Letting $H\\to\\infty$, Proposition 3.4 gives a contradiction.</p><p>So only finitely many $q$ admit $|\\pi-p/q|\\le q^{-\\nu}$, which is Theorem 1.1. Since zero error is included, $\\pi$ is irrational, and pigeonhole gives $\\mu(\\pi)\\ge2$. Hence $\\mu(\\pi)=2$.<span class=\"qed\">$\\square$</span></p>"
    },
    {
      "key": "partialSums",
      "page": 19,
      "from": 278.1,
      "to": 343.9,
      "label": "Partial sums",
      "location": "§5 · Flint–Hills",
      "title": "Large terms of the Flint–Hills series",
      "takeaway": "Theorem 1.1 makes the terms tend to zero; convergence also needs large terms to be rare.",
      "intro": "It remains to deduce Corollary 1.2 from <span class=\"nw\">Theorem 1.1.</span> The figure shows the first 1,000 partial sums of the Flint–Hills series, with angles in radians:",
      "formula": "S_N:=\\sum_{n=1}^{N}\\frac{1}{n^3\\sin^2 n}.",
      "layout": "stack",
      "answer": "<p>A few terms account for most of the sum. The first $354$ terms add up to only $4.81$, and the term $n=355$ alone raises the sum to $29.41$. The cause is the approximation $355/113$ to $\\pi$. <span class=\"phrase\">Since $|355-113\\pi|\\approx3\\times10^{-5}$,</span> the factor $\\sin^2355$ is about $10^{-9}$.</p><p>At $n=710$ the distance to the nearest multiple of $\\pi$ is twice as large. So $\\sin^2n$ grows by a factor of about $4$ and $n^3$ by a <span class=\"phrase\">factor of $8$,</span> and the term is about $32$ times smaller.</p><p><span class=\"phrase\">Fix $2<\\nu<5/2$</span> and let $q\\pi$ be the multiple of $\\pi$ <span class=\"phrase\">nearest to $n$.</span> <span class=\"phrase\">For large $q$, Theorem 1.1 gives</span> $|n-q\\pi|\\ge q^{1-\\nu}$, so</p><div class=\"show\">$$\\frac1{n^3\\sin^2n}=O(q^{2\\nu-5}).$$</div><p>The negative exponent shows that the terms tend to zero. To prove convergence, we use the spacing of <span class=\"phrase\">$q\\pi$ modulo $1$</span> to show that large&nbsp;terms are&nbsp;rare.</p>"
    },
    {
      "key": "spacing",
      "page": 19,
      "from": 345.5,
      "toPage": 20,
      "to": 460.6,
      "label": "The series",
      "location": "§5 · Lemma 5.1 and Corollary 1.2",
      "title": "Spacing controls the sum",
      "takeaway": "Separated points on the circle turn the exponent into convergence.",
      "intro": "Write $\\|x\\|$ for the distance from $x$ to the nearest integer.",
      "layout": "stack",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"l5.1\">Lemma 5.1</button> <span class=\"name\">(Dyadic spacing estimate)</span><b class=\"lead\">.</b> Let $\\alpha>0$ be irrational, $c>0$ and $1<\\nu<5/2$. If $\\|q\\alpha\\|\\ge cq^{1-\\nu}$ for all $q\\ge1$, then $\\sum_{q\\ge1}1/(q^3\\|q\\alpha\\|^2)<\\infty$.</p></div><p><i>Proof.</i> Take $K\\le q<2K$ and put $d:=c(2K)^{1-\\nu}$. Each point $q\\alpha$ on the circle $\\mathbb R/\\mathbb Z$ is at least $d$ from $0$. Any two points are also at least $d$ apart. Apply the same bound to the absolute difference of their indices.</p><div class=\"spacing-plot\"></div><p>On either side of $0$, the $j$th point is at least $jd$ away. The block contributes at most $\\frac{2}{K^3d^2}\\sum_{j\\ge1}j^{-2}=O(K^{2\\nu-5})$. Summing over $K=1,2,4,\\ldots$ gives a convergent geometric series.<span class=\"qed\">$\\square$</span></p><p>For Corollary 1.2, take $2<\\nu<5/2$ in Theorem 1.1, which gives $\\|q\\pi\\|\\ge cq^{1-\\nu}$ for all $q$. Group each $n$ with a nearest $q$ to $n/\\pi$. A group has at most four members, each with $n\\ge\\pi q/2$ and $|\\sin n|\\ge\\frac2\\pi\\|q\\pi\\|$. So it contributes at most $\\frac8\\pi\\,q^{-3}\\|q\\pi\\|^{-2}$, and the lemma applies.<span class=\"qed\">$\\square$</span></p>"
    },
    {
      "key": "family",
      "page": 20,
      "from": 472.2,
      "toPage": 21,
      "to": 322.8,
      "label": "The family",
      "location": "§5 · Corollary 5.2",
      "title": "Which series converge?",
      "takeaway": "Σ 1/(nᵃ|sin n|ᵇ) converges exactly when a > max{1, b}.",
      "intro": "The same spacing argument decides a two-parameter family, with Flint–Hills at $a=3$, $b=2$.",
      "layout": "stack",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"c5.2\">Corollary 5.2</button> <span class=\"name\">(Generalized Flint–Hills series)</span><b class=\"lead\">.</b> For real $a,b>0$, the series $\\sum_{n\\ge1}1/(n^a|\\sin n|^b)$, with angles in radians, converges if and only if $a>\\max\\{1,b\\}$.</p></div><p>For convergence, Theorem 1.1 gives $\\|q\\pi\\|\\ge c_\\varepsilon q^{-1-\\varepsilon}$, and the dyadic blocks of Lemma 5.1 sum. If $a\\le1$, the series dominates $\\sum n^{-a}$. If $1<a\\le b$, the numerators $p_j$ of the convergents of $\\pi$ give terms at least $(\\pi+1)^{-b}p_j^{\\,b-a}$, which do not tend to zero.</p><p>Looking back: if $\\pi$ had infinitely many approximations of exponent $\\nu>2$, then $m$ of them, with separated denominators, would give a matrix of Gaussian rationals. Its rows are independent, because no curve follows the logarithms cheaply, and in the end because $dY/Y$ has residues. A nonzero minor is not too small arithmetically. But moved to the exact period $2\\pi i$, each term of its expansion is small, by collisions of Taylor degrees or by powers of the errors. The two sides balance at $\\nu=2$.</p>"
    }
  ],
  "results": [
    {
      "id": "mu",
      "label": "Irrationality exponent",
      "page": 1,
      "from": 307.8,
      "to": 358.3,
      "formal": "For irrational $x$,\n@\\mu(x)=\\sup\\{\\nu>0:\\ 0<|x-p/q|<q^{-\\nu}\\text{ for infinitely many coprime }p,q,\\ q\\ge2\\}.",
      "plain": "The best exponent with which fractions approximate $x$ infinitely often. It is at least $2$ for every irrational number."
    },
    {
      "id": "t1.1",
      "label": "Theorem 1.1",
      "name": "Exponent of π is 2",
      "page": 1,
      "from": 430.1,
      "to": 494.1,
      "formal": "The irrationality exponent of $\\pi$ is $2$. More precisely, for every real $\\nu>2$ there is an integer $Q(\\nu)$ such that\n@\\Big|\\pi-\\frac pq\\Big|\\ge q^{-\\nu}\\qquad(p\\in\\mathbb Z,\\ q\\in\\mathbb Z,\\ q\\ge Q(\\nu)).",
      "plain": "Fractions approximate $\\pi$ no better than almost every number allows. The threshold $Q(\\nu)$ is not effective.",
      "uses": [
        "l4.1",
        "t2.1",
        "p3.4"
      ],
      "terms": [
        "mu"
      ]
    },
    {
      "id": "c1.2",
      "label": "Corollary 1.2",
      "name": "Flint–Hills",
      "page": 1,
      "from": 664.2,
      "to": 675.2,
      "formal": "The classical Flint–Hills series $\\sum_{n\\ge1}1/(n^3\\sin^2n)$ converges, with angles in radians.",
      "plain": "The terms near multiples of $\\pi$ cannot be large often enough to make the series diverge.",
      "uses": [
        "t1.1",
        "l5.1"
      ]
    },
    {
      "id": "jets",
      "label": "Jets",
      "page": 4,
      "from": 343.5,
      "to": 459.3,
      "formal": "For weights $W=(w_0,\\ldots,w_m)$, the $W$-degree of $Y^hX^\\alpha$ is $w_0h+\\sum_iw_i\\alpha_i$, and $P_W(H)$ is the space of polynomials of $W$-degree at most $H$. For weights $V$, $J_V(H)$ is the quotient of $\\mathbb C[[t,u_1,\\ldots,u_m]]$ by the series whose monomials all have $V$-weight at least $H$: a packet of coefficients of $t^su^\\beta$ with $v_0s+\\sum_iv_i\\beta_i<H$.",
      "plain": "Polynomials of bounded weighted degree, and the Taylor coefficients of small weight that they should realize."
    },
    {
      "id": "t2.1",
      "label": "Theorem 2.1",
      "name": "Interpolation",
      "page": 4,
      "from": 480.9,
      "toPage": 5,
      "to": 118.2,
      "formal": "Fix integers $m,K\\ge1$ and positive rationals $w_0,v_0,\\theta$ with $0<\\theta<1$, $K\\theta^m<1$ and $K(w_0/v_0)\\theta^m<1$. There are successive lower thresholds for positive rationals $w_1,\\ldots,w_m$, depending only on these data and the earlier weights, such that the following holds. Put $W=(w_0,\\ldots,w_m)$ and $V=(v_0,w_1/\\theta,\\ldots,w_m/\\theta)$. For points $a_j=(1,c_{j1},\\ldots,c_{jm})$, $0\\le j<K$, whose coordinates $c_{0i},\\ldots,c_{K-1,i}$ are pairwise distinct for each $i$, the map\n@P_W(H)\\to\\bigoplus_{j=0}^{K-1}J_V(H),\\quad P\\mapsto\\Big(P\\big(1+t,(c_{ji}+u_i+\\log(1+t))_{i=1}^m\\big)\\Big)_{j=0}^{K-1}\nis surjective for all sufficiently large, sufficiently divisible $H$.",
      "plain": "Polynomials can prescribe all low-weight Taylor coefficients along the logarithmic curves through all the centers at once, and the weights can be fixed before the centers are known.",
      "uses": [
        "p2.3"
      ],
      "terms": [
        "jets"
      ]
    },
    {
      "id": "l2.2",
      "label": "Lemma 2.2",
      "name": "Multiplicity",
      "page": 5,
      "from": 262.3,
      "to": 439.9,
      "formal": "Give coordinates $x_1,\\ldots,x_d$ weights $\\rho_a>0$, let $D_1,\\ldots,D_d$ be commuting analytic vector fields forming a frame with costs $\\kappa_b>0$, and fix $\\varepsilon>0$. Let $N>0$, let $f_1,\\ldots,f_r$ have weighted degree at most $N$, and let $Z$ be an irreducible component of their common zeros, of codimension $k\\ge1$, with $D^\\gamma f_\\ell|_Z=0$ whenever $\\sum_b\\kappa_b\\gamma_b<\\varepsilon N$. For every coordinate normal basis $A$ and every field normal basis $B$, each of size $k$,\n@\\prod_{a\\in A}\\rho_a\\le2k!\\,\\varepsilon^{-k}\\prod_{b\\in B}\\kappa_b.",
      "plain": "A component along which many derivatives vanish forces the weights of the transverse coordinates to be small compared with the costs of the transverse fields."
    },
    {
      "id": "sep",
      "label": "Separation (2.9)",
      "page": 6,
      "from": 633.9,
      "toPage": 7,
      "to": 172.4,
      "formal": "For all $A,B\\subseteq\\{0,\\ldots,m\\}$ of the same size between $1$ and $m$,\n@\\prod_{a\\in A}w_a>C_*\\prod_{b\\in B}v_b\nwhenever the largest positive index in the symmetric difference of $A$ and $B$ belongs to $A$. Here $v_i=w_i/\\theta$ and $C_*=\\max_k2k!(L_0/\\sigma)^k$ with $L_0=m+2$.",
      "plain": "Each new weight is so much larger than the earlier ones that the largest index decides every comparison."
    },
    {
      "id": "contact",
      "label": "Degree and contact",
      "page": 7,
      "from": 202.1,
      "to": 354.3,
      "formal": "On a smooth projective model of a curve $C$,\n@\\deg_WC=\\sum_P\\max\\Big(0,-\\frac{\\mathrm{ord}_PY}{w_0},-\\frac{\\mathrm{ord}_PX_1}{w_1},\\ldots,-\\frac{\\mathrm{ord}_PX_m}{w_m}\\Big).\nAt a branch $P$ through $a_j$,\n@h_P=\\min\\Big(\\frac{\\mathrm{ord}_P(Y-1)}{v_0},\\frac{\\mathrm{ord}_P(X_1-c_{j1}-\\log Y)}{v_1},\\ldots,\\frac{\\mathrm{ord}_P(X_m-c_{jm}-\\log Y)}{v_m}\\Big).",
      "plain": "The weighted number of poles of a curve, and its weighted order of contact with the logarithmic curve through a center."
    },
    {
      "id": "p2.3",
      "label": "Proposition 2.3",
      "name": "Curve inequality",
      "page": 7,
      "from": 364.3,
      "to": 431.1,
      "formal": "With the weights chosen as in (2.9), every irreducible curve $C$ whose generic point lies in the affine chart satisfies\n@\\deg_WC\\ge(1+\\sigma)\\sum_{P\\mapsto a_j}h_P,\nwhere the sum includes all branches through the prescribed points.",
      "plain": "A curve pays in weighted degree for every bit of contact with the logarithmic curves at the centers.",
      "uses": [
        "l2.2"
      ],
      "terms": [
        "sep",
        "contact"
      ]
    },
    {
      "id": "l3.1",
      "label": "Lemma 3.1",
      "name": "Arithmetic bound",
      "page": 13,
      "from": 143.3,
      "to": 249.1,
      "formal": "Let $\\Lambda=4\\log2$ and $E_{\\mathrm{ar}}=\\Lambda F_0m/v_0+\\Lambda\\sum_{i=1}^m1/w_i+\\theta/w_*$. Every chosen full-row minor satisfies\n@\\frac{\\log|\\Delta_H|}{M_HH}\\ge-(1-\\bar b)-E_{\\mathrm{ar}}.",
      "plain": "After clearing denominators the minor is a nonzero Gaussian integer, so it cannot be smaller than about $e^{-(1-\\bar b)MH}$.",
      "uses": [
        "t2.1"
      ]
    },
    {
      "id": "l3.2",
      "label": "Lemma 3.2",
      "name": "Exact row translation",
      "page": 14,
      "from": 264.3,
      "to": 420.8,
      "formal": "Every row $\\rho=(j,s,\\beta)$ of (3.3) is a sum of at most $Q_H=(\\lfloor H\\rfloor+1)^{2m}(\\lfloor H/v_0\\rfloor+1)$ scalar multiples of row vectors $\\big([t^\\ell]f_{a,P}(j\\omega+\\log(1+t))\\big)_P$ with $a\\ge\\beta$, $wa\\le H$, $0\\le\\ell\\le s$. Each scalar $\\xi$ with index $a$ satisfies\n@|\\xi|\\le\\exp\\{-\\nu w(a-\\beta)+HE_{\\mathrm{tr}}\\},\\quad E_{\\mathrm{tr}}=\\frac\\nu{F_0}+\\frac{\\log2}{v_0}+\\frac{\\log4+\\log(2K)+\\nu}{w_*}.",
      "plain": "Each row is a combination of rows taken at the exact period $2\\pi i$, and raising the transverse index costs powers of the tiny approximation errors."
    },
    {
      "id": "l3.3",
      "label": "Lemma 3.3",
      "name": "Collision estimate",
      "page": 15,
      "from": 314.4,
      "to": 444.6,
      "formal": "Choose one translated test row from each row expansion in Lemma 3.2 and remove its scalar factor. Let $T$ be the resulting square matrix and $n_a$ the number of its rows with index $a$. With $c=(\\log2)/4$ and $E_{\\mathrm{hol}}=100K/w_0+(\\log2)/v_0+\\log(200K)/w_*$ there is $\\rho_H\\to0$, independent of the choices, with\n@|\\det T|\\le\\exp\\Big\\{-c\\sum_an_a^2+M_H(E_{\\mathrm{hol}}+\\rho_H)\\Big\\}.",
      "plain": "Rows that test the same entire functions must use distinct Taylor degrees, which costs a factor exponential in the square of the group size.",
      "uses": [
        "l3.2"
      ]
    },
    {
      "id": "p3.4",
      "label": "Proposition 3.4",
      "name": "Determinant comparison",
      "page": 16,
      "from": 357.7,
      "to": 452.2,
      "formal": "Let $0<A<1$ and $0<\\eta<1$, and define\n@g=\\nu\\big(A(1-\\eta)-\\theta\\big)-(1-\\theta),\\qquad L=\\frac{\\eta^2K\\theta^m}{(m+1)v_0A^m}.\nThe approximations (3.1) and the interpolation hypotheses cannot hold simultaneously if $g>0$, $E_{\\mathrm{ar}}+E_{\\mathrm{an}}<g$ and $cL>1+E_{\\mathrm{ar}}+E_{\\mathrm{an}}$.",
      "plain": "If both savings, from collisions and from approximation errors, exceed the arithmetic cost, the assumed approximations cannot exist.",
      "uses": [
        "l3.1",
        "l3.2",
        "l3.3"
      ]
    },
    {
      "id": "l4.1",
      "label": "Lemma 4.1",
      "name": "Choice of parameters",
      "page": 17,
      "from": 403.1,
      "to": 477.5,
      "formal": "For every real $\\nu>2$ there are positive rationals $\\theta,A,B,C$ with\n@0<\\theta<A<B<1,\\quad\\nu(A-\\theta)>1-\\theta,\\quad C>1,\\quad B<1/C,\\quad B<C\\theta<1.\nOne can then choose $0<\\eta<1$ with $g=\\nu(A(1-\\eta)-\\theta)-(1-\\theta)>0$.",
      "plain": "Exactly when $\\nu>2$, the cutoff $A$ can sit above $\\theta$ by enough for the error gap and below $\\sqrt\\theta$ for the collision saving."
    },
    {
      "id": "l5.1",
      "label": "Lemma 5.1",
      "name": "Dyadic spacing",
      "page": 19,
      "from": 368.2,
      "to": 451.9,
      "formal": "Let $\\alpha>0$ be irrational. Suppose that for some $c>0$ and $1<\\nu<5/2$ one has $\\|q\\alpha\\|\\ge cq^{1-\\nu}$ for all integers $q\\ge1$. Then\n@\\sum_{q=1}^\\infty\\frac1{q^3\\|q\\alpha\\|^2}<\\infty.",
      "plain": "If multiples of $\\alpha$ stay a little away from integers, they are spread out on the circle, and the series converges."
    },
    {
      "id": "c5.2",
      "label": "Corollary 5.2",
      "name": "General family",
      "page": 20,
      "from": 494.7,
      "to": 570.6,
      "formal": "For fixed real numbers $a,b>0$, the series\n@\\sum_{n=1}^\\infty\\frac1{n^a|\\sin n|^b}\nwith angles in radians converges if and only if $a>\\max\\{1,b\\}$.",
      "plain": "The whole family is decided: the polynomial decay must beat both the harmonic series and the size of the sine.",
      "uses": [
        "t1.1",
        "l5.1"
      ]
    }
  ],
  "definitions": {
    "irrationality exponent|irrationality measure": "The supremum of the $\\nu$ for which $0<|x-p/q|<q^{-\\nu}$ has infinitely many solutions. Written $\\mu(x)$.",
    "Flint–Hills series|Flint–Hills problem": "The series $\\sum_{n\\ge1}1/(n^3\\sin^2n)$, with $n$ in radians.",
    "pigeonhole principle": "If more objects than boxes are placed in boxes, some box holds two of them.",
    "convergents|convergent": "The fractions obtained by truncating the continued fraction of a number: for $\\pi$, $22/7$, $333/106$, $355/113$, …",
    "partial quotients": "The integers in the continued fraction of a number: for $\\pi$, $3,7,15,1,292,\\ldots$",
    "Gaussian rational|Gaussian rationals|Gaussian integer|Gaussian integers": "Numbers $a+bi$ with rational $a,b$. Gaussian integers have integer $a,b$, and a nonzero one has modulus at least $1$.",
    "jet|jets": "A finite packet of Taylor coefficients at a point.",
    "W-degree|weighted degree": "The degree of a monomial in which each variable counts with its weight: $w_0h+\\sum_iw_i\\alpha_i$ for $Y^hX^\\alpha$.",
    "logarithmic curve|logarithmic curves": "The curve $Y=1+t$, $X_i=c_{ji}+\\log(1+t)$ through a center, along which the jets are taken.",
    "centers|center": "The interpolation points $a_j=(1,c_{j1},\\ldots,c_{jm})$; in the proof $c_{ji}=jr_i$.",
    "normal basis": "Vector fields whose images form a basis of the ambient tangent space modulo the tangent space of a subvariety, at a general point.",
    "separated|separated weights": "Weights chosen one after another, each far larger than all expressions in the earlier ones, so that the largest index decides every comparison (2.9).",
    "interpolation determinant|interpolation determinants": "A determinant of values or Taylor coefficients of many functions at many points, used in transcendence theory instead of an auxiliary function.",
    "residue|residues": "The coefficient of $d\\xi/\\xi$ in a meromorphic differential at a point. For $dY/Y$ it is the order of $Y$; an exact form has none.",
    "nef": "A divisor class with nonnegative degree on every curve.",
    "ample": "A line bundle some power of which embeds the variety in projective space; by Serre, its high powers have vanishing higher cohomology.",
    "blowup|blow-up": "The variety obtained by replacing the points of an ideal by the directions of approach, so that the ideal becomes a divisor $E$.",
    "Seshadri constants": "Measures of the local positivity of a line bundle at a point, compared through curves.",
    "transverse index": "The multi-index $a$ or $\\beta$ of the variables $u_i$, which move across the logarithmic curves."
  },
  "symbols": {
    "μ": "Irrationality exponent",
    "ν": "An exponent larger than 2, assumed to be achieved infinitely often",
    "ω": "The period 2πi of the exponential function",
    "θ": "Ratio of degree weights to order weights, close to 1",
    "m": "Number of approximations used, the dimension",
    "K": "Number of centers",
    "H": "Weighted degree, which tends to infinity last",
    "M": "Size of the minor",
    "Δ": "The chosen nonzero minor",
    "A": "Cutoff for transverse weights, as a fraction of H",
    "η": "Fraction of rows in the collision case"
  },
  "references": [
    {
      "a": "Max A. Alekseyev",
      "t": "On convergence of the Flint Hills series",
      "v": "Preprint, 2011",
      "role": "Shows that convergence of the Flint–Hills series requires $\\mu(\\pi)\\le5/2$.",
      "arxiv": "1104.5100"
    },
    {
      "a": "Yufei Bai",
      "t": "The irrationality measure of π is at most 7.101862832357",
      "v": "Preprint, version 2, September 2026",
      "role": "Claims the most recent numerical upper bound; context only.",
      "arxiv": "2609.11276"
    },
    {
      "a": "N. A. Carella",
      "t": "Irrationality measure of Pi",
      "v": "Preprint, version 10, 2022",
      "role": "Claims exponent two and bounded partial quotients; the paper notes a sign obstruction in the displayed proof of the stronger claim and uses neither.",
      "arxiv": "1902.08817"
    },
    {
      "a": "G. V. Chudnovsky",
      "t": "Hermite–Padé approximations to exponential functions and elementary estimates of the measure of irrationality of π",
      "v": "Lecture Notes in Mathematics 925, Springer, 299–322, 1982",
      "role": "Hermite–Padé approximation to exponentials with precise asymptotics; earlier quantitative work."
    },
    {
      "a": "Yuya Dan",
      "t": "Critical convergence and Hausdorff measures for generalized Flint Hills series",
      "v": "Preprint, September 2026",
      "role": "Recent work on generalized series that left convergence open.",
      "arxiv": "2609.12338"
    },
    {
      "a": "Jean-Pierre Demailly",
      "t": "Singular hermitian metrics on positive line bundles",
      "v": "Complex Algebraic Varieties, Lecture Notes in Mathematics 1507, Springer, 87–104, 1992",
      "role": "Relates curvewise positivity to jet generation (Seshadri constants), the pattern behind §2.3."
    },
    {
      "a": "Bakir Farhi",
      "t": "Un lemme de Roth sur les groupes algébriques commutatifs",
      "v": "Preprint, 2006",
      "role": "Separated multidegrees in a Roth lemma, related to the curve argument of §2.",
      "arxiv": "math/0603257"
    },
    {
      "a": "Masayoshi Hata",
      "t": "Rational approximations to π and some other numbers",
      "v": "Acta Arithmetica 63(4), 335–349, 1993",
      "role": "Integral constructions giving $\\mu(\\pi)\\le8.016\\ldots$"
    },
    {
      "a": "Michel Laurent",
      "t": "Sur quelques résultats récents de transcendance",
      "v": "Astérisque 198–200, 209–230, 1991",
      "role": "The interpolation-determinant method that organizes the proof."
    },
    {
      "a": "Michel Laurent",
      "t": "Interpolation determinants of exponential polynomials",
      "v": "Publicationes Mathematicae Debrecen 56(3–4), 457–473, 2000",
      "role": "The Taylor-expansion mechanism that eliminates repeated degrees, used in Lemma 3.3."
    },
    {
      "a": "Robert Lazarsfeld",
      "t": "Positivity in Algebraic Geometry I",
      "v": "Ergebnisse der Mathematik 48, Springer, 2004",
      "role": "Nef plus ample is ample [Corollary 1.4.10], used in §2.3."
    },
    {
      "a": "Carlos H. López Zapata",
      "t": "A continued-fraction criterion for the Flint Hills series, and the integer sequences it generates",
      "v": "Preprint, version 5, September 2026",
      "role": "A criterion that left convergence undecided.",
      "arxiv": "2603.09719"
    },
    {
      "a": "Kurt Mahler",
      "t": "On the approximation of π",
      "v": "Proc. Kon. Ned. Akad. Wetensch. A 56, 30–42, 1953",
      "role": "First finite irrationality exponent for π (42, eventually 30); also applied it to sine-denominator series."
    },
    {
      "a": "Nikos Mantzakouras and Carlos López Zapata",
      "t": "Diophantine FLINT-HILLS series",
      "v": "Preprint, 2025; withdrawn in version 2, September 2026",
      "role": "An earlier convergence claim, withdrawn in September 2026.",
      "arxiv": "2502.03474"
    },
    {
      "a": "Alex Meiburg",
      "t": "Bounds on irrationality measures and the Flint-Hills series",
      "v": "Preprint, 2022",
      "role": "Proves that $\\mu(\\pi)<5/2$ implies convergence [Theorem 2.5].",
      "arxiv": "2208.13356"
    },
    {
      "a": "Maurice Mignotte",
      "t": "Approximations rationnelles de π et quelques autres nombres",
      "v": "Mémoires de la SMF 37, 121–132, 1974",
      "role": "Refines Mahler to exponent 21, eventually 20."
    },
    {
      "a": "Pinaki Mondal",
      "t": "How many zeroes? Counting the number of solutions of systems of polynomials via geometry at infinity",
      "v": "Draft III, version 5, 2021",
      "role": "Bézout bound with local multiplicities, used in Lemma 2.2.",
      "arxiv": "1806.05346"
    },
    {
      "a": "Patrice Philippon",
      "t": "Lemmes de zéros dans les groupes algébriques commutatifs",
      "v": "Bulletin de la SMF 114, 355–383, 1986",
      "role": "Zero estimates by derivative ideals, the model for the persistence step of Proposition 2.3."
    },
    {
      "a": "K. F. Roth",
      "t": "Rational approximations to algebraic numbers",
      "v": "Proceedings of the ICM 1958, Cambridge University Press, 203–210, 1960",
      "role": "Roth’s many-variable method with separated denominators, a model for the separated choices here."
    },
    {
      "a": "V. Kh. Salikhov",
      "t": "On the irrationality measure of π",
      "v": "Russian Mathematical Surveys 63(3), 570–572, 2008",
      "role": "Symmetric integrals giving $\\mu(\\pi)\\le7.606\\ldots$"
    },
    {
      "a": "V. Kh. Salikhov",
      "t": "On the measure of irrationality of the number π",
      "v": "Mathematical Notes 88(4), 563–573, 2010",
      "role": "The full account of the bound $7.606\\ldots$"
    },
    {
      "a": "The Stacks Project Authors",
      "t": "The Stacks Project",
      "v": "stacks.math.columbia.edu, 2026",
      "role": "Standard facts on curves, blowups, Proj and Serre vanishing used in §2."
    },
    {
      "a": "Michel Waldschmidt",
      "t": "Open Diophantine problems",
      "v": "Moscow Mathematical Journal 4(1), 245–305, 2004",
      "role": "Records the conjecture that $\\mu(\\pi)=2$ [p. 265]."
    },
    {
      "a": "Doron Zeilberger and Wadim Zudilin",
      "t": "The irrationality measure of π is at most 7.103205334137…",
      "v": "Moscow Journal of Combinatorics and Number Theory 9(4), 407–419, 2020",
      "role": "The previous published record, $7.1032\\ldots$",
      "arxiv": "1912.06345"
    },
    {
      "a": "Wadim Zudilin",
      "t": "An essay on irrationality measures of π and other logarithms",
      "v": "Preprint, 2004",
      "role": "Explains the arithmetic behind Hata’s bound.",
      "arxiv": "math/0404523"
    }
  ],
  "links": [
    [
      1,
      307.0,
      407.6,
      12.9,
      10.9,
      23
    ],
    [
      1,
      498.9,
      556.3,
      7.5,
      10.9,
      1
    ],
    [
      1,
      364.7,
      686.8,
      7.5,
      10.9,
      1
    ],
    [
      1,
      264.4,
      700.3,
      12.9,
      10.9,
      15
    ],
    [
      2,
      189.0,
      234.4,
      12.9,
      10.9,
      13
    ],
    [
      2,
      265.5,
      288.6,
      12.9,
      10.9,
      16
    ],
    [
      2,
      436.4,
      302.1,
      7.5,
      10.9,
      4
    ],
    [
      2,
      438.8,
      315.7,
      7.5,
      10.9,
      8
    ],
    [
      2,
      130.9,
      342.8,
      12.9,
      10.9,
      25
    ],
    [
      2,
      79.8,
      356.3,
      12.9,
      10.9,
      20
    ],
    [
      2,
      97.3,
      356.3,
      12.9,
      10.9,
      21
    ],
    [
      2,
      315.1,
      369.9,
      12.9,
      10.9,
      24
    ],
    [
      2,
      489.8,
      383.4,
      7.5,
      10.9,
      2
    ],
    [
      2,
      329.8,
      424.1,
      12.9,
      10.9,
      13
    ],
    [
      2,
      331.3,
      437.6,
      7.5,
      10.9,
      5
    ],
    [
      2,
      123.4,
      451.1,
      12.9,
      10.9,
      12
    ],
    [
      2,
      255.5,
      478.2,
      12.9,
      10.9,
      14
    ],
    [
      2,
      250.9,
      491.8,
      7.5,
      10.9,
      3
    ],
    [
      2,
      355.7,
      582.3,
      7.5,
      10.9,
      9
    ],
    [
      2,
      520.8,
      595.8,
      12.9,
      10.9,
      19
    ],
    [
      2,
      171.8,
      644.2,
      6.6,
      9.0,
      3
    ],
    [
      3,
      287.7,
      289.8,
      12.9,
      10.9,
      18
    ],
    [
      3,
      113.6,
      303.3,
      7.5,
      10.9,
      7
    ],
    [
      3,
      284.8,
      344.0,
      7.5,
      10.9,
      6
    ],
    [
      3,
      143.1,
      582.2,
      12.9,
      10.9,
      10
    ],
    [
      6,
      79.8,
      394.9,
      12.9,
      10.9,
      17
    ],
    [
      6,
      136.9,
      408.4,
      12.9,
      10.9,
      17
    ],
    [
      7,
      349.0,
      188.6,
      12.9,
      10.9,
      22
    ],
    [
      8,
      79.8,
      261.6,
      12.9,
      10.9,
      18
    ],
    [
      10,
      79.7,
      93.8,
      7.5,
      10.9,
      6
    ],
    [
      10,
      185.4,
      641.4,
      12.9,
      10.9,
      22
    ],
    [
      11,
      192.7,
      312.8,
      12.9,
      10.9,
      11
    ],
    [
      11,
      190.0,
      439.2,
      12.9,
      10.9,
      22
    ],
    [
      11,
      226.9,
      511.5,
      12.9,
      10.9,
      22
    ],
    [
      12,
      122.6,
      118.1,
      7.5,
      10.9,
      9
    ],
    [
      15,
      460.8,
      265.3,
      12.9,
      10.9,
      10
    ],
    [
      19,
      212.6,
      318.7,
      7.5,
      10.9,
      1
    ],
    [
      19,
      520.8,
      318.7,
      12.9,
      10.9,
      15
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
    792.0,
    792.0,
    792.0
  ]
};
