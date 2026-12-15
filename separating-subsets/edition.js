const edition = {
  "margins": [
    109,
    504
  ],
  "cover": {
    "page": 2,
    "from": 351,
    "to": 417,
    "title": "Separating subsets from their images",
    "authors": "Marco Barbieri · Maruša Lekše · Primož Potočnik · Kamilla Rekvényi",
    "source": "arXiv 2508.20731v2 · 22 December 2025",
    "question": "How few points can meet every copy of themselves?",
    "context": "Rotate a regular heptagon. Two of its corners can always be moved off themselves. The three corners $0,1,3$ never can.",
    "answer": "On $n$ points at least $\\sqrt n$ are needed, and just over half always suffice. The group decides where between the two the answer falls.",
    "display": "A\\cap A^g\\ne\\varnothing\\qquad(g\\in G)"
  },
  "groups": [
    [
      0,
      "Start"
    ],
    [
      1,
      "Packing"
    ],
    [
      4,
      "Counting"
    ],
    [
      7,
      "Regular actions"
    ],
    [
      10,
      "Blocks"
    ],
    [
      14,
      "The maximum"
    ],
    [
      17,
      "Primitive actions"
    ]
  ],
  "scenes": [
    {
      "page": 2,
      "from": 82,
      "to": 281,
      "key": "step1",
      "label": "Two stars",
      "title": "A star cannot avoid itself",
      "location": "§1 · Graph packing",
      "intro": "Draw a star on six vertices and move its centre from $1$ to $2$. The edge joining the two centres belongs to both stars.",
      "answer": "If the centre stays put, the star does not move at all. So a star on $v$ vertices, with its $v-1$ edges, meets each of its copies. It is the smallest such graph: any graph with at most $v-2$ edges can be moved off itself [12]. $$\\underbrace{v-2}_{\\text{always escapes}}\\;<\\;\\underbrace{v-1}_{\\text{a star is stuck}}$$ The objects being moved are the $\\binom v2$ possible edges. The paper asks the same question for any set of objects and any group moving them.",
      "takeaway": "A star is the smallest graph that meets all of its copies.",
      "layout": "lede",
      "symbols": {
        "v": "Number of graph vertices."
      }
    },
    {
      "page": 2,
      "from": 351,
      "to": 507,
      "key": "step2",
      "label": "Threshold",
      "title": "One escape is enough",
      "location": "§1 · Definition 1",
      "intro": "Let a group $G$ move $n$ points, so that every point can reach every other. Write $A^g$ for the image of $A$ under $g$. Call $A$ a witness if it meets all its images. The paper says non-self-separable.",
      "answer": "Take the seven rotations of $0,1,\\dots,6$. The pair $\\{0,1\\}$ is no witness, since adding $2$ gives $\\{2,3\\}$. The triple $\\{0,1,3\\}$ is one: $$\\footnotesize\\begin{array}{c|ccccccc}g&0&1&2&3&4&5&6\\\\\\hline A^g&013&124&235&346&450&561&602\\\\A\\cap A^g&013&{\\color{#b32b16}1}&{\\color{#b32b16}3}&{\\color{#b32b16}3}&{\\color{#b32b16}0}&{\\color{#b32b16}1}&{\\color{#b32b16}0}\\end{array}$$ One empty entry in the last row would have ruled it out.",
      "takeaway": "A witness meets every image of itself, and the threshold is the size of the smallest one.",
      "formula": "\\mathbf m(G):=\\min\\{\\lvert A\\rvert:\\forall g\\in G,\\ A\\cap A^g\\ne\\varnothing\\}"
    },
    {
      "page": 4,
      "from": 290,
      "to": 357,
      "key": "step3",
      "label": "Majority",
      "title": "More moves need larger witnesses",
      "location": "§2.1 · Inequality (B)",
      "intro": "Four points out of seven always meet their image, because the two sets together have eight places to fill: $$\\lvert A\\cap A^g\\rvert\\ge4+4-7=1.$$ The same count works for any group, so just over half the points always suffice.",
      "answer": "Rotations alone already have a witness of three points. Now allow reflections as well. The move $x\\mapsto5-x$ sends $$\\{0,1,3\\}\\longmapsto\\{5,4,2\\},$$ and the old witness escapes. With the reflections added the threshold is $4$. A larger group has more ways to escape, so its threshold can only go up (Lemma 11). The group of all permutations always reaches the bound, which gives the limit $1/2$ in Theorem E.",
      "takeaway": "Just over half the points always suffice, and with all permutations allowed they are necessary.",
      "formula": "\\mathbf m(G)\\le\\lfloor n/2\\rfloor+1"
    },
    {
      "page": 12,
      "from": 441,
      "to": 663,
      "key": "step4",
      "label": "Average",
      "title": "A small set misses on average",
      "location": "§4 · Equations (C) and (D)",
      "intro": "Rotate $A=\\{0,1\\}$ through all seven positions and count the overlaps. $$\\footnotesize\\begin{array}{c|ccccccc|c}g&0&1&2&3&4&5&6&\\text{total}\\\\\\hline\\lvert A\\cap A^g\\rvert&2&1&0&0&0&0&1&4\\end{array}$$ The total is $2\\cdot2$, because each of the $2\\cdot2$ ordered pairs $(x,y)$ has exactly one rotation taking $x$ to $y$.",
      "answer": "In any group, the moves taking $x$ to $y$ make up a fraction $1/n$ of the whole, so a set of $a$ points has mean overlap $a^2/n$ (Lemma 15 [1, 8, 34]). Here it is $4/7$. A mean below $1$ forces some overlap to be $0$, and the set escapes. A witness therefore needs $a^2\\ge n$, that is $a\\ge\\sqrt n$.",
      "takeaway": "If the mean overlap is below one, some move gives no overlap at all.",
      "formula": "\\frac1{\\lvert G\\rvert}\\sum_{g\\in G}\\lvert A\\cap A^g\\rvert=\\frac{a^2}n"
    },
    {
      "page": 12,
      "from": 670,
      "to": 794,
      "key": "step5",
      "label": "Identity",
      "title": "The identity uses up extra overlap",
      "location": "§4 · Equation (E)",
      "intro": "Could three points suffice on nine, where $\\sqrt9=3$? Use a group of nine moves, with one move from each point to each other point. The total overlap is $3\\cdot3=9$. But the identity already takes three: $$9=\\underbrace{3}_{\\text{identity}}+\\underbrace{6}_{\\text{left for the other }8\\text{ moves}}$$ Two moves are left with nothing, so three points fail.",
      "answer": "In general the identity costs $a$ and every other move at least $1$. Solving this quadratic for $a$ gives Theorem C. When $\\lvert G\\rvert=n$ it becomes $$a(a-1)\\ge n-1.$$ On seven points $3\\cdot2=6$ is exactly enough. Equality means that every move except the identity gives exactly one shared point.",
      "takeaway": "The identity takes a full share of the overlap, so the square root is not quite enough.",
      "formula": "\\frac{a^2}{n}\\ge 1+\\frac{a-1}{\\lvert G\\rvert}"
    },
    {
      "page": 5,
      "from": 316,
      "to": 390,
      "key": "step7",
      "label": "Sharpness",
      "title": "Lines in a projective plane waste nothing",
      "location": "§2.2 · Singer’s construction",
      "intro": "The seven shifts of $\\{0,1,3\\}$ are the lines of this plane, where any two lines meet in one point. Shifting by $3$ turns the blue line into the red circle, and they meet at $3$.",
      "answer": "Singer [43] found, for every prime power $q$, a set of $q+1$ points among $q^2+q+1$ whose differences give each nonzero shift exactly once. Here $q=2$, modulo $7$: $$\\footnotesize\\begin{array}{cccccc}1&2&3&4&5&6\\\\\\hline1-0&3-1&3-0&0-3&1-3&0-1\\end{array}$$ For $q=3$ the set $\\{0,1,3,9\\}$ works modulo $13$. So the lower bound is attained infinitely often.",
      "takeaway": "Lines of projective planes attain the lower bound."
    },
    {
      "page": 13,
      "from": 710,
      "to": 794,
      "key": "step8",
      "label": "Differences",
      "title": "A witness must produce every move",
      "location": "§5 · Remark 17",
      "intro": "When exactly one move takes each point to each other point, label the points by the moves themselves. Then $g$ causes a collision when $xg=y$ for some $x,y\\in A$, that is, when $g=x^{-1}y$.",
      "answer": "So $A$ is a witness exactly when the quotients $x^{-1}y$ fill $G$, which makes $A^{-1}$ a difference basis [2, 3, 4]. Compare two groups of order six: the rotations $C_6$ of a hexagon and the permutations $\\mathrm{Sym}(3)$. Three points give three pairs, and each pair yields some $g$ together with $g^{-1}$. $$\\footnotesize\\begin{array}{c|l|c}G&\\text{to cover}&\\mathbf m(G)\\\\\\hline C_6&1,\\;2,\\;3&3\\\\\\mathrm{Sym}(3)&(12),(13),(23),(123)&{\\color{#b32b16}4}\\end{array}$$ Up to inverses, the second group has four moves to cover, so three pairs are too few.",
      "takeaway": "In a regular action a witness is a set whose quotients give the whole group.",
      "formula": "A\\cap Ag\\ne\\varnothing\\iff g\\in A^{-1}A"
    },
    {
      "page": 14,
      "from": 423,
      "to": 597,
      "key": "step9",
      "label": "Factorisation",
      "title": "Two small factors build a witness",
      "location": "§5 · Proof of Theorem F",
      "intro": "Write the numbers modulo $16$ as sums of two sets of four: $$\\{0,1,2,3\\}+\\{0,4,8,12\\}=\\mathbb Z/16.$$ Put the first set and the negative of the second together: $D=\\{0,1,2,3,4,8,12\\}$. Every number is now a difference of two entries. For instance $11=3+8=3-8\\pmod{16}$.",
      "answer": "In any finite group, take $G=BC$ and $D:=B\\cup C^{-1}$. Then $D$ contains $B$ and $D^{-1}$ contains $C$. Kozma and Lev [23] find factors with $\\lvert B\\rvert+\\lvert C\\rvert\\le\\frac4{\\sqrt3}\\sqrt{\\lvert G\\rvert}$, starting from a large subgroup [25]. This proves Theorem F, where the constant $4/\\sqrt3\\approx2.31$ improves the earlier $3$ [24]. It need not be the smallest witness: modulo $16$, five points are enough.",
      "takeaway": "Every regular group has a witness of size at most 2.31 times the square root.",
      "formula": "G=BC\\subseteq DD^{-1}\\subseteq G"
    },
    {
      "page": 15,
      "from": 171,
      "to": 315,
      "key": "step12",
      "label": "Transfer",
      "title": "Few moves per point cost little",
      "location": "§5 · Remark 19",
      "intro": "Sort the six permutations of $1,2,3$ by where they send $1$. $$\\footnotesize\\begin{array}{c|ccc}1\\text{ goes to}&1&2&3\\\\\\hline&123&213&312\\\\&132&231&321\\end{array}$$ Let the group act on this table by composition. If two entries collide there, so do their columns. A witness among the six permutations therefore gives one among the three points (Lemma 13).",
      "answer": "Corollary G and Corollary H treat primitive groups [14] and graphs [19, 45, 46, 48, 49] in which each point is fixed by a bounded number of moves. If that number is at most $c$, the table has at most $cn$ entries, and Theorem F gives $$\\mathbf m(G)\\le\\frac4{\\sqrt3}\\sqrt{cn}.$$ This is useful only when $c$ stays small. For all permutations of five points, $c=24$ and the bound is $25$.",
      "takeaway": "With boundedly many moves fixing each point, the threshold stays on the square-root scale."
    },
    {
      "page": 10,
      "from": 484,
      "to": 703,
      "key": "step14",
      "label": "Blocks",
      "title": "Escape inside the blocks, or move the blocks",
      "location": "§3.2 · Theorem I",
      "intro": "Take four blocks of four points. Permute freely inside each block, and permute the blocks. Inside a block $h=3$ points are stuck, and among the blocks $t=3$ are stuck. Any $h+t-2=4$ points escape in one of two ways, depending on how many lie in each block: $$\\footnotesize\\begin{array}{c|l}\\text{counts}&\\text{escape}\\\\\\hline2,1,1,0&\\text{move inside each block}\\\\3,1,0,0&\\text{move the two used blocks}\\end{array}$$ The first way works when no block holds $3$ points. Otherwise at most two blocks are used, and they can move onto the empty ones.",
      "answer": "The same split works when $H$ acts inside the blocks and $K$ on them, with $h:=\\mathbf m(H)$ and $t:=\\mathbf m(K)$. If one block holds $h$ points, the other $t-2$ points reach at most $t-2$ more blocks. For the upper bound, put a witness of size $h$ in each of $t$ blocks that form a witness for $K$. Two occupied blocks must coincide, and the sets inside them must meet.",
      "takeaway": "For the full wreath product the threshold lies between a sum and a product.",
      "formula": "h+t-1\\le\\mathbf m(H\\wr K)\\le ht",
      "symbols": {
        "H": "Group acting within a block.",
        "K": "Group permuting the blocks."
      }
    },
    {
      "page": 6,
      "from": 226,
      "to": 274,
      "key": "step15",
      "label": "Subgroups",
      "title": "The sum bound needs all the moves",
      "location": "§2.3 · Scope of Theorem I",
      "intro": "Theorem I is stated for every group that embeds in the wreath product. The upper bound does pass to smaller groups (Lemma 11). The lower bound used moves inside one block alone, and a smaller group may not have them. The following check is not in the paper.",
      "answer": "Rotate $57=3\\cdot19$ points. Singer’s construction [43] with $q=7$ gives a witness of size $8$: $$\\{0,1,3,13,32,36,43,52\\}\\pmod{57}.$$ The points that agree modulo $19$ form $19$ blocks of three, so the rotations embed in $\\mathrm{Sym}(3)\\wr\\mathrm{Sym}(19)$. These two groups have thresholds $2$ and $10$, so the stated lower bound would be $$2+10-1=11>8.$$ A rotation that moves one block moves them all. The proof does apply to the full wreath product.",
      "takeaway": "The lower bound holds for the full wreath product but not for every group embedded in it.",
      "symbols": {
        "H": "Group acting within a block.",
        "K": "Group permuting the blocks."
      }
    },
    {
      "page": 16,
      "from": 82,
      "to": 130,
      "key": "step16",
      "label": "Full block",
      "title": "Fill one block, touch the rest",
      "location": "§6 · Theorem J",
      "intro": "In a $4\\times4$ array, fill one column and mark one point in each other column. Wherever the full column lands, a marked point is waiting. This takes $4+3=7$ points, while a majority takes $9$.",
      "answer": "Why not fewer? Suppose a block holds $\\ell>a/2$ points. If another block holds at most $a-\\ell$, the two can swap places without overlap. If none does, then $$\\lvert A\\rvert\\ge\\ell+(b{-}1)(a-\\ell+1)\\ge a+b-1$$ with equality on the right at $\\ell=a$. The proof of Theorem J removes such a pair of blocks and repeats the argument. It finds that $a+b-1$ is optimal, with one family of exceptions.",
      "takeaway": "A full block and one point in every other block always meet their image.",
      "symbols": {
        "a": "Points per block.",
        "b": "Number of blocks."
      }
    },
    {
      "page": 17,
      "from": 658,
      "to": 770,
      "key": "step18",
      "label": "Majorities",
      "title": "Two majorities can save a point",
      "location": "§6 · Odd exceptions",
      "intro": "Take five blocks of three. Put two points in each of three blocks, six points instead of $3+5-1=7$. Here is one image: $$\\footnotesize\\begin{array}{c|ccccc}&1&2&{\\color{#b32b16}3}&4&5\\\\\\hline A&\\bullet\\bullet\\circ&\\circ\\bullet\\bullet&{\\color{#b32b16}\\bullet\\bullet\\circ}&\\circ\\circ\\circ&\\circ\\circ\\circ\\\\A^g&\\circ\\circ\\circ&\\circ\\circ\\circ&{\\color{#b32b16}\\circ\\bullet\\bullet}&\\bullet\\circ\\bullet&\\bullet\\bullet\\circ\\end{array}$$ Three blocks and three blocks out of five must share a block. Two points and two points out of three must then share a point.",
      "answer": "This is a majority of blocks with a majority inside each. Compare the two constructions: $$\\footnotesize\\begin{array}{c|cccc}a\\times b&3\\times3&3\\times4&3\\times5&5\\times5\\\\\\hline\\text{majorities}&{\\color{#b32b16}4}&6&{\\color{#b32b16}6}&9\\\\a+b-1&5&6&7&9\\end{array}$$ Two majorities win only when one side is $3$ and the other is odd, and they save exactly one point. Those are the exceptions in Theorem J.",
      "takeaway": "When one parameter is three and the other odd, the threshold is one less than the usual sum.",
      "symbols": {
        "a": "Points per block.",
        "b": "Number of blocks."
      }
    },
    {
      "page": 19,
      "from": 222,
      "to": 372,
      "key": "step20",
      "label": "Cycles",
      "title": "Each move frees only a few half-sets",
      "location": "§7.1 · Lemma 21",
      "intro": "When can a group of even degree $n$ reach the maximum $n/2+1$? Every set of $n/2$ points must then move onto its complement. So each chosen point steps onto an empty one, and the two kinds alternate along every cycle. Filled points are chosen below, and the rings follow them for one step.",
      "answer": "An even cycle allows two patterns, so a move with $c$ cycles, all even, frees exactly $2^c$ half-sets (Lemma 21 [17]). Since $c\\le n/2$, freeing all the half-sets takes many moves (Lemma 22): $$\\lvert G\\rvert\\cdot2^{n/2}\\ge\\binom n{n/2}.$$ For $n=24$ this asks for at least $661$ moves. The requirement grows exponentially.",
      "takeaway": "A group at the maximum must have exponentially many moves."
    },
    {
      "page": 21,
      "from": 82,
      "to": 216,
      "key": "step22",
      "label": "Exceptions",
      "title": "Large primitive groups have too few moves",
      "location": "§7.1 · Computational search",
      "intro": "Apart from one product-type family, treated separately, a primitive group of degree above $24$ has at most $n^{1+\\log_2n}$ elements [29]. Compare that with the number needed in even degree, which Stirling’s formula estimates [37]. Roughly, $$\\footnotesize\\begin{array}{c|ccc}n&32&100&200\\\\\\hline\\text{needed}&9\\cdot10^3&9\\cdot10^{13}&7\\cdot10^{28}\\\\\\text{available}&1\\cdot10^9&2\\cdot10^{15}&8\\cdot10^{19}\\end{array}$$ From even degree $116$ and odd degree $147$ on, the group is too small.",
      "answer": "For the remaining degrees the authors searched the Magma catalogue [9, 16, 39, 40, 42]. Apart from the natural symmetric and alternating actions, only $\\mathrm{AGL}(5,2)$ passed the counting test above degree $24$. Random sampling then found a $15$-point witness [5], which is below the maximum of $17$. The authors believe $15$ is exact but do not prove it. Lemma 20 lists the groups that do reach the maximum.",
      "takeaway": "Counting leaves finitely many degrees to search, and a 15-point witness settles the last large case."
    },
    {
      "page": 30,
      "from": 82,
      "to": 257,
      "key": "step25",
      "label": "Two blocks",
      "title": "Only blocks of two, or two blocks, reach the maximum",
      "location": "§7.2.2 · Lemma 37",
      "intro": "With $b$ blocks of size $a$, the threshold is at most $a+b-1$. On twelve points the maximum is $7$: $$\\footnotesize\\begin{array}{c|cccc}a\\times b&2\\times6&3\\times4&4\\times3&6\\times2\\\\\\hline a+b-1&{\\color{#b32b16}7}&6&6&{\\color{#b32b16}7}\\end{array}$$ When $a,b\\ge3$ the sum falls below the maximum. The one tie is $3\\times3$, and there Theorem J gives $4$ rather than $5$.",
      "answer": "For two blocks, the action inside them is not the whole story. Take two blocks of twelve points and a set of twelve points, with parts $S$ and $T$ in the two blocks. To move it off itself by swapping the blocks we need $$\\footnotesize\\begin{array}{c|l}M_{12}\\wr C_2&S^{g}=T^{\\mathrm c},\\quad T^{h}=S^{\\mathrm c}\\\\M_{12}\\times C_2&S^{g}=T^{\\mathrm c},\\quad T^{g}=S^{\\mathrm c}\\end{array}$$ In the first group $g$ and $h$ are chosen separately. In the second the same $g$ must do both. By computer the authors find that the first group reaches the maximum $13$ and the second does not. Lemma 31 and Lemma 37 give the full lists.",
      "takeaway": "The same action on each block can give different thresholds, depending on whether the blocks move independently."
    },
    {
      "page": 30,
      "from": 586,
      "to": 723,
      "key": "step26",
      "label": "A common core",
      "title": "The star again, for larger sets",
      "location": "§8.1 · Lemma 39",
      "intro": "Move four-element subsets of eight letters. Take all the sets that contain $\\{1,2\\}$. If a permutation sends $\\{1,2\\}$ to $\\{5,6\\}$, then $$\\{1,2,5,6\\}$$ contains both pairs, so it lies in the family and in its image. The family has $\\binom62=15$ of the $\\binom84=70$ sets, while a majority would take $36$.",
      "answer": "For $k$-subsets of $m$ letters, fix $r:=\\lfloor k/2\\rfloor$ of them. Two such cores always fit in one $k$-set, which proves Lemma 39. With $k=2$ this is the star. For fixed $k$ and large $m$, the family grows like $m^{k-r}$ and the number of points like $m^k$. Even $k$ gives the square-root scale, while $k=3$ gives only $n^{2/3}$. Lemma 40 does the same with subspaces [11].",
      "takeaway": "Fix half of each set, and any two copies of the fixed part fit into one set.",
      "formula": "\\lvert A\\rvert=\\binom{m-r}{k-r}"
    },
    {
      "page": 38,
      "from": 82,
      "to": 301,
      "key": "step34",
      "label": "Extra moves",
      "title": "One coordinate disappears",
      "location": "§8.2 · Outer automorphisms",
      "intro": "In Theorem L the points are $k$-tuples from a nonabelian simple group $T$, where multiplying all entries on the left by the same element changes nothing. Use this to make the last entry $1$: $$(t_1,t_2,t_3)\\sim(t_3^{-1}t_1,\\;t_3^{-1}t_2,\\;1).$$ Only $k-1$ entries remain free, so $n=\\lvert T\\rvert^{k-1}$.",
      "answer": "Let $B$ be a witness for $T$ containing $1$. The authors take all tuples with free entries in $B$, then add their images under left multiplication and outer automorphisms [22]. This costs a factor $\\lvert T\\rvert$, and for Lie type a factor $\\log_2\\lvert T\\rvert$. Page 38 replaces that logarithm by $\\frac1k\\log_2n$, but the formula above has $k-1$. For $\\lvert T\\rvert=60$ and $k=3$, $$\\begin{aligned}\\tfrac12\\log_23600&=5.91=\\log_260,\\\\\\tfrac13\\log_23600&=3.94.\\end{aligned}$$ So the last step of the printed bound needs a correction.",
      "takeaway": "Normalising one coordinate leaves k−1 free entries, which changes the logarithm in Theorem L.",
      "formula": "\\log_2\\lvert T\\rvert=\\frac{\\log_2n}{k-1}",
      "symbols": {
        "k": "Number of simple factors.",
        "T": "Nonabelian simple factor."
      }
    },
    {
      "page": 11,
      "from": 82,
      "to": 241,
      "key": "step36",
      "label": "Product action",
      "title": "From points to tuples",
      "location": "§3.2 · Theorem M",
      "intro": "Under all permutations of $\\{1,2,3\\}$, the set $\\{1,2\\}$ is a witness. Now move pairs, changing each coordinate separately. The four pairs with entries in $\\{1,2\\}$ form a witness, because each coordinate meets on its own: $$\\{1,2\\}^2\\cap\\{2,3\\}^2=\\{(2,2)\\}.$$ Permuting the coordinates leaves the square unchanged.",
      "answer": "In general this gives Theorem M. If $H$ has a witness of size $C\\sqrt d$ on $d$ points, then on $n=d^b$ tuples $$(C\\sqrt d)^b=C^b\\sqrt n.$$ The square root survives, but the constant is raised to the power $b$. Theorem C forces $C\\ge1$, so this estimate keeps the constant only when $C=1$. Corollary N and Corollary O claim the same constant for two further types of primitive group [26, 35], which needs a further argument.",
      "takeaway": "Products keep the square root but raise the constant to a power.",
      "symbols": {
        "b": "Tuple length.",
        "d": "Number of possible entries."
      }
    },
    {
      "page": 7,
      "from": 82,
      "to": 239,
      "key": "step37",
      "label": "Open question",
      "title": "How far does the square root reach?",
      "location": "§2.4 · Question 7",
      "intro": "Leave out the symmetric and alternating groups in their natural actions. Does one constant $C$ bound $\\mathbf m(G)/\\sqrt n$ for every other primitive group? In essence this is Question 7, and it is open.",
      "answer": "Projective three-space shows the difficulty. Two planes always meet, but two lines can miss each other. Over the field with two elements there are fifteen points: $$\\sqrt{15}\\approx3.9\\qquad\\underbrace{7}_{\\text{a plane}}\\qquad\\underbrace{8}_{\\text{a majority}}$$ Over larger fields a plane has about $n^{2/3}$ points, well above $\\sqrt n$. Perhaps a cleverer set does better. For the star, showing that nothing smaller works took a theorem of its own.",
      "takeaway": "Whether one constant works for all other primitive groups is open.",
      "layout": "finale"
    }
  ],
  "results": [
    {
      "page": 4,
      "from": 131,
      "to": 249,
      "id": "C",
      "label": "Theorem C",
      "formal": "For a transitive action of degree $n$, put $s:=\\lvert G_\\alpha\\rvert$. Then\n@\\mathbf m(G)\\ge\\frac1{2s}+\\sqrt{n-\\frac1s+\\frac1{4s^2}}.",
      "plain": "For a transitive action of degree $n$, put $s:=\\lvert G_\\alpha\\rvert$. Then\n@\\mathbf m(G)\\ge\\frac1{2s}+\\sqrt{n-\\frac1s+\\frac1{4s^2}}.\nEquality characterises regular collineation groups of projective planes in the paper’s convention. Over all transitive groups the lower limit of the minimum divided by $\\sqrt n$ is one."
    },
    {
      "page": 4,
      "from": 290,
      "to": 357,
      "id": "B",
      "label": "Inequality B",
      "formal": "Every transitive group of degree $n$ satisfies $\\mathbf m(G)\\le\\lfloor n/2\\rfloor+1$.",
      "plain": "Every transitive group of degree $n$ satisfies $\\mathbf m(G)\\le\\lfloor n/2\\rfloor+1$.\nTwo majorities must overlap."
    },
    {
      "page": 4,
      "from": 442,
      "to": 634,
      "id": "D",
      "label": "Theorem D",
      "formal": "At the upper bound, a transitive group is primitive, preserves pairs, or preserves two equal blocks. Above degree 24 the relevant action on points, pairs or one block contains the alternating group in its natural action.",
      "plain": "At the upper bound, a transitive group is primitive, preserves pairs, or preserves two equal blocks. Above degree 24 the relevant action on points, pairs or one block contains the alternating group in its natural action.\nThese are necessary conditions. The action inside the blocks can still prevent separation."
    },
    {
      "page": 4,
      "from": 665,
      "to": 706,
      "id": "E",
      "label": "Theorem E",
      "formal": "For the maximum over transitive groups of degree $n$, $F_{\\mathrm{tr}}(n)/n\\to 1/2$.",
      "plain": "For the maximum over transitive groups of degree $n$, $F_{\\mathrm{tr}}(n)/n\\to 1/2$.\nThe natural symmetric action attains the majority bound in every degree."
    },
    {
      "page": 5,
      "from": 126,
      "to": 222,
      "id": "F",
      "label": "Theorem F",
      "formal": "Every regular action of degree $n$ satisfies $\\mathbf m(G)\\le 4\\sqrt{n/3}$.",
      "plain": "Every regular action of degree $n$ satisfies $\\mathbf m(G)\\le 4\\sqrt{n/3}$.\nThe lower limit for the regular minimum divided by $\\sqrt n$ is one. The corresponding upper limit for the maximum is at most $4/\\sqrt3$."
    },
    {
      "page": 5,
      "from": 534,
      "to": 651,
      "id": "G",
      "label": "Corollary G",
      "formal": "For each positive integer $d$, primitive groups of degree $n$ with least nontrivial subdegree at most $d$ satisfy $\\mathbf m(G)\\le c(d)\\sqrt n$.",
      "plain": "For each positive integer $d$, primitive groups of degree $n$ with least nontrivial subdegree at most $d$ satisfy $\\mathbf m(G)\\le c(d)\\sqrt n$.\nOne small nontrivial orbit of a point stabiliser controls its order."
    },
    {
      "page": 5,
      "from": 657,
      "to": 776,
      "id": "H",
      "label": "Corollary H",
      "formal": "For a connected graph of valency at most $d$ on $n$ vertices and a 2-arc-transitive automorphism group $G$, $\\mathbf m(G)\\le c(d)\\sqrt n$ in the vertex action.",
      "plain": "For a connected graph of valency at most $d$ on $n$ vertices and a 2-arc-transitive automorphism group $G$, $\\mathbf m(G)\\le c(d)\\sqrt n$ in the vertex action.\nThe constant depends only on the valency bound."
    },
    {
      "page": 6,
      "from": 226,
      "to": 274,
      "id": "I",
      "label": "Theorem I",
      "formal": "For a transitive subgroup $G$ of the imprimitive wreath product $H\\wr K$, v2 states, with $h:=\\mathbf m(H)$ and $t:=\\mathbf m(K)$,\n@h+t-1\\le\\mathbf m(G)\\le ht.",
      "plain": "For a transitive subgroup $G$ of the imprimitive wreath product $H\\wr K$, v2 states, with $h:=\\mathbf m(H)$ and $t:=\\mathbf m(K)$,\n@h+t-1\\le\\mathbf m(G)\\le ht.\nThe upper bound passes to subgroups. The lower proof uses the full wreath product and fails for arbitrary embeddings."
    },
    {
      "page": 6,
      "from": 469,
      "to": 588,
      "id": "J",
      "label": "Theorem J",
      "formal": "On $b$ blocks of size $a$, with $a,b\\ge2$, the full symmetric wreath product has threshold $a+b-1$, except when one parameter is three and the other odd. Then it is $a+b-2$.",
      "plain": "On $b$ blocks of size $a$, with $a,b\\ge2$, the full symmetric wreath product has threshold $a+b-1$, except when one parameter is three and the other odd. Then it is $a+b-2$.\nEvery transitive subgroup preserving those blocks inherits the upper bound."
    },
    {
      "page": 7,
      "from": 684,
      "to": 722,
      "id": "K",
      "label": "Theorem K",
      "formal": "For primitive almost simple groups in standard actions, Table 1 gives the paper’s upper estimates by socle and domain, with Tables 2 and 3 detailing the marked rows.",
      "plain": "For primitive almost simple groups in standard actions, Table 1 gives the paper’s upper estimates by socle and domain, with Tables 2 and 3 detailing the marked rows.\nThe exponent depends on the geometric object being moved. The reading flags counting issues in the printed estimates."
    },
    {
      "page": 9,
      "from": 82,
      "to": 179,
      "id": "L",
      "label": "Theorem L",
      "formal": "For a quasiprimitive simple diagonal group with socle $T^k$, $k\\ge3$, set $n:=\\lvert T\\rvert^{k-1}$ and $\\epsilon:=1$ for Lie type, zero otherwise. The printed bound is\n@\\mathbf m(G)\\le4(16/3)^{(k-1)/2}n^{1/2+1/(k-1)}\\left(\\frac{\\log_2 n}{4k}\\right)^\\epsilon.",
      "plain": "For a quasiprimitive simple diagonal group with socle $T^k$, $k\\ge3$, set $n:=\\lvert T\\rvert^{k-1}$ and $\\epsilon:=1$ for Lie type, zero otherwise. The printed bound is\n@\\mathbf m(G)\\le4(16/3)^{(k-1)/2}n^{1/2+1/(k-1)}\\left(\\frac{\\log_2 n}{4k}\\right)^\\epsilon.\nThe substitution on page 38 gives a denominator of $4(k-1)$ in the Lie type factor. The displayed constant needs an additional argument."
    },
    {
      "page": 9,
      "from": 287,
      "to": 325,
      "id": "M",
      "label": "Theorem M",
      "formal": "For $H\\wr K$ acting on functions from $\\Gamma$ to the domain of $H$, with $K$ permuting $\\Gamma$,\n@\\mathbf m(H\\wr K)\\le\\mathbf m(H)^{\\lvert\\Gamma\\rvert}.",
      "plain": "For $H\\wr K$ acting on functions from $\\Gamma$ to the domain of $H$, with $K$ permuting $\\Gamma$,\n@\\mathbf m(H\\wr K)\\le\\mathbf m(H)^{\\lvert\\Gamma\\rvert}.\nTake all tuples whose entries belong to one minimum witness."
    },
    {
      "page": 9,
      "from": 372,
      "to": 485,
      "id": "N",
      "label": "Corollary N",
      "formal": "Under the stated square-root limsup hypothesis with constant $C$ for primitive almost simple groups of nonalternating socle, v2 claims a limsup at most $C$ for product actions without alternating socle factors.",
      "plain": "Under the stated square-root limsup hypothesis with constant $C$ for primitive almost simple groups of nonalternating socle, v2 claims a limsup at most $C$ for product actions without alternating socle factors.\nThe hypothesis is conditional. Taking powers in Theorem M also raises the constant to a power."
    },
    {
      "page": 9,
      "from": 491,
      "to": 597,
      "id": "O",
      "label": "Corollary O",
      "formal": "Under the analogous hypothesis for primitive simple diagonal groups, v2 claims a square-root limsup at most $C$ for primitive compound diagonal groups.",
      "plain": "Under the analogous hypothesis for primitive simple diagonal groups, v2 claims a square-root limsup at most $C$ for primitive compound diagonal groups.\nAs in Corollary N, the same constant does not follow directly from the product estimate."
    },
    {
      "page": 10,
      "from": 112,
      "to": 144,
      "id": "11",
      "label": "Lemma 11",
      "formal": "For transitive $H\\le G$ on the same domain, $\\mathbf m(H)\\le\\mathbf m(G)$.",
      "plain": "For transitive $H\\le G$ on the same domain, $\\mathbf m(H)\\le\\mathbf m(G)$.\nA witness against all of $G$ also works against $H$."
    },
    {
      "page": 10,
      "from": 283,
      "to": 319,
      "id": "12",
      "label": "Lemma 12",
      "formal": "For $N$ normal in transitive $G$, the threshold on the $N$-orbits is at most $\\mathbf m(G)$ whenever the quotient action is nontrivial.",
      "plain": "For $N$ normal in transitive $G$, the threshold on the $N$-orbits is at most $\\mathbf m(G)$ whenever the quotient action is nontrivial.\nSeparating occupied orbits separates their points."
    },
    {
      "page": 11,
      "from": 290,
      "to": 342,
      "id": "13",
      "label": "Lemma 13",
      "formal": "For core-free $H\\le K\\le G$, let $m_H,m_K$ denote the thresholds on right cosets. Then $m_H/[K:H]\\le m_K\\le m_H$.",
      "plain": "For core-free $H\\le K\\le G$, let $m_H,m_K$ denote the thresholds on right cosets. Then $m_H/[K:H]\\le m_K\\le m_H$.\nProject a witness down or lift whole fibres up."
    },
    {
      "page": 12,
      "from": 273,
      "to": 328,
      "id": "14",
      "label": "Lemma 14",
      "formal": "For families paired by the same groups with nested stabilisers of bounded index, the paper compares their minima and maxima up to bounded factors.",
      "plain": "For families paired by the same groups with nested stabilisers of bounded index, the paper compares their minima and maxima up to bounded factors.\nThe pointwise comparison uses corresponding degrees, which can differ by the stabiliser index. Arbitrary families need care when taking extrema."
    },
    {
      "page": 12,
      "from": 441,
      "to": 495,
      "id": "15",
      "label": "Lemma 15",
      "formal": "For $A,B\\subseteq\\Omega$ and transitive $G$,\n@\\frac1{\\lvert G\\rvert}\\sum_{g\\in G}\\lvert A\\cap B^g\\rvert=\\frac{\\lvert A\\rvert\\lvert B\\rvert}{\\lvert\\Omega\\rvert}.",
      "plain": "For $A,B\\subseteq\\Omega$ and transitive $G$,\n@\\frac1{\\lvert G\\rvert}\\sum_{g\\in G}\\lvert A\\cap B^g\\rvert=\\frac{\\lvert A\\rvert\\lvert B\\rvert}{\\lvert\\Omega\\rvert}.\nEvery point of the moving set lands uniformly on the domain."
    },
    {
      "page": 13,
      "from": 710,
      "to": 795,
      "id": "17",
      "label": "Remark 17",
      "formal": "Under right translation on $G$, a set $A$ meets every image precisely when $A^{-1}A=G$.",
      "plain": "Under right translation on $G$, a set $A$ meets every image precisely when $A^{-1}A=G$.\nInverting the set gives the difference basis convention of Definition 5."
    },
    {
      "page": 15,
      "from": 171,
      "to": 289,
      "id": "19",
      "label": "Remark 19",
      "formal": "If point stabilisers have order at most $c$, then $\\sqrt n\\le\\mathbf m(G)\\le4\\sqrt{cn/3}$.",
      "plain": "If point stabilisers have order at most $c$, then $\\sqrt n\\le\\mathbf m(G)\\le4\\sqrt{cn/3}$.\nThe regular action has at most $cn$ points."
    },
    {
      "page": 18,
      "from": 254,
      "to": 444,
      "id": "20",
      "label": "Lemma 20",
      "formal": "Primitive equality holds precisely for the natural symmetric and alternating actions and the listed exceptions in degrees $5,6,7,8,9,10,12,14,16,24$.",
      "plain": "Primitive equality holds precisely for the natural symmetric and alternating actions and the listed exceptions in degrees $5,6,7,8,9,10,12,14,16,24$.\nThe printed list identifies the individual actions in each exceptional degree."
    },
    {
      "page": 18,
      "from": 493,
      "to": 661,
      "id": "21",
      "label": "Lemma 21",
      "formal": "At equality let $r$ count orbits on sets of size $\\lfloor n/2\\rfloor$ and $c(g)$ count cycles. For even $n$, summing $2^{c(g)}$ over permutations with only even-length cycles gives $r\\lvert G\\rvert$. For odd $n$, sum $2^{c(g)-1}\\ell(g)$ over permutations with one odd cycle of length $\\ell(g)$. The sum lies between $r\\lvert G\\rvert$ and $\\lceil n/2\\rceil r\\lvert G\\rvert$.",
      "plain": "At equality let $r$ count orbits on sets of size $\\lfloor n/2\\rfloor$ and $c(g)$ count cycles. For even $n$, summing $2^{c(g)}$ over permutations with only even-length cycles gives $r\\lvert G\\rvert$. For odd $n$, sum $2^{c(g)-1}\\ell(g)$ over permutations with one odd cycle of length $\\ell(g)$. The sum lies between $r\\lvert G\\rvert$ and $\\lceil n/2\\rceil r\\lvert G\\rvert$.\nEach even cycle permits just two alternating choices."
    },
    {
      "page": 20,
      "from": 112,
      "to": 210,
      "id": "22",
      "label": "Lemma 22",
      "formal": "At equality put $j:=\\lfloor n/2\\rfloor$. Then $\\lvert G\\rvert\\ge\\binom nj/2^j$ for even degree and $\\lvert G\\rvert\\ge\\binom nj/(n2^j)$ for odd degree.",
      "plain": "At equality put $j:=\\lfloor n/2\\rfloor$. Then $\\lvert G\\rvert\\ge\\binom nj/2^j$ for even degree and $\\lvert G\\rvert\\ge\\binom nj/(n2^j)$ for odd degree.\nCovering every half-sized set requires exponentially many moves."
    },
    {
      "page": 21,
      "from": 347,
      "to": 385,
      "id": "23",
      "label": "Lemma 23",
      "formal": "If transitive $G$ can map any $k$-set onto any disjoint $k$-set and $2k\\lt n$, it is $k$-homogeneous.",
      "plain": "If transitive $G$ can map any $k$-set onto any disjoint $k$-set and $2k\\lt n$, it is $k$-homogeneous.\nDisjoint moves connect all sets of that size."
    },
    {
      "page": 22,
      "from": 583,
      "to": 649,
      "id": "25",
      "label": "Lemma 25",
      "formal": "For a transitive group preserving pairs with trivial kernel on the pairs, the point action is a coset action of a core-free index-two subgroup of a pair stabiliser.",
      "plain": "For a transitive group preserving pairs with trivial kernel on the pairs, the point action is a coset action of a core-free index-two subgroup of a pair stabiliser.\nChoosing one of two points halves its stabiliser."
    },
    {
      "page": 23,
      "from": 395,
      "to": 458,
      "id": "28",
      "label": "Lemma 28",
      "formal": "For a transitive group preserving pairs, if the nontrivial flip kernel has an intransitive complement, the action is the split construction on page 23.",
      "plain": "For a transitive group preserving pairs, if the nontrivial flip kernel has an intransitive complement, the action is the split construction on page 23.\nThe two orbits of the complement label the two sides of every pair."
    },
    {
      "page": 23,
      "from": 704,
      "to": 766,
      "id": "30",
      "label": "Lemma 30",
      "formal": "With even-flip kernel and induced group $H$ on pairs, the action splits as the even flips extended by $H$, or has flip parity prescribed by an index-two subgroup of $H$.",
      "plain": "With even-flip kernel and induced group $H$ on pairs, the action splits as the even flips extended by $H$, or has flip parity prescribed by an index-two subgroup of $H$.\nThe second possibility is Construction 29."
    },
    {
      "page": 24,
      "from": 281,
      "to": 689,
      "id": "31",
      "label": "Lemma 31",
      "formal": "For $m\\ge2$ pairs, the threshold is $m+1$ precisely for the actions in cases (i)–(vii) on page 24.",
      "plain": "For $m\\ge2$ pairs, the threshold is $m+1$ precisely for the actions in cases (i)–(vii) on page 24.\nThe list specifies both the permitted flips and the group moving the pairs, including six exceptional actions of degrees eight and sixteen."
    },
    {
      "page": 27,
      "from": 640,
      "to": 694,
      "id": "34",
      "label": "Lemma 34",
      "formal": "For a diagonal copy of $H$ on two layers and a layer swap whose square belongs to that copy, the paper asserts a representation by Construction 33.",
      "plain": "For a diagonal copy of $H$ on two layers and a layer swap whose square belongs to that copy, the paper asserts a representation by Construction 33.\nThe proof assumes normalisation. Membership of the square alone does not generally imply that property."
    },
    {
      "page": 28,
      "from": 285,
      "to": 333,
      "id": "36",
      "label": "Lemma 36",
      "formal": "For two blocks with primitive almost simple induced group $H$ and socle $T$, the paper gives the alternatives $T\\wr C_2\\le G\\le H\\wr C_2$ or the diagonal extension of Construction 33.",
      "plain": "For two blocks with primitive almost simple induced group $H$ and socle $T$, the paper gives the alternatives $T\\wr C_2\\le G\\le H\\wr C_2$ or the diagonal extension of Construction 33.\nThe distinction is whether the two copies of the simple group can move independently."
    },
    {
      "page": 28,
      "from": 535,
      "to": 795,
      "id": "37",
      "label": "Lemma 37",
      "formal": "For two blocks of size $m\\ge2$, the paper lists the actions with threshold $m+1$ in cases (i)–(xi) on pages 28–29.",
      "plain": "For two blocks of size $m\\ge2$, the paper lists the actions with threshold $m+1$ in cases (i)–(xi) on pages 28–29.\nThe list continues on page 29 with database identifiers for degrees eight through eighteen."
    },
    {
      "page": 30,
      "from": 432,
      "to": 482,
      "id": "39",
      "label": "Lemma 39",
      "formal": "On $k$-subsets of $m$ letters with $2\\le k\\lt m$, put $r:=\\lfloor k/2\\rfloor$. Both the alternating and symmetric actions have threshold at most $\\binom{m-r}{k-r}$.",
      "plain": "On $k$-subsets of $m$ letters with $2\\le k\\lt m$, put $r:=\\lfloor k/2\\rfloor$. Both the alternating and symmetric actions have threshold at most $\\binom{m-r}{k-r}$.\nSpecify a common core small enough that two copies fit."
    },
    {
      "page": 31,
      "from": 187,
      "to": 258,
      "id": "40",
      "label": "Lemma 40",
      "formal": "For the linear subspace action on $k$-spaces with $k\\le d/2$, the bound is the number of $(k-r)$-spaces in dimension $d-r$, where $r:=\\lfloor k/2\\rfloor$. Parts (ii) and (iii) treat complements and flags.",
      "plain": "For the linear subspace action on $k$-spaces with $k\\le d/2$, the bound is the number of $(k-r)$-spaces in dimension $d-r$, where $r:=\\lfloor k/2\\rfloor$. Parts (ii) and (iii) treat complements and flags.\nThe quotient by a fixed core counts its extensions. Page 32 warrants care for pairs."
    },
    {
      "page": 33,
      "from": 191,
      "to": 240,
      "id": "41",
      "label": "Lemma 41",
      "formal": "For classical groups of nonlinear socle on totally isotropic or totally singular $k$-spaces, the proposed witness consists of those perpendicular to a fixed space of dimension Witt index minus $k$.",
      "plain": "For classical groups of nonlinear socle on totally isotropic or totally singular $k$-spaces, the proposed witness consists of those perpendicular to a fixed space of dimension Witt index minus $k$.\nTable 2 reports counts. The projection to a quotient on page 34 can have multiple lifts."
    },
    {
      "page": 34,
      "from": 319,
      "to": 371,
      "id": "42",
      "label": "Lemma 42",
      "formal": "For classical groups of nonlinear socle on nondegenerate subspaces, the paper proposes the subspaces containing a fixed nondegenerate core of the type and dimension specified on page 34.",
      "plain": "For classical groups of nonlinear socle on nondegenerate subspaces, the paper proposes the subspaces containing a fixed nondegenerate core of the type and dimension specified on page 34.\nTable 3 separates nine cases. Extending a span requires control of its restricted form as well as its dimension."
    }
  ],
  "definitions": {
    "Action": "The rule assigning a permutation of the domain to each group element.",
    "Degree": "The number $n:=\\lvert\\Omega\\rvert$ of points in the action.",
    "Transitive": "Any point can be moved to any other point.",
    "Self-separable": "Some allowed move takes the set to a disjoint image.",
    "Witness|witnesses|non-self-separable": "A set meeting every allowed image of itself.",
    "Threshold": "The minimum cardinality $\\mathbf m(G)$ of a witness for this action.",
    "Point stabiliser|stabiliser": "The subgroup $G_\\alpha$ of moves fixing the chosen point $\\alpha$.",
    "Regular": "A transitive action in which only the identity fixes a given point.",
    "Orbit|orbits": "The set of images of one object under all group elements.",
    "Subdegree": "The size of an orbit of a point stabiliser on the domain.",
    "Block|blocks": "A set whose images are equal to it or disjoint from it.",
    "Block system": "An invariant partition of the domain into blocks.",
    "Primitive": "Transitive with no invariant partition except singletons and the whole domain.",
    "Imprimitive": "Transitive with a nontrivial block system.",
    "Quasiprimitive": "Every nontrivial normal subgroup acts transitively.",
    "Coset|cosets": "A right coset $Hx$ consists of all products $hx$ for $h\\in H$.",
    "Core-free": "The intersection of all conjugates of the subgroup is trivial, so its coset action is faithful.",
    "Fibre|fibres": "The points projecting to the same point under a map.",
    "Difference basis": "A subset $D$ with $DD^{-1}=G$. Each element is a quotient of two entries.",
    "Difference set": "A difference basis in which every nonidentity element has exactly one ordered representation.",
    "Collineation": "A permutation of projective points that preserves lines.",
    "Projective plane": "A point and line geometry in which two distinct points determine a line and two distinct lines meet once.",
    "2-arc-transitive": "Transitive on ordered triples of consecutive adjacent vertices with distinct endpoints.",
    "Graph-restrictive": "A local permutation group that forces a uniform bound on vertex stabiliser orders in the connected vertex-transitive setting.",
    "Wreath product": "Independent copies of a group together with another group permuting the copies. Its block and tuple actions have different degrees.",
    "Product action": "The wreath product acting on tuples by changing entries and permuting coordinates.",
    "Kernel": "The subgroup acting trivially on every object in the induced action.",
    "Homogeneity|homogeneous": "At level $k$, transitivity on the unordered subsets of size $k$.",
    "Socle": "The subgroup generated by all minimal nontrivial normal subgroups.",
    "Almost simple": "A group between a nonabelian simple group and its automorphism group.",
    "Simple diagonal": "An action on cosets of the diagonal subgroup of a direct power of a nonabelian simple group.",
    "Standard action": "In §8.1, a subset action for symmetric or alternating groups, or a specified subspace action for classical groups.",
    "Totally isotropic": "The form vanishes on every pair of vectors of the subspace.",
    "Totally singular": "The quadratic form vanishes on every vector of the subspace.",
    "Nondegenerate": "For a bilinear form the only vector perpendicular to the entire subspace within it is zero.",
    "Witt index": "The largest dimension of a totally isotropic or totally singular subspace in the given geometry.",
    "Flag|flags": "A nested sequence of subspaces.",
    "Outer automorphisms": "Automorphisms modulo those induced by conjugation inside the group."
  },
  "symbols": {
    "G": "Permutation group under study.",
    "g": "An allowed group element.",
    "Ω": "Domain of the action.",
    "n": "Number of points in the action.",
    "A": "Subset being tested for separation.",
    "α": "A chosen point of the domain."
  },
  "references": [
    {
      "a": "J. Araújo, P. J. Cameron, and B. Steinberg",
      "t": "Between primitive and 2-transitive: Synchronization and its friends",
      "v": "EMS Surveys in Mathematical Sciences, 4:101–184, 2017",
      "role": "Gives the version of the separation lemma proved as Lemma 15."
    },
    {
      "a": "T. O. Banakh and V. M. Gavrylkiv",
      "t": "Difference bases in cyclic groups",
      "v": "Journal of Algebra and its Applications, 18(5):1950081, 18, 2019",
      "role": "Studies minimum difference bases for cyclic translations."
    },
    {
      "a": "T. O. Banakh and V. M. Gavrylkiv",
      "t": "Difference bases in dihedral groups",
      "v": "International Journal of Group Theory, 8(1):43–50, 2019",
      "role": "Treats the dihedral case of the regular action problem."
    },
    {
      "a": "T. O. Banakh and V. M. Gavrylkiv",
      "t": "Difference bases in finite Abelian groups",
      "v": "Acta Scientiarum Mathematicarum (Szeged), 85(1-2):119–137, 2019",
      "role": "Gives the sharper estimate on page 14 for Abelian p-groups with p at least eleven."
    },
    {
      "a": "M. Barbieri, M. Lekše, P. Potočnik, and K. Rékvenyi",
      "t": "Code supporting the paper “Separating subsets from their images”",
      "v": "https://github.com/barb-maTHrco/Separating-subsets-from-their-images, 2025. commit be22e74",
      "role": "Supplies the authors’ search code and witnesses for the small-degree cases in §7."
    },
    {
      "a": "A. Bernshteyn and M. Tait",
      "t": "Improved lower bound for difference bases",
      "v": "Journal of Number Theory, 205:50–58, 2019",
      "role": "Improves lower bounds in the integer interval version of the difference problem."
    },
    {
      "a": "E. A. Bertram and M. Herzog",
      "t": "On medium-size subgroups and bases of finite groups",
      "v": "Journal of Combinatorial Theory, Series A, 57(1):1–14, 1991",
      "role": "Connects subgroup size with short product decompositions."
    },
    {
      "a": "B. J. Birch, R. G. Burns, S. O. Macdonald, and P. M. Neumann",
      "t": "On the orbit-sizes of permutation groups containing elements separating finite subsets",
      "v": "Bulletin of the Australian Mathematical Society, 14(1):7–10, 1976",
      "role": "Traces the separation argument to bounds on orbit sizes."
    },
    {
      "a": "W. Bosma, J. Cannon, and C. Playoust",
      "t": "The Magma algebra system. I. The user language",
      "v": "Journal of Symbolic Computation, 24(3-4):235–265, 1997. Computational algebra and number theory (London, 1993)",
      "role": "Documents Magma, used to search the libraries of transitive and primitive groups."
    },
    {
      "a": "R. Brauer and K. A. Fowler",
      "t": "Groups of even order",
      "v": "Annals of Mathematics, 62(2):565–583, 1955",
      "role": "Supplies the cube-root subgroup estimate discussed for groups of even order."
    },
    {
      "a": "T. C. Burness and M. Giudici",
      "t": "Classical Groups, Derangements and Primes",
      "v": "Australian Mathematical Society Lecture Series. Cambridge University Press, 2016",
      "role": "Gives the classical action conventions and subspace counts used in Tables 2 and 3."
    },
    {
      "a": "D. Burns and S. Schuster",
      "t": "Every (p, p − 2) graph is contained in its complement",
      "v": "Journal of Graph Theory, 1(3):277–279, 1977",
      "role": "Proves that every graph on p vertices with at most p − 2 edges packs twice."
    },
    {
      "a": "P. J. Cameron",
      "t": "Finite permutation groups and finite simple groups",
      "v": "The Bulletin of the London Mathematical Society, 13(1):1–22, 1981",
      "role": "Restricts the possibilities for highly homogeneous actions in §7.2."
    },
    {
      "a": "P. J. Cameron, C. E. Praeger, J. Saxl, and G. M. Seitz",
      "t": "On the Sims conjecture and distance transitive graphs",
      "v": "The Bulletin of the London Mathematical Society, 15(5):499–506, 1983",
      "role": "Bounds point stabilisers in terms of a nontrivial subdegree for Corollary G."
    },
    {
      "a": "P. Potočnik, P. Spiga, and G. Verret",
      "t": "On graph-restrictive permutation groups",
      "v": "Journal of Combinatorial Theory. Series B, 102(3):820–831, 2012",
      "role": "Proposes extending the local stabiliser bound to all semiprimitive local groups."
    },
    {
      "a": "H. J. Coutts, M. Quick, and C. M. Roney-Dougal",
      "t": "The primitive permutation groups of degree less than 4096",
      "v": "Communications in Algebra, 39(10):3526–3546, 2011",
      "role": "Underlies the primitive group database used to check Lemma 20."
    },
    {
      "a": "J. D. Dixon and B. Mortimer",
      "t": "Permutation groups, volume 163 of Graduate Texts in Mathematics",
      "v": "Springer-Verlag, New York, 1996",
      "role": "Supplies orbit counting for Lemma 21 and homogeneity results for the block cases."
    },
    {
      "a": "W. Feit and J. G. Thompson",
      "t": "Solvability of groups of odd order",
      "v": "Pacific Journal of Mathematics, 13:775–1029, 1963",
      "role": "Reduces groups of odd order to the solvable case in §5."
    },
    {
      "a": "A. Gardiner",
      "t": "Arc transitivity in graphs. III",
      "v": "The Quarterly Journal of Mathematics, 27(107):313–323, 1976",
      "role": "Contributes the arc-transitivity analysis behind Corollary H."
    },
    {
      "a": "M. Giudici and L. Morgan",
      "t": "A class of semiprimitive groups that are graph-restrictive",
      "v": "The Bulletin of the London Mathematical Society, 46(6):1226–1236, 2014",
      "role": "Provides examples of semiprimitive local actions with bounded stabilisers."
    },
    {
      "a": "M. Giudici and L. Morgan",
      "t": "On locally semiprimitive graphs and a theorem of Weiss",
      "v": "Journal of Algebra, 427:104–117, 2015",
      "role": "Extends the comparison with Weiss’s stabiliser theorem to locally semiprimitive graphs."
    },
    {
      "a": "S. Kohl",
      "t": "A bound on the order of the outer automorphism group of a finite simple group of given order, online note",
      "v": "2003",
      "role": "Bounds the number of outer automorphisms used in Theorem L."
    },
    {
      "a": "G. Kozma and A. Lev",
      "t": "Bases and decomposition numbers of finite groups",
      "v": "Archiv der Mathematik, 58(5):417–424, 1992",
      "role": "Factors a finite group into two small sets, giving the constant in Theorem F."
    },
    {
      "a": "D. Kleitman, L. Finkelstein and T. Leighton",
      "t": "Applying the classification theorem for finite simple groups to minimize pin count in uniform permutation architectures (extended abstract)",
      "v": "In VLSI algorithms and architectures (Corfu, 1988), volume 319 of Lecture Notes in Comput. Sci., pages 247–256. Springer, New York, 1988",
      "role": "Gives the earlier general bound of three times the square root of the group order."
    },
    {
      "a": "A. Lev",
      "t": "On large subgroups of finite groups",
      "v": "Journal of Algebra, 152(2):434–438, 1992",
      "role": "Supplies the large subgroup input for the factorisation in §5."
    },
    {
      "a": "M. W. Liebeck, C. E. Praeger, and J. Saxl",
      "t": "On the O’Nan-Scott theorem for finite primitive permutation groups",
      "v": "Journal of the Australian Mathematical Society, 44(3):389–396, 1988",
      "role": "Provides the structural classification used to separate primitive actions by type."
    },
    {
      "a": "M. W. Liebeck and A. Shalev",
      "t": "Bases of primitive permutation groups",
      "v": "In Groups, Combinatorics and Geometry, pages 147–154. World Scientific, 2003",
      "role": "Supplies the convention for standard actions in Theorem K."
    },
    {
      "a": "H. Macbeth, J. Šiagiová, and J. Širáň",
      "t": "Cayley graphs of given degree and diameter for cyclic, abelian, and metacyclic groups",
      "v": "Discrete Mathematics, 312(1):94–99, 2012. Algebraic Graph Theory — A Volume Dedicated to Gert Sabidussi on the Occasion of His 80th Birthday",
      "role": "Links small group bases to Cayley graphs of diameter two."
    },
    {
      "a": "A. Maróti",
      "t": "On the orders of primitive groups",
      "v": "Journal of Algebra, 258(2):631–640, 2002",
      "role": "Bounds primitive group orders outside a short list of actions in §7.1."
    },
    {
      "a": "L. Morgan",
      "t": "Vertex-transitive graphs with local action the symmetric group on ordered pairs",
      "v": "Journal of Group Theory, 26(3):519–531, 2023",
      "role": "Studies graph restrictions when the local group acts on ordered pairs."
    },
    {
      "a": "L. Morgan, P. Spiga, and G. Verret",
      "t": "On the order of Borel subgroups of group amalgams and an application to locally-transitive graphs",
      "v": "Journal of Algebra, 434:138–152, 2015",
      "role": "Relates stabiliser bounds to Borel subgroups in locally transitive graphs."
    },
    {
      "a": "B. Mortimer",
      "t": "The modular permutation representations of the known doubly transitive groups",
      "v": "Proceedings of the London Mathematical Society, s3-41(1):1–20, 07 1980",
      "role": "Restricts the binary permutation submodules available for the kernel in Lemma 31."
    },
    {
      "a": "B. Nathanson",
      "t": "On a problem of Rohrbach for finite groups",
      "v": "Journal of Number Theory, 41:69–76, 1992",
      "role": "Develops Rohrbach’s problem on product bases in finite groups."
    },
    {
      "a": "P. M. Neumann",
      "t": "The lawlessness of groups of finitary permutations",
      "v": "Archiv der Mathematik, 26:561–566, 1975",
      "role": "Provides the historical separation argument for finite subsets."
    },
    {
      "a": "C. E. Praeger",
      "t": "Finite quasiprimitive graphs",
      "v": "In Surveys in combinatorics, 1997 (London), volume 241 of London Mathematical Society Lecture Note Series, pages 65–85. Cambridge University Press, Cambridge, 1997",
      "role": "Supplies the eight types used to organise §8."
    },
    {
      "a": "L. Rédei and A. A. Rényi",
      "t": "On the representation of the numbers 1, 2, . . . , N by means of differences",
      "v": "Matematicheskii Sbornik. Novaya Seriya, 24/66:385–389, 1949",
      "role": "Introduces the interval covering problem for integer differences."
    },
    {
      "a": "Herbert Robbins",
      "t": "A remark on Stirling’s formula",
      "v": "The American Mathematical Monthly, 62(1):26–29, 1955",
      "role": "Controls the error in Stirling’s formula for the order comparison on page 20."
    },
    {
      "a": "H. Rohrbach",
      "t": "Anwendung eines satzes der additiven zahlentheorie auf eine gruppentheoretische frage",
      "v": "Mathematische Zeitschrift, 42:538–542, 1937",
      "role": "Introduces the product basis problem compared with difference bases."
    },
    {
      "a": "C. M. Roney-Dougal",
      "t": "The primitive permutation groups of degree less than 2500",
      "v": "Journal of Algebra, 292(1):154–183, 2005",
      "role": "Contributes the low-degree primitive groups used in the computational search."
    },
    {
      "a": "C. M. Roney-Dougal and W. R. Unger",
      "t": "The affine primitive permutation groups of degree less than 1000",
      "v": "Journal of Symbolic Computation, 35(4):421–439, 2003",
      "role": "Contributes the affine portion of the primitive group catalogue."
    },
    {
      "a": "T. Schoen",
      "t": "Difference covers",
      "v": "Combinatorics, Probability and Computing, 16(5):775–787, 2007",
      "role": "Studies difference covers in the integer analogue of §5."
    },
    {
      "a": "C. C. Sims",
      "t": "Computational methods in the study of permutation groups",
      "v": "In Computational Problems in Abstract Algebra (Proc. Conf., Oxford, 1967), pages 169–183. Pergamon, Oxford-New York- Toronto, Ont., 1970",
      "role": "Provides foundational computational methods for the primitive group database."
    },
    {
      "a": "J. Singer",
      "t": "A theorem in finite projective geometry and some applications to number theory",
      "v": "Transactions of the American Mathematical Society, 43(3):377–385, 1938",
      "role": "Constructs cyclic difference sets from classical projective planes, giving equality in Theorem C."
    },
    {
      "a": "P. Spiga",
      "t": "An application of the local C(G, T ) theorem to a conjecture of Weiss",
      "v": "The Bulletin of the London Mathematical Society, 48(1):12–18, 2016",
      "role": "Applies a local group theorem to the wider stabiliser problem after Corollary H."
    },
    {
      "a": "V. I. Trofimov",
      "t": "Vertex stabilizers of graphs with projective suborbits",
      "v": "Doklady Akademii Nauk SSSR, 315(3):544–546, 1990",
      "role": "Contributes stabiliser bounds for projective local actions in Corollary H."
    },
    {
      "a": "V. I. Trofimov",
      "t": "Graphs with projective suborbits",
      "v": "Izvestiya Akademii Nauk SSSR. Seriya Matematicheskaya, 55(4):890–916, 1991",
      "role": "Develops the projective suborbit case of the graph argument."
    },
    {
      "a": "V.I. Trofimov",
      "t": "On the Weiss conjecture. I",
      "v": "Trudy Instituta Matematiki i Mekhaniki, 28(1):247–256, 2022",
      "role": "Addresses further cases of Weiss’s conjecture beyond the application in §5."
    },
    {
      "a": "R. Weiss",
      "t": "Groups with a (B, N )-pair and locally transitive graphs",
      "v": "Nagoya Mathematical Journal, 74:1–21, 1979",
      "role": "Contributes local transitivity results used in the graph stabiliser bound."
    },
    {
      "a": "R. Weiss",
      "t": "Graphs which are locally Grassmann",
      "v": "Mathematische Annalen, 297(2):325–334, 1993",
      "role": "Completes part of the graph-theoretic background to Corollary H through locally Grassmann graphs."
    }
  ],
  "links": [
    [
      2,
      341.78,
      119.38,
      12.29,
      8.65,
      12
    ],
    [
      2,
      303.46,
      574.65,
      7.17,
      8.65,
      5
    ],
    [
      4,
      132.66,
      267.39,
      7.17,
      8.65,
      8
    ],
    [
      4,
      144.57,
      267.39,
      12.29,
      8.65,
      34
    ],
    [
      5,
      473.5,
      342.34,
      12.29,
      8.65,
      43
    ],
    [
      5,
      454.33,
      502.12,
      12.29,
      8.65,
      14
    ],
    [
      5,
      250.7,
      514.41,
      12.29,
      8.65,
      19
    ],
    [
      5,
      267.2,
      514.41,
      12.29,
      8.65,
      45
    ],
    [
      5,
      283.7,
      514.41,
      12.29,
      8.65,
      46
    ],
    [
      5,
      300.21,
      514.41,
      12.29,
      8.65,
      48
    ],
    [
      5,
      316.71,
      514.41,
      12.29,
      8.65,
      49
    ],
    [
      7,
      360.6,
      616.73,
      12.29,
      8.65,
      27
    ],
    [
      7,
      488.63,
      653.6,
      12.29,
      8.65,
      11
    ],
    [
      8,
      219.14,
      726.92,
      12.29,
      8.65,
      26
    ],
    [
      8,
      168.01,
      739.21,
      12.29,
      8.65,
      35
    ],
    [
      12,
      369.51,
      399.17,
      7.17,
      8.65,
      8
    ],
    [
      12,
      380.92,
      399.17,
      12.29,
      8.65,
      34
    ],
    [
      12,
      196.64,
      411.46,
      7.17,
      8.65,
      1
    ],
    [
      14,
      174.58,
      94.8,
      12.29,
      8.65,
      36
    ],
    [
      14,
      226.42,
      131.67,
      7.17,
      8.65,
      6
    ],
    [
      14,
      237.8,
      131.67,
      12.29,
      8.65,
      41
    ],
    [
      14,
      266.26,
      193.13,
      12.29,
      8.65,
      43
    ],
    [
      14,
      295.7,
      254.58,
      12.29,
      8.65,
      38
    ],
    [
      14,
      112.45,
      266.87,
      7.17,
      8.65,
      7
    ],
    [
      14,
      123.84,
      266.87,
      12.29,
      8.65,
      23
    ],
    [
      14,
      140.35,
      266.87,
      12.29,
      8.65,
      33
    ],
    [
      14,
      357.53,
      266.87,
      12.29,
      8.65,
      28
    ],
    [
      14,
      375.19,
      304.05,
      12.29,
      8.65,
      24
    ],
    [
      14,
      221.59,
      328.63,
      7.17,
      8.65,
      2
    ],
    [
      14,
      234.2,
      328.63,
      7.17,
      8.65,
      3
    ],
    [
      14,
      246.81,
      328.63,
      7.17,
      8.65,
      4
    ],
    [
      14,
      228.56,
      365.51,
      7.17,
      8.65,
      4
    ],
    [
      14,
      243.08,
      448.57,
      12.29,
      8.65,
      23
    ],
    [
      14,
      182.96,
      636.27,
      12.29,
      8.65,
      23
    ],
    [
      14,
      408.46,
      648.95,
      12.29,
      8.65,
      25
    ],
    [
      14,
      395.17,
      685.83,
      12.29,
      8.65,
      10
    ],
    [
      14,
      402.81,
      698.12,
      12.29,
      8.65,
      18
    ],
    [
      14,
      263.55,
      734.99,
      12.29,
      8.65,
      23
    ],
    [
      15,
      341.19,
      375.82,
      12.29,
      8.65,
      14
    ],
    [
      15,
      112.44,
      518.19,
      12.29,
      8.65,
      19
    ],
    [
      15,
      128.94,
      518.19,
      12.29,
      8.65,
      45
    ],
    [
      15,
      145.44,
      518.19,
      12.29,
      8.65,
      46
    ],
    [
      15,
      161.95,
      518.19,
      12.29,
      8.65,
      48
    ],
    [
      15,
      178.45,
      518.19,
      12.29,
      8.65,
      49
    ],
    [
      15,
      112.38,
      628.81,
      12.29,
      8.65,
      15
    ],
    [
      15,
      112.44,
      653.39,
      12.29,
      8.65,
      20
    ],
    [
      15,
      128.94,
      653.39,
      12.29,
      8.65,
      21
    ],
    [
      15,
      145.44,
      653.39,
      12.29,
      8.65,
      30
    ],
    [
      15,
      161.95,
      653.39,
      12.29,
      8.65,
      31
    ],
    [
      15,
      178.45,
      653.39,
      12.29,
      8.65,
      44
    ],
    [
      15,
      194.95,
      653.39,
      12.29,
      8.65,
      47
    ],
    [
      18,
      253.42,
      734.16,
      12.29,
      8.65,
      17
    ],
    [
      20,
      229.25,
      300.24,
      12.29,
      8.65,
      29
    ],
    [
      20,
      157.71,
      382.59,
      12.29,
      8.65,
      37
    ],
    [
      20,
      206.71,
      666.94,
      12.29,
      8.65,
      16
    ],
    [
      20,
      223.16,
      666.94,
      12.29,
      8.65,
      39
    ],
    [
      20,
      239.62,
      666.94,
      12.29,
      8.65,
      40
    ],
    [
      20,
      256.08,
      666.94,
      12.29,
      8.65,
      42
    ],
    [
      21,
      124.39,
      205.42,
      7.17,
      8.65,
      5
    ],
    [
      24,
      242.74,
      666.2,
      7.17,
      8.65,
      9
    ],
    [
      25,
      243.65,
      310.49,
      7.17,
      8.65,
      9
    ],
    [
      25,
      443.28,
      310.49,
      7.17,
      8.65,
      5
    ],
    [
      26,
      112.39,
      443.18,
      12.29,
      8.65,
      17
    ],
    [
      26,
      220.17,
      443.18,
      12.29,
      8.65,
      13
    ],
    [
      26,
      203.49,
      500.8,
      12.29,
      8.65,
      32
    ],
    [
      26,
      476.84,
      648.63,
      7.17,
      8.65,
      5
    ],
    [
      27,
      204.28,
      266.87,
      7.17,
      8.65,
      9
    ],
    [
      27,
      390.78,
      291.46,
      7.17,
      8.65,
      5
    ],
    [
      28,
      131.78,
      107.66,
      12.29,
      8.65,
      17
    ],
    [
      28,
      194.95,
      784.17,
      7.17,
      8.65,
      9
    ],
    [
      29,
      191.97,
      94.8,
      7.17,
      8.65,
      9
    ],
    [
      29,
      193.86,
      131.67,
      7.17,
      8.65,
      9
    ],
    [
      29,
      192.49,
      168.55,
      7.17,
      8.65,
      9
    ],
    [
      29,
      194.95,
      205.42,
      7.17,
      8.65,
      9
    ],
    [
      29,
      193.62,
      230.0,
      7.17,
      8.65,
      9
    ],
    [
      29,
      196.8,
      266.87,
      7.17,
      8.65,
      9
    ],
    [
      29,
      131.78,
      458.03,
      7.17,
      8.65,
      5
    ],
    [
      30,
      255.07,
      169.35,
      12.29,
      8.65,
      13
    ],
    [
      30,
      340.1,
      169.35,
      12.29,
      8.65,
      17
    ],
    [
      30,
      425.24,
      326.2,
      12.29,
      8.65,
      35
    ],
    [
      31,
      304.89,
      94.8,
      12.29,
      8.65,
      11
    ],
    [
      33,
      230.32,
      679.28,
      12.29,
      8.65,
      11
    ],
    [
      34,
      431.3,
      220.85,
      12.29,
      8.65,
      11
    ],
    [
      36,
      430.74,
      156.71,
      12.29,
      8.65,
      11
    ],
    [
      38,
      410.07,
      193.49,
      12.29,
      8.65,
      22
    ],
    [
      38,
      335.18,
      614.77,
      12.29,
      8.65,
      22
    ]
  ],
  "heights": [
    0,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419,
    865.5425182933419
  ]
};
