const edition = {
  "margins": [
    110,
    502
  ],
  "cover": {
    "title": "Separating subsets from their images",
    "authors": "Marco Barbieri · Maruša Lekše · Primož Potočnik · Kamilla Rekvényi",
    "source": "arXiv 2508.20731v2 · 22 December 2025",
    "page": 1,
    "from": 198,
    "to": 260,
    "question": "Can every small set be moved off itself?",
    "context": "A group moves the points of a finite set. How large must a subset be before every motion leaves it touching its old place?",
    "answer": "At least about the square root of the number of points, and never more than just over half.",
    "display": "\\mathbf m(G)\\ge\\sqrt n",
    "abstract": "Let $G$ be a transitive permutation group acting on $\\Omega$. In this paper, we introduce and study the parameter $\\mathbf m(G)$, which denotes the size of the smallest set of points $A$ such that, for every permutation $g\\in G$, $A\\cap A^g$ is nonempty. In particular, we focus on deriving general bounds for arbitrary transitive groups, and on the asymptotic behaviour of certain families of primitive groups. We also provide a classification of transitive groups with $\\mathbf m(G)$ largest possible, namely with $\\mathbf m(G)=\\lceil(|\\Omega|+1)/2\\rceil$.",
    "story": [
      {
        "title": "Can every small set be moved off itself?",
        "text": "The cyclic group $C_{13}$ turns thirteen points on a ring. The red set is $A=\\{0,1,2,3\\}$, and the dark outline is its image $A^g$ after a turn by five places. They share no point, so this turn moves $A$ off itself.",
        "cue": "Scroll on, or move around the ring to turn the outline"
      },
      {
        "title": "Now spread the four points.",
        "text": "For $A=\\{0,1,3,9\\}$, every turn except zero is the difference of exactly one ordered pair of points of $A$. So $A$ meets each turned copy in exactly one point, and no turn frees it. Over all thirteen turns, both sets share $4^2=16$ points with their copies.",
        "cue": "Try to turn the outline clear, or keep scrolling"
      },
      {
        "title": "Below a square root, every set comes free.",
        "text": "The thirteen copies are the lines of a projective plane. Let $G$ be transitive on $n$ points, and let $s$ be the number of its elements that fix a given point. A set that no element frees has at least $\\frac1{2s}+\\sqrt{n-\\frac1s+\\frac1{4s^2}}$ points <span class=\"nw\">(Theorem C)</span>. Here $n=13$ and $s=1$, which gives exactly $4$.",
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
      3,
      "Main results"
    ],
    [
      8,
      "The lower bound"
    ],
    [
      11,
      "Regular groups"
    ],
    [
      13,
      "Symmetric blocks"
    ],
    [
      15,
      "Reaching one half"
    ],
    [
      18,
      "Primitive groups"
    ]
  ],
  "scenes": [
    {
      "key": "packing",
      "page": 2,
      "from": 82,
      "to": 232,
      "label": "Packing graphs",
      "location": "Introduction",
      "title": "Can two copies of a graph share no edge?",
      "takeaway": "A star on n vertices cannot avoid its copies; every smaller graph can.",
      "intro": "Place a graph on $n$ vertices, then try to move a copy of it, by permuting the vertices, until no edge is used twice. On five vertices a path with three edges can be moved clear. A star with four edges cannot. Wherever its centre goes, the edge between the old and the new centre is used twice.",
      "answer": "This is the general picture. Every graph with at most $n-2$ edges can be moved clear [12], and the star with $n-1$ edges cannot. Now treat each possible edge as a point. The group $\\mathrm{Sym}(n)$ permutes the $\\binom n2$ points, a graph is a set $E$ of points, and we want $E\\cap E^g=\\emptyset$. This question makes sense for every group that moves points.",
      "formula": ""
    },
    {
      "key": "definition",
      "page": 2,
      "from": 351,
      "to": 421,
      "label": "Definition",
      "location": "Introduction · Definition 1",
      "title": "Sets that can be moved off themselves",
      "takeaway": "m(G) is the size of a smallest set that meets all its images.",
      "intro": "Transitive means that some element of $G$ carries any given point to any other. If a set cannot be freed, neither can a larger set that contains it. So every set with fewer than $\\mathbf m(G)$ points can be freed, and some set with exactly $\\mathbf m(G)$ points cannot.",
      "answer": "The star gives $\\mathbf m(G)=n-1$ for $\\mathrm{Sym}(n)$ acting on the $N:=\\binom n2$ pairs, which is close to $\\sqrt{2N}$. On the $n$ points themselves, $\\mathrm{Sym}(n)$ frees every set of at most half the points. So $\\mathbf m(G)$ can grow like the square root of the number of points, or like half of it. Which of the two is typical?",
      "layout": "theorem",
      "result": "d1",
      "aside": {
        "after": "points cannot.",
        "ask": "What is it for the turns of a square?",
        "body": "Number the corners $0,1,2,3$. The pair $\\{0,1\\}$ is freed by a half turn, and $\\{0,2\\}$ by a quarter turn. Two sets of three corners always meet, because $3+3>4$. So $\\mathbf m(C_4)=3$.",
        "toy": true
      },
      "formula": ""
    },
    {
      "key": "lower",
      "page": 4,
      "from": 131,
      "to": 245,
      "label": "Lower bound",
      "location": "§2.1 · Theorem C",
      "title": "No set below a square root resists",
      "takeaway": "Every set that cannot be freed has at least √n points.",
      "intro": "Here $G_\\alpha$ is the stabiliser of the point $\\alpha$, the subgroup of elements that fix it. A transitive group is regular when only the identity fixes a point. Then $|G_\\alpha|=1$ and $|G|=n$. A collineation is a permutation of the points of a plane that carries lines to lines.",
      "answer": "The right-hand side is never below $\\sqrt n$, whatever the stabiliser. For the ring of thirteen points in the prelude it is $\\tfrac12+\\sqrt{13-\\tfrac34}=4$, and four points do resist.",
      "layout": "theorem",
      "result": "C",
      "formula": ""
    },
    {
      "key": "upper",
      "page": 4,
      "from": 336,
      "to": 591,
      "label": "Upper bound",
      "location": "§2.1 · Theorem D",
      "title": "Which groups free every half?",
      "takeaway": "Beyond 24 points, only alternating and symmetric groups are behind it.",
      "intro": "Two sets that each contain more than half of the points must meet. Hence $\\mathbf m(G)\\le\\lceil(n+1)/2\\rceil$, which is Inequality (B). To reach this bound, $G$ must free every set of $\\lfloor n/2\\rfloor$ points.",
      "answer": "A block system is a partition of the points that $G$ preserves, and $G$ is primitive when only the two trivial ones exist. Having one of the three shapes is necessary but not sufficient. The exact lists are in Lemma 20, Lemma 31 and Lemma 37. They contain infinite families, so half of the degree is the right growth for the class of all transitive groups (Theorem E).",
      "layout": "theorem",
      "result": "D",
      "formula": ""
    },
    {
      "key": "regular",
      "page": 5,
      "from": 127,
      "to": 222,
      "label": "Regular groups",
      "location": "§2.2 · Theorem F",
      "title": "Regular groups stay near the square root",
      "takeaway": "For regular groups m(G) lies between √n and 2.31√n.",
      "intro": "In a regular group each element is determined by where it sends one point. The points can therefore be labelled by the elements of $G$, with $g$ acting as right multiplication. The turns of a ring are the simplest example.",
      "answer": "Together with Theorem C this gives $$\\sqrt n\\ \\le\\ \\mathbf m(G)\\ \\le\\ 2.31\\sqrt n$$ for every regular group. So the linear growth in Theorem D needs groups with many more elements than points.",
      "layout": "theorem",
      "result": "F",
      "formula": ""
    },
    {
      "key": "wreath",
      "page": 6,
      "from": 227,
      "to": 267,
      "label": "Blocks",
      "location": "§2.3 · Theorem I",
      "title": "Blocks: a sum below, a product above",
      "takeaway": "For a wreath product, m lies between a sum and a product.",
      "intro": "The points are divided into blocks. In $H\\,\\mathrm{wr}\\,K$ a copy of $H$ acts in each block, independently of the others, and $K$ permutes the blocks. For the lower bound, let $A$ have $\\mathbf m(K)+\\mathbf m(H)-2$ points. If every block holds fewer than $\\mathbf m(H)$ of them, free $A$ inside the blocks. Otherwise one block uses up $\\mathbf m(H)$ points, so $A$ meets at most $\\mathbf m(K)-1$ blocks, and $K$ moves these off themselves.",
      "answer": "For the upper bound, choose blocks that resist $K$, and in each of them the same set that resists $H$. Some chosen block lands on a chosen block, and there the two sets meet.",
      "layout": "theorem",
      "result": "I",
      "aside": {
        "after": "and $K$ moves these off themselves.",
        "ask": "Does this work for smaller groups?",
        "body": "Both steps use elements of the full wreath product. Theorem I is worded for any group $G$ that embeds in it, and there the lower bound can fail. The cyclic group $C_{12}$ preserves six blocks of size two, so it embeds in $\\mathrm{Sym}(2)\\,\\mathrm{wr}\\,\\mathrm{Sym}(6)$. The bound would give $4+2-1=5$. But the differences of $\\{0,1,3,7\\}$ cover all residues modulo $12$, so $\\mathbf m(C_{12})\\le4$.",
        "toy": true
      },
      "formula": ""
    },
    {
      "key": "table",
      "page": 8,
      "from": 80,
      "to": 446,
      "label": "Standard actions",
      "location": "§2.4 · Theorem K and Table 1",
      "title": "Is the square root typical?",
      "takeaway": "For even k most rows give the square root of the degree.",
      "intro": "Primitive groups preserve no blocks. Apart from $\\mathrm{Alt}(n)$ and $\\mathrm{Sym}(n)$ on $n$ points, the authors expect nearly all of them to stay within a constant factor of $\\sqrt n$ (Question 7). Table 1 collects the evidence for almost simple groups, which act on $k$-element subsets or on subspaces. Each row comes from an explicit set that cannot be freed.",
      "answer": "Most rows have the exponent $$\\frac1k\\left\\lceil\\frac k2\\right\\rceil=\\begin{cases}\\frac12&k\\text{ even}\\\\[2pt]\\frac12+\\frac1{2k}&k\\text{ odd.}\\end{cases}$$ For $k=1$ this is $1$ and says nothing. Row (l) has only the general bound. The rows marked ♠ and ♣ have explicit but unwieldy bounds, read from Tables 3 and 2.",
      "formula": ""
    },
    {
      "key": "average",
      "page": 12,
      "from": 442,
      "to": 646,
      "label": "Average overlap",
      "location": "§4 · Lemma 15",
      "title": "Counting shared points in two ways",
      "takeaway": "Averaged over the group, |A ∩ B^g| depends only on sizes.",
      "intro": "The grids show two sets $A$ on the ring of thirteen points. Row $g$ marks the points of $A^g$, the columns of $A$ are shaded, and a shared point is red. Every column has four marks, so the four shaded columns hold $4\\cdot4=16$ red points in both grids.",
      "answer": "Another $A$ of the same size moves the red points around but cannot change their number. The displayed formula is this count for any two sets $A$ and $B$. It is a version of Neumann's separation lemma [1, 8, 34].",
      "layout": "stack",
      "formula": "\\frac1{|G|}\\sum_{g\\in G}|A\\cap B^g|\\ =\\ \\frac{|A||B|}{|\\Omega|}"
    },
    {
      "key": "cost",
      "page": 12,
      "from": 670,
      "to": 794,
      "label": "The inequality",
      "location": "§4 · Proof of Theorem C",
      "title": "A resisting set pays for every motion",
      "takeaway": "If no image is disjoint, the average overlap exceeds one.",
      "intro": "Suppose that $A$ cannot be freed. Then no row of its grid is empty. The identity contributes $|A|$ shared points and every other element at least one. For $|A|=3$ on the ring of thirteen this would need $3+12=15$ red points, but there are only $3^2=9$.",
      "answer": "In general Lemma 15 gives $|A|^2/n$ as the average, which is the left side above. Since $|G|=n|G_\\alpha|$, this becomes $$|A|^2\\ge n+\\frac{|A|-1}{|G_\\alpha|}.$$ Solving for $|A|$ gives the bound of Theorem C. Equality requires every element except the identity to share exactly one point.",
      "formula": "\\frac{|A|^2}n\\ \\ge\\ 1+\\frac{|A|-1}{|G|}",
      "layout": "hero"
    },
    {
      "key": "plane",
      "page": 13,
      "from": 219,
      "to": 411,
      "label": "Equality",
      "location": "§4 · Proof of Theorem C",
      "title": "Equality builds a projective plane",
      "takeaway": "The images of an optimal set are the lines of a plane.",
      "intro": "Take the integers modulo $7$ and $A=\\{0,1,3\\}$. Each nonzero residue is a difference of two elements of $A$ in exactly one way, so $A$ meets each of its other six images in exactly one point. Drawn together, the seven images are the lines of the projective plane of order two.",
      "answer": "Equality in Theorem C always has this form. Call the images of $A$ lines. There are $|G|$ of them, and any two share exactly one point. Fisher's inequality then gives $|G|\\le n$, so $G$ is regular, with as many lines as points. Conversely, let $q$ be the order of a classical projective plane. Singer's difference sets have $q+1$ elements among $q^2+q+1$ and attain the bound [43].",
      "aside": {
        "after": "and attain the bound [43].",
        "ask": "What if the bound is not an integer?",
        "body": "Then it can be rounded up. Question 16 asks whether the rounded bound is ever reached for other degrees. Small cyclic groups reach it. For $C_4$ the bound is $2.30$ and $\\mathbf m(C_4)=3$. For $C_{12}$ it is $3.85$, and $\\{0,1,3,7\\}$ shows $\\mathbf m(C_{12})=4$. This check is ours, not the paper's.",
        "toy": true
      },
      "formula": ""
    },
    {
      "key": "quotients",
      "page": 13,
      "from": 710,
      "to": 794,
      "label": "Quotients",
      "location": "§5 · Remark 17",
      "title": "To resist is to produce every quotient",
      "takeaway": "For regular groups m(G) is the size of a smallest difference basis.",
      "intro": "On the ring, $A$ meets its copy turned by $g$ exactly when $g$ is a difference of two points of $A$. The same holds in every regular group, with quotients in place of differences. A shared point is $x=ag$ with $a,x\\in A$, and this means $$g=a^{-1}x.$$",
      "answer": "So $A$ cannot be freed exactly when its quotients give the whole group, that is, when $A^{-1}A=G$. Then $A^{-1}$ is a difference basis (Definition 5), and $\\mathbf m(G)$ is the size of a smallest one. This size is still studied for cyclic, dihedral and abelian groups [2, 3, 4]. How can one build a small difference basis in an arbitrary group?",
      "formula": ""
    },
    {
      "key": "factors",
      "page": 14,
      "from": 424,
      "to": 597,
      "label": "Two factors",
      "location": "§5 · Proof of Theorem F",
      "title": "Two small factors give a difference basis",
      "takeaway": "If BC = G, the union of B and C⁻¹ resists.",
      "intro": "In the integers modulo $9$, every element is $b+c$ with $b\\in B:=\\{0,1,2\\}$ and $c\\in C:=\\{0,3,6\\}$. Join $B$ to the negatives of $C$. The five elements $\\{0,1,2,3,6\\}$ have every residue as a difference, because $b-(-c)=b+c$. In any finite group, Kozma and Lev found factors $G=BC$ with $|B|+|C|\\le\\tfrac4{\\sqrt3}\\sqrt{|G|}$ [23, Theorem 1]. Put $A:=B\\cup C^{-1}$.",
      "answer": "This proves Theorem F. The factors come from large subgroups, whose existence depends on the classification of finite simple groups [25]. The bound also extends to groups whose point stabilisers have at most $c$ elements. Then $|G|\\le cn$, and Lemma 13 gives $$\\mathbf m(G)\\le4\\sqrt{cn/3}.$$ Sims's conjecture [14] and results on Weiss's conjecture [19, 45, 46, 48, 49] supply such a $c$ for Corollary G and Corollary H.",
      "formula": "AA^{-1}\\supseteq BC=G"
    },
    {
      "key": "fullblock",
      "page": 15,
      "from": 741,
      "to": 794,
      "label": "A full block",
      "location": "§6 · Theorem J",
      "title": "One full block and a point from every other",
      "takeaway": "The full block lands somewhere, and a point is waiting there.",
      "intro": "The left set fills one block and takes one point from each other block, which makes $a+b-1$ points. Wherever the full block lands, a point is waiting.",
      "answer": "Three blocks of odd size allow one point fewer. The right set takes a majority in two of the three blocks. One of these two blocks always lands on one of them, and two majorities must meet. The other exception is similar. Why can no smaller set resist?",
      "result": "J",
      "layout": "theorem",
      "symbols": {
        "a": "The number of points in a block.",
        "b": "The number of blocks."
      },
      "formula": ""
    },
    {
      "key": "swap",
      "page": 16,
      "from": 296,
      "to": 451,
      "label": "Swapping blocks",
      "location": "§6 · Proof of Theorem J",
      "title": "Swap a crowded block with a sparse one",
      "takeaway": "A smaller set always leaves a partner for the crowded block.",
      "intro": "Let $b$ be even and let $A$ have at most $a+b-2$ points. A block that is at most half full can be freed inside itself. Suppose that some block holds $\\ell>a/2$ points. If every other block held at least $a-\\ell+1$, then $$|A|\\ge\\ell+(b-1)(a-\\ell+1)\\ge a+b-1,$$ which is too many. So some block holds at most $a-\\ell$ points, and it can trade places with the crowded one.",
      "answer": "The image of the crowded block fits into the free places of the sparse one, and conversely, because $\\ell+(a-\\ell)=a$. At most $a+b-4$ points remain in the other $b-2$ blocks, and induction frees those. The odd cases need a separate check of three and five blocks.",
      "symbols": {
        "a": "The number of points in a block.",
        "b": "The number of blocks.",
        "ℓ": "The number of points of A in the crowded block."
      },
      "formula": ""
    },
    {
      "key": "alternate",
      "page": 19,
      "from": 138,
      "to": 318,
      "label": "Alternating cycles",
      "location": "§7.1 · Proof of Lemma 21",
      "title": "A half is freed only by alternating",
      "takeaway": "An element frees a half only by alternating along its cycles.",
      "intro": "Let $n$ be even, and suppose that $G$ frees every set $A$ of $n/2$ points. Then $A^g$ is the complement of $A$, so along each cycle of $g$ the points alternate between $A$ and its complement. All cycles must have even length, and each leaves two choices. Conversely, the elements that free a given $A$ form a coset of $G_A$, the subgroup that preserves $A$.",
      "answer": "Here $O_0$ is the set of elements without odd cycles, and $c(g)$ is the number of cycles of $g$. The turns of a square show the count. Of the six pairs of corners, only the two diagonals are preserved by a half turn. The quarter turns have one cycle and the half turn has two. $$4\\cdot1+2\\cdot2\\ =\\ 2^1+2^1+2^2\\ =\\ 8$$",
      "formula": "\\sum_{|A|=n/2}|G_A|\\ =\\ \\sum_{g\\in O_0}2^{c(g)}",
      "symbols": {
        "c": "c(g) is the number of cycles of g.",
        "O": "The elements without odd cycles.",
        "A": "A set of n/2 points."
      }
    },
    {
      "key": "size",
      "page": 20,
      "from": 112,
      "to": 206,
      "label": "Group order",
      "location": "§7.1 · Lemma 22",
      "title": "Only a few primitive groups are large enough",
      "takeaway": "Reaching the bound forces exponential order in n.",
      "intro": "In the identity just found, each of the $\\binom n{n/2}$ terms on the left is at least $1$, and each term on the right is at most $2^{n/2}$. Dividing gives the first bound.",
      "answer": "Above degree $24$, primitive groups outside one explicit family satisfy $|G|\\le n^{1+\\log_2n}$ [29, Theorem 1.1]. This is too small for even $n\\ge116$ and odd $n\\ge147$. In the explicit family, only $\\mathrm{Alt}(n)$ and $\\mathrm{Sym}(n)$ on $n$ points remain. A computer search settles the smaller degrees [5]. Lemma 20 lists the survivors, up to the Mathieu group $\\mathrm M_{24}$.",
      "layout": "theorem",
      "result": "l22",
      "aside": {
        "after": "Lemma 20 lists the survivors, up to the Mathieu group $\\mathrm M_{24}$.",
        "ask": "What does a small survivor look like?",
        "body": "The group $\\mathrm{Sym}(5)$ also acts on six points, as $\\mathrm{PGL}_2(5)$ on the projective line over the field with five elements. It carries any three points to any other three. So every set of three points can be sent to its complement, and $\\mathbf m=4=\\lceil7/2\\rceil$.",
        "toy": true
      },
      "formula": ""
    },
    {
      "key": "pairs",
      "page": 26,
      "from": 332,
      "to": 454,
      "label": "Blocks of two",
      "location": "§7.2.1 · Proof of Lemma 31",
      "title": "With blocks, the group must move them freely",
      "takeaway": "A well-chosen set turns freeing into homogeneity on blocks.",
      "intro": "Let $G$ have $m$ blocks of size two and reach the bound, so $\\mathbf m(G)=m+1$. Choose disjoint sets $X$ and $Y$ of $k:=\\lceil m/2\\rceil-1$ blocks. Let $A$ contain both points of each block in $Y$, none in $X$, and one point of every other block. It has $m$ points, so some $g\\in G$ carries it to its complement. This $g$ sends the blocks of $X$ to those of $Y$.",
      "answer": "Lemma 23 extends this from disjoint sets to all sets of $k$ blocks. So the action on the blocks is $k$-homogeneous, and for $m\\ge10$ it is $\\mathrm{Alt}(m)$, $\\mathrm{Sym}(m)$ or $\\mathrm M_{12}$. For these groups there are only four choices for the elements that fix every block [32], and Lemma 31 determines $G$. Two blocks of size $m$ are treated with a similar set in Lemma 37. With Lemma 20 this completes Theorem D.",
      "symbols": {
        "Ω": "The set of points on which G acts.",
        "k": "The size of X and Y."
      },
      "formula": ""
    },
    {
      "key": "subsets",
      "page": 30,
      "from": 587,
      "to": 711,
      "label": "Subsets",
      "location": "§8.1 · Proof of Lemma 39",
      "title": "Fix half of each subset",
      "takeaway": "All k-subsets through ⌊k/2⌋ fixed points resist.",
      "intro": "Let $\\mathrm{Sym}(m)$ act on the $4$-element subsets of $\\{1,\\ldots,m\\}$, and let $A$ consist of those that contain $\\{1,2\\}$. A permutation $g$ turns $A$ into the family of those that contain $\\{1^g,2^g\\}$. The set $\\{1,2,1^g,2^g\\}$ has at most four elements, so some $4$-subset contains it and lies in both families.",
      "answer": "For general $k$, fix $r:=\\lfloor k/2\\rfloor$ elements. The family has $\\binom{m-r}{k-r}$ members, about $n^{\\lceil k/2\\rceil/k}$ up to a constant, where $n=\\binom mk$ is the degree. Subspaces work in the same way. Fix $U$ of dimension $r$ and take all $k$-dimensional subspaces that contain it. One of them contains $U+U^g$, since this sum has dimension at most $k$ (Lemma 40). Lemma 41 and Lemma 42 adapt the choice to groups that preserve a form.",
      "aside": {
        "after": "and lies in both families.",
        "ask": "What does this give for pairs?",
        "body": "For $k=2$, fix one element. The family is the set of all pairs that contain $1$, which is the star from the start of the paper. With $m=10$ it has $9$ of the $45$ pairs, and no smaller set resists [12]. For comparison, $\\sqrt{45}\\approx6.7$.",
        "toy": true
      },
      "symbols": {
        "r": "Half of k, rounded down."
      },
      "formula": ""
    },
    {
      "key": "stable",
      "page": 36,
      "from": 595,
      "to": 733,
      "label": "Diagonal type",
      "location": "§8.2 · Proof of Theorem L",
      "title": "For diagonal groups, absorb the symmetries",
      "takeaway": "Close the set under most of the group, then handle the rest.",
      "intro": "Identify the points with $T^{k-1}$. Theorem F gives a set $B\\subseteq T$ with $|B|=\\tfrac4{\\sqrt3}|T|^{1/2}$ that contains $1$ and meets each of its translates.",
      "answer": "<ol class='steps'><li>Let $A_0:=B\\times\\cdots\\times B$, with $k-1$ factors. It resists every translation of the coordinates.</li><li>Enlarge it by the left translations by $T$ and the outer automorphisms of $T$. The result $A$ is preserved by both, and also by $\\mathrm{Sym}(k)$.</li><li>Every element of $G$ is a product of such symmetries and a translation $d$ of the coordinates. The symmetries preserve $A$, and $A$ meets $A^d$ because $A_0$ already meets $A_0^d$.</li></ol>The size of $A$ is at most $|\\mathrm{Out}(T)|\\,|T|\\,|B|^{k-1}$, which gives the bound of Theorem L.",
      "aside": {
        "after": "gives the bound of Theorem L.",
        "ask": "Where does the logarithm come from?",
        "body": "The outer automorphism group has at most $4$ elements unless $T$ is of Lie type, and then at most $\\log_2|T|$ [22]. Since $n=|T|^{k-1}$, we have $\\log_2|T|=\\tfrac1{k-1}\\log_2n$. This gives the factor $\\tfrac1{4(k-1)}\\log_2n$, where the paper prints $\\tfrac1{4k}\\log_2n$. The growth in $n$ is the same."
      },
      "symbols": {
        "T": "A nonabelian simple group.",
        "k": "The number of simple factors of the socle."
      },
      "formula": ""
    },
    {
      "key": "outlook",
      "page": 38,
      "from": 648,
      "to": 794,
      "label": "What is open",
      "location": "§8.2 · Closing remarks",
      "title": "Is the square root the rule?",
      "takeaway": "Many families follow √n, but the general question is open.",
      "intro": "The sets in this last proof work because the enlarged set stays small. For other primitive groups with a regular nonabelian socle, the symmetries contain a further copy of the socle, and the same construction would exceed the degree.",
      "answer": "The square root is confirmed for regular groups, for bounded stabilisers, and for most standard actions with $k$ even. Groups on a projective line, product actions of alternating groups, and one orthogonal action are not settled. Is there a constant $C$ with $\\mathbf m(G)\\le C\\sqrt n$ for every primitive group except $\\mathrm{Alt}(n)$ and $\\mathrm{Sym}(n)$ on $n$ points?",
      "layout": "finale",
      "formula": ""
    }
  ],
  "results": [
    {
      "id": "d1",
      "label": "Definition 1",
      "name": "Self-separable sets",
      "page": 2,
      "from": 351,
      "to": 421,
      "formal": "Let $G$ be a transitive permutation group on a finite set $\\Omega$ with $|\\Omega|\\ge2$. A subset $A\\subseteq\\Omega$ is self-separable for $G$ if there exists $g\\in G$ such that $A\\cap A^g=\\emptyset$, and non-self-separable otherwise. Further, let\n@\\mathbf m(G):=\\min\\{|A|:A\\text{ is not self-separable}\\}.",
      "plain": "A set is self-separable if some element of the group moves it completely off itself. The number $\\mathbf m(G)$ is the size of a smallest set for which this is impossible."
    },
    {
      "id": "C",
      "label": "Theorem C",
      "name": "Square-root lower bound",
      "page": 4,
      "from": 131,
      "to": 245,
      "formal": "Let $G$ be a transitive permutation group on $\\Omega$ with $|\\Omega|=n$, and let $\\alpha\\in\\Omega$ be a point. Then\n@\\mathbf m(G)\\ge\\frac1{2|G_\\alpha|}+\\sqrt{n-\\frac1{|G_\\alpha|}+\\frac1{4|G_\\alpha|^2}},\nwith equality if and only if $G$ is a regular group of collineations of a projective plane. In particular, if $\\mathcal C_{\\mathrm{tr}}$ is the class of all transitive permutation groups, then $\\liminf_n\\mathbf f_{\\mathcal C_{\\mathrm{tr}}}(n)/\\sqrt n=1$.",
      "plain": "A set with fewer than about $\\sqrt n$ points can always be moved off itself. Only projective planes give equality.",
      "uses": [
        "l15"
      ],
      "terms": [
        "d1"
      ]
    },
    {
      "id": "B",
      "label": "Inequality (B)",
      "name": "Half of the points",
      "page": 4,
      "from": 291,
      "to": 352,
      "formal": "For every transitive permutation group $G$ of degree $n$,\n@\\mathbf m(G)\\le\\left\\lceil\\frac{n+1}2\\right\\rceil.",
      "plain": "Two sets that each contain more than half of the points must meet.",
      "terms": [
        "d1"
      ]
    },
    {
      "id": "D",
      "label": "Theorem D",
      "name": "Groups that free every half",
      "page": 4,
      "from": 442,
      "to": 591,
      "formal": "Let $G$ be a transitive permutation group of degree $n$. If $G$ attains the upper bound in Inequality (B), then $G$ satisfies one of the following conditions.\n(a) $G$ is primitive, and either $n\\le24$ or $\\mathrm{Alt}(\\Omega)\\le G\\le\\mathrm{Sym}(\\Omega)$.\n(b) $G$ is imprimitive with $n/2$ blocks of size $2$, and either $n\\le24$ or the action on the block system is isomorphic to $\\mathrm{Alt}(n/2)$ or $\\mathrm{Sym}(n/2)$.\n(c) $G$ is imprimitive with two blocks of size $n/2$, and either $n\\le24$ or the action induced on a block is isomorphic to $\\mathrm{Alt}(n/2)$ or $\\mathrm{Sym}(n/2)$.",
      "plain": "Apart from groups of degree at most $24$, every group that can free all sets of half size comes from an alternating or symmetric group.",
      "uses": [
        "J",
        "l20",
        "l31",
        "l37"
      ],
      "terms": [
        "B"
      ]
    },
    {
      "id": "E",
      "label": "Theorem E",
      "name": "Linear growth overall",
      "page": 4,
      "from": 665,
      "to": 703,
      "formal": "Let $\\mathcal C_{\\mathrm{tr}}$ be the class of all transitive permutation groups. Then\n@\\lim_n\\frac{\\mathbf F_{\\mathcal C_{\\mathrm{tr}}}(n)}n=\\frac12.",
      "plain": "Over all transitive groups, the largest value of $\\mathbf m(G)$ grows like half of the degree.",
      "uses": [
        "D",
        "B"
      ]
    },
    {
      "id": "F",
      "label": "Theorem F",
      "name": "Regular groups",
      "page": 5,
      "from": 127,
      "to": 222,
      "formal": "Let $G$ be a regular permutation group of degree $n$. Then\n@\\mathbf m(G)\\le\\frac4{\\sqrt3}\\sqrt n.\nIn particular, if $\\mathcal C_{\\mathrm{reg}}$ is the family of all regular permutation groups, then\n@1=\\liminf_n\\frac{\\mathbf f_{\\mathcal C_{\\mathrm{reg}}}(n)}{\\sqrt n}\\le\\limsup_n\\frac{\\mathbf F_{\\mathcal C_{\\mathrm{reg}}}(n)}{\\sqrt n}\\le\\frac4{\\sqrt3}.",
      "plain": "If only the identity fixes a point, then $\\mathbf m(G)$ is within a factor $2.31$ of $\\sqrt n$.",
      "uses": [
        "r17",
        "C"
      ]
    },
    {
      "id": "d5",
      "label": "Definition 5",
      "name": "Difference basis",
      "page": 5,
      "from": 270,
      "to": 283,
      "formal": "A subset $A$ of a group $G$ such that $AA^{-1}=G$ is a difference basis for $G$.",
      "plain": "Every element of the group is a quotient $ab^{-1}$ of two elements of $A$."
    },
    {
      "id": "G",
      "label": "Corollary G",
      "name": "Bounded subdegree",
      "page": 5,
      "from": 534,
      "to": 645,
      "formal": "For every positive integer $d$ there exists a constant $c(d)$ such that, for every primitive permutation group $G$ of degree $n$ and minimal nontrivial subdegree at most $d$,\n@\\mathbf m(G)\\le c(d)\\sqrt n.",
      "plain": "If some nontrivial orbit of a point stabiliser is small, then $\\mathbf m(G)$ has square-root growth.",
      "uses": [
        "l14",
        "C",
        "F",
        "r19"
      ]
    },
    {
      "id": "H",
      "label": "Corollary H",
      "name": "Arc-transitive graphs",
      "page": 5,
      "from": 657,
      "to": 770,
      "formal": "For every positive integer $d$ there exists a constant $c(d)$ such that, for every 2-arc-transitive group of automorphisms $G$ of a connected graph with $n$ vertices and of valency at most $d$,\n@\\mathbf m(G)\\le c(d)\\sqrt n.",
      "plain": "The same square-root growth holds for very symmetric graphs whose vertices have few neighbours.",
      "uses": [
        "G"
      ]
    },
    {
      "id": "I",
      "label": "Theorem I",
      "name": "Wreath products",
      "page": 6,
      "from": 227,
      "to": 267,
      "formal": "Let $G$ be a group, and suppose that $G$ embeds into the imprimitive wreath product $H\\,\\mathrm{wr}\\,K$. Then\n@\\mathbf m(K)+\\mathbf m(H)-1\\le\\mathbf m(G)\\le\\mathbf m(K)\\,\\mathbf m(H).",
      "plain": "A group with blocks is compared with its action on a block and its action on the set of blocks. The printed proof of the lower bound uses elements of the full wreath product, so the lower bound should be read for that group."
    },
    {
      "id": "J",
      "label": "Theorem J",
      "name": "Symmetric wreath products",
      "page": 6,
      "from": 469,
      "to": 592,
      "formal": "If $G$ is the wreath product $\\mathrm{Sym}(a)\\,\\mathrm{wr}\\,\\mathrm{Sym}(b)$ endowed with the imprimitive action on $ab$ points, then\n@\\mathbf m(G)=\\begin{cases}a+b-2&\\text{if }a=3\\text{ and }b\\text{ is odd,}\\\\&\\text{or }b=3\\text{ and }a\\text{ is odd}\\\\a+b-1&\\text{otherwise.}\\end{cases}\nIn particular, if $G$ is an imprimitive permutation group with a block system of cardinality $b$ whose blocks contain $a$ points, then $\\mathbf m(G)\\le a+b-1$.",
      "plain": "For $b$ blocks of $a$ points with all permutations allowed, a smallest resisting set has $a+b-1$ points, or one fewer in the cases with a three.",
      "uses": [
        "l11"
      ]
    },
    {
      "id": "K",
      "label": "Theorem K",
      "name": "Standard actions",
      "page": 7,
      "from": 684,
      "to": 707,
      "formal": "Let $G$ be a primitive group of almost simple type in standard action on the domain $\\Omega$. Then an asymptotic upper bound for $\\mathbf m(G)$ can be found in the third column of Table 1.",
      "plain": "For the usual actions of alternating and classical groups, Table 1 gives an explicit upper bound.",
      "uses": [
        "l39",
        "l40",
        "l41",
        "l42",
        "B"
      ]
    },
    {
      "id": "L",
      "label": "Theorem L",
      "name": "Simple diagonal type",
      "page": 9,
      "from": 82,
      "to": 178,
      "formal": "Let $G$ be a quasiprimitive permutation group of simple diagonal type, let $k\\ge3$ be the number of direct simple factors of its socle, and let $\\varepsilon$ be $1$ if the socle type is a group of Lie type, and $0$ otherwise. Then\n@\\mathbf m(G)\\le4\\left(\\frac{16}3\\right)^{\\frac{k-1}2}n^{\\frac12+\\frac1{k-1}}\\left(\\frac1{4k}\\log_2n\\right)^{\\varepsilon}.",
      "plain": "For diagonal groups with many simple factors the exponent is close to one half. The constant depends on the number of factors.",
      "uses": [
        "l11",
        "F"
      ]
    },
    {
      "id": "M",
      "label": "Theorem M",
      "name": "Product action",
      "page": 9,
      "from": 288,
      "to": 326,
      "formal": "Let $G=H\\,\\mathrm{wr}\\,K$ be a permutation group in product action on the domain $\\Omega=\\mathrm{Fun}(\\Gamma,\\Delta)$. Then\n@\\mathbf m(G)\\le\\mathbf m(H)^{|\\Gamma|}.",
      "plain": "If a set resists in one coordinate, its power resists in the product.",
      "uses": [
        "l11"
      ]
    },
    {
      "id": "N",
      "label": "Corollary N",
      "name": "Product type, conditional",
      "page": 9,
      "from": 373,
      "to": 481,
      "formal": "Suppose that there exists a constant $C$ such that, for the class $\\mathcal C^*_{\\mathrm{as}}$ of all primitive permutation groups of almost simple type with nonalternating socle, $\\limsup_n\\mathbf F(n)/\\sqrt n=C$. Then, for the class $\\mathcal C^*_{\\mathrm{pa}}$ of all primitive permutation groups of product action type whose socle is not a direct product of alternating groups,\n@\\limsup_n\\frac{\\mathbf F_{\\mathcal C^*_{\\mathrm{pa}}}(n)}{\\sqrt n}\\le C.",
      "plain": "A conditional statement: square-root growth for almost simple groups would pass to groups of product type. Theorem M by itself gives the constant $C^{|\\Gamma|}$.",
      "uses": [
        "M"
      ]
    },
    {
      "id": "O",
      "label": "Corollary O",
      "name": "Compound type, conditional",
      "page": 9,
      "from": 492,
      "to": 597,
      "formal": "Suppose that there exists a constant $C$ such that, for the class $\\mathcal C_{\\mathrm{sd}}$ of all primitive permutation groups of simple diagonal type, $\\limsup_n\\mathbf F(n)/\\sqrt n=C$. Then, for the class $\\mathcal C_{\\mathrm{cd}}$ of all primitive permutation groups of compound diagonal type,\n@\\limsup_n\\frac{\\mathbf F_{\\mathcal C_{\\mathrm{cd}}}(n)}{\\sqrt n}\\le C.",
      "plain": "The same conditional statement, from simple diagonal to compound diagonal groups.",
      "uses": [
        "M"
      ]
    },
    {
      "id": "l11",
      "label": "Lemma 11",
      "name": "Subgroups",
      "page": 10,
      "from": 113,
      "to": 140,
      "formal": "Let $H\\le G$ be two transitive permutation groups. Then\n@\\mathbf m(H)\\le\\mathbf m(G).",
      "plain": "A larger group can free more sets, so its smallest resisting set is at least as large.",
      "terms": [
        "d1"
      ]
    },
    {
      "id": "l12",
      "label": "Lemma 12",
      "name": "Quotients",
      "page": 10,
      "from": 283,
      "to": 318,
      "formal": "Let $G$ be a transitive permutation group on $\\Omega$, and let $N$ be a normal subgroup of $G$. Then $\\mathbf m(G)$ is at least the value of $\\mathbf m$ for the action of $G$ on the set $\\Omega/N$ of $N$-orbits.",
      "plain": "Merging points into the orbits of a normal subgroup cannot increase $\\mathbf m$.",
      "terms": [
        "d1"
      ]
    },
    {
      "id": "l13",
      "label": "Lemma 13",
      "name": "Change of stabiliser",
      "page": 11,
      "from": 290,
      "to": 340,
      "formal": "Let $G$ be an abstract group, and let $H$ and $K$ be two core-free subgroups of $G$ with $H\\le K$. Write $\\mathbf m(G\\,|\\,G/H)$ for the value of $\\mathbf m$ in the action of $G$ on the cosets of $H$. Then\n@\\frac{\\mathbf m(G\\,|\\,G/H)}{|K:H|}\\le\\mathbf m(G\\,|\\,G/K)\\le\\mathbf m(G\\,|\\,G/H).",
      "plain": "Replacing the stabiliser by a smaller one increases $\\mathbf m$ by at most the index.",
      "terms": [
        "d1"
      ]
    },
    {
      "id": "l14",
      "label": "Lemma 14",
      "name": "Bounded index",
      "page": 12,
      "from": 274,
      "to": 326,
      "formal": "Let $\\mathcal C$ and $\\mathcal D$ be two families of permutation groups such that, whenever an abstract group $G$ appears in $\\mathcal C$ with stabiliser $K$, it appears in $\\mathcal D$ with stabiliser $H$. Suppose that there is a constant $d$ such that $|K:H|\\le d$ for every $G$. Then\n@\\mathbf f_{\\mathcal C}\\asymp\\mathbf f_{\\mathcal D}\\quad\\text{and}\\quad\\mathbf F_{\\mathcal C}\\asymp\\mathbf F_{\\mathcal D}.",
      "plain": "If stabilisers change only by a bounded index, the growth does not change.",
      "uses": [
        "l13"
      ]
    },
    {
      "id": "l15",
      "label": "Lemma 15",
      "name": "Neumann's separation lemma",
      "page": 12,
      "from": 442,
      "to": 489,
      "formal": "Let $G$ be a transitive permutation group on $\\Omega$, and let $A$ and $B$ be two subsets of $\\Omega$. Then\n@\\frac1{|G|}\\sum_{g\\in G}|A\\cap B^g|=\\frac{|A||B|}{|\\Omega|}.",
      "plain": "The average number of points that $A$ shares with an image of $B$ depends only on the sizes of the sets."
    },
    {
      "id": "r17",
      "label": "Remark 17",
      "name": "Quotients cover the group",
      "page": 13,
      "from": 710,
      "to": 794,
      "formal": "Let $G$ be a regular permutation group, identified with its set of points. A subset $A$ is not self-separable if and only if $A^{-1}$ is a difference basis. Hence $\\mathbf m(G)$ is the size of the smallest difference basis for $G$.",
      "plain": "For a regular group, resisting means that every group element is a quotient of two elements of the set.",
      "terms": [
        "d5",
        "d1"
      ]
    },
    {
      "id": "r19",
      "label": "Remark 19",
      "name": "Bounded stabilisers",
      "page": 15,
      "from": 171,
      "to": 315,
      "formal": "For every family $\\mathcal C$ of transitive permutation groups with stabilisers of bounded order, $\\mathbf f_{\\mathcal C}\\asymp\\mathbf F_{\\mathcal C}\\asymp\\sqrt n$. If $c$ is the maximum order of a stabiliser in $\\mathcal C$, then\n@\\sqrt n\\le\\mathbf f_{\\mathcal C}(n)\\le\\mathbf F_{\\mathcal C}(n)\\le4\\sqrt{\\frac{cn}3}.",
      "plain": "Groups with small stabilisers behave like regular groups, up to a constant.",
      "uses": [
        "l14",
        "F"
      ]
    },
    {
      "id": "l20",
      "label": "Lemma 20",
      "name": "Primitive groups, full list",
      "page": 18,
      "from": 255,
      "to": 442,
      "formal": "Let $G$ be a primitive permutation group of degree $n$. Then $\\mathbf m(G)=\\lceil(n+1)/2\\rceil$ if and only if one of the following holds:\n$n\\ge2$ and $G\\cong\\mathrm{Sym}(n)$, or $n\\ge3$ and $G\\cong\\mathrm{Alt}(n)$, in the natural action;\n$n=5$ and $G\\cong C_5$, $\\mathrm{Dih}(5)$, $\\mathrm{AGL}_1(5)$;\n$n=6$ and $G\\cong\\mathrm{Sym}(5)$ in its action on $6$ points;\n$n=7$ and $G\\cong\\mathrm{Dih}(7)$, $\\mathrm{AGL}_1(7)$;\n$n=8$ and $G\\cong\\mathrm{AGL}_1(8)$, $\\mathrm{A\\Gamma L}_1(8)$, $\\mathrm{ASL}_3(2)$, $\\mathrm{PSL}_2(7)$, $\\mathrm{PGL}_2(7)$;\n$n=9$ and $G\\cong\\mathrm{AGL}_1(9)$, $\\mathrm{PSU}_3(2)$, $\\mathrm{A\\Gamma L}_1(9)$, $\\mathrm{ASL}_2(3)$, $\\mathrm{AGL}_2(3)$, $\\mathrm{PSL}_2(8)$, $\\mathrm{P\\Gamma L}_2(8)$;\n$n=10$ and $G\\cong\\mathrm{PGL}_2(9)$, $\\mathrm{P\\Gamma L}_2(9)$;\n$n=12$ and $G\\cong\\mathrm{PGL}_2(11)$, $\\mathrm{P\\Gamma L}_2(11)$, $\\mathrm M_{11}$, $\\mathrm M_{12}$;\n$n=14$ and $G\\cong\\mathrm{PGL}_2(13)$;\n$n=16$ and $G\\cong\\mathrm{AGL}_4(2)$;\n$n=24$ and $G\\cong\\mathrm M_{24}$.",
      "plain": "The alternating and symmetric groups always reach the bound. Beyond them there are finitely many primitive groups, and the largest degree is $24$.",
      "uses": [
        "l21",
        "l22",
        "M",
        "l39"
      ],
      "terms": [
        "B"
      ]
    },
    {
      "id": "l21",
      "label": "Lemma 21",
      "name": "Counting alternating cycles",
      "page": 18,
      "from": 494,
      "to": 661,
      "formal": "Let $G$ be a permutation group on a set $\\Omega$ of size $n$. Let $c(g)$ be the number of cycles of $g$, let $\\ell(g)$ be the length of its shortest odd cycle, or $0$ if there is none, let $O_i$ be the set of elements with at most $i$ odd cycles, and let $r(G)$ be the number of orbits of $G$ on the $\\lfloor n/2\\rfloor$-subsets. Suppose that $\\mathbf m(G)=\\lceil(n+1)/2\\rceil$. If $n$ is even,\n@r(G)|G|=\\sum_{|A|=n/2}|G_A|=\\sum_{g\\in O_0}2^{c(g)},\nand, if $n$ is odd,\n@r(G)|G|=\\sum_{|A|=\\lfloor n/2\\rfloor}|G_A|\\le\\sum_{g\\in O_1}2^{c(g)-1}\\ell(g)\\le\\left\\lceil\\frac n2\\right\\rceil r(G)|G|.",
      "plain": "An element frees a half-size set only if its cycles alternate between the set and its complement. Counting such pairs limits which groups can reach the bound."
    },
    {
      "id": "l22",
      "label": "Lemma 22",
      "name": "Order must be exponential",
      "page": 20,
      "from": 112,
      "to": 206,
      "formal": "Suppose that $G$ is a permutation group of degree $n$ such that $\\mathbf m(G)=\\lceil(n+1)/2\\rceil$. Then, if $n$ is even,\n@|G|\\ge\\frac1{2^{n/2}}\\binom n{n/2}\\sim\\frac1{\\sqrt{2\\pi}}\\cdot2^{\\frac12(n-\\log_2n)},\nwhile, if $n$ is odd,\n@|G|\\ge\\frac1{2^{\\frac{n-1}2}n}\\binom n{\\frac{n-1}2}\\sim\\sqrt{\\frac2\\pi}\\cdot2^{\\frac12(n-3\\log_2n)}.",
      "plain": "A group that frees every half-size set has at least about $2^{n/2}$ elements, up to a power of $n$.",
      "uses": [
        "l21"
      ]
    },
    {
      "id": "l23",
      "label": "Lemma 23",
      "name": "Disjoint sets suffice",
      "page": 21,
      "from": 348,
      "to": 384,
      "formal": "Let $G$ be a transitive permutation group acting on a set $\\Omega$ of size $n$, and let $k\\le\\lceil n/2\\rceil-1$. Suppose that, for every two disjoint subsets $A,B\\subseteq\\Omega$ of size $k$, there exists $g\\in G$ mapping $A$ to $B$. Then $G$ is $k$-homogeneous.",
      "plain": "To check that all sets of size $k$ are equivalent under the group, it is enough to compare disjoint ones."
    },
    {
      "id": "l25",
      "label": "Lemma 25",
      "name": "Trivial kernel",
      "page": 22,
      "from": 584,
      "to": 644,
      "formal": "Let $G$ be a transitive permutation group on $\\Omega$ admitting a system of imprimitivity $\\Sigma$ consisting of $m$ blocks of size $2$. Let $B\\in\\Sigma$ and let $G_B$ be the setwise stabiliser of $B$. Suppose that the kernel of the action of $G$ on $\\Sigma$ is trivial. Then there exists an index $2$ subgroup $S$ of $G_B$, with trivial core in $G$, such that $G$ is permutation isomorphic to the action of $G$ on the coset space $G/S$ by right multiplication.",
      "plain": "If only the identity fixes every block of size two, the action is determined by a subgroup of index two in a block stabiliser."
    },
    {
      "id": "c26",
      "label": "Construction 26",
      "name": "Signed symmetric group",
      "page": 22,
      "from": 714,
      "to": 795,
      "formal": "On $\\{1,\\ldots,m\\}\\times\\{0,1\\}$, let $\\bar g$ move the first coordinate by $g\\in\\mathrm{Sym}(m)$, and let $\\tau$ exchange $0$ and $1$ in the second. Then\n@\\mathrm{mix}(\\mathrm{Sym}(m),\\mathrm{Alt}(m),1):=\\{\\bar g:g\\in\\mathrm{Alt}(m)\\}\\cup\\{\\tau\\bar g:g\\in\\mathrm{Sym}(m)\\setminus\\mathrm{Alt}(m)\\}.",
      "plain": "Even permutations move the blocks and keep the two layers. Odd permutations also exchange the layers."
    },
    {
      "id": "c27",
      "label": "Construction 27",
      "name": "Split extension",
      "page": 23,
      "from": 253,
      "to": 389,
      "formal": "Let $H$ be a transitive permutation group on $\\Sigma$, and let $K$ be a nontrivial submodule of the permutation module $\\mathbb F_2^\\Sigma$. On $\\Omega=\\Sigma\\times\\{0,1\\}$, let $H$ act on the first coordinate, and let $\\chi\\in K$ exchange the two points over $\\sigma$ when $\\chi(\\sigma)=1$. The permutation group $K\\rtimes H$ is generated by both.",
      "plain": "The group $H$ permutes the blocks, and $K$ prescribes which blocks of size two may be flipped together."
    },
    {
      "id": "l28",
      "label": "Lemma 28",
      "name": "Intransitive complement",
      "page": 23,
      "from": 396,
      "to": 456,
      "formal": "Let $G$ be a transitive permutation group on $\\Omega$ admitting a system of imprimitivity $\\Sigma$ consisting of $m$ blocks of size $2$, let $H$ be the permutation group induced by $G$ on $\\Sigma$, and let $K$ be the kernel of the action of $G$ on $\\Sigma$. Suppose that $K$ is nontrivial and has a complement in $G$ which is intransitive on $\\Omega$. Then $G$ is isomorphic to $K\\rtimes H$, as defined in Construction 27.",
      "plain": "A suitable complement gives two layers of points, and $G$ then has the form of the split extension.",
      "terms": [
        "c27"
      ]
    },
    {
      "id": "c29",
      "label": "Construction 29",
      "name": "Twisted even flips",
      "page": 23,
      "from": 585,
      "to": 685,
      "formal": "Let $H$ be a transitive permutation group on $\\Sigma$, let $S$ be a normal subgroup of $H$ of index $2$, and let $\\mathcal A$ be the augmentation submodule of $\\mathbb F_2^\\Sigma$. Choose $\\tau\\in\\mathbb F_2^\\Sigma\\setminus\\mathcal A$ and $h\\in H\\setminus S$. Then $\\mathrm{mix}(H,S,\\mathcal A):=\\langle\\mathcal A\\rtimes S,\\tau h\\rangle$.",
      "plain": "Elements of $S$ come with an even number of flips, and the other elements of $H$ with an odd number.",
      "terms": [
        "c27"
      ]
    },
    {
      "id": "l30",
      "label": "Lemma 30",
      "name": "Even flips as kernel",
      "page": 23,
      "from": 704,
      "to": 765,
      "formal": "Let $G$ be a transitive permutation group on $\\Omega$ admitting a system of imprimitivity $\\Sigma$ consisting of $m$ blocks of size $2$. Suppose that the kernel of the action of $G$ on $\\Sigma$ is the augmentation module $\\mathcal A$, and let $H=G^\\Sigma$. Then either $G$ is isomorphic to $\\mathcal A\\rtimes H$, or $H$ has an index $2$ subgroup $S$ and $G$ is isomorphic to $\\mathrm{mix}(H,S,\\mathcal A)$, as defined in Construction 29.",
      "plain": "If the elements that fix all blocks are exactly the even flips, only two kinds of group are possible.",
      "terms": [
        "c27",
        "c29"
      ]
    },
    {
      "id": "l31",
      "label": "Lemma 31",
      "name": "Blocks of size two, list",
      "page": 24,
      "from": 281,
      "to": 689,
      "formal": "Let $G$ be an imprimitive group with a block system of $m\\ge2$ blocks of size $2$. Then $\\mathbf m(G)=m+1$ if and only if $G$ is permutation isomorphic to a group on the printed list. For $m\\ge10$, the groups on the list are:\n$\\mathrm{mix}(\\mathrm{Sym}(m),\\mathrm{Alt}(m),1)$;\n$C_2\\times\\mathrm{Alt}(m)$ and $C_2\\times\\mathrm{Sym}(m)$;\n$\\mathcal A\\rtimes\\mathrm{Alt}(m)$ and $\\mathcal A\\rtimes\\mathrm{Sym}(m)$ for even $m$, and $\\mathrm{mix}(\\mathrm{Sym}(m),\\mathrm{Alt}(m),\\mathcal A)$;\n$C_2\\,\\mathrm{wr}\\,\\mathrm{Alt}(m)$ and $C_2\\,\\mathrm{wr}\\,\\mathrm{Sym}(m)$;\nfor $m=12$ also $\\mathcal A\\rtimes\\mathrm M_{12}$ and $C_2\\,\\mathrm{wr}\\,\\mathrm M_{12}$.",
      "plain": "Here $\\mathcal A$ is the group of even flips. For fewer than ten blocks the printed list has further groups, found by computer.",
      "uses": [
        "l20",
        "l23",
        "l25",
        "l28",
        "l30"
      ],
      "terms": [
        "c26",
        "c27",
        "c29",
        "B"
      ]
    },
    {
      "id": "c33",
      "label": "Construction 33",
      "name": "Diagonal double",
      "page": 27,
      "from": 457,
      "to": 592,
      "formal": "Let $H$ be a transitive permutation group on $\\Omega$ of degree $n$, and let $f\\in\\mathrm{Sym}(n)$ be a permutation that normalises $H$ with $f^2\\in H$. Let $q_0(H)$ be the diagonal copy $\\{(h,h):h\\in H\\}$, acting on two copies of $\\Omega$, and let $\\bar f$ apply $f$ and exchange the copies. Then $q(H,f):=\\langle q_0(H),\\bar f\\rangle$.",
      "plain": "The group acts in the same way on two copies of its points, and one further element exchanges the copies."
    },
    {
      "id": "l34",
      "label": "Lemma 34",
      "name": "Doubles are of this form",
      "page": 27,
      "from": 641,
      "to": 692,
      "formal": "Let $H$ be a permutation group on $\\Omega$, and let $s$ be a permutation of two copies of $\\Omega$ that swaps the copies, with $s^2\\in q_0(H)$. Denote by $G$ the permutation group generated by $q_0(H)$ and $s$. Then $G$ is permutation isomorphic to $q(H,f)$ for some $f\\in\\mathrm{Sym}(\\Omega)$.",
      "plain": "Every group built from a diagonal copy of $H$ and a swap arises from Construction 33.",
      "terms": [
        "c33"
      ]
    },
    {
      "id": "e35",
      "label": "Example 35",
      "name": "Doubles of Alt and Sym",
      "page": 28,
      "from": 126,
      "to": 258,
      "formal": "Let $m\\ge5$. If $f$ is even, then $q(\\mathrm{Alt}(m),f)=\\mathrm{Alt}(m)\\times C_2$. If $f$ is odd, then $q(\\mathrm{Alt}(m),f)=q(\\mathrm{Alt}(m),(1,2))$. For every $f\\in\\mathrm{Sym}(m)$, $q(\\mathrm{Sym}(m),f)=q(\\mathrm{Sym}(m),1)$.",
      "plain": "For alternating and symmetric groups, Construction 33 gives only three groups for each $m$.",
      "terms": [
        "c33"
      ]
    },
    {
      "id": "l36",
      "label": "Lemma 36",
      "name": "Two blocks, structure",
      "page": 28,
      "from": 285,
      "to": 333,
      "formal": "Let $H$ be an almost simple primitive permutation group with socle $T$, and let $G$ be an imprimitive permutation group with two blocks of imprimitivity, $B$ and $C$, such that $G$ induces $H$ on $B$. Then either $T\\,\\mathrm{wr}\\,C_2\\le G\\le H\\,\\mathrm{wr}\\,C_2$, or $G$ is permutation isomorphic to $q(H,f)$ for some $f\\in\\mathrm{Sym}(\\Omega)$, as defined in Construction 33.",
      "plain": "A group with two blocks either moves them almost independently, or moves them in parallel.",
      "uses": [
        "l34"
      ],
      "terms": [
        "c33"
      ]
    },
    {
      "id": "l37",
      "label": "Lemma 37",
      "name": "Two blocks, list",
      "page": 28,
      "from": 536,
      "to": 794,
      "formal": "Let $G$ be an imprimitive group with a block system of two blocks of size $m\\ge2$. Then $\\mathbf m(G)=m+1$ if and only if $G$ is permutation isomorphic to a group on the printed list. For $m\\ge10$, the groups on the list are:\n$\\mathrm{Alt}(m)\\times C_2$ and $\\mathrm{Sym}(m)\\times C_2$;\n$q(\\mathrm{Alt}(m),(1,2))$;\n$\\mathrm{Alt}(m)\\,\\mathrm{wr}\\,C_2$ and $\\mathrm{Sym}(m)\\,\\mathrm{wr}\\,C_2$;\nfor $m=12$ also $\\mathrm M_{12}\\,\\mathrm{wr}\\,C_2$.",
      "plain": "The list continues on the next page with groups of degree up to $18$, found by computer. By Lemma 11, a group strictly between $\\mathrm{Alt}(m)\\,\\mathrm{wr}\\,C_2$ and $\\mathrm{Sym}(m)\\,\\mathrm{wr}\\,C_2$ reaches the bound too, although the list does not name these for $m\\ge10$.",
      "uses": [
        "l31",
        "l36",
        "e35"
      ],
      "terms": [
        "c33",
        "B"
      ]
    },
    {
      "id": "l39",
      "label": "Lemma 39",
      "name": "Action on k-subsets",
      "page": 30,
      "from": 432,
      "to": 579,
      "formal": "Let $2\\le k<m$ be two integers. In the action on the $k$-subsets of $\\{1,\\ldots,m\\}$,\n@\\mathbf m(\\mathrm{Alt}(m))\\le\\mathbf m(\\mathrm{Sym}(m))\\le\\binom{m-\\lfloor\\frac k2\\rfloor}{\\lceil\\frac k2\\rceil}.\nConsequently, if $\\mathcal C_k$ is the family of symmetric (or alternating) groups acting on $k$-subsets, then\n@\\lim_n\\frac{\\mathbf F_{\\mathcal C_k}(n)}{\\sqrt n}\\le\\frac{\\sqrt{k!}}{(k/2)!}\\ \\text{for }k\\text{ even},\\qquad\\lim_n\\frac{\\mathbf F_{\\mathcal C_k}(n)}{n^{\\frac{k+1}{2k}}}\\le\\frac{k!^{\\frac{k+1}{2k}}}{\\lceil k/2\\rceil!}\\ \\text{for }k\\text{ odd}.",
      "plain": "All $k$-subsets that contain a fixed set of half the size form a family that no permutation can free."
    },
    {
      "id": "l40",
      "label": "Lemma 40",
      "name": "Linear groups on subspaces",
      "page": 31,
      "from": 187,
      "to": 602,
      "formal": "Let $G$ be a classical group with linear socle and natural module $\\mathbb F_q^d$, endowed with a subspace action. If the domain is the set of $k$-dimensional subspaces, with $k\\le d/2$, then\n@\\mathbf m(G)\\le\\binom{d-\\lfloor k/2\\rfloor}{k-\\lfloor k/2\\rfloor}_{\\!q}.\nConsequently $\\mathbf f$ and $\\mathbf F$ are asymptotic to $\\sqrt n$ for even $k$, and $\\mathbf F(n)/n^{\\frac{k+1}{2k}}$ has limit at most $1$ for odd $k$. Parts (ii) and (iii) give bounds for pairs of complementary subspaces and for pairs with one subspace inside the other.",
      "plain": "All subspaces that contain a fixed one of half the dimension form a set that cannot be freed. The bracket counts subspaces over the field with $q$ elements."
    },
    {
      "id": "l41",
      "label": "Lemma 41",
      "name": "Isotropic subspaces",
      "page": 33,
      "from": 192,
      "to": 239,
      "formal": "Let $G$ be a classical group whose socle is not linear, and consider its subspace action on totally isotropic or totally singular $k$-subspaces of its natural module $V$. Then there exists a non-self-separable subset $A$ of the domain whose exact cardinality, as well as the cardinality of the domain, are collected in Table 2.",
      "plain": "For subspaces on which the form vanishes, the paper constructs a resisting set and counts it exactly.",
      "terms": [
        "d1"
      ]
    },
    {
      "id": "l42",
      "label": "Lemma 42",
      "name": "Nondegenerate subspaces",
      "page": 34,
      "from": 319,
      "to": 366,
      "formal": "Let $G$ be a classical group whose socle is not linear, and consider its subspace action on nondegenerate $k$-subspaces of its natural module $V$. Then there exists a non-self-separable subset $A$ of the domain whose exact cardinality and asymptotic size in relation with the degree are collected in Table 3.",
      "plain": "For subspaces on which the form is nondegenerate, the resisting set again fixes a subspace of about half the size.",
      "uses": [
        "l41"
      ],
      "terms": [
        "d1"
      ]
    }
  ],
  "definitions": {
    "self-separable|non-self-separable": "A set is self-separable if some element of the group moves it completely off itself.",
    "transitive": "A group is transitive if it can carry any given point to any other.",
    "degree": "The number of points that a permutation group acts on.",
    "stabiliser|stabilisers|point stabiliser|point stabilisers": "The subgroup of elements that fix a given point.",
    "regular": "A transitive group in which only the identity fixes a point. It has exactly as many elements as points.",
    "block system|block|blocks": "A block system is a partition of the points that the group preserves. Its parts are the blocks.",
    "primitive": "A transitive group is primitive if it preserves no partition of the points except the two trivial ones.",
    "imprimitive": "A transitive group is imprimitive if it preserves a nontrivial partition of the points into blocks.",
    "wreath product|wreath products": "H wr K combines an independent copy of H for each block with the group K, which permutes the blocks.",
    "product action": "The action of a wreath product on lists: H acts on each entry, and K permutes the entries.",
    "socle": "The subgroup generated by the minimal normal subgroups. For an almost simple group it is the simple group inside it.",
    "almost simple": "A group that lies between a nonabelian simple group and the automorphism group of that group.",
    "difference basis": "A subset of a group whose quotients of two elements give every element of the group.",
    "difference set|difference sets": "A difference basis in which every element except the identity is a quotient in exactly one way.",
    "projective plane": "Points and lines such that any two points lie on exactly one line and any two lines meet in exactly one point. In a plane of order q each line has q + 1 points.",
    "collineation": "A permutation of the points that carries lines to lines.",
    "subdegree": "The size of an orbit of a point stabiliser.",
    "valency": "The number of neighbours of each vertex in a graph.",
    "2-arc-transitive": "A group of automorphisms that can carry any path of three distinct vertices to any other, with directions respected.",
    "coset|cosets": "A translate of a subgroup. The cosets of a subgroup divide the group into parts of equal size.",
    "core-free": "A subgroup is core-free if it contains no nontrivial normal subgroup of the whole group.",
    "homogeneous|k-homogeneous": "A group is k-homogeneous if it can carry any set of k points to any other set of k points.",
    "totally isotropic": "A subspace on which the form vanishes identically.",
    "nondegenerate": "A subspace on which the form has no nonzero vector perpendicular to everything.",
    "quasiprimitive": "A group in which every nontrivial normal subgroup is transitive.",
    "simple group": "A group whose only normal subgroups are the trivial group and itself.",
    "solvable": "A group that can be built up from abelian groups in finitely many steps.",
    "Lie type": "The simple groups that arise as matrix groups over finite fields, and their twisted variants."
  },
  "symbols": {
    "Ω": "The set of points on which G acts.",
    "α": "A point of Ω.",
    "G": "A transitive permutation group."
  },
  "references": [
    {
      "a": "J. Araújo, P. J. Cameron and B. Steinberg",
      "t": "Between primitive and 2-transitive: Synchronization and its friends",
      "v": "EMS Surveys in Mathematical Sciences, 4:101–184, 2017",
      "role": "Contains the version of Neumann's separation lemma that the paper follows for Lemma 15."
    },
    {
      "a": "T. O. Banakh and V. M. Gavrylkiv",
      "t": "Difference bases in cyclic groups",
      "v": "Journal of Algebra and its Applications, 18(5):1950081, 2019",
      "role": "Studies smallest difference bases for cyclic groups, cited as active work on sharper bounds."
    },
    {
      "a": "T. O. Banakh and V. M. Gavrylkiv",
      "t": "Difference bases in dihedral groups",
      "v": "International Journal of Group Theory, 8(1):43–50, 2019",
      "role": "The corresponding study for dihedral groups."
    },
    {
      "a": "T. O. Banakh and V. M. Gavrylkiv",
      "t": "Difference bases in finite Abelian groups",
      "v": "Acta Scientiarum Mathematicarum (Szeged), 85(1-2):119–137, 2019",
      "role": "Gives a sharper constant than Theorem F for abelian $p$-groups with $p\\ge11$."
    },
    {
      "a": "M. Barbieri, M. Lekše, P. Potočnik and K. Rékvenyi",
      "t": "Code supporting the paper “Separating subsets from their images”",
      "v": "https://github.com/barb-maTHrco/Separating-subsets-from-their-images, 2025. Commit be22e74",
      "role": "Holds the exhaustive searches for small degrees and the resisting sets found by computer."
    },
    {
      "a": "A. Bernshteyn and M. Tait",
      "t": "Improved lower bound for difference bases",
      "v": "Journal of Number Theory, 205:50–58, 2019",
      "role": "Treats the related problem for intervals of integers."
    },
    {
      "a": "E. A. Bertram and M. Herzog",
      "t": "On medium-size subgroups and bases of finite groups",
      "v": "Journal of Combinatorial Theory, Series A, 57(1):1–14, 1991",
      "role": "Part of the history of bases of groups, a notion close to difference bases."
    },
    {
      "a": "B. J. Birch, R. G. Burns, S. O. Macdonald and P. M. Neumann",
      "t": "On the orbit-sizes of permutation groups containing elements separating finite subsets",
      "v": "Bulletin of the Australian Mathematical Society, 14(1):7–10, 1976",
      "role": "One of the original sources of the separation lemma behind Theorem C."
    },
    {
      "a": "W. Bosma, J. Cannon and C. Playoust",
      "t": "The Magma algebra system. I. The user language",
      "v": "Journal of Symbolic Computation, 24(3-4):235–265, 1997",
      "role": "The computer algebra system with the group libraries used for small degrees."
    },
    {
      "a": "R. Brauer and K. A. Fowler",
      "t": "Groups of even order",
      "v": "Annals of Mathematics, 62(2):565–583, 1955",
      "role": "Gives a weaker bound on large subgroups that does not use the classification of finite simple groups."
    },
    {
      "a": "T. C. Burness and M. Giudici",
      "t": "Classical Groups, Derangements and Primes",
      "v": "Australian Mathematical Society Lecture Series. Cambridge University Press, 2016",
      "role": "Source of the notation and the subspace counts for classical groups."
    },
    {
      "a": "D. Burns and S. Schuster",
      "t": "Every (p, p − 2) graph is contained in its complement",
      "v": "Journal of Graph Theory, 1(3):277–279, 1977",
      "role": "The packing theorem that motivated the paper."
    },
    {
      "a": "P. J. Cameron",
      "t": "Finite permutation groups and finite simple groups",
      "v": "The Bulletin of the London Mathematical Society, 13(1):1–22, 1981",
      "role": "Used in the classification of highly homogeneous groups for Lemma 31 and Lemma 37."
    },
    {
      "a": "P. J. Cameron, C. E. Praeger, J. Saxl and G. M. Seitz",
      "t": "On the Sims conjecture and distance transitive graphs",
      "v": "The Bulletin of the London Mathematical Society, 15(5):499–506, 1983",
      "role": "Proves Sims's conjecture, which bounds the stabilisers in Corollary G."
    },
    {
      "a": "P. Potočnik, P. Spiga and G. Verret",
      "t": "On graph-restrictive permutation groups",
      "v": "Journal of Combinatorial Theory. Series B, 102(3):820–831, 2012",
      "role": "Conjectures that semiprimitive local actions bound vertex stabilisers, which would extend Corollary H."
    },
    {
      "a": "H. J. Coutts, M. Quick and C. M. Roney-Dougal",
      "t": "The primitive permutation groups of degree less than 4096",
      "v": "Communications in Algebra, 39(10):3526–3546, 2011",
      "role": "A source of the database of primitive groups used for Lemma 20."
    },
    {
      "a": "J. D. Dixon and B. Mortimer",
      "t": "Permutation groups",
      "v": "Volume 163 of Graduate Texts in Mathematics. Springer-Verlag, New York, 1996",
      "role": "The textbook reference for orbit counting and homogeneous groups."
    },
    {
      "a": "W. Feit and J. G. Thompson",
      "t": "Solvability of groups of odd order",
      "v": "Pacific Journal of Mathematics, 13:775–1029, 1963",
      "role": "Shows that groups of odd order are solvable, which avoids the classification in that case."
    },
    {
      "a": "A. Gardiner",
      "t": "Arc transitivity in graphs. III",
      "v": "The Quarterly Journal of Mathematics, 27(107):313–323, 1976",
      "role": "One of the results on Weiss's conjecture behind Corollary H."
    },
    {
      "a": "M. Giudici and L. Morgan",
      "t": "A class of semiprimitive groups that are graph-restrictive",
      "v": "The Bulletin of the London Mathematical Society, 46(6):1226–1236, 2014",
      "role": "Examples of local actions to which the argument for Corollary H extends."
    },
    {
      "a": "M. Giudici and L. Morgan",
      "t": "On locally semiprimitive graphs and a theorem of Weiss",
      "v": "Journal of Algebra, 427:104–117, 2015",
      "role": "Further examples of such local actions."
    },
    {
      "a": "S. Kohl",
      "t": "A bound on the order of the outer automorphism group of a finite simple group of given order",
      "v": "Online note, 2003",
      "role": "Bounds the outer automorphism group in the proof of Theorem L."
    },
    {
      "a": "G. Kozma and A. Lev",
      "t": "Bases and decomposition numbers of finite groups",
      "v": "Archiv der Mathematik, 58(5):417–424, 1992",
      "role": "Writes every finite group as a product of two small subsets, the key input for Theorem F."
    },
    {
      "a": "D. Kleitman, L. Finkelstein and T. Leighton",
      "t": "Applying the classification theorem for finite simple groups to minimize pin count in uniform permutation architectures (extended abstract)",
      "v": "In VLSI algorithms and architectures (Corfu, 1988), volume 319 of Lecture Notes in Computer Science, pages 247–256. Springer, New York, 1988",
      "role": "Gives the earlier upper bound $3\\sqrt{|G|}$ for difference bases."
    },
    {
      "a": "A. Lev",
      "t": "On large subgroups of finite groups",
      "v": "Journal of Algebra, 152(2):434–438, 1992",
      "role": "Provides the large subgroups on which the theorem of Kozma and Lev depends."
    },
    {
      "a": "M. W. Liebeck, C. E. Praeger and J. Saxl",
      "t": "On the O'Nan-Scott theorem for finite primitive permutation groups",
      "v": "Journal of the Australian Mathematical Society, 44(3):389–396, 1988",
      "role": "Describes the types of primitive groups that organise the second half of the paper."
    },
    {
      "a": "M. W. Liebeck and A. Shalev",
      "t": "Bases of primitive permutation groups",
      "v": "In Groups, Combinatorics and Geometry, pages 147–154. World Scientific, 2003",
      "role": "Source of the term standard action."
    },
    {
      "a": "H. Macbeth, J. Šiagiová and J. Širáň",
      "t": "Cayley graphs of given degree and diameter for cyclic, abelian, and metacyclic groups",
      "v": "Discrete Mathematics, 312(1):94–99, 2012",
      "role": "Connects small bases of groups with Cayley graphs of diameter two."
    },
    {
      "a": "A. Maróti",
      "t": "On the orders of primitive groups",
      "v": "Journal of Algebra, 258(2):631–640, 2002",
      "role": "Bounds the order of primitive groups, which makes the search for Lemma 20 finite."
    },
    {
      "a": "L. Morgan",
      "t": "Vertex-transitive graphs with local action the symmetric group on ordered pairs",
      "v": "Journal of Group Theory, 26(3):519–531, 2023",
      "role": "Another example of a local action that bounds stabilisers."
    },
    {
      "a": "L. Morgan, P. Spiga and G. Verret",
      "t": "On the order of Borel subgroups of group amalgams and an application to locally-transitive graphs",
      "v": "Journal of Algebra, 434:138–152, 2015",
      "role": "Another example of a local action that bounds stabilisers."
    },
    {
      "a": "B. Mortimer",
      "t": "The modular permutation representations of the known doubly transitive groups",
      "v": "Proceedings of the London Mathematical Society, s3-41(1):1–20, 1980",
      "role": "Lists the submodules that can occur as kernels in the proof of Lemma 31."
    },
    {
      "a": "B. Nathanson",
      "t": "On a problem of Rohrbach for finite groups",
      "v": "Journal of Number Theory, 41:69–76, 1992",
      "role": "Part of the history of bases of groups."
    },
    {
      "a": "P. M. Neumann",
      "t": "The lawlessness of groups of finitary permutations",
      "v": "Archiv der Mathematik, 26:561–566, 1975",
      "role": "One of the original sources of the separation lemma."
    },
    {
      "a": "C. E. Praeger",
      "t": "Finite quasiprimitive graphs",
      "v": "In Surveys in combinatorics, 1997 (London), volume 241 of London Mathematical Society Lecture Note Series, pages 65–85. Cambridge University Press, Cambridge, 1997",
      "role": "Source of the division of primitive groups into eight classes."
    },
    {
      "a": "L. Rédei and A. A. Rényi",
      "t": "On the representation of the numbers 1, 2, . . . , N by means of differences",
      "v": "Matematicheskii Sbornik. Novaya Seriya, 24/66:385–389, 1949",
      "role": "Introduces the analogous problem for integers."
    },
    {
      "a": "Herbert Robbins",
      "t": "A remark on Stirling's formula",
      "v": "The American Mathematical Monthly, 62(1):26–29, 1955",
      "role": "Provides the error term used to compare group orders in the proof of Lemma 20."
    },
    {
      "a": "H. Rohrbach",
      "t": "Anwendung eines Satzes der additiven Zahlentheorie auf eine gruppentheoretische Frage",
      "v": "Mathematische Zeitschrift, 42:538–542, 1937",
      "role": "The origin of the notion of a basis of a group."
    },
    {
      "a": "C. M. Roney-Dougal",
      "t": "The primitive permutation groups of degree less than 2500",
      "v": "Journal of Algebra, 292(1):154–183, 2005",
      "role": "A source of the database of primitive groups used for Lemma 20."
    },
    {
      "a": "C. M. Roney-Dougal and W. R. Unger",
      "t": "The affine primitive permutation groups of degree less than 1000",
      "v": "Journal of Symbolic Computation, 35(4):421–439, 2003",
      "role": "A source of the database of primitive groups used for Lemma 20."
    },
    {
      "a": "T. Schoen",
      "t": "Difference covers",
      "v": "Combinatorics, Probability and Computing, 16(5):775–787, 2007",
      "role": "Treats the related problem for intervals of integers."
    },
    {
      "a": "C. C. Sims",
      "t": "Computational methods in the study of permutation groups",
      "v": "In Computational Problems in Abstract Algebra (Proc. Conf., Oxford, 1967), pages 169–183. Pergamon, Oxford-New York-Toronto, Ont., 1970",
      "role": "A source of the database of primitive groups used for Lemma 20."
    },
    {
      "a": "J. Singer",
      "t": "A theorem in finite projective geometry and some applications to number theory",
      "v": "Transactions of the American Mathematical Society, 43(3):377–385, 1938",
      "role": "Constructs the cyclic difference sets that attain the bound of Theorem C."
    },
    {
      "a": "P. Spiga",
      "t": "An application of the local C(G, T) theorem to a conjecture of Weiss",
      "v": "The Bulletin of the London Mathematical Society, 48(1):12–18, 2016",
      "role": "Another example of a local action that bounds stabilisers."
    },
    {
      "a": "V. I. Trofimov",
      "t": "Vertex stabilizers of graphs with projective suborbits",
      "v": "Doklady Akademii Nauk SSSR, 315(3):544–546, 1990",
      "role": "One of the results on Weiss's conjecture behind Corollary H."
    },
    {
      "a": "V. I. Trofimov",
      "t": "Graphs with projective suborbits",
      "v": "Izvestiya Akademii Nauk SSSR. Seriya Matematicheskaya, 55(4):890–916, 1991",
      "role": "One of the results on Weiss's conjecture behind Corollary H."
    },
    {
      "a": "V. I. Trofimov",
      "t": "On the Weiss conjecture. I",
      "v": "Trudy Instituta Matematiki i Mekhaniki, 28(1):247–256, 2022",
      "role": "Recent work on bounding vertex stabilisers."
    },
    {
      "a": "R. Weiss",
      "t": "Groups with a (B, N)-pair and locally transitive graphs",
      "v": "Nagoya Mathematical Journal, 74:1–21, 1979",
      "role": "One of the results on Weiss's conjecture behind Corollary H."
    },
    {
      "a": "R. Weiss",
      "t": "Graphs which are locally Grassmann",
      "v": "Mathematische Annalen, 297(2):325–334, 1993",
      "role": "One of the results on Weiss's conjecture behind Corollary H."
    }
  ],
  "links": [
    [
      2,
      341.8,
      119.4,
      12.3,
      8.6,
      12
    ],
    [
      2,
      303.5,
      574.7,
      7.2,
      8.6,
      5
    ],
    [
      4,
      132.7,
      267.4,
      7.2,
      8.6,
      8
    ],
    [
      4,
      144.6,
      267.4,
      12.3,
      8.6,
      34
    ],
    [
      5,
      473.5,
      342.3,
      12.3,
      8.6,
      43
    ],
    [
      5,
      454.3,
      502.1,
      12.3,
      8.6,
      14
    ],
    [
      5,
      250.7,
      514.4,
      12.3,
      8.6,
      19
    ],
    [
      5,
      267.2,
      514.4,
      12.3,
      8.6,
      45
    ],
    [
      5,
      283.7,
      514.4,
      12.3,
      8.6,
      46
    ],
    [
      5,
      300.2,
      514.4,
      12.3,
      8.6,
      48
    ],
    [
      5,
      316.7,
      514.4,
      12.3,
      8.6,
      49
    ],
    [
      7,
      360.6,
      616.7,
      12.3,
      8.6,
      27
    ],
    [
      7,
      488.6,
      653.6,
      12.3,
      8.6,
      11
    ],
    [
      8,
      219.1,
      726.9,
      12.3,
      8.6,
      26
    ],
    [
      8,
      168.0,
      739.2,
      12.3,
      8.6,
      35
    ],
    [
      12,
      369.5,
      399.2,
      7.2,
      8.6,
      8
    ],
    [
      12,
      380.9,
      399.2,
      12.3,
      8.6,
      34
    ],
    [
      12,
      196.6,
      411.5,
      7.2,
      8.6,
      1
    ],
    [
      14,
      174.6,
      94.8,
      12.3,
      8.6,
      36
    ],
    [
      14,
      226.4,
      131.7,
      7.2,
      8.6,
      6
    ],
    [
      14,
      237.8,
      131.7,
      12.3,
      8.6,
      41
    ],
    [
      14,
      266.3,
      193.1,
      12.3,
      8.6,
      43
    ],
    [
      14,
      295.7,
      254.6,
      12.3,
      8.6,
      38
    ],
    [
      14,
      112.4,
      266.9,
      7.2,
      8.6,
      7
    ],
    [
      14,
      123.8,
      266.9,
      12.3,
      8.6,
      23
    ],
    [
      14,
      140.3,
      266.9,
      12.3,
      8.6,
      33
    ],
    [
      14,
      357.5,
      266.9,
      12.3,
      8.6,
      28
    ],
    [
      14,
      375.2,
      304.0,
      12.3,
      8.6,
      24
    ],
    [
      14,
      221.6,
      328.6,
      7.2,
      8.6,
      2
    ],
    [
      14,
      234.2,
      328.6,
      7.2,
      8.6,
      3
    ],
    [
      14,
      246.8,
      328.6,
      7.2,
      8.6,
      4
    ],
    [
      14,
      228.6,
      365.5,
      7.2,
      8.6,
      4
    ],
    [
      14,
      243.1,
      448.6,
      12.3,
      8.6,
      23
    ],
    [
      14,
      183.0,
      636.3,
      12.3,
      8.6,
      23
    ],
    [
      14,
      408.5,
      649.0,
      12.3,
      8.6,
      25
    ],
    [
      14,
      395.2,
      685.8,
      12.3,
      8.6,
      10
    ],
    [
      14,
      402.8,
      698.1,
      12.3,
      8.6,
      18
    ],
    [
      14,
      263.5,
      735.0,
      12.3,
      8.6,
      23
    ],
    [
      15,
      341.2,
      375.8,
      12.3,
      8.6,
      14
    ],
    [
      15,
      112.4,
      518.2,
      12.3,
      8.6,
      19
    ],
    [
      15,
      128.9,
      518.2,
      12.3,
      8.6,
      45
    ],
    [
      15,
      145.4,
      518.2,
      12.3,
      8.6,
      46
    ],
    [
      15,
      161.9,
      518.2,
      12.3,
      8.6,
      48
    ],
    [
      15,
      178.4,
      518.2,
      12.3,
      8.6,
      49
    ],
    [
      15,
      112.4,
      628.8,
      12.3,
      8.6,
      15
    ],
    [
      15,
      112.4,
      653.4,
      12.3,
      8.6,
      20
    ],
    [
      15,
      128.9,
      653.4,
      12.3,
      8.6,
      21
    ],
    [
      15,
      145.4,
      653.4,
      12.3,
      8.6,
      30
    ],
    [
      15,
      161.9,
      653.4,
      12.3,
      8.6,
      31
    ],
    [
      15,
      178.4,
      653.4,
      12.3,
      8.6,
      44
    ],
    [
      15,
      194.9,
      653.4,
      12.3,
      8.6,
      47
    ],
    [
      18,
      253.4,
      734.2,
      12.3,
      8.6,
      17
    ],
    [
      20,
      229.3,
      300.2,
      12.3,
      8.6,
      29
    ],
    [
      20,
      157.7,
      382.6,
      12.3,
      8.6,
      37
    ],
    [
      20,
      206.7,
      666.9,
      12.3,
      8.6,
      16
    ],
    [
      20,
      223.2,
      666.9,
      12.3,
      8.6,
      39
    ],
    [
      20,
      239.6,
      666.9,
      12.3,
      8.6,
      40
    ],
    [
      20,
      256.1,
      666.9,
      12.3,
      8.6,
      42
    ],
    [
      21,
      124.4,
      205.4,
      7.2,
      8.6,
      5
    ],
    [
      24,
      242.7,
      666.2,
      7.2,
      8.6,
      9
    ],
    [
      25,
      243.7,
      310.5,
      7.2,
      8.6,
      9
    ],
    [
      25,
      443.3,
      310.5,
      7.2,
      8.6,
      5
    ],
    [
      26,
      112.4,
      443.2,
      12.3,
      8.6,
      17
    ],
    [
      26,
      220.2,
      443.2,
      12.3,
      8.6,
      13
    ],
    [
      26,
      203.5,
      500.8,
      12.3,
      8.6,
      32
    ],
    [
      26,
      476.8,
      648.6,
      7.2,
      8.6,
      5
    ],
    [
      27,
      204.3,
      266.9,
      7.2,
      8.6,
      9
    ],
    [
      27,
      390.8,
      291.5,
      7.2,
      8.6,
      5
    ],
    [
      28,
      131.8,
      107.7,
      12.3,
      8.6,
      17
    ],
    [
      28,
      194.9,
      784.2,
      7.2,
      8.6,
      9
    ],
    [
      29,
      192.0,
      94.8,
      7.2,
      8.6,
      9
    ],
    [
      29,
      193.9,
      131.7,
      7.2,
      8.6,
      9
    ],
    [
      29,
      192.5,
      168.5,
      7.2,
      8.6,
      9
    ],
    [
      29,
      194.9,
      205.4,
      7.2,
      8.6,
      9
    ],
    [
      29,
      193.6,
      230.0,
      7.2,
      8.6,
      9
    ],
    [
      29,
      196.8,
      266.9,
      7.2,
      8.6,
      9
    ],
    [
      29,
      131.8,
      458.0,
      7.2,
      8.6,
      5
    ],
    [
      30,
      255.1,
      169.4,
      12.3,
      8.6,
      13
    ],
    [
      30,
      340.1,
      169.4,
      12.3,
      8.6,
      17
    ],
    [
      30,
      425.2,
      326.2,
      12.3,
      8.6,
      35
    ],
    [
      31,
      304.9,
      94.8,
      12.3,
      8.6,
      11
    ],
    [
      33,
      230.3,
      679.3,
      12.3,
      8.6,
      11
    ],
    [
      34,
      431.3,
      220.8,
      12.3,
      8.6,
      11
    ],
    [
      36,
      430.7,
      156.7,
      12.3,
      8.6,
      11
    ],
    [
      38,
      410.1,
      193.5,
      12.3,
      8.6,
      22
    ],
    [
      38,
      335.2,
      614.8,
      12.3,
      8.6,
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
