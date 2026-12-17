const edition = {
  "margins": [
    88,
    525
  ],
  "cover": {
    "title": "An exponential bound\nfor sunflowers",
    "authors": "OpenAI",
    "source": "November 24, 2026",
    "page": 1,
    "from": 223.2,
    "to": 290,
    "question": "How many sets before a sunflower must appear?",
    "context": "The classical bound has a factorial in it.",
    "answer": "For a fixed number of petals, exponentially many sets force a sunflower.",
    "display": "M_r(k)\\le B_r^k",
    "abstract": "We prove the fixed-petal sunflower conjecture of Erdős and Rado. For every $r\\ge3$, a family of more than $B_r^k$ distinct sets of size at most $k$ contains $r$ sets whose pairwise intersections are all the same. The base depends only on $r$ and satisfies $\\log B_r=O((\\log r)^4(\\log\\log(2r))^{5/2})$.",
    "story": [
      {
        "title": "How many sets before a sunflower must appear?",
        "text": "Any two of the sets $\\{a,b,c\\}$, $\\{a,d,e\\}$, $\\{a,f,g\\}$ meet in exactly $\\{a\\}$. They form a sunflower with core $a$ and three petals. In 1960 Erdős and Rado showed that more than $k!\\,2^k$ sets of size $k$ always contain one [11]. Is the factorial needed?"
      },
      {
        "title": "One bad column spoils it.",
        "text": "Write each set as a row. Change $f$ to $d$, and column 2 repeats a symbol without being constant, so $A_2$ and $A_3$ now share $d$ as well. Take a family of $N$ such rows with no sunflower. Any three of its rows, unless all three are the same, have a bad column somewhere. The proof builds a test that detects one."
      },
      {
        "title": "Exponentially many sets are enough.",
        "text": "Testing all $k$ columns leaves only the $N$ triples that repeat one row. Three free choices have become one shared choice. In a suitable price, this change costs at least $\\rho\\log_2N$ with $\\rho>0$, while a test costs at most $f$, however many symbols there are. So $\\rho\\log_2N\\le kf$, and the factorial is gone. The same holds for any fixed number of petals <span class=\"nw\">(Theorem 1.1)</span>."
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
      4,
      "Strategy"
    ],
    [
      5,
      "Prices"
    ],
    [
      8,
      "Fixed petals"
    ],
    [
      12,
      "Many petals"
    ],
    [
      18,
      "The bound"
    ]
  ],
  "scenes": [
    {
      "key": "bound",
      "page": 1,
      "from": 335.1,
      "to": 530.2,
      "label": "The theorem",
      "location": "§1 · Theorem 1.1",
      "title": "Exponentially many sets force a sunflower",
      "takeaway": "The base depends on the number of petals, not on the size of the sets.",
      "intro": "In 1960 Erdős and Rado asked how many small sets one can have before some of them must overlap in a regular way [11]. Such patterns appear in Razborov’s lower bounds for monotone circuits [24], and the conjecture below rules out one proposed route to fast matrix multiplication [3].<span class=\"gap\"></span>An $r$-sunflower consists of $r$ distinct sets, any two of which meet in the same core. Outside the core, their petals are disjoint.",
      "formula": "",
      "answer": "<p>Erdős and Rado conjectured that for a fixed number of petals, exponentially many sets are enough.</p><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"t11\">Theorem 1.1</button> <span class=\"name\">(The sunflower bound)</span><b class=\"lead\">.</b> For each integer $r\\ge3$ there is a constant $B_r$ such that, for every integer $k\\ge1$, any family of more than $B_r^k$ distinct sets of size at most $k$ contains an $r$-sunflower. One may take</p><div class=\"show\">$$\\log_2B_r=CH^4L^{5/2},\\quad H:=\\log_2(2r),\\ \\ L:=\\log_2(2H),$$</div><p>where $C$ is an absolute constant.</p></div><p>So the base depends on the number of petals, but not on the size of the sets, nor on how many elements there are to choose from. What was known before, and what makes this hard?</p>",
      "layout": "stack",
      "aside": {
        "after": "Outside the core, their petals are disjoint.",
        "ask": "See a sunflower",
        "body": "Take $\\{a,b,c\\}$, $\\{a,d,e\\}$ and $\\{a,f,g\\}$. Every pair meets in exactly $\\{a\\}$. Remove that core and the three petals are $\\{b,c\\}$, $\\{d,e\\}$ and $\\{f,g\\}$."
      },
      "symbols": {
        "H": "log₂(2r)",
        "L": "log₂(2H)",
        "C": "An absolute constant"
      }
    },
    {
      "key": "classical",
      "page": 1,
      "from": 537.1,
      "to": 714.8,
      "label": "The factorial",
      "location": "§1 · The classical argument",
      "title": "Where the factorial comes from",
      "takeaway": "Deleting one element at a time costs a factor of k, then k − 1, and so on.",
      "intro": "Let $M_r(k)$ be the largest number of distinct $k$-element sets with no $r$-sunflower among them. Erdős and Rado proved [11]",
      "formula": "M_r(k)\\le k!\\,(r-1)^k.",
      "answer": "<p><i>Proof.</i> Pick pairwise disjoint members of the family until no more fit. Disjoint sets form a sunflower with empty core, so there are at most $r-1$ of them. Their union has at most $k(r-1)$ elements, and every member meets it. Now take all members that contain a given element, and delete this element. What is left is a family of $(k-1)$-sets without an $r$-sunflower. So $M_r(k)\\le k(r-1)\\,M_r(k-1)$, and we iterate.<span class=\"qed\">$\\square$</span></p><p>The factorial makes the base grow with $k$. For fixed $r$, later work brought the base down to a power of $\\log k$ [4] and then to order $\\log k$ [22, 7], but not to a constant.</p><p>Less than an exponential is impossible. Take $k$ disjoint blocks of $r-1$ elements, and all sets that contain one element of each block. There are $(r-1)^k$ of them. In a sunflower, the $r$ choices within a block would be all equal or all distinct. There are not enough elements for distinct choices, so they are equal in every block, and the $r$ sets coincide.</p>",
      "layout": "stack",
      "aside": {
        "after": "and we iterate.<span class=\"qed\">$\\square$</span>",
        "ask": "How far off is it for pairs?",
        "body": "For $r=3$ and $k=2$ the bound is $2!\\cdot2^2=8$. A family of pairs is a graph, and a sunflower with three petals is either three edges at one vertex or three disjoint edges. Two separate triangles avoid both with six edges, and no graph does better."
      }
    },
    {
      "key": "words",
      "page": 2,
      "from": 103.7,
      "to": 337.2,
      "label": "Columns",
      "location": "§1.1 · Figure 1",
      "title": "A sunflower can be read off column by column",
      "takeaway": "A family without a sunflower has a bad column in every nonconstant choice of r words.",
      "intro": "The example with the blocks suggests a convenient form. Suppose that the elements are divided into $k$ classes, and that each set takes one element from each class. Then a set is a word of length $k$, and $r$ sets are the rows of a table. Here are two tables with $r=k=3$.",
      "formula": "\\begin{array}{c|ccc}A_1&a&b&c\\\\A_2&a&d&e\\\\A_3&a&f&g\\end{array}\\qquad\\qquad\\begin{array}{c|ccc}A_1&a&b&c\\\\A_2&a&\\color{#b32b16}d&e\\\\A_3&a&\\color{#b32b16}d&g\\end{array}",
      "answer": "<p>On the left, the constant column gives the core, and the other two give the petals. On the right, $d$ lies in $A_2$ and $A_3$ but not in $A_1$, which spoils the sunflower. Call a column admissible if its symbols are all equal or all distinct.</p><p><span class=\"key\">So $r$ distinct words form a sunflower exactly when every column is admissible.</span> In a family without a sunflower, any choice of $r$ words that are not all the same has an inadmissible column.</p><p>We lose almost nothing by working with words. Colour the elements at random with $k$ colours. A $k$-element set receives every colour once with probability $k!/k^k\\ge e^{-k}$, so some colouring keeps at least this fraction of the family [3]. This costs a factor $e^k$, which an exponential bound can absorb.</p>",
      "layout": "stack"
    },
    {
      "key": "plan",
      "page": 2,
      "from": 352,
      "to": 655.8,
      "label": "Proof strategy",
      "location": "§1.1 · Outline",
      "title": "Proof strategy: turn free choices into a shared one",
      "takeaway": "If each column test has a bounded price, the family has exponential size.",
      "intro": "Take $N$ words of length $k$ without a sunflower. Let $r$ groups each choose one of them, independently, and discard the choice if some column is inadmissible. Only the $N$ choices in which all groups hold the same word survive. The drawing shows this for $r=3$ and the words $00,01,10,11$. With two symbols, an admissible column of height three is constant.",
      "formula": "",
      "answer": "<p>So the column tests turn $r$ free choices into one shared choice. Suppose that we can put a price on this. If sharing costs $\\rho\\log_2N$ more than choosing freely, with $\\rho>0$, and the test of a column costs at most $f$, then the $k$ tests must cover the difference:</p><div class=\"show\">$$\\rho\\log_2N\\le kf,\\qquad\\text{that is,}\\qquad N\\le\\bigl(2^{f/\\rho}\\bigr)^k.$$</div><p>This is the bound we want, provided that $f$ does not depend on the number of symbols. <span class=\"key\">So we need a price with $\\rho>0$, and a column test of bounded cost.</span> The price will come from geometry. The test is the hard part, since even two symbols to be compared may have arbitrarily long names.</p>",
      "layout": "stack"
    },
    {
      "key": "price",
      "page": 5,
      "from": 457.7,
      "toPage": 6,
      "to": 237.9,
      "label": "Prices",
      "location": "§2.2 · Equation (2.1)",
      "title": "What does it cost to share a word?",
      "takeaway": "Sharing a label costs a fixed rate per bit, which depends on who shares it.",
      "intro": "Place the groups at finitely many points, called sites. Each site has a vector space of its own with basis $e_1,e_2,\\ldots$ If the sites in a set $P$ share one of $L$ labels, we describe this by the tensor",
      "formula": "G_P(L):=\\sum_{j=1}^L\\ \\bigotimes_{s\\in P}e_j.",
      "answer": "<p>In each term, all sites of $P$ hold the same label $j$. A site may apply linear maps to its own factor. So it can read its label and act on it, but it cannot see what the other sites hold.</p><p>To compare tensors we use a spectral point, a notion due to Strassen [26]. It assigns to each tensor a number $\\varphi\\ge0$ that never increases under such local maps. It multiplies on tensor products and adds on direct sums. The price is $h:=\\log_2\\varphi$.</p><p>Two shared labels are as good as one longer label, since $G_P(L)\\otimes G_P(L^\\prime)=G_P(LL^\\prime)$. So a shared label has a fixed rate $w(P)$ per bit:</p><div class=\"show\">$$h(G_P(L))=w(P)\\log_2L.$$</div><p>The rate is $0$ for a single site and $1$ for the set $S$ of all sites, and it can only grow when sites join. There are many spectral points. Before we choose one, let us see what we need from it.</p>",
      "layout": "stack",
      "aside": {
        "after": "The price is $h:=\\log_2\\varphi$.",
        "ask": "What is this for two sites?",
        "body": "If there are only two sites, a tensor is a matrix, and the local maps multiply it from the left and from the right. This never increases the rank, so we may take $\\varphi$ to be the rank. A label shared by both sites is the $L\\times L$ identity matrix. Its rank is $L$, so its price is $\\log_2L$, which is a rate of $1$ per bit."
      },
      "symbols": {
        "L": "Number of possible labels"
      }
    },
    {
      "key": "comparison",
      "page": 6,
      "from": 255.4,
      "toPage": 7,
      "to": 191.6,
      "label": "The comparison",
      "location": "§2.3 · Proposition 2.1",
      "title": "The tests pay for the agreement",
      "takeaway": "The extra price of one shared word is at most the total cost of the tests.",
      "intro": "Now the strategy becomes an inequality. Divide $S$ into $r$ groups, and let each group $J$ share a word of its own. A test of a column uses up a tensor $R$. It returns a fixed nonzero tensor $Q$ if the column is constant, and zero if the column is inadmissible. Its net cost is $h(R)-h(Q)$.",
      "formula": "",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"p21\">Proposition 2.1</button> <span class=\"name\">(Comparison)</span><b class=\"lead\">.</b> Let $\\mathcal W$ be a nonempty family of words of length $k$ without an $r$-sunflower, and let $\\rho:=w(S)-\\sum_Jw(J)>0$. If each column can be tested at a total net cost of at most $f$, then</p><div class=\"show\">$$\\rho\\log_2|\\mathcal W|\\le kf.$$</div></div><p><i>Proof.</i> Let $N:=|\\mathcal W|$, and let $R$ and $Q$ now stand for all $k$ tests together. Each term of $\\bigotimes_JG_J(N)$ is a choice of one word for each group. If the words are not all the same, some column is inadmissible. Its test returns zero, and this kills the whole term. Only the $N$ repeated words are left, so local maps give</p><div class=\"show\">$$\\bigotimes_JG_J(N)\\otimes R\\ \\longrightarrow\\ G_S(N)\\otimes Q.$$</div><p>The left side costs $\\sum_Jw(J)\\log_2N+h(R)$, and the right side costs $w(S)\\log_2N+h(Q)$, which cannot be more. So $\\rho\\log_2N\\le h(R)-h(Q)\\le kf$.<span class=\"qed\">$\\square$</span></p><p>In practice a column may be tested by several rules, such as “if $U$ and $V$ agree, then $W$ agrees with them”. Then $f$ is the sum of their costs.</p>",
      "layout": "stack"
    },
    {
      "key": "width",
      "page": 7,
      "from": 202,
      "to": 498.1,
      "label": "Euclidean prices",
      "location": "§2.4 · Theorem 2.2",
      "title": "Let geometry set the prices",
      "takeaway": "In the plane, a group costs half the perimeter of its convex hull.",
      "intro": "We need rates for which the whole costs more than its parts. A companion paper [19] reads such rates off from a placement of the sites in Euclidean space. In the plane, let $\\delta(P)$ be half the perimeter of the convex hull of $P$.",
      "formula": "",
      "answer": "<p>In higher dimensions $\\delta$ is the mean width, scaled to give the length of a segment.</p><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"t22\">Theorem 2.2</button> <span class=\"name\">(Euclidean prices)</span><b class=\"lead\">.</b> For any finite set $S$ of distinct points in $\\mathbb R^d$ with $\\delta(S)>0$, there is a spectral point with</p><div class=\"show\">$$w(P)=\\frac{\\delta(P)}{\\delta(S)}\\qquad\\text{for all nonempty }P\\subseteq S.$$</div></div><p>So we look for $r$ groups of points whose widths add up to less than the width of the whole. This alone is easy. But the same placement also decides what the tests cost. When is a test cheap?</p>",
      "layout": "stack",
      "aside": {
        "after": "to less than the width of the whole.",
        "ask": "Do two sides of a square work?",
        "body": "Put one group on each vertical side of a unit square. The square has half-perimeter $2$ and each side has width $1$, so the rates are $\\tfrac12+\\tfrac12=1$ and nothing is left over. Stretch the square to width $1+\\eta$. The whole now has width $2+\\eta$, and the surplus is $1-\\tfrac2{2+\\eta}>0$."
      }
    },
    {
      "key": "equality",
      "page": 7,
      "from": 641.8,
      "toPage": 8,
      "to": 307.6,
      "label": "Equality testing",
      "location": "§3.1 · Theorem 3.1",
      "title": "Long names can be compared at a bounded price",
      "takeaway": "A positive gap makes the cost independent of the length of the symbols.",
      "intro": "Every rule comes down to comparing two symbols. Say that the sites of $P$ share a <span class=\"nw\">$b$-bit</span> symbol $x$, and those of $T$ share $y$. An equality filter returns a fixed nonzero tensor if $x=y$, and zero if not. One would expect its cost to grow with $b$. In fact this depends on the gap",
      "formula": "g:=w(P)+w(T)-w(P\\cup T).",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"t31\">Theorem 3.1</button> <span class=\"name\">(Equality testing)</span><b class=\"lead\">.</b> Let $P$ and $T$ be disjoint nonempty sets of sites, and $\\ell:=\\log_2(2|P\\cup T|)$. If $g>0$, then for every length $b$ there is an equality filter of net cost at most $C\\ell/g$, where $C$ is an absolute constant. If $g\\le0$, every equality filter has net cost at least $-gb$.</p></div><p>The second part is the comparison again. Start with independent symbols $x$ and $y$, at the price $(w(P)+w(T))b$. The filter leaves one symbol shared by everyone, at the price $w(P\\cup T)b$. If this is more, the filter has to pay for it.</p><p>If it is less, nothing forces the cost to grow, and the first part says that indeed it does not. Before we prove this, let us see that it already settles the conjecture for each fixed $r$. <span class=\"key\">All we need is a placement in which every rule has a positive gap.</span></p>",
      "layout": "stack",
      "symbols": {
        "g": "Gap between the separate rates and the joint rate",
        "b": "Length of a symbol in bits",
        "ℓ": "log₂(2|P ∪ T|)"
      }
    },
    {
      "key": "placement",
      "page": 8,
      "from": 544.9,
      "toPage": 9,
      "to": 707.6,
      "label": "The placement",
      "location": "§3.2 · The placement",
      "title": "Two walls and points between them",
      "takeaway": "A slightly stretched square already proves the conjecture for each fixed r.",
      "intro": "Put two groups, the anchors $A$ and $B$, on opposite sides of a unit square, stretched to width $1+\\eta$. Every other group is one point near $A$, a satellite. Points have width $0$, so the surplus is",
      "formula": "\\rho=1-\\frac2{2+\\eta}=\\frac\\eta{2+\\eta}>0.",
      "answer": "<p>If two groups agree, all must agree. Anchors can copy a common symbol to the points between them at a bounded cost <span class=\"nw\">(Lemma 3.2).</span> All other rules compare two symbols. Two satellites that agree are compared with the points of $A$ beside them. These four points span the rectangle on the right, and the gap is $1/\\delta(S)$ times</p><div class=\"show\">$$d+d-(d+t)=d-t=\\tfrac16>0.$$</div><p>For $\\eta=t^2/4$ the other gaps are positive too. In general $t$ is of order $1/r$ and $\\rho$ of order $r^{-2}$. One column costs $O(r^3)$, so $\\log_2|\\mathcal W|=O(r^5k)$. <span class=\"key\">This is the conjecture for fixed $r$, once we have the equality filter.</span></p>",
      "layout": "stack",
      "symbols": {
        "d": "Height difference of two satellites",
        "t": "Distance of a satellite from A"
      }
    },
    {
      "key": "broadcast",
      "page": 10,
      "from": 80.5,
      "toPage": 11,
      "to": 285,
      "label": "Broadcasting",
      "location": "§4 · Lemma 4.1",
      "title": "Send a symbol, and get a refund",
      "takeaway": "Sites that already agree recover what they know, so only the new sites are charged.",
      "intro": "To compare symbols, the sites have to communicate. Say that the sites of $P$ share a <span class=\"nw\">$b$-bit</span> symbol, and that the sites of $Z$ want it too. One way is to use up a label shared by $K:=P\\cup Z$. A site of $P$ selects the right term, and everyone reads it off. This costs $w(K)b$. But the sites of $P$ agreed already, and this is worth something.",
      "formula": "",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"l41\">Lemma 4.1</button> <span class=\"name\">(Broadcasting)</span><b class=\"lead\">.</b> Let $P,Z$ be disjoint nonempty sets of sites, $K:=P\\cup Z$ and $\\ell:=\\log_2(2|K|)$. A $b$-bit symbol shared by $P$ can be sent to $Z$ at a net cost of at most</p><div class=\"show\">$$(w(K)-w(P))\\,b+O\\bigl(w(K)\\sqrt{b\\ell}\\bigr),$$</div><p>and at no less than $(w(K)-w(P))\\,b$.</p></div><p>So only the new sites are charged. The refund is a fresh label shared by $P$, which the sites have to produce without seeing each other. For this they use an idea of Behrend [6]. Let the sites $1,\\ldots,a$ of $P$ propose integer vectors $v_1,\\ldots,v_a$ of equal length, and impose a single linear equation:</p><div class=\"show\">$$v_1=\\frac{v_2+\\cdots+v_a}{a-1}\\quad\\Longrightarrow\\quad v_1=v_2=\\cdots=v_a.$$</div><p>Indeed, an average of vectors on a sphere lies inside the sphere, unless they are all equal. So one equation, which local maps can impose, makes all $a$ sites agree. There are plenty of integer vectors of equal length, and the restriction to them wastes only about $\\sqrt b$ bits.</p>",
      "layout": "stack",
      "aside": {
        "after": "unless they are all equal.",
        "ask": "Try it with two vectors",
        "body": "The vectors $(1,2)$ and $(2,1)$ both have squared length $5$. Their average is $(\\tfrac32,\\tfrac32)$, with squared length $\\tfrac92$. So it is not on the circle, and a third vector of squared length $5$ cannot be their average."
      },
      "symbols": {
        "ℓ": "log₂(2|K|)",
        "b": "Length of the symbol in bits",
        "a": "Number of sites in P"
      }
    },
    {
      "key": "matching",
      "page": 11,
      "from": 305.8,
      "toPage": 13,
      "to": 216,
      "label": "One false match",
      "location": "§5 · Proof of Theorem 3.1",
      "title": "Different symbols collide exactly once",
      "takeaway": "Each shortening makes one error, and the corrections add up to a constant.",
      "intro": "Now we can build the equality filter. We shorten the symbols by one bit and compare again. Add bit strings without carrying. Every $p\\ne0$ then pairs each $x$ with $x+p$, and a pair needs one bit less to name. Compare the names of the pairs of $x$ and $y$, for all $p$ at once.",
      "formula": "",
      "answer": "<p>If $x=y$, the names agree for every $p$. If $x\\ne y$, they agree only for $p=x+y$. This is a single error, and we can compute it: broadcast $x$ to $T$, form $x+y$ there, and broadcast this back to $P$. Then subtract it.</p><p>What does the correction cost? Let $w(P\\cup T)=1$. Up to terms of order $\\sqrt b$, we pay for two broadcasts, and we get back the label $p$, which is worth $b$ bits:</p><div class=\"show\">$$(1-w(P))\\,b+(1-w(T))\\,b-b=-gb.$$</div><p>Prices are logarithms, and $\\varphi$ adds on direct sums. So the correction at length $b$ adds about $2^{-gb}$ to the value of the filter. If $g>0$, these terms form a convergent series, and the cost is bounded for all lengths. This proves Theorem 3.1, and with it the conjecture for each fixed $r$, with $\\log B_r=O(r^5)$.</p>",
      "layout": "stack",
      "symbols": {
        "g": "Gap w(P) + w(T) − w(P ∪ T)",
        "b": "Length of the symbols in bits",
        "p": "The shift that defines a pairing"
      }
    },
    {
      "key": "many",
      "page": 13,
      "from": 305,
      "to": 492,
      "label": "Second strategy",
      "location": "§6 · The dependence on r",
      "title": "Second strategy: test the whole column at once",
      "takeaway": "One test for a column of r symbols replaces a rule for every pair.",
      "intro": "The conjecture is settled, but $r^5$ is wasteful. We tested a separate rule for every pair of symbols, and a column has $r(r-1)/2$ pairs. Theorem 1.1 promises a power of $\\log r$. For this we need a single test for the whole column. As before, it returns a fixed nonzero tensor if the column is constant, and zero if some symbol repeats but the column is not constant. If all symbols are distinct, it may do anything.",
      "formula": "",
      "answer": "<p>Again two anchors $A$ and $B$ hold two of the symbols, and $r-2$ satellites, which are single points, hold the others. Let</p><div class=\"show\">$$w(A\\cup B)=1,\\qquad w(A)+w(B)=1-s.$$</div><p>Since points are free, the surplus is $s$. If the test costs at most $f$ in each column, the comparison gives $s\\log_2N\\le kf$ <span class=\"nw\">(Lemma 7.1).</span></p><p>The plan is to shorten the symbols as before, now all at once. A bad column may then pass by mistake, and we have to subtract these errors. The repeated symbol will pay for this, through a smaller test on the satellites that could hold it. One case resists: if almost all satellites agree, the smaller test is hardly smaller. There we shall let the satellites vote. In the end we add up the costs, and once more a convergent series removes the length of the symbols.</p>",
      "layout": "stack",
      "symbols": {
        "s": "Surplus of the anchors",
        "f": "Cost of the test of one column"
      }
    },
    {
      "key": "mask",
      "page": 13,
      "from": 505.9,
      "toPage": 14,
      "to": 241,
      "label": "Masks",
      "location": "§6 · Figure 3",
      "title": "A bad column can only pass as a false tie",
      "takeaway": "A false tie determines all masks from one common value.",
      "intro": "Split each symbol into a short head $a$ and a long tail $v$. Choose for every head a mask $m_a$, which is a bit string as long as the tail, and replace the symbol by $v+m_a$. Then test the shorter column, for all choices of masks. In the drawing, $P$ and $R$ hold the same symbol.",
      "formula": "",
      "answer": "<p>Equal symbols have the same head, so they get the same mask and stay equal. A constant column therefore passes for all masks. A bad column still contains a repeat, so the shorter test rejects it, unless all shifted tails coincide. We call this a false tie. If $z$ is the common value, the masks are forced:</p><div class=\"show\">$$m_a=v+z\\qquad\\text{for every symbol }(a,v)\\text{ in the column}.$$</div><p>In particular, there is no false tie if two symbols have the same head and different tails.</p><p>The false ties have to be subtracted. For this we sum over $z$, a label that is as long as the tail and known to all sites. <span class=\"key\">Who pays for it?</span></p>",
      "layout": "stack",
      "aside": {
        "after": "the same head and different tails.",
        "ask": "How many false ties are in the drawing?",
        "body": "The column has four heads, each with a two-bit mask, so there are $4^4=256$ choices. Each of the four values of $z$ determines all four masks, and the two symbols with the same head are equal. So four choices give a false tie. For the other $252$, the shorter test already returns zero."
      },
      "symbols": {
        "m": "Mask",
        "v": "Tail of a symbol",
        "a": "Head of a symbol",
        "z": "Common value in a false tie"
      }
    },
    {
      "key": "repeat",
      "page": 14,
      "from": 263.6,
      "to": 564.2,
      "label": "The refund",
      "location": "§6 · Recovering the cost",
      "title": "The repeated symbol pays for the correction",
      "takeaway": "Anchors cover most of the price of z, and a smaller test at the repeat covers the rest.",
      "intro": "Say that the tails have $b^\\prime$ bits. Then $z$ costs $b^\\prime$, and so does each mask shared by all sites. A constant column gives all masks back, so we gain whenever we can produce a mask for less. Suppose that no anchor symbol repeats. In a false tie each anchor is then alone with its head. It computes its mask $v+z$ itself and broadcasts it, which saves $w(A)b^\\prime$ and $w(B)b^\\prime$. Of the price of $z$ there remains $sb^\\prime$.",
      "formula": "",
      "answer": "<p>The repeated symbol covers the rest. Run the shorter test on just the satellites with its head. Each enters the mask it requires, and two auxiliary anchors, with a surplus $s^\\prime\\ge s$, enter free labels $u$ and $t$. In the last drawing this is the column $(u,t,10,10)$. It contains a repeat, so it passes only for $u=t=10$, and the test finds the mask. The free labels cost $(1-s^\\prime)b^\\prime$ instead of $b^\\prime$. Altogether we pay</p><div class=\"show\">$$sb^\\prime-s^\\prime b^\\prime+(\\text{cost of the smaller test}).$$</div><p>Which head contains the repeat? We need not know. Let $I_i$ produce the mask of head $i$ at full price, and let $T_i$ produce it by the smaller test. If the repeat is in head $i$, then $T_i=I_i$. So for two heads the correction $I_0\\otimes I_1$ equals</p><div class=\"show\">$$I_0\\otimes I_1-(I_0-T_0)\\otimes(I_1-T_1)=I_0\\otimes T_1+T_0\\otimes I_1-T_0\\otimes T_1.$$</div><p>Every term on the right contains a smaller test. The same works for any number of heads.</p>",
      "layout": "stack",
      "symbols": {
        "s": "Surplus of the anchors",
        "z": "Common value in a false tie"
      }
    },
    {
      "key": "guard",
      "page": 14,
      "from": 581.8,
      "toPage": 15,
      "to": 243.1,
      "label": "The guard",
      "location": "§6 · The size of the smaller test",
      "title": "Two cases have to be removed first",
      "takeaway": "After the guard, every smaller test loses a fixed fraction of the satellites.",
      "intro": "Two gaps remain. An anchor symbol may repeat, and then the anchor is not alone with its head. And if almost all satellites hold the same symbol, the smaller test is hardly smaller. Both cases are removed by a preliminary test, the guard. Say that $n\\ge2$ satellites take part in the current test, and call them active.",
      "formula": "",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"l102\">Lemma 10.2</button> <span class=\"name\">(The guard)</span><b class=\"lead\">.</b> Once the sites know a balanced split of the active satellites, there is a test that returns a fixed nonzero tensor on a constant column. On any other column it returns zero if an anchor symbol occurs at least twice, or if some symbol is held by more than $\\tfrac{255}{256}n$ active satellites. Its net cost does not depend on the length of the symbols.</p></div><p>After the guard, a head shared by more than $\\tfrac{255}{256}n$ satellites must have two different tails, so it allows no false tie. Every smaller test thus loses at least $\\tfrac1{256}$ of the satellites, and <span class=\"key\">the recursion is only $O(\\log r)$ levels deep.</span></p><p>Repeated anchor symbols are easy to handle. If the anchors agree, they send their symbol to everyone for free, since $w(A\\cup B)=1$. If an anchor symbol also sits at a satellite, the two anchors are compared, and this has a positive gap.</p><p>Near-unanimity is harder. We would like to compare the popular symbol $y$ with the anchors. But no site knows whether it holds $y$ or one of the exceptions. What is a balanced split, and how does it help?</p>",
      "layout": "stack",
      "symbols": {
        "n": "Number of active satellites",
        "y": "The symbol held by almost all satellites"
      }
    },
    {
      "key": "vote",
      "page": 19,
      "from": 333.6,
      "toPage": 21,
      "to": 400,
      "label": "A vote",
      "location": "§8 · Lemma 8.2",
      "title": "A majority can be sent along a single wire",
      "takeaway": "The degree budget of the winning slot is overspent unless it is doubled.",
      "intro": "Let the satellites vote. Suppose that a class $C$ of satellites wants to tell a site $U$ which symbol $y$ has the majority. One voter $i$ can send $l$ bits to $U$ at the cost $l\\,w(\\{i,U\\})$, as along a wire. A whole vote costs little more than its longest wire.",
      "formula": "",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"l82\">Lemma 8.2</button> <span class=\"name\">(A vote with one wire)</span><b class=\"lead\">.</b> Let $U$ lie outside $C$. If more than half of the active sites in $C$ hold $y$, then any $l$ bits of $y$ can be sent to $U$ at a cost of at most</p><div class=\"show\">$$j+l\\,\\max_{i\\in C}w(\\{i,U\\})+\\log_2|C|.$$</div><p>The allowance $j$ does not depend on $l$. If all active sites hold $y$, it is returned up to $O(\\log(2|C|))$.</p></div><p>The idea is to overspend. Give every possible symbol a slot with a fixed budget, the degree of a polynomial. Every voter spends some of it, in the slot of its own symbol. The amount is chosen such that a majority spends more than the budget. So the slot of $y$ becomes zero, and everything with it.</p><p>Now differentiate in one slot, which doubles its budget, and sum over all slots. Only the term in which $y$ has the double budget survives. It carries the name of $y$ to $U$. A derivative is a sum over the voters, so each term uses a single wire. The price of a sum is governed by its largest term, and this gives the maximum in the lemma.</p>",
      "layout": "stack",
      "aside": {
        "after": "survives.",
        "ask": "Try three voters and a budget of ten",
        "body": "Let each vote spend $6$. If $y$ gets two votes and $x$ gets one, then $y$ spends $12>10$ and $x$ spends $6\\le10$. With a double budget of $20$ the slot of $y$ survives, even after three votes, since $18\\le20$. If we double the budget of $x$ instead, $y$ is still overspent, and the term is zero."
      },
      "symbols": {
        "j": "Allowance, the fixed part of the cost",
        "l": "Number of bits sent",
        "C": "A class of satellites that vote"
      }
    },
    {
      "key": "layout",
      "page": 23,
      "from": 217.4,
      "toPage": 24,
      "to": 648.6,
      "label": "Two votes",
      "location": "§9 · Lemma 9.1",
      "title": "Two votes outweigh their two wires",
      "takeaway": "The destinations are farther apart than the two longest wires together.",
      "intro": "Hold two votes, in classes $C_1$ and $C_2$, with destinations $U$ and $V$. If $y$ wins both, then $U$ and $V$ share it, which is worth their distance. We gain if this is more than the two longest wires together. For voters in a single point, the triangle inequality forbids it. With two classes there is room.",
      "formula": "",
      "answer": "<p>Name the satellites by binary words of length $d$, any two of which differ in at least $d/8$ places. Each word gives a point at distance $\\sqrt d$ from the origin. Every place in the word has an axis on which one class has coordinate $1$ and the other $0$, as in the drawing. Put $U$ and $V$ on this axis at $\\pm T$, with $T:=10d$. The two longest wires have total length</p><div class=\"show\">$$\\sqrt{(T-1)^2+d-1}+\\sqrt{T^2+d}\\ \\le\\ 2T-\\tfrac9{10}\\ <\\ 2T=|UV|.$$</div><p>Among any $n$ active satellites, some place in the words splits them into classes with at least $n/64$ members each. This is the balanced split. Fewer than $n/256$ satellites disagree with $y$, so $y$ has more than three quarters of the votes in both classes <span class=\"nw\">(Lemma 9.1).</span> Hence $y$ can be compared with the anchor symbols with a positive gap, and the guard is complete.</p>",
      "layout": "stack",
      "symbols": {
        "d": "Length of the binary words",
        "T": "Distance of the destinations from the origin",
        "n": "Number of active satellites"
      }
    },
    {
      "key": "uniform",
      "page": 31,
      "from": 80.5,
      "toPage": 33,
      "to": 714.7,
      "label": "A bounded cost",
      "location": "§12 · Lemmas 12.1 and 12.2",
      "title": "Three rounds remove the alphabet",
      "takeaway": "Linear, then logarithmic, then bounded in the length of the symbols.",
      "intro": "It remains to add up. To begin with, one can compare the two anchors and let them send their symbol to everyone. This costs $s$ per bit. The recursion improves the cost of a column of $b$-bit symbols in three rounds, where $O_r$ may depend on $r$:",
      "formula": "\\tfrac14\\rho b+O_r(1)\\ \\longrightarrow\\ O_r(\\log b)\\ \\longrightarrow\\ O_r(1).",
      "answer": "<p><i>Linear.</i> Use anchors with surplus $2\\rho$. The recursion is shallow, so we can afford to shorten the symbols, and the cost per bit drops from $2\\rho$ to $\\tfrac14\\rho$.</p><p><i>Logarithmic.</i> Use anchors with surplus $\\rho$, and those of the first round as auxiliary anchors. A smaller test now saves $2\\rho$ per bit and costs only $\\tfrac14\\rho$. For long symbols the corrections are negligible. So we can remove a fixed fraction of the bits at a fixed cost, and repeat this $O_r(\\log b)$ times.</p><p><i>Bounded.</i> Widen each of the $r$ groups by $\\alpha:=\\rho/(10r)$, which leaves a surplus of $\\tfrac9{10}\\rho$. This saves $\\alpha t$ more on tails of length $t$, and a logarithm cannot use that up. The final cost $F(b)$ satisfies</p><div class=\"show\">$$2^{F(b)}\\ \\le\\ 1+2^{O_r(1)}\\sum_{t<b}2^{-\\alpha t/2}\\ =\\ O_r(1).$$</div><p>This is the convergent series of the equality filter once more. <span class=\"key\">A whole column can be tested at a cost that does not depend on the alphabet.</span></p>",
      "layout": "stack",
      "symbols": {
        "b": "Length of the symbols in bits",
        "F": "Cost of the final test on the widened groups",
        "α": "Extra width of each group"
      }
    },
    {
      "key": "open",
      "page": 34,
      "from": 102.1,
      "toPage": 35,
      "to": 162.1,
      "label": "What remains",
      "location": "§12.3 · Proof of Theorem 1.1",
      "title": "Could the base be linear in r?",
      "takeaway": "The base is at most quasi-polynomial in r, and at least r − 1.",
      "intro": "Now the first strategy goes through. Recall that $H=\\log_2(2r)$ and $L=\\log_2(2H)$. The paper’s estimates give a cost of $O(H^3L^2)$ for a column, and $1/\\rho=O(H\\sqrt L)$. So $N$ words of length $k$ without a sunflower satisfy",
      "formula": "\\log_2N\\ \\le\\ k\\cdot O(H^3L^2)\\cdot O(H\\sqrt L)\\ =\\ O(kH^4L^{5/2}).",
      "answer": "<p>Returning from words to sets costs a factor $e^k$. Sets with fewer than $k$ elements are filled up with new elements, which changes no intersection. This is for $r\\ge4$, and the planar proof covers $r=3$. Theorem 1.1 follows.</p><p>The whole argument rests on one exchange. Testing the columns turns $r$ free choices into a shared one, and the tests have to pay for it. Geometry sets the prices. The tests stay cheap because of one idea, used twice: shorten the symbols, correct the few errors at a discount, and sum a convergent series.</p><p>So $\\log B_r$ is little more than $(\\log r)^4$, while the base cannot be smaller than $r-1$. Erdős and Rado suggested that it should be linear in $r$ [11, p. 86]. This is still open.</p><p>A word of caution. The Euclidean prices of Theorem 2.2 are quoted from a companion preprint [19], so checking the proof means checking that paper too. These slides explain the argument as printed and do not certify it.</p>",
      "layout": "stack",
      "symbols": {
        "H": "log₂(2r)",
        "L": "log₂(2H)"
      }
    }
  ],
  "results": [
    {
      "id": "t11",
      "label": "Theorem 1.1",
      "name": "The sunflower bound",
      "formal": "For each integer $r\\ge3$ there is a constant $B_r$ such that every family of distinct sets of size at most $k$ containing no $r$-sunflower has at most $B_r^k$ members, for every integer $k\\ge1$. In particular $M_r(k)\\le B_r^k$. With logarithms to base two, one may take\n@B_r=2^{CH^4L^{5/2}},\\qquad H=\\log_2(2r),\\quad L=\\log_2(2H),\nwhere $C$ is an absolute constant.",
      "plain": "For a fixed number of petals, a family without a sunflower has at most exponential size in $k$.",
      "page": 1,
      "from": 439.2,
      "to": 530.2,
      "uses": [
        "l122",
        "l71",
        "l91",
        "l101",
        "planar"
      ]
    },
    {
      "id": "p21",
      "label": "Proposition 2.1",
      "name": "Comparison of labels",
      "formal": "Fix a spectral point and a partition of $S$ into $r$ groups with $\\rho=w(S)-\\sum_Jw(J)>0$. Suppose a list of rules forces admissibility. For each rule $j$ and every finite alphabet, suppose there is a test of net cost at most $c_j$ that returns its fixed tensor whenever the three symbols agree and returns zero whenever the rule is violated. Then every nonempty sunflower-free word family $\\mathcal W$ of length $k$ satisfies\n@\\rho\\log_2|\\mathcal W|\\le k\\sum_jc_j.",
      "plain": "The tests in all columns together must pay for turning independent words into one shared word.",
      "page": 6,
      "from": 509.9,
      "to": 615.3
    },
    {
      "id": "t22",
      "label": "Theorem 2.2",
      "name": "Euclidean prices",
      "formal": "For any field and any finite set of distinct sites $S\\subset\\mathbb R^d$ with $D=\\delta(S)>0$, there is a spectral point on tensors on $S$ over that field for which\n@w(P)=\\frac{\\delta(P)}D\\qquad(\\varnothing\\ne P\\subseteq S).",
      "plain": "The rate of a group is its mean width, relative to the width of all sites. The theorem is quoted from the companion paper, Theorem 1.1 and Section 2 there.",
      "page": 7,
      "from": 362.6,
      "to": 434.6
    },
    {
      "id": "t31",
      "label": "Theorem 3.1",
      "name": "Equality testing",
      "formal": "Put $g=w(P)+w(T)-w(K)$, $g_-=\\max\\{0,-g\\}$ and $\\ell=\\log_2(2|K|)$. For every $b\\ge1$,\n@g_-b\\le c_b(P,T)\\le g_-b+Cw(K)\\sqrt{b\\ell}.\nIn particular the cost per bit tends to $g_-$. When $g>0$, there is an equality filter of net cost at most $Cw(K)^2\\ell/g$ for every $b$, where $C$ is an absolute constant.",
      "plain": "Two shared labels can be compared at a cost that does not depend on their length, provided that the groups holding them are wide enough.",
      "page": 8,
      "from": 130.9,
      "to": 218,
      "uses": [
        "l41"
      ]
    },
    {
      "id": "l32",
      "label": "Lemma 3.2",
      "name": "Copying in a convex hull",
      "formal": "Let $P,Z$ be disjoint nonempty sets of sites with $w(P\\cup Z)=w(P)$. For every $N\\ge1$, a controlled restriction on $P$ returns $Q\\otimes E_Z(i)$ whenever all sites of $P$ read $i\\in[N]$, for a fixed nonzero tensor $Q$. Its net cost is at most $w(P)\\log_2(|Z|+2)$. For the Euclidean spectral point of Theorem 2.2, the width condition holds whenever $Z\\subseteq\\operatorname{conv}(P)$.",
      "plain": "Sites that agree can copy their label to points between them, at a cost that does not depend on the number of labels.",
      "page": 8,
      "from": 317.5,
      "to": 384.2,
      "terms": [
        "t22"
      ]
    },
    {
      "id": "planar",
      "label": "Planar bound",
      "name": "First sunflower bound",
      "formal": "For every fixed $r\\ge3$, every sunflower-free family $\\mathcal W$ of words of length $k$ satisfies\n@\\log_2|\\mathcal W|=O(r^5k).",
      "plain": "The planar placement of Section 3 already proves the conjecture for each fixed number of petals. The paper states this in the text, without a number.",
      "page": 9,
      "from": 628.4,
      "to": 707.6,
      "uses": [
        "p21",
        "t22",
        "t31",
        "l32"
      ]
    },
    {
      "id": "l41",
      "label": "Lemma 4.1",
      "name": "Broadcasting",
      "formal": "Fix a spectral point on $S$, disjoint nonempty sets $P,Z\\subseteq S$ and an integer $b\\ge1$. Put $K=P\\cup Z$, $N=2^b$ and $\\ell=\\log_2(2|K|)$. Give each site of $P$ a control in $[N]$. There are an input tensor $R$ and controlled local maps that return $G_P(N)\\otimes E_Z(x)$ whenever the controls all equal $x$, with\n@h(R)-h(G_P(N))\\le(w(K)-w(P))b+O\\bigl(w(K)\\sqrt{b\\ell}\\bigr).\nThe implied constant is absolute. Any such conversion returning $Q\\otimes E_Z(x)$ with $Q$ fixed and nonzero has net cost at least $(w(K)-w(P))b$.",
      "plain": "Sending a label to new sites costs the increase in the rate, up to a lower-order error, and no method does better.",
      "page": 10,
      "from": 183.3,
      "to": 301.7
    },
    {
      "id": "l71",
      "label": "Lemma 7.1",
      "name": "Diagonal comparison",
      "formal": "Let $P_1,\\dots,P_r$ be disjoint nonempty site groups with $K=\\bigcup_iP_i$, $w(K)=1$ and $s=1-\\sum_iw(P_i)>0$. Let $\\mathcal W$ be a sunflower-free family of $N\\ge1$ distinct words of length $k$. For each coordinate $j$ assume a gate of net cost at most $f_j$, with one symbol replicated throughout each $P_i$ as its only input controls. Its domain includes the column of every ordered $r$-tuple from $\\mathcal W$. On a constant column it returns a fixed nonzero tensor $Q_j$, and on a column with a repeat and at least two distinct symbols it returns zero. Then\n@s\\log_2N\\le\\sum_{j=1}^kf_j.",
      "plain": "This is the comparison again, with a single test for each column in place of a list of rules.",
      "page": 16,
      "from": 409.1,
      "to": 524.3
    },
    {
      "id": "l72",
      "label": "Lemma 7.2",
      "name": "Broadcasting and equality",
      "formal": "Fix a spectral point on $S$ over an algebraically closed field, disjoint nonempty $P,Z\\subseteq S$, and $K=P\\cup Z$. For $b$-bit labels, broadcasting appends $E_Z(x)$ when all sources in $P$ have label $x$. Equality testing multiplies by $\\mathbf 1_{\\{x=y\\}}$ when $P$ has common label $x$ and $Z$ has common label $y$. Set\n@c_{\\mathrm b}=w(K)-w(P),\\qquad c_{\\mathrm e}=\\max\\{0,w(K)-w(P)-w(Z)\\}.\nBoth tasks have cost zero at $b=0$. For $b\\ge1$ the bounds are as follows.\n(i) If the indicated agreements hold throughout the domain, the tasks have unit offset and costs at most $c_{\\mathrm b}b$ and $c_{\\mathrm e}b$, respectively.\n(ii) If the agreements hold on a promise, the tasks admit gates with fixed nonzero offsets and net costs at most $c_{\\mathrm b}b+O(\\sqrt{b\\log_2(2|K|)})$ and $c_{\\mathrm e}b+O(\\sqrt{b\\log_2(2|K|)})$, respectively.\n(iii) In (ii), if $w(K)=w(P)$, broadcasting has net cost $O(\\log_2(2|K|))$ for all $b$.",
      "plain": "The tools of the planar proof, restated so that they can be chained inside a larger test.",
      "page": 17,
      "from": 81.8,
      "to": 269,
      "uses": [
        "l41",
        "l32",
        "t31"
      ]
    },
    {
      "id": "l73",
      "label": "Lemma 7.3",
      "name": "Equality from projections",
      "formal": "Fix a control domain and a promise on which $a\\in\\{2,3\\}$ labels $y_1,\\dots,y_a\\in\\{0,1\\}^b$ are specified. Let $P_1,\\dots,P_a$ be disjoint nonempty groups, $K=\\bigcup_iP_i$ and $w(K)=1$. For each $0\\le l\\le b$, suppose a gate receives the original controls and an arbitrary public function $\\pi:\\{0,1\\}^b\\to\\{0,1\\}^l$. Its cost on this extended domain is at most $j+\\lambda l+t$, and its output on the promise is\n@J\\otimes\\bigotimes_iE_{P_i}(\\pi(y_i)).\nThe format of $J$ is fixed, and its value depends only on the original controls and may be zero. Suppose $j,t\\ge0$, $0\\le\\lambda\\le2$, and $\\sum_iw(P_i)\\ge1+\\lambda+\\sigma$ with $0<\\sigma\\le1$. For $a=3$, assume also $w(P_i\\cup P_{i'})\\ge w(P_i)+w(P_{i'})$ for every pair $i\\ne i'$. Then a gate of cost at most\n@h(Q)+j+O\\bigl(t+\\log_2(2|S|)+\\sigma^{-1}\\log_2(2|K|)\\bigr)\nreturns $Q\\otimes J\\,\\mathbf 1_{\\{y_1=\\cdots=y_a\\}}$ on the promise for a fixed nonzero tensor $Q$.",
      "plain": "If any few bits of the labels can be delivered cheaply, then the full labels can be compared at a cost independent of their length.",
      "page": 17,
      "from": 619.2,
      "to": 713.5,
      "uses": [
        "l72"
      ]
    },
    {
      "id": "l81",
      "label": "Lemma 8.1",
      "name": "Price of a total degree",
      "formal": "For a nonempty set $C$ of sites, $W_m(C)$ is the sum of $\\bigotimes_{i\\in C}v_{e_i}$ over all degrees $e_i\\ge0$ with $\\sum_ie_i=m-1$. Over an algebraically closed field of characteristic $p>0$, for the compatible Euclidean prices and every nonempty $C$,\n@h(W_m(C))=w(C)\\log m\\qquad(m\\text{ a power of }p).\nFor any integer $s\\ge1$ and $|C|\\ge2$, one has\n@h(W_s(C))\\ge w(C)\\log\\left\\lceil\\frac s{|C|-1}\\right\\rceil.\nIn particular $h(W_s(C))\\ge w(C)\\log s-O(\\log(2|C|))$ for all nonempty $C$, with an absolute implied constant.",
      "plain": "A tensor with a prescribed total degree has the same price as a shared label of the same size.",
      "page": 20,
      "from": 81.8,
      "to": 227.1,
      "terms": [
        "t22"
      ]
    },
    {
      "id": "l82",
      "label": "Lemma 8.2",
      "name": "A vote with one wire",
      "formal": "Let $C$ be a nonempty set of sites and $U$ a site outside $C$. Each voter holds a $b$-bit symbol and an activity flag. The domain fixes the number $n\\ge1$ of active voters. There is an allowance $j\\ge0$ such that for each $0\\le l\\le b$ a gate taking a public projection $\\pi:\\{0,1\\}^b\\to\\{0,1\\}^l$ as a control has cost at most\n@j+l\\max_{i\\in C}w(\\{i,U\\})+\\log|C|.\nWhen a strict majority of the active voters hold $y$, the gate appends $e_{\\pi(y)}$ at $U$ and a nonzero tensor $J$ on $C$. For each such input the same $J$ works for every choice of $l,\\pi$. When all active voters hold $y$, a permutation of symbol slots, determined by $y$ and applied at every site of $C$, takes $J$ to a fixed tensor of price at least $j-O(\\log(2|C|))$.",
      "plain": "A majority symbol can be sent to one site for the price of the longest wire. The allowance is almost entirely returned when the voters agree.",
      "page": 20,
      "from": 235.6,
      "to": 379.6,
      "uses": [
        "l81"
      ]
    },
    {
      "id": "l91",
      "label": "Lemma 9.1",
      "name": "Layout for two votes",
      "formal": "Let $r\\ge4$, $q=2$, $H=\\log(2r)$ and $d=\\lceil12H/\\log q\\rceil$. There are a finite Euclidean site set $S$, distinct satellite sites $x_1,\\dots,x_{r-2}$, a site $O$ and a parameter $0<\\rho<10^{-3}$ with $\\rho^{-1}\\asymp d\\sqrt{\\log(2dq)}$, with the following properties.\n1. Balanced splits. There are at most $dq$ bipartitions $C_1,C_2$ of the satellite indices into nonempty classes, each with destinations $U,V\\in S$ satisfying\n@w(\\{U,V\\})-\\max_{i\\in C_1}w(\\{x_i,U\\})-\\max_{i\\in C_2}w(\\{x_i,V\\})\\ge4\\rho.\nFor any subset of $n\\ge2$ active satellites, its counts in the classes determine a split with at least $n/(32q)$ active satellites on each side. Put $p_0=1/(128q)$. A symbol held by more than $(1-p_0)n$ active satellites then receives more than three quarters of the active votes on both sides.\n2. Anchor groups. All satellites, all destinations and $O$ belong to a central polytope of normalized width at most $10^{-3}$. For each $s\\in\\{\\rho,2\\rho\\}$ there are two disjoint anchor groups $A,B\\subset S$ outside this polytope, with $w(A\\cup B)=1$ and $w(A)=w(B)=(1-s)/2$. Adjoining any central site to either group increases its width by at least $0.06$. The group cardinalities are the same for both choices of $s$, and $\\ell:=\\log(2(|A|+|B|+2))=O(\\log(2dq))$, $\\log|S|=O(H)$.\n3. Enlarged groups. For $s=\\rho$, each of the two anchors and the $r-2$ singleton satellite groups can be enlarged within $S$ to increase its width by exactly $\\alpha=\\rho/(10r)$. The enlarged groups are disjoint, their union has width one, and their surplus is $9\\rho/10$.\nAll widths use the same set $S$, and all constants are absolute.",
      "plain": "One arrangement of points provides short wires for two votes, anchors with a prescribed surplus, and a little room to widen every group.",
      "page": 23,
      "from": 373.7,
      "to": 582.5,
      "terms": [
        "t22"
      ]
    },
    {
      "id": "l101",
      "label": "Lemma 10.1",
      "name": "Computing the split",
      "formal": "On the domain with $n$ active satellites, a gate of price $G=O(dqH)$ appends the split data as basis controls at every site.",
      "plain": "All sites can learn which balanced split to use. The split data are the index of the split and the number of active satellites in each class.",
      "page": 26,
      "from": 248.7,
      "to": 274.9,
      "terms": [
        "l91"
      ]
    },
    {
      "id": "l102",
      "label": "Lemma 10.2",
      "name": "The guard",
      "formal": "Suppose every site has the correct split data for the $n$ active satellites. For either anchor pair there is a gate of net cost at most\n@g_0=O(H+\\log(2|S|)+\\ell/\\rho)\nuniformly in $n,b$. It returns a fixed nonzero tensor on agreement. On any other column it vanishes if either anchor letter occurs twice or more among the two anchors and active satellites, or if a letter occurs on more than $(1-p_0)n$ active satellites.",
      "plain": "A preliminary test removes repeated anchor symbols and near-unanimous satellites.",
      "page": 26,
      "from": 402.5,
      "to": 505.3,
      "uses": [
        "l72",
        "l73",
        "l82",
        "l91"
      ]
    },
    {
      "id": "l111",
      "label": "Lemma 11.1",
      "name": "Mask recursion",
      "formal": "A net cost of $sb$ is achievable. Take $g_0$ to be a sufficiently large absolute constant times $H+\\log(2|S|)+\\ell/\\rho$, and let $G$ be the installation cost of Lemma 10.1. For $1\\le l\\le b$ put $b'=b-l$ and $\\mathcal N_n=\\{n'\\in\\mathbb Z:2\\le n'\\le(1-p_0)n\\}$. Given achievable bounds at length $b'$, there is a gate at length $b$ with bound\n@\\begin{aligned}f_s(b,n)\\le g_0+\\max\\Bigl\\{&f_s(b',n),\\\\&sb'+\\max_{\\substack{1\\le j\\le r\\\\n'\\in\\mathcal N_n}}j\\bigl(3l+g_0+G+f_{2\\rho}(b',n')-2\\rho b'\\bigr)\\Bigr\\}.\\end{aligned}\nAn empty maximum has value $-\\infty$.",
      "plain": "A test for long symbols reduces to one for shorter symbols and to tests on noticeably fewer satellites.",
      "page": 28,
      "from": 456.9,
      "to": 595.6,
      "uses": [
        "l72",
        "l101",
        "l102"
      ],
      "terms": [
        "l91"
      ]
    },
    {
      "id": "l121",
      "label": "Lemma 12.1",
      "name": "Linear and logarithmic costs",
      "formal": "For every $b\\ge0$ and $2\\le n\\le r-2$, the gates of Section 11 on the groups of surplus $2\\rho$ and $\\rho$ admit the respective net cost bounds\n@\\begin{aligned}f_{2\\rho}(b,n)&\\le A_{D(n)}+\\rho b/4,\\\\f_\\rho(b,n)&\\ll A_*+(g_0/\\rho)\\log(2+\\rho b/A_*).\\end{aligned}\nHere $D(n)=\\lfloor\\log n/(-\\log(1-p_0))\\rfloor$, $A_j=10(\\lceil4g_0/\\rho\\rceil+G)(j+1)$ and $A_*=A_{\\lceil H\\rceil+D(r)}$.",
      "plain": "The recursion gives slow linear growth first, and then logarithmic growth.",
      "page": 31,
      "from": 346.9,
      "to": 412.4,
      "uses": [
        "l111"
      ]
    },
    {
      "id": "l122",
      "label": "Lemma 12.2",
      "name": "Uniform cost",
      "formal": "On the enlarged groups, for every $b\\ge0$ there is a gate of net cost $F(b)\\ll A_*$ satisfying Lemma 7.1 on the full domain of replicated $b$-bit letters. It returns a fixed nonzero tensor on a constant column and zero on every column with a repeated letter and at least two different letters.",
      "plain": "The final test of a column has a cost that depends on the number of petals and not on the alphabet.",
      "page": 32,
      "from": 178,
      "to": 230.4,
      "uses": [
        "l72",
        "l91",
        "l121"
      ],
      "terms": [
        "l71"
      ]
    },
    {
      "id": "c123",
      "label": "Corollary 12.3",
      "name": "A tensor on sunflowers",
      "formal": "Let $r\\ge3$ and let $\\mathcal W$ consist of $N\\ge1$ distinct words of length $k$. Suppose an order-$r$ array over the working field, indexed by $\\mathcal W^r$, has tensor rank $R$, equals one on the diagonal, and vanishes on every nondiagonal tuple admissible in every coordinate. Then\n@\\log_2N\\ll kH^4L^{5/2}+H\\sqrt L\\,\\log_2R.",
      "plain": "The count extends to families that contain sunflowers. The extra cost is the logarithm of the rank of a tensor that vanishes on them.",
      "page": 34,
      "from": 407.8,
      "to": 488.3,
      "uses": [
        "l71",
        "l122",
        "p21",
        "planar"
      ]
    }
  ],
  "definitions": {
    "sunflower|sunflowers|r-sunflower": "Distinct sets of which every two have the same intersection.",
    "core": "The common intersection of the sets in a sunflower. It may be empty.",
    "petals|petal": "What is left of the sets in a sunflower when the core is removed. Petals are pairwise disjoint.",
    "admissible|admissibility": "A column is admissible if its symbols are all equal or pairwise distinct.",
    "inadmissible": "A column in which some symbol occurs at least twice but not in every row.",
    "sites|site": "A point of the finite set S. Each site carries one factor of a tensor and acts on that factor alone.",
    "restriction": "One linear map applied at each site, turning one tensor into another.",
    "spectral point": "A function that assigns nonnegative numbers to tensors. It is monotone under restriction, multiplicative on tensor products and additive on direct sums.",
    "price|prices": "The base-two logarithm of the value that the chosen spectral point gives to a tensor.",
    "net cost|net costs": "The price of the tensor a test uses up minus the price of the fixed tensor it returns.",
    "surplus": "The rate of all sites together minus the sum of the rates of the groups.",
    "mean width|width": "The expected maximum of a Gaussian linear function on a set, scaled so that a segment has its length as width.",
    "convex hull": "The smallest convex set that contains the given points.",
    "gap": "The rates of two groups added together, minus the rate of their union.",
    "equality filter": "A test for two shared labels. It returns a fixed nonzero tensor if they agree and zero if they differ.",
    "broadcast|broadcasts|broadcasting": "Sending a label that is known at some sites to further sites.",
    "anchors|anchor": "The two groups A and B, which carry almost all of the width.",
    "satellites|satellite": "The other r − 2 groups. Each of them starts as a single site.",
    "perfect matching|matching|matchings": "A division of all labels into pairs.",
    "mask|masks": "A bit string known to all sites and added to every tail with a given head.",
    "false tie": "A choice of masks for which a column that is not constant becomes constant after shortening.",
    "violation": "A column that repeats a symbol but is not constant.",
    "guard": "A preliminary test that removes violations with a repeated anchor symbol or a nearly unanimous symbol among the satellites.",
    "gate|gates": "A test that keeps its inputs, so that further tests can use them.",
    "offset": "The fixed nonzero tensor that a gate returns besides its output.",
    "promise": "The set of inputs on which a gate has to give the prescribed output.",
    "strict majority": "More than half of the active voters.",
    "rate|rates": "The price of one shared bit. It depends on the set of sites that share it."
  },
  "symbols": {
    "r": "Number of petals, and of groups",
    "k": "Size of the sets, or length of the words",
    "N": "Number of words in the family",
    "ρ": "Surplus, the rate of the whole minus the rates of the groups",
    "w": "Rate, the price of one shared bit",
    "h": "Price, the base-two logarithm of the spectral value",
    "φ": "Spectral point",
    "δ": "Mean width",
    "η": "Amount by which the square is stretched"
  },
  "references": [
    {
      "a": "H. L. Abbott",
      "t": "Some remarks on a combinatorial theorem of Erdős and Rado",
      "v": "Canadian Mathematical Bulletin 9(2), 155–160, 1966",
      "role": "Its product construction shows that the best base is the limit of $M_r(k)^{1/k}$."
    },
    {
      "a": "H. L. Abbott, D. Hanson and N. Sauer",
      "t": "Intersection theorems for systems of sets",
      "v": "Journal of Combinatorial Theory, Series A 12(3), 381–389, 1972",
      "role": "Gives the lower bound $b_3\\ge\\sqrt{10}$ for three petals."
    },
    {
      "a": "Noga Alon, Amir Shpilka and Christopher Umans",
      "t": "On sunflowers and matrix multiplication",
      "v": "Computational Complexity 22, 219–243, 2013",
      "role": "Reduces set families to words, and links the conjecture to a proposed route to fast matrix multiplication."
    },
    {
      "a": "Ryan Alweiss, Shachar Lovett, Kewen Wu and Jiapeng Zhang",
      "t": "Improved bounds for the sunflower lemma",
      "v": "Annals of Mathematics 194, 795–815, 2021",
      "role": "Brought the base down to a power of $\\log k$, and showed why its method loses a logarithm."
    },
    {
      "a": "J. Balogh, A. Bernshteyn, M. Delcourt, A. Ferber and H. T. Pham",
      "t": "Sunflowers in set systems with small VC-dimension",
      "v": "Combinatorica 45, Paper No. 58, 2025",
      "role": "An earlier result for restricted set systems."
    },
    {
      "a": "Felix A. Behrend",
      "t": "On sets of integers which contain no three terms in arithmetical progression",
      "v": "Proceedings of the National Academy of Sciences 32(12), 331–332, 1946",
      "role": "Source of the geometric step in Lemma 4.1. Vectors of equal length can average to one of them only if they coincide."
    },
    {
      "a": "Tolson Bell, Suchakree Chueluecha and Lutz Warnke",
      "t": "Note on sunflowers",
      "v": "Discrete Mathematics 344, 112367, 2021",
      "role": "Gives the bound $(Cr\\log(k+1))^k$."
    },
    {
      "a": "Matija Bucić, Fankang He and Hyunwoo Lee",
      "t": "Proof of the Erdős–Szemerédi sunflower conjecture",
      "v": "2026",
      "role": "Treats families on a ground set of $N$ elements, and words over an alphabet of bounded size.",
      "arxiv": "2610.26686v1"
    },
    {
      "a": "Paul Erdős",
      "t": "Problems and results on combinatorial number theory",
      "v": "In A Survey of Combinatorial Theory, 117–138, North-Holland, 1973",
      "role": "States the fixed-petal conjecture explicitly, with a base that may depend on $r$ in any way."
    },
    {
      "a": "Paul Erdős and D. J. Kleitman",
      "t": "On coloring graphs to maximize the proportion of multicolored k-edges",
      "v": "Journal of Combinatorial Theory 5, 164–169, 1968",
      "role": "The partition argument behind the passage from sets to words."
    },
    {
      "a": "Paul Erdős and Richard Rado",
      "t": "Intersection theorems for systems of sets",
      "v": "Journal of the London Mathematical Society 35, 85–90, 1960",
      "role": "The classical factorial bound, and the suggestion to replace the factorial by an exponential."
    },
    {
      "a": "Paul Erdős and Endre Szemerédi",
      "t": "Combinatorial properties of systems of sets",
      "v": "Journal of Combinatorial Theory, Series A 24, 308–313, 1978",
      "role": "Asks the related question in which the size of the ground set is bounded."
    },
    {
      "a": "J. Fox, J. Pach and A. Suk",
      "t": "Sunflowers in set systems of bounded dimension",
      "v": "Combinatorica 43, 187–202, 2023",
      "role": "An earlier result for restricted set systems."
    },
    {
      "a": "Keith Frankston, Jeff Kahn, Bhargav Narayanan and Jinyoung Park",
      "t": "Thresholds versus fractional expectation-thresholds",
      "v": "Annals of Mathematics 194, 475–495, 2021",
      "role": "Uses related estimates for random containment."
    },
    {
      "a": "Junichiro Fukuyama",
      "t": "The sunflower conjecture proven",
      "v": "2026",
      "role": "Proposes a base $O(r^4)$ for unrestricted families. The note by Plasma AI describes an obstruction to one step.",
      "arxiv": "2212.13609v3"
    },
    {
      "a": "Gennian Ge, Jian Wang, Zixiang Xu and Xiaochen Zhao",
      "t": "Bounded VC-dimension implies the Erdős–Rado sunflower conjecture",
      "v": "2026",
      "role": "Obtains the base $50dr$ for families of VC dimension $d$.",
      "arxiv": "2609.18995v1"
    },
    {
      "a": "A. V. Kostochka",
      "t": "A bound of the cardinality of families not containing Δ-systems",
      "v": "In The Mathematics of Paul Erdős II, 229–235, Springer, 1997",
      "role": "An earlier improvement of the factorial bound."
    },
    {
      "a": "Eric Naslund and Will Sawin",
      "t": "Upper bounds for sunflower-free sets",
      "v": "Forum of Mathematics, Sigma 5, e15, 2017",
      "role": "A slice-rank proof of the bound in terms of the ground set, for three petals."
    },
    {
      "a": "OpenAI",
      "t": "Euclidean geometry in the asymptotic spectrum of tensors",
      "v": "OpenAI Math Release preprint, November 24, 2026",
      "role": "Supplies the Euclidean prices of Theorem 2.2. The whole proof rests on them."
    },
    {
      "a": "Jinyoung Park and Huy Tuan Pham",
      "t": "A proof of the Kahn–Kalai conjecture",
      "v": "Journal of the American Mathematical Society 37, 235–243, 2024",
      "role": "Related estimates for random containment, used for thresholds."
    },
    {
      "a": "Plasma AI",
      "t": "A product-family obstruction to the sequence selection in Fukuyama v3",
      "v": "Research note, October 15, 2026",
      "role": "Describes an obstruction to the argument proposed in the preprint of Fukuyama."
    },
    {
      "a": "Anup Rao",
      "t": "Coding for sunflowers",
      "v": "Discrete Analysis, Paper No. 2, 2020",
      "role": "A coding argument for the bound $(Cr\\log(rk))^k$."
    },
    {
      "a": "Anup Rao",
      "t": "The story of sunflowers",
      "v": "Journal of the London Mathematical Society 113, e70380, 2026",
      "role": "A survey of sunflowers and their applications."
    },
    {
      "a": "A. A. Razborov",
      "t": "Lower bounds on the monotone complexity of some Boolean functions",
      "v": "Soviet Mathematics Doklady 31, 354–357, 1985",
      "role": "Uses sunflowers to prove lower bounds for monotone circuits."
    },
    {
      "a": "Chong Shangguan",
      "t": "Thresholds and spread in set systems of bounded VC-dimension",
      "v": "2026",
      "role": "Improves the base for bounded VC dimension $d$ to $O(r\\log(d+1))$.",
      "arxiv": "2609.30263v1"
    },
    {
      "a": "Volker Strassen",
      "t": "The asymptotic spectrum of tensors",
      "v": "Journal für die reine und angewandte Mathematik 384, 102–152, 1988",
      "role": "Introduces spectral points, which define the prices."
    }
  ],
  "links": [
    [
      1,
      354.2,
      541.7,
      12.9,
      8.9,
      11
    ],
    [
      2,
      508.7,
      528.8,
      12.9,
      8.9,
      19
    ],
    [
      3,
      98.7,
      465.8,
      12.9,
      8.9,
      11
    ],
    [
      3,
      465,
      479.4,
      7.4,
      8.9,
      9
    ],
    [
      3,
      296.2,
      506.5,
      7.4,
      8.9,
      2
    ],
    [
      3,
      309.4,
      520,
      12.9,
      8.9,
      17
    ],
    [
      3,
      390.8,
      533.6,
      7.4,
      8.9,
      4
    ],
    [
      3,
      429.2,
      614.9,
      7.4,
      8.9,
      4
    ],
    [
      3,
      307.7,
      628.4,
      12.9,
      8.9,
      22
    ],
    [
      3,
      292,
      642,
      7.4,
      8.9,
      7
    ],
    [
      3,
      308.2,
      655.5,
      12.9,
      8.9,
      14
    ],
    [
      3,
      325.8,
      655.5,
      12.9,
      8.9,
      20
    ],
    [
      3,
      318.4,
      669.1,
      12.9,
      8.9,
      24
    ],
    [
      3,
      491.2,
      669.1,
      12.9,
      8.9,
      23
    ],
    [
      3,
      232.1,
      696.2,
      12.9,
      8.9,
      16
    ],
    [
      4,
      132.1,
      83.8,
      7.4,
      8.9,
      5
    ],
    [
      4,
      144.7,
      83.8,
      12.9,
      8.9,
      13
    ],
    [
      4,
      412.3,
      83.8,
      12.9,
      8.9,
      25
    ],
    [
      4,
      350.3,
      97.3,
      12.9,
      8.9,
      15
    ],
    [
      4,
      399.5,
      110.9,
      12.9,
      8.9,
      21
    ],
    [
      4,
      222.9,
      151.5,
      12.9,
      8.9,
      12
    ],
    [
      4,
      413.5,
      178.6,
      7.4,
      8.9,
      3
    ],
    [
      4,
      416.4,
      192.2,
      12.9,
      8.9,
      18
    ],
    [
      4,
      432,
      205.7,
      7.4,
      8.9,
      8
    ],
    [
      4,
      456.8,
      219.3,
      7.4,
      8.9,
      8
    ],
    [
      4,
      305.8,
      246.4,
      7.4,
      8.9,
      3
    ],
    [
      5,
      217.8,
      416.4,
      7.4,
      8.9,
      3
    ],
    [
      5,
      138.2,
      430,
      12.9,
      8.9,
      10
    ],
    [
      6,
      162.9,
      110.9,
      12.9,
      8.9,
      26
    ],
    [
      7,
      252.5,
      364.5,
      12.9,
      8.9,
      19
    ],
    [
      7,
      438.9,
      447.2,
      12.9,
      8.9,
      19
    ],
    [
      10,
      90.3,
      162.3,
      12.9,
      8.9,
      19
    ],
    [
      10,
      239.5,
      621.8,
      7.4,
      8.9,
      6
    ],
    [
      12,
      313.9,
      641.3,
      12.9,
      8.9,
      19
    ],
    [
      21,
      417.5,
      488.8,
      12.9,
      8.9,
      19
    ],
    [
      21,
      309.3,
      704.5,
      12.9,
      8.9,
      19
    ],
    [
      34,
      263.3,
      630.6,
      7.4,
      8.9,
      1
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
