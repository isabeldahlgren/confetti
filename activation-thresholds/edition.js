const edition = {
  "margins": [
    91,
    521
  ],
  "cover": {
    "title": "Activation degree thresholds and expressiveness of polynomial neural networks",
    "authors": "Bella Finkel · Jose Israel Rodriguez · Chenxi Wu · Thomas Yahl",
    "source": "arXiv 2408.04569v4 · 25 August 2025",
    "page": 1,
    "from": 305,
    "to": 465,
    "question": "At what activation degree does the family of network polynomials reach its expected dimension?",
    "context": "For two hidden units and three inputs, six coefficients can vary. Squaring hides one degree of freedom because rotating the two linear forms preserves their sum of squares.",
    "answer": "For these widths the dimension reaches six at every degree above two. More generally, a threshold exists whenever the input and hidden widths all exceed one.",
    "display": "\\dim\\mathcal V_{\\mathbf d,r}=\\mathrm{edim}\\,\\mathcal V_{\\mathbf d,r}",
    "abstract": "We study the expressive power of deep polynomial neural networks through the geometry of their neurovariety. We introduce the notion of the activation degree threshold of a network architecture to express when the dimension of the neurovariety achieves its theoretical maximum. We prove the existence of the activation degree threshold for all polynomial neural networks without width-one bottlenecks and demonstrate a universal upper bound that is quadratic in the width of largest size. In doing so, we prove the high activation degree conjecture of Kileel, Trager, and Bruna. Certain structured architectures have exceptional activation degree thresholds, making them especially expressive in the sense of their neurovariety dimension. In this direction, we prove that polynomial neural networks with equi-width architectures are maximally expressive by showing their activation degree threshold is one.",
    "story": [
      {
        "title": "How expressive is a sum of two squares?",
        "text": "The dimension of the neurovariety counts how many independent ways the output polynomial can change. Two linear forms $a,b$ in three inputs have six coefficients. Rotating the pair leaves $a^2+b^2$ unchanged, as the flat graph shows. That leaves just five degrees of freedom.",
        "cue": "Scroll to try fourth powers"
      },
      {
        "title": "Fourth powers recover the sixth dimension.",
        "text": "Rotate $(1,0)$ by $45^\\circ$ and the output $a^4+b^4$ drops from $1$ to $1/2$. The dip shows that rotation now changes the polynomial. To check all six dimensions, the authors choose six inputs and show that small weight changes can vary the six outputs independently <span class=\"nw\">(Example 11)</span>.",
        "cue": "Scroll to find the threshold"
      },
      {
        "title": "The activation degree threshold is two.",
        "text": "For widths $(3,2,1)$, the same test gives the expected dimension of six at every degree above two. The last degree that falls short is the threshold. <span class=\"nw\">Theorem 18</span> bounds it by a quadratic in the largest hidden width when input and hidden widths exceed one. Here the bound is $37$, so it guarantees full dimension from degree $38$.",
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
      "Counting"
    ],
    [
      7,
      "Six tests"
    ],
    [
      10,
      "Independence"
    ],
    [
      17,
      "Deep networks"
    ],
    [
      21,
      "Equal widths"
    ],
    [
      26,
      "Outlook"
    ]
  ],
  "scenes": [
    {
      "key": "freedom",
      "page": 2,
      "from": 488,
      "to": 645,
      "label": "Expressiveness",
      "location": "Introduction",
      "title": "How many functions can the weights reach?",
      "takeaway": "Dimension counts independent changes in the output function.",
      "intro": "Take the smallest example, $(ax_1+bx_2)^2=a^2x_1^2+2ab\\,x_1x_2+b^2x_2^2$. Two weights determine three coefficients. As the weights vary, the coefficient vector moves, but it never leaves a cone.",
      "answer": "The arrows show the effect of changing $a$ or $b$ alone. Both stay on the cone, so the surface has dimension two inside a space of dimension three. The polynomial $x_1^2+x_2^2$ lies off it, and no choice of weights reaches it. For any network, the number of independent directions at a typical point is the <span class=\"key\">dimension</span>. It measures the freedom of one architecture at one degree [24, 27]. Universal approximation asks how close one can come to arbitrary targets [20].",
      "formula": "",
      "layout": "stack",
      "aside": {
        "after": "no choice of weights reaches it.",
        "ask": "Why is it out of reach?",
        "body": "The coefficients of $x_1^2$ and $x_2^2$ would have to be $a^2=b^2=1$. Then the mixed coefficient is $2ab=\\pm2$, and never zero. In general the three coefficients $(A,B,C)=(a^2,2ab,b^2)$ satisfy $$B^2=4AC,$$ which is the equation of the cone."
      }
    },
    {
      "key": "powers",
      "page": 5,
      "from": 96,
      "to": 341,
      "label": "Power maps",
      "location": "§1.1 · Definition 1",
      "title": "Each hidden layer raises the degree",
      "takeaway": "With L matrices, the network applies the power L − 1 times.",
      "intro": "A network alternates two moves. A matrix $W_i$ mixes $d_{i-1}$ coordinates into $d_i$, and $\\sigma$ raises each coordinate to the power $r$. The widths are $\\mathbf d:=(d_0,\\ldots,d_L)$ and there are no biases.",
      "answer": "Mixing polynomials of one degree keeps that degree. Raising to a power multiplies it by $r$. With $L$ matrices the power acts $L-1$ times, so the outputs are homogeneous of degree $q:=r^{L-1}$.",
      "formula": "p_{\\mathbf w}(x):=W_L\\sigma(\\cdots\\sigma(W_1x))",
      "layout": "stack"
    },
    {
      "key": "space",
      "page": 5,
      "from": 350,
      "to": 451,
      "label": "Coefficient space",
      "location": "§1.1 · Equation (3)",
      "title": "How much room is there?",
      "takeaway": "The ambient dimension is one ceiling on expressiveness.",
      "intro": "The outputs are homogeneous of degree $q$, so count the monomials of that degree. With inputs $x,y,z$ and $q=2$ there are six, $$x^2,\\quad xy,\\quad xz,\\quad y^2,\\quad yz,\\quad z^2.$$ In general, distribute $q$ powers among $d_0$ variables and repeat for each of the $d_L$ outputs.",
      "answer": "The parameter map $\\Psi_{\\mathbf d,r}$ sends the weights to a point in this $M$-dimensional space. All points it reaches form the neuromanifold. Its Zariski closure is the neurovariety $\\mathcal V_{\\mathbf d,r}$ [29]. The two have the same dimension, which is at most $M$.",
      "formula": "M:=d_L\\binom{q+d_0-1}{d_0-1}",
      "layout": "stack"
    },
    {
      "key": "scaling",
      "page": 6,
      "from": 456,
      "to": 611,
      "label": "Hidden symmetries",
      "location": "§1.1 · Multi-homogeneity",
      "title": "Which changes cancel out?",
      "takeaway": "Each hidden neuron has one free scale.",
      "intro": "Scale a neuron’s incoming weights by $c$ and its power grows by $c^r$. Divide its outgoing weight by $c^r$ and nothing has happened [24]. $$c^{-r}\\,(c\\,z)^r=z^r$$",
      "answer": "The weights that give one function form its fiber. Each hidden neuron supplies one such scale, so a general fiber has dimension at least $H:=\\sum_{i=1}^{L-1}d_i$. Reordering neurons also preserves the function, but it offers finitely many choices and no direction to move in.",
      "formula": "",
      "layout": "theorem",
      "result": "4"
    },
    {
      "key": "ceilings",
      "page": 7,
      "from": 308,
      "to": 422,
      "label": "Expected dimension",
      "location": "§1.1 · Definition 5",
      "title": "Two ceilings, and the lower one counts",
      "takeaway": "The coefficient count can bind before the weight count does.",
      "intro": "There are $N:=\\sum_{i=1}^L d_{i-1}d_i$ weights, and $H$ scales are wasted. At most $N-H$ directions remain. The space of outputs has only $M$ directions. The dimension cannot exceed either number.",
      "answer": "For widths $(3,2,1)$ there are $N-H=8-2=6$ directions, against $M=\\tbinom{r+2}{2}$ coefficients. $$\\begin{array}{c|ccccc}r&1&2&3&4&5\\\\\\hline M&3&6&10&15&21\\\\ \\min&3&6&6&6&6\\end{array}$$ At low degree the coefficients run out first, at high degree the weights do. The expected dimension minus the actual one is the defect [27]. It can be positive, because weights may depend on one another in further ways [2, 24].",
      "formula": "\\mathrm{edim}\\,\\mathcal V_{\\mathbf d,r}:=\\min\\{N-H,M\\}",
      "layout": "hero"
    },
    {
      "key": "threshold",
      "page": 8,
      "from": 316,
      "to": 473,
      "label": "Last exception",
      "location": "§1.2 · Definition 10",
      "title": "After which degree does nothing fail?",
      "takeaway": "The threshold is the last degree with a positive defect, or zero if there is none.",
      "intro": "Fix the widths and compare expected with actual dimension at each degree. The threshold $\\mathrm{ActThr}(\\mathbf d)$ is the least integer $t\\ge0$ such that the two agree for <span class=\"key\">every</span> integer $r>t$.",
      "answer": "Here are the dimensions for three inputs and one output, with failures in red and the expected value in brackets. $$\\begin{array}{c|cccccc|c}r&1&2&3&4&5&6&\\mathrm{ActThr}\\\\\\hline(3,2,1)&3&{\\color{#b32b16}5\\,[6]}&6&6&6&6&2\\\\(3,3,1)&3&6&9&9&9&9&0\\\\(3,5,1)&3&6&10&{\\color{#b32b16}14\\,[15]}&15&15&4\\end{array}$$ The last row succeeds three times and then fails, a classical exception for sums of fourth powers [2]. So the threshold is the last failure, or zero if there is none. Theorem 18 shows that the failures always stop when the input and hidden widths exceed one.",
      "formula": "",
      "layout": "stack",
      "aside": {
        "after": "a classical exception for sums of fourth powers [2].",
        "ask": "Why do five fourth powers fail?",
        "body": "The coefficient vectors of $\\ell_1,\\ldots,\\ell_5$ are five points in the projective plane, and some conic $q=0$ passes through all five. Changing the weights moves $F$ in the directions $\\ell_i^3m$, with $m$ any linear form. Read $q^2$ as a differential operator. It sends every $\\ell_i^3m$ to zero, because $q^2$ vanishes to second order at each point. This is one linear condition on $15$ coefficients, so at most $14$ directions remain."
      }
    },
    {
      "key": "forms",
      "page": 9,
      "from": 96,
      "to": 240,
      "label": "Two forms",
      "location": "§1.2 · Example 11",
      "title": "Eight weights, at most six freedoms",
      "takeaway": "Absorbing two output weights leaves at most six parameters.",
      "intro": "The architecture $(3,2,1)$ will be our test case. It has eight weights. Each hidden unit computes a linear form in three inputs, and the output adds two powers.",
      "answer": "With nonnegative weights, as in Example 11, an outgoing weight $u$ can be moved inside, since $u\\,\\ell^r=(u^{1/r}\\ell)^r$. What remains is $F=\\ell_1^r+\\ell_2^r$ with six coefficients. Do all six matter? The answer will depend on $r$.",
      "formula": "F(x)=\\ell_1(x)^r+\\ell_2(x)^r",
      "layout": "stack"
    },
    {
      "key": "samples",
      "page": 9,
      "from": 405,
      "to": 658,
      "label": "Jacobian",
      "location": "§1.2 · Equations (10)–(11)",
      "title": "Test six numbers instead of a polynomial",
      "takeaway": "An invertible six by six minor certifies six independent directions.",
      "intro": "Evaluate $F$ at six points. If those six numbers can be varied independently, the polynomial has at least six freedoms. Take $\\ell_1=x_1+x_2+x_3$ and $\\ell_2=x_1+2x_2+3x_3$. The entry for a test point $x$ and a weight $w_{ij}$ is",
      "answer": "The test points are the coordinate vectors and their pairwise sums. At $r=2$ the matrix $J(r)$, divided by $r$, kills a vector. $$\\left(\\begin{array}{ccc|ccc}1&0&0&1&0&0\\\\0&1&0&0&2&0\\\\0&0&1&0&0&3\\\\2&2&0&3&3&0\\\\2&0&2&4&0&4\\\\0&2&2&0&5&5\\end{array}\\right)\\begin{pmatrix}1\\\\2\\\\3\\\\-1\\\\-1\\\\-1\\end{pmatrix}=0$$ The vector says to add $\\varepsilon\\ell_2$ to $\\ell_1$ and subtract $\\varepsilon\\ell_1$ from $\\ell_2$, a small <span class=\"key\">rotation</span> of the pair. For every integer $r>2$ the matrix $J(r)$ is invertible, which certifies dimension six.",
      "formula": "\\frac{\\partial\\,\\ell_i(x)^r}{\\partial w_{ij}}=r x_j\\ell_i(x)^{r-1}",
      "layout": "stack"
    },
    {
      "key": "zeros",
      "page": 10,
      "from": 96,
      "to": 442,
      "label": "Rank loss",
      "location": "§1.2 · Figure 1",
      "title": "Squaring fails because squares can be rotated",
      "takeaway": "At degree two, rotating the two forms is an extra symmetry that costs one dimension.",
      "intro": "Put $\\tilde\\ell_1=\\cos\\theta\\,\\ell_1-\\sin\\theta\\,\\ell_2$ and $\\tilde\\ell_2=\\sin\\theta\\,\\ell_1+\\cos\\theta\\,\\ell_2$. Then, for every angle, $$\\tilde\\ell_1^{\\,2}+\\tilde\\ell_2^{\\,2}=\\ell_1^2+\\ell_2^2.$$ The weights move and the function does not. This is a continuous freedom beyond the two scales.",
      "answer": "It costs one dimension, so six drops to five. The paper counts it differently. A sum of two squares in three variables is a degenerate quadratic form, and these have five freedoms. At higher degree no rotation survives. In Figure 1 the determinant vanishes at the integers one and two only, so the last failure is $r=2$. Degree one is no failure, since only three coefficients exist there and all are reached.",
      "formula": "",
      "layout": "theorem",
      "result": "11",
      "aside": {
        "after": "At higher degree no rotation survives.",
        "ask": "What happens to fourth powers?",
        "toy": true,
        "body": "Turn $5x_1$ and $5x_2$ into $3x_1-4x_2$ and $4x_1+3x_2$. The squares still add up to $25x_1^2+25x_2^2$. The fourth powers give $$337x_1^4+336x_1^3x_2+1728x_1^2x_2^2-336x_1x_2^3+337x_2^4$$ instead of $625x_1^4+625x_2^4$. Only quarter turns still work, and they just swap the two forms and change a sign."
      }
    },
    {
      "key": "pivot",
      "page": 16,
      "from": 272,
      "to": 429,
      "label": "Two descriptions",
      "location": "§2.3 · Equation (18)",
      "title": "An extra symmetry is an identity among powers",
      "takeaway": "A second description of the same output gives a linear relation among powers.",
      "intro": "The rotation worked because $\\ell_1^2+\\ell_2^2=\\tilde\\ell_1^2+\\tilde\\ell_2^2$. In any network, one output is a sum of powers of the last hidden inputs $Q_j$. If other weights give the same output, there are two such sums.",
      "answer": "Proportional terms combine, since $(cQ)^r=c^rQ^r$. If anything is left, some powers of pairwise non-proportional polynomials are linearly dependent. So the question about networks becomes one about polynomials. <span class=\"key\">Can such a dependence persist when $r$ is large?</span>",
      "formula": "\\sum_j a_jQ_j^r=\\sum_j\\tilde a_j\\widetilde Q_j^r",
      "layout": "stack"
    },
    {
      "key": "wronskian",
      "page": 11,
      "from": 117,
      "to": 334,
      "label": "One variable",
      "location": "§2.1 · Newman and Slater",
      "title": "High powers rarely sum to one",
      "takeaway": "A sum of k nonconstant rational nth powers can equal one only for bounded n.",
      "intro": "Start with two terms. The familiar parametrization of the circle, $$\\Bigl(\\frac{1-t^2}{1+t^2}\\Bigr)^2+\\Bigl(\\frac{2t}{1+t^2}\\Bigr)^2=1,$$ solves the equation for $n=2$. For $n\\ge3$ no nonconstant rational functions satisfy $R_1^n+R_2^n=1$. Theorem 13 gives a limit for any number of terms.",
      "answer": "The proof, adapted from [33], starts with a trick. One equation in $k$ unknown powers is too little, so differentiate it $k-1$ times. This gives $k$ equations with right side $(1,0,\\ldots,0)^T$. If the powers are independent, their Wronskian matrix $W$ is invertible and the system can be solved.",
      "formula": "",
      "layout": "theorem",
      "result": "13",
      "symbols": {
        "W": "Wronskian matrix.",
        "n": "Common exponent.",
        "R": "Rational function.",
        "A": "Largest degree of a reduced numerator or denominator.",
        "D": "Diagonal column scaling.",
        "B": "Matrix with the first column replaced."
      }
    },
    {
      "key": "cancel",
      "page": 11,
      "from": 367,
      "to": 626,
      "label": "Cancellation",
      "location": "§2.1 · Equation (13)",
      "title": "Derivatives barely touch a high power",
      "takeaway": "All dependence on the exponent n can be factored out of the matrix.",
      "intro": "By the product rule, each derivative of $R^n$ uses up at most one factor $R$. $$(R^n)'=R^{n-1}\\cdot nR',\\qquad (R^n)''=R^{n-2}\\cdot\\bigl(n(n-1)R'^2+nRR''\\bigr)$$ After $k-1$ derivatives, every entry in the column still contains $R^{n+1-k}$.",
      "answer": "Pull this factor out of each column by a diagonal matrix $D$. What stays inside has a degree that does not grow with $n$. Cramer’s rule solves for the first removed factor, with $B$ the matrix $WD$ after its first column is replaced by $(1,0,\\ldots,0)^T$. The large power is now alone on the left.",
      "formula": "R_1^{n+1-k}=\\frac{\\det B}{\\det(WD)}",
      "layout": "stack",
      "symbols": {
        "W": "Wronskian matrix.",
        "n": "Common exponent.",
        "R": "Rational function.",
        "A": "Largest degree of a reduced numerator or denominator.",
        "D": "Diagonal column scaling.",
        "B": "Matrix with the first column replaced."
      },
      "aside": {
        "after": "What stays inside has a degree that does not grow with $n$.",
        "ask": "What does this look like for two terms?",
        "toy": true,
        "body": "For $k=2$ there is one derivative, and each column gives up $R_j^{n-1}$. $$\\begin{pmatrix}R_1^n&R_2^n\\\\(R_1^n)'&(R_2^n)'\\end{pmatrix}=\\begin{pmatrix}R_1&R_2\\\\nR_1'&nR_2'\\end{pmatrix}\\begin{pmatrix}R_1^{n-1}&0\\\\0&R_2^{n-1}\\end{pmatrix}$$ In the first matrix on the right, $n$ is only a coefficient. It no longer appears as an exponent."
      }
    },
    {
      "key": "degrees",
      "page": 12,
      "from": 432,
      "to": 653,
      "label": "Degree bound",
      "location": "§2.1 · Equation (14)",
      "title": "The left side outgrows the right",
      "takeaway": "The number of terms, and not their degree, limits the exponent.",
      "intro": "Count degrees on both sides, adding numerator and denominator. Let $A$ be the largest degree among the $R_j$ in lowest terms. The power on the left needs at least the first quantity. The two determinants supply at most the second. $$A\\,(n+1-k)\\;\\le\\;A\\,(k-1)(6k-2)-k(k-1)$$ Dividing by $A$ leaves",
      "answer": "The left side grows with $n$ and the right side does not, so a large $n$ is impossible. Both sides are nearly proportional to $A$. This is why the degrees of the $R_j$ disappear from the final bound $6k^2-6k+1$. If the powers are dependent, the same argument applies to an independent subset of them.",
      "formula": "n\\le 6k^2-7k+1-\\frac{k(k-1)}{A}",
      "layout": "stack",
      "symbols": {
        "W": "Wronskian matrix.",
        "n": "Common exponent.",
        "R": "Rational function.",
        "A": "Largest degree of a reduced numerator or denominator.",
        "D": "Diagonal column scaling.",
        "B": "Matrix with the first column replaced."
      }
    },
    {
      "key": "divide",
      "page": 13,
      "from": 192,
      "to": 345,
      "label": "Normalize",
      "location": "§2.2 · From fractions to powers",
      "title": "From polynomials to fractions and back",
      "takeaway": "A polynomial identity becomes a rational identity.",
      "intro": "Divide by the right side. For example, $$(1-t^2)^2+(2t)^2=(1+t^2)^2$$ becomes the circle identity after division by $(1+t^2)^2$. A ratio $P_i/R$ is constant only if $P_i$ is proportional to $R$, and the hypothesis excludes this. Theorem 13 then applies.",
      "answer": "A relation $p_1^r+\\cdots+p_k^r=0$ fits the same pattern. Move one term across and divide by it, with an $r$th root of $-1$ absorbing the sign. Only $k-1$ ratios remain. This is why $k-1$ appears from here on.",
      "formula": "",
      "layout": "theorem",
      "result": "14",
      "symbols": {
        "R": "Polynomial on the right side.",
        "n": "Common power."
      }
    },
    {
      "key": "line",
      "page": 14,
      "from": 96,
      "to": 280,
      "label": "A general line",
      "location": "§2.2 · Lemma 15",
      "title": "One line can see every difference",
      "takeaway": "A general line keeps non-proportional polynomials non-proportional.",
      "intro": "Networks have many input variables, and Theorem 13 allows one. So restrict to a line $\\ell(t):=tx+(1-t)y$. The danger is that different polynomials become proportional there. On a line through the origin, $x_1$ and $x_2$ both restrict to multiples of $t$. On a general line they vanish at different times.",
      "answer": "For general points $x$ and $y$, every ratio $p_i/p_j$ takes different values at the two ends, so it is not constant along the line. Only finitely many polynomial conditions have to be avoided. Corollary 14 applies on the line and bounds the exponent, whatever the number of variables.",
      "formula": "\\frac{p_i(x)}{p_j(x)}\\ne\\frac{p_i(y)}{p_j(y)}",
      "layout": "stack",
      "symbols": {
        "x": "First endpoint of the line.",
        "y": "Second endpoint of the line."
      }
    },
    {
      "key": "independent",
      "page": 14,
      "from": 345,
      "to": 650,
      "label": "Independence",
      "location": "§2.2 · Proposition 16",
      "title": "High powers of different polynomials are independent",
      "takeaway": "Large powers of distinct polynomial directions are independent.",
      "intro": "At $r=1$ the forms $x$, $y$, $x+y$ satisfy a linear relation. At $r=2$ they no longer do. In the basis $x^2,xy,y^2$ the coefficients are $$\\begin{array}{r|ccc}&x^2&xy&y^2\\\\\\hline x^2&1&0&0\\\\y^2&0&0&1\\\\(x+y)^2&1&2&1\\end{array}$$ and only the last row has a mixed term. Proposition 16 says that high powers always separate.",
      "answer": "Suppose $\\sum_i\\alpha_ip_i^r=0$. Drop the zero coefficients and absorb the others through complex roots $\\beta_i^r=\\alpha_i$. Then $\\sum_i(\\beta_ip_i)^r=0$, which Lemma 15 forbids above the bound. Corollary 17 is the homogeneous case, conjectured in [24]. See [38] for related questions.",
      "formula": "",
      "layout": "theorem",
      "result": "16",
      "aside": {
        "after": "Proposition 16 says that high powers always separate.",
        "ask": "What if we add a fourth form?",
        "toy": true,
        "body": "Add $x-y$. At $r=2$ there are four squares and only three coefficients, so a relation must exist: $$(x+y)^2+(x-y)^2=2x^2+2y^2.$$ At $r=3$ the four cubes are already independent. Proposition 16 guarantees this for four polynomials only when $r>37$, but then it holds whatever the polynomials are."
      }
    },
    {
      "key": "width",
      "page": 15,
      "from": 281,
      "to": 429,
      "label": "Width bound",
      "location": "§2.3 · Equations (15)–(16)",
      "title": "Why twice the widest hidden layer?",
      "takeaway": "Comparing two networks doubles the number of terms.",
      "intro": "The bound counts powers and nothing else. If no hidden layer is wider than $h$, two descriptions of one output use at most $2h$ powers. Insert $k=2h$ in Proposition 16. Its $k-1$ is $m=2h-1$.",
      "answer": "Depth is absent because the argument handles one layer at a time, and each step sees at most $2h$ powers. The price is precision. For $(3,2,1)$ the theorem gives $37$, while the true threshold is two.",
      "formula": "",
      "layout": "theorem",
      "result": "18"
    },
    {
      "key": "generic",
      "page": 6,
      "from": 155,
      "to": 407,
      "label": "Complex fibers",
      "location": "§1.1 · Equations (4)–(5)",
      "title": "Why count over the complex numbers?",
      "takeaway": "The complex image closure has the same dimension as the real one.",
      "intro": "The proof takes $r$th roots and counts solutions. Over $\\mathbb R$ both are delicate. The equation $w^2=y$ has two solutions or none, depending on the sign of $y$. Over $\\mathbb C$ it has two for every $y\\ne0$. So allow complex weights, and let $Y$ be the closure of the larger image.",
      "answer": "Nothing is lost. The map $\\Psi_{\\mathbf d,r}$ has real coefficients, and real weights are dense enough that they reach a smooth point of $Y$. There the real and complex dimensions agree [41]. We may count over $\\mathbb C$ and read off the answer over $\\mathbb R$.",
      "formula": "\\dim Y=\\dim\\mathcal V_{\\mathbf d,r}",
      "layout": "stack"
    },
    {
      "key": "match",
      "page": 16,
      "from": 360,
      "to": 650,
      "label": "Matching units",
      "location": "§2.3 · Equations (18)–(19)",
      "title": "Every hidden unit needs a partner",
      "takeaway": "Independence forces the two descriptions to match term by term.",
      "intro": "Suppose two sets of weights give the same output, with the first set general. Its hidden inputs $Q_1,\\ldots,Q_h$ are pairwise non-proportional and all of them contribute. Above the bound, Proposition 16 leaves no way for an unmatched power to cancel.",
      "answer": "So every $Q_j$ is proportional to some $\\widetilde Q_i$, and there are just enough units for one partner each. Reorder and rescale, and the last hidden layers agree. Independence then equates the output weights. Remove the last matrix and repeat on the shorter network. A single matrix is determined by its function, by Example 6.",
      "formula": "",
      "layout": "stack",
      "aside": {
        "after": "are pairwise non-proportional and all of them contribute.",
        "ask": "What if two units coincide?",
        "toy": true,
        "body": "If $Q_1=Q_2=Q$, the output only sees the sum of their weights: $$1\\cdot Q^r+3\\cdot Q^r=2\\cdot Q^r+2\\cdot Q^r=4Q^r.$$ Weight can be shifted from one unit to the other at any degree. General weights avoid this, and the dimension is measured at general weights."
      }
    },
    {
      "key": "fiber",
      "page": 17,
      "from": 96,
      "to": 213,
      "label": "Fiber dimension",
      "location": "§2.3 · End of proof",
      "title": "Weights split into function and redundancy",
      "takeaway": "The dimension of the image is the weight count minus the dimension of a general fiber.",
      "intro": "Picture one neuron with incoming weight $a$, outgoing weight $b$ and output $b(ax)^2$. The plane of weights is striped by fibers, the curves where $ba^2$ is constant. Moving along one changes nothing. Moving across changes the function. Two weights split as $2=1+1$, and in general",
      "answer": "The matching argument shows that for large $r$ a general fiber contains the scales and reorderings of Lemma 4 and nothing else, so its dimension is $H$. The fiber dimension theorem [39] gives $\\dim Y=N-H$. This proves Theorem 18. Corollary 19 recovers the conjecture in [27], where a single input is also allowed.",
      "formula": "N=\\dim Y+H",
      "layout": "stack"
    },
    {
      "key": "square",
      "page": 18,
      "from": 400,
      "to": 488,
      "label": "Equal widths",
      "location": "§3 · Theorem 22",
      "title": "At equal widths, squaring is enough",
      "takeaway": "It suffices to compute the fiber over the identity network.",
      "intro": "For widths $(2,2,2)$ the formula gives $2\\cdot4-2=6$. The general bound promises this only for $r>37$. Theorem 22 gives it for every $r\\ge2$, and does so at any depth.",
      "answer": "The proof needs no bound on powers. It studies a single network, the one whose matrices are all the identity. Its output is $(x_1^q,\\ldots,x_d^q)$. General fibers are never larger than special ones [39], so it is enough to find <span class=\"key\">one</span> fiber of dimension $(L-1)d$. The next three steps compute this one.",
      "formula": "",
      "layout": "theorem",
      "result": "22",
      "aside": {
        "after": "fiber of dimension $(L-1)d$.",
        "ask": "Why can one fiber speak for all?",
        "toy": true,
        "body": "Take the map $(a,b)\\mapsto(a,ab)$. Over a point $(s,t)$ with $s\\ne0$ the fiber is the single point $(s,t/s)$. Over $(0,0)$ it is the whole line $a=0$. At special points a fiber can become larger, but never smaller. So a special fiber that is small bounds the general one."
      }
    },
    {
      "key": "kernel",
      "page": 18,
      "from": 96,
      "to": 351,
      "label": "Invertibility",
      "location": "§3 · Proposition 21",
      "title": "No singular matrix can hide",
      "takeaway": "Every representation of the coordinate powers uses invertible matrices.",
      "intro": "The powers $x_1^q,\\ldots,x_d^q$ vanish together only at the origin. So a network that produces them has no other zero. A singular matrix would create one. For example, with $W_1=\\bigl(\\begin{smallmatrix}1&1\\\\0&1\\end{smallmatrix}\\bigr)$ and the singular $W_2=\\bigl(\\begin{smallmatrix}1&-4\\\\2&-8\\end{smallmatrix}\\bigr)$, $$\\begin{pmatrix}1\\\\1\\end{pmatrix}\\xrightarrow{\\;W_1\\;}\\begin{pmatrix}2\\\\1\\end{pmatrix}\\xrightarrow{\\;z^2\\;}\\begin{pmatrix}4\\\\1\\end{pmatrix}\\xrightarrow{\\;W_2\\;}\\begin{pmatrix}0\\\\0\\end{pmatrix}.$$",
      "answer": "The input was found backwards. Start from a nonzero vector in the kernel of the first singular matrix. Everything before it can be undone, since the earlier matrices are invertible and complex roots exist. This always leads to a nonzero input that the network sends to zero. The contradiction shows that all matrices are invertible.",
      "formula": "",
      "layout": "theorem",
      "result": "21"
    },
    {
      "key": "monomial",
      "page": 19,
      "from": 378,
      "to": 652,
      "label": "Pure powers",
      "location": "§3 · Equation (22)",
      "title": "A sum of pure powers is rarely a power",
      "takeaway": "Each row of the inverse of the last matrix has exactly one nonzero entry.",
      "intro": "The last matrix is invertible, so undo it. Each $Q_i^r$ is then a combination of the pure powers $x_j^q$. It is also an $r$th power, so its roots come in groups of $r$.",
      "answer": "Suppose two terms survive. Set one variable to $t$, the other to one and the rest to zero. Up to a factor this leaves $t^q+b$ with $b\\ne0$. Compare $$t^4+b\\ \\text{ with four different roots},\\qquad (t^2+1)^2\\ \\text{ with two double roots}.$$ An $r$th power with $r>1$ never has only simple roots. So each row of $W_L^{-1}$ has a single nonzero entry, and $W_L$ is a permutation matrix with scaled entries.",
      "formula": "Q_i(x)^r=\\sum_j (W_L^{-1})_{ij}x_j^q",
      "layout": "stack"
    },
    {
      "key": "squeeze",
      "page": 20,
      "from": 96,
      "to": 450,
      "label": "One special fiber",
      "location": "§3 · Equations (23)–(24)",
      "title": "Peel the layers and count the scales",
      "takeaway": "The lower and upper bounds meet for every power above one.",
      "intro": "The last matrix only reorders and scales. Undo it and take roots. The shorter network must again produce pure powers, with the exponent divided by $r$. For $L=4$ and $r=2$, $$x_j^8\\;\\xrightarrow{\\;W_4\\;}\\;x_j^4\\;\\xrightarrow{\\;W_3\\;}\\;x_j^2\\;\\xrightarrow{\\;W_2\\;}\\;x_j.$$ Each peeled layer releases $d$ scales. The first matrix has none left.",
      "answer": "So this fiber has dimension $(L-1)d$. A general fiber has at most this dimension, by [39], and at least this dimension, by Lemma 4. The bounds meet, and subtracting from the $Ld^2$ weights gives the formula for every $r\\ge2$.",
      "formula": "\\dim Y=Ld^2-(L-1)d",
      "layout": "stack",
      "aside": {
        "after": "gives the formula for every $r\\ge2$.",
        "ask": "What is the fiber for two layers?",
        "toy": true,
        "body": "Take widths $(2,2,2)$ and $r=2$, with target $(x_1^2,x_2^2)$. Up to swapping the two hidden units, the only choices are $$W_1=\\begin{pmatrix}c_1&0\\\\0&c_2\\end{pmatrix},\\qquad W_2=\\begin{pmatrix}c_1^{-2}&0\\\\0&c_2^{-2}\\end{pmatrix}.$$ Two numbers are free, so the fiber has dimension two. There are eight weights, and $8-2=6$."
      }
    },
    {
      "key": "linear",
      "page": 18,
      "from": 497,
      "to": 580,
      "label": "Degree one",
      "location": "§3 · Reading note",
      "title": "Is the threshold zero or one?",
      "takeaway": "The printed minimum changes the reported threshold.",
      "intro": "At $r=1$ the network is one linear map, with $d^2$ freedoms. For widths $(2,2,2)$ that is four. The proof compares it with the weight count $Ld^2-(L-1)d=6$ and records a positive defect. Hence the stated threshold one.",
      "answer": "Definition 5 takes a minimum, though, and there are only $M=d^2=4$ coefficients. With that ceiling nothing is missing at degree one. Definition 10 then gives <b>zero</b> where the paper reports <b>one</b>. The formula of Theorem 22 for $r\\ge2$ is unaffected.",
      "formula": "\\min\\{Ld^2-(L-1)d,d^2\\}=d^2",
      "layout": "stack"
    },
    {
      "key": "sharper",
      "page": 20,
      "from": 502,
      "to": 653,
      "label": "Sharper bounds",
      "location": "§4 · Universal bound",
      "title": "Where could the quadratic bound improve?",
      "takeaway": "A sharper bound on power identities would pass to networks.",
      "intro": "The bound is safe and far from sharp. For four powers Lemma 15 allows $r$ up to $37$. If the polynomials have no common zero, a result of Green [16] lowers this to $15$. Any improvement in Lemma 15 passes directly to Theorem 18.",
      "answer": "The extra hypothesis is a real restriction. Homogeneous polynomials of positive degree all vanish at the origin, and that is what a network produces. A sharper estimate has to be matched with the polynomials that actually occur.",
      "formula": "r\\le k^2-1",
      "layout": "stack"
    },
    {
      "key": "pyramid",
      "page": 21,
      "from": 198,
      "to": 321,
      "label": "Narrowing layers",
      "location": "§4 · Pyramidal networks",
      "title": "Does squaring suffice as widths shrink?",
      "takeaway": "The paper leaves the non-increasing case open.",
      "intro": "Suppose $d_0\\ge d_1\\ge\\cdots\\ge d_L>1$. The conjecture in [27] predicts the expected dimension for every $r>1$. The condition $d_L>1$ is needed, since $(3,2,1)$ fails at $r=2$. The proof for equal widths stops at one step. A matrix that narrows has a kernel and cannot be undone.",
      "answer": "Is there another network whose fiber is small and can be computed? That would settle the conjecture. The authors also propose thresholds for rational [8] and tropical networks [3, 10, 11, 46].",
      "formula": "",
      "layout": "finale"
    }
  ],
  "results": [
    {
      "id": "4",
      "label": "Lemma 4",
      "name": "Multi-homogeneity",
      "page": 6,
      "from": 456,
      "to": 611,
      "formal": "Permute hidden units and scale each incoming row by a nonzero factor $c$. Apply the matching permutation to outgoing columns and multiply the corresponding column by $c^{-r}$. The function stays fixed.",
      "plain": "Each hidden unit contributes a continuous scaling freedom. Reordering units contributes no dimension."
    },
    {
      "id": "5",
      "label": "Definition 5",
      "name": "Expected dimension",
      "page": 7,
      "from": 306,
      "to": 388,
      "formal": "The expected dimension of the neurovariety is\n@\\mathrm{edim}\\,\\mathcal V_{\\mathbf d,r}:=\\min\\left\\{d_L+\\sum_{i=0}^{L-1}(d_id_{i+1}-d_{i+1}),\\ d_L\\binom{r^{L-1}+d_0-1}{d_0-1}\\right\\}.",
      "plain": "Count the weights and subtract one scaling freedom for each hidden unit. Compare this with the number of coefficients the output has. The smaller number is an upper bound on the dimension."
    },
    {
      "id": "6",
      "label": "Example 6",
      "page": 7,
      "from": 430,
      "to": 473,
      "formal": "For one layer the parameter map identifies the weights with all linear maps, so the dimension is $d_0d_1$.",
      "plain": "Each entry of the only matrix is already a coefficient.",
      "terms": [
        "5"
      ]
    },
    {
      "id": "10",
      "label": "Definition 10",
      "name": "Activation degree threshold",
      "page": 8,
      "from": 394,
      "to": 470,
      "formal": "For an architecture $\\mathbf d$ with $L>1$,\n@\\mathrm{ActThr}(\\mathbf d):=\\min\\{\\tilde r\\in\\mathbb N_{\\ge0}:\\dim\\mathcal V_{\\mathbf d,r}=\\mathrm{edim}\\,\\mathcal V_{\\mathbf d,r}\\text{ for all }r>\\tilde r\\}.",
      "plain": "The smallest degree beyond which a network with these widths always has the expected dimension.",
      "terms": [
        "5"
      ]
    },
    {
      "id": "11",
      "label": "Example 11",
      "page": 10,
      "from": 96,
      "to": 167,
      "formal": "For architecture $(3,2,1)$ the activation degree threshold is two.",
      "plain": "Six evaluations detect six independent directions for every integer degree above two. At two the quadratic form has rank at most two.",
      "terms": [
        "10"
      ]
    },
    {
      "id": "13",
      "label": "Theorem 13",
      "name": "Powers summing to one",
      "page": 11,
      "from": 155,
      "to": 235,
      "formal": "Let $R_1,\\ldots,R_k$ be nonconstant rational functions in one variable. If their $n$th powers sum to one for an integer $n>1$, then $n\\le 6k^2-6k+1$.",
      "plain": "A fixed number of nonconstant rational functions cannot sustain this identity at arbitrarily high powers."
    },
    {
      "id": "14",
      "label": "Corollary 14",
      "name": "From fractions to polynomials",
      "page": 13,
      "from": 192,
      "to": 235,
      "formal": "Suppose $P_1,\\ldots,P_k,R$ are univariate polynomials, $R\\ne0$, and no $P_i$ is proportional to $R$. If $\\sum_i P_i^n=R^n$ for a positive integer $n$, then $n\\le 6k^2-6k+1$.",
      "plain": "Divide by the power on the right. Each ratio is nonconstant.",
      "uses": [
        "13"
      ]
    },
    {
      "id": "15",
      "label": "Lemma 15",
      "name": "Several variables",
      "page": 13,
      "from": 452,
      "to": 532,
      "formal": "For pairwise non-proportional complex multivariate polynomials $p_1,\\ldots,p_k$, a relation $\\sum_i p_i^r=0$ forces $r\\le 6(k-1)^2-6(k-1)+1$.",
      "plain": "Move one term across and restrict to a line that keeps all ratios nonconstant.",
      "uses": [
        "14"
      ]
    },
    {
      "id": "16",
      "label": "Proposition 16",
      "name": "Independence of powers",
      "page": 14,
      "from": 345,
      "to": 405,
      "formal": "Over any subfield of $\\mathbb C$, the $r$th powers of $k$ pairwise non-proportional polynomials are linearly independent whenever\n@r>6(k-1)^2-6(k-1)+1.",
      "plain": "The bound depends only on how many polynomials occur. Neither their degree nor the number of variables enters.",
      "uses": [
        "15"
      ]
    },
    {
      "id": "17",
      "label": "Corollary 17",
      "name": "The homogeneous case",
      "page": 15,
      "from": 96,
      "to": 155,
      "formal": "For $k$ real homogeneous polynomials of the same degree in $d$ variables, each pair linearly independent, all $k$ powers are independent for $r>6(k-1)^2-6(k-1)+1$.",
      "plain": "This resolves the homogeneous case posed by Kileel, Trager and Bruna.",
      "uses": [
        "16"
      ]
    },
    {
      "id": "18",
      "label": "Theorem 18",
      "name": "Threshold at every depth",
      "page": 15,
      "from": 281,
      "to": 429,
      "formal": "Let $L>1$ and $d_0,\\ldots,d_{L-1}>1$. Set $m:=2\\max_{1\\le i<L}d_i-1$. Then\n@\\mathrm{ActThr}(\\mathbf d)\\le 6m^2-6m+1.\nAbove this bound the dimension equals the number of weights minus the total hidden width.",
      "plain": "A quadratic bound in the largest hidden width suffices at every depth. The output may be scalar.",
      "uses": [
        "4",
        "16"
      ],
      "terms": [
        "5",
        "10"
      ]
    },
    {
      "id": "19",
      "label": "Corollary 19",
      "name": "High degrees suffice",
      "page": 17,
      "from": 222,
      "to": 267,
      "formal": "For fixed widths with $d_i>1$ for $1\\le i<L$, the dimension equals the expected dimension for every sufficiently large activation degree.",
      "plain": "This is the eventual equality conjectured by Kubjas, Li and Wiesmann. With one input the ambient coefficient count already settles it.",
      "uses": [
        "18"
      ],
      "terms": [
        "5"
      ]
    },
    {
      "id": "21",
      "label": "Proposition 21",
      "name": "Only the trivial zero",
      "page": 18,
      "from": 96,
      "to": 177,
      "formal": "For square complex weights of common size $d$ and coordinatewise positive integer powers, the network vanishes only at the origin if and only if every weight matrix is invertible.",
      "plain": "The first singular matrix would kill a nonzero vector reachable through the earlier layers."
    },
    {
      "id": "22",
      "label": "Theorem 22",
      "name": "Equal widths: threshold one",
      "page": 18,
      "from": 400,
      "to": 488,
      "formal": "For $L>1$ and all widths equal to $d>1$, the authors report $\\mathrm{ActThr}(\\mathbf d)=1$. For every integer $r>1$,\n@\\dim\\mathcal V_{\\mathbf d,r}=Ld^2-(L-1)d.",
      "plain": "Every nonlinear power attains the weight count after scaling. The reported threshold uses that count at degree one too. Definition 5 caps it at the ambient dimension, which changes the minimum in Definition 10.",
      "uses": [
        "21"
      ],
      "terms": [
        "5",
        "10"
      ]
    }
  ],
  "references": [
    {
      "a": "F. Albertini and E. D. Sontag",
      "t": "For neural networks, function determines form",
      "v": "Neural Networks, 6 (1993), pp. 975–990",
      "role": "Early instance of recovering a sigmoid network’s form from its function."
    },
    {
      "a": "J. Alexander and A. Hirschowitz",
      "t": "Polynomial interpolation in several variables",
      "v": "J. Algebraic Geom., 4 (1995), pp. 201–222",
      "role": "Classifies dimension exceptions for sums of powers, used in Example 7."
    },
    {
      "a": "M. Alfarra, A. Bibi, H. Hammoud, M. Gaafar, and B. Ghanem",
      "t": "On the decision boundaries of neural networks: A tropical geometry perspective",
      "v": "IEEE Transactions on Pattern Analysis and Machine Intelligence, 45 (2022), pp. 5027–5037",
      "role": "Motivates the tropical approach to decision boundaries in the outlook."
    },
    {
      "a": "S.-i. Amari, H. Park, and T. Ozeki",
      "t": "Singularities affect dynamics of learning in neuromanifolds",
      "v": "Neural Computation, 18 (2006), pp. 1007–1065",
      "role": "Explains why singularities in a family of functions can affect learning."
    },
    {
      "a": "Y. Arjevani, J. Bruna, J. Kileel, E. Polak, and M. Trager",
      "t": "Geometry and optimization of shallow polynomial networks",
      "v": "(2025)",
      "role": "Connects shallow polynomial network geometry to optimization.",
      "arxiv": "2501.06074"
    },
    {
      "a": "S. Arora, N. Cohen, N. Golowich, and W. Hu",
      "t": "A convergence analysis of gradient descent for deep linear neural networks",
      "v": "in 7th International Conference on Learning Representations, ICLR 2019, New Orleans, LA, USA, May 6-9, 2019, OpenReview.net, 2019",
      "role": "Uses deep linear networks to study gradient descent."
    },
    {
      "a": "M. Bianchini and F. Scarselli",
      "t": "On the complexity of neural network classifiers: A comparison between shallow and deep architectures",
      "v": "IEEE Transactions on Neural Networks and Learning Systems, 25 (2014), pp. 1553–1565",
      "role": "Compares depth through the topology of classifiers."
    },
    {
      "a": "N. Boullé, Y. Nakatsukasa, and A. Townsend",
      "t": "Rational neural networks",
      "v": "in Advances in Neural Information Processing Systems, vol. 33, 2020, pp. 14243–14253",
      "role": "Motivates extending degree thresholds to rational activations."
    },
    {
      "a": "M.-C. Brandenburg, G. Loho, and G. Montufar",
      "t": "The real tropical geometry of neural networks for binary classification",
      "v": "Transactions on Machine Learning Research, (2024)",
      "role": "Gives a tropical account of binary classification."
    },
    {
      "a": "V. Charisopoulos and P. Maragos",
      "t": "Morphological Perceptrons: Geometry and Training Algorithms",
      "v": "Springer, 2017",
      "role": "Connects morphological networks to the proposed tropical extension."
    },
    {
      "a": "V. Charisopoulos and P. Maragos",
      "t": "A tropical approach to neural networks with piecewise linear activations",
      "v": "2019",
      "role": "Treats piecewise linear activations with tropical geometry.",
      "arxiv": "1805.08749"
    },
    {
      "a": "S. Dey, S. Naskar, T. Mukhopadhyay, U. Gohs, A. Spickenheuer, L. Bittrich, S. Sriramula, S. Adhikari, and G. Heinrich",
      "t": "Uncertain natural frequency analysis of composite plates including effect of noise – a polynomial neural network approach",
      "v": "Composite Structures, 143 (2016), pp. 130–142",
      "role": "An application to uncertain vibration frequencies of composite plates."
    },
    {
      "a": "T. Elenius",
      "t": "Algebraic geometry of deep polynomial neural networks",
      "v": "bachelor’s thesis, Aalto University, 2022",
      "role": "Raised the high-degree problem taken up in Section 2."
    },
    {
      "a": "S. J. Fong, J. A. L. Marques, G. Li, N. Dey, R. G. Crespo, E. Herrera-Viedma, F. N. B. Gois, and J. X. Neto",
      "t": "The Comparison of Different Linear and Nonlinear Models Using Preliminary Data to Efficiently Analyze the COVID-19 Outbreak",
      "v": "Springer International Publishing, Cham, 2022, pp. 65–81",
      "role": "An example of nonlinear models for early epidemic data."
    },
    {
      "a": "R. Ghazali, A. J. Hussain, and P. Liatsis",
      "t": "Dynamic ridge polynomial neural network: Forecasting the univariate non-stationary and stationary trading signals",
      "v": "Expert Systems with Applications, 38 (2011), pp. 3765–3776",
      "role": "Applies polynomial networks to forecasting trading signals."
    },
    {
      "a": "M. L. Green",
      "t": "Some Picard theorems for holomorphic maps to algebraic varieties",
      "v": "Amer. J. Math., 97 (1975), pp. 43–75",
      "role": "Supplies the stronger bound under a no-common-zero hypothesis discussed in Section 4."
    },
    {
      "a": "J. E. Grigsby, K. Lindsey, and M. Masden",
      "t": "Local and global topological complexity measures of ReLU neural network functions",
      "v": "CoRR, abs/2204.06062 (2022)",
      "role": "Provides topological measures for ReLU function families.",
      "arxiv": "2204.06062"
    },
    {
      "a": "B. Hanin and M. Sellke",
      "t": "Approximating continuous functions by ReLU nets of minimal width",
      "v": "2018",
      "role": "Studies the width needed for uniform approximation by ReLU networks.",
      "arxiv": "1710.11278"
    },
    {
      "a": "C. Hertrich, A. Basu, M. Di Summa, and M. Skutella",
      "t": "Towards lower bounds on the depth of ReLU neural networks",
      "v": "SIAM Journal on Discrete Mathematics, 37 (2023), pp. 997–1029",
      "role": "Uses representable functions to obtain depth lower bounds."
    },
    {
      "a": "K. Hornik, M. Stinchcombe, and H. White",
      "t": "Multilayer feedforward networks are universal approximators",
      "v": "Neural Networks, 2 (1989), pp. 359–366",
      "role": "Provides the universal approximation background for the choice of expressiveness measure."
    },
    {
      "a": "H. Jaffali and L. Oeding",
      "t": "Learning algebraic models of quantum entanglement",
      "v": "Quantum Information Processing, 19 (2020)",
      "role": "Uses expected dimension to choose widths for an entanglement model."
    },
    {
      "a": "K. Kawaguchi",
      "t": "Deep learning without poor local minima",
      "v": "in Proceedings of the 30th International Conference on Neural Information Processing Systems, NIPS’16, Red Hook, NY, USA, 2016, Curran Associates Inc., p. 586–594",
      "role": "Provides a linear network example in the study of local minima."
    },
    {
      "a": "P. Kidger and T. Lyons",
      "t": "Universal approximation with deep narrow networks",
      "v": "in Conference on learning theory, PMLR, 2020, pp. 2306–2327",
      "role": "Extends narrow-network approximation results to more general activations."
    },
    {
      "a": "J. Kileel, M. Trager, and J. Bruna",
      "t": "On the expressive power of deep polynomial neural networks",
      "v": "Curran Associates Inc., Red Hook, NY, USA, 2019",
      "role": "Supplies Lemma 4 and the conjecture resolved by Corollary 17."
    },
    {
      "a": "K. Kohn, G. Montúfar, V. Shahverdi, and M. Trager",
      "t": "Function space and critical points of linear convolutional networks",
      "v": "SIAM J. Appl. Algebra Geom., 8 (2024), pp. 333–362",
      "role": "Studies critical points for linear convolutional architectures."
    },
    {
      "a": "K. Kohn, A.-L. Sattelberger, and V. Shahverdi",
      "t": "Geometry of linear neural networks: Equivariance and invariance under permutation groups",
      "v": "SIAM Journal on Matrix Analysis and Applications, 46 (2025), pp. 1378–1415",
      "role": "Studies symmetry constraints on linear networks."
    },
    {
      "a": "K. Kubjas, J. Li, and M. Wiesmann",
      "t": "Geometry of polynomial neural networks",
      "v": "Algebr. Stat., 15 (2024), pp. 295–328",
      "role": "Introduces the expected count used here and poses the high-degree and pyramidal conjectures."
    },
    {
      "a": "Z. Lu, H. Pu, F. Wang, Z. Hu, and L. Wang",
      "t": "The expressive power of neural networks: a view from the width",
      "v": "in Proceedings of the 31st International Conference on Neural Information Processing Systems, NIPS’17, Red Hook, NY, USA, 2017, Curran Associates Inc., p. 6232–6240",
      "role": "Studies expressiveness by varying ReLU network width."
    },
    {
      "a": "G. L. Marchetti, V. Shahverdi, S. Mereta, M. Trager, and K. Kohn",
      "t": "An invitation to neuroalgebraic geometry",
      "v": "2025",
      "role": "Provides a survey and a worked example of neurovariety dimension.",
      "arxiv": "2501.18915"
    },
    {
      "a": "H. N. Mhaskar and T. Poggio",
      "t": "Deep vs. shallow networks: An approximation theory perspective",
      "v": "Analysis and Applications, 14 (2016), pp. 829–848",
      "role": "Compares shallow and deep approximation."
    },
    {
      "a": "G. Montúfar, R. Pascanu, K. Cho, and Y. Bengio",
      "t": "On the number of linear regions of deep neural networks",
      "v": "in Proceedings of the 27th International Conference on Neural Information Processing Systems Volume 2, NIPS’14, Cambridge, MA, USA, 2014, MIT Press, p. 2924–2932",
      "role": "Counts linear regions as another way to measure expressiveness."
    },
    {
      "a": "S. C. Nayak and B. B. Misra",
      "t": "Estimating stock closing indices using a GA-weighted condensed polynomial neural network",
      "v": "Financial Innovation, 4 (2018), pp. 1–22",
      "role": "Uses a polynomial network to estimate stock indices."
    },
    {
      "a": "D. Newman and M. Slater",
      "t": "Waring’s problem for the ring of polynomials",
      "v": "Journal of Number Theory, 11 (1979), pp. 477–487",
      "role": "Provides the Wronskian argument sharpened in Theorem 13."
    },
    {
      "a": "Q. Nguyen and M. Hein",
      "t": "Optimization landscape and expressivity of deep CNNs",
      "v": "in Proceedings of the 35th International Conference on Machine Learning, J. Dy and A. Krause, eds., vol. 80 of Proceedings of Machine Learning Research, PMLR, 10–15 Jul 2018, pp. 3730–3739",
      "role": "Relates convolutional network width to the loss landscape."
    },
    {
      "a": "Q. Nguyen, M. C. Mukkamala, and M. Hein",
      "t": "Neural networks should be wide enough to learn disconnected decision regions",
      "v": "in Proceedings of the 35th International Conference on Machine Learning, J. Dy and A. Krause, eds., vol. 80 of Proceedings of Machine Learning Research, PMLR, 10–15 Jul 2018, pp. 3740–3749",
      "role": "Links width to the ability to form disconnected decision regions."
    },
    {
      "a": "M. Phuong and C. H. Lampert",
      "t": "Functional vs. parametric equivalence of ReLU networks",
      "v": "in 8th International Conference on Learning Representations, ICLR 2020, Addis Ababa, Ethiopia, April 26-30, 2020, OpenReview.net, 2020",
      "role": "Studies which ReLU parameters give the same function."
    },
    {
      "a": "M. Raghu, B. Poole, J. Kleinberg, S. Ganguli, and J. Sohl-Dickstein",
      "t": "On the expressive power of deep neural networks",
      "v": "in international conference on machine learning, PMLR, 2017, pp. 2847–2854",
      "role": "Studies how depth changes expressiveness along input paths."
    },
    {
      "a": "B. Reznick",
      "t": "Patterns of dependence among powers of polynomials",
      "v": "in Algorithmic and Quantitative Aspects of Real Algebraic Geometry in Mathematics and Computer Science, 2001",
      "role": "Places Proposition 16 in the study of exponents that yield dependent powers."
    },
    {
      "a": "I. R. Shafarevich",
      "t": "Basic algebraic geometry",
      "v": "vol. Band 213 of Die Grundlehren der mathematischen Wissenschaften, Springer-Verlag, New York–Heidelberg, 1974. Translated from the Russian by K. A. Hirsch",
      "role": "Supplies the fiber dimension theorem used in both dimension proofs."
    },
    {
      "a": "V. Shahverdi, G. L. Marchetti, and K. Kohn",
      "t": "On the geometry and optimization of polynomial convolutional networks",
      "v": "in Proceedings of The 28th International Conference on Artificial Intelligence and Statistics, Y. Li, S. Mandt, S. Agrawal, and E. Khan, eds., vol. 258 of Proceedings of Machine Learning Research, PMLR, 03–05 May 2025, pp. 604–612",
      "role": "Extends geometric analysis to polynomial convolutional networks."
    },
    {
      "a": "F. Sottile",
      "t": "Real algebraic geometry for geometric constraints",
      "v": "in Handbook of geometric constraint systems principles, Discrete Math. Appl. (Boca Raton), CRC Press, Boca Raton, FL, 2019, pp. 273–285",
      "role": "Justifies comparing real and complex dimensions using a smooth real point."
    },
    {
      "a": "M. Telgarsky",
      "t": "Benefits of depth in neural networks",
      "v": "in 29th Annual Conference on Learning Theory, V. Feldman, A. Rakhlin, and O. Shamir, eds., vol. 49 of Proceedings of Machine Learning Research, Columbia University, New York, New York, USA, 23–26 Jun 2016, PMLR, pp. 1517–1539",
      "role": "Provides depth separation results for the introduction."
    },
    {
      "a": "M. Trager, K. Kohn, and J. Bruna",
      "t": "Pure and spurious critical points: a geometric study of linear networks",
      "v": "in International Conference on Learning Representations, 2020",
      "role": "Analyzes the geometry of critical points in linear networks."
    },
    {
      "a": "L. Venturi, A. S. Bandeira, and J. Bruna",
      "t": "Spurious valleys in one-hidden-layer neural network optimization landscapes",
      "v": "Journal of Machine Learning Research, 20 (2019), pp. 1–34",
      "role": "Examines spurious valleys for shallow network losses."
    },
    {
      "a": "M. Yavartanoo, S.-H. Hung, R. Neshatavar, Y. Zhang, and K. M. Lee",
      "t": "Polynet: Polynomial neural network for 3d shape recognition with polyshape representation",
      "v": "in 2021 International Conference on 3D Vision (3DV), 2021, pp. 1014–1023",
      "role": "Applies polynomial models to 3D shape recognition."
    },
    {
      "a": "L. Zhang, G. Naitzat, and L.-H. Lim",
      "t": "Tropical geometry of deep neural networks",
      "v": "in Proceedings of the 35th International Conference on Machine Learning, J. Dy and A. Krause, eds., vol. 80 of Proceedings of Machine Learning Research, PMLR, 10–15 Jul 2018, pp. 5824–5832",
      "role": "Connects deep piecewise linear networks to tropical geometry."
    }
  ],
  "links": [
    [
      2,
      206.95,
      314.98,
      13.7,
      9.7,
      29
    ],
    [
      2,
      488.04,
      358.32,
      13.7,
      9.7,
      22
    ],
    [
      2,
      506.85,
      358.32,
      7.85,
      9.7,
      6
    ],
    [
      2,
      329.09,
      387.21,
      13.7,
      9.7,
      43
    ],
    [
      2,
      347.97,
      387.21,
      13.7,
      9.7,
      25
    ],
    [
      2,
      366.85,
      387.21,
      13.7,
      9.7,
      26
    ],
    [
      2,
      402.57,
      430.55,
      13.7,
      9.7,
      24
    ],
    [
      2,
      421.53,
      430.55,
      13.7,
      9.7,
      40
    ],
    [
      2,
      448.03,
      473.89,
      13.7,
      9.7,
      27
    ],
    [
      2,
      466.89,
      473.89,
      13.7,
      9.7,
      34
    ],
    [
      2,
      485.75,
      473.89,
      7.85,
      9.7,
      5
    ],
    [
      2,
      170.6,
      502.78,
      13.7,
      9.7,
      20
    ],
    [
      3,
      171.58,
      141.63,
      13.7,
      9.7,
      29
    ],
    [
      3,
      142.79,
      199.42,
      13.7,
      9.7,
      14
    ],
    [
      3,
      441.54,
      199.42,
      13.7,
      9.7,
      12
    ],
    [
      3,
      227.76,
      213.86,
      13.7,
      9.7,
      15
    ],
    [
      3,
      247.17,
      213.86,
      13.7,
      9.7,
      32
    ],
    [
      3,
      271.54,
      228.31,
      13.7,
      9.7,
      45
    ],
    [
      3,
      208.58,
      271.65,
      13.7,
      9.7,
      21
    ],
    [
      3,
      290.23,
      329.43,
      13.7,
      9.7,
      24
    ],
    [
      3,
      447.51,
      343.88,
      13.7,
      9.7,
      44
    ],
    [
      3,
      466.37,
      343.88,
      7.85,
      9.7,
      5
    ],
    [
      3,
      324.99,
      372.77,
      13.7,
      9.7,
      31
    ],
    [
      3,
      155.46,
      387.21,
      13.7,
      9.7,
      42
    ],
    [
      3,
      175.75,
      387.21,
      13.7,
      9.7,
      37
    ],
    [
      3,
      476.43,
      387.21,
      13.7,
      9.7,
      30
    ],
    [
      3,
      500.99,
      401.66,
      13.7,
      9.7,
      19
    ],
    [
      3,
      209.18,
      416.1,
      13.7,
      9.7,
      34
    ],
    [
      3,
      285.83,
      430.55,
      13.7,
      9.7,
      28
    ],
    [
      3,
      305.36,
      430.55,
      13.7,
      9.7,
      18
    ],
    [
      3,
      374.13,
      444.99,
      13.7,
      9.7,
      23
    ],
    [
      3,
      388.75,
      473.89,
      7.85,
      9.7,
      7
    ],
    [
      3,
      402.39,
      473.89,
      13.7,
      9.7,
      17
    ],
    [
      3,
      504.24,
      473.89,
      13.7,
      9.7,
      35
    ],
    [
      3,
      247.27,
      517.22,
      7.85,
      9.7,
      9
    ],
    [
      3,
      260.28,
      517.22,
      13.7,
      9.7,
      17
    ],
    [
      3,
      279.14,
      517.22,
      13.7,
      9.7,
      19
    ],
    [
      3,
      401.89,
      560.56,
      7.85,
      9.7,
      1
    ],
    [
      3,
      481.86,
      575.01,
      13.7,
      9.7,
      36
    ],
    [
      3,
      500.99,
      575.01,
      13.7,
      9.7,
      17
    ],
    [
      3,
      281.58,
      589.45,
      13.7,
      9.7,
      24
    ],
    [
      3,
      299.93,
      589.45,
      13.7,
      9.7,
      27
    ],
    [
      4,
      262.85,
      127.19,
      13.7,
      9.7,
      24
    ],
    [
      4,
      385.74,
      127.19,
      13.7,
      9.7,
      27
    ],
    [
      4,
      109.95,
      141.63,
      13.7,
      9.7,
      13
    ],
    [
      5,
      311.17,
      621.97,
      7.85,
      9.7,
      4
    ],
    [
      5,
      324.76,
      621.97,
      13.7,
      9.7,
      29
    ],
    [
      5,
      344.21,
      621.97,
      13.7,
      9.7,
      40
    ],
    [
      6,
      209.82,
      127.19,
      13.7,
      9.7,
      24
    ],
    [
      6,
      402.51,
      241.43,
      13.7,
      9.7,
      41
    ],
    [
      6,
      154.53,
      458.12,
      13.7,
      9.7,
      24
    ],
    [
      7,
      379.8,
      181.31,
      13.7,
      9.7,
      24
    ],
    [
      7,
      286.32,
      395.01,
      13.7,
      9.7,
      27
    ],
    [
      7,
      345.61,
      395.01,
      13.7,
      9.7,
      24
    ],
    [
      7,
      425.67,
      534.66,
      13.7,
      9.7,
      24
    ],
    [
      7,
      289.12,
      549.11,
      7.85,
      9.7,
      2
    ],
    [
      7,
      225.73,
      563.55,
      13.7,
      9.7,
      27
    ],
    [
      7,
      402.06,
      626.29,
      13.7,
      9.7,
      27
    ],
    [
      7,
      504.24,
      626.29,
      13.7,
      9.7,
      24
    ],
    [
      8,
      459.12,
      112.74,
      13.7,
      9.7,
      21
    ],
    [
      10,
      158.11,
      640.74,
      13.7,
      9.7,
      24
    ],
    [
      11,
      500.99,
      120.46,
      13.7,
      9.7,
      33
    ],
    [
      11,
      464.31,
      246.63,
      13.7,
      9.7,
      33
    ],
    [
      15,
      260.43,
      98.29,
      13.7,
      9.7,
      24
    ],
    [
      15,
      454.25,
      247.97,
      13.7,
      9.7,
      24
    ],
    [
      17,
      399.48,
      112.74,
      13.7,
      9.7,
      39
    ],
    [
      17,
      263.28,
      225.76,
      13.7,
      9.7,
      27
    ],
    [
      17,
      165.24,
      279.06,
      13.7,
      9.7,
      27
    ],
    [
      17,
      226.59,
      390.14,
      13.7,
      9.7,
      38
    ],
    [
      17,
      301.89,
      470.81,
      13.7,
      9.7,
      31
    ],
    [
      17,
      321.1,
      470.81,
      13.7,
      9.7,
      42
    ],
    [
      17,
      340.31,
      470.81,
      13.7,
      9.7,
      30
    ],
    [
      17,
      359.52,
      470.81,
      13.7,
      9.7,
      37
    ],
    [
      17,
      400.99,
      499.7,
      13.7,
      9.7,
      19
    ],
    [
      17,
      420.63,
      499.7,
      13.7,
      9.7,
      34
    ],
    [
      17,
      440.26,
      499.7,
      13.7,
      9.7,
      35
    ],
    [
      17,
      144.2,
      528.59,
      13.7,
      9.7,
      18
    ],
    [
      17,
      163.06,
      528.59,
      13.7,
      9.7,
      23
    ],
    [
      17,
      181.92,
      528.59,
      13.7,
      9.7,
      28
    ],
    [
      19,
      504.24,
      98.29,
      13.7,
      9.7,
      39
    ],
    [
      20,
      331.55,
      280.14,
      13.7,
      9.7,
      39
    ],
    [
      20,
      182.16,
      626.29,
      13.7,
      9.7,
      16
    ],
    [
      20,
      213.67,
      640.74,
      13.7,
      9.7,
      16
    ],
    [
      21,
      140.98,
      267.2,
      13.7,
      9.7,
      27
    ],
    [
      21,
      367.37,
      392.77,
      7.85,
      9.7,
      8
    ],
    [
      21,
      391.05,
      493.89,
      7.85,
      9.7,
      3
    ],
    [
      21,
      404.85,
      493.89,
      13.7,
      9.7,
      10
    ],
    [
      21,
      424.51,
      493.89,
      13.7,
      9.7,
      11
    ],
    [
      21,
      444.16,
      493.89,
      13.7,
      9.7,
      46
    ]
  ],
  "definitions": {
    "Architecture|widths": "The list $\\mathbf d:=(d_0,\\ldots,d_L)$ of input, hidden and output widths.",
    "Polynomial neural network|network": "A sequence of linear weight maps with a common coordinatewise power between consecutive matrices and no biases.",
    "Activation degree|exponent": "The positive integer $r$ in $z\\mapsto z^r$. Example 11 also plots positive real exponents on nonnegative inputs.",
    "Homogeneous|homogeneous polynomial": "Every monomial has the same total degree. Here the output degree is $r^{L-1}$.",
    "Parameter map": "The polynomial map from all weight entries to the coefficients of the output polynomials.",
    "Neuromanifold|functional space": "The image of the parameter map over the reals. It can have singularities.",
    "Zariski closure|image closure": "The common zero set of every polynomial that vanishes on the given set.",
    "Neurovariety": "The Zariski closure of the neuromanifold, denoted $\\mathcal V_{\\mathbf d,r}$.",
    "Expressiveness|dimension": "The paper measures expressiveness by the dimension of the neurovariety, the number of independent directions at a general smooth point.",
    "Fiber|fibers": "All weight tuples mapping to the same specified output.",
    "General|generic": "Outside an exceptional set defined by polynomial equations. A general fiber is taken over a general point of the image.",
    "Multi-homogeneity|scaling": "A hidden unit’s incoming weights can be multiplied by $c\\ne0$ and its outgoing weights by $c^{-r}$ without changing the output.",
    "Expected dimension": "Definition 5 takes the smaller of the ambient coefficient count and the number of weights minus the total hidden width.",
    "Defect|zero defect": "Expected dimension minus actual dimension. A zero defect means the upper bound is attained.",
    "Activation degree threshold|threshold": "For $L>1$, the least nonnegative integer strictly above which every integer activation degree has zero defect, if such an integer exists.",
    "Jacobian": "Matrix of first partial derivatives. In Example 11 its rows correspond to evaluations and its columns to weights.",
    "Wronskian": "Determinant of the matrix whose columns are functions and their successive derivatives through order $k-1$ for $k$ functions.",
    "Proportional|non-proportional": "Two nonzero polynomials are proportional if one is a constant multiple of the other. Otherwise their ratio is nonconstant.",
    "Linear independence|independent": "No linear combination with constant coefficients vanishes identically unless every coefficient is zero.",
    "Fiber dimension theorem": "For this parameter map, the dimension of the image closure plus that of a general fiber equals the dimension of the parameter space.",
    "Equi-width|equal widths": "All widths coincide, including the input and output.",
    "Pyramidal|non-increasing": "Each layer is at most as wide as its predecessor."
  },
  "symbols": {
    "r": "Activation exponent.",
    "L": "Number of weight matrices.",
    "d": "Width, with a subscript indicating the layer.",
    "N": "Total number of weight entries.",
    "M": "Ambient coefficient count.",
    "H": "Sum of the hidden widths.",
    "q": "Output degree.",
    "W": "Weight matrix.",
    "x": "Network input.",
    "Y": "Complex image closure.",
    "k": "Number of terms.",
    "m": "Twice the largest hidden width minus one.",
    "Q": "Polynomial before the last activation.",
    "Ψ": "Parameter map.",
    "σ": "Coordinatewise power.",
    "J": "Six-column Jacobian minor in Example 11."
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
    792.0
  ]
};
