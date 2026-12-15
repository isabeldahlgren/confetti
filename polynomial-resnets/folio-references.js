// Bibliography of the printed edition, numbered as in the paper. Each entry
// records how the paper uses the work, so a hover gives both the reference
// and its role in the argument.
const bibliography=[null,
 {a:'Shun-ichi Amari, Hyeyoung Park and Tomoko Ozeki',t:'Singularities affect dynamics of learning in neuromanifolds',v:'Neural Computation 18(5):1007–1065, 2006',role:'Critical points as equilibria of the gradient flow.'},
 {a:'Xiaotian Chang and Yacoub Hendi',t:'Linear independence of polynomial compositions with bounded input degree',v:'2026',arxiv:'2610.20825',role:String.raw`Unbiased plain networks, generic polynomial activation: the generic fiber consists of hidden-neuron permutations, for $r\ge10d^2-9d+4$. Compared with Theorem 3.1 in §3.1.`},
 {a:'Alexandru Crăciun',t:'Linear independence of powers for polynomials',v:'2025',arxiv:'2507.10163',role:'One of the known identifiability proofs for monomial plain networks, with a degree bound depending on the width.'},
 {a:'Charles Fefferman',t:'Reconstructing a neural net from its output',v:'Revista Matemática Iberoamericana 10(3):507–556, 1994',role:'Global symmetries of plain networks with sigmoidal activation.'},
 {a:'Bella Finkel, Jose Israel Rodriguez, Chenxi Wu and Thomas Yahl',t:'Activation degree thresholds and expressiveness of polynomial neural networks',v:'Algebraic Statistics 16(2):113–130, 2025',role:String.raw`Plain monomial networks: the generic fiber consists of hidden-neuron permutations and rescalings, for $r>6D^2-6D+1$ with $D:=2d-1$.`},
 {a:'Kaiming He, Xiangyu Zhang, Shaoqing Ren and Jian Sun',t:'Deep residual learning for image recognition',v:'CVPR 2016, 770–778',role:'Introduced residual networks.'},
 {a:'Yacoub Hendi, Daniel Persson and Magdalena Larfors',t:'The geometry of polynomial group convolutional neural networks',v:'2026',arxiv:'2603.29566',role:'Neuroalgebraic geometry of convolutional architectures.'},
 {a:'Nathan W. Henry, Giovanni Luca Marchetti and Kathlén Kohn',t:'Geometry of lightning self-attention: identifiability and dimension',v:'ICLR 2025',role:'Neuroalgebraic geometry of attention-based networks.'},
 {a:'Joe Kileel, Matthew Trager and Joan Bruna',t:'On the expressive power of deep polynomial neural networks',v:'NeurIPS 2019, 10310–10319',role:'Polynomial networks studied by algebraic methods; identifiability and dimension of monomial plain networks.'},
 {a:'Kathlén Kohn, Giovanni Luca Marchetti, Alex Massarenti and Massimiliano Mella',t:'Linear independence of polynomial compositions and identifiability of deep neural networks',v:'2026',arxiv:'2608.27113',role:'Identifiability of plain networks with nonhomogeneous polynomial activations, by linear independence of compositions; requires large degree.'},
 {a:'Kathlén Kohn, Guido Montúfar, Vahid Shahverdi and Matthew Trager',t:'Function space and critical points of linear convolutional networks',v:'SIAM J. Appl. Algebra Geom. 8(2):333–362, 2024',role:'Exposed singularities.'},
 {a:'Kathlén Kohn, Giovanni Luca Marchetti, Farhan Shabir, Vahid Shahverdi and Weisheng Wang',t:'Singular learning and Occam’s razor in deep monomial networks',v:'2026',arxiv:'2606.28464',role:String.raw`Critical points of plain monomial networks. Thm. A.2: the generic fiber is attained away from subnetworks (cf. Remark 3.13); the parametrization is regular away from subnetworks for $r>9(d(d-1))^{L-1}$.`},
 {a:'Giovanni Luca Marchetti, Erin Connelly, Paul Breiding and Kathlén Kohn',t:'Critical points of degenerate metrics on algebraic varieties: a tale of overparametrization',v:'Math. Found. Mach. Learn. 2(1):4, 2026',role:'Minimizing squared-error loss as minimizing a distance to the neuromanifold.'},
 {a:'Giovanni Luca Marchetti, Vahid Shahverdi, Stefano Mereta, Matthew Trager and Kathlén Kohn',t:'Position: Algebra unveils deep learning — an invitation to neuroalgebraic geometry',v:'ICML 2025, Position Paper Track',role:'The programme of neuroalgebraic geometry; dimension of the neuromanifold as a measure of expressivity and sample complexity.'},
 {a:'Alex Massarenti and Massimiliano Mella',t:'The Alexander–Hirschowitz theorem for neurovarieties',v:'2025',arxiv:'2511.19703',role:'Dimension of neurovarieties of monomial plain networks.'},
 {a:'A. Emin Orhan and Xaq Pitkow',t:'Skip connections eliminate singularities',v:'ICLR 2018',role:'The hypothesis that skip connections ease training by breaking symmetries and degeneracies of the parametrization. The paper makes it rigorous for polynomial activations.'},
 {a:'Alvaro Ribot, Yulia Alexandr and Anna Seigal',t:'Do neural models prefer their submodels?',v:'2026',arxiv:'2610.28439',role:'Exposed singular loci.'},
 {a:'Olaf Ronneberger, Philipp Fischer and Thomas Brox',t:'U-Net: convolutional networks for biomedical image segmentation',v:'MICCAI 2015, 234–241',role:'Skip connections in U-Nets.'},
 {a:'Vahid Shahverdi, Giovanni Luca Marchetti and Kathlén Kohn',t:'On the geometry and optimization of polynomial convolutional networks',v:'AISTATS 2025, 604–612',role:'Geometry of polynomial convolutional networks; cited for their singularities.'},
 {a:'Vahid Shahverdi, Giovanni Luca Marchetti and Kathlén Kohn',t:'Learning on a razor’s edge: identifiability and singularity of polynomial neural networks',v:'ICLR 2026, 26948–26970',role:'Identifiability, critical points and singularities of polynomial networks; cited for convolutional architectures, critical points of plain networks and exposed singularities.'},
 {a:'Rupesh Kumar Srivastava, Klaus Greff and Jürgen Schmidhuber',t:'Highway networks',v:'2015',arxiv:'1505.00387',role:'Early use of skip connections.'},
 {a:'Héctor J. Sussmann',t:'Uniqueness of the weights for minimal feedforward nets with a given input-output map',v:'Neural Networks 5(4):589–593, 1992',role:'Global symmetries of plain networks with hyperbolic tangent activation.'},
 {a:'Matthew Trager, Kathlén Kohn and Joan Bruna',t:'Pure and spurious critical points: a geometric study of linear networks',v:'ICLR 2020',role:'Critical points of the parametrization and the training dynamics.'},
 {a:'Konstantin Usevich, Ricardo Borsoi, Clara Dérand and Marianne Clausel',t:'Identifiability of deep polynomial neural networks',v:'NeurIPS 2026, 81809–81858',role:'Plain polynomial networks: generic fibers by permutations and rescalings; local criteria on two-layer blocks.'},
 {a:'Ravi Vakil',t:'The Rising Sea: Foundations of Algebraic Geometry',v:'Princeton University Press, 2025',role:'The fiber dimension theorem (Sec. 12.4), used for Corollary 3.5.'},
 {a:'Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser and Illia Polosukhin',t:'Attention is all you need',v:'NeurIPS 2017',role:'Skip connections in Transformers.'},
 {a:'Verner Vlačić and Helmut Bölcskei',t:'Affine symmetries and neural network identifiability',v:'Advances in Mathematics 376:107485, 2021',role:'Global symmetries of plain networks with hyperbolic tangent activation.'},
 {a:'Verner Vlačić and Helmut Bölcskei',t:'Neural network identifiability for a family of sigmoidal nonlinearities',v:'Constructive Approximation 55(1):173–224, 2022',role:'Global symmetries of plain networks with sigmoidal activations.'},
 {a:'Sumio Watanabe',t:'Algebraic Geometry and Statistical Learning Theory',v:'Cambridge University Press, 2009',role:'Singular learning theory, in which critical points of the parametrization are central.'},
 {a:'Haikun Wei, Jun Zhang, Florent Cousseau, Tomoko Ozeki and Shun-ichi Amari',t:'Dynamics of learning near singularities in layered networks',v:'Neural Computation 20(3):813–843, 2008',role:'Critical points and training dynamics.'},
 {a:'Susan Wei, Daniel Murfet, Mingming Gong, Hui Li, Jesse Gell-Redman and Thomas Quella',t:'Deep learning is singular, and that’s good',v:'IEEE Trans. Neural Netw. Learn. Syst. 34(12):10473–10486, 2022',role:'Critical points and generalization.'}
]
const bibText=id=>{const b=bibliography[id];return b.a+'. <i>'+b.t+'</i>'+(/[?!]$/.test(b.t)?' ':'. ')+b.v+(b.arxiv?'. arXiv:'+b.arxiv:'')+'.'}
const bibLinks=id=>{
 const b=bibliography[id]
 return (b.arxiv?'<a href="https://arxiv.org/abs/'+b.arxiv+'" target="_blank" rel="noopener">arXiv ↗</a>':'')+
  '<a href="https://scholar.google.com/scholar?q='+encodeURIComponent(b.t)+'" target="_blank" rel="noopener">Scholar ↗</a>'
}

// Positions of the bracketed citations on the printed pages: page, x, y, width, reference.
const citationPositions=[
[1,380.73,401.74,15.5,21],[1,165.0,413.69,13.28,6],[1,161.52,425.65,15.5,18],[1,256.1,425.65,18.26,26],[1,356.0,521.29,18.26,16],[1,203.28,616.93,18.25,14],[1,275.46,640.84,10.51,9],[1,290.14,640.84,15.5,14],[1,288.45,664.75,15.5,19],[1,308.24,664.75,12.73,20],[1,325.26,664.75,7.75,7],[1,429.21,664.75,10.51,8],
[2,366.18,200.24,10.51,4],[2,380.88,200.24,12.73,28],[2,149.01,212.19,15.5,22],[2,168.31,212.19,12.73,27],[2,270.62,224.15,15.49,10],[2,289.85,224.15,10.51,2],[2,276.76,236.1,10.51,9],[2,290.35,236.1,7.75,5],[2,301.18,236.1,7.75,3],[2,311.99,236.1,12.73,24],[2,327.8,236.1,15.5,15],[2,364.92,283.92,18.26,29],[2,429.39,295.88,10.51,1],[2,443.59,295.88,12.73,30],[2,460.01,295.88,12.73,23],[2,226.04,307.83,15.5,31],[2,245.95,307.83,15.5,14],[2,292.94,319.79,15.5,20],[2,311.6,319.79,15.5,12],
[4,392.91,526.85,18.26,14],[4,307.98,622.65,15.49,25],[5,215.01,152.42,10.51,5],[5,228.24,152.42,15.5,24],[5,217.6,164.37,10.51,5],[5,414.59,248.06,13.28,2],[5,277.59,307.83,10.51,2],[9,126.67,196.77,15.5,12],[11,428.96,276.88,18.26,12],[13,159.27,652.54,18.26,14],[14,126.67,116.55,15.5,20],[14,145.82,116.55,15.5,19],[16,436.11,152.42,15.5,17],[16,454.36,152.42,12.73,11],[16,469.84,152.42,15.5,20],[16,176.04,212.19,18.26,13]
]

// One numbered reference as a button. Hover shows the entry; click opens the bibliography.
function reference(id,label){
 const b=bibliography[id]
 return '<button class="bib" data-bib="'+id+'" aria-label="Reference '+id+': '+b.a.replace(/"/g,'')+', '+b.t.replace(/"/g,'')+'">'+(label??id)+'</button>'
}
// Turn bracketed citations such as [5], [9, 14] or [25, Sec. 12.4] in prose into live references.
// Only text outside $…$ is touched.
function citeRefs(s){
 return s.split(/(\$[^$]+\$)/).map((part,i)=>i%2?part:part.replace(/\[(\d+(?:,\s*\d+)*)(,\s*[^\]\d][^\]]*)?\]/g,(_,ids,loc)=>
  '<span class="refs">['+ids.split(/,\s*/).map(n=>bibliography[+n]?reference(+n):n).join(', ')+(loc||'')+']</span>')).join('')
}
function bibCard(id){
 const b=bibliography[id]
 return '<div class="bcard"><div class="bnum mono">['+id+']</div><div><div class="btext">'+bibText(id)+'</div>'+(b.role?'<div class="brole">'+citeResults(prose(b.role))+'</div>':'')+'</div></div>'
}
function linkPrintedCitations(){
 for(const [page,x,y,width,id] of citationPositions){
  const el=document.createElement('button')
  el.className='pbib';el.dataset.bib=id
  el.setAttribute('aria-label','Reference '+id)
  el.style.cssText=`left:${100*(x-1)/612}%;top:${100*(y-1)/792}%;width:${100*(width+2)/612}%;height:${100*14/792}%`
  document.querySelector(`.sheet[data-page="${page}"]`).append(el)
 }
}
