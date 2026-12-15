const edition = {
  "cover": {
    "title": "Pixel is All You Need",
    "authors": "Jie Chu · Haoting Shi · Fucheng Zhang · Jiawei Liu · Junwei Liao · Ying Wen · Muning Wen",
    "source": "arXiv 2611.22820v3 · 11 December 2026",
    "page": 1,
    "from": 172,
    "to": 375,
    "question": "Can an image generator solve the problem it sees?",
    "context": "A correct answer proves little. A language model may have worked it out and left the image generator to copy it.",
    "answer": "Trained on pixels alone, a model can learn to trace, count and add by writing each step on the image.",
    "display": "\\Large (13+15)\\times 6=168"
  },
  "margins": [
    71,
    541
  ],
  "groups": [
    [
      0,
      "Start"
    ],
    [
      1,
      "Who solved it?"
    ],
    [
      8,
      "A pixel workspace"
    ],
    [
      13,
      "Predicting error"
    ],
    [
      16,
      "Writing steps"
    ],
    [
      20,
      "Learning from attempts"
    ]
  ],
  "scenes": [
    {
      "key": "the-card",
      "label": "The card",
      "page": 2,
      "from": 73,
      "to": 206,
      "location": "§1 · Figure 1b",
      "title": "Who worked out 168?",
      "intro": "Qwen-Image-2.1 is shown the card “What is (13 + 15) × 6?” three times. The card never changes. Only the instruction beside it does.",
      "answer": "A language model wrote the second instruction, and it had already solved the problem. The third is the same instruction with the solution taken out. The generator writes 168 only when it is handed 168.<br><br>Drawing digits is not the difficulty, since recent generators render long passages legibly [5, 42, 46]. The missing part is the arithmetic. Is this card typical? (Bracketed numbers follow the order of the paper’s bibliography.)",
      "takeaway": "The rewritten instruction contains the solution.",
      "bounds": [
        318,
        541
      ],
      "layout": "lede",
      "table": [
        ["Instruction", "Answer box"],
        ["Complete the task shown on the card.", "Empty"],
        ["Write the text “<em>168</em>” inside the answer box …", "168"],
        ["Write the text inside the answer box …", "Empty"]
      ]
    },
    {
      "key": "visibility",
      "label": "Visibility",
      "page": 5,
      "from": 75,
      "to": 324,
      "location": "§3.1 · Figure 2",
      "title": "How much of the answer is already on the card?",
      "intro": "A model that can only copy should pass some tests and fail others. So the benchmark has six tasks, ordered by how much of the answer the card gives away.",
      "answer": "Every card comes with the same instruction, “Complete the task shown on the card. Keep everything else on the card unchanged.” A quarter of the source material is held out for testing.",
      "takeaway": "The cards range from copying to retrieving a fact.",
      "table": [
        ["Task", "Card", "Answer", "On the card?"],
        ["Copy", "Copy SZFZE", "SZFZE", "Yes"],
        ["Instruction", "<code>paper</code>, in capitals", "PAPER", "Its letters"],
        ["Context", "What color is the bag?", "purple", "In a sentence"],
        ["Visual", "What shape is blue?", "circle", "As a picture"],
        ["Arithmetic", "69 − 25", "44", "<em>No</em>"],
        ["Factual", "Capital of Czechia", "Prague", "<em>No</em>"]
      ]
    },
    {
      "key": "the-judge",
      "label": "The judge",
      "page": 15,
      "from": 301,
      "to": 349,
      "location": "Appendix A · Scoring",
      "title": "One wrong digit is a wrong answer",
      "intro": "A second model, Qwen3.8-Max, reads the answer box and types out what it sees. It is shown neither the question nor the correct answer, so it cannot be generous. Extra spaces are forgiven, and nothing else is, except case on tasks where it does not matter. Suppose the correct answer is 168.",
      "answer": "A video has many frames, so the judge reads eight of them. Table 1 counts the last frame only. Table 3 also reports whether any of the eight is right. Wan 3.0 without its rewriter scores 0% by the first rule and 1.7% by the second: now and then a correct answer appears and is gone by the end.",
      "takeaway": "An answer that disappears before the last frame can count in only one of the two scores.",
      "table": [
        ["Transcription", "Score"],
        ["<code>168</code>", "1"],
        ["<code>186</code>", "0"],
        ["<code>16</code>", "0"]
      ]
    },
    {
      "key": "answer-deletion",
      "label": "Answer deletion",
      "page": 6,
      "from": 74,
      "to": 272,
      "location": "§3.3 · Table 1",
      "title": "Delete the answer and keep everything else",
      "intro": "A rewritten prompt is also longer and more precise. Perhaps the precision helps, and not the answer? Delete separates the two. It keeps the rewrite and removes every trace of the answer, even one spelled out letter by letter.<span class='table-slot'></span>",
      "table": [
        ["Accuracy (%)", "Default", "Rewrite", "Delete"],
        ["Qwen-Image-2.1", "0.0", "86.0", "<em>0.0</em>"],
        ["FLUX.3-klein", "0.0", "83.4", "<em>0.0</em>"],
        ["FLUX.2-klein", "0.0", "55.5", "<em>0.0</em>"],
        ["LongCat-Image-Edit", "0.0", "20.4", "<em>0.0</em>"],
        ["MiniMax-H3", "1.4", "98.3", "<em>0.0</em>"]
      ],
      "answer": "If precise wording were enough, the last column would resemble the middle one. It is zero throughout.<br><br>Delete is scored on Factual and Arithmetic, where the answer cannot be read off the card (Tables 2 and 3). On those two tasks Qwen-Image-2.1 scores 90–95% with its rewrite.",
      "takeaway": "Removing answer text defeats the tested generators on the deletion sets.",
      "result": "answer-deletion",
      "layout": "theorem"
    },
    {
      "key": "rewriter-switch",
      "label": "Rewriter switch",
      "page": 16,
      "from": 386,
      "to": 520,
      "location": "Appendix B · Table 4",
      "title": "One switch, from 0% to 91.7%",
      "intro": "Three commercial systems let the user turn the rewriter off. The card, the instruction, the model and the random seed stay the same. With the switch off, every entry below is 0.<span class='table-slot'></span>",
      "table": [
        ["Switch on (%)", "Copy", "Instr.", "Context", "Visual", "Arith.", "Factual"],
        ["Qwen-Image-2.0-Pro", "60", "100", "100", "100", "90", "100"],
        ["Wan2.6-Image", "30", "90", "80", "100", "90", "100"],
        ["Wan 3.0", "90", "80", "90", "80", "70", "90"]
      ],
      "answer": "The two image editors do worst on Copy, the one task whose answer is in plain sight. They draw a fact better than a random string.<br><br>GPT-Image-2.5, Gemini-3-Pro-Image and Nano-Banana-2.1 have no such switch, so their high scores describe the language model and the generator together. What is known about their internals comes from documentation and an outside study [9, 26, 45].",
      "takeaway": "Only systems with a switch permit this paired test.",
      "result": "rewriter-switch",
      "layout": "theorem"
    },
    {
      "key": "text-signals",
      "label": "Text signals",
      "page": 17,
      "from": 401,
      "to": 484.5,
      "location": "Appendix D · Hidden states and thoughts",
      "title": "The answer arrives and is not drawn",
      "intro": "Inside Qwen-Image-2.1 a text encoder passes hidden states to the generator. The authors decode those states with the encoder’s own output layer [24]. On 140 of 150 questions the first token of the answer is among the ten most likely. That is a strong hint, though not yet a full answer. The generator draws none of them.",
      "answer": "Other models think in words before they draw. Then each image can be compared with the thought behind it.<span class='table-slot'></span>Without the answer in words, the image is almost never right. With it, success still depends on how well the model can draw.",
      "table": [
        ["Correct images", "Answer in thought", "Answer missing"],
        ["SenseNova", "287 of 290", "<em>1 of 10</em>"],
        ["InternVL-U", "36 of 148", "<em>0 of 152</em>"]
      ],
      "takeaway": "An answer can be available to the generator and still fail to appear.",
      "result": "text-signals",
      "layout": "theorem"
    },
    {
      "key": "copying-after-training",
      "label": "Copying after training",
      "page": 17,
      "from": 110,
      "to": 290,
      "location": "§3.4 · Table 5",
      "title": "Training teaches copying, not arithmetic",
      "intro": "Perhaps the generators only lack practice. Each gets a small trainable update (LoRA) for each task and 2,500 training steps on solved cards. The best copier of the four, FLUX.3-klein, then scores as follows.<span class='table-slot'></span>",
      "table": [
        ["Unseen cards", "Example", "Accuracy"],
        ["Copy a string", "<code>SZFZE → SZFZE</code>", "92.5%"],
        ["Write backwards (trained rule)", "<code>paper → repap</code>", "92%"],
        ["Drop first letter (new rule)", "<code>paper → aper</code>", "<em>0%</em>"],
        ["Arithmetic", "69 − 25 → 44", "<em>0.5%</em>"]
      ],
      "answer": "The update does not even memorize. On 100 arithmetic cards it was trained on, each seen about 19 times, the model scores 2%. On trained facts it scores 0%.<br><br>BAGEL behaves the same way [7]. Training raises its score from 46.7% to 59.6% when the prompt contains the answer, and leaves it at no more than 1.8% when it does not. Are pixels the obstacle, or the way these models were built?",
      "takeaway": "One editor transfers familiar rules to new words, but all four fail the new rule.",
      "result": "copying-after-training",
      "layout": "theorem"
    },
    {
      "key": "a-clean-test",
      "label": "A clean test",
      "page": 7,
      "from": 271,
      "to": 510,
      "location": "§4.1 · Figure 4",
      "title": "Take the language model away",
      "intro": "To find out, train a generator that has never had a text module. It sees solved canvases and nothing else. Here is one from Figure 4, with one operation on each line.",
      "answer": "To the model this is a picture. It receives no character codes, only grey values. If it writes 183 on an unseen problem, no hidden language model can take the credit.<br><br>Earlier work also read language from pixels [30, 36] or predicted rendered text patch by patch [4, 33]. Here a step may also be a drawing. Four tasks use text alone, and six mix text with mazes, curves and dots.",
      "takeaway": "The same image can hold the question, working and answer.",
      "formula": "\\begin{aligned}&17+9+1+12\\times13\\\\&17+9+1+156\\\\&26+1+156\\\\&27+156\\\\&183\\end{aligned}"
    },
    {
      "key": "trace-then-sum",
      "label": "Trace then sum",
      "page": 2,
      "from": 306,
      "to": 383,
      "location": "§1 · Figure 1c",
      "title": "Follow C, write 6, then follow D",
      "intro": "The question is $C+D=?$ and each letter stands for the number at the far end of its curve. The curves cross, so the only way to find the number is to follow the line.",
      "answer": "Each frame inks a quarter of a curve. After four frames the model writes $C=6$ and can turn to $D$, because the note keeps the six. The last frame needs only the two notes, $6+9=15$.<br><br>The problem is the paper’s own, solved by a 33M model that had not seen it. The curves are redrawn here.",
      "takeaway": "Writing a value on the canvas makes it available after attention shifts to the next curve."
    },
    {
      "key": "held-out-work",
      "label": "Held out work",
      "page": 17,
      "from": 577,
      "to": 721,
      "location": "Appendix E · Test construction",
      "title": "Old facts in new combinations",
      "intro": "A correct answer on a familiar problem could be memory. So the test problems are new in a controlled way. “In which country does the mother of Lydia Miller live?” takes three steps.",
      "answer": "The model is taught every single arrow, for all 300 invented people. Whole chains are taught for half of them. The test asks for chains about the other half, where each link is known and the combination is not.<br><br>The other tasks are split in the same spirit. Word Problems are taught with made-up names and tested with real ones. Multiplication is tested on products of two three-digit numbers, such as $340\\times702=680+238000=238680$.",
      "takeaway": "The factual split tests new combinations of facts the model has already seen.",
      "formula": "\\small\\text{Lydia Miller}\\xrightarrow{\\text{mother}}\\text{Robert Lewis}\\xrightarrow{\\text{city}}\\text{Nuremberg}\\xrightarrow{\\text{country}}\\text{Germany}"
    },
    {
      "key": "one-frame",
      "label": "One frame",
      "page": 8,
      "from": 221,
      "to": 305,
      "location": "§4.2 · Flow matching",
      "title": "A frame is drawn by removing noise",
      "intro": "Let $y$ be the canvas the model should draw and $\\epsilon$ an image of pure noise. Training mixes the two, and the model must recover $y$ from the mixture.",
      "answer": "Subtracting $x_t$ from $y$ shows why recovering $y$ is enough. It also gives the direction to move in.<span style=\"display:block;overflow-x:auto;overflow-y:hidden\">$$y-x_t=(1-t)(y-\\epsilon)\\quad\\Longrightarrow\\quad \\frac{\\mathrm{d}x_t}{\\mathrm{d}t}=y-\\epsilon=\\frac{y-x_t}{1-t}$$</span>So the model guesses $y$ [18], takes a small step in that direction and guesses again [20, 22]. The network is a transformer [28] that reads the current canvas and the noisy one together, cut into $(192/8)^2=576$ patches.",
      "takeaway": "A single frame takes several sampling steps to generate.",
      "formula": "x_t:=t\\,y+(1-t)\\,\\epsilon,\\qquad 0\\le t\\le 1"
    },
    {
      "key": "memory",
      "label": "Memory",
      "page": 8,
      "from": 311,
      "to": 431,
      "location": "§4.2 · Two training regimes",
      "title": "The canvas is the only memory",
      "intro": "“Peter has 31 cookies. Peter doubles the number of cookies. A friend gives Peter 2 cookies. Peter finds 19 more cookies.” Each frame is drawn by looking at the one before, and at nothing else.",
      "answer": "The last step needs 64, and it can find 64 only because the step before wrote it down. Direct answering has no such place. It must go from the story to 83 in one image.<br><br>Memory on paper also preserves mistakes. A smudged 64 is all the next step has to read. So the authors add slight noise to the input during training, with standard deviation 0.03, to make the model tolerate its own imperfect drawings (Appendix F).",
      "takeaway": "Only the visible canvas carries information between frames.",
      "formula": "\\boxed{\\begin{aligned}&31\\times2=62\\\\&\\\\&\\end{aligned}}\\;\\longrightarrow\\;\\boxed{\\begin{aligned}&31\\times2=62\\\\&62+2=64\\\\&\\end{aligned}}\\;\\longrightarrow\\;\\boxed{\\begin{aligned}&31\\times2=62\\\\&62+2=64\\\\&64+19=83\\end{aligned}}"
    },
    {
      "key": "step-error",
      "label": "Step error",
      "page": 8,
      "from": 545,
      "to": 642,
      "location": "§5.1 · Per-step error",
      "title": "Grade a single step",
      "intro": "To measure one step, start it from a perfect canvas. Then no earlier mistake can be blamed. For text the rule is simple: one wrong character and the step fails. For a drawing, let $P$ be the pixels the model changed and $Q$ those it should have changed.",
      "answer": "This is strict for thin lines. Take a long straight stroke, 3 pixels wide, and draw it 1 pixel too far to the side. Across its width, 2 pixels overlap out of 4 covered, so the IoU is 0.5 and the step fails. At 9 pixels wide the same slip gives $8/10=0.8$ and just passes.<br><br>The per-step error is the share of failed steps among 4,096. One joint model is graded on the average of three text tasks. The other is graded on Curve Tracing, since its two remaining tasks are already solved almost perfectly from 33M on.",
      "takeaway": "Per-step error excludes mistakes inherited from earlier frames.",
      "formula": "\\mathrm{IoU}:=\\frac{|P\\cap Q|}{|P\\cup Q|}\\ \\ge\\ 0.8"
    },
    {
      "key": "scaling",
      "label": "Scaling exponents",
      "page": 9,
      "from": 75,
      "to": 338,
      "location": "§5.2 · Figure 5",
      "title": "How much larger to halve the error?",
      "intro": "Let $N$ be the number of parameters and $L$ the per-step error. On doubly logarithmic axes the measured errors fall close to a line, which is the same as saying that they follow a power law [12, 14, 19].<span style=\"display:block;overflow-x:auto;overflow-y:hidden\">$$\\log L=\\log A-\\alpha\\log N\\quad\\Longleftrightarrow\\quad L(N):=A\\,N^{-\\alpha}$$</span>",
      "answer": "The exponent says what size buys. Making the model $c$ times larger multiplies the error by $c^{-\\alpha}$, so halving it takes<span style=\"display:block;overflow-x:auto;overflow-y:hidden\">$$c=2^{1/\\alpha}\\approx\\begin{cases}6.9&\\text{on text, }\\alpha=0.360\\\\7.7&\\text{on Curve Tracing, }\\alpha=0.340\\end{cases}$$</span>The line is fitted to four sizes, 7.6M, 33M, 58M and 130M, each the median of five runs. The fifth size, 458M, is left out so that the line can be tested on it.",
      "takeaway": "The fitted decline is slightly steeper for text.",
      "result": "scaling",
      "layout": "theorem"
    },
    {
      "key": "forecast",
      "label": "Held-out forecast",
      "page": 20,
      "from": 135,
      "to": 230,
      "location": "Appendix J · Table 7",
      "title": "The line predicts the fifth model",
      "intro": "Extend the line to the size it has not seen. The relative error is the measured value divided by the predicted one, minus 1.<span class='table-slot'></span>",
      "table": [
        ["$N=458$M", "Predicted", "Measured", "Relative error"],
        ["Text tasks", "0.0381", "0.0374", "−2%"],
        ["Curve Tracing", "0.1259", "0.1359", "+8%"]
      ],
      "answer": "How seriously should we take the −2%? Resampling the five runs of each size gives a 90% interval for the relative error from −26% to +23% on text, and from −4% to +24% on tracing. The agreement is good, but part of its precision is luck.<br><br>For tracing, the measured 0.1359 in fact lies just above the interval predicted for it, 0.1126 to 0.1335. The authors rest their claim on the overlap with the interval of the measurement, 0.1234 to 0.1559.",
      "takeaway": "The point estimates are close, with appreciable uncertainty across seeds.",
      "result": "forecast",
      "layout": "theorem"
    },
    {
      "key": "whole-solutions",
      "label": "Whole solutions",
      "page": 18,
      "from": 626,
      "to": 720,
      "location": "Appendix G · Rollouts",
      "title": "Small errors multiply",
      "intro": "A whole solution must survive every step. As a rough guide, suppose that steps fail independently, each with the average text error $L$ found above. Then four steps all succeed with probability $(1-L)^4$.",
      "answer": "This estimate is ours, not the paper’s, but it shows why the reliability of one step decides whether writing steps pays.<br><br>The paper measures whole solutions directly. The model starts from the question and reads its own frames. Each answer cell is matched to the nearest character of the font, and the entire string must agree. In Section 6 the number of frames is usually fixed in advance. In Section 7 the model stops when it writes an answer.",
      "takeaway": "Each comparison uses the same 1,024 fixed problems per test set.",
      "table": [
        ["Size", "7.6M", "130M", "458M"],
        ["$L$", "0.174", "0.064", "0.037"],
        ["$(1-L)^4$", "<em>0.47</em>", "0.77", "0.86"]
      ]
    },
    {
      "key": "word-problems",
      "label": "Word problems across sizes",
      "page": 19,
      "from": 685,
      "to": 721,
      "location": "§6 · Appendix I",
      "title": "Writing steps helps once the steps are reliable",
      "intro": "Return to Peter’s cookies. Frame by frame, the model computes $62$, then $64$, then $83$. Answering directly, it must do all three operations at once, as a person might without a scratchpad [25, 40].<span class='table-slot'></span>",
      "table": [
        ["Accuracy (%)", "7.6M", "33M", "130M"],
        ["Frame by frame", "3.7", "47.8", "<em>78.6</em>"],
        ["Direct", "0.5", "1.1", "1.2"]
      ],
      "answer": "The smallest model gains 3.2 points by writing its steps and the largest gains 77.4. Extra size alone does almost nothing for the direct model at this amount of training. The authors compare this to the emergent abilities of language models [39]. With three sizes we cannot tell whether the rise is sudden or gradual.",
      "takeaway": "The gain from writing subtotals grows with model size.",
      "result": "word-problems",
      "layout": "theorem"
    },
    {
      "key": "painting",
      "label": "Painting",
      "page": 18,
      "from": 193,
      "to": 288,
      "location": "Appendix E · Compute Then Paint",
      "title": "Paint where dots = 6 − 5",
      "intro": "Now the steps mix arithmetic with drawing. Three regions A, B and C contain dots, and the model must paint the one whose count equals $6-5$. In Figure 4 the finished note reads",
      "answer": "The length of the solution can be counted. There is 1 frame for the sum, 1 for each dot, 3 for the marks, and 3 to write the letter, box the label and paint. This canvas has 6 dots, so it takes $1+6+3+3=13$ frames, the shortest case. With counts of 4, 5 and 6 there are 15 dots and 22 frames. The paper reports the same range, 13 to 22.<br><br>To count as correct, the letter, the note and the painting must all be right, the last with an IoU of at least 0.8. A direct answer has no note, so only its letter and painting are checked.",
      "takeaway": "The final patch of ink must agree with both arithmetic and counting.",
      "formula": "\\underbrace{6-5=1}_{\\text{compute}}\\quad\\underbrace{\\text{A}2\\ \\ \\text{B}1\\ \\ \\text{C}3}_{\\text{count}}\\quad\\underbrace{\\text{A}{-}\\ \\ \\text{B}{+}\\ \\ \\text{C}{-}}_{\\text{compare}}\\quad\\longrightarrow\\quad\\text{B}"
    },
    {
      "key": "training-time",
      "label": "Longer direct training",
      "page": 10,
      "from": 73,
      "to": 213,
      "location": "§6 · Figure 6a",
      "title": "Can longer practice replace the steps?",
      "intro": "Direct answering produces one image where the other method produces many. So the authors also give it four times the training. At 130M, in percent:<span class='table-slot'></span>",
      "table": [
        ["Task", "Frame by frame", "Direct", "Direct, 4×"],
        ["Expressions", "88", "33", "<em>93</em>"],
        ["Word Problems", "79", "1", "44"],
        ["Sum Mazes", "70", "64", "<em>93</em>"],
        ["Trace Then Sum", "49", "17", "17"],
        ["Count Then Paint", "97", "81", "77"],
        ["Compute Then Paint", "98", "29", "31"]
      ],
      "answer": "On Expressions and Sum Mazes it can. On Trace Then Sum and Compute Then Paint extra training adds almost nothing, and the steps seem essential. The paper says that longer training “barely narrows the gap”. That fits these last two tasks, but not the table as a whole.",
      "takeaway": "Extra direct training closes the gap on two tasks.",
      "result": "training-time",
      "layout": "theorem"
    },
    {
      "key": "starting-points",
      "label": "Starting points",
      "page": 10,
      "from": 581,
      "to": 704,
      "location": "§7.1 · Controls",
      "title": "Can the model find better steps than it was shown?",
      "intro": "Reinforcement learning lets a model learn from its own attempts [10, 27]. To leave room for discovery, the authors start from a model taught to take large steps on text tasks, one to three operations per frame.",
      "answer": "From this one start the training branches. Two branches study more demonstrations, efficient in one case and wasteful in the other. The third practises on its own attempts. On the drawing tasks the start has been taught detours, such as tracing a curve nobody asked about.<br><br>The start is weak on purpose. On Word Problems it solves 23.7% at 130M, against 78.6% for the model of Section 6 that was shown every step.",
      "takeaway": "The post-training experiment starts over from deliberately weaker models.",
      "formula": "\\begin{aligned}\\text{shown:}\\quad&17+9+1+12\\times13\\;\\to\\;27+156\\;\\to\\;183\\\\[.3em]\\text{withheld:}\\quad&17+9+1+12\\times13\\;\\to\\;17+9+1+156\\\\&\\to\\;26+1+156\\;\\to\\;27+156\\;\\to\\;183\\end{aligned}"
    },
    {
      "key": "group-rewards",
      "label": "Group rewards",
      "page": 19,
      "from": 272,
      "to": 395,
      "location": "Appendix H · GRPO",
      "title": "Reward an attempt for beating its siblings",
      "intro": "The model attempts each problem eight times [2, 21]. An exact answer earns 1 point, and the fraction of correct characters earns up to 0.2 more. Suppose the answer is 183. Two attempts write 183 and six write 193.",
      "answer": "The update makes the transitions of the first two attempts more likely and those of the other six less likely. This is group relative policy optimization, GRPO [31]. If all eight attempts agree, every entry in the last row is zero and nothing is learned.<br><br>Every frame of an attempt receives the same score, since only the final answer is checked. A penalty keeps the model close to where it started. The example is ours.",
      "takeaway": "The model gets a stronger learning signal when attempts earn different rewards.",
      "table": [
        ["Step", "Two write 183", "Six write 193"],
        ["Reward", "$1+0.2=1.2$", "$0.2\\cdot\\frac23\\approx0.13$"],
        ["Minus mean 0.40", "+0.80", "−0.27"],
        ["Divided by s.d. 0.46", "<em>+1.73</em>", "−0.58"]
      ]
    },
    {
      "key": "redrawing",
      "label": "Redrawing",
      "page": 19,
      "from": 405,
      "to": 550,
      "location": "Appendix H · RFT",
      "title": "One maze, several right answers",
      "intro": "Walk from S to G by a shortest path and add the digits on the way. The paper’s maze from Figure 4 has shortest paths with different totals. The demonstration gives 30, and the blue one gives 28.",
      "answer": "For drawings the authors use rejection-sampling fine-tuning (RFT): keep the correct attempts with the fewest frames, redraw them cleanly, and train on the result. In a maze the redraw follows the path the model found, with its own total.<br><br>On the other three tasks the redraw is the standard solution. There the model only selects which problems it can already solve, and the authors supply the steps. RFT may also take up to four updates per round, against one for the supervised runs.",
      "takeaway": "The selected examples receive clean targets, and update counts can differ."
    },
    {
      "key": "reward-gains",
      "label": "Post-training gains",
      "page": 11,
      "from": 92,
      "to": 163,
      "location": "§7.2 · Figure 6b",
      "title": "Practice beats demonstrations at 130M",
      "intro": "The strongest rival is optimal SFT, which studies efficient demonstrations. In percent, at 130M:<span class='table-slot'></span>",
      "table": [
        ["Task", "Start", "SFT", "Own attempts", "Gain"],
        ["Expressions", "53", "71", "72", "+1"],
        ["Word Problems", "24", "39", "85", "<em>+46</em>"],
        ["Sum Mazes", "5", "24", "27", "+3"],
        ["Trace Then Sum", "20", "36", "44", "+8"],
        ["Count Then Paint", "36", "63", "74", "+11"],
        ["Compute Then Paint", "32", "61", "73", "+12"]
      ],
      "answer": "The gains differ widely, from one point to forty-six. At 33M the order reverses on Sum Mazes, 15 against 16, and on Trace Then Sum, 18 against 23.<br><br>On the four drawing tasks an answer counts only if it uses the fewest frames. The methods also differ in their number of updates and, on text, in the difficulty of their training problems, so the table compares whole recipes.",
      "takeaway": "The 130M comparison favors reward-based training on all six tasks.",
      "result": "reward-gains",
      "layout": "theorem"
    },
    {
      "key": "rollout-length",
      "label": "Rollout length",
      "page": 11,
      "from": 169,
      "to": 229,
      "location": "§7.2 · Expressions",
      "title": "It learns to take smaller steps",
      "intro": "Why would a model choose a longer solution? Suppose a frame with one operation succeeds with probability $p$ and a frame that does three at once with probability $q$. Then the two routes to 183 succeed with probability<span style=\"display:block;overflow-x:auto;overflow-y:hidden\">$$\\underbrace{p\\cdot p\\cdot p\\cdot p}_{\\text{four small steps}}\\qquad\\text{and}\\qquad\\underbrace{q\\cdot p}_{\\text{one large, one small}}$$</span>",
      "answer": "The small steps win when $p^3>q$. With $p=0.97$ this means $q<0.91$, so one difficult frame is enough to make the longer route better. The reward checks only the final answer and charges nothing for length. The calculation is ours, but it matches the direction the model takes.<br><br>On the drawing tasks the choice goes the other way. Only the shortest correct attempts are kept, so the detours disappear.",
      "takeaway": "The preferred length depends on what the task rewards.",
      "result": "rollout-length",
      "layout": "theorem"
    },
    {
      "key": "pixel-noise",
      "label": "Pixel noise",
      "page": 20,
      "from": 502,
      "to": 598,
      "location": "Appendix K · Direct updates",
      "title": "Why not learn from the raw drawings?",
      "intro": "Redrawing looks like an unnecessary detour. The authors explain that the model’s own frames still carry pixel noise, and that a model trained on them learns the noise too. Suppose each frame added independent noise of size $\\sigma$ and nothing removed it. After $n$ frames its size would be<span style=\"display:block;overflow-x:auto;overflow-y:hidden\">$$\\sqrt{\\sigma^2+\\cdots+\\sigma^2}=\\sigma\\sqrt n,\\qquad\\text{about }4.7\\,\\sigma\\text{ for }n=22$$</span>",
      "answer": "This simple model is ours. It suggests why the longest drawing tasks would suffer first. The paper does not isolate the cause with an experiment.<br><br>So the gains on drawing tasks belong to a method that includes clean redraws. The authors expect that a larger model with cleaner frames could do without them, and leave this open.",
      "takeaway": "The cross-modal gains depend on a procedure that includes clean redraws.",
      "result": "pixel-noise",
      "layout": "theorem"
    },
    {
      "key": "limits",
      "label": "Limits",
      "page": 21,
      "from": 135,
      "to": 255,
      "location": "Appendix K · Difficulty",
      "title": "Learning needs problems of the right difficulty",
      "intro": "GRPO learns nothing from eight attempts that all succeed or all fail. If one attempt succeeds with probability $p$, and partial credit is ignored, the chance of a mixed group is",
      "answer": "Expressions with one or two operations are nearly always solved, and those with six or eight nearly always missed. Four operations lie in between, so that is where the authors train and test.<br><br>It is also the longest length seen in training. The authors report limited transfer to longer expressions, and they leave coding and theorem proving outside the study.",
      "takeaway": "The strongest expression results concern the hardest familiar length.",
      "formula": "1-p^8-(1-p)^8=\\begin{cases}0.08&p=0.99\\\\{\\color{#b32b16}0.99}&p=0.5\\\\0.08&p=0.01\\end{cases}"
    },
    {
      "key": "scope",
      "label": "Scope",
      "page": 11,
      "from": 273,
      "to": 405,
      "location": "§8 · Conclusion",
      "title": "What did the pixels prove?",
      "intro": "We began with a card that said 168 and could not tell who had solved it. Here there is no one else to ask. The model has no text module, and yet it traces a curve to 6, another to 9, and writes 15.",
      "answer": "So pixels are not the obstacle, at least on small generated problems with a fixed font and grid. Which change matters most remains open, because the architecture, the data and the training all differ from those of the commercial systems.<br><br>Sound, touch and robot actions on the same canvas are still a proposal. The next question is whether the method survives without clean layouts and answers that can be checked.",
      "takeaway": "The paper demonstrates a possibility for text and drawings on controlled canvases.",
      "layout": "finale"
    }
  ],
  "results": [
    {
      "id": "answer-deletion",
      "label": "Answer deletion",
      "page": 6,
      "from": 74,
      "to": 272,
      "formal": "Qwen-Image-2.1 scores 0% under Default and 86.0% under Rewrite. MiniMax-H3 scores 1.4% and 98.3%. Both score 0% under Delete.",
      "plain": "Qwen-Image-2.1 scores 0% under Default and 86.0% under Rewrite. MiniMax-H3 scores 1.4% and 98.3%. Both score 0% under Delete. Removing answer text defeats the tested generators on the deletion sets."
    },
    {
      "id": "scaling",
      "label": "Scaling exponents",
      "page": 9,
      "from": 75,
      "to": 338,
      "formal": "The fitted exponents are 0.360 on the three text tasks and 0.340 on Curve Tracing.",
      "plain": "The fitted exponents are 0.360 on the three text tasks and 0.340 on Curve Tracing. The fitted decline is slightly steeper for text."
    },
    {
      "id": "training-time",
      "label": "Longer direct training",
      "page": 10,
      "from": 73,
      "to": 213,
      "formal": "At 33M and 130M, frame-by-frame training wins all six comparisons at 40,000 updates. It wins four of six against 160,000 direct updates.",
      "plain": "At 33M and 130M, frame-by-frame training wins all six comparisons at 40,000 updates. It wins four of six against 160,000 direct updates. Extra direct training closes the gap on two tasks."
    },
    {
      "id": "reward-gains",
      "label": "Post-training gains",
      "page": 11,
      "from": 92,
      "to": 163,
      "formal": "At 130M, GRPO reaches 84.6% on Word Problems against 39.0% for optimal SFT. Across tasks the reward-based methods beat optimal SFT six times at 130M and four times at 33M.",
      "plain": "At 130M, GRPO reaches 84.6% on Word Problems against 39.0% for optimal SFT. Across tasks the reward-based methods beat optimal SFT six times at 130M and four times at 33M. The 130M comparison favors reward-based training on all six tasks."
    },
    {
      "id": "rollout-length",
      "label": "Rollout length",
      "page": 11,
      "from": 169,
      "to": 229,
      "formal": "On Expressions the mean rollout grows from 3.34 to 4.53 frames at 33M and from 3.36 to 4.01 at 130M after reward training. Supervised runs average 3.3–3.4.",
      "plain": "On Expressions the mean rollout grows from 3.34 to 4.53 frames at 33M and from 3.36 to 4.01 at 130M after reward training. Supervised runs average 3.3–3.4. The preferred length depends on what the task rewards."
    },
    {
      "id": "rewriter-switch",
      "label": "Rewriter switch",
      "page": 16,
      "from": 386,
      "to": 520,
      "formal": "Turning rewriting on raises exact accuracy from 0% to 91.7% for Qwen-Image-2.0-Pro, 81.7% for Wan2.6-Image and 83.3% for the last frame of Wan 3.0.",
      "plain": "Turning rewriting on raises exact accuracy from 0% to 91.7% for Qwen-Image-2.0-Pro, 81.7% for Wan2.6-Image and 83.3% for the last frame of Wan 3.0. Only systems with a switch permit this paired test."
    },
    {
      "id": "copying-after-training",
      "label": "Copying after training",
      "page": 17,
      "from": 110,
      "to": 290,
      "formal": "The four editors copy 79.5–92.5% of new strings after training. On new arithmetic they score 0–1.5%, and on the factual sets all score 0%.",
      "plain": "The four editors copy 79.5–92.5% of new strings after training. On new arithmetic they score 0–1.5%, and on the factual sets all score 0%. One editor transfers familiar rules to new words, but all four fail the new rule."
    },
    {
      "id": "text-signals",
      "label": "Text signals",
      "page": 17,
      "from": 401,
      "to": 484.5,
      "formal": "On 140 of 150 factual questions, Qwen-Image-2.1 ranks the first answer token in the top ten in its conditioning states. It writes none of the answers.",
      "plain": "On 140 of 150 factual questions, Qwen-Image-2.1 ranks the first answer token in the top ten in its conditioning states. It writes none of the answers. An answer can be available to the generator and still fail to appear."
    },
    {
      "id": "word-problems",
      "label": "Word problems across sizes",
      "page": 19,
      "from": 685,
      "to": 721,
      "formal": "After 40,000 updates on three-step Word Problems with new names, frame-by-frame accuracy is 3.7%, 47.8% and 78.6% at 7.6M, 33M and 130M. Direct accuracy is 0.5%, 1.1% and 1.2%.",
      "plain": "After 40,000 updates on three-step Word Problems with new names, frame-by-frame accuracy is 3.7%, 47.8% and 78.6% at 7.6M, 33M and 130M. Direct accuracy is 0.5%, 1.1% and 1.2%. The gain from writing subtotals grows with model size."
    },
    {
      "id": "forecast",
      "label": "Held-out forecast",
      "page": 20,
      "from": 135,
      "to": 230,
      "formal": "At 458M, predicted and measured median errors are 0.0381 and 0.0374 for text, then 0.1259 and 0.1359 for tracing.",
      "plain": "At 458M, predicted and measured median errors are 0.0381 and 0.0374 for text, then 0.1259 and 0.1359 for tracing. The point estimates are close, with appreciable uncertainty across seeds."
    },
    {
      "id": "pixel-noise",
      "label": "Pixel noise",
      "page": 20,
      "from": 502,
      "to": 598,
      "formal": "The authors report no accuracy gain from applying on-policy GRPO directly to the cross-modal tasks at this scale.",
      "plain": "The authors report no accuracy gain from applying on-policy GRPO directly to the cross-modal tasks at this scale. The cross-modal gains depend on a procedure that includes clean redraws."
    }
  ],
  "definitions": {
    "canvas|canvases": "The image containing the question, space for working and the answer area.",
    "frame|frames": "One generated image of the workspace. Many sampling steps can go into a single frame.",
    "rollout|rollouts": "A sequence of generated frames beginning with the original problem.",
    "Default": "The card and a fixed instruction, without a supplied solution.",
    "Rewrite|rewriting": "A language model expands the instruction after seeing the card. Its prompt can contain the answer.",
    "Delete|deletion": "The rewritten prompt with the answer and its fragments removed.",
    "Render": "The prompt explicitly supplies the answer to a unified model.",
    "Think": "The unified model can generate text reasoning before drawing.",
    "answer visibility|visibility": "How much of the required answer is already printed on the card.",
    "LoRA|low-rank update": "A small trainable change to selected weight matrices. Here each task gets a rank-16 update.",
    "flow matching": "Training a network to predict how a noisy image should move toward the target image.",
    "direct answering|direct training": "Generating the final answer from the problem in a single frame.",
    "frame-by-frame training|frame by frame|frame-by-frame reasoning": "Learning consecutive image pairs and feeding each generated image back at test time.",
    "per-step error": "Fraction of incorrect next frames when the preceding image is correct.",
    "intersection over union|IoU": "Area shared by two pixel sets divided by the area covered by either set.",
    "seed|seeds": "A setting controlling random draws. The scaling study repeats each size five times.",
    "non-embedding parameters": "The parameter count used in the fit, excluding embedding weights.",
    "SFT|supervised fine-tuning": "Further training on demonstrations supplied by the experimenters.",
    "GRPO|group relative policy optimization": "An update based on how each attempt scores relative to other attempts at the same problem.",
    "RFT|rejection-sampling fine-tuning": "Select successful short rollouts and train on cleanly redrawn solutions.",
    "optimal SFT": "The efficient supervised comparison in §7. Text examples group one to three operations. Cross-modal examples omit detours.",
    "cross-modal tasks|cross-modal": "Tasks combining symbols and spatial operations such as drawing paths, counting dots and filling regions.",
    "joint model": "A model trained on several tasks together. The scaling study uses separate text and cross-modal groups."
  },
  "symbols": {
    "L": "Per-step error.",
    "A": "Fitted multiplier.",
    "N": "Number of non-embedding parameters.",
    "α": "Exponent governing the fall in error.",
    "y": "Clean target image.",
    "t": "Time from noise to data.",
    "ε": "Random noise image.",
    "x": "Mixture of target and noise."
  },
  "references": [
    {
      "a": "James Betker, Gabriel Goh, Li Jing, Tim Brooks, Jianfeng Wang, Linjie Li, Long Ouyang, Juntang Zhuang, Joyce Lee, Yufei Guo, Wesam Manassra, Prafulla Dhariwal, Casey Chu, Yunxin Jiao, and Aditya Ramesh",
      "t": "Improving image generation with better captions",
      "v": "Technical report, OpenAI, 2023",
      "role": "Explains how richer captions train a generator to follow descriptions."
    },
    {
      "a": "Kevin Black, Michael Janner, Yilun Du, Ilya Kostrikov, and Sergey Levine",
      "t": "Training diffusion models with reinforcement learning",
      "v": "In The Twelfth International Conference on Learning Representations, 2024",
      "role": "Provides the earlier policy-gradient method for diffusion sampling."
    },
    {
      "a": "Tim Brooks, Aleksander Holynski, and Alexei A. Efros",
      "t": "Instructpix2pix: Learning to follow image editing instructions",
      "v": "2023",
      "role": "Shows how an editor can follow a written instruction."
    },
    {
      "a": "Yekun Chai, Qingyi Liu, Jingwu Xiao, Shuohuan Wang, Yu Sun, and Hua Wu",
      "t": "Autoregressive pre-training on pixels and texts",
      "v": "In Proceedings of the 2024 Conference on Empirical Methods in Natural Language Processing, pages 3106–3125, Miami, Florida, USA, 2024. Association for Computational Linguistics",
      "role": "PixelGPT predicts text as patches, a precursor to predicting a whole working canvas."
    },
    {
      "a": "Jingye Chen, Yupan Huang, Tengchao Lv, Lei Cui, Qifeng Chen, and Furu Wei",
      "t": "Textdiffuser: Diffusion models as text painters",
      "v": "In Thirty-seventh Conference on Neural Information Processing Systems, 2023",
      "role": "Demonstrates legible lettering in generated images."
    },
    {
      "a": "Xiaokang Chen, Zhiyu Wu, Xingchao Liu, Zizheng Pan, Wen Liu, Zhenda Xie, Xingkai Yu, and Chong Ruan",
      "t": "Janus-pro: Unified multimodal understanding and generation with data and model scaling",
      "v": "2025",
      "role": "Illustrates separate pathways for understanding and generation in Janus-Pro."
    },
    {
      "a": "Chaorui Deng, Deyao Zhu, Kunchang Li, Chenhui Gou, Feng Li, Zeyu Wang, Shu Zhong, Weihao Yu, Xiaonan Nie, Ziang Song, Guang Shi, and Haoqi Fan",
      "t": "Emerging properties in unified multimodal pretraining",
      "v": "2025",
      "role": "Introduces the BAGEL architecture tested with and without text reasoning."
    },
    {
      "a": "Rongyao Fang, Chengqi Duan, Kun Wang, Linjiang Huang, Hao Li, Hao Tian, Shilin Yan, Weihao Yu, Xingyu Zeng, Jifeng Dai, Xihui Liu, and Hongsheng Li",
      "t": "GoT: Unleashing reasoning capability of MLLM for visual generation and editing",
      "v": "In The Thirty-ninth Annual Conference on Neural Information Processing Systems, 2025",
      "role": "Uses a multimodal language model to plan generation and editing."
    },
    {
      "a": "Google",
      "t": "Gemini thinking",
      "v": "Gemini API documentation. Accessed: 2026-11-16",
      "role": "Documents the thinking step the authors discuss for Gemini."
    },
    {
      "a": "Daya Guo et al",
      "t": "DeepSeek-R1: Incentivizing reasoning capability in LLMs via reinforcement learning",
      "v": "arXiv preprint arXiv:2501.12948, 2025",
      "role": "Motivates checking whether reward training lengthens solutions."
    },
    {
      "a": "Ziyu Guo, Xinyan Chen, Renrui Zhang, Ruichuan An, Yu Qi, Dongzhi Jiang, Xiangtai Li, Manyuan Zhang, Hongsheng Li, and Pheng-Ann Heng",
      "t": "Are video models ready as zero-shot reasoners? an empirical study with the MME-CoF benchmark",
      "v": "In Conference on Computer Vision and Pattern Recognition 2026, 2026",
      "role": "Tests the limits of video reasoning across twelve dimensions."
    },
    {
      "a": "Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch, Elena Buchatskaya, Trevor Cai, Eliza Rutherford, Diego de Las Casas, Lisa Anne Hendricks, Johannes Welbl, Aidan Clark, Tom Hennigan, Eric Noland, Katie Millican, George van den Driessche, Bogdan Damoc, Aurelia Guy, Simon Osindero, Karen Simonyan, Erich Elsen, Oriol Vinyals, Jack W. Rae, and Laurent Sifre",
      "t": "Training compute-optimal large language models",
      "v": "In Advances in Neural Information Processing Systems, pages 30016–30030. Curran Associates, Inc., 2022",
      "role": "Provides a language-model precedent for fitting performance against scale."
    },
    {
      "a": "Yushi Hu, Weijia Shi, Xingyu Fu, Dan Roth, Mari Ostendorf, Luke Zettlemoyer, Noah A. Smith, and Ranjay Krishna",
      "t": "Visual sketchpad: Sketching as a visual chain of thought for multimodal language models",
      "v": "In The Thirty-eighth Annual Conference on Neural Information Processing Systems, 2024",
      "role": "Uses sketches as intermediate work for a language model."
    },
    {
      "a": "Jared Kaplan, Sam McCandlish, Tom Henighan, Tom B. Brown, Benjamin Chess, Rewon Child, Scott Gray, Alec Radford, Jeffrey Wu, and Dario Amodei",
      "t": "Scaling laws for neural language models",
      "v": "2020",
      "role": "Motivates a power law in parameter count."
    },
    {
      "a": "Siqi Kou, Jiachun Jin, Zetong Zhou, Ye Ma, Yugang Wang, Quan Chen, Peng Jiang, Xiao Yang, Jun Zhu, Kai Yu, and Zhijie Deng",
      "t": "Think-then-generate: Reasoning-aware text-to-image diffusion with LLM encoders",
      "v": "In Forty-third International Conference on Machine Learning, 2026",
      "role": "Studies how an encoder can reason before diffusion begins."
    },
    {
      "a": "Black Forest Labs, Stephen Batifol, Andreas Blattmann, Frederic Boesel, Saksham Consul, Cyril Diagne, Tim Dockhorn, Jack English, Zion English, Patrick Esser, Sumith Kulal, Kyle Lacey, Yam Levi, Cheng Li, Dominik Lorenz, Jonas Müller, Dustin Podell, Robin Rombach, Harry Saini, Axel Sauer, and Luke Smith",
      "t": "FLUX.1 Kontext: Flow matching for in-context image generation and editing in latent space",
      "v": "2025",
      "role": "Provides an example of instruction-guided editing."
    },
    {
      "a": "Chengzu Li, Wenshan Wu, Huanyu Zhang, Yan Xia, Shaoguang Mao, Li Dong, Ivan Vulić, and Furu Wei",
      "t": "Imagine while reasoning in space: Multimodal visualization-of-thought",
      "v": "In Forty-second International Conference on Machine Learning, 2025",
      "role": "Uses generated images to support spatial reasoning in a language model."
    },
    {
      "a": "Tianhong Li and Kaiming He",
      "t": "Back to basics: Let denoising generative models denoise",
      "v": "In Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), 2026",
      "role": "Supplies the clean-image prediction recipe used with a velocity loss."
    },
    {
      "a": "Zhengyang Liang, Hao He, Ceyuan Yang, and Bo Dai",
      "t": "Scaling laws for diffusion transformers",
      "v": "2026",
      "role": "Provides a comparison for scaling diffusion transformers."
    },
    {
      "a": "Yaron Lipman, Ricky T. Q. Chen, Heli Ben-Hamu, Maximilian Nickel, and Matthew Le",
      "t": "Flow matching for generative modeling",
      "v": "In The Eleventh International Conference on Learning Representations, 2023",
      "role": "Defines the flow-matching framework for generating each frame."
    },
    {
      "a": "Jie Liu, Gongye Liu, Jiajun Liang, Yangguang Li, Jiaheng Liu, Xintao Wang, Pengfei Wan, Di Zhang, and Wanli Ouyang",
      "t": "Flow-GRPO: Training flow matching models via online RL",
      "v": "In The Thirty-ninth Annual Conference on Neural Information Processing Systems, 2025",
      "role": "Supplies the stochastic sampler used to score rollout transitions."
    },
    {
      "a": "Xingchao Liu, Chengyue Gong, and Qiang Liu",
      "t": "Flow straight and fast: Learning to generate and transfer data with rectified flow",
      "v": "In The Eleventh International Conference on Learning Representations, 2023",
      "role": "Provides the straight interpolation between noise and data."
    },
    {
      "a": "Yuwei Niu, Munan Ning, Mengren Zheng, Weiyang Jin, Bin Lin, Peng Jin, Jiaqi Liao, Chaoran Feng, Fanqing Meng, Kun-Peng Ning, Bin Zhu, and Li Yuan",
      "t": "WISE: World knowledge-informed semantic evaluation for text-to-image generation",
      "v": "In Forty-third International Conference on Machine Learning, 2026",
      "role": "Tests whether generated images reflect world knowledge."
    },
    {
      "a": "nostalgebraist",
      "t": "Interpreting GPT: the logit lens",
      "v": "LessWrong blog post, 2020",
      "role": "Motivates decoding hidden states with the encoder’s own output head."
    },
    {
      "a": "Maxwell Nye, Anders Johan Andreassen, Guy Gur-Ari, Henryk Michalewski, Jacob Austin, David Bieber, David Dohan, Aitor Lewkowycz, Maarten Bosma, David Luan, Charles Sutton, and Augustus Odena",
      "t": "Show your work: Scratchpads for intermediate computation with language models",
      "v": "arXiv preprint arXiv:2112.00114, 2021",
      "role": "Motivates giving a model space to record intermediate computations."
    },
    {
      "a": "OpenAI",
      "t": "Image generation",
      "v": "OpenAI API documentation. Accessed: 2026-11-16",
      "role": "Documents prompt revision before image generation."
    },
    {
      "a": "Long Ouyang et al",
      "t": "Training language models to follow instructions with human feedback",
      "v": "In Advances in Neural Information Processing Systems (NeurIPS), pages 27730–27744, 2022",
      "role": "Provides a precedent for reinforcement learning after supervised training."
    },
    {
      "a": "William Peebles and Saining Xie",
      "t": "Scalable diffusion models with transformers",
      "v": "In Proceedings of the IEEE/CVF International Conference on Computer Vision (ICCV), pages 4195–4205, 2023",
      "role": "Introduces the diffusion transformer backbone."
    },
    {
      "a": "Sucheng Ren, Chen Chen, Zhenbang Wang, Liangchen Song, Xiangxin Zhu, Alan Yuille, Liang-Chieh Chen, and Jiasen Lu",
      "t": "Large language models are universal reasoners for visual generation",
      "v": "2026",
      "role": "Studies language models as reasoning modules for image generation."
    },
    {
      "a": "Phillip Rust, Jonas F. Lotz, Emanuele Bugliarello, Elizabeth Salesky, Miryam de Lhoneux, and Desmond Elliott",
      "t": "Language modelling with pixels",
      "v": "In The Eleventh International Conference on Learning Representations, 2023",
      "role": "PIXEL learns language representations from rendered text."
    },
    {
      "a": "Zhihong Shao, Peiyi Wang, Qihao Zhu, Runxin Xu, Junxiao Song, Xiao Bi, Haowei Zhang, Mingchuan Zhang, Y. K. Li, Y. Wu, and Daya Guo",
      "t": "DeepSeekMath: Pushing the limits of mathematical reasoning in open language models",
      "v": "2024",
      "role": "Introduces the group-relative update used for the two text tasks."
    },
    {
      "a": "Kaiyue Sun, Rongyao Fang, Chengqi Duan, Xian Liu, Aoxue Li, and Xihui Liu",
      "t": "T2I-ReasonBench: Benchmarking reasoning-informed text-to-image generation",
      "v": "2026",
      "role": "Evaluates reasoning in text-to-image generation."
    },
    {
      "a": "Yintao Tai, Xiyang Liao, Alessandro Suglia, and Antonio Vergari",
      "t": "PIXAR: Auto-regressive language modeling in pixel space",
      "v": "In Findings of the Association for Computational Linguistics: ACL 2024, pages 14673–14695, Bangkok, Thailand, 2024. Association for Computational Linguistics",
      "role": "PIXAR predicts successive patches of rendered text."
    },
    {
      "a": "Chameleon Team",
      "t": "Chameleon: Mixed-modal early-fusion foundation models",
      "v": "2025",
      "role": "Illustrates early fusion of text and image tokens."
    },
    {
      "a": "Jingqi Tong, Yurong Mou, Hangcheng Li, Mingzhe Li, Yongzhuo Yang, Ming Zhang, Qiguang Chen, Tianyi Liang, Xiaomeng Hu, Yining Zheng, Xinchi Chen, Jun Zhao, Xuanjing Huang, and Xipeng Qiu",
      "t": "Thinking with video: Video generation as a promising multimodal reasoning paradigm",
      "v": "In Conference on Computer Vision and Pattern Recognition 2026, 2026",
      "role": "Studies math in video with a prompt rewriter."
    },
    {
      "a": "Michael Tschannen, Basil Mustafa, and Neil Houlsby",
      "t": "CLIPPO: Image-and-language understanding from pixels only",
      "v": "In 2023 IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), pages 11006–11017, 2023",
      "role": "Shows how a single visual encoder can process images and rendered language."
    },
    {
      "a": "Team Wan, Ang Wang, Baole Ai, Bin Wen, Chaojie Mao, Chen-Wei Xie, Di Chen, Feiwu Yu, Haiming Zhao, Jianxiao Yang, Jianyuan Zeng, Jiayu Wang, Jingfeng Zhang, Jingren Zhou, Jinkai Wang, Jixuan Chen, Kai Zhu, Kang Zhao, Keyu Yan, Lianghua Huang, Mengyang Feng, Ningyi Zhang, Pandeng Li, Pingyu Wu, Ruihang Chu, Ruili Feng, Shiwei Zhang, Siyang Sun, Tao Fang, Tianxing Wang, Tianyi Gui, Tingyu Weng, Tong Shen, Wei Lin, Wei Wang, Wei Wang, Wenmeng Zhou, Wente Wang, Wenting Shen, Wenyuan Yu, Xianzhong Shi, Xiaoming Huang, Xin Xu, Yan Kou, Yangyu Lv, Yifei Li, Yijing Liu, Yiming Wang, Yingya Zhang, Yitong Huang, Yong Li, You Wu, Yu Liu, Yulin Pan, Yun Zheng, Yuntao Hong, Yupeng Shi, Yutong Feng, Zeyinzi Jiang, Zhen Han, Zhi-Fan Wu, and Ziyu Liu",
      "t": "Wan: Open and advanced large-scale video generative models",
      "v": "2025",
      "role": "Describes the Wan family used in video comparisons."
    },
    {
      "a": "Haoran Wei, Yaofeng Sun, and Yukun Li",
      "t": "DeepSeek-OCR: Contexts optical compression",
      "v": "2025",
      "role": "Compresses text into visual tokens for a language model."
    },
    {
      "a": "Jason Wei, Yi Tay, Rishi Bommasani, Colin Raffel, Barret Zoph, Sebastian Borgeaud, Dani Yogatama, Maarten Bosma, Denny Zhou, Donald Metzler, Ed H. Chi, Tatsunori Hashimoto, Oriol Vinyals, Percy Liang, Jeff Dean, and William Fedus",
      "t": "Emergent abilities of large language models",
      "v": "Transactions on Machine Learning Research, 2022a. Survey Certification",
      "role": "Motivates comparing the gain from intermediate work at several scales."
    },
    {
      "a": "Jason Wei, Xuezhi Wang, Dale Schuurmans, Maarten Bosma, Brian Ichter, Fei Xia, Ed H. Chi, Quoc V Le, and Denny Zhou",
      "t": "Chain-of-thought prompting elicits reasoning in large language models",
      "v": "In Advances in Neural Information Processing Systems, 2022b",
      "role": "Provides the language-model analogue of writing one step per frame."
    },
    {
      "a": "Thaddäus Wiedemer, Yuxuan Li, Paul Vicol, Shixiang Shane Gu, Nick Matarese, Kevin Swersky, Been Kim, Priyank Jaini, and Robert Geirhos",
      "t": "Video models are zero-shot learners and reasoners",
      "v": "2025",
      "role": "Reports zero-shot visual problem solving across video frames."
    },
    {
      "a": "Chenfei Wu, Jiahao Li, Jingren Zhou, Junyang Lin, Kaiyuan Gao, Kun Yan, Shengming Yin, Shuai Bai, Xiao Xu, Yilei Chen, Yuxiang Chen, Zecheng Tang, Zekai Zhang, Zhengyi Wang, An Yang, Bowen Yu, Chen Cheng, Dayiheng Liu, Deqing Li, Hang Zhang, Hao Meng, Hu Wei, Jingyuan Ni, Kai Chen, Kuan Cao, Liang Peng, Lin Qu, Minggang Wu, Peng Wang, Shuting Yu, Tingkun Wen, Wensen Feng, Xiaoxiao Xu, Yi Wang, Yichang Zhang, Yongqiang Zhu, Yujia Wu, Yuxuan Cai, and Zenan Liu",
      "t": "Qwen-image technical report",
      "v": "2025",
      "role": "Describes the Qwen image family used to probe rendering and rewriting."
    },
    {
      "a": "Yongliang Wu, Zonghui Li, Xinting Hu, Xinyu Ye, Xianfang Zeng, Gang Yu, Wenbo Zhu, Bernt Schiele, Ming-Hsuan Yang, and Xu Yang",
      "t": "KRIS-Bench: Benchmarking next-level intelligent image editing models",
      "v": "In The Thirty-ninth Annual Conference on Neural Information Processing Systems Datasets and Benchmarks Track, 2026",
      "role": "Benchmarks reasoning in image editing."
    },
    {
      "a": "Jinheng Xie, Weijia Mao, Zechen Bai, David Junhao Zhang, Weihao Wang, Kevin Qinghong Lin, Yuchao Gu, Zhijie Chen, Zhenheng Yang, and Mike Zheng Shou",
      "t": "Show-o: One single transformer to unify multimodal understanding and generation",
      "v": "2025",
      "role": "Uses one transformer for understanding and image generation."
    },
    {
      "a": "Zhiyuan Yan, Junyan Ye, Weijia Li, Zilong Huang, Shenghai Yuan, Xiangyang He, Kaiqing Lin, Jun He, Conghui He, and Li Yuan",
      "t": "GPT-ImgEval: A comprehensive benchmark for diagnosing GPT4o in image generation",
      "v": "2025",
      "role": "Offers indirect evidence about the language stage in GPT image generation."
    },
    {
      "a": "Yukang Yang, Dongnan Gui, Yuhui Yuan, Weicong Liang, Haisong Ding, Han Hu, and Kai Chen",
      "t": "GlyphControl: Glyph conditional controllable visual text generation",
      "v": "In Thirty-seventh Conference on Neural Information Processing Systems, 2023",
      "role": "Shows how glyph conditioning can control the text an image displays."
    },
    {
      "a": "Xiangyu Zhao, Peiyuan Zhang, Kexian Tang, Xiaorong Zhu, Hao Li, Wenhao Chai, Zicheng Zhang, Renqiu Xia, Guangtao Zhai, Junchi Yan, Hua Yang, Xue Yang, and Haodong Duan",
      "t": "Envisioning beyond the pixels: Benchmarking reasoning-informed visual editing",
      "v": "In The Thirty-ninth Annual Conference on Neural Information Processing Systems Datasets and Benchmarks Track, 2026",
      "role": "Tests reasoning requirements in visual edits."
    },
    {
      "a": "Chunting Zhou, Lili Yu, Arun Babu, Kushal Tirumala, Michihiro Yasunaga, Leonid Shamis, Jacob Kahn, Xuezhe Ma, Luke Zettlemoyer, and Omer Levy",
      "t": "Transfusion: Predict the next token and diffuse images with one multi-modal model",
      "v": "2024",
      "role": "Combines text prediction and image diffusion in one model."
    }
  ],
  "links": [
    [
      1,
      249.92,
      648.03,
      48.5,
      11.95,
      5
    ],
    [
      1,
      302.07,
      648.03,
      21.51,
      11.95,
      5
    ],
    [
      1,
      327.22,
      648.03,
      47.95,
      11.95,
      46
    ],
    [
      1,
      378.8,
      648.03,
      21.52,
      11.95,
      46
    ],
    [
      1,
      403.96,
      648.03,
      40.9,
      11.95,
      42
    ],
    [
      1,
      448.49,
      648.03,
      21.51,
      11.95,
      42
    ],
    [
      1,
      160.9,
      659.99,
      56.93,
      11.95,
      3
    ],
    [
      1,
      221.87,
      659.99,
      21.55,
      11.95,
      3
    ],
    [
      1,
      247.46,
      659.99,
      47.39,
      11.95,
      16
    ],
    [
      1,
      298.89,
      659.99,
      21.55,
      11.95,
      16
    ],
    [
      1,
      141.1,
      671.94,
      50.36,
      11.95,
      7
    ],
    [
      1,
      195.57,
      671.94,
      22.09,
      11.95,
      7
    ],
    [
      1,
      221.78,
      671.94,
      49.94,
      11.95,
      48
    ],
    [
      1,
      275.83,
      671.94,
      22.09,
      11.95,
      48
    ],
    [
      1,
      302.04,
      671.94,
      42.4,
      11.95,
      44
    ],
    [
      1,
      348.56,
      671.94,
      22.09,
      11.95,
      44
    ],
    [
      1,
      374.77,
      671.94,
      50.5,
      11.95,
      6
    ],
    [
      1,
      429.39,
      671.94,
      22.09,
      11.95,
      6
    ],
    [
      1,
      455.59,
      671.94,
      26.29,
      11.95,
      34
    ],
    [
      1,
      486.0,
      671.94,
      22.09,
      11.95,
      34
    ],
    [
      1,
      345.92,
      683.9,
      71.46,
      11.95,
      41
    ],
    [
      1,
      421.48,
      683.9,
      21.91,
      11.95,
      41
    ],
    [
      2,
      445.51,
      592.42,
      45.61,
      11.95,
      11
    ],
    [
      2,
      495.21,
      592.42,
      21.81,
      11.95,
      11
    ],
    [
      2,
      521.11,
      592.42,
      19.88,
      11.95,
      15
    ],
    [
      2,
      71.0,
      604.37,
      24.13,
      11.95,
      15
    ],
    [
      2,
      99.22,
      604.37,
      21.91,
      11.95,
      15
    ],
    [
      2,
      125.23,
      604.37,
      44.74,
      11.95,
      29
    ],
    [
      2,
      174.06,
      604.37,
      21.91,
      11.95,
      29
    ],
    [
      2,
      102.11,
      646.22,
      57.32,
      11.95,
      1
    ],
    [
      2,
      163.7,
      646.22,
      22.31,
      11.95,
      1
    ],
    [
      2,
      190.29,
      646.22,
      51.22,
      11.95,
      5
    ],
    [
      2,
      245.79,
      646.22,
      22.31,
      11.95,
      5
    ],
    [
      2,
      272.38,
      646.22,
      43.33,
      11.95,
      42
    ],
    [
      2,
      319.99,
      646.22,
      22.31,
      11.95,
      42
    ],
    [
      2,
      346.58,
      646.22,
      46.43,
      11.95,
      15
    ],
    [
      2,
      397.28,
      646.22,
      22.31,
      11.95,
      15
    ],
    [
      2,
      405.27,
      670.13,
      44.9,
      11.95,
      18
    ],
    [
      2,
      454.22,
      670.13,
      21.55,
      11.95,
      18
    ],
    [
      2,
      479.82,
      670.13,
      59.85,
      11.95,
      20
    ],
    [
      2,
      70.75,
      682.08,
      22.05,
      11.95,
      20
    ],
    [
      2,
      96.92,
      682.08,
      71.79,
      11.95,
      28
    ],
    [
      2,
      172.82,
      682.08,
      22.05,
      11.95,
      28
    ],
    [
      3,
      187.01,
      169.14,
      69.46,
      11.95,
      12
    ],
    [
      3,
      260.55,
      169.14,
      21.71,
      11.95,
      12
    ],
    [
      3,
      286.34,
      169.14,
      58.51,
      11.95,
      14
    ],
    [
      3,
      348.92,
      169.14,
      21.71,
      11.95,
      14
    ],
    [
      3,
      327.98,
      234.89,
      44.02,
      11.95,
      40
    ],
    [
      3,
      376.08,
      234.89,
      27.45,
      11.95,
      40
    ],
    [
      3,
      522.05,
      282.71,
      18.94,
      11.95,
      39
    ],
    [
      3,
      71.0,
      294.67,
      24.13,
      11.95,
      39
    ],
    [
      3,
      99.22,
      294.67,
      26.89,
      11.95,
      39
    ],
    [
      3,
      505.93,
      312.6,
      35.07,
      11.95,
      27
    ],
    [
      3,
      71.0,
      324.55,
      22.98,
      11.95,
      27
    ],
    [
      3,
      97.26,
      324.55,
      21.51,
      11.95,
      27
    ],
    [
      3,
      122.05,
      324.55,
      46.14,
      11.95,
      31
    ],
    [
      3,
      171.46,
      324.55,
      21.51,
      11.95,
      31
    ],
    [
      3,
      517.92,
      584.45,
      23.07,
      11.95,
      16
    ],
    [
      3,
      71.0,
      596.41,
      24.62,
      11.95,
      16
    ],
    [
      3,
      99.89,
      596.41,
      22.31,
      11.95,
      16
    ],
    [
      3,
      126.46,
      596.41,
      48.39,
      11.95,
      37
    ],
    [
      3,
      179.11,
      596.41,
      22.31,
      11.95,
      37
    ],
    [
      3,
      205.69,
      596.41,
      43.31,
      11.95,
      42
    ],
    [
      3,
      253.26,
      596.41,
      22.31,
      11.95,
      42
    ],
    [
      3,
      428.05,
      596.41,
      49.13,
      11.95,
      16
    ],
    [
      3,
      481.45,
      596.41,
      22.31,
      11.95,
      16
    ],
    [
      3,
      508.02,
      596.41,
      32.97,
      11.95,
      3
    ],
    [
      3,
      71.0,
      608.36,
      23.9,
      11.95,
      3
    ],
    [
      3,
      98.96,
      608.36,
      21.67,
      11.95,
      3
    ],
    [
      3,
      351.71,
      608.36,
      42.79,
      11.95,
      23
    ],
    [
      3,
      398.56,
      608.36,
      21.67,
      11.95,
      23
    ],
    [
      3,
      424.29,
      608.36,
      43.61,
      11.95,
      32
    ],
    [
      3,
      471.96,
      608.36,
      21.67,
      11.95,
      32
    ],
    [
      3,
      497.69,
      608.36,
      41.96,
      11.95,
      43
    ],
    [
      3,
      70.75,
      620.32,
      22.31,
      11.95,
      43
    ],
    [
      3,
      97.33,
      620.32,
      50.06,
      11.95,
      47
    ],
    [
      3,
      151.64,
      620.32,
      22.31,
      11.95,
      47
    ],
    [
      3,
      308.8,
      632.27,
      49.02,
      11.95,
      8
    ],
    [
      3,
      361.94,
      632.27,
      22.11,
      11.95,
      8
    ],
    [
      3,
      388.18,
      632.27,
      45.8,
      11.95,
      15
    ],
    [
      3,
      438.1,
      632.27,
      22.11,
      11.95,
      15
    ],
    [
      3,
      464.34,
      632.27,
      45.1,
      11.95,
      29
    ],
    [
      3,
      513.56,
      632.27,
      22.11,
      11.95,
      29
    ],
    [
      3,
      462.98,
      644.23,
      48.83,
      11.95,
      30
    ],
    [
      3,
      515.95,
      644.23,
      22.27,
      11.95,
      30
    ],
    [
      3,
      135.26,
      656.18,
      72.72,
      11.95,
      36
    ],
    [
      3,
      212.04,
      656.18,
      21.69,
      11.95,
      36
    ],
    [
      3,
      522.59,
      656.18,
      18.4,
      11.95,
      38
    ],
    [
      3,
      71.0,
      668.14,
      25.51,
      11.95,
      38
    ],
    [
      3,
      101.66,
      668.14,
      22.31,
      11.95,
      38
    ],
    [
      3,
      444.65,
      668.14,
      44.24,
      11.95,
      33
    ],
    [
      3,
      494.04,
      668.14,
      22.31,
      11.95,
      33
    ],
    [
      3,
      121.27,
      680.09,
      47.35,
      11.95,
      4
    ],
    [
      3,
      172.68,
      680.09,
      21.61,
      11.95,
      4
    ],
    [
      4,
      269.28,
      115.34,
      74.27,
      11.95,
      41
    ],
    [
      4,
      348.47,
      115.34,
      22.31,
      11.95,
      41
    ],
    [
      4,
      271.64,
      127.29,
      49.2,
      11.95,
      35
    ],
    [
      4,
      324.93,
      127.29,
      21.85,
      11.95,
      35
    ],
    [
      4,
      462.15,
      163.16,
      47.2,
      11.95,
      11
    ],
    [
      4,
      513.84,
      163.16,
      22.31,
      11.95,
      11
    ],
    [
      4,
      382.92,
      175.11,
      40.41,
      11.95,
      13
    ],
    [
      4,
      427.41,
      175.11,
      21.89,
      11.95,
      13
    ],
    [
      4,
      503.22,
      175.11,
      36.4,
      11.95,
      17
    ],
    [
      4,
      70.75,
      187.07,
      21.65,
      11.95,
      17
    ],
    [
      4,
      386.16,
      264.78,
      26.51,
      11.95,
      34
    ],
    [
      4,
      416.81,
      264.78,
      22.27,
      11.95,
      34
    ],
    [
      4,
      443.22,
      264.78,
      50.31,
      11.95,
      48
    ],
    [
      4,
      497.67,
      264.78,
      22.27,
      11.95,
      48
    ],
    [
      4,
      524.08,
      264.78,
      16.92,
      11.95,
      44
    ],
    [
      4,
      71.0,
      276.73,
      24.01,
      11.95,
      44
    ],
    [
      4,
      99.1,
      276.73,
      21.79,
      11.95,
      44
    ],
    [
      4,
      463.87,
      276.73,
      49.88,
      11.95,
      6
    ],
    [
      4,
      517.84,
      276.73,
      21.79,
      11.95,
      6
    ],
    [
      4,
      71.0,
      288.69,
      48.81,
      11.95,
      7
    ],
    [
      4,
      123.67,
      288.69,
      21.51,
      11.95,
      7
    ],
    [
      4,
      385.35,
      300.64,
      51.07,
      11.95,
      7
    ],
    [
      4,
      440.7,
      300.64,
      22.31,
      11.95,
      7
    ],
    [
      5,
      125.12,
      477.65,
      37.26,
      11.95,
      26
    ],
    [
      5,
      472.1,
      477.65,
      32.82,
      11.95,
      9
    ],
    [
      5,
      522.19,
      489.6,
      18.8,
      11.95,
      45
    ],
    [
      5,
      71.0,
      501.56,
      24.13,
      11.95,
      45
    ],
    [
      5,
      99.22,
      501.56,
      21.91,
      11.95,
      45
    ],
    [
      7,
      521.06,
      568.09,
      19.94,
      11.95,
      15
    ],
    [
      7,
      71.0,
      580.05,
      23.79,
      11.95,
      15
    ],
    [
      7,
      98.84,
      580.05,
      21.55,
      11.95,
      15
    ],
    [
      7,
      124.45,
      580.05,
      44.1,
      11.95,
      29
    ],
    [
      7,
      172.59,
      580.05,
      21.55,
      11.95,
      29
    ],
    [
      8,
      381.79,
      221.79,
      60.4,
      11.95,
      20
    ],
    [
      8,
      446.25,
      221.79,
      21.77,
      11.95,
      20
    ],
    [
      8,
      472.08,
      221.79,
      41.71,
      11.95,
      22
    ],
    [
      8,
      517.86,
      221.79,
      21.77,
      11.95,
      22
    ],
    [
      8,
      71.0,
      233.74,
      71.93,
      11.95,
      28
    ],
    [
      8,
      147.06,
      233.74,
      22.09,
      11.95,
      28
    ],
    [
      8,
      463.55,
      233.74,
      45.91,
      11.95,
      18
    ],
    [
      8,
      513.59,
      233.74,
      22.09,
      11.95,
      18
    ],
    [
      8,
      407.43,
      475.64,
      58.93,
      11.95,
      14
    ],
    [
      8,
      470.45,
      475.64,
      21.89,
      11.95,
      14
    ],
    [
      8,
      496.44,
      475.64,
      44.56,
      11.95,
      12
    ],
    [
      8,
      71.0,
      487.6,
      23.87,
      11.95,
      12
    ],
    [
      8,
      98.93,
      487.6,
      21.63,
      11.95,
      12
    ],
    [
      8,
      400.84,
      487.6,
      51.33,
      11.95,
      19
    ],
    [
      8,
      456.23,
      487.6,
      21.63,
      11.95,
      19
    ],
    [
      9,
      522.47,
      445.99,
      18.53,
      11.95,
      25
    ],
    [
      9,
      71.0,
      457.95,
      24.06,
      11.95,
      25
    ],
    [
      9,
      99.15,
      457.95,
      21.83,
      11.95,
      25
    ],
    [
      9,
      125.07,
      457.95,
      43.92,
      11.95,
      40
    ],
    [
      9,
      173.08,
      457.95,
      27.35,
      11.95,
      40
    ],
    [
      9,
      325.49,
      637.28,
      42.62,
      11.95,
      40
    ],
    [
      9,
      371.8,
      637.28,
      26.94,
      11.95,
      40
    ],
    [
      9,
      399.45,
      637.28,
      6.87,
      11.95,
      39
    ],
    [
      10,
      92.01,
      483.24,
      62.65,
      11.95,
      27
    ],
    [
      10,
      159.0,
      483.24,
      22.31,
      11.95,
      27
    ],
    [
      10,
      185.66,
      483.24,
      49.66,
      11.95,
      31
    ],
    [
      10,
      239.66,
      483.24,
      22.31,
      11.95,
      31
    ],
    [
      10,
      266.32,
      483.24,
      46.91,
      11.95,
      10
    ],
    [
      10,
      317.57,
      483.24,
      22.31,
      11.95,
      10
    ],
    [
      10,
      310.5,
      541.47,
      48.93,
      11.95,
      31
    ],
    [
      10,
      363.55,
      541.47,
      22.15,
      11.95,
      31
    ],
    [
      11,
      102.89,
      193.51,
      44.58,
      11.95,
      10
    ],
    [
      11,
      151.29,
      193.51,
      21.51,
      11.95,
      10
    ],
    [
      17,
      200.76,
      413.86,
      63.65,
      11.95,
      24
    ],
    [
      17,
      268.56,
      413.86,
      22.31,
      11.95,
      24
    ],
    [
      19,
      423.67,
      299.72,
      42.19,
      11.96,
      21
    ],
    [
      19,
      469.98,
      299.72,
      22.03,
      11.96,
      21
    ],
    [
      19,
      372.72,
      311.68,
      51.57,
      11.95,
      2
    ],
    [
      19,
      428.37,
      311.68,
      21.87,
      11.95,
      2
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
