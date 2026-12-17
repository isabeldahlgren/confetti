const edition = {
  "margins": [
    81,
    531
  ],
  "cover": {
    "title": "Schanuel’s conjecture",
    "authors": "OpenAI",
    "source": "OpenAI preprint · 9 December 2026",
    "page": 1,
    "from": 146,
    "to": 226,
    "question": "How independent are $z$ and $e^z$?",
    "context": "A number $z$ is the integral of $du/u$ along a path from $1$ to $e^z$. Winding the path changes $z$ and keeps $e^z$.",
    "answer": "If $m$ numbers are rationally independent, at least $m$ of the numbers and their exponentials are algebraically independent.",
    "display": "\\mathrm{trdeg}_{\\mathbb Q}\\mathbb Q(z,e^z)\\ge\\mathrm{rk}_{\\mathbb Q}z",
    "abstract": "We prove Schanuel’s conjecture. If $m$ complex numbers are linearly independent over the rationals, then among these numbers and their exponentials at least $m$ are algebraically independent over $\\mathbb Q$. In particular, $e,\\pi,\\log\\pi,e^\\pi,\\pi^e$ are jointly algebraically independent. We also prove the four exponentials conjecture and its strong form. By a theorem of Macintyre and Wilkie, Schanuel’s conjecture implies that the first-order theory of the real exponential field is decidable. The proof treats $z$ as an integral of $du/u$ along a path from $1$ to $e^z$ and uses arithmetic estimates for periods.",
    "story": [
      {
        "title": "Is $e+\\pi$ irrational?",
        "text": "Hermite proved in 1873 that $e$ is transcendental, and Lindemann proved the same for $\\pi$ in 1882. Neither number is a root of a nonzero polynomial with rational coefficients. Yet their sum stayed a mystery: for all anyone could prove, $e+\\pi$ might have been a fraction.",
        "cue": "Scroll or swipe to continue"
      },
      {
        "title": "Count the exponentials too.",
        "text": "Take $m$ numbers with no linear relation over $\\mathbb Q$, and add their exponentials. Schanuel conjectured that at least $m$ of the $2m$ are algebraically independent: no nonzero polynomial over $\\mathbb Q$ vanishes at them. This paper proves it <span class=\"nw\">(Theorem 1.1)</span>. Try it on $1$ and $i\\pi$.",
        "cue": "Scroll or swipe to continue"
      },
      {
        "title": "And $e+\\pi$ is irrational.",
        "text": "At least two of $1,i\\pi,e,-1$ are independent. These must be $e$ and $i\\pi$, as $1$ and $-1$ are algebraic. So no polynomial equation over $\\mathbb Q$ links $e$ and $\\pi$, and their sum is irrational. The theorem also yields an algorithm that decides every first-order statement about the reals with $+,\\cdot,<,\\exp$. The proof exploits that a loop around $0$ changes $z$ but not $e^z$.",
        "cue": "Scroll to begin reading"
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
      5,
      "Differentials"
    ],
    [
      7,
      "Proof strategy"
    ],
    [
      9,
      "A hidden group"
    ],
    [
      11,
      "Symmetry"
    ],
    [
      14,
      "The squeeze"
    ],
    [
      18,
      "End"
    ]
  ],
  "scenes": [
    {
      "key": "bound",
      "page": 1,
      "from": 248,
      "to": 456,
      "label": "The theorem",
      "location": "§1 · Theorem 1.1",
      "title": "At least half of the numbers are independent",
      "takeaway": "Count the inputs together with their exponentials.",
      "intro": "Hermite proved in 1873 that $e$ is transcendental, and Lindemann proved it for $\\pi$ in 1882. Soon after came the theorem of Lindemann and Weierstrass. If algebraic numbers $z_1,\\ldots,z_m$ are linearly independent over $\\mathbb Q$, then $e^{z_1},\\ldots,e^{z_m}$ are algebraically independent: no nonzero polynomial over $\\mathbb Q$ vanishes at them.",
      "answer": "<p>For other inputs this fails, since $e^{i\\pi}=-1$. In the 1960s Schanuel proposed a remedy that should work for all complex numbers: count the inputs together with the outputs [16, 23].</p><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"t1.1\">Theorem 1.1</button> <span class=\"name\">(Schanuel’s conjecture)</span><b class=\"lead\">.</b> For all $z_1,\\ldots,z_m\\in\\mathbb C$,<div class=\"show\">$$\\mathrm{trdeg}_{\\mathbb Q}\\,\\mathbb Q(z_1,\\ldots,z_m,e^{z_1},\\ldots,e^{z_m})\\ \\ge\\ \\mathrm{rk}_{\\mathbb Q}(z_1,\\ldots,z_m).$$</div></p></div><p>Here $\\mathrm{trdeg}$ is the largest number of algebraically independent elements of the field, and $\\mathrm{rk}_{\\mathbb Q}$ is the dimension of the rational span. So if the $m$ inputs are linearly independent over $\\mathbb Q$, at least $m$ of the $2m$ numbers are algebraically independent. <button type=\"button\" class=\"ask\" aria-expanded=\"false\" aria-controls=\"ask-1\">Why the rank, and not simply m?</button><span class=\"aside\" id=\"ask-1\" hidden><span>For $z=(1,2)$ the four numbers are $1,2,e,e^2$. They all lie in $\\mathbb Q(e)$, so the transcendence degree is $1$. The rank is also $1$, because $2=2\\cdot1$.</span></span></p><p>One cannot ask for more: if the inputs are algebraic, only the $m$ outputs are left to be independent. Let us first see what the theorem buys, and then how it is proved.</p>",
      "formula": "",
      "layout": "stack"
    },
    {
      "key": "five",
      "page": 2,
      "from": 201,
      "to": 484,
      "label": "Five constants",
      "location": "§1 · Corollary 1.2",
      "title": "Choose the inputs well, and constants fall out",
      "takeaway": "Ten numbers built from five constants, and five of them must be independent.",
      "intro": "The theorem is strongest when inputs and outputs overlap. Then a few numbers must carry all the independence.",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"c1.2\">Corollary 1.2</button> <span class=\"name\">(Five constants)</span><b class=\"lead\">.</b> The numbers $e$, $\\pi$, $\\log\\pi$, $e^\\pi$ and $\\pi^e$ are algebraically independent over $\\mathbb Q$.</p></div><p><i>Proof.</i> Write down the right table.</p><div class=\"show\">$$\\begin{array}{c|ccccc} z & 1 & i\\pi & \\log\\pi & \\pi & e\\log\\pi\\\\[3pt]\\hline\\rule{0pt}{1.25em} e^z & e & -1 & \\pi & e^\\pi & \\pi^e\\end{array}$$</div><p>Every entry is built from $i$ and the five constants, and $i$ is algebraic. So if the five inputs are linearly independent over $\\mathbb Q$, then the constants must supply five algebraically independent numbers, which means all of them.</p><p>Why are the inputs independent? Here the theorem helps itself. The first two columns show that $e$ and $\\pi$ are algebraically independent. So $\\log\\pi$ is not a fraction $a/b$, as this would give $\\pi^b=e^a$. Now the first three columns show that $e,\\pi,\\log\\pi$ are algebraically independent. A rational relation among all five inputs would be a polynomial relation among these three, so there is none.<span class=\"qed\">$\\square$</span></p><p>Other tables give other constants. <button type=\"button\" class=\"ask\" aria-expanded=\"false\" aria-controls=\"ask-2\">Which table gives 2 to the power π?</button><span class=\"aside\" id=\"ask-2\" hidden><span>The inputs $i\\pi,\\ \\log2,\\ \\pi\\log2$ have outputs $-1,\\ 2,\\ 2^\\pi$. The three inputs are linearly independent over $\\mathbb Q$, so $\\pi$, $\\log2$ and $2^\\pi$ are algebraically independent.</span></span></p>",
      "formula": "",
      "layout": "stack"
    },
    {
      "key": "four",
      "page": 3,
      "from": 78,
      "to": 395,
      "label": "Four exponentials",
      "location": "§1 · Corollary 1.3",
      "title": "Logarithms behave like free variables",
      "takeaway": "A vanishing determinant of independent logarithms must vanish identically.",
      "intro": "Now take the opposite extreme, where every output is algebraic. The outputs contribute nothing, so the inputs must be algebraically independent themselves.",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"c1.3\">Corollary 1.3</button> <span class=\"name\">(Logarithms and four exponentials)</span><b class=\"lead\">.</b> Logarithms of algebraic numbers that are linearly independent over $\\mathbb Q$ are algebraically independent. If $x_1,x_2$ are linearly independent over $\\mathbb Q$, and $y_1,y_2$ are too, then one of the four numbers $e^{x_iy_j}$ is transcendental.</p></div><p>So $\\pi,\\log2,\\log3,\\log5,\\ldots$ satisfy no polynomial relation at all. <button type=\"button\" class=\"ask\" aria-expanded=\"false\" aria-controls=\"ask-3\">What does it say about powers of 2 and 3?</button><span class=\"aside\" id=\"ask-3\" hidden><span>Let $t$ be real and irrational. Take $x=(1,t)$ and $y=(\\log2,\\log3)$. Both pairs are rationally independent, and the four exponentials are $2,3,2^t,3^t$. So $2^t$ and $3^t$ cannot both be algebraic.</span></span></p><p><i>Proof.</i> For the second part, suppose all four $e^{x_iy_j}$ are algebraic. Then each product $x_iy_j$ is a rational linear form $L_{ij}$ in independent logarithms. The matrix $(x_iy_j)$ has rank one, so</p><div class=\"show\">$$\\begin{vmatrix}L_{11}&L_{12}\\\\L_{21}&L_{22}\\end{vmatrix}=0.$$</div><p>The logarithms are free variables, so this is an identity of polynomials. By unique factorization $L_{11}$ is a rational multiple of $L_{12}$ or $L_{21}$. Then $y_1/y_2$ or $x_1/x_2$ is rational, a contradiction [22, 23].<span class=\"qed\">$\\square$</span></p>",
      "formula": "",
      "layout": "stack"
    },
    {
      "key": "decide",
      "page": 3,
      "from": 565,
      "toPage": 4,
      "to": 196,
      "label": "Decidability",
      "location": "§1 · Corollary 1.4",
      "title": "A machine can settle every sentence about the real exponential",
      "takeaway": "A complete list of axioms turns proof search into a decision procedure.",
      "intro": "The last consequence belongs to logic. Consider sentences about the real numbers built from $+,\\cdot,<,\\exp$ and the quantifiers “for all $x$” and “there is $x$”, such as",
      "formula": "\\forall x\\ \\ \\exp(x)\\ge 1+x.",
      "answer": "<p>Tarski found an algorithm that decides all such sentences without $\\exp$. He asked whether one exists with it.</p><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"c1.4\">Corollary 1.4</button> <span class=\"name\">(The real exponential field)</span><b class=\"lead\">.</b> The first-order theory of $(\\mathbb R,<,+,\\cdot,\\exp)$ is decidable.</p></div><p>Macintyre and Wilkie had reduced this to Schanuel’s conjecture for real numbers [17]. A later theorem makes the reason visible. Assuming that conjecture, Berarducci and Gallinaro gave an explicit list of axioms that proves or refutes every sentence [5]. So search for a proof of the sentence and for a proof of its negation, side by side. Exactly one search succeeds.</p><p>So much for what the theorem gives. How can one prove it?</p>",
      "layout": "stack"
    },
    {
      "key": "trade",
      "page": 4,
      "from": 200,
      "to": 278,
      "label": "Linear algebra",
      "location": "§1.1 · Differentials",
      "title": "Trade polynomials for linear algebra",
      "takeaway": "A transcendence degree is the dimension of a space of differentials.",
      "intro": "Algebraic independence is hard to test, because there are so many polynomials. Linear independence is easier, and differentiation takes us from one to the other: $$P(u,v)=0\\quad\\Longrightarrow\\quad P_u\\,du+P_v\\,dv=0.$$ Here $du$ is a formal symbol, one for each $u\\in\\mathbb C$. We allow complex linear combinations, and the only rules are $d(u+v)=du+dv$ and $d(uv)=u\\,dv+v\\,du$, with $d$ zero on $\\mathbb Q$. Then $du=0$ for every algebraic $u$. <button type=\"button\" class=\"ask\" aria-expanded=\"false\" aria-controls=\"ask-4\">Try the square root of 2</button><span class=\"aside\" id=\"ask-4\" hidden><span>From $(\\sqrt2)^2=2$ we get $2\\sqrt2\\;d\\sqrt2=0$, so $d\\sqrt2=0$. In the same way one differentiates the minimal polynomial of any algebraic number.</span></span> Algebraically independent numbers, in contrast, have linearly independent differentials. So for every field $K\\subset\\mathbb C$",
      "formula": "\\mathrm{trdeg}_{\\mathbb Q}K=\\dim_{\\mathbb C}\\,\\mathrm{span}\\,\\{du:u\\in K\\}.",
      "answer": "<p>Take $K:=\\mathbb Q(z,e^z)$, the field generated by all the $z_j$ and $e^{z_j}$. <span class=\"key\">To prove Schanuel’s conjecture, it is enough to find $\\mathrm{rk}_{\\mathbb Q}z$ linearly independent differentials in this span.</span> Which ones should we try?</p>",
      "layout": "stack"
    },
    {
      "key": "diff",
      "page": 4,
      "from": 279,
      "to": 560,
      "label": "Broken chain rule",
      "location": "§1.1 · Theorem 1.5",
      "title": "The chain rule breaks, as freely as it can",
      "takeaway": "The forms w(z) are as independent as the numbers z.",
      "intro": "The rules for $d$ know nothing of limits, so they need not respect $\\exp$. Indeed $d(e^1)\\ne0$, because $e$ is transcendental, although $d1=0$. This looks like a defect, but it is where the proof begins. Measure the failure of the chain rule by",
      "formula": "w(z):=dz-\\frac{d(e^z)}{e^z}",
      "answer": "<p>From $e^{z+z^\\prime}=e^ze^{z^\\prime}$ we get $w(z+z^\\prime)=w(z)+w(z^\\prime)$. So rational linear relations among the $z_j$ pass to the $w(z_j)$. The main theorem says that there are no others, even with complex coefficients.</p><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"t1.5\">Theorem 1.5</button> <span class=\"name\">(Differential independence)</span><b class=\"lead\">.</b> For all $z_1,\\ldots,z_m\\in\\mathbb C$,<div class=\"show\">$$\\dim_{\\mathbb C}\\,\\mathrm{span}\\,\\{w(z_1),\\ldots,w(z_m)\\}=\\mathrm{rk}_{\\mathbb Q}(z_1,\\ldots,z_m).$$</div></p></div><p>In other words, the chain rule can fail in any additive way we like. <button type=\"button\" class=\"ask\" aria-expanded=\"false\" aria-controls=\"ask-5\">What does it say about a single number?</button><span class=\"aside\" id=\"ask-5\" hidden><span>For $z=1$ we get $w(1)=-de/e$, which is not zero because $e$ is transcendental. For $z=i\\pi$ we get $w(i\\pi)=d(i\\pi)$, which is not zero because $\\pi$ is transcendental. So the two smallest cases are the theorems of Hermite and Lindemann.</span></span> Schanuel’s conjecture follows at once. All the $w(z_j)$ lie in the span of the differentials of $K$, whose dimension is $\\mathrm{trdeg}_{\\mathbb Q}K$. So this is at least $\\mathrm{rk}_{\\mathbb Q}z$. <span class=\"key\">From here on, the goal is Theorem 1.5.</span></p>",
      "layout": "stack"
    },
    {
      "key": "loops",
      "page": 5,
      "from": 292,
      "to": 356,
      "label": "Loops",
      "location": "§1.1 · Path integrals",
      "title": "What the exponential forgets",
      "takeaway": "A loop around 0 changes z and leaves its exponential alone.",
      "intro": "Where could so much independence come from? One picture will guide us. A number $z$ is an integral of $du/u$ along a path from $1$ to $y:=e^z$.",
      "formula": "z=\\int_1^{y}\\frac{du}u,\\qquad \\theta:=\\oint\\frac{du}u=2\\pi i",
      "answer": "One more loop around $0$ adds $\\theta$ to $z$, and $y$ does not notice. We shall use this freedom twice: first in geometry, where path and loop vary, and then in arithmetic, where Galois symmetries shuffle the paths.",
      "layout": "stack"
    },
    {
      "key": "shortest",
      "page": 5,
      "from": 363,
      "toPage": 6,
      "to": 298,
      "label": "Proof strategy",
      "location": "§1.2 · Outline",
      "title": "Proof strategy: find an integer vector that cannot exist",
      "takeaway": "A shortest counterexample forbids every integer vector with first entry zero.",
      "intro": "Suppose that Theorem 1.5 fails. Adding $\\theta=2\\pi i$ to a counterexample leaves it one, so take a shortest list $\\theta,z_1,\\ldots,z_s$ that is linearly independent over $\\mathbb Q$, while $w(\\theta),w(z_1),\\ldots,w(z_s)$ are linearly dependent over $\\mathbb C$. Put $y_i:=e^{z_i}$. Each derivation $\\delta$ turns these forms into a vector. Because of the dependence, the vectors fill only a proper subspace $A$:",
      "formula": "\\Big(\\delta\\theta,\\ \\delta z_1-\\frac{\\delta y_1}{y_1},\\ \\ldots,\\ \\delta z_s-\\frac{\\delta y_s}{y_s}\\Big)\\in A\\subsetneq\\mathbb C^{s+1}",
      "answer": "<span class=\"key\">Claim: $A$ contains no vector $(0,n)$ with a nonzero $n\\in\\mathbb Z^s$.</span> Suppose it did, and project along this vector. Since $n$ is integral, the projection amounts to replacing $z_1,\\ldots,z_s$ by $s-1$ integer combinations of them. This shorter list is no counterexample, so the projection of $A$ is everything. But $A$ also contains the direction that we projected away. So $A$ is the whole space, a contradiction.<span class=\"gap\"></span>We shall find such a vector in $A$ anyway, and this will prove the theorem. Where do integers come from? In complex analysis they appear as orders of zeros and poles, that is, as residues of $dy/y$. To take residues we need an algebraic variety on which some $y_i$ has a zero or a pole. A hidden group will provide it.",
      "layout": "stack"
    },
    {
      "key": "affine",
      "page": 6,
      "from": 593,
      "toPage": 7,
      "to": 464,
      "label": "The map Φ",
      "location": "§2 · The affine group",
      "title": "Set the numbers in motion",
      "takeaway": "The forbidden vectors would be velocities of a map into a group.",
      "intro": "The vectors in $A$ are velocities. To see of what, let the numbers move. Let $W$ be the variety of all $(t,z,y)$ that satisfy every polynomial relation over $\\overline{\\mathbb Q}$ which holds at our point $x:=(\\theta,z,y)$. On $W$ the period $t$ need not be $2\\pi i$, and $z$ need not be a logarithm of $y$. Measure both discrepancies, in units of the loop:",
      "formula": "\\Phi(t,z,y):=\\Big(\\frac t\\theta,\\ \\frac{z-\\log y}\\theta\\Big)",
      "answer": "<p>At $x$ there is no discrepancy, and $\\Phi(x)=(1,0)$. The velocities of $\\Phi$ at $x$ are the vectors of $A$, divided by $\\theta$. <span class=\"key\">So $A$ is the tangent space to the image of $\\Phi$.</span></p><p>The values $(a,b)$ of $\\Phi$ lie in a group, the group $M$ of affine maps $v\\mapsto av+b$. <button type=\"button\" class=\"ask\" aria-expanded=\"false\" aria-controls=\"ask-6\">What does this group have to do with loops?</button><span class=\"aside\" id=\"ask-6\" hidden><span>A pair $(a,b)$ stretches the loop by $a$ and adds $b_i$ loops to the $i$th path. Doing this twice gives $$(a,b)(a^\\prime,b^\\prime)=(aa^\\prime,\\,b+ab^\\prime),$$ which is the composition of affine maps.</span></span> So the image of $\\Phi$ is a small surface in $M$ through the identity. Does it contain a subgroup?</p>",
      "layout": "stack"
    },
    {
      "key": "residue",
      "page": 7,
      "from": 465,
      "toPage": 8,
      "to": 481,
      "label": "Residues",
      "location": "§2 · Proposition 2.1",
      "title": "A subgroup would give us the integers",
      "takeaway": "The residue of dy/y is an order of vanishing, which is an integer.",
      "intro": "It does, provided that some $y_i$ is transcendental. We may call it $y_1$.",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"p2.1\">Proposition 2.1</button> <span class=\"name\">(A subgroup in the image)</span><b class=\"lead\">.</b> If $y_1$ is transcendental, there is an algebraic subgroup $H$ of $M$ that lies, near the identity, in the image of $\\Phi$ near $x$. Some direction in $W$ at $x$ is carried into $H$ by $\\Phi$, and $y_1$ changes along it.</p></div><p>The proof will occupy us until the end. First let us see why this is enough.</p><p>Take the points that $\\Phi$ sends into $H$, record each with its value $(a,b)$, and let $G$ be the smallest algebraic variety containing these pairs. On $G$ the logarithm disappears from the form</p><div class=\"show\">$$\\theta\\,dF:=dz-\\frac{dy}y-\\theta\\,db.$$</div><p>Since $y_1$ is not constant on $G$, it has a zero or a pole on a compactification. There $dz$ and $db$ have no residue, while $dy_i/y_i$ has as residue the order $m_i$ of $y_i$. <button type=\"button\" class=\"ask\" aria-expanded=\"false\" aria-controls=\"ask-7\">How does a residue count zeros?</button><span class=\"aside\" id=\"ask-7\" hidden><span>The function $y=\\xi^2(1+\\xi)$ has a double zero at $\\xi=0$, and $$\\frac{dy}y=\\frac{2\\,d\\xi}\\xi+\\frac{d\\xi}{1+\\xi}.$$ The residue, which is the coefficient of $d\\xi/\\xi$, is $2$. For $z=\\xi^{-1}+3\\xi$ we get $dz=(-\\xi^{-2}+3)\\,d\\xi$. There is no $1/\\xi$ term, so the residue is $0$.</span></span> So $-\\theta\\,dF$ has residue $m\\in\\mathbb Z^s$ with $m_1\\ne0$.</p><p>The values of $dF$ fill the same subspace of $\\mathbb C^s$ at every general point of $G$, and a residue cannot leave it [21]. Back near $x$, where the velocities of $H$ already belong to $\\Phi$, this puts $(0,m)$ into $A$. That vector was forbidden. <span class=\"key\">So all that remains is to find $H$.</span></p>",
      "formula": "",
      "layout": "stack"
    },
    {
      "key": "roots",
      "page": 9,
      "from": 370,
      "to": 700,
      "label": "Roots and loops",
      "location": "§3.2 · Galois action",
      "title": "Galois symmetries add loops to paths",
      "takeaway": "Adding a loop multiplies the marked root by a root of unity.",
      "intro": "Where there is a group, look for a symmetry. Here it comes from arithmetic. Follow an <span class=\"nw\">$N$th</span> root along the path from $1$ to $y_i$, starting at $1$. One more loop around $0$ multiplies its final value by $e^{2\\pi i/N}$. So the roots remember the path, which $y_i$ itself forgets.",
      "answer": "A Galois symmetry $g$ fixes $y_i$ and permutes its <span class=\"nw\">$N$th</span> roots, as if it had added $b_i(g)$ loops to the path. Taking $N=2,4,8,\\ldots$ makes $b_i(g)$ a <span class=\"nw\">$2$-adic</span> integer. On the loop itself $g$ acts as multiplication by a <span class=\"nw\">$2$-adic</span> number $a(g)$. <span class=\"key\">So every symmetry gives a pair $(a,b)$, and the pairs multiply as in $M$.</span>",
      "formula": "",
      "layout": "stack"
    },
    {
      "key": "kummer",
      "page": 10,
      "from": 190,
      "toPage": 11,
      "to": 272,
      "label": "Kummer image",
      "location": "§3.2 · Lemma 3.1",
      "title": "There are as many symmetries as there can be",
      "takeaway": "Only multiplicative relations among the endpoints constrain the action.",
      "intro": "Let $\\Gamma$ be the group of all these pairs $(a,b)$, over a base field $K$ that contains the $y_i$, and let $\\ell_i$ be the chosen logarithm of $y_i$. One thing clearly restricts $\\Gamma$. If $y_2=y_1^2$ and $\\ell_2=2\\ell_1$, then a symmetry that adds $b_1$ loops to the first path must add $2b_1$ to the second. Nothing else does.",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"l3.1\">Lemma 3.1</button> <span class=\"name\">(Kummer image)</span><b class=\"lead\">.</b> Write $y^\\lambda:=y_1^{\\lambda_1}\\cdots y_s^{\\lambda_s}$ for $\\lambda\\in\\mathbb Z^s$, and let $L$ be the set of $\\lambda$ for which $y^\\lambda$ is a root of unity. Then $r_\\lambda:=\\lambda\\ell/\\theta$ is rational for $\\lambda\\in L$, and the Zariski closure of $\\Gamma$ is the group<div class=\"show\">$$H=\\{(a,b)\\in M:\\lambda b=r_\\lambda(a-1)\\text{ for all }\\lambda\\in L\\}.$$</div></p></div><p>So arithmetic hands us an algebraic group. <button type=\"button\" class=\"ask\" aria-expanded=\"false\" aria-controls=\"ask-8\">What do the numbers 2 and 4 give?</button><span class=\"aside\" id=\"ask-8\" hidden><span>For $y=(2,4)$ we have $y_1^2y_2^{-1}=1$, so $\\lambda=(2,-1)$. With the real logarithms $r_\\lambda=0$, and the equation is $2b_1=b_2$. Now let the path to $4$ wind once more around $0$. Then $\\ell_2=\\log4+\\theta$ and $r_\\lambda=-1$, so the equation becomes $2b_1-b_2=1-a$.</span></span> The $y_i$ may be numbers or functions, and we shall need both.</p><p>Why are there no other equations? Suppose that a further linear relation held between the $b_i$. Then $K$ would contain <span class=\"nw\">$2^j$th</span> roots of suitable products of the $y_i$, for every $j$. But all such roots lie in one finitely generated group, by Dirichlet’s unit theorem. There only a root of unity has <span class=\"nw\">$2^j$th</span> roots for every $j$. So the relation came from some $y^\\lambda$ after all.</p>",
      "formula": "",
      "layout": "stack"
    },
    {
      "key": "algebraic",
      "page": 11,
      "from": 279,
      "toPage": 12,
      "to": 247,
      "label": "Algebraic endpoints",
      "location": "§3.3 · Proposition 3.2",
      "title": "First case: all the exponentials are algebraic",
      "takeaway": "Symmetry moves evaluation at the identity so widely that no relation survives.",
      "intro": "We assumed that some $y_i$ is transcendental. What if none is? Then symmetry alone settles the matter.",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"p3.2\">Proposition 3.2</button> <span class=\"name\">(Algebraic endpoints)</span><b class=\"lead\">.</b> If $\\theta,z_1,\\ldots,z_s$ are linearly independent over $\\mathbb Q$ and all $e^{z_i}$ are algebraic, then $\\theta,z_1,\\ldots,z_s$ are algebraically independent.</p></div><p>Symmetry spreads a relation at one point to all points. If some $y^\\lambda$ with $\\lambda\\ne0$ were a root of unity, then $\\lambda z$ would be a rational multiple of $\\theta$, which is excluded. So Lemma 3.1 gives no equations, and $\\Gamma$ is dense in $M$.</p><p>Now evaluate polynomials on $M$ at the identity. The symmetries move this to evaluation at the points of $\\Gamma$, and only the zero polynomial vanishes at all of them. Integration over loop and paths turns the identity into the point $(\\theta,z_1,\\ldots,z_s)$. The fixed line test, a theorem quoted from the companion paper [19], says that a functional which symmetry moves this widely kills no nonzero polynomial over $\\overline{\\mathbb Q}$. So there is no relation.</p><p>So here $w(\\theta)=d\\theta$ and $w(z_i)=dz_i$ are linearly independent. <span class=\"key\">A shortest counterexample must have a transcendental $y_1$.</span></p>",
      "formula": "",
      "layout": "stack"
    },
    {
      "key": "sandwich",
      "page": 12,
      "from": 253,
      "to": 426,
      "label": "Two inclusions",
      "location": "§4 · Display (4.1)",
      "title": "Second case: trap a group between two images",
      "takeaway": "The sheet lies inside the group, and the group inside the image of W.",
      "intro": "Now $y_1$ is transcendental. Approach $x$ by small pieces $S$ of algebraic varieties in $W$, called sheets, on which $y_1$ varies. For the functions $y_i$ on $S$, Lemma 3.1 gives a group $H$. Pick $p$ in $S$, put $\\Phi_p(w):=\\Phi(p)^{-1}\\Phi(w)$, and let $Y_p$ be the image of $W$ near $p$. We want, near the identity,",
      "formula": "\\Phi_p(S)\\ \\subseteq\\ H\\ \\subseteq\\ Y_p",
      "answer": "Together the two inclusions are Proposition 2.1, at $p$ instead of $x$. The first will follow because a number can be too small not to be zero, and the second by counting zeros in two ways.",
      "layout": "stack"
    },
    {
      "key": "exact",
      "page": 12,
      "from": 434,
      "toPage": 14,
      "to": 474,
      "label": "The first inclusion",
      "location": "§4.2 · Inclusion (4.1)",
      "title": "The first inclusion: too small not to be zero",
      "takeaway": "A polynomial that is tiny on the sheet must vanish there.",
      "intro": "An integer of absolute value less than $1$ is zero. Much of transcendence theory rests on this remark, and so does the first inclusion.<span class=\"gap\"></span>The companion paper [19] provides sheets $S_k$, for $k\\to\\infty$, on which polynomials behave a little like integers. If a polynomial has bounded degree and small coefficients, then at each point of $S_k$ it is either zero or at least $\\exp(-k^\\gamma)$ in size, with a fixed $\\gamma<1$. Yet $S_k$ lies much closer to $x$ than that, within $o(e^{-Ck})$ for every $C$.<span class=\"gap\"></span>Take an equation $\\lambda b=r(a-1)$ of $H$. It expresses the relation $\\lambda\\log y=r\\theta$ on the sheet, and [19] shows that $\\lambda$ and $r$ can be chosen small. Therefore, on $S_k$,",
      "formula": "\\lambda z-rt=\\lambda(z-\\log y)+r(\\theta-t)",
      "answer": "The right side vanishes at $x$, so on the sheet it is smaller than $\\exp(-k^\\gamma)$. The left side is a polynomial with small coefficients. Hence it is exactly zero. Dividing by $\\theta$, we get $$\\lambda\\,\\frac{z-\\log y}\\theta=r\\Big(\\frac t\\theta-1\\Big),$$ which says that $\\Phi=(a,b)$ satisfies the equation of $H$. So $\\Phi$ maps the sheet into $H$, and since $H$ is a group, $\\Phi_p$ does too.",
      "layout": "stack"
    },
    {
      "key": "contact",
      "page": 14,
      "from": 643,
      "toPage": 17,
      "to": 143,
      "label": "A lower bound",
      "location": "§5 · Lemma 5.1",
      "title": "The second inclusion: count zeros in two ways",
      "takeaway": "If the group is not in the image, almost every polynomial vanishes to full order.",
      "intro": "Suppose that $H\\not\\subseteq Y_p$ near the identity. We shall bound one number from below by geometry and from above by arithmetic, and the bounds will clash.<span class=\"gap\"></span>Let $h$ be the dimension of $H$, and let $Q_d$ be the space of polynomials of degree at most $d$ on $H$. Its dimension is at least $d^h/h!$. Choose a basis adapted to the order of vanishing on $H\\cap Y_p$ at the identity. Cut the orders off at $n:=Ld$, for an integer $L$ to be chosen later, and let $\\mu$ be their average.<span class=\"gap\"></span>Since $H\\cap Y_p$ has smaller dimension than $H$, few conditions are needed to vanish on it to high order. At most $C_1n^{h-1}$ basis elements have order below $n$. <button type=\"button\" class=\"ask\" aria-expanded=\"false\" aria-controls=\"ask-9\">What if H is a line?</button><span class=\"aside\" id=\"ask-9\" hidden><span>Then $H$ meets $Y_p$ in a point, with a multiplicity of at most $C_1$. Only $C_1$ conditions are needed to vanish there to any order. So all but $C_1$ of the $d+1$ basis polynomials have the full order $Ld$.</span></span> All the others count $Ld$ in the average, so",
      "formula": "\\mu\\ \\ge\\ Ld-C_1h!\\,L^h.",
      "answer": "For large $d$ this is almost as large as an average can be. The delicate point is that one constant $C_1$ must serve all points $p$ and all groups $H$ (Lemma 5.1). This holds because, by Hilbert’s basis theorem, a fixed number of Taylor coefficients decides whether $H\\subseteq Y_p$.",
      "layout": "stack"
    },
    {
      "key": "collision",
      "page": 17,
      "from": 149,
      "toPage": 20,
      "to": 540,
      "label": "The collision",
      "location": "§6 · Proposition 6.1",
      "title": "Symmetry does not allow so many zeros",
      "takeaway": "The lower bound has the larger slope, so the inclusion cannot fail.",
      "intro": "Now we bound the same average from above. Evaluation at the identity kills every polynomial of positive order. The symmetries in $\\Gamma$ move this evaluation, and, as in the first case, the moved evaluations span the whole dual space of $Q_d$. We can realize them by evaluating at the identity again, but for conjugate points of the sheet, which satisfy the same algebraic equations. A mean order bound from the companion paper [19] compares these points and limits how much vanishing they allow. The result is Proposition 6.1: for a fixed $\\eta_0>0$,",
      "formula": "Ld-C_1h!\\,L^h\\ \\le\\ \\mu\\ \\le\\ \\frac{3-\\eta_0}{\\eta_0}\\,d",
      "answer": "The point is that $L$ does not appear on the right. We cut off the orders at $Ld$, but arithmetic does not care how far we look.<span class=\"gap\"></span>So choose $L$ larger than the slope $(3-\\eta_0)/\\eta_0$, and then $d$ large. The left side overtakes the right, which is impossible. <button type=\"button\" class=\"ask\" aria-expanded=\"false\" aria-controls=\"ask-10\">When do the bounds cross?</button><span class=\"aside\" id=\"ask-10\" hidden><span>Take $h=1$, $\\eta_0=1$ and $C_1=3$, so that the slope on the right is $2$. With $L=4$ the inequality reads $4d-12\\le\\mu\\le2d$. It fails as soon as $d>6$.</span></span> Hence $H\\subseteq Y_p$, once the sheet $S_k$ is close enough to $x$ for these $L$ and $d$. <span class=\"key\">Both inclusions hold.</span>",
      "layout": "stack"
    },
    {
      "key": "end",
      "page": 20,
      "from": 541,
      "toPage": 21,
      "to": 201,
      "label": "Back to the point",
      "location": "§7 · Conclusion",
      "title": "Back to the point, and the circle closes",
      "takeaway": "A generic point inherits what holds arbitrarily close to it.",
      "intro": "We have found groups at points $p$ as close to $x$ as we like, but not yet at $x$. To have such a group is an algebraic condition on $p$ with coefficients in $\\overline{\\mathbb Q}$ (Lemma 5.1), and $x$ satisfies no equations except those of $W$. So the condition holds at $x$ as well. This proves Proposition 2.1, and with it everything else:",
      "formula": "\\text{loops}\\ \\to\\ \\Gamma\\ \\to\\ H\\ \\to\\ (0,m)\\in A\\ \\to\\ \\text{Theorem 1.5}",
      "answer": "<p>Galois symmetries add loops to paths, and they generate an algebraic group. Counting zeros in two ways places this group in the image of $\\Phi$. Along the group some $y_i$ has a zero or a pole, and the residue there is an integer vector that cannot exist. So the $w(z_j)$ are as independent as the $z_j$, which is Schanuel’s conjecture in the language of differentials. All of it starts from a loop that $e^z$ cannot see.</p><p>A word of caution. The fixed line test, the sheets with their gap, the bound on the equations of $H$ and the mean order bound are quoted from a companion preprint [19], so checking the proof means checking that paper too. These slides explain the argument as printed and do not certify it.</p>",
      "layout": "stack"
    }
  ],
  "results": [
    {
      "id": "t1.1",
      "label": "Theorem 1.1",
      "name": "Schanuel’s conjecture",
      "page": 1,
      "formal": "For any $z=(z_1,\\ldots,z_m)\\in\\mathbb C^m$,\n@\\mathrm{trdeg}_{\\mathbb Q}\\mathbb Q(z_1,\\ldots,z_m,e^{z_1},\\ldots,e^{z_m})\\ \\ge\\ \\mathrm{rk}_{\\mathbb Q}z.",
      "plain": "If $m$ numbers are rationally independent, at least $m$ of the numbers and their exponentials are algebraically independent.",
      "from": 389,
      "to": 425,
      "uses": [
        "t1.5"
      ]
    },
    {
      "id": "c1.2",
      "label": "Corollary 1.2",
      "name": "Five constants",
      "page": 2,
      "formal": "The numbers $e,\\pi,\\log\\pi,e^\\pi,\\pi^e$ are algebraically independent over $\\mathbb Q$. Here $\\log\\pi$ is real and $\\pi^e=\\exp(e\\log\\pi)$.",
      "plain": "No nonzero polynomial with rational coefficients vanishes at these five constants.",
      "from": 288,
      "to": 318,
      "uses": [
        "t1.1"
      ]
    },
    {
      "id": "c1.3",
      "label": "Corollary 1.3",
      "name": "Four exponentials",
      "page": 3,
      "formal": "Rationally independent logarithms of nonzero algebraic numbers are algebraically independent. In particular, $\\pi$ and the real logarithms of all primes are algebraically independent.\nIf each of the pairs $x_1,x_2$ and $y_1,y_2$ in $\\mathbb C$ is linearly independent over $\\mathbb Q$, some $e^{x_iy_j}$ is transcendental. If each pair is linearly independent over $\\overline{\\mathbb Q}$, some $x_iy_j$ lies outside the $\\overline{\\mathbb Q}$-span of $1$ and all logarithms of algebraic numbers.",
      "plain": "Logarithms of algebraic numbers satisfy only the relations forced by rational ones. Two independent pairs give four exponentials that are not all algebraic.",
      "from": 78,
      "to": 156,
      "uses": [
        "t1.1"
      ]
    },
    {
      "id": "c1.4",
      "label": "Corollary 1.4",
      "name": "Decidable real exponential",
      "page": 3,
      "formal": "The first-order theory of $(\\mathbb R,<,+,\\cdot,\\exp)$ is decidable. It is axiomatized by the ordered field axioms, definable completeness and $\\exp^\\prime=\\exp$, $\\exp(0)=1$. Definable completeness means that every nonempty set that is bounded above and described by a formula has a least upper bound.",
      "plain": "An algorithm decides every first-order sentence about the real numbers with addition, multiplication, order and the exponential function.",
      "from": 633,
      "to": 701,
      "uses": [
        "t1.1"
      ]
    },
    {
      "id": "t1.5",
      "label": "Theorem 1.5",
      "name": "Differential independence",
      "page": 4,
      "formal": "For any finite complex tuple $z$, the complex span of the $w(z_j)$ has dimension $\\mathrm{rk}_{\\mathbb Q}z$. Equivalently, for each additive $f:\\mathbb C\\to\\mathbb C$ there is a field derivation $\\delta$ on $\\mathbb C$ with $\\delta z-\\delta(e^z)/e^z=f(z)$ for every $z$.",
      "plain": "The failure of the chain rule for the exponential can be prescribed freely, as long as it is additive.",
      "from": 394,
      "to": 434,
      "uses": [
        "p2.1",
        "p3.2"
      ]
    },
    {
      "id": "p2.1",
      "label": "Proposition 2.1",
      "name": "Subgroup in the image",
      "page": 7,
      "formal": "Suppose $\\theta,z_1,\\ldots,z_s$ are rationally independent and $y_1$ is transcendental. Then there are an algebraic subgroup $H$ of $M$ and a direction $v$ in $W$ at $x$ such that\n(1) near the identity, $H$ lies in the image of $\\Phi$ near $x$;\n(2) the velocity of $\\Phi$ along $v$ lies in $\\mathrm{Lie}\\,H$, and $dy_1(v)\\ne0$.",
      "plain": "Near the starting point, the image of $\\Phi$ contains a small piece of an algebraic group, and one endpoint really moves over that piece.",
      "from": 509,
      "to": 563,
      "uses": [
        "i4.1",
        "l5.1",
        "l5.2",
        "p6.1"
      ]
    },
    {
      "id": "l3.1",
      "label": "Lemma 3.1",
      "name": "Kummer image",
      "page": 10,
      "formal": "Let $L$ be the set of integer rows $\\lambda$ for which $y^\\lambda$ is a root of unity. For these, $r_\\lambda:=\\lambda\\ell/\\theta$ is a rational number. The Zariski closure of $\\Gamma$ is the group\n@H=\\{(a,b)\\in M:\\lambda b=r_\\lambda(a-1)\\text{ for all }\\lambda\\in L\\}.\nIt stays the same when $K$ is replaced by a finite extension.",
      "plain": "The action of Galois on loops and paths is as large as the multiplicative relations among the endpoints allow.",
      "from": 237,
      "to": 328
    },
    {
      "id": "p3.2",
      "label": "Proposition 3.2",
      "name": "Algebraic endpoints",
      "page": 11,
      "formal": "If $\\theta,z_1,\\ldots,z_s$ are rationally independent and the $e^{z_i}$ are algebraic, then $\\theta,z_1,\\ldots,z_s$ are algebraically independent.",
      "plain": "Logarithms of algebraic numbers, together with $2\\pi i$, satisfy no polynomial relation unless they satisfy a rational linear one.",
      "from": 670,
      "to": 698,
      "uses": [
        "l3.1"
      ]
    },
    {
      "id": "i4.1",
      "label": "Inclusion (4.1)",
      "name": "Branch inside the group",
      "page": 12,
      "formal": "For large $k$ and every $p\\in S$, the map $\\Phi_p$ sends $S$, near $p$, into $H$.",
      "plain": "The first inclusion of display (4.1), proved at the end of the first part of §4.2. It says that the branch, moved to the identity, lies in its own group. The second inclusion is part of the proof of Proposition 2.1.",
      "from": 344,
      "to": 359,
      "uses": [
        "l3.1"
      ]
    },
    {
      "id": "l5.1",
      "label": "Lemma 5.1",
      "name": "Uniform order of contact",
      "page": 15,
      "formal": "After shrinking $W$, there is a constant $C_1$ such that for all $p$ in $W$, all groups $H$ cut out by equations $\\lambda b=r(a-1)$, and all $j\\ge1$: if $H\\not\\subseteq Y_p$ near the identity, then $N_j\\le C_1\\,j^{h-1}$.\nMoreover, the points $p$ that have such a group with $H\\subseteq Y_p$, and a direction carried into $H$ along which $y_1$ changes, form a constructible set over $\\overline{\\mathbb Q}$.",
      "plain": "If the group is not inside the image, their intersection keeps few Taylor coefficients, with one bound for all points and groups.",
      "from": 161,
      "to": 313
    },
    {
      "id": "l5.2",
      "label": "Lemma 5.2",
      "name": "Jets on the intersection",
      "page": 16,
      "formal": "For $1\\le j\\le n$, the space $F^j$ consists of exactly those polynomials in $Q_d$ that vanish to order at least $j$ on $H\\cap Y_p$ at the identity.",
      "plain": "The $j$th step consists of the polynomials on $H$ that vanish to order at least $j$ on $H\\cap Y_p$.",
      "from": 543,
      "to": 632
    },
    {
      "id": "p6.1",
      "label": "Proposition 6.1",
      "name": "Mean jet order",
      "page": 17,
      "formal": "There is a constant $\\eta_0>0$, independent of $d$ and $n$, such that for fixed $d,n$ and all large $k$, everywhere on the fine sheet,\n@\\mu\\ \\le\\ \\frac{3-\\eta_0}{\\eta_0}\\,d.",
      "plain": "On average, polynomials of degree at most $d$ on $H$ vanish on $H\\cap Y_p$ to order at most a constant times $d$.",
      "from": 352,
      "to": 411,
      "uses": [
        "l5.2"
      ]
    }
  ],
  "definitions": {
    "algebraically independent|algebraic independence": "Numbers are algebraically independent if no nonzero polynomial with rational coefficients vanishes at them. Over another field, use coefficients from that field.",
    "rationally independent|rational independence": "Numbers are rationally independent if no linear combination with rational coefficients is zero, except the one with all coefficients zero.",
    "transcendental": "A number is transcendental if it is not a root of a nonzero polynomial with rational coefficients. Otherwise it is algebraic.",
    "transcendence degree": "The largest number of algebraically independent elements of a field.",
    "field derivation|derivation|derivations": "An additive map $\\delta:\\mathbb C\\to\\mathbb C$ with $\\delta(uv)=u\\,\\delta v+v\\,\\delta u$. It need not be continuous.",
    "loop|loops": "The positive circuit around $0$ in the plane with $0$ removed. Its integral of $du/u$ is $\\theta=2\\pi i$.",
    "affine group": "The group $M$ of pairs $(a,b)$ of a nonzero scalar and a vector, with $(a,b)(a^\\prime,b^\\prime)=(aa^\\prime,b+ab^\\prime)$.",
    "residue": "The coefficient of $d\\xi/\\xi$ in the expansion of a differential form at $\\xi=0$.",
    "Zariski closure": "The smallest algebraic variety that contains a given set. A set is Zariski dense in a variety if this closure is the whole variety.",
    "fixed line test": "A result quoted from the companion paper (reference 19, Corollary 7.2). If the Galois translates of a functional span the whole dual space after every finite extension, then, carried over to the periods, it kills no nonzero algebraic vector.",
    "order of contact": "The order to which an equation of one set vanishes along another set at a common point.",
    "constructible set|constructible": "A finite union of sets, each given by finitely many polynomial equations and inequations.",
    "periods|period": "An integral of an algebraic differential form over a path or cycle. Here the form is $du/u$.",
    "Galois symmetry|Galois symmetries": "An automorphism of an algebraically closed field that fixes the base field. It permutes the roots of every polynomial over the base field.",
    "2-adic": "Concerning the completion $\\mathbb Q_2$ of the rational numbers, where a number is small if it is divisible by a high power of two.",
    "algebraic subgroup|algebraic group": "A group cut out by polynomial equations.",
    "differential|differentials": "The formal symbols $du$, for complex numbers $u$, subject only to the sum and product rules, together with their complex linear combinations.",
    "sheet|sheets|fine sheet|fine sheets": "An analytic branch of an algebraic variety, closer to $x$ than $e^{-Ck}$ for every $C$, on which polynomials with small coefficients cannot take small nonzero values."
  },
  "symbols": {
    "θ": "The integral of $du/u$ around the loop, $2\\pi i$.",
    "Φ": "The comparison map from $W$ to the affine group $M$.",
    "Γ": "The group of all pairs $(a,b)$ by which Galois acts on the loop and the paths.",
    "ω": "The algebraic form $\\Phi^{-1}d\\Phi$.",
    "W": "The variety of all $(t,z,y)$ with the algebraic relations of $(\\theta,z,e^z)$.",
    "δ": "A field derivation of the complex numbers."
  },
  "references": [
    {
      "a": "M. Artin, A. Grothendieck and J.-L. Verdier (eds.)",
      "t": "Théorie des topos et cohomologie étale des schémas (SGA 4)",
      "v": "Lecture Notes in Mathematics 269, 270, 305, Springer, 1972–1973",
      "role": "Supplies the comparison theorem used to read the Galois action on paths from roots of the endpoints."
    },
    {
      "a": "J. Ax",
      "t": "On Schanuel’s conjectures",
      "v": "Annals of Mathematics (2) 93 (1971), 252–268",
      "role": "Proves the differential analogue that the paper compares with Theorem 1.5."
    },
    {
      "a": "B. Bakker and J. Tsimerman",
      "t": "Functional transcendence of periods and the geometric André–Grothendieck period conjecture",
      "v": "Forum of Mathematics, Sigma 13 (2025), e97, 1–24",
      "role": "Treats several paths that share a common loop, for multiplicatively independent endpoints."
    },
    {
      "a": "F. Baril Boudreau and A. Perucca",
      "t": "Kummer theory for function fields",
      "v": "Journal of Number Theory 271 (2025), 504–525",
      "role": "Studies degrees of extensions by roots over function fields, for comparison with Lemma 3.1.",
      "arxiv": "2407.10783"
    },
    {
      "a": "A. Berarducci and F. Gallinaro",
      "t": "On the elementary theory of the real exponential field",
      "v": "Preprint, 2026",
      "role": "Proves completeness of the axioms in Corollary 1.4, assuming real Schanuel.",
      "arxiv": "2603.08365"
    },
    {
      "a": "C. Bertolin",
      "t": "Périodes de 1-motifs et transcendance",
      "v": "Journal of Number Theory 97 (2002), 204–221",
      "role": "Relates Schanuel’s conjecture to the period conjecture for 1-motives and gives the period matrix."
    },
    {
      "a": "C. Bertolin",
      "t": "Third kind elliptic integrals and 1-motives",
      "v": "With a letter of Y. André and an appendix by M. Waldschmidt, 2019",
      "role": "Contains André’s remark that the generalized period conjecture recovers Schanuel’s conjecture.",
      "arxiv": "1905.07247"
    },
    {
      "a": "D. Blázquez-Sanz, G. Casale, J. Freitag and J. Nagloo",
      "t": "A differential approach to Ax–Schanuel, I",
      "v": "Annals of Mathematics (2), to appear",
      "role": "Its constancy argument is adapted to show that the image of dF is a fixed subspace.",
      "arxiv": "2102.03384"
    },
    {
      "a": "C. Cheng, B. Dietel, M. Herblot, J. Huang, H. Krieger, D. Marques, J. Mason, M. Mereb and S. R. Wilson",
      "t": "Some consequences of Schanuel’s conjecture",
      "v": "Journal of Number Theory 129 (2009), 1464–1467",
      "role": "Deduces from Schanuel’s conjecture that the two towers E and L are linearly disjoint.",
      "arxiv": "0804.3550"
    },
    {
      "a": "P. Deligne",
      "t": "Théorie de Hodge II",
      "v": "Publications Mathématiques de l’IHÉS 40 (1971), 5–57",
      "role": "Supplies strictness and the splitting of the weight and Hodge filtrations."
    },
    {
      "a": "P. Deligne",
      "t": "Théorie de Hodge III",
      "v": "Publications Mathématiques de l’IHÉS 44 (1974), 5–77",
      "role": "Supplies the logarithmic de Rham complex for the relative homology of the loop and path."
    },
    {
      "a": "R. Jaoui and J. Kirby",
      "t": "Integration in finite terms and exponentially algebraic functions",
      "v": "Preprint, 2025",
      "role": "Cited for a related use of the argument with simple poles.",
      "arxiv": "2510.26248"
    },
    {
      "a": "P. Jossen",
      "t": "On the Mumford–Tate conjecture for 1-motives",
      "v": "Inventiones Mathematicae 195 (2014), 393–439",
      "role": "Gives the general comparison behind the Galois action on roots, and Sah’s lemma.",
      "arxiv": "1107.5259"
    },
    {
      "a": "J. Kirby",
      "t": "Exponential algebraicity in exponential fields",
      "v": "Bulletin of the London Mathematical Society 42 (2010), 879–890",
      "role": "Studies the forms w(z) relative to a base. Under Schanuel’s conjecture this gives their independence.",
      "arxiv": "0810.4285"
    },
    {
      "a": "J. Kirby",
      "t": "Finitely presented exponential fields",
      "v": "Algebra & Number Theory 7 (2013), 943–980",
      "role": "Cited on the consequences of Schanuel’s conjecture for special values."
    },
    {
      "a": "S. Lang",
      "t": "Introduction to Transcendental Numbers",
      "v": "Addison-Wesley, Reading, MA, 1966",
      "role": "An early printed source of Schanuel’s conjecture."
    },
    {
      "a": "A. Macintyre and A. J. Wilkie",
      "t": "On the decidability of the real exponential field",
      "v": "In P. Odifreddi (ed.), Kreiseliana: About and Around Georg Kreisel, A K Peters, 1996, 441–467",
      "role": "Reduces Tarski’s problem on the real exponential to the real case of Schanuel’s conjecture."
    },
    {
      "a": "Yu. V. Nesterenko",
      "t": "Modular functions and transcendence questions",
      "v": "Sbornik: Mathematics 187 (1996), no. 9, 1319–1348",
      "role": "Proved the algebraic independence of π and e to the power π."
    },
    {
      "a": "OpenAI",
      "t": "Monodromy and algebraic relations among periods",
      "v": "OpenAI Math Release preprint, 2026",
      "role": "The companion paper. It supplies the fixed line test, the fine sheets, the orbit estimate and the mean order bound."
    },
    {
      "a": "P. Ribenboim",
      "t": "My Numbers, My Friends. Popular Lectures on Number Theory",
      "v": "Springer, New York, 2000",
      "role": "Deduced the algebraic independence of seventeen numbers from Schanuel’s conjecture."
    },
    {
      "a": "M. Rosenlicht",
      "t": "On Liouville’s theory of elementary functions",
      "v": "Pacific Journal of Mathematics 65 (1976), 485–492",
      "role": "The source of the argument that separates logarithmic from exact differentials by residues."
    },
    {
      "a": "D. Roy",
      "t": "Points whose coordinates are logarithms of algebraic numbers on algebraic varieties",
      "v": "Acta Mathematica 175 (1995), 49–73",
      "role": "Formulates the four exponentials conjecture through matrices of logarithms."
    },
    {
      "a": "M. Waldschmidt",
      "t": "Open Diophantine problems",
      "v": "Moscow Mathematical Journal 4 (2004), 245–305",
      "role": "States Schanuel’s conjecture and the conjectures derived in Corollary 1.3.",
      "arxiv": "math/0312440"
    },
    {
      "a": "A. J. Wilkie",
      "t": "Model completeness results for expansions of the ordered field of real numbers by restricted Pfaffian functions and the exponential function",
      "v": "Journal of the American Mathematical Society 9 (1996), 1051–1094",
      "role": "The model completeness theorem behind the work on the real exponential field."
    }
  ],
  "links": [
    [
      1,
      231.8,
      335.2,
      12.9,
      8.9,
      16
    ],
    [
      1,
      83,
      348.2,
      12.9,
      8.9,
      23
    ],
    [
      1,
      242.2,
      600.5,
      12.9,
      8.9,
      19
    ],
    [
      1,
      517.6,
      639.7,
      12.9,
      8.9,
      19
    ],
    [
      1,
      341,
      652.6,
      12.9,
      8.9,
      19
    ],
    [
      2,
      517.6,
      131.3,
      12.9,
      8.9,
      19
    ],
    [
      2,
      338.9,
      144.3,
      12.9,
      8.9,
      19
    ],
    [
      2,
      160.2,
      157.2,
      12.9,
      8.9,
      19
    ],
    [
      2,
      371.5,
      234.9,
      12.9,
      8.9,
      23
    ],
    [
      2,
      517.6,
      234.9,
      12.9,
      8.9,
      18
    ],
    [
      2,
      433.9,
      247.9,
      12.9,
      8.9,
      20
    ],
    [
      2,
      456.9,
      273.8,
      12.9,
      8.9,
      15
    ],
    [
      2,
      270.4,
      573.4,
      12.9,
      8.9,
      23
    ],
    [
      2,
      268.2,
      586.4,
      12.9,
      8.9,
      23
    ],
    [
      2,
      387,
      638.2,
      12.9,
      8.9,
      22
    ],
    [
      2,
      418.5,
      664.1,
      12.9,
      8.9,
      23
    ],
    [
      3,
      212.5,
      254.3,
      12.9,
      8.9,
      22
    ],
    [
      3,
      463.8,
      468.8,
      7.4,
      8.9,
      9
    ],
    [
      3,
      303.7,
      533.8,
      7.4,
      8.9,
      9
    ],
    [
      3,
      491.2,
      579.1,
      7.4,
      8.9,
      5
    ],
    [
      3,
      207.5,
      592.1,
      12.9,
      8.9,
      17
    ],
    [
      3,
      126.4,
      605,
      7.4,
      8.9,
      5
    ],
    [
      3,
      399.4,
      605,
      12.9,
      8.9,
      24
    ],
    [
      3,
      207.3,
      618,
      7.4,
      8.9,
      5
    ],
    [
      4,
      356,
      92.4,
      7.4,
      8.9,
      5
    ],
    [
      4,
      169.1,
      105.4,
      7.4,
      8.9,
      5
    ],
    [
      5,
      286,
      124.8,
      7.4,
      8.9,
      2
    ],
    [
      5,
      401.6,
      124.8,
      12.9,
      8.9,
      14
    ],
    [
      5,
      83,
      150.7,
      12.9,
      8.9,
      14
    ],
    [
      5,
      145.3,
      202.5,
      12.9,
      8.9,
      14
    ],
    [
      5,
      211,
      319.1,
      7.4,
      8.9,
      7
    ],
    [
      5,
      303.9,
      319.1,
      7.4,
      8.9,
      6
    ],
    [
      8,
      455.1,
      175,
      7.4,
      8.9,
      8
    ],
    [
      8,
      474.6,
      226.8,
      12.9,
      8.9,
      21
    ],
    [
      8,
      517.6,
      239.8,
      12.9,
      8.9,
      12
    ],
    [
      8,
      517.6,
      511.7,
      12.9,
      8.9,
      19
    ],
    [
      8,
      221.1,
      686.5,
      7.4,
      8.9,
      6
    ],
    [
      9,
      322.1,
      79.5,
      7.4,
      8.9,
      3
    ],
    [
      9,
      523,
      236.5,
      7.4,
      8.9,
      6
    ],
    [
      9,
      517.6,
      288.3,
      12.9,
      8.9,
      10
    ],
    [
      9,
      156.9,
      301.3,
      12.9,
      8.9,
      11
    ],
    [
      9,
      282.9,
      571.3,
      7.4,
      8.9,
      1
    ],
    [
      9,
      122.3,
      687.9,
      12.9,
      8.9,
      11
    ],
    [
      10,
      162.8,
      92.4,
      12.9,
      8.9,
      13
    ],
    [
      10,
      241.5,
      118.4,
      12.9,
      8.9,
      13
    ],
    [
      10,
      83,
      131.3,
      7.4,
      8.9,
      6
    ],
    [
      10,
      420.3,
      157.2,
      7.4,
      8.9,
      4
    ],
    [
      10,
      344.2,
      458.2,
      12.9,
      8.9,
      13
    ],
    [
      11,
      308.6,
      445.4,
      12.9,
      8.9,
      19
    ],
    [
      11,
      83,
      639.7,
      12.9,
      8.9,
      10
    ],
    [
      12,
      322.8,
      79.5,
      12.9,
      8.9,
      19
    ],
    [
      12,
      185.5,
      460.6,
      12.9,
      8.9,
      19
    ],
    [
      12,
      400.5,
      622.6,
      12.9,
      8.9,
      19
    ],
    [
      12,
      409.3,
      635.5,
      12.9,
      8.9,
      19
    ],
    [
      13,
      96.9,
      296.8,
      12.9,
      8.9,
      19
    ],
    [
      13,
      83,
      374.6,
      12.9,
      8.9,
      19
    ],
    [
      13,
      324.7,
      512,
      12.9,
      8.9,
      19
    ],
    [
      17,
      183.8,
      426.7,
      12.9,
      8.9,
      19
    ],
    [
      17,
      324.8,
      452.6,
      12.9,
      8.9,
      19
    ],
    [
      18,
      227.4,
      172.2,
      12.9,
      8.9,
      19
    ],
    [
      18,
      138.8,
      198.1,
      12.9,
      8.9,
      19
    ],
    [
      18,
      157.8,
      329.8,
      12.9,
      8.9,
      19
    ],
    [
      18,
      411.9,
      329.8,
      12.9,
      8.9,
      19
    ],
    [
      18,
      274.7,
      355.7,
      12.9,
      8.9,
      19
    ],
    [
      18,
      260.4,
      601.3,
      12.9,
      8.9,
      19
    ],
    [
      18,
      83,
      614.2,
      12.9,
      8.9,
      10
    ],
    [
      18,
      131.4,
      653.5,
      12.9,
      8.9,
      10
    ],
    [
      19,
      188.9,
      105.4,
      12.9,
      8.9,
      19
    ],
    [
      19,
      332.7,
      561.1,
      12.9,
      8.9,
      19
    ],
    [
      19,
      140.5,
      653.2,
      12.9,
      8.9,
      19
    ],
    [
      20,
      149,
      234.9,
      12.9,
      8.9,
      19
    ],
    [
      20,
      314.4,
      394.6,
      12.9,
      8.9,
      19
    ]
  ],
  "heights": [
    0,
    792,
    792,
    792,
    792,
    792,
    792,
    792,
    792,
    792,
    792,
    792,
    792,
    792,
    792,
    792,
    792,
    792,
    792,
    792,
    792,
    792
  ]
};
