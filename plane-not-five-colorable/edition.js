const edition = {
  "margins": [
    72,
    540
  ],
  "cover": {
    "title": "The Euclidean plane is\nnot five-colorable",
    "authors": "OpenAI",
    "source": "openai/math · 23 September 2026",
    "page": 1,
    "from": 219,
    "to": 276,
    "question": "How many colors does the plane need?",
    "context": "Points at distance 1 must have different colors.",
    "answer": "At least six. Five colors leave a region with only three, and seven points there need four.",
    "display": "6\\le\\chi(\\mathbb R^2)\\le7",
    "abstract": "We prove that every coloring of the Euclidean plane with five colors has a monochromatic unit-distance pair, with no regularity assumption on the color classes. Consequently, the chromatic number of the plane is either six or seven.",
    "story": [
      {
        "title": "How many colors does the plane need?",
        "text": "Points at distance $1$ must get different colors. Three colors already fail on these seven points. In each diamond the two tips must match, so the segment on the right joins two points of the same color. Four colors fail too, on a set of 1,581 points found in 2018. Are five enough?",
        "cue": "Scroll or swipe to continue"
      },
      {
        "title": "Suppose that five were enough.",
        "text": "Then there is also a measurable coloring with five colors, up to negligible exceptions <span class=\"nw\"><span class='nw'>(Theorem 1.3)</span></span>. In the decisive case two of its colors, here green and violet, alternate in six sectors around a circle of radius $1$. Neither can occur in the shaded region. How many colors are left there?",
        "cue": "Scroll or swipe to continue"
      },
      {
        "title": "Then seven points give it away.",
        "text": "Three colors are left, and the seven points fit into the shaded region. But we saw that they need a fourth color. So five colors are not enough for the plane. Seven are enough, and the answer is therefore six or seven <span class=\"nw\"><span class='nw'>(Theorem 1.1)</span></span>.",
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
      "The question"
    ],
    [
      4,
      "Strategy"
    ],
    [
      5,
      "Making it measurable"
    ],
    [
      10,
      "Palettes"
    ],
    [
      13,
      "Barriers"
    ],
    [
      15,
      "Three cases"
    ]
  ],
  "scenes": [
    {
      "key": "history",
      "page": 1,
      "from": 319,
      "to": 619,
      "label": "The question",
      "location": "§1 · History",
      "title": "A question from 1950",
      "takeaway": "At least five and at most seven, until now.",
      "intro": "In 1950 Edward Nelson asked how many colors it takes to paint the plane so that no two points at distance exactly $1$ get the same color. This number is called $\\chi(\\mathbb R^2)$, the chromatic number of the plane. Nelson saw that three colors are not enough, and John Isbell that seven are [24]. Cut the plane into regular hexagons and repeat seven colors as follows [13].",
      "answer": "<p>For almost seventy years the answer could be anything from four to seven. Then in 2018 Aubrey de Grey constructed a finite set of points that cannot be colored with four colors. His corrected example has 1,581 points [5], and 509 points are now known to suffice [21]. So at least five colors are needed. Are five enough?</p>",
      "layout": "stack"
    },
    {
      "key": "theorem",
      "page": 1,
      "from": 620.6,
      "to": 280.5,
      "label": "The theorem",
      "location": "§1 · Theorem 1.1",
      "title": "Five colors are not enough",
      "takeaway": "No restriction at all is placed on the sets of points of one color.",
      "intro": "Call a coloring <i>proper</i> if any two points at distance $1$ have different colors.",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"t1.1\">Theorem 1.1</button><b class=\"lead\">.</b> The Euclidean plane has no proper five-coloring, even when arbitrary color classes are allowed. Consequently,</p><div class=\"show\">$$6\\le\\chi(\\mathbb R^2)\\le7.$$</div></div><p>The words “arbitrary color classes” are the heart of the matter. If the points of each color must form a Lebesgue measurable set, we can speak of areas and densities, and Falconer proved in 1981 that such colorings need at least five colors [8]. But measurability is a real restriction. Join two points when their difference is a unit vector with rational coordinates. Two colors suffice for this graph, yet each measurable coloring of it needs at least five [22].</p><p>The theorem also says something about finite sets. By a theorem of de Bruijn and Erdős, the plane has a proper five-coloring as soon as each of its finite subsets has one [4]. So some finite set of points already needs six colors. The proof does not produce one.</p>",
      "layout": "stack",
      "toPage": 2,
      "aside": {
        "after": "each measurable coloring of it needs at least five [22].",
        "ask": "Why are two colors enough?",
        "body": "A rational unit vector is $(a/c,\\,b/c)$ with $a^2+b^2=c^2$. In lowest terms $c$ is odd and exactly one of $a$ and $b$ is odd, as in $(3/5,\\,4/5)$. So every point that we can reach from the origin has coordinates with odd denominators, and each step changes the parity of the sum of its numerators over a common odd denominator. Color by this parity. Other starting points are treated in the same way."
      }
    },
    {
      "key": "weak",
      "page": 2,
      "from": 286.6,
      "to": 612,
      "label": "Two halves",
      "location": "§1 · Theorems 1.3 and 1.4",
      "title": "Tolerate a few bad pairs",
      "takeaway": "The theorem splits into a transfer and an obstruction.",
      "intro": "We first trade arbitrary colorings for measurable ones. The price is that we must tolerate exceptions. Call a measurable function $c:\\mathbb R^2\\to\\{1,\\ldots,k\\}$ a <i>weak measurable <span class='nw'>$k$-coloring</span></i> if, for almost every point $x$ and unit vector $u$,",
      "answer": "<div class=\"show\">$$c(x)\\ne c(x+u).$$</div><p>Here we measure $x$ by area and $u$ by arc length. Bad pairs may exist, but a random unit segment is bad with probability zero.</p><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"t1.3\">Theorem 1.3</button> <span class=\"name\">(Transfer of colorability)</span><b class=\"lead\">.</b> For every positive integer $k$, the plane has a proper <span class='nw'>$k$-coloring</span> if and only if it has a weak measurable <span class='nw'>$k$-coloring</span>.</p></div><p>This does not say that a wild coloring can be repaired. The proof builds a new coloring out of it. For the rational graph on the last slide there is no such transfer, so something special about the full plane must come in.</p><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"t1.4\">Theorem 1.4</button><b class=\"lead\">.</b> There is no weak measurable five-coloring of the Euclidean plane.</p></div><p>Together the two results prove Theorem 1.1. The first holds for any number of colors, while the second uses that there are five.</p>",
      "layout": "stack"
    },
    {
      "key": "strategy",
      "page": 3,
      "from": 145,
      "to": 674,
      "label": "Proof strategy",
      "location": "§1.1 · Overview",
      "title": "Proof strategy: tame the coloring, then corner it",
      "takeaway": "Average, look around from one point, find a cycle, and exclude it.",
      "intro": "Suppose that the plane has a proper five-coloring. We derive a contradiction in two stages.",
      "answer": "<p><span class=\"key\">First we make the coloring measurable.</span> We move and turn it at random, which gives a random coloring with perfect symmetry. Then we keep only the part that varies continuously when we move a little. The main difficulty is to show that nothing important is thrown away. This is a rigidity theorem about waves on the plane, and it takes up the next five slides.</p><p><span class=\"key\">Then we look for a point where the coloring breaks down.</span> Standing at a point $x$, we ask which colors appear at distance $1$ in each direction. It turns out that there are at most two. With five colors to place, this is so restrictive that some $x$ must be surrounded by a cycle of three, four or five colors. Consecutive colors of the cycle are separated by connected sets through $x$, and each of these clears two colors from a whole region.</p><p>What remains is a puzzle about directions $60^\\circ$ apart. Cycles of length five and four contradict themselves. A cycle of length three leaves a region with only three colors, and the seven points from the prelude fit inside.</p>",
      "layout": "stack",
      "toPage": 4
    },
    {
      "key": "average",
      "page": 5,
      "from": 630,
      "to": 476.5,
      "label": "Averaging",
      "location": "§2.1 · Definition 2.1",
      "title": "Average a wild coloring",
      "takeaway": "Averaging makes a wild coloring symmetric without losing a single constraint.",
      "intro": "Take a proper <span class='nw'>$k$-coloring</span> of the plane, as wild as it likes. Its color classes need not have an area, so we cannot average over the plane. But we can shrink the plane.",
      "answer": "<p>Let $F$ be the field of real algebraic numbers and $E:=F+iF$ the <span class='nw'><i>algebraic plane</i>.</span> This set is countable, still dense in the plane, and contains the square roots of all its elements. Let $K$ be the group of rotations about $0$ by unit complex numbers in $E$.</p><p>Now average the given coloring over larger and larger finite sets of translations by $E$ and rotations in $K$. This is possible because these groups are commutative. In the limit we obtain a random proper coloring of $E$ whose law does not change when we translate or rotate it.</p><p>Let $f_i$ be the indicator function of the event that $0$ has color $i$, and $T_zf_i$ that of the event that $z$ has color $i$. Write $\\langle\\cdot,\\cdot\\rangle$ for the expected value of a product. Two points at distance $1$ never share a color, so</p><div class=\"show pair\">$$\\langle f_i,\\,T_uf_i\\rangle=0$$$$\\text{for all }u\\in E\\text{ with }|u|=1.$$</div><p>We have gained symmetry, but the colors of $0$ and of a very near point $z$ may still have nothing to do with each other.</p>",
      "layout": "stack",
      "toPage": 6,
      "aside": {
        "after": "whose law does not change when we translate or rotate it.",
        "ask": "What does such an average look like?",
        "body": "Color the integers alternately red and blue and average over translations. The limit picks one of the two alternating colorings, each with probability $1/2$. No single outcome is invariant, but the law is, and every outcome is still proper. The probability that $0$ and $n$ are both red is $1/2$ for even $n$ and $0$ for odd $n$."
      }
    },
    {
      "key": "rigidity",
      "page": 6,
      "from": 483,
      "to": 697,
      "label": "Rigidity",
      "location": "§2.1 · Theorem 2.3",
      "title": "Throw away the part that is not continuous",
      "takeaway": "The discarded part has no correlations, by a rigidity theorem.",
      "intro": "Split $f_i=p_i+b_i$, where $p_i$ is the part that varies continuously, $T_zp_i\\to p_i$ in $L^2$ as $z\\to0$, and $b_i$ is orthogonal to all such functions. We would like to forget $b_i$. This is harmless if $\\langle b_i,T_zb_i\\rangle=0$ for all $z\\ne0$, because then $p_i$ inherits the rule $\\langle p_i,T_up_i\\rangle=0$ from $f_i$.",
      "answer": "<p>Correlations like these are Fourier coefficients. A <i>character</i> of $E$ is a map $d$ from $E$ to the unit circle with $d(z+z')=d(z)\\,d(z')$. All characters together form a compact group $D$, and there is a measure $\\lambda$ on $D$ with</p><div class=\"show pair\">$$\\langle b_i,T_zb_i\\rangle=\\int_D d(z)\\,d\\lambda(d)$$$$\\text{for all }z\\in E.$$</div><p>This $\\lambda$ is invariant under rotations, because $b_i$ is. And it gives no mass to the set $C$ of ordinary waves $d(z)=e^{i\\xi\\cdot z}$, because these make up the continuous part.</p><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"t2.3\">Theorem 2.3</button> <span class=\"name\">(Rigidity of wild character laws)</span><b class=\"lead\">.</b> Every <span class='nw'>$K$-invariant</span> probability measure $\\nu$ on $D$ with $\\nu(C)=0$ is Haar measure.</p></div><p>Haar measure is the uniform distribution on $D$, and its Fourier coefficients vanish at every $z\\ne0$. That is exactly what we want for $b_i$. So the theorem is all we need, and we now sketch its proof.</p>",
      "layout": "stack",
      "aside": {
        "after": "because these make up the continuous part.",
        "ask": "What does a discontinuous character look like?",
        "body": "On the numbers $a+b\\sqrt2$ with $a,b\\in\\mathbb Q$, put $d(a+b\\sqrt2):=e^{ib}$. The powers of $\\sqrt2-1$ are $\\sqrt2-1$, $3-2\\sqrt2$, $5\\sqrt2-7$ and so on. They tend to $0$, but $b$ runs through $1,-2,5,-12,\\ldots$, so $d$ does not tend to $1$."
      }
    },
    {
      "key": "radius",
      "page": 18,
      "from": 419,
      "to": 505.5,
      "label": "Two sums",
      "location": "§3.3 · Lemma 3.3",
      "title": "Write one length in two ways",
      "takeaway": "One identity between lengths gives an inequality for the Fourier coefficients.",
      "intro": "Let $\\nu$ be as in Theorem 2.3. We must show that its Fourier coefficients vanish at every $z\\ne0$. Instead of these we study a larger quantity that is easier to handle,",
      "answer": "<div class=\"show\">$$m(z):=\\big\\|\\,\\mathbb E\\big(d(z)\\mid Y\\big)\\big\\|_2^2.$$</div><p>Here $d$ is a random character with law $\\nu$, and $Y$ is some partial information about $d$. Ergodic theory lets us choose $Y$ so that, once it is known, the values of $d$ in different rotated directions are independent on average [10, 33]. By symmetry $m(z)$ depends only on $|z|$. The hardest lemma of this part <span class='nw'>(Lemma 2.7)</span> says that $m$ is again the Fourier transform of a measure that gives no mass to $C$. Therefore $m$ averages to zero along every line.</p><p>Now comes the trick. Take lengths $A,B>0$ in $F$ and put $L:=\\sqrt{AB}$. For every rotation $u\\in K$</p><div class=\"show\">$$|A-Bu^2|=|-L+(A-B)\\,u+L\\,u^2|.$$</div><p>Evaluate $m$ at both lengths and average over $u$. On the left the two terms become independent, and the average is $m(A)\\,m(B)$. On the right there are three independent terms. Dropping the outer two can only increase the result. Hence</p><div class=\"show\">$$m(A)\\,m(B)\\le m(|A-B|).$$</div><p>The square root $L$ lies in $F$, but it is usually not rational. So this step is not available for the rational graph.</p>",
      "layout": "stack",
      "toPage": 19,
      "aside": {
        "after": "average over $u$.",
        "ask": "Is this identity right?",
        "body": "Try $A=4$, $B=1$ and $u=i$. Then $L=2$. The left side is $|4+1|=5$, and the right side is $|-2+3i-2|=|-4+3i|=5$. In general both squares are equal to $(A-B)^2+4AB\\,(\\mathrm{Im}\\,u)^2$."
      }
    },
    {
      "key": "spread",
      "page": 19,
      "from": 514,
      "to": 330,
      "label": "Spreading",
      "location": "§3.4–3.5 · Proof of Theorem 2.3",
      "title": "One positive value would spread",
      "takeaway": "If m were positive at one radius, it would be bounded below on an interval.",
      "intro": "Suppose that $m(r)>0$ for some $r>0$. We shall see that $m$ is then bounded below on a whole interval $(0,\\varepsilon)$. This is impossible, since $m$ averages to zero along every line.",
      "answer": "<p>Put $w:=-\\log m$ and think of $w(A)$ as the cost of the length $A$. The last inequality says that two lengths give us their difference, and the costs add up:</p><div class=\"show\">$$w(|A-B|)\\le w(A)+w(B).$$</div><p>We first find many cheap lengths. For $u\\in K$ the sum $ru+r\\bar u$ has length $2r\\,|\\mathrm{Re}\\,u|$. Averaging over $u$ as before, we see that the mean of $m$ at these lengths is $m(r)^2>0$. So for some $H$ the lengths of cost at most $H$ come from so many $u$ that finitely many rotated copies of this set cover $K$.</p><p>Next we combine them. A pigeonhole argument in a number field gives, for every $v\\in K$, finitely many $k\\in K$ such that the lengths $2r\\,|\\mathrm{Re}(kv)|$ are cheap, and integers with</p><div class=\"show pair\">$$D=\\sum_k a_k\\,k,$$$$\\text{hence}\\quad 2rD\\,\\mathrm{Re}\\,v=\\sum_k a_k\\cdot2r\\,\\mathrm{Re}(kv).$$</div><p>The integer $D$ and a bound for $\\sum|a_k|$ do not depend on $v$. As $v$ varies, the left side runs through all short lengths, hence each of them now costs at most a fixed amount. So $m$ is bounded below on an interval, a contradiction. Thus $m(r)=0$ for all $r>0$, which proves Theorem 2.3.<span class=\"qed\">$\\square$</span></p>",
      "layout": "stack",
      "toPage": 22,
      "aside": {
        "after": "hence each of them now costs at most a fixed amount.",
        "ask": "Can differences produce a sum?",
        "body": "Yes, below a cheap length that we already have. From $12$, $2$ and $3$ we get $12-2=10$, then $10-3=7$, and finally $12-7=5=2+3$. The cost is at most $2w(12)+w(2)+w(3)$."
      }
    },
    {
      "key": "back",
      "page": 24,
      "from": 160,
      "to": 231,
      "label": "Transfer",
      "location": "§4 · Proof of Theorem 1.3",
      "title": "Back to the whole plane",
      "takeaway": "One random sample of the continuous part is a weak measurable coloring.",
      "intro": "We return to $f_i=p_i+b_i$. By rigidity the parts $b_i$ have no correlations, so $\\langle p_i,T_up_i\\rangle=0$ for every algebraic unit vector $u$. Since $p_i$ varies continuously, the same now holds for all unit vectors $u$ in the plane.",
      "answer": "<p>But what is $p_i$? It need not be an indicator function. Fortunately it is an average of one: the functions that vary continuously are exactly those that depend on certain partial information about the random coloring. So $p_i$ is the average of $f_i$ given this information, its conditional expectation <span class='nw'>(Lemma 4.1).</span> Averages keep signs and sums:</p><div class=\"show\">$$p_i\\ge0,\\qquad p_1+\\cdots+p_k=1.$$</div><p>Now draw one random sample. The translates $T_xp_i$ with $x\\in\\mathbb R^2$ become measurable functions $H_i(x)\\ge0$ on the plane with sum $1$, and $H_i(x)\\,H_i(x+u)=0$ for almost all $x$ and $u$. Give $x$ the first color $i$ with $H_i(x)>0$. This is a weak measurable <span class='nw'>$k$-coloring</span>.</p><p>For the converse, call a point <i>typical</i> if the small disks around it consist almost entirely of its own color. Almost every point is typical, and two typical points at distance $1$ never share a color <span class='nw'>(Lemma 4.3),</span> since otherwise many pairs near them would be bad. Any finite set can be moved so that all its points are typical. So every finite set has a proper <span class='nw'>$k$-coloring</span>, and by compactness the plane has one, too. This proves Theorem 1.3.<span class=\"qed\">$\\square$</span></p>",
      "layout": "stack",
      "toPage": 26
    },
    {
      "key": "palettes",
      "page": 26,
      "from": 245,
      "to": 684,
      "label": "Palettes",
      "location": "§5.1–5.2 · Lemma 5.2",
      "title": "Look around from one point",
      "takeaway": "A color seen in direction e cannot appear one more step away.",
      "intro": "From now on we assume that there is a weak measurable five-coloring, and look for a contradiction. Its color classes may be very ragged, so we do not study their boundaries. Instead we stand at a point $x$ and ask which colors appear at distance $1$ in the direction of a unit vector $e$.",
      "answer": "<p>The color of the single point $x+e$ says little. So we take circles whose centers tend to $x$ and whose radii tend to $1$, and note which colors keep a positive share near direction $e$ in the limit. These colors form the <i>palette</i> $P_x(e)$. Like everything here, it is defined up to sets of measure zero.</p><p>The point $x+e+v$ is at distance $1$ from both $x+e$ and $x+v$. So it must avoid all colors seen there, and for almost all unit vectors $e$ and $v$</p><div class=\"show\">$$c(x+e+v)\\notin P_x(e)\\cup P_x(v).$$</div><p>This rule <span class='nw'>(Lemma 5.2)</span> will do most of the work. In the same way, two points on the circle that are $60^\\circ$ apart form an equilateral triangle with $x$, so they are at distance $1$ from each other. With $R$ for the rotation by $60^\\circ$,</p><div class=\"show pair\">$$P_x(e)\\cap P_x(Re)=\\varnothing$$$$\\text{for almost all }e.$$</div><p>So palettes are disjoint whenever we turn by $60^\\circ$. How large can they be?</p>",
      "layout": "stack",
      "toPage": 29
    },
    {
      "key": "two",
      "page": 30,
      "from": 74,
      "to": 296,
      "label": "At most two",
      "location": "§5.3–5.4 · Proposition 5.6",
      "title": "At most two colors in each direction",
      "takeaway": "Three colors in one direction would crowd too many special points on a circle.",
      "intro": "Only very small palettes are possible.",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"p5.6\">Proposition 5.6</button> <span class=\"name\">(Palette cardinality)</span><b class=\"lead\">.</b> For every point $x$, the palette $P_x(e)$ contains one or two colors for almost every direction $e$.</p></div><p><i>Proof idea.</i> Suppose that $P_x(e)$ contains colors $1,2,3$ for a set of directions of positive measure. Take such an $e$ and put $y:=x+e$. By the rule, the circle of radius $1$ around $y$ shows only colors $4$ and $5$, and by the $60^\\circ$ rule these two must swap with every turn by $60^\\circ$. Call $y$ <i>binary</i> for the pair $\\{4,5\\}$ if each palette at $y$ contains one of these colors.</p><p>So we have infinitely many binary points for one pair, all on the same circle around $x$. This is too crowded, because distinct binary points for one pair are always at least a fixed distance apart <span class='nw'>(Lemma 5.5).</span><span class=\"qed\">$\\square$</span></p><p>Why do binary points keep their distance? Suppose that $y$ and $y'$ are very close. Comparing their circles, we find six maps of the circle that preserve the pattern of $4$ and $5$ around $y$. Each of them moves points only slightly. But at every point one of the six stretches, and one moves to the right. Take a tiny arc that has almost only color $4$. Stretching enlarges it to an arc of fixed length, and moving it to the right then pushes it around the whole circle. So color $4$ is everywhere, although it should give way to $5$ after $60^\\circ$.</p>",
      "layout": "stack",
      "toPage": 34
    },
    {
      "key": "cycles",
      "page": 34,
      "from": 317,
      "to": 349,
      "label": "Changes of color",
      "location": "§6 · Theorem 6.5",
      "title": "Where colors meet",
      "takeaway": "Points where the changes of color form a cycle are rare.",
      "intro": "Next we record which colors border on each other near a point $x$. Draw a graph $\\Gamma_x$ with the five colors as vertices. Join $i$ and $j$ if in every disk $B$ around $x$, for suitable shifts $h\\to0$, the area of the points $q\\in B$ where $q$ and $q+h$ have the colors $i$ and $j$, in either order, is at least a constant times $|h|$.",
      "answer": "<p>If a smooth curve through $x$ separates colors $i$ and $j$, this is the case. But we do not assume that there are any curves.</p><p>An edge restricts the palettes. Where $q$ has color $i$ and $q+h$ has color $j$, the unit circle around $q$ avoids $i$, and the one around $q+h$ avoids $j$. The share of a color on a circle hardly changes under such a small shift. So for suitable $q$ both colors almost disappear, and in the limit <span class='nw'>(Lemma 6.2)</span></p><div class=\"show pair\">$$ij\\in\\Gamma_x\\ \\Longrightarrow\\ P_x(e)\\not\\subset\\{i,j\\}$$$$\\text{for almost all }e.$$</div><div class=\"statement\"><p><button class=\"cite lead\" data-result=\"t6.5\">Theorem 6.5</button> <span class=\"name\">(Local finiteness of cyclic centers)</span><b class=\"lead\">.</b> The points $x$ for which $\\Gamma_x$ contains a cycle form a closed set, and every bounded region contains only finitely many of them.</p></div><p>For a triangle on colors $1,2,3$ this is quick. A palette has at most two colors and does not lie in $\\{1,2\\}$, $\\{2,3\\}$ or $\\{1,3\\}$. So it contains $4$ or $5$, and $x$ is binary. We already know that binary points keep their distance. Cycles of length four and five need a longer analysis of the same kind, which we leave to the paper.</p>",
      "layout": "stack",
      "toPage": 42
    },
    {
      "key": "barrier",
      "page": 42,
      "from": 370,
      "to": 536,
      "label": "Barriers",
      "location": "§7 · Proposition 7.1",
      "title": "A barrier clears two colors",
      "takeaway": "A connected set that separates two colors removes both from a region.",
      "intro": "Suppose that colors $i$ and $j$ mix all along a connected set $K$. If some points of $K$ are closer to $z$ than $1$ and others are farther away, then some point of $K$ is at distance exactly $1$ from $z$. So $z$ can have neither color. The set $K$ acts as a barrier, and it clears both colors from the open region $\\Delta(K)$ of all such $z$.",
      "answer": "<div class=\"statement\"><p><button class=\"cite lead\" data-result=\"p7.1\">Proposition 7.1</button> <span class=\"name\">(A cycle of barriers)</span><b class=\"lead\">.</b> There are a point $x$, a cycle of $\\ell\\in\\{3,4,5\\}$ distinct colors $i_0,\\ldots,i_{\\ell-1}$, and for each $j$ a compact connected set $K_j$ that contains $x$ and reaches a fixed circle around $x$, such that the colors $i_j$ and $i_{j+1}$ do not occur in $\\Delta(K_j)$, up to area zero.</p></div><p>Here $i_\\ell:=i_0$. This is a lot of information around one point, and it will lead to the contradiction. But why should such a cycle exist?</p>",
      "layout": "stack",
      "toPage": 43
    },
    {
      "key": "loop",
      "page": 43,
      "from": 541,
      "to": 114,
      "label": "Existence",
      "location": "§7.1–7.5 · Proof of Proposition 7.1",
      "title": "Why there must be a cycle",
      "takeaway": "Without a cycle, a square would map to a graph without being torn.",
      "intro": "Let $G$ be the graph with the five colors as vertices and an edge between any two of them. We shall turn the coloring into a continuous map from a square to $G$.",
      "answer": "<p>Replace the color at $z$ by the shares of the five colors in a tiny disk around $z$, drop all shares below a small threshold, and rescale so that the sum is $1$. Colors that are not joined in $\\Gamma_x$ hardly mix near $x$. So outside a few small disks, at most two shares are positive at a time. This is a point of $G$: a vertex for one color, or a point on the edge $ij$ for a mixture of $i$ and $j$.</p><p>We can also extend the map over most of the small disks. Where $\\Gamma_x$ has no cycle, it maps the boundary of the disk to a tree, and in a tree every loop can be contracted. Only the finitely many points of Theorem 6.5 are left.</p><p><span class='key'>Could we fill these holes as well?</span> Then a whole square of side $10$ would map to $G$. Consider the connected regions where a given color has a positive share. At most two of them overlap at any point. Their diameter is at most slightly more than $1$, since longer regions would clear their own color by the barrier argument. But a square of side $10$ cannot be covered by such small open sets without three of them meeting <span class='nw'>(Lemma 7.5).</span></p><p>So around some hole $x$ the loop in $G$ cannot be contracted, and it must run through a cycle of colors. Take an edge $ij$ of this cycle. The points that map to its midpoint contain a connected set from the hole to a fixed circle around $x$, and both colors have a positive share along it. As the disks shrink to points, these sets converge to the barriers $K_j$.<span class=\"qed\">$\\square$</span></p>",
      "layout": "stack",
      "toPage": 51
    },
    {
      "key": "five",
      "page": 51,
      "from": 135,
      "to": 557,
      "label": "Length five",
      "location": "§8.1–8.2 · Proposition 8.2",
      "title": "Five barriers contradict each other",
      "takeaway": "Each turn by 60° changes the palette by one step, and six steps do not close up.",
      "intro": "We now have a point $x$, a cycle of $\\ell$ colors, and a barrier for each pair of neighboring colors. We exclude $\\ell=5$, then $4$, then $3$. Suppose that barrier $j$ leaves $x$ in direction $v_j$. As in the last figure, it clears its two colors just outside the unit circle where $e\\cdot v_j>0$, and just inside where $e\\cdot v_j<0$. Give it the sign $+$ or $-$ accordingly.",
      "answer": "<p>In every direction some color must survive outside, and some color inside. The palette contains a survivor from each side <span class='nw'>(Lemma 8.1).</span> For $\\ell=5$ a color survives inside if both its barriers have sign $+$, and outside if both have sign $-$. So there are two neighboring plus signs and two neighboring minus signs. Up to symmetry this leaves only</p><div class=\"show\">$$0\\overset{+}{\\rule[.24em]{1.7em}{.04em}}1\\overset{+}{\\rule[.24em]{1.7em}{.04em}}2\\overset{-}{\\rule[.24em]{1.7em}{.04em}}3\\overset{-}{\\rule[.24em]{1.7em}{.04em}}4\\overset{-}{\\rule[.24em]{1.7em}{.04em}}0.$$</div><p>Color $1$ survives inside, and $3$ and $4$ survive outside. A palette has at most two colors, so it is $\\{1,3\\}$ or $\\{4,1\\}$. Write $D_i:=\\{i,i+2\\}$, with indices modulo $5$. These are $D_1$ and $D_4$, whose indices differ by $2$. In the opposite direction all signs change, which leaves the same two options.</p><p>Now turn by $60^\\circ$ six times. Consecutive palettes are disjoint, and $D_a$ and $D_b$ are disjoint only if $b=a\\pm1$. So each turn changes the index by $\\pm1$. After three turns we look in the opposite direction, where the index has changed by $0$ or $\\pm2$ modulo $5$. Three steps $\\pm1$ add up to $\\pm1$ or $\\pm3$, so all three must be equal. Then all six steps are equal. Their sum is $\\pm6$, but after a full turn it should be $0$ modulo $5$, a contradiction.<span class=\"qed\">$\\square$</span></p>",
      "layout": "stack",
      "toPage": 52
    },
    {
      "key": "four",
      "page": 52,
      "from": 570,
      "to": 615,
      "label": "Length four",
      "location": "§8.3 · Proposition 8.5",
      "title": "Four barriers fail by parity",
      "takeaway": "A parity that cannot jump is reversed by a turn of 60°.",
      "intro": "Let the cycle be $0,1,2,3$ and let $X$ be the fifth color. If $X$ is not in the palette, then as before two neighboring barriers have sign $+$ and the other two have sign $-$. The palette is $U:=\\{0,2\\}$ or $V:=\\{1,3\\}$, and it is the same in the opposite direction.",
      "answer": "<p>Write down what we see in six directions $60^\\circ$ apart: $X$ if the palette contains $X$, and otherwise $U$ or $V$. Neighboring letters differ. If there were no $X$, the word would be $UVUVUV$. But then opposite letters would differ, and they should agree. So $X$ occurs, and one can show that it occurs only at even places or only at odd places <span class='nw'>(Lemma 8.3).</span></p><p>Turning by $60^\\circ$ exchanges even and odd. So if we turn slowly, the parity must jump somewhere. The rules also hold between two words that are very close together, and they force the words before and after the jump to be</p><div class=\"show\">$$X\\,U\\,X\\,U\\,X\\,U\\quad\\longrightarrow\\quad V\\,X\\,V\\,X\\,V\\,X,$$</div><p>or the same with $U$ and $V$ exchanged. Thus both $U$ and $V$ are seen in three directions $120^\\circ$ apart. Since opposite directions agree, we may treat them as one. This turns each triple into three directions $60^\\circ$ apart on a half circle.</p><p>On the other hand, the four barriers leave $x$ along only two lines <span class='nw'>(Lemma 8.4).</span> So $U$ is possible only on one arc of the half circle and $V$ only on the rest. One of the two arcs measures at most $90^\\circ$. But three directions $60^\\circ$ apart do not fit into less than $120^\\circ$, a contradiction.<span class=\"qed\">$\\square$</span></p>",
      "layout": "stack",
      "toPage": 54
    },
    {
      "key": "sectors",
      "page": 54,
      "from": 632.5,
      "to": 726,
      "label": "Length three",
      "location": "§8.4–8.5 · Lemma 8.8",
      "title": "Three barriers leave six sectors",
      "takeaway": "Two colors alternate around the circle, and a whole region loses both.",
      "intro": "The cycle is now $1,2,3$, and two colors $X$ and $Y$ are left over. In every direction two of the three signs agree, and these two barriers clear all of $1,2,3$ on one side of the unit circle. So there is a thin strip with only $X$ and $Y$. Each palette therefore contains one of them, and they swap with every turn by $60^\\circ$. Two colors cannot mix inside such a strip, so there are exactly six sectors <span class='nw'>(Lemma 8.7).</span>",
      "answer": "<p>The rule from before, $c(x+e+v)\\notin P_x(e)\\cup P_x(v)$, now has a strong consequence. If $e$ and $v$ point into sectors of different colors, then neither $X$ nor $Y$ occurs near $x+e+v$. Only the colors of the cycle are left there. This is the shaded region.</p>",
      "layout": "stack",
      "toPage": 56,
      "aside": {
        "after": "This is the shaded region.",
        "ask": "Is there a quick test for the region?",
        "body": "Count the six corners between the sectors that are closer to $z$ than $1$. They are the corners on the arc from $e$ to $v$, and at each of them the color changes. So $z$ is shaded if this number is odd."
      }
    },
    {
      "key": "spindle",
      "page": 57,
      "from": 112,
      "to": 339,
      "label": "Seven points",
      "location": "§8.5 · Proposition 8.10",
      "title": "Seven points end the argument",
      "takeaway": "The Moser spindle fits into a region with three colors.",
      "intro": "In the shaded region only three colors are left. So it is enough to find a finite set of points there that cannot be colored with three colors. Leo and William Moser found one in 1961 [19]. It consists of $0$, $A$, $B$, $T$ and the rotated points $uA$, $uB$, $uT$, where",
      "answer": "<div class=\"show pair\">$$A=\\tfrac{\\sqrt3+i}2,$$$$B=\\tfrac{\\sqrt3-i}2,$$$$T=\\sqrt3,$$$$u=\\tfrac{5+i\\sqrt{11}}6.$$</div><p>The triangles $0AB$ and $TAB$ have sides of length $1$. With three colors, $0$ and $T$ must both take the color that $A$ and $B$ leave over. Since $|u|=1$, the same holds for $0$ and $uT$. So $T$ and $uT$ have the same color. But $|T-uT|=\\sqrt3\\,|1-u|=1$.</p><p>Turn and shift the seven points by</p><div class=\"show\">$$g\\ \\longmapsto\\ \\tfrac{35+12i}{37}\\Big(g+\\tfrac{-290+149i}{250}\\Big).$$</div><p>Then they all lie strictly inside the shaded region, as in the prelude. The paper checks this with rational arithmetic <span class='nw'>(Lemma 8.9).</span> The region is open, so we may move the points a little more until all of them are typical and have colors $1,2,3$. Typical points at distance $1$ have different colors, so this is a proper three-coloring of the seven points. That is impossible, which excludes the last case.<span class=\"qed\">$\\square$</span></p><p><span class='key'>So there is no weak measurable five-coloring, and by the transfer no proper one.</span> Averaging tamed the coloring, small palettes forced a cycle around one point, and all three lengths failed. The plane needs six or seven colors. Which of the two it is remains open.</p>",
      "layout": "stack",
      "toPage": 58
    }
  ],
  "results": [
    {
      "id": "t1.1",
      "label": "Theorem 1.1",
      "name": "Five colors fail",
      "page": 2,
      "from": 190,
      "to": 233,
      "formal": "The Euclidean plane has no proper five-coloring, even when arbitrary color classes are allowed. Consequently,\n@6\\le\\chi(\\mathbb R^2)\\le7.",
      "plain": "At least six colors are needed, and seven are enough.",
      "uses": [
        "t1.3",
        "t1.4"
      ]
    },
    {
      "id": "d1.2",
      "label": "Definition 1.2",
      "name": "Weak measurable coloring",
      "page": 2,
      "from": 284,
      "to": 407,
      "formal": "A weak measurable $k$-coloring is a Lebesgue measurable function $c:\\mathbb R^2\\to\\{1,\\ldots,k\\}$ with classes $A_i$ such that, for every $R>0$,\n@\\sum_{i=1}^k\\int_{B(0,R)}\\int_{S^1}\\mathbf 1_{A_i}(x)\\,\\mathbf 1_{A_i}(x+u)\\,d\\sigma(u)\\,dx=0.",
      "plain": "A measurable coloring in which a random unit segment has ends of the same color with probability zero."
    },
    {
      "id": "t1.3",
      "label": "Theorem 1.3",
      "name": "Transfer of colorability",
      "page": 2,
      "from": 479,
      "to": 553,
      "formal": "For every positive integer $k$, in ZFC, a proper $k$-coloring of $\\mathbb R^2$ exists if and only if a weak measurable $k$-coloring of $\\mathbb R^2$ exists.",
      "plain": "To decide whether k colors suffice, we may look at measurable colorings with negligible exceptions.",
      "uses": [
        "p4.2",
        "l4.3"
      ],
      "terms": [
        "d1.2"
      ]
    },
    {
      "id": "t1.4",
      "label": "Theorem 1.4",
      "name": "No weak five-coloring",
      "page": 2,
      "from": 562,
      "to": 577,
      "formal": "There is no weak measurable five-coloring of the Euclidean plane.",
      "plain": "The geometric half of the proof.",
      "uses": [
        "p7.1",
        "p8.2",
        "p8.5",
        "p8.10"
      ],
      "terms": [
        "d1.2"
      ]
    },
    {
      "id": "c1.5",
      "label": "Corollary 1.5",
      "name": "Positive five-color badness",
      "page": 5,
      "from": 294,
      "to": 483,
      "formal": "There is a constant $\\delta>0$ with the following properties. (i) For every coloring $c:\\mathbb R^2\\to\\{1,\\ldots,5\\}$ and every normalized finitely additive left-invariant measure $\\mu$ on all subsets of the isometry group $E(2)$, $\\mu(\\{T:c(T^{-1}0)=c(T^{-1}1)\\})\\ge\\delta$. (ii) If $c$ is a Lebesgue measurable five-coloring with two linearly independent periods, then $\\mathbb P(c(A)=c(A+U))\\ge\\delta$ for $A$ uniform in a fundamental parallelogram and $U$ an independent uniform unit direction. For any Lebesgue measurable five-coloring, if the frequencies $\\mathbb P(c(A_R)=c(A_R+U)\\mid A_R+U\\in[-R,R]^2)$ converge as $R\\to\\infty$, where $A_R$ is uniform in $[-R,R]^2$ and independent of $U$, then their limit is at least $\\delta$.",
      "plain": "Every five-coloring gives the same color to the ends of at least a fixed share of all unit segments. The proof does not compute this share.",
      "uses": [
        "t1.1"
      ]
    },
    {
      "id": "d2.1",
      "label": "Definition 2.1",
      "name": "Algebraic plane and waves",
      "page": 6,
      "from": 93,
      "to": 324,
      "formal": "Put $F:=\\overline{\\mathbb Q}\\cap\\mathbb R$, $E:=F(i)$ and $K:=\\{u\\in E:u\\bar u=1\\}$. Let $D$ be the compact group of characters of the discrete additive group $E$, with $(ad)(z):=d(az)$, and let\n@C:=j(\\mathbb R^2),\\qquad j(\\xi)(z):=\\exp(i\\xi\\cdot z).",
      "plain": "E is the plane of algebraic points, K its rotations, D all its characters, and C the ordinary continuous waves."
    },
    {
      "id": "d2.2",
      "label": "Definition 2.2",
      "name": "Wild law",
      "page": 6,
      "from": 481,
      "to": 546,
      "formal": "A $K$-invariant Borel probability measure $\\nu$ on $D$ is called wild if $\\nu(C)=0$. Its Fourier coefficients are $f_\\nu(z)=\\int_D\\psi_z(d)\\,d\\nu(d)$ for $z\\in E$, where $\\psi_z(d)=d(z)$.",
      "plain": "A rotation-invariant random character that is almost never an ordinary wave.",
      "terms": [
        "d2.1"
      ]
    },
    {
      "id": "t2.3",
      "label": "Theorem 2.3",
      "name": "Wild laws are uniform",
      "page": 6,
      "from": 552.5,
      "to": 606,
      "formal": "Every $K$-invariant probability measure $\\nu$ on $D$ with $\\nu(C)=0$ is Haar measure.",
      "plain": "A rotation-invariant law that avoids all ordinary waves is uniform, so all its correlations vanish.",
      "uses": [
        "l2.5",
        "l2.7",
        "l3.1",
        "l3.3",
        "l3.4",
        "l3.5"
      ],
      "terms": [
        "d2.1",
        "d2.2"
      ]
    },
    {
      "id": "l2.4",
      "label": "Lemma 2.4",
      "name": "Null events",
      "page": 7,
      "from": 177,
      "to": 254,
      "formal": "Let $\\nu$ be wild. Then every coset of $C$ has $\\nu$-measure zero, and the law of the difference of two independent $\\nu$-samples gives $C$ measure zero. Moreover, for each $a\\in E\\setminus\\{0\\}$, the event that $t\\mapsto d(at)$ is continuous on $F$ in its usual topology is Borel and has $\\nu$-measure zero.",
      "plain": "A wild random character is almost surely discontinuous along every given line.",
      "terms": [
        "d2.1",
        "d2.2"
      ]
    },
    {
      "id": "l2.5",
      "label": "Lemma 2.5",
      "name": "Vanishing line average",
      "page": 8,
      "from": 221,
      "to": 257,
      "formal": "If $\\nu$ is wild, then\n@I\\big(\\phi(t)f_\\nu(at)\\big)=0\\qquad(a\\in E\\setminus\\{0\\},\\ \\phi\\in C_c(\\mathbb R)),\nwhere $I$ is a translation-invariant integral defined on all bounded functions on $F$ with bounded support.",
      "plain": "The Fourier coefficients of a wild law average to zero along every line.",
      "uses": [
        "l2.4"
      ],
      "terms": [
        "d2.2"
      ]
    },
    {
      "id": "l2.6",
      "label": "Lemma 2.6",
      "name": "An equivariant center",
      "page": 9,
      "from": 142,
      "to": 234,
      "formal": "For every Borel probability measure $\\lambda$ on $\\mathbb R^2$, the function\n@J_\\lambda(s)=\\int_{\\mathbb R^2}\\Big(\\sqrt{1+|s-t|^2}-\\sqrt{1+|t|^2}\\Big)\\,d\\lambda(t)\nhas a unique minimizer $L(\\lambda)$. The map $\\lambda\\mapsto L(\\lambda)$ is Borel, and it is equivariant under translations and orthogonal maps.",
      "plain": "Every probability measure on the plane has a canonical center, even without finite moments."
    },
    {
      "id": "l2.7",
      "label": "Lemma 2.7",
      "name": "Relative singularity",
      "page": 10,
      "from": 207,
      "to": 291,
      "formal": "Let $X$ be an ergodic standard probability-preserving $K$-system and $d:X\\to D$ an equivariant measurable map with wild law. For every countable tower of factors with the approximation property (2.6), and every factor $Y$ in that tower, the law $\\nu_Y$ of $d(x)-d(x')$ for two conditionally independent samples of $X$ over $Y$ satisfies $\\nu_Y(C)=0$.",
      "plain": "Wildness survives when we compare two samples that share the partial information Y.",
      "uses": [
        "l2.4",
        "l2.5",
        "l2.6"
      ],
      "terms": [
        "d2.2"
      ]
    },
    {
      "id": "l3.1",
      "label": "Lemma 3.1",
      "name": "Compact tower",
      "page": 14,
      "from": 529.5,
      "to": 624,
      "formal": "Let $X$ be an ergodic standard probability-preserving $K$-system. There is a countable increasing tower of factors that starts with the trivial factor, takes generated factors at limit stages, satisfies (2.6) at every successor stage, and ends with a factor $Y$ for which $X\\times_YX$ is ergodic.",
      "plain": "Partial information Y can be built step by step until what remains is as independent as possible."
    },
    {
      "id": "l3.2",
      "label": "Lemma 3.2",
      "name": "Multiple averages",
      "page": 16,
      "from": 396,
      "to": 534,
      "formal": "Suppose that $X$ is an ergodic standard probability-preserving $K$-system, $Y$ an invariant factor and $X\\times_YX$ ergodic. Let $P=\\mathbb E(\\,\\cdot\\mid Y)$. For pairwise distinct integers $n_1,\\ldots,n_l$ and bounded functions $v_1,\\ldots,v_l$ on $X$,\n@\\mathrm{Avg}_{u\\in\\Phi_N}\\Big\\|P\\Big(\\prod_jU_{u^{n_j}}v_j\\Big)-\\prod_jU_{u^{n_j}}Pv_j\\Big\\|_2^2\\to0\nalong every Følner sequence $(\\Phi_N)$ in $K$.",
      "plain": "Once Y is known, functions rotated by different powers of u are independent on average over u."
    },
    {
      "id": "l3.3",
      "label": "Lemma 3.3",
      "name": "Radial identities",
      "page": 18,
      "from": 634.5,
      "to": 728,
      "formal": "For $w(r)=-\\log m(r)\\in[0,\\infty]$ one has $w(|A-B|)\\le w(A)+w(B)$ for all $A,B\\in F_{\\ge0}$. For every $r\\in F$ with $r>0$ and every Følner sequence in $K$,\n@\\mathrm{Avg}_{u\\in\\Phi_N}\\,m(2r|\\mathrm{Re}\\,u|)\\to m(r)^2.",
      "plain": "From two lengths we get their difference, and the costs add up. Lengths of sums of two opposite rotations are cheap on average.",
      "uses": [
        "l3.2"
      ]
    },
    {
      "id": "l3.4",
      "label": "Lemma 3.4",
      "name": "General position",
      "page": 19,
      "from": 623.5,
      "to": 667,
      "formal": "Let $N_0\\subset F$ be a number field, $N=N_0(i)$ and $d_0=[N:\\mathbb Q]$. There are arbitrarily large finite sets $S\\subset K\\cap N$ such that every $d_0$ distinct elements of $S$ form a $\\mathbb Q$-basis of $N$.",
      "plain": "There are many unit vectors of which any few are linearly independent over the rationals."
    },
    {
      "id": "l3.5",
      "label": "Lemma 3.5",
      "name": "Addition under a cap",
      "page": 20,
      "from": 346.5,
      "to": 446,
      "formal": "Let $w:F_{\\ge0}\\to[0,\\infty]$ satisfy $w(0)=0$ and $w(|A-B|)\\le w(A)+w(B)$. Let $p_1,\\ldots,p_q\\in F_{\\ge0}$ with $p=\\max_jp_j>0$ and $w(p_j)\\le H<\\infty$. If $z=\\sum_ja_jp_j\\in[0,p)$ with $a_j\\in\\mathbb Z$ and $\\sum_j|a_j|\\le M$, then $w(z)\\le4MH$.",
      "plain": "Integer combinations of cheap lengths are cheap, as long as the result is below the largest of them."
    },
    {
      "id": "l4.1",
      "label": "Lemma 4.1",
      "name": "The continuous part",
      "page": 22,
      "from": 575,
      "to": 725,
      "formal": "Let a standard probability space carry a measure-preserving action of $E$ with Koopman operators $T_z$. The space of all $v\\in L^2$ with $\\|T_zv-v\\|_2\\to0$ as $z\\to0$ is $L^2$ of a factor, and it is the spectral subspace on $C$. On it the operators extend to a strongly continuous unitary representation $T_x$, $x\\in\\mathbb R^2$, which preserves the positive cone and the constant one. If the system also has rotations $V_u$ with $V_uT_zV_u^{-1}=T_{uz}$, then the space and its orthogonal projection are rotation invariant.",
      "plain": "Keeping the continuous part of a function means averaging it, so signs and sums survive.",
      "terms": [
        "d2.1"
      ]
    },
    {
      "id": "p4.2",
      "label": "Proposition 4.2",
      "name": "From proper to weak",
      "page": 24,
      "from": 158,
      "to": 186,
      "formal": "Let $k$ be a positive integer. If the plane admits an unrestricted proper $k$-coloring, then it admits a weak measurable $k$-coloring.",
      "plain": "The harder half of the transfer.",
      "uses": [
        "l4.1",
        "t2.3"
      ],
      "terms": [
        "d1.2"
      ]
    },
    {
      "id": "l4.3",
      "label": "Lemma 4.3",
      "name": "Density-point properness",
      "page": 25,
      "from": 492.5,
      "to": 534.5,
      "formal": "In a weak measurable $k$-coloring with classes $A_1,\\ldots,A_k$, the full-density-point set of each $A_i$ contains no unit pair. These density-point sets are disjoint and their union is conull.",
      "plain": "Typical points at distance 1 always have different colors, without exceptions.",
      "terms": [
        "d1.2"
      ]
    },
    {
      "id": "d5.1",
      "label": "Definition 5.1",
      "name": "Circle traces and palettes",
      "page": 26,
      "from": 637,
      "to": 129,
      "formal": "For a center $x$, let $\\mathcal W_x$ be the family of weak-* limits of $(a_i(y_n+r_ne))_{i=1}^5$ with $y_n\\to x$ and $r_n\\to1$ over typical circle samplings. The maximal palette is $P_x(e)=\\{i:e\\in D_{x,i}\\}$, where $D_{x,i}$ is the essential union of the sets $\\{b_i>0\\}$ over all $b\\in\\mathcal W_x$.",
      "plain": "The palette lists the colors that keep a positive share near direction e on circles close to the unit circle around x.",
      "toPage": 27
    },
    {
      "id": "l5.2",
      "label": "Lemma 5.2",
      "name": "Palette transfer",
      "page": 27,
      "from": 528,
      "to": 87,
      "formal": "At every fixed center $x$: (1) For almost every pair $(e,v)$ of unit vectors, $c(x+e+v)\\notin P_x(e)\\cup P_x(v)$. (2) If $e$ is an angular density-one point of $\\{e':i\\in P_x(e')\\}$, then for each $v$ not parallel to $e$ the spatial density of $A_i$ at $x+e+v$ is zero. (3) If $z+f=x+s(f)+t(f)$ locally, with nonparallel unit vectors $s(f),t(f)$ and $s$ a local diffeomorphism, then $P_z(f)\\cap P_x(s(f))=\\varnothing$ almost everywhere.",
      "plain": "A color seen from x in direction e cannot occur one unit step beyond.",
      "toPage": 28,
      "uses": [
        "l4.3"
      ],
      "terms": [
        "d5.1"
      ]
    },
    {
      "id": "c5.4",
      "label": "Corollary 5.4",
      "name": "Sixty-degree exclusion",
      "page": 29,
      "from": 618.5,
      "to": 659,
      "formal": "At every fixed center $x$,\n@P_x(f)\\cap P_x(Rf)=\\varnothing\\qquad\\text{for almost every }f\\in S,\nwhere $R$ is the rotation by $\\pi/3$.",
      "plain": "Palettes in directions 60° apart have no color in common.",
      "uses": [
        "l5.2"
      ],
      "terms": [
        "d5.1"
      ]
    },
    {
      "id": "l5.5",
      "label": "Lemma 5.5",
      "name": "Binary points keep apart",
      "page": 30,
      "from": 290.5,
      "to": 321,
      "formal": "There is an absolute constant $\\delta_*>0$ such that, for every fixed pair of labels, any two distinct centers binary for that pair are at distance at least $\\delta_*$.",
      "plain": "Points that see one of two given colors in every direction cannot be close to each other.",
      "uses": [
        "l5.2",
        "c5.4"
      ],
      "terms": [
        "d5.1"
      ]
    },
    {
      "id": "p5.6",
      "label": "Proposition 5.6",
      "name": "Palette cardinality",
      "page": 33,
      "from": 598.5,
      "to": 663,
      "formal": "For every center $x\\in\\mathbb R^2$,\n@1\\le|P_x(e)|\\le2\\qquad\\text{for almost every }e\\in S.",
      "plain": "At most two colors appear in almost every direction.",
      "uses": [
        "l5.2",
        "c5.4",
        "l5.5"
      ],
      "terms": [
        "d5.1"
      ]
    },
    {
      "id": "d6.1",
      "label": "Definition 6.1",
      "name": "Transition graph",
      "page": 34,
      "from": 584,
      "to": 662,
      "formal": "For $x\\in\\mathbb R^2$, let $\\Gamma_x$ be the simple graph on the five labels in which $ij$ is an edge precisely when, for every ball $B$ centered at $x$,\n@\\limsup_{h\\to0,\\ h\\ne0}\\frac{D_{ij}(B,h)}{|h|}>0,\nwhere $D_{ij}(B,h)$ is the area of the points $q\\in B$ such that $q$ and $q+h$ have the labels $i$ and $j$ in some order.",
      "plain": "Two colors are joined at x if they change into each other often near x."
    },
    {
      "id": "l6.2",
      "label": "Lemma 6.2",
      "name": "Traces that avoid an edge",
      "page": 35,
      "from": 118,
      "to": 177,
      "formal": "If $ij\\in\\Gamma_x$, there is a trace $b^{ij}\\in\\mathcal W_x$ with $b^{ij}_i=b^{ij}_j=0$ almost everywhere. Consequently $P_x(e)\\not\\subset\\{i,j\\}$ for almost every $e\\in S$.",
      "plain": "Near a change between two colors there are unit circles that almost avoid both.",
      "uses": [
        "l4.3"
      ],
      "terms": [
        "d5.1",
        "d6.1"
      ]
    },
    {
      "id": "l6.3",
      "label": "Lemma 6.3",
      "name": "Strict state separation",
      "page": 36,
      "from": 290,
      "to": 429,
      "formal": "Suppose that $A,B\\subset S$ are states at $x$ representing disjoint label groups whose union is all labels but $X$. At nonparallel density-one directions $a$ of $A$ and $b$ of $B$, the point $x+a+b$ has spatial density one of $X$. If $\\sigma(A)>0$, the closed essential support of $B$ contains no pair at chordal distance one, so it is strictly separated from its images under $R$ and $R^{-1}$. The separation is uniform along sequences $(x_n,A_n,B_n)$ with the same groups for which $\\mathbf 1_{A_n}\\to\\mathbf 1_A$ in $L^1(S)$ with $\\sigma(A)>0$.",
      "plain": "If two kinds of palette exclude four colors, directions of one kind are never almost 60° apart.",
      "uses": [
        "l5.2",
        "l4.3"
      ],
      "terms": [
        "d5.1"
      ]
    },
    {
      "id": "l6.4",
      "label": "Lemma 6.4",
      "name": "No simple alternation",
      "page": 37,
      "from": 212,
      "to": 254,
      "formal": "At a fixed center, there is no measurable state function with only the two values $X,D$, representing respectively a singleton $\\{X\\}$ and a fixed disjoint pair $D$, and changing state under $R$ almost everywhere.",
      "plain": "One color and a pair of other colors cannot simply take turns every 60°.",
      "uses": [
        "l5.2",
        "l4.3"
      ],
      "terms": [
        "d5.1"
      ]
    },
    {
      "id": "t6.5",
      "label": "Theorem 6.5",
      "name": "Cyclic points are rare",
      "page": 37,
      "from": 602,
      "to": 666,
      "formal": "The set $\\mathcal L=\\{x\\in\\mathbb R^2:\\Gamma_x\\text{ contains a cycle}\\}$ is closed and locally finite: it has finite intersection with every compact subset of the plane.",
      "plain": "Only finitely many points in a bounded region are surrounded by a cycle of color changes.",
      "uses": [
        "c5.4",
        "l5.2",
        "l5.5",
        "p5.6",
        "l6.2",
        "l6.3",
        "l6.4",
        "l6.6",
        "l6.7"
      ],
      "terms": [
        "d6.1"
      ]
    },
    {
      "id": "l6.6",
      "label": "Lemma 6.6",
      "name": "Four-cycle states",
      "page": 38,
      "from": 364,
      "to": 395,
      "formal": "Let $L$ be the closed locus of a fixed four-cycle and $w_x$ the canonical state at $x\\in L$. For each $s\\in\\{X,U,V\\}$, the map $x\\mapsto\\mathbf 1_{\\{w_x=s\\}}$ is continuous from $L$ into $L^1(S)$.",
      "plain": "For a four-cycle, the pattern of palettes changes continuously with the point.",
      "uses": [
        "l6.2",
        "p5.6"
      ],
      "terms": [
        "d5.1",
        "d6.1"
      ]
    },
    {
      "id": "l6.7",
      "label": "Lemma 6.7",
      "name": "A contact bans a step",
      "page": 41,
      "from": 197,
      "to": 227,
      "formal": "Let $x$ be in the locus of a fixed five-cycle. If $i,i+1\\in S(a)$ at any direction $a$, then the transitions $i\\to i+1$ and $i+1\\to i$ under $R$ are absent almost everywhere on the entire angular circle at $x$.",
      "plain": "If two disjoint palettes touch in one direction, they are never 60° apart in any direction.",
      "uses": [
        "l5.2",
        "c5.4"
      ],
      "terms": [
        "d5.1"
      ]
    },
    {
      "id": "p7.1",
      "label": "Proposition 7.1",
      "name": "A cycle of barriers",
      "page": 42,
      "from": 610,
      "to": 142,
      "formal": "For a weak measurable five-coloring there are $\\ell\\in\\{3,4,5\\}$, distinct labels $i_0,\\ldots,i_{\\ell-1}$, a point $x$ and a radius $\\rho>0$ as follows. For each edge $i_ji_{j+1}$ of the label cycle there are a compact connected set $K_j\\subset\\overline{B(x,\\rho)}$, a direction $v_j$ and points $q_{j,k}\\in K_j\\setminus\\{x\\}$ such that $x\\in K_j$ and $K_j$ meets $\\partial B(x,\\rho)$, such that $q_{j,k}\\to x$ with directions tending to $v_j$, and such that\n@H_{i_j}\\cap\\Delta(K_j)=H_{i_{j+1}}\\cap\\Delta(K_j)=\\varnothing.",
      "plain": "Around some point there is a cycle of colors, and each neighboring pair is cleared from a region by a connected set through the point.",
      "toPage": 43,
      "uses": [
        "l7.2",
        "l7.4",
        "l7.6",
        "l7.7",
        "l7.8"
      ],
      "terms": [
        "d1.2"
      ]
    },
    {
      "id": "l7.2",
      "label": "Lemma 7.2",
      "name": "Disk inequalities",
      "page": 44,
      "from": 69,
      "to": 138.5,
      "formal": "For all $q,z$ with $|q-z|=1$ and every label $i$, the disk averages satisfy $p_i^\\epsilon(q)+p_i^\\epsilon(z)\\le1$. If $q_n\\to q$, $\\epsilon_n\\to0$ and $\\liminf_np_i^{\\epsilon_n}(q_n)>0$, then $q\\in H_i$.",
      "plain": "At distance 1, the shares of a color in two small disks add up to at most 1.",
      "uses": [
        "l4.3"
      ]
    },
    {
      "id": "l7.3",
      "label": "Lemma 7.3",
      "name": "A missing edge",
      "page": 44,
      "from": 218,
      "to": 353,
      "formal": "If $ij\\notin\\Gamma_x$, there is a ball $B$ about $x$ such that $\\int_{B'}p_i^\\epsilon p_j^\\epsilon=o(\\epsilon)$ for every smaller ball $B'$ with $\\overline{B'}\\subset B$. For any ball $B''$ with $\\overline{B''}\\subset B'$ and any fixed $\\alpha>0$, the set of $q\\in B''$ with $p_i^\\epsilon(q)>\\alpha$ and $p_j^\\epsilon(q)>\\alpha$ can be covered by finitely many open disks whose total radii tend to zero as $\\epsilon\\downarrow0$.",
      "plain": "Colors that are not joined mix only inside a few tiny disks.",
      "terms": [
        "d6.1"
      ]
    },
    {
      "id": "l7.4",
      "label": "Lemma 7.4",
      "name": "Small holes, tree fillings",
      "page": 45,
      "from": 273,
      "to": 470,
      "formal": "There are $\\epsilon_n\\downarrow0$ and finite families $\\mathcal H_n$ of open disks with disjoint closures and total radii tending to zero such that, for large $n$, each point of $\\mathcal L$ in a larger square lies in its own core disk, the map $q^{\\epsilon_n}$ takes values in the graph $\\mathscr G$ on $Q$ outside the disks, and it has a continuous extension $g_n$ to $\\mathscr G$ over all disks except the core disks in $Q$.",
      "plain": "The map to the graph extends over all holes except tiny ones around the cyclic points.",
      "uses": [
        "t6.5",
        "l7.3"
      ],
      "terms": [
        "d6.1"
      ]
    },
    {
      "id": "l7.5",
      "label": "Lemma 7.5",
      "name": "A cover obstruction",
      "page": 47,
      "from": 72.5,
      "to": 115,
      "formal": "A closed square of side ten has no relatively open cover of multiplicity at most two and mesh at most two, where mesh is the supremum of the Euclidean diameters of its members.",
      "plain": "If small open sets cover a square, somewhere three of them meet."
    },
    {
      "id": "l7.6",
      "label": "Lemma 7.6",
      "name": "Non-null core loops",
      "page": 47,
      "from": 374,
      "to": 404.5,
      "formal": "For all sufficiently large $n$, some core disk $B_{n,x}$ contained in $Q$ has a boundary loop whose image under $g_n$ is not null homotopic in $\\mathscr G$.",
      "plain": "Around some cyclic point the map to the graph really winds around.",
      "uses": [
        "l7.2",
        "l7.4",
        "l7.5"
      ]
    },
    {
      "id": "l7.7",
      "label": "Lemma 7.7",
      "name": "Midpoints on a circuit",
      "page": 48,
      "from": 277,
      "to": 333,
      "formal": "Let $G$ be a finite connected simple graph. Every nontrivial free homotopy class of loops in $G$ has a nonempty cyclically reduced closed edge word $W$. Such a word contains a simple cycle. If $m$ is the midpoint of an edge occurring in $W$, every loop freely homotopic to a nonzero power of $W$ meets $m$.",
      "plain": "A loop that cannot be contracted runs through a cycle, and every deformation of it crosses the same edges."
    },
    {
      "id": "l7.8",
      "label": "Lemma 7.8",
      "name": "Crossing the annulus",
      "page": 49,
      "from": 122.5,
      "to": 193,
      "formal": "Let $B$ be an open disk containing $x$ with $\\overline B\\subset B(x,\\rho)$, and let $g:\\overline{B(x,\\rho)}\\setminus B\\to G$ be continuous, where $G$ is a finite connected simple graph. If the image of the inner boundary has nonempty cyclically reduced word $W$ and $m$ is the midpoint of an edge in $W$, then $g^{-1}(\\{m\\})$ has a compact connected component meeting both boundary circles.",
      "plain": "The points that map to the midpoint of an edge contain a connected set from the hole to the outer circle.",
      "uses": [
        "l7.7"
      ]
    },
    {
      "id": "l8.1",
      "label": "Lemma 8.1",
      "name": "One-sided strips",
      "page": 51,
      "from": 446,
      "to": 515,
      "formal": "Both $O(e)$ and $I(e)$ are nonempty for every $e\\notin\\mathcal B$. On an angular neighborhood of $e$, an open strip just outside radius one uses only $O(e)$, and an open strip just inside radius one uses only $I(e)$, up to plane-null sets. Moreover, $P_x(e)$ meets $O(e)$ and $I(e)$ for almost every $e\\in S\\setminus\\mathcal B$.",
      "plain": "Outside and inside the unit circle some color survives, and the palette contains a survivor from each side.",
      "uses": [
        "p7.1"
      ],
      "terms": [
        "d5.1"
      ]
    },
    {
      "id": "p8.2",
      "label": "Proposition 8.2",
      "name": "Length five is impossible",
      "page": 52,
      "from": 232.5,
      "to": 248.5,
      "formal": "The extracted interface cycle cannot have length five.",
      "plain": "Six turns by 60° change the palette by six equal steps, which do not close up.",
      "uses": [
        "c5.4",
        "p5.6",
        "l8.1"
      ],
      "terms": [
        "d5.1"
      ]
    },
    {
      "id": "l8.3",
      "label": "Lemma 8.3",
      "name": "Six-letter words",
      "page": 53,
      "from": 339.5,
      "to": 369.5,
      "formal": "Every word $w(t)$ contains $X$, and all its $X$ positions have the same parity. Every direction outside $\\mathcal B$ is split.",
      "plain": "In six directions 60° apart, the fifth color occurs only at even or only at odd places.",
      "uses": [
        "c5.4",
        "l5.2",
        "l6.3",
        "l6.4",
        "l8.1"
      ],
      "terms": [
        "d5.1"
      ]
    },
    {
      "id": "l8.4",
      "label": "Lemma 8.4",
      "name": "Four split rays",
      "page": 54,
      "from": 72.5,
      "to": 130,
      "formal": "Under the conclusions of Lemma 8.3, the four rays consist of two distinct antipodal pairs, and opposite directions occupy opposite edge positions. On the projective angular circle of circumference $\\pi$, the forced diagonal equals $U$ on one open arc and $V$ on its complementary open arc. One of these arcs has length at most $\\pi/2$.",
      "plain": "The four barriers leave the point along two lines.",
      "uses": [
        "l8.3"
      ]
    },
    {
      "id": "p8.5",
      "label": "Proposition 8.5",
      "name": "Length four is impossible",
      "page": 54,
      "from": 402,
      "to": 418,
      "formal": "The extracted interface cycle cannot have length four.",
      "plain": "The parity of the fifth color can neither jump nor stay the same.",
      "uses": [
        "l8.3",
        "l8.4"
      ]
    },
    {
      "id": "l8.6",
      "label": "Lemma 8.6",
      "name": "Local binary rigidity",
      "page": 55,
      "from": 171.5,
      "to": 203,
      "formal": "If $e_0,Re_0\\notin\\mathcal B$, then $s$ is almost everywhere constant on an angular neighborhood of $e_0$.",
      "plain": "The two remaining colors do not mix near most directions.",
      "uses": [
        "c5.4",
        "l4.3",
        "l8.1"
      ],
      "terms": [
        "d5.1"
      ]
    },
    {
      "id": "l8.7",
      "label": "Lemma 8.7",
      "name": "Six alternating sectors",
      "page": 56,
      "from": 72.5,
      "to": 103,
      "formal": "The essential boundary of $s$ consists of exactly one six-position $R$-orbit. Its complementary sectors have angle $\\pi/3$, with alternating essential values $X,Y$.",
      "plain": "The circle splits into six equal sectors in which the two remaining colors alternate.",
      "uses": [
        "l8.6"
      ]
    },
    {
      "id": "l8.8",
      "label": "Lemma 8.8",
      "name": "The three-label region",
      "page": 56,
      "from": 408.5,
      "to": 478,
      "formal": "Put $z=\\xi+i\\upsilon$ and $l=\\xi^2+\\upsilon^2$. If $0<l<4$ and\n@\\upsilon^2(3\\xi^2-\\upsilon^2)^2<l^3(1-l/4)(l-1)^2,\nthen a neighborhood of $x+z$ uses only the three triangle labels up to a plane-null set.",
      "plain": "Where the two arms of z end in different sectors, only the three colors of the cycle are left.",
      "uses": [
        "l5.2",
        "l8.7"
      ],
      "terms": [
        "d5.1"
      ]
    },
    {
      "id": "l8.9",
      "label": "Lemma 8.9",
      "name": "Seven-point certificate",
      "page": 58,
      "from": 68,
      "to": 89.5,
      "formal": "Every $z_g$ in (8.6) satisfies $0<|z_g|^2<4$ and (8.4).",
      "plain": "All seven points lie strictly inside the region with three colors."
    },
    {
      "id": "p8.10",
      "label": "Proposition 8.10",
      "name": "Length three is impossible",
      "page": 58,
      "from": 131,
      "to": 147,
      "formal": "The extracted interface cycle cannot have length three.",
      "plain": "A graph that needs four colors fits where only three are left.",
      "uses": [
        "l4.3",
        "l8.8",
        "l8.9"
      ]
    }
  ],
  "definitions": {
    "proper coloring|proper five-coloring|proper": "A coloring in which any two points at distance $1$ have different colors.",
    "chromatic number": "The least number of colors in a proper coloring.",
    "weak measurable coloring|weak measurable five-coloring|weak measurable": "A measurable coloring in which a random unit segment has two ends of the same color with probability zero.",
    "measurable": "Lebesgue measurable: the points of each color form a set to which an area can be assigned.",
    "algebraic plane": "The set $E$ of points whose two coordinates are real algebraic numbers.",
    "character|characters": "A map $d$ from $E$ to the unit circle in the complex plane with $d(z+z')=d(z)\\,d(z')$.",
    "Haar measure": "The only probability measure on a compact group that is invariant under translations. Its Fourier coefficients vanish at every $z\\ne0$.",
    "ergodic": "An action is ergodic if every invariant set has probability zero or one.",
    "Følner sequence": "Finite sets in a group that hardly change when they are shifted by a fixed element. They are used to average over the group.",
    "factor": "The part of a probability space that is described by some partial information, compatible with the group action.",
    "conditional expectation": "The average of a random quantity when some partial information is known.",
    "compactness": "If every finite subset of the plane has a proper coloring with $k$ colors, so does the plane.",
    "typical": "A point is typical if the share of its own color in small disks around it tends to $1$.",
    "palette|palettes": "The palette $P_x(e)$ is the set of colors that keep a positive share near direction $e$ on circles close to the unit circle around $x$.",
    "binary": "A point is binary for a pair of colors if its palette contains one of the two in almost every direction.",
    "barrier|barriers": "A connected set $K$ through $x$ along which two colors mix. Neither color occurs at points that are closer than $1$ to one point of $K$ and farther than $1$ from another.",
    "transition graph": "The graph $\\Gamma_x$ on the five colors. Two colors are joined if they change into each other often near $x$.",
    "sector|sectors": "One of six arcs of $60^\\circ$ on the unit circle around $x$ in which the palette contains the same one of the two remaining colors."
  },
  "symbols": {
    "χ": "The chromatic number: the least number of colors needed."
  },
  "references": [
    {
      "a": "B. Bekka, P. de la Harpe and A. Valette",
      "t": "Kazhdan’s Property (T)",
      "v": "Cambridge University Press, 2008",
      "role": "Supplies the standard facts on amenable groups, averaging and Fourier transforms of measures."
    },
    {
      "a": "T. Bourgeat, M. Heinrich, P. Melotti and J.-M. Robert",
      "t": "A probabilistic Hadwiger–Nelson problem",
      "v": "Preprint, 2015",
      "role": "Studies random unit segments, and gives the bounds used in Corollary 1.5 (ii).",
      "arxiv": "1501.02441"
    },
    {
      "a": "M. M. Crum",
      "t": "On positive-definite functions",
      "v": "Proc. London Math. Soc. (3) 6 (1956), 548–560",
      "role": "The classical analogue of the rigidity theorem for measurable radial functions on the whole plane."
    },
    {
      "a": "N. G. de Bruijn and P. Erdős",
      "t": "A colour problem for infinite graphs and a problem in the theory of relations",
      "v": "Indag. Math. 13 (1951), 371–373",
      "role": "Compactness: a graph can be colored with k colors if all its finite subgraphs can."
    },
    {
      "a": "A. D. N. J. de Grey",
      "t": "The chromatic number of the plane is at least 5",
      "v": "Geombinatorics 28 (2018), no. 1, 18–31",
      "role": "The first finite set of points that needs five colors.",
      "arxiv": "1804.02385"
    },
    {
      "a": "B. Deroin, V. Kleptsyn and A. Navas",
      "t": "On the question of ergodicity for minimal group actions on the circle",
      "v": "Preprint, 2008",
      "role": "Describes the expansion strategy that is adapted to show that binary points keep apart.",
      "arxiv": "0806.1974"
    },
    {
      "a": "G. Exoo and D. Ismailescu",
      "t": "The chromatic number of the plane is at least 5: a new proof",
      "v": "Discrete Comput. Geom. 64 (2020), 216–226",
      "role": "Another proof that four colors are not enough.",
      "arxiv": "1805.00157"
    },
    {
      "a": "K. J. Falconer",
      "t": "The realization of distances in measurable subsets covering Rⁿ",
      "v": "J. Combin. Theory Ser. A 31 (1981), 184–189",
      "role": "Proves the lower bound five for measurable colorings. Its density argument is adapted for the transfer."
    },
    {
      "a": "E. Følner",
      "t": "On groups with full Banach mean value",
      "v": "Math. Scand. 3 (1955), 243–254",
      "role": "Origin of the criterion for averaging over finite sets in a group."
    },
    {
      "a": "H. Furstenberg",
      "t": "Ergodic behavior of diagonal measures and a theorem of Szemerédi on arithmetic progressions",
      "v": "J. Analyse Math. 31 (1977), 204–256",
      "role": "Source of the method behind the partial information Y and the multiple averages."
    },
    {
      "a": "T. Gneiting and Z. Sasvári",
      "t": "The characterization problem for isotropic covariance functions",
      "v": "Math. Geol. 31 (1999), 105–111",
      "role": "A classical analogue of the rigidity theorem, cited together with Crum."
    },
    {
      "a": "H. Gwyn and J. Stavrianos",
      "t": "A finite graph approach to the probabilistic Hadwiger–Nelson problem",
      "v": "Geombinatorics 32 (2022), no. 1, 5–28",
      "role": "Gives the finite-graph bound used in Corollary 1.5 (i).",
      "arxiv": "2008.07987"
    },
    {
      "a": "H. Hadwiger",
      "t": "Ungelöste Probleme Nr. 40",
      "v": "Elem. Math. 16 (1961), 103–104",
      "role": "A published form of the question, with the bounds four and seven and the hexagon construction."
    },
    {
      "a": "A. Hatcher",
      "t": "Algebraic Topology",
      "v": "Cambridge University Press, 2002",
      "role": "Reference for Brouwer’s fixed point theorem and for loops in graphs."
    },
    {
      "a": "M. J. H. Heule",
      "t": "Computing small unit-distance graphs with chromatic number 5",
      "v": "Geombinatorics 28 (2018), no. 1, 32–50",
      "role": "Uses computer proofs to reduce the example for four colors to 553 points.",
      "arxiv": "1805.12181"
    },
    {
      "a": "A. Jamneshan",
      "t": "An uncountable Furstenberg–Zimmer structure theory",
      "v": "Ergodic Theory Dynam. Systems 43 (2023), 2404–2436",
      "role": "A modern account of the structure theory behind the tower of factors."
    },
    {
      "a": "A. Jamneshan",
      "t": "An uncountable Furstenberg–Zimmer structure theory: Corrigendum",
      "v": "Ergodic Theory Dynam. Systems 46 (2026), 211–217",
      "role": "Corrects the preceding work."
    },
    {
      "a": "M. Matolcsi, I. Z. Ruzsa, D. Varga and P. Zsámboki",
      "t": "The fractional chromatic number of the plane is at least 4",
      "v": "Preprint, 2025",
      "role": "Uses averages over countable groups of isometries for a related problem.",
      "arxiv": "2311.10069"
    },
    {
      "a": "L. Moser and W. Moser",
      "t": "Solution to problem 10",
      "v": "Canad. Math. Bull. 4 (1961), 187–189",
      "role": "The seven points that need four colors, used again in the last step."
    },
    {
      "a": "J. Parts",
      "t": "The chromatic number of the plane is at least 5: a human-verifiable proof",
      "v": "Geombinatorics 30 (2020), no. 2, 77–102",
      "role": "A proof for four colors that can be checked by hand.",
      "arxiv": "2010.12661"
    },
    {
      "a": "J. Parts",
      "t": "Graph minimization, focusing on the example of 5-chromatic unit-distance graphs in the plane",
      "v": "Geombinatorics 29 (2020), no. 4, 137–166",
      "role": "Reduces the example for four colors to 509 points.",
      "arxiv": "2010.12665"
    },
    {
      "a": "M. S. Payne",
      "t": "Unit distance graphs with ambiguous chromatic number",
      "v": "Electron. J. Combin. 16 (2009), no. 1, N31",
      "role": "The rational graph, where measurable and arbitrary colorings need different numbers of colors.",
      "arxiv": "0707.1177"
    },
    {
      "a": "J. f(n). Reed",
      "t": "The Hadwiger–Nelson problem: Formal verification of the 7-color chromatic number of the plane via toroidal projection and the irrationality of 2π",
      "v": "Public manuscript, version of 14 May 2026",
      "role": "Announces that seven colors are needed. A footnote explains why its argument does not establish this."
    },
    {
      "a": "A. Soifer",
      "t": "The 50th anniversary of one problem: the chromatic number of the plane and its relatives, part 1",
      "v": "Mathematics Competitions 16 (2003), no. 1, 9–41",
      "role": "Recounts the early history with Nelson and Isbell."
    },
    {
      "a": "G. Sokolov and V. Voronov",
      "t": "On the chromatic number of the plane for map-type colorings",
      "v": "Preprint, 2025",
      "role": "Proves that polygonal colorings need seven colors. Its interface argument is a model for the barriers.",
      "arxiv": "2502.01958"
    },
    {
      "a": "T. Tao",
      "t": "254A, Lecture 9: Ergodicity",
      "v": "Lecture notes, 2008",
      "role": "Reference for conditional probability measures on the fibers of a map."
    },
    {
      "a": "S. P. Townsend",
      "t": "Every 5-coloured map in the plane contains a monochrome unit",
      "v": "J. Combin. Theory Ser. A 30 (1981), 114–115",
      "role": "Announces the corrected proof that colorings by maps need six colors."
    },
    {
      "a": "S. P. Townsend",
      "t": "Colouring the plane with no monochrome units",
      "v": "Geombinatorics 14 (2005), no. 4, 184–193",
      "role": "Gives the details, and uses two complementary colors near a unit circle as in the last case here."
    },
    {
      "a": "J. von Neumann",
      "t": "Zur allgemeinen Theorie des Masses",
      "v": "Fund. Math. 13 (1929), 73–116",
      "role": "Origin of invariant means."
    },
    {
      "a": "V. Voronov",
      "t": "The chromatic number of the plane with an interval of forbidden distances is at least 7",
      "v": "Preprint, 2025",
      "role": "Uses related circle arguments when a whole interval of distances is forbidden.",
      "arxiv": "2304.10163"
    },
    {
      "a": "D. R. Woodall",
      "t": "Distances realized by sets covering the plane",
      "v": "J. Combin. Theory Ser. A 14 (1973), 187–200",
      "role": "Studies covers by closed sets and regions that avoid a distance."
    },
    {
      "a": "R. J. Zimmer",
      "t": "Ergodic actions with generalized discrete spectrum",
      "v": "Illinois J. Math. 20 (1976), 555–588",
      "role": "Part of the structure theory behind the tower of factors."
    },
    {
      "a": "R. J. Zimmer",
      "t": "Extensions of ergodic group actions",
      "v": "Illinois J. Math. 20 (1976), 373–409",
      "role": "Part of the structure theory behind the tower of factors."
    }
  ],
  "links": [
    [
      1,
      311.6,
      418.7,
      12.9,
      9.6,
      24
    ],
    [
      1,
      96.4,
      432.2,
      12.9,
      9.8,
      13
    ],
    [
      1,
      316.6,
      445.8,
      12.9,
      9.8,
      19
    ],
    [
      1,
      315.9,
      486.4,
      7.4,
      9.8,
      5
    ],
    [
      1,
      478.4,
      513.5,
      13.0,
      9.8,
      15
    ],
    [
      1,
      524.5,
      527.1,
      12.9,
      9.5,
      21
    ],
    [
      1,
      314.8,
      540.6,
      7.5,
      9.6,
      7
    ],
    [
      1,
      297.6,
      554.2,
      12.9,
      9.7,
      20
    ],
    [
      1,
      375.7,
      567.7,
      7.4,
      9.6,
      4
    ],
    [
      1,
      433.0,
      635.5,
      7.5,
      9.7,
      8
    ],
    [
      1,
      286.2,
      649.0,
      12.9,
      9.6,
      22
    ],
    [
      2,
      293.2,
      74.4,
      12.9,
      9.8,
      31
    ],
    [
      2,
      460.1,
      101.5,
      12.9,
      9.6,
      27
    ],
    [
      2,
      476.6,
      101.5,
      12.9,
      9.8,
      28
    ],
    [
      2,
      214.5,
      115.0,
      12.9,
      9.8,
      25
    ],
    [
      2,
      489.6,
      613.5,
      12.9,
      9.8,
      13
    ],
    [
      2,
      243.1,
      676.6,
      10.9,
      8.4,
      23
    ],
    [
      3,
      220.4,
      319.0,
      7.5,
      9.6,
      2
    ],
    [
      3,
      231.4,
      319.0,
      12.9,
      9.6,
      12
    ],
    [
      3,
      365.8,
      332.5,
      12.9,
      9.8,
      18
    ],
    [
      3,
      250.5,
      639.0,
      12.9,
      9.8,
      10
    ],
    [
      3,
      267.0,
      639.0,
      12.9,
      9.8,
      32
    ],
    [
      3,
      283.5,
      639.0,
      12.9,
      9.8,
      33
    ],
    [
      3,
      507.8,
      652.5,
      12.9,
      9.8,
      16
    ],
    [
      3,
      524.5,
      652.5,
      12.9,
      9.6,
      17
    ],
    [
      4,
      346.7,
      209.9,
      12.9,
      9.6,
      12
    ],
    [
      4,
      139.8,
      540.1,
      12.9,
      9.8,
      25
    ],
    [
      5,
      284.5,
      488.2,
      7.5,
      9.6,
      4
    ],
    [
      5,
      74.6,
      542.4,
      12.9,
      9.6,
      12
    ],
    [
      5,
      101.6,
      569.5,
      7.5,
      9.6,
      2
    ],
    [
      7,
      97.2,
      74.4,
      7.4,
      9.8,
      3
    ],
    [
      7,
      109.0,
      74.4,
      12.9,
      9.6,
      11
    ],
    [
      7,
      530.8,
      537.2,
      7.5,
      9.5,
      1
    ],
    [
      7,
      524.5,
      564.3,
      12.9,
      9.7,
      29
    ],
    [
      7,
      130.5,
      577.8,
      7.4,
      9.8,
      9
    ],
    [
      8,
      133.2,
      445.9,
      7.5,
      9.6,
      1
    ],
    [
      9,
      354.9,
      667.1,
      12.9,
      9.8,
      26
    ],
    [
      14,
      278.4,
      469.8,
      12.9,
      9.7,
      10
    ],
    [
      14,
      294.8,
      469.8,
      12.9,
      9.7,
      16
    ],
    [
      14,
      311.1,
      469.8,
      12.9,
      9.5,
      17
    ],
    [
      14,
      327.5,
      469.8,
      12.9,
      9.7,
      32
    ],
    [
      14,
      343.8,
      469.8,
      12.9,
      9.7,
      33
    ],
    [
      14,
      182.5,
      496.9,
      12.9,
      9.7,
      10
    ],
    [
      16,
      337.6,
      362.4,
      12.9,
      9.8,
      10
    ],
    [
      23,
      219.7,
      349.9,
      7.5,
      9.6,
      1
    ],
    [
      24,
      74.6,
      249.7,
      7.5,
      9.6,
      1
    ],
    [
      24,
      396.4,
      249.7,
      7.4,
      9.6,
      1
    ],
    [
      25,
      454.9,
      448.4,
      7.4,
      9.8,
      8
    ],
    [
      25,
      525.4,
      448.4,
      12.9,
      9.6,
      22
    ],
    [
      26,
      135.0,
      197.8,
      7.4,
      9.6,
      4
    ],
    [
      32,
      414.4,
      193.0,
      7.5,
      9.8,
      6
    ],
    [
      42,
      525.4,
      451.7,
      12.9,
      9.8,
      25
    ],
    [
      47,
      101.6,
      326.0,
      12.9,
      9.6,
      14
    ],
    [
      48,
      401.8,
      256.4,
      12.9,
      9.6,
      14
    ],
    [
      51,
      120.8,
      331.2,
      12.9,
      9.8,
      25
    ],
    [
      51,
      119.0,
      344.8,
      12.9,
      9.8,
      30
    ],
    [
      55,
      142.2,
      141.9,
      12.9,
      9.8,
      28
    ],
    [
      57,
      511.6,
      74.4,
      12.9,
      9.8,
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
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0,
    792.0
  ]
};
