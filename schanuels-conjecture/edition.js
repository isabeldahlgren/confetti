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
      "What it says"
    ],
    [
      5,
      "Differentials"
    ],
    [
      8,
      "A hidden group"
    ],
    [
      11,
      "Symmetries"
    ],
    [
      14,
      "Counting zeros"
    ],
    [
      20,
      "End"
    ]
  ],
  "scenes": [
    {
      "key": "bound",
      "page": 1,
      "label": "The theorem",
      "location": "§1 · Theorem 1.1",
      "title": "At least half of the numbers are independent",
      "takeaway": "Independence over the rationals forces algebraic independence.",
      "intro": "Numbers are algebraically independent if no nonzero polynomial with rational coefficients vanishes at them. The transcendence degree $\\mathrm{trdeg}_{\\mathbb Q}K$ of a field $K$ is the largest number of algebraically independent elements in it. The rank $\\mathrm{rk}_{\\mathbb Q}z$ of a list $z=(z_1,\\ldots,z_m)$ is the dimension of its span over the rationals.",
      "answer": "Call the $z_j$ rationally independent if only the trivial linear combination with rational coefficients is zero. Then the rank is $m$, and the theorem says that at least $m$ of the $2m$ numbers $z_j$ and $e^{z_j}$ are algebraically independent. The exponentials alone would not do: $i\\pi$ is not zero, yet $e^{i\\pi}=-1$ is algebraic. Schanuel’s idea was to count the arguments as well [16, 23].",
      "formula": "",
      "layout": "theorem",
      "from": 360,
      "to": 455,
      "result": "t1.1",
      "aside": {
        "after": "count the arguments as well [16, 23].",
        "ask": "Why the rank, and not simply m?",
        "body": "For $z=(1,2)$ the four numbers are $1,2,e,e^2$. They all lie in $\\mathbb Q(e)$, so the transcendence degree is $1$. The rank is also $1$, because $2=2\\cdot1$.",
        "toy": true
      }
    },
    {
      "key": "five",
      "page": 2,
      "label": "Five constants",
      "location": "§1 · Corollary 1.2",
      "title": "Choose the numbers well, and constants fall out",
      "takeaway": "The right five arguments produce exactly the five constants.",
      "intro": "The theorem is most useful when many of the $2m$ numbers are algebraic or appear twice. The others must then supply the independence.",
      "answer": "Apply the theorem three times. First take $1,i\\pi$, whose exponentials are $e,-1$. At least two of these four numbers are independent. Since $1$ and $-1$ are algebraic, $e$ and $\\pi$ must be independent.<span class=\"gap\"></span>Now add $\\log\\pi$, whose exponential is $\\pi$. If $\\log\\pi$ were a fraction $a/b$, then $\\pi^b=e^a$, which we have just excluded. So $1,i\\pi,\\log\\pi$ are rationally independent, and it follows that $e,\\pi,\\log\\pi$ are algebraically independent.<span class=\"gap\"></span>Finally take the five numbers $$1,\\quad i\\pi,\\quad \\log\\pi,\\quad \\pi,\\quad e\\log\\pi.$$ By the previous step, no rational linear relation holds among them. Their exponentials are $e,-1,\\pi,e^\\pi,\\pi^e$. So at least five of these ten numbers are independent. But all ten are built from $i$ and the five constants, so the constants themselves are independent.",
      "formula": "",
      "layout": "theorem",
      "from": 288,
      "to": 481,
      "result": "c1.2"
    },
    {
      "key": "four",
      "page": 3,
      "label": "Four exponentials",
      "location": "§1 · Corollary 1.3",
      "title": "When can exponentials of products be algebraic?",
      "takeaway": "A vanishing determinant of independent logarithms must vanish identically.",
      "intro": "Now suppose that the exponentials are algebraic. A logarithm of an algebraic number $\\alpha\\ne0$ is any $z$ with $e^z=\\alpha$. Write $\\overline{\\mathbb Q}$ for the field of all algebraic numbers.",
      "answer": "If all $e^{z_j}$ are algebraic, they add nothing to the transcendence degree. Theorem 1.1 then says that rationally independent $z_j$ are algebraically independent. In other words, independent logarithms behave like free variables.<span class=\"gap\"></span>This settles the four exponentials. Suppose all $e^{x_iy_j}$ are algebraic, and write the products $x_iy_j$ as linear forms $L_{ij}$, with rational coefficients, in rationally independent logarithms. Since $(x_1y_1)(x_2y_2)=(x_1y_2)(x_2y_1)$, we get $$L_{11}L_{22}=L_{12}L_{21}.$$ The logarithms are free variables, so this is an identity of polynomials, and $L_{11}$ is a rational multiple of $L_{12}$ or $L_{21}$. Then $y_2/y_1$ or $x_2/x_1$ is rational, and one pair was dependent after all. The last claim follows in the same way, with coefficients in $\\overline{\\mathbb Q}$ [22, 23].",
      "formula": "",
      "layout": "theorem",
      "from": 78,
      "to": 395,
      "result": "c1.3",
      "aside": {
        "after": "and one pair was dependent after all.",
        "ask": "What does this say about powers of 2 and 3?",
        "body": "Let $t$ be real and irrational. Take $x=(1,t)$ and $y=(\\log2,\\log3)$. Both pairs are rationally independent, and the four exponentials are $2,3,2^t,3^t$. So $2^t$ and $3^t$ cannot both be algebraic.",
        "toy": true
      }
    },
    {
      "key": "decide",
      "page": 3,
      "label": "Decidability",
      "location": "§1 · Corollary 1.4",
      "title": "A machine can settle every sentence about the real exponential",
      "takeaway": "A complete list of axioms turns proof search into a decision procedure.",
      "intro": "Consider statements about real numbers built from $+$, $\\cdot$, $<$, $\\exp$, the logical connectives and the quantifiers “for all $x$” and “there is $x$”. Tarski asked whether an algorithm can tell which of them are true. If so, the theory is called decidable.",
      "answer": "Macintyre and Wilkie reduced the question to Schanuel’s conjecture for real numbers [17]. A later theorem makes the reason visible. Assuming that conjecture, Berarducci and Gallinaro proved that the listed axioms are complete: for every sentence, they prove either the sentence or its negation [5].<span class=\"gap\"></span>A computer can list all proofs from these axioms. Let it search for a proof of the sentence and for a proof of its negation, side by side. By completeness one search succeeds. Both cannot, because the real numbers satisfy the axioms. The search that ends gives the answer.",
      "formula": "",
      "layout": "theorem",
      "from": 633,
      "to": 701,
      "result": "c1.4"
    },
    {
      "key": "diff",
      "page": 4,
      "label": "Differential rank",
      "location": "§1.1 · Theorem 1.5",
      "title": "The proof begins with a broken chain rule",
      "takeaway": "The forms w(z) are as independent as the numbers z.",
      "intro": "A derivation $\\delta:\\mathbb C\\to\\mathbb C$ is an additive map with $\\delta(uv)=u\\,\\delta v+v\\,\\delta u$. It need not be continuous, so it need not satisfy the chain rule $\\delta(e^z)=e^z\\,\\delta z$. Let $d$ be the universal derivation: its values $du$ obey the two rules and nothing else, and every $\\delta$ is $d$ followed by a linear map. The chain rule fails by $$w(z):=dz-\\frac{d(e^z)}{e^z}.$$",
      "answer": "From $e^{z+z^\\prime}=e^ze^{z^\\prime}$ we get $w(z+z^\\prime)=w(z)+w(z^\\prime)$. So a rational relation among the $z_j$ also holds among the $w(z_j)$, and the dimension is at most the rank. The theorem says that complex coefficients give no further relations. Equivalently, the failure of the chain rule can be any additive function we like. This is the main technical theorem of the paper.",
      "formula": "",
      "layout": "theorem",
      "from": 253,
      "to": 434,
      "result": "t1.5",
      "aside": {
        "after": "at most the rank.",
        "ask": "Does the chain rule ever fail?",
        "body": "Since $e$ is transcendental, some derivation has $\\delta e=1$. But $\\delta1=0$, so the chain rule would give $\\delta(e^1)=e\\cdot\\delta1=0$. The form $w$ sees this: $w(1)=-de/e$ is not zero."
      }
    },
    {
      "key": "reduce",
      "page": 4,
      "label": "Reduction",
      "location": "§1.1 · Theorem 1.5 implies Theorem 1.1",
      "title": "Why this is enough for Schanuel’s conjecture",
      "takeaway": "A transcendence degree is the dimension of a space of differentials.",
      "intro": "Theorem 1.5 concerns differentials and Theorem 1.1 concerns transcendence degree. The claim is that the first implies the second. Let $K:=\\mathbb Q(z,e^z)$ be the field generated by all the numbers $z_j$ and $e^{z_j}$.",
      "answer": "Transcendence degree can be read off from differentials. Let $u_1,\\ldots,u_r$ be a largest algebraically independent list in $K$. Then $du_1,\\ldots,du_r$ are linearly independent. Any other $u\\in K$ satisfies a polynomial equation over $\\mathbb Q(u_1,\\ldots,u_r)$, and differentiating it expresses $du$ through $du_1,\\ldots,du_r$. So the complex span of all $du$ with $u\\in K$ has dimension $r=\\mathrm{trdeg}_{\\mathbb Q}K$.<span class=\"gap\"></span>Each form $w(z_j)=dz_j-d(e^{z_j})/e^{z_j}$ lies in this span. By Theorem 1.5, these forms alone already span $\\mathrm{rk}_{\\mathbb Q}z$ dimensions. Therefore $$\\mathrm{trdeg}_{\\mathbb Q}K\\ \\ge\\ \\mathrm{rk}_{\\mathbb Q}z,$$ which is Theorem 1.1. <span class=\"key\">From here on, the goal is to prove Theorem 1.5.</span>",
      "formula": "",
      "layout": "stack",
      "from": 504,
      "to": 559
    },
    {
      "key": "shortest",
      "page": 5,
      "label": "Shortest failure",
      "location": "§1.2 · Outline",
      "title": "Take the shortest counterexample",
      "takeaway": "Minimality forbids every integral vector with first entry zero.",
      "intro": "Suppose Theorem 1.5 fails. Put $\\theta:=2\\pi i$, which will play a special role. Adding $\\theta$ to a counterexample leaves it one, so take a shortest rationally independent list $\\theta,z_1,\\ldots,z_s$ for which $w(\\theta),w(z_1),\\ldots,w(z_s)$ are linearly dependent over $\\mathbb C$. Apply every derivation $\\delta$ to these forms. This gives vectors $$\\big(\\delta\\theta,\\ \\delta z_1-\\tfrac{\\delta y_1}{y_1},\\ \\ldots,\\ \\delta z_s-\\tfrac{\\delta y_s}{y_s}\\big),\\qquad y_i:=e^{z_i}.$$ They form a subspace $A\\subset\\mathbb C^{s+1}$, and $A$ is not everything because of the dependence.",
      "answer": "<span class=\"key\">Claim: $A$ contains no vector $(0,n)$ with a nonzero integral $n\\in\\mathbb Z^s$.</span> Suppose it did. Choose $s-1$ independent integer rows that kill $n$. They combine the $z_i$ into $s-1$ new numbers, which together with $\\theta$ form a shorter independent list. This list is not a counterexample, so its vectors fill all of $\\mathbb C^s$.<span class=\"gap\"></span>But these vectors are the images of $A$ under the projection along $(0,n)$. If $A$ maps onto $\\mathbb C^s$ and also contains the direction of the projection, then $A$ is all of $\\mathbb C^{s+1}$. It is not, and the claim follows.<span class=\"gap\"></span>The plan is to find such a forbidden vector in $A$ anyway. That contradiction will prove the theorem.",
      "formula": "",
      "layout": "stack",
      "from": 376,
      "to": 514
    },
    {
      "key": "affine",
      "page": 7,
      "label": "The map Φ",
      "location": "§2 · The affine group",
      "title": "Let the numbers vary, and measure the discrepancy",
      "takeaway": "Φ compares a logarithm with what its algebraic relations allow.",
      "intro": "The vectors in $A$ are velocities. To see of what, let the numbers move. Let $x:=(\\theta,z,y)$ be our point, and let $W$ be the set of all $(t,z,y)$ that satisfy every polynomial relation over $\\overline{\\mathbb Q}$ holding at $x$. We keep only its smooth part. On $W$, the coordinate $t$ need not be $2\\pi i$, and $z$ need not be a logarithm of $y$. Two ratios measure this.",
      "answer": "The first entry is a nonzero number $a$, and the second a vector $b\\in\\mathbb C^s$. Such a pair stands for the affine map $v\\mapsto av+b$. These maps form the affine group $M$, with the product $$(a,b)(a^\\prime,b^\\prime)=(aa^\\prime,\\,b+ab^\\prime).$$ At $x$ there is no discrepancy, so $\\Phi(x)$ is the identity $(1,0)$. Moving away from $x$ with some velocity changes $\\Phi$ with a velocity that is a vector of $A$ divided by $\\theta$. So $A$, up to this factor, is the space of all velocities of $\\Phi$ at $x$. It is called $A_x$. At nearby points $p$, define $A_p$ in the same way, using $\\Phi(p)^{-1}\\Phi$. It has the same dimension.",
      "formula": "\\Phi(t,z,y):=\\Big(\\frac t\\theta,\\ \\frac{z-\\log y}\\theta\\Big)",
      "layout": "stack",
      "from": 156,
      "to": 312
    },
    {
      "key": "subgroup",
      "page": 7,
      "label": "A subgroup",
      "location": "§2 · Proposition 2.1",
      "title": "The key step: find a group in the image",
      "takeaway": "It is enough to find a subgroup in the image over which one endpoint moves.",
      "intro": "Near $x$, the values of $\\Phi$ form a small surface in the group $M$ that passes through the identity. The paper finds an algebraic subgroup inside it. Algebraic means that the subgroup is cut out by polynomial equations.",
      "answer": "The first property says that every element of $H$ close to the identity is a value of $\\Phi$ near $x$. The second says that $W$ contains a direction $v$ which $\\Phi$ carries into $H$ and along which $y_1$ really changes. Here $\\mathrm{Lie}\\,H$ is the space of velocities of $H$ at the identity.<span class=\"gap\"></span>The proposition needs some $y_i$ to be transcendental, and we may call it $y_1$. If all $y_i$ were algebraic, they would be constant on $W$. That case needs another argument, in Proposition 3.2. The next slide shows what the proposition is good for. Its proof takes up slides 14 to 19.",
      "formula": "",
      "layout": "theorem",
      "from": 465,
      "to": 561,
      "result": "p2.1"
    },
    {
      "key": "residue",
      "page": 8,
      "label": "Residues",
      "location": "§2 · Proof of Theorem 1.5",
      "title": "The group produces the forbidden vector",
      "takeaway": "The residues of dy/y are the orders of vanishing, which are integers.",
      "intro": "<span class=\"key\">Claim: if Proposition 2.1 holds, then $A_x$ contains a vector $(0,m)$ with $0\\ne m\\in\\mathbb Z^s$.</span> Such vectors are forbidden, so this rules out a shortest counterexample with a transcendental $y_1$. The integers will come from zeros and poles.",
      "answer": "<ol class=\"steps\"><li>Consider the points $p$ near $x$ with $\\Phi(p)\\in H$, and record both $p$ and $(a,b)=\\Phi(p)$. Let $G$ be the smallest algebraic variety containing all these pairs. Since $y_1$ is not constant on $G$, it has a zero or a pole somewhere on a compactification of $G$.</li><li>Near there, let $\\xi$ be a coordinate that vanishes on the zero or pole, and let $m_i$ be the order of $y_i$. Then $dy_i/y_i$ is $m_i\\,d\\xi/\\xi$ plus a holomorphic form. On $G$, the form $$dF:=\\frac{dz-dy/y}\\theta-db$$ measures how $(z-\\log y)/\\theta$ drifts away from $b$. The parts $dz$ and $db$ have no residue. So $-\\theta\\,dF$ has residue $m=(m_1,\\ldots,m_s)$, a vector of integers with $m_1\\ne0$.</li><li>The values of $dF$ fill one fixed subspace $D$ of $\\mathbb C^s$ at all typical points of $G$. A linear form that vanishes on $D$ therefore kills $dF$ and its residue. Hence $m\\in D$ [21].</li><li>At a typical pair near $x$, the vectors $(0,dF)$ come from $A_p$ by conjugation with $(a,b)$, up to velocities of $H$, which already lie in $A_p$. Conjugation only multiplies $(0,m)$ by a number. So $(0,m)\\in A_p$. Let $p$ tend to $x$ to get $(0,m)\\in A_x$.</li></ol>",
      "formula": "",
      "layout": "stack",
      "from": 226,
      "to": 481,
      "aside": {
        "after": "have no residue.",
        "ask": "How does a residue count zeros?",
        "body": "The function $y=\\xi^2(1+\\xi)$ has a double zero at $\\xi=0$, and $$\\frac{dy}y=\\frac{2\\,d\\xi}\\xi+\\frac{d\\xi}{1+\\xi}.$$ The residue, which is the coefficient of $d\\xi/\\xi$, is $2$. For $z=\\xi^{-1}+3\\xi$ we get $dz=(-\\xi^{-2}+3)\\,d\\xi$. There is no $1/\\xi$ term, so the residue is $0$.",
        "toy": true
      }
    },
    {
      "key": "roots",
      "page": 9,
      "label": "Roots and loops",
      "location": "§3.2 · Galois action",
      "title": "Symmetries move paths by adding loops",
      "takeaway": "Adding a loop multiplies the marked root by a root of unity.",
      "intro": "Two things remain: the case where all $y_i$ are algebraic, and Proposition 2.1. Both use symmetry. The number $z_i$ is the integral of $du/u$ along a path from $1$ to $y_i$, and $\\theta=2\\pi i$ is the integral once around $0$. Let $N$ be a power of two, and follow the <span class=\"nw\">$N$th</span> root along the path, starting at $1$. It ends at an <span class=\"nw\">$N$th</span> root of $y_i$. One more loop around $0$ multiplies that root by $e^{2\\pi i/N}$.",
      "answer": "A Galois symmetry $g$ is a symmetry of the algebraic numbers that fixes a base field containing the $y_i$. It permutes the <span class=\"nw\">$N$th</span> roots of $y_i$, so it acts on the path as if it added $b_i(g)$ loops. This number is known modulo $N$. Larger and larger $N$ fix it modulo higher and higher powers of two, which makes $b_i(g)$ a <span class=\"nw\">$2$-adic</span> integer. On the loop itself, $g$ acts as multiplication by a <span class=\"nw\">$2$-adic</span> number $a(g)$. So each symmetry gives a pair $(a,b)$, and such pairs multiply as in the affine group $M$.",
      "formula": "",
      "layout": "stack",
      "from": 436,
      "to": 543
    },
    {
      "key": "kummer",
      "page": 10,
      "label": "Kummer image",
      "location": "§3.2 · Lemma 3.1",
      "title": "How many symmetries are there?",
      "takeaway": "Only multiplicative relations among the endpoints constrain the action.",
      "intro": "Let $\\Gamma$ be the group of all pairs $(a,b)$ that come from Galois symmetries over the base field $K$. The $y_i$ may be numbers or functions, and $\\ell_i$ is the chosen logarithm of $y_i$. For a row $\\lambda$ of integers, write $y^\\lambda:=y_1^{\\lambda_1}\\cdots y_s^{\\lambda_s}$.",
      "answer": "The Zariski closure is the smallest set cut out by polynomial equations that contains $\\Gamma$. So the lemma lists all polynomial equations that hold on $\\Gamma$.<span class=\"gap\"></span>The easy part is that these equations hold. If $y^\\lambda$ is a root of unity, then a symmetry must act in the same way on the roots of both sides. Comparing the two gives $\\lambda b=r_\\lambda(a-1)$.<span class=\"gap\"></span>The harder part is that there are no others. Suppose a row $u$ kills every $b$ with $a=1$, and approximate $u$ by integer rows modulo $2^j$. The matching monomials in the $y_i$ turn out to have <span class=\"nw\">$2^j$th</span> roots in $K$, for every $j$. All these roots lie in one finitely generated group. There, up to roots of unity, only $1$ is a <span class=\"nw\">$2^j$th</span> power for every $j$. So $u$ already comes from rows in $L$.",
      "formula": "",
      "layout": "theorem",
      "from": 237,
      "to": 327,
      "result": "l3.1",
      "aside": {
        "after": "gives $\\lambda b=r_\\lambda(a-1)$.",
        "ask": "What do the numbers 2 and 4 give?",
        "body": "For $y=(2,4)$ we have $y_1^2y_2^{-1}=1$, so $\\lambda=(2,-1)$. With the real logarithms $r_\\lambda=0$, and the equation is $2b_1=b_2$. Now let the path to $4$ wind once more around $0$. Then $\\ell_2=\\log4+\\theta$ and $r_\\lambda=-1$, so the equation becomes $2b_1-b_2=1-a$.",
        "toy": true
      }
    },
    {
      "key": "algebraic",
      "page": 11,
      "label": "Algebraic endpoints",
      "location": "§3.3 · Proposition 3.2",
      "title": "First case: all the exponentials are algebraic",
      "takeaway": "Galois moves evaluation at the identity so widely that no relation survives.",
      "intro": "Now use the symmetries to settle the case in which every $y_i=e^{z_i}$ is algebraic.",
      "answer": "If some $y^\\lambda$ with $\\lambda\\ne0$ were a root of unity, then $\\lambda z$ would be a rational multiple of $\\theta$, contrary to rational independence. So Lemma 3.1 gives no equations at all, and $\\Gamma$ is dense in the whole group $M$.<span class=\"gap\"></span>Now evaluate polynomials on $M$ at the identity. A symmetry turns this into evaluation at another point of $\\Gamma$. Since $\\Gamma$ is dense, only the zero polynomial vanishes at all these points, and this stays true when the base field is enlarged.<span class=\"gap\"></span>This is the hypothesis of a theorem from a companion paper, the fixed line test [19]. Integration translates evaluation at the identity into evaluation at the actual integrals $(\\theta,z_1,\\ldots,z_s)$. The test says that if symmetries spread the first evaluation this widely, then the second is nonzero on every nonzero polynomial with algebraic coefficients. So $\\theta,z_1,\\ldots,z_s$ satisfy no polynomial equation.<span class=\"gap\"></span>When the $y_i$ are algebraic, $dy_i=0$ and $w(z_i)=dz_i$. These forms are then linearly independent, and there is no counterexample of this kind.",
      "formula": "",
      "layout": "theorem",
      "from": 670,
      "to": 698,
      "result": "p3.2"
    },
    {
      "key": "sandwich",
      "page": 12,
      "label": "Two inclusions",
      "location": "§4 · Display (4.1)",
      "title": "Second case: squeeze a group between two images",
      "takeaway": "The branch lies inside the group, and the group inside the image of W.",
      "intro": "Now let $y_1$ be transcendental. We must prove Proposition 2.1, and so we need a group. The symmetries act on algebraic numbers, and $x$ is not an algebraic point. So approach $x$ by small pieces $S$ of algebraic varieties inside $W$, called branches, along which $y_1$ changes. Lemma 3.1 applies to the functions $y_i$ on $S$ and gives a group $H$.",
      "answer": "For a point $p$ of $S$, put $\\Phi_p(w):=\\Phi(p)^{-1}\\Phi(w)$, so that $p$ goes to the identity. Let $Y_p$ be the set of values of $\\Phi_p$ on $W$ near $p$. <span class=\"key\">The goal is to show that, near the identity,</span> $$\\Phi_p(S)\\ \\subseteq\\ H\\ \\subseteq\\ Y_p.$$<span class=\"gap\"></span>These two inclusions are Proposition 2.1 at the point $p$ instead of $x$. The first gives a direction in $S$ which $\\Phi_p$ carries into $H$ and along which $y_1$ changes. The second says that $H$, near the identity, consists of values of $\\Phi_p$.<span class=\"gap\"></span>The next slide proves the first inclusion. Slides 16 to 18 prove the second, and slide 19 passes from $p$ back to $x$.",
      "formula": "",
      "layout": "stack",
      "from": 275,
      "to": 426
    },
    {
      "key": "exact",
      "page": 14,
      "label": "The first inclusion",
      "location": "§4.2 · The gap applied",
      "title": "The first inclusion: almost zero becomes zero",
      "takeaway": "Every small equation of the group holds exactly on the branch.",
      "intro": "The companion paper supplies special branches $S=S_k$ for a sequence of scales $k\\to\\infty$, called fine sheets [19]. Every point of $S_k$ is extremely close to $x$, within $o(e^{-Ck})$ for every constant $C$. The sheets also have a gap: a polynomial of bounded degree with small coefficients is, at each point of $S$, either zero or at least $\\exp(-k^\\gamma)$ in size, with a fixed $\\gamma<1$. Finally, $H$ is cut out by equations $\\lambda b=r_\\lambda(a-1)$ whose coefficients are small in the same sense.",
      "answer": "Take one of these equations. On $S$ the relation behind it reads $\\lambda\\log y=r_\\lambda\\theta$. Therefore $$\\lambda z-r_\\lambda t=\\lambda(z-\\log y)+r_\\lambda(\\theta-t).$$ The right side vanishes at $x$, so by closeness it is far smaller than $\\exp(-k^\\gamma)$ on $S$. The left side is a polynomial with small coefficients, so by the gap it is exactly zero. Divide by $\\theta$ to get $$\\lambda\\,\\frac{z-\\log y}\\theta=r_\\lambda\\Big(\\frac t\\theta-1\\Big).$$ This is the equation of $H$ for the pair $\\Phi=(a,b)$. So $\\Phi$ maps $S$ into $H$, and so does $\\Phi_p$.",
      "formula": "",
      "layout": "theorem",
      "from": 349,
      "to": 474,
      "result": "i4.1"
    },
    {
      "key": "contact",
      "page": 15,
      "label": "Uniform contact",
      "location": "§5 · Lemma 5.1",
      "title": "The second inclusion: what if it fails?",
      "takeaway": "If the group is not in the image, few Taylor coefficients survive.",
      "intro": "Suppose $H\\not\\subseteq Y_p$. Then $H\\cap Y_p$ is smaller than $H$. We measure its size by Taylor expansion at the identity: let $N_j$ be the number of independent Taylor coefficients of order below $j$ that functions on $H\\cap Y_p$ can have. On $H$ itself, of dimension $h$, this number grows like $j^h$.",
      "answer": "For example, let $H$ be a plane with coordinates $u,v$, and let $Y_p$ meet it in the curve $v^2=u^3$. On the curve every multiple of $v^2$ can be rewritten with more factors $u$. So only the monomials $u^a$ and $u^av$ count, and $N_j$ grows like $2j$ instead of $j^2/2$.<span class=\"gap\"></span>The factor $2$ is the order of the equation $v^2=u^3$. The lemma needs one bound for this order that works for all $p$ and $H$. The Taylor coefficients of the equations of $Y_p$ on $H$ are polynomials in the data of $p$ and $H$, and by Hilbert’s basis theorem finitely many control the rest. So there is a fixed $C$: if all coefficients up to order $C$ vanish, then $H\\subseteq Y_p$. Otherwise some equation has order at most $C$. This is a finite test on $p$, which gives the second claim.",
      "formula": "",
      "layout": "theorem",
      "from": 161,
      "to": 312,
      "result": "l5.1"
    },
    {
      "key": "mean",
      "page": 17,
      "label": "An upper bound",
      "location": "§6 · Proposition 6.1",
      "title": "Arithmetic keeps the average order small",
      "takeaway": "The mean order is at most a constant times the degree.",
      "intro": "Let $Q_d$ be the space of polynomials of degree at most $d$ on $M$, restricted to $H$. Sort them by their order of vanishing on $H\\cap Y_p$ at the identity: let $F^j\\subseteq Q_d$ contain those of order at least $j$. Choose a basis of $Q_d$ adapted to $F^1\\supseteq F^2\\supseteq\\cdots\\supseteq F^n$. Give each basis vector its order, counted only up to a cut-off $n$. Let $\\mu$ be the average of these orders.",
      "answer": "The bound grows with the degree $d$, but the cut-off $n$ does not appear in it. It comes from a theorem of the companion paper, the mean order bound [19]. The idea is that symmetry works against high orders of vanishing.<span class=\"gap\"></span>Evaluation at the identity vanishes on $F^1$, because a polynomial of order at least $1$ is zero there. The symmetries in $\\Gamma$ move this evaluation, and by Lemma 3.1 and another companion estimate its images span nearly the whole dual space. A moved evaluation may no longer vanish on $F^1$. So the paper evaluates at the identity again, but for other points $p$ that satisfy the same algebraic equations. Passing to such a point has the effect of the symmetry.<span class=\"gap\"></span>One technical point remains. The spaces $F^j$ must be set up on $W$ before $H$ is known. Spare polynomials stand in for the unknown equations of $H$, and Lemma 5.2 shows that this gives the right spaces once $H$ is known.",
      "formula": "",
      "layout": "theorem",
      "from": 353,
      "to": 411,
      "result": "p6.1"
    },
    {
      "key": "collision",
      "page": 20,
      "label": "The collision",
      "location": "§7 · Proof of Proposition 2.1",
      "title": "Two bounds that cannot both hold",
      "takeaway": "The lower bound has the larger slope, so containment cannot fail.",
      "intro": "<span class=\"key\">Claim: for suitable branches, $H\\subseteq Y_p$ near the identity.</span> Suppose not. Fix an integer $L$, cut off the orders at $n=Ld$, and compute the average order $\\mu$ in a second way. Let $h$ be the dimension of $H$. The space $Q_d$ has dimension at least $d^h/h!$. By Lemma 5.1, at most $C_1n^{h-1}$ basis vectors have order below $n$. All the others have the full order $Ld$. Adding up, and using Proposition 6.1 for the upper bound, we get",
      "answer": "Both sides are linear in $d$. Choose $L$ larger than $(3-\\eta_0)/\\eta_0$, which is possible because $\\eta_0$ does not depend on $L$. Then the left side grows faster, and for large $d$ the inequality is false. For instance, $h=1$, $\\eta_0=1$, $C_1=3$ and $L=4$ would give $4d-12\\le\\mu\\le2d$, which fails as soon as $d>6$. This contradiction proves the second inclusion.<span class=\"gap\"></span>The order of the choices matters. First fix $L$, then $d$, and only then take a branch $S_k$ with $k$ large enough for Proposition 6.1.",
      "formula": "Ld-C_1h!\\,L^h\\ \\le\\ \\mu\\ \\le\\ \\frac{3-\\eta_0}{\\eta_0}\\,d",
      "layout": "stack",
      "from": 563,
      "to": 681
    },
    {
      "key": "transfer",
      "page": 21,
      "label": "Back to the point",
      "location": "§7 · Proof of Proposition 2.1",
      "title": "From nearby points back to the original one",
      "takeaway": "A generic point inherits whatever holds arbitrarily close to it.",
      "intro": "<span class=\"key\">Claim: Proposition 2.1 holds.</span> Both inclusions are now proved at points $p$ as close to $x$ as we like. Each such $p$ has a group $H\\subseteq Y_p$ and a direction that $\\Phi_p$ carries into $H$ and along which $y_1$ changes. Call such points good. We must show that $x$ itself is good.",
      "answer": "The groups can change from branch to branch, so we cannot take their limit. Only the existence of a group is passed on. By Lemma 5.1, the good points form a constructible set over $\\overline{\\mathbb Q}$. This means a set described by finitely many polynomial equations and inequations with algebraic coefficients.<span class=\"gap\"></span>Good points come arbitrarily close to $x$. So $x$ satisfies every polynomial equation over $\\overline{\\mathbb Q}$ that holds at all good points. But $W$ was defined by the relations that hold at $x$. So such an equation holds on all of $W$, and the good points are dense in $W$.<span class=\"gap\"></span>A dense constructible set contains all of $W$ except for points satisfying some further equation over $\\overline{\\mathbb Q}$. The point $x$ satisfies no further equation, so $x$ is good. Since $\\Phi_x=\\Phi$, this is exactly Proposition 2.1.",
      "formula": "",
      "layout": "stack",
      "from": 78,
      "to": 145
    },
    {
      "key": "end",
      "page": 21,
      "label": "The whole proof",
      "location": "§7 · Conclusion",
      "title": "The whole argument, and what it rests on",
      "takeaway": "The argument is complete only together with its companion paper.",
      "intro": "All the pieces are in place.<ol class=\"steps\"><li>Suppose Theorem 1.5 fails, and take a shortest counterexample.</li><li>If all its exponentials are algebraic, Proposition 3.2 excludes it.</li><li>If not, Proposition 2.1 gives a group, and residues turn the group into a forbidden vector of integers.</li><li>So Theorem 1.5 holds, and it implies Schanuel’s conjecture, Theorem 1.1.</li></ol>",
      "answer": "Four ingredients are quoted from a companion preprint, <i>Monodromy and algebraic relations among periods</i> [19]: the fixed line test, the special branches with their gap, the estimate that makes the equations of $H$ small, and the mean order bound. Checking the proof means checking that paper too. Both are preprints from December 2026. These slides explain the argument as printed and do not certify it.",
      "formula": "",
      "layout": "stack",
      "from": 150,
      "to": 201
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
    "fine sheet|fine sheets": "An analytic branch of an algebraic variety, closer to $x$ than $e^{-Ck}$ for every $C$, on which polynomials with small coefficients cannot take small nonzero values.",
    "order of contact": "The order to which an equation of one set vanishes along another set at a common point.",
    "constructible set|constructible": "A finite union of sets, each given by finitely many polynomial equations and inequations.",
    "periods|period": "An integral of an algebraic differential form over a path or cycle. Here the form is $du/u$.",
    "Galois symmetry|Galois symmetries": "An automorphism of an algebraically closed field that fixes the base field. It permutes the roots of every polynomial over the base field.",
    "2-adic": "Concerning the completion $\\mathbb Q_2$ of the rational numbers, where a number is small if it is divisible by a high power of two."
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
      83.0,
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
      341.0,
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
      387.0,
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
      605.0,
      7.4,
      8.9,
      5
    ],
    [
      3,
      399.4,
      605.0,
      12.9,
      8.9,
      24
    ],
    [
      3,
      207.3,
      618.0,
      7.4,
      8.9,
      5
    ],
    [
      4,
      356.0,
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
      286.0,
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
      83.0,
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
      211.0,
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
      175.0,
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
      523.0,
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
      83.0,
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
      83.0,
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
      83.0,
      374.6,
      12.9,
      8.9,
      19
    ],
    [
      13,
      324.7,
      512.0,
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
      83.0,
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
      149.0,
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
