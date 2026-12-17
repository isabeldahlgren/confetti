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
    "to": 290.0,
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
      "Prices"
    ],
    [
      7,
      "The planar proof"
    ],
    [
      11,
      "Many petals at once"
    ],
    [
      14,
      "The bound"
    ]
  ],
  "scenes": [
    {
      "key": "bound",
      "location": "§1 · Theorem 1.1",
      "title": "Exponentially many sets force a sunflower",
      "label": "The theorem",
      "aside": {
        "after": "Outside the core their petals are disjoint.",
        "ask": "See a sunflower",
        "toy": true,
        "body": "Take $\\{a,b,c\\}$, $\\{a,d,e\\}$ and $\\{a,f,g\\}$. Every pair meets in exactly $\\{a\\}$. Remove that core and the three petals are $\\{b,c\\}$, $\\{d,e\\}$ and $\\{f,g\\}$."
      },
      "takeaway": "The base depends on the number of petals, not on the size of the sets.",
      "intro": "In 1960 Erdős and Rado asked how large a family of small sets can be before some of its members must overlap in a regular way [11]. The question reaches beyond set theory, to lower bounds for monotone circuits [24] and to fast matrix multiplication [3].</p><p style=\"margin-top:.8em\">An $r$-sunflower consists of $r$ distinct sets, any two of which meet in the same core. Outside the core their petals are disjoint. Let $M_r(k)$ be the largest number of distinct $k$-element sets with no $r$-sunflower among them.",
      "answer": "<p>For $r\\ge3$ there is a base $B_r$ that depends on the number of petals, but not on $k$ or on the ground set <span class=\"nw\">(Theorem 1.1).</span> Erdős and Rado proved such a bound with an extra factor $k!$. Let us first see where it comes from.</p>",
      "page": 1,
      "from": 335.1,
      "to": 530.2,
      "layout": "stack",
      "symbols": {
        "H": "log₂(2r)",
        "L": "log₂(2H)"
      },
      "formula": "M_r(k)\\le B_r^k"
    },
    {
      "key": "classical",
      "location": "§1 · The classical argument",
      "title": "Where the factorial comes from",
      "label": "The factorial",
      "takeaway": "Deleting one element at a time costs a factor of k, then k − 1, and so on.",
      "intro": "Take a family with no $r$-sunflower and pick disjoint members until no more fit. There are at most $r-1$ of them, so their union has at most $k(r-1)$ elements, and every member meets it. Fix an element of the union, delete it from the sets that contain it, and repeat with sets of size $k-1$ [11].",
      "answer": "<p>The factorial makes the base grow with $k$. Later work brought the base down to a power of $\\log k$ [4] and then to order $\\log k$ [22, 7], where this line of attack gets stuck. An exponential is the best we can hope for, since choosing one element from each of $k$ blocks of size $r-1$ gives $(r-1)^k$ sets and no sunflower. The new proof takes another route, which starts from a single column.</p>",
      "page": 1,
      "from": 540.7,
      "to": 714.8,
      "formula": "M_r(k)\\le k!\\,(r-1)^k",
      "aside": {
        "after": "repeat with sets of size $k-1$ [11].",
        "ask": "How far off is it for pairs?",
        "toy": true,
        "body": "For $r=3$ and $k=2$ the bound is $2!\\cdot2^2=8$. A family of pairs is a graph, and a three-petal sunflower in it is either three edges at one vertex or three disjoint edges. Two separate triangles avoid both with six edges, and no graph does better."
      }
    },
    {
      "key": "plan",
      "location": "§1.1 · Figure 1",
      "title": "Look at one column at a time",
      "label": "The plan",
      "takeaway": "If each column test has a bounded price, the family has exponential size.",
      "intro": "Suppose that every set takes one element from each of $k$ disjoint classes, so that it becomes a word of length $k$. Write $r$ distinct words as rows. They form a sunflower exactly when each column is constant or has all symbols distinct.</p><p style=\"margin-top:.8em\">Now let $r$ groups each choose one of the $N$ words in a family without a sunflower. Discard the choice if some column repeats a symbol without being constant. Only the $N$ choices of one common word survive. The drawing shows this for $r=3$ and the words $00,01,10,11$.",
      "answer": "<p>The column tests turn $r$ free choices into one shared choice. If this is worth $\\rho\\log_2N$ and a test costs at most $f$, then $N\\le2^{kf/\\rho}$. Passing from sets to words loses only a factor $e^k$ [3]. So we need a good notion of price, and a test whose cost does not depend on the alphabet.</p>",
      "page": 2,
      "from": 350.8,
      "to": 619.2,
      "formula": "\\rho\\log_2N\\le kf"
    },
    {
      "key": "price",
      "location": "§2.2 · Equation (2.1)",
      "title": "The price of a shared label",
      "label": "Prices",
      "takeaway": "Sharing a label costs a fixed rate per bit, which depends on who shares it.",
      "intro": "Model a shared choice as a label known at several points, called sites. A label with $L$ values, shared by the sites in $P$, is the tensor $G_P(L):=\\sum_{j=1}^L\\bigotimes_{s\\in P}e_j$. Each site may apply a linear map to its own factor, and nothing else.",
      "answer": "<p>A spectral point [26] gives every tensor a value that such maps never increase and that multiplies under tensor products. Its logarithm is the price $h$. So a shared label costs a fixed rate $w(P)$ per bit. The rate is zero for a single site and can only grow as sites join. With this, the plan becomes an inequality.</p>",
      "page": 6,
      "from": 82.5,
      "to": 237.6,
      "symbols": {
        "L": "Number of possible labels"
      },
      "formula": "h(G_P(L))=w(P)\\log_2L"
    },
    {
      "key": "comparison",
      "location": "§2.3 · Proposition 2.1",
      "title": "The tests pay for the sharing",
      "label": "The comparison",
      "takeaway": "The extra price of one shared word is at most the total cost of the tests.",
      "intro": "Let $S$ be the set of all sites, split into $r$ groups. At first each group $J$ holds its own word from a sunflower-free family $\\mathcal W$. After all the tests, one word is shared by everyone. Linear maps never increase the price, so the tests must have paid for the difference.",
      "answer": "<p>This is Proposition 2.1. A column is tested by a list of rules such as “if $U$ and $V$ agree, then $W$ agrees with them”, and $c_j$ is the net cost of testing rule $j$. We need a positive surplus $\\rho$, and costs that do not grow with the alphabet. The surplus comes first.</p>",
      "page": 6,
      "from": 509.9,
      "to": 704.9,
      "formula": "\\begin{gathered}\\rho\\log_2|\\mathcal W|\\le k\\sum_jc_j\\\\\\rho:=w(S)-\\sum_Jw(J)\\end{gathered}"
    },
    {
      "key": "width",
      "location": "§2.4 · Theorem 2.2",
      "title": "Let geometry set the prices",
      "label": "Euclidean prices",
      "takeaway": "In the plane, a group costs half the perimeter of its convex hull.",
      "intro": "Sharing with everyone should cost more than sharing within each group. Place the sites in Euclidean space. By a companion paper [19], the rates can then be read off from the mean width $\\delta$ <span class=\"nw\">(Theorem 2.2).</span>",
      "answer": "<p>In the plane, $\\delta(P)$ is half the perimeter of the convex hull of $P$. So we look for $r$ groups of points whose widths add up to less than the width of the whole. Before we place them, we have to know what makes a test cheap.</p>",
      "page": 7,
      "from": 221.9,
      "to": 434.6,
      "formula": "w(P)=\\frac{\\delta(P)}{\\delta(S)}",
      "aside": {
        "after": "add up to less than the width of the whole.",
        "ask": "Do the two sides of a square work?",
        "toy": true,
        "body": "Put one group on each vertical side of a unit square. The square has half-perimeter $2$ and each side has width $1$, so the rates are $\\tfrac12+\\tfrac12=1$ and nothing is left over. Stretch the square to width $1+\\eta$. The whole now has width $2+\\eta$, and the surplus is $1-\\tfrac2{2+\\eta}>0$."
      }
    },
    {
      "key": "equality",
      "location": "§3.1 · Theorem 3.1",
      "title": "Compare long names at a bounded price",
      "label": "Equality testing",
      "takeaway": "A positive gap makes the cost independent of the length of the labels.",
      "intro": "Every test comes down to comparing two symbols. Say the sites of $P$ share a $b$-bit label $x$ and those of $T$ share $y$. An equality filter returns a fixed nonzero tensor if $x=y$, and zero if not. Its cost is governed by the gap",
      "answer": "<p>If $g>0$, the net cost stays bounded, no matter how long the labels are <span class=\"nw\">(Theorem 3.1).</span> If $g<0$, every bit costs at least $-g$. So we can compare arbitrarily long names, as long as the two groups are wide compared with their union. We first use this to settle the conjecture for fixed $r$, and then prove it.</p>",
      "page": 8,
      "from": 130.9,
      "to": 307.6,
      "symbols": {
        "g": "Gap between the separate rates and the joint rate",
        "b": "Length of a label in bits",
        "ℓ": "log₂(2|K|)"
      },
      "formula": "g:=w(P)+w(T)-w(P\\cup T)"
    },
    {
      "key": "placement",
      "location": "§3.2 · The placement",
      "title": "Two walls and a few points between them",
      "label": "The placement",
      "takeaway": "A slightly stretched square already proves the conjecture for each fixed r.",
      "intro": "Put two groups, the anchors $A$ and $B$, on the sides of a slightly stretched unit square. Every other group is a single point close to $A$, called a satellite. Points have width $0$, so stretching the square by $\\eta$ leaves a surplus.",
      "answer": "<p>If two groups agree, the whole column has to agree. Anchors that agree copy their symbol to a satellite, which lies on a segment between them. Every other rule compares two symbols with a positive gap. For two satellites and the points of $A$ beside them, this is because the rectangle in the drawing is taller than it is wide.</p><p>With $\\eta$ of order $r^{-2}$, one column costs $O(r^3)$, so $\\log_2|\\mathcal W|=O(r^5k)$. This proves the conjecture for every fixed $r$, once we have the equality filter.</p>",
      "page": 9,
      "from": 82.5,
      "to": 707.6,
      "formula": "\\rho=1-\\frac2{2+\\eta}=\\frac\\eta{2+\\eta}>0"
    },
    {
      "key": "broadcast",
      "location": "§4 · Lemma 4.1",
      "title": "Send a label and get most of it back",
      "label": "Broadcasting",
      "takeaway": "Sites that already agree recover what they know, so only the new sites are charged.",
      "intro": "To compare labels, sites have to communicate. Say the sites of $P$ share a $b$-bit label, and the sites of $Z$ want it too. Sharing it on $K:=P\\cup Z$ costs $w(K)b$. But $P$ knew the label already, and Lemma 4.1 refunds $w(P)b$.",
      "answer": "<p>The trick goes back to Behrend [6]. Encode labels as integer vectors of equal length. A vector can be the average of others of the same length only if they are all equal. So one linear equation, which the sites can check together, forces them all to agree. The encoding wastes only about $\\sqrt b$ bits. With this we can build the filter.</p>",
      "page": 10,
      "from": 183.3,
      "to": 631.6,
      "symbols": {
        "ℓ": "log₂(2|K|)",
        "b": "Length of the label in bits"
      },
      "formula": "\\text{net cost}\\approx\\bigl(w(K)-w(P)\\bigr)\\,b"
    },
    {
      "key": "matching",
      "location": "§5 · Proof of Theorem 3.1",
      "title": "Different labels collide exactly once",
      "label": "One false match",
      "takeaway": "Each shortening makes one error, and the corrections add up to a constant.",
      "intro": "We shorten the labels by one bit. Add bit strings bitwise. Every $p\\ne0$ then pairs each $x$ with $x+p$, and a pair needs one bit less to name. Compare the pair names of $x$ and $y$, for all $p$ at once.",
      "answer": "<p>If $x=y$, the names always agree. If $x\\ne y$, they agree only for $p=x+y$. This is a single error, so we compute it with two broadcasts and subtract it.</p><p>The correction at length $b$ contributes about $2^{-gb}$. If $g>0$, these terms form a convergent series, and the cost is bounded for all lengths <span class=\"nw\">(Theorem 3.1).</span> The conjecture now holds for each fixed $r$, with $\\log B_r=O(r^5)$. Can we do better in $r$?</p>",
      "page": 11,
      "from": 408.4,
      "to": 693.8,
      "symbols": {
        "g": "Gap w(P) + w(T) − w(K)",
        "b": "Length of the labels in bits",
        "ℓ": "log₂(2|K|)"
      }
    },
    {
      "key": "mask",
      "location": "§6 · Figure 3",
      "title": "Test a whole column at once",
      "label": "Masks",
      "takeaway": "A false tie is corrected by a shorter test on the head that holds the repeat.",
      "intro": "So far we tested each pair of symbols separately, which is wasteful. Now test the whole column at once. Two wide anchors hold two of the symbols, and satellites hold the others. Split each symbol into a head $a$ and a tail $v$. Add to the tail a mask $m_a$ that depends only on the head, and test the shorter column for all masks.",
      "answer": "<p>A repeated symbol stays repeated. So a bad column passes only if all shifted tails coincide, as in the drawing. These false ties have to be subtracted.</p><p>The repeated symbol pays for this, through a smaller test on just the satellites with its head. We need not know which head it is. As in inclusion and exclusion, a product over all heads vanishes as soon as one factor does. This works unless an anchor symbol repeats or almost all satellites agree.</p>",
      "page": 14,
      "from": 81.2,
      "to": 564.9,
      "symbols": {
        "m": "Mask",
        "v": "Tail of a symbol",
        "a": "Head of a symbol",
        "z": "Common value in a false tie"
      },
      "aside": {
        "after": "These false ties have to be subtracted.",
        "ask": "How many masks fail in the drawing?",
        "toy": true,
        "body": "The column has four heads, each with a two-bit mask, so there are $4^4=256$ choices. Each of the four values of $z$ determines all four masks, and no two entries with the same head disagree. So four choices give a false tie, and on the other $252$ the test is already zero."
      }
    },
    {
      "key": "layout",
      "location": "§§8–9 · Lemmas 8.2 and 9.1",
      "title": "Send a majority over a single wire",
      "label": "Two votes",
      "takeaway": "The destinations are farther apart than the two longest wires together.",
      "intro": "If almost all satellites hold one symbol $y$, the smaller test is hardly smaller. So we compare $y$ with the anchors directly. A majority vote sends $y$ to a site for the price of one wire, the longest from any voter <span class=\"nw\">(Lemma 8.2).</span> We hold two votes, in classes $C_1$ and $C_2$, with destinations $U$ and $V$.",
      "answer": "<p>Here $x_i$ is the position of satellite $i$. A label shared by $U$ and $V$ is worth their distance, so we gain if they are farther apart than the two longest wires together. A binary code gives such a split. It moves $C_1$ one unit toward $U$, and this is just enough <span class=\"nw\">(Lemma 9.1).</span></p>",
      "page": 24,
      "from": 362.0,
      "to": 644.7,
      "symbols": {
        "x": "Position of a satellite"
      },
      "formula": "|UV|>\\max_{i\\in C_1}|x_iU|+\\max_{i\\in C_2}|x_iV|"
    },
    {
      "key": "guard",
      "location": "§10.2 · Lemma 10.2",
      "title": "Remove the two awkward cases first",
      "label": "The guard",
      "takeaway": "After the guard, every smaller test loses a fixed fraction of the satellites.",
      "intro": "The guard is a first test that returns zero in the two cases the masks could not handle, a repeated anchor symbol and a bad column in which almost all satellites agree. Its cost does not depend on the length of the symbols <span class=\"nw\">(Lemma 10.2).</span>",
      "answer": "<p>It makes three checks. Anchors that agree send their symbol to everyone. If an anchor symbol also sits at a satellite, the two anchors are compared. If almost all satellites agree, the two votes compare their symbol with both anchors.</p><p>After the guard, every smaller test loses a fixed fraction of the satellites. So the recursion is only $O(\\log r)$ levels deep.</p>",
      "page": 26,
      "from": 402.5,
      "to": 703.6,
      "symbols": {
        "n": "Number of active satellites",
        "p": "p₀ = 1/256 is the allowed fraction of dissent"
      }
    },
    {
      "key": "uniform",
      "location": "§12 · Lemmas 12.1 and 12.2",
      "title": "Three rounds remove the alphabet",
      "label": "A bounded cost",
      "takeaway": "Linear, then logarithmic, then bounded in the length of the symbols.",
      "intro": "It remains to add up the costs. For symbols with $b$ bits, the cost of testing a column is bounded three times, and each bound feeds the next. The constants in $O_r$ may depend on $r$.",
      "answer": "<p>The shallow recursion gives slow linear growth. Each smaller test saves more than this per bit, which leaves only a logarithm. Finally, widen every group a little. This saves a fixed amount per bit, more than a logarithm can use up, and the corrections again form a convergent series. The cost no longer depends on the alphabet <span class=\"nw\">(Lemma 12.2).</span></p>",
      "page": 31,
      "from": 106.0,
      "to": 412.4,
      "symbols": {
        "b": "Length of the symbols in bits",
        "n": "Number of active satellites",
        "F": "Cost of the final test on the widened groups"
      },
      "formula": "\\tfrac14\\rho b+O_r(1)\\;\\longrightarrow\\;O_r(\\log b)\\;\\longrightarrow\\;O_r(1)"
    },
    {
      "key": "open",
      "location": "§12.3 · Proof of Theorem 1.1",
      "title": "Could the base be linear in r?",
      "label": "What remains",
      "takeaway": "The base is at most quasi-polynomial in r, and at least r − 1.",
      "intro": "Now the plan goes through. Dividing the cost of a column by the surplus gives $\\log_2N=O(kH^4L^{5/2})$, where $H=\\log_2(2r)$ and $L=\\log_2(2H)$. Returning from words to sets loses only a factor $e^k$, and Theorem 1.1 follows.",
      "answer": "<p>So $\\log B_r$ is little more than $(\\log r)^4$. The base cannot be smaller than $r-1$, and Erdős and Rado suggested that it should be linear in $r$ [11, p. 86]. This is still open.</p>",
      "page": 34,
      "from": 102.1,
      "to": 347.6,
      "layout": "finale",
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
      "to": 218.0,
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
      "to": 269.0,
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
      "from": 178.0,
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
    "strict majority": "More than half of the active voters."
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
      465.0,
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
      520.0,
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
      292.0,
      642.0,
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
      432.0,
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
      430.0,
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
