//@@TITLE
Pip's Enzymes & Energy Deep Dive
//@@CSS
.c-cat{background:#ff7a2f}.c-ana{background:#2f8fff}.c-exe{background:#2fa36b}.c-end{background:#d6336c}.c-atp{background:#ffb703;color:#3a2400}.c-enz{background:#7c5cff}.c-sub{background:#e0a000;color:#3a2400}.c-inh{background:#e0303f}.c-act{background:#2fa36b}
//@@FINAL
    <div class="col lr"><h3>① Metabolism & energy</h3><p class="where">📍 Topic 3.1</p><p>Catabolic pathways release energy; anabolic pathways use it. 1st law: energy is conserved. 2nd law: entropy increases.</p></div>
    <div class="col cc"><h3>② Free energy & ATP</h3><p class="where">📍 ΔG</p><p>Exergonic (ΔG &lt; 0) vs endergonic (ΔG &gt; 0). ATP hydrolysis couples them; phosphorylation powers cell work.</p></div>
    <div class="col ox"><h3>③ Enzymes</h3><p class="where">📍 Topics 3.2–3.3</p><p>Proteins that lower activation energy. Active site, induced fit, optimal temperature & pH, cofactors.</p></div>
    <div class="col fe"><h3>④ Regulation</h3><p class="where">📍 controlling pathways</p><p>Competitive & noncompetitive inhibitors, allosteric activators/inhibitors, cooperativity, feedback inhibition.</p></div>
//@@H1
PIP'S <span>ENZYMES &amp; ENERGY</span> DEEP DIVE
//@@INTRO
Everything from Unit 3, Topics 3.1–3.3: metabolism, the laws of thermodynamics, free energy, ATP, how enzymes work, what affects them, and how cells regulate them!
//@@HINT
about 10 min · 🔊 sound on · Space = play/pause · N/P = next/prev chapter · ←/→ = skip 5s · C = chapters · I = notes · Q = quiz
//@@CONTENT
const TOTAL=612;
const PARTS={1:['Part 1 · Metabolism & energy','#bfe9ff'],2:['Part 2 · Free energy & ATP','#fff3a8'],3:['Part 3 · Enzymes','#e3d4ff'],4:['Part 4 · Regulating enzymes','#ffd0e6'],5:['Wrap-up','#bff0d8']};
const CHAPTERS=[
  {t:0,  p:1,name:'Metabolism'},
  {t:30, p:1,name:'Catabolic vs anabolic'},
  {t:54, p:1,name:'Kinds of energy'},
  {t:80, p:1,name:'1st law of thermodynamics'},
  {t:104,p:1,name:'2nd law of thermodynamics'},
  {t:128,p:1,name:'Misconception check'},
  {t:152,p:2,name:'Free energy'},
  {t:174,p:2,name:'Exergonic vs endergonic'},
  {t:200,p:2,name:'Cells and work'},
  {t:222,p:2,name:'ATP'},
  {t:244,p:2,name:'ATP hydrolysis & coupling'},
  {t:270,p:2,name:'The ATP cycle'},
  {t:290,p:3,name:'Rate & activation energy'},
  {t:318,p:3,name:'Enzyme structure'},
  {t:340,p:3,name:'How enzymes work: induced fit'},
  {t:368,p:3,name:'Enzymes build & break'},
  {t:388,p:3,name:'Temperature & pH'},
  {t:418,p:3,name:'Cofactors & coenzymes'},
  {t:438,p:4,name:'Competitive inhibitors'},
  {t:464,p:4,name:'Noncompetitive inhibitors'},
  {t:486,p:4,name:'Allosteric regulation'},
  {t:514,p:4,name:'Cooperativity'},
  {t:534,p:4,name:'Feedback inhibition'},
  {t:560,p:5,name:'Putting it all together'},
  {t:586,p:5,name:'Recap'}
];
const CAPS=[
  [0.5,6,"Hiya, it's Pip! 🌱 Welcome to UNIT 3: Topics 3.1 to 3.3, ENZYMES and ENERGY!"],
  [6,12,"METABOLISM is ALL of the chemical reactions in an organism. ⚙️"],
  [12,18,"They're organized into METABOLIC PATHWAYS: series of reactions that build or break down complex molecules."],
  [18,24,"A SUBSTRATE is changed step by step into INTERMEDIATES, and finally a PRODUCT…"],
  [24,30,"…and each step has its own ENZYME! Enzyme 1, enzyme 2, enzyme 3."],
  [30.8,36,"There are two types of metabolic pathways."],
  [36,42,"CATABOLIC pathways RELEASE energy by breaking complex molecules down into simpler compounds. 💥"],
  [42,48,"ANABOLIC pathways CONSUME energy to build complicated molecules from simpler compounds. 🧱"],
  [48,54,"Catabolic = break down, release. Anabolic = build up, absorb!"],
  [54.8,60,"ENERGY is the ability to do work. Organisms need it to survive and function. A loss in energy flow means death."],
  [60,66,"KINETIC energy: the energy of MOTION. THERMAL energy: the motion of atoms and molecules. 🔥"],
  [66,72,"POTENTIAL energy: STORED energy, like a ball sitting at the top of a ledge."],
  [72,80,"CHEMICAL energy: potential energy available for release in a CHEMICAL REACTION, stored in molecules like glucose."],
  [80.8,86,"THERMODYNAMICS is the study of energy transformations in matter. Its laws apply to the whole universe."],
  [86,92,"The 1st LAW: energy CANNOT be created or destroyed. It can only be TRANSFERRED or TRANSFORMED."],
  [92,98,"This squirrel eats a nut: the nut's CHEMICAL (potential) energy…"],
  [98,104,"…is transformed into KINETIC energy so the squirrel can climb the tree! 🐿️"],
  [104.8,110,"The 2nd LAW: every energy transformation increases the ENTROPY (disorder) of the universe."],
  [110,116,"During energy transfers, some energy becomes UNUSABLE, often lost as HEAT. 🔥"],
  [116,128,"As the squirrel climbs, some of its energy is released as heat into the surroundings."],
  [128.8,134,"Misconception check! Cells build ORGANIZED structures, like proteins from amino acids. Doesn't that break the 2nd law?"],
  [134,140,"Nope! Catabolic reactions broke the nut down into simpler molecules, and the squirrel releases CO₂ and H₂O…"],
  [140,146,"…which INCREASES entropy overall. Organisms can become more ordered…"],
  [146,152,"…as long as the TOTAL entropy of the UNIVERSE increases. ✅"],
  [152.8,158,"Scientists use FREE ENERGY to predict whether a reaction is energetically favorable."],
  [158,164,"ΔG = ΔH − TΔS. ΔG is the change in free energy, ΔH the change in total energy, ΔS the change in entropy, T the temperature in K."],
  [164,174,"(You won't need this equation on the AP exam, but it shows what decides whether a reaction is SPONTANEOUS: no outside energy needed.)"],
  [174.8,180,"Based on free energy, reactions are EXERGONIC or ENDERGONIC."],
  [180,187,"EXERGONIC reactions RELEASE energy. ΔG < 0, and they're SPONTANEOUS. Example: cellular respiration! ⬇️"],
  [187,194,"ENDERGONIC reactions ABSORB free energy. ΔG > 0, and they're NOT spontaneous. Example: photosynthesis! ⬆️"],
  [194,200,"Downhill releases, uphill absorbs!"],
  [200.8,206,"Living cells have a constant flow of materials in and out. Cells are NOT at equilibrium."],
  [206,212,"Cells do three kinds of work: MECHANICAL (beating cilia, moving chromosomes, contracting muscles)…"],
  [212,216,"…TRANSPORT (pumping substances against spontaneous movement)…"],
  [216,222,"…and CHEMICAL work (building polymers from monomers). What powers it all?"],
  [222.8,228,"ATP! ADENOSINE TRIPHOSPHATE, the molecule organisms use as a source of energy to perform work. 🔋"],
  [228,234,"Its structure: ADENINE (a nitrogenous base)…"],
  [234,239,"…the sugar RIBOSE…"],
  [239,244,"…and a chain of THREE PHOSPHATE GROUPS."],
  [244.8,250,"ATP COUPLES exergonic reactions to endergonic ones: the exergonic process DRIVES the endergonic one."],
  [250,256,"Cells break the bond between the 2nd and 3rd phosphate in a HYDROLYSIS reaction: ATP → ADP. 💧"],
  [256,262,"The energy comes from the LOWERING OF FREE ENERGY, not from the bond itself!"],
  [262,270,"PHOSPHORYLATION: the released phosphate moves to another molecule, like this pump, to give it energy. ⚡"],
  [270.8,276,"ADP can be REGENERATED into ATP through the ATP CYCLE. ♻️"],
  [276,283,"Energy from EXERGONIC processes (like cellular respiration) adds a phosphate back: ADP + Pᵢ → ATP + H₂O."],
  [283,290,"Then ATP is used again for cellular work. Round and round!"],
  [290.8,296,"Thermodynamics tells us IF a reaction is spontaneous, but NOT how FAST it happens."],
  [296,302,"Some spontaneous reactions are SO slow: hydrolysis of sucrose into glucose would take nearly 1000 YEARS on its own! ⏳"],
  [302,308,"Think-pair-share: so how do cells do it every day without waiting 1000 years?"],
  [308,318,"ENZYMES! They CATALYZE (speed up) reactions by LOWERING the ACTIVATION ENERGY. ⚡"],
  [318.8,324,"ENZYMES are macromolecules, a type of PROTEIN. Their names usually end in -ASE."],
  [324,330,"An enzyme acts on a reactant called its SUBSTRATE."],
  [330,335,"The substrate binds in the ACTIVE SITE, a pocket with just the right shape."],
  [335,340,"And enzymes are NOT consumed by the reaction. They can be used again and again!"],
  [340.8,346,"Watch the cycle! ① Substrates enter the active site and form the ENZYME-SUBSTRATE COMPLEX."],
  [346,352,"INDUCED FIT: the enzyme CHANGES the shape of its active site to grip the substrate better. 🤏"],
  [352,358,"② Substrates are held by WEAK interactions and converted into PRODUCTS…"],
  [358,368,"③ …PRODUCTS are released, and ④ the active site is OPEN for the next substrate!"],
  [368.8,374,"Enzymes work in both directions of metabolism."],
  [374,381,"In CATABOLISM, an enzyme helps BREAK DOWN a complex molecule into simpler ones. 💥"],
  [381,388,"In ANABOLISM, an enzyme helps BUILD a complex molecule from simpler ones. 🧱"],
  [388.8,394,"Enzymes are proteins, so their 3D SHAPE can be affected by TEMPERATURE, pH and CHEMICALS."],
  [394,400,"And remember: a change in SHAPE means a change in FUNCTION!"],
  [400,406,"Each enzyme has OPTIMAL CONDITIONS. Activity INCREASES with temperature (more collisions) up to a point…"],
  [406,412,"…then the enzyme DENATURES: it loses its shape and stops working. 🥵"],
  [412,418,"Enzymes also work best at a specific pH. Outside its range, HYDROGEN BONDS break and the shape changes."],
  [418.8,424,"COFACTORS: NON-PROTEIN molecules that help enzymes work."],
  [424,430,"INORGANIC cofactors are METALS, bound loosely or tightly. An enzyme with its cofactor attached is a HOLOENZYME."],
  [430,438,"COENZYMES are ORGANIC cofactors, like VITAMINS! 💊"],
  [438.8,444,"ENZYME INHIBITORS reduce the activity of specific enzymes. Inhibition can be PERMANENT (covalent bonds, like toxins and poisons) or REVERSIBLE (weak interactions)."],
  [444,451,"COMPETITIVE INHIBITORS look like the substrate and BLOCK the ACTIVE SITE. 🚫"],
  [451,458,"The real substrate can't bind while the inhibitor is in the way!"],
  [458,464,"But it can be REVERSED: add MORE SUBSTRATE and the substrate wins the competition."],
  [464.8,470,"NONCOMPETITIVE INHIBITORS bind somewhere ELSE: the ALLOSTERIC SITE."],
  [470,477,"That causes a CONFORMATIONAL CHANGE in the active site, so the substrate can't bind."],
  [477,486,"Adding more substrate DOESN'T help here. It's a type of ALLOSTERIC INHIBITION."],
  [486.8,492,"Cells must REGULATE their pathways: controlling WHERE and WHEN enzymes are active, or switching enzyme genes ON or OFF."],
  [492,498,"ALLOSTERIC enzymes have two kinds of sites: an ACTIVE SITE and an ALLOSTERIC (regulatory) SITE."],
  [498,506,"An ALLOSTERIC ACTIVATOR binds and stabilizes the ACTIVE form: the active sites stay OPEN. ✅"],
  [506,514,"An ALLOSTERIC INHIBITOR binds and stabilizes the INACTIVE form: the active sites CLOSE. ❌"],
  [514.8,520,"COOPERATIVITY: in an enzyme with MORE THAN ONE active site…"],
  [520,527,"…a substrate binding to ONE site stabilizes the ACTIVE form of the other sites!"],
  [527,534,"It counts as allosteric regulation, because binding at one site changes the shape of the others."],
  [534.8,540,"FEEDBACK INHIBITION: the END PRODUCT of a pathway inhibits an EARLY enzyme in that same pathway."],
  [540,547,"When product piles up, it binds the ALLOSTERIC SITE of enzyme 1 and shuts the pathway down. 🛑"],
  [547,553,"No wasted energy making product the cell doesn't need!"],
  [553,560,"Once the cell uses up the product, it lets go, and the pathway CONTINUES. 🔁"],
  [560.8,566,"Let's put it ALL together! Metabolism = catabolic (release) + anabolic (absorb) pathways."],
  [566,572,"ATP couples them: exergonic hydrolysis powers endergonic work through phosphorylation."],
  [572,579,"Enzymes speed up every step by lowering activation energy. Their SHAPE is everything."],
  [579,586,"And cells regulate them with inhibitors, allosteric sites, cooperativity and feedback inhibition. ⚙️"],
  [586.8,592.5,"You did it! 🎉 Energy is conserved, entropy increases, and ATP powers the cell."],
  [592.5,599,"Enzymes lower activation energy, care about temperature and pH, and can be inhibited or regulated."],
  [599,610,"Now hit REVIEW QUIZ! Label the diagram, try practice questions, and tackle the practice FRQs. 📝"]
];
const ch=(c,txt,sub)=>`<span class="chip ${c}">${txt}${sub?`<i>${sub}</i>`:''}</span>`;
const op=x=>`<span class="op">${x}</span>`;
const exTable=`<table class="cmp sum"><tr><td></td><th style="background:#2fa36b">Exergonic</th><th style="background:#d6336c">Endergonic</th></tr>
<tr><td>Energy</td><td>released</td><td>absorbed</td></tr><tr><td>ΔG</td><td>&lt; 0</td><td>&gt; 0</td></tr><tr><td>Spontaneous?</td><td>yes</td><td>no</td></tr><tr><td>Example</td><td>cellular respiration</td><td>photosynthesis</td></tr></table>`;
const inhTable=`<table class="cmp sum"><tr><td></td><th style="background:#e0303f">Competitive</th><th style="background:#8a4dff">Noncompetitive</th></tr>
<tr><td>Binds</td><td>active site</td><td>allosteric site (elsewhere)</td></tr><tr><td>Effect</td><td>blocks the substrate</td><td>changes the active site's shape</td></tr><tr><td>More substrate?</td><td>reverses it</td><td>doesn't help</td></tr></table>`;
const INFO=[
 `<h2>Metabolism</h2><div class="where">📍 Topic 3.1</div><ul>
  <li><b>Metabolism:</b> all of the chemical reactions in an organism.</li>
  <li><b>Metabolic pathways:</b> series of reactions that build or break down complex molecules.</li>
  <li>Substrate → intermediates → product, with an <b>enzyme</b> at each step.</li></ul>`,
 `<h2>Catabolic vs anabolic</h2><div class="where">📍 two types of pathways</div><ul>
  <li><b>Catabolic:</b> release energy by breaking down complex molecules into simpler compounds.</li>
  <li><b>Anabolic:</b> consume energy to build complicated molecules from simpler compounds.</li></ul>`,
 `<h2>Kinds of energy</h2><div class="where">📍 the ability to do work</div><ul>
  <li>Organisms need energy to survive and function; a loss in energy flow results in death.</li>
  <li><b>Kinetic:</b> energy of motion. <b>Thermal:</b> movement of atoms or molecules.</li>
  <li><b>Potential:</b> stored energy. <b>Chemical:</b> potential energy available for release in a chemical reaction.</li></ul>`,
 `<h2>1st law of thermodynamics</h2><div class="where">📍 energy is conserved</div><ul>
  <li><b>Thermodynamics:</b> the study of energy transformations in matter; the laws apply to the universe as a whole.</li>
  <li>Energy <b>cannot be created or destroyed</b>; it can be <b>transferred or transformed</b>.</li>
  <li>The chemical (potential) energy in a nut → kinetic energy for the squirrel to climb.</li></ul>`,
 `<h2>2nd law of thermodynamics</h2><div class="where">📍 entropy increases</div><ul>
  <li>Energy transformation increases the <b>entropy (disorder)</b> of the universe.</li>
  <li>During energy transfers, some energy is <b>unusable</b>, often lost as <b>heat</b>.</li></ul>`,
 `<h2>Misconception check</h2><div class="where">📍 order inside, disorder outside</div><ul>
  <li>Cells build organized structures, but catabolic reactions break complex molecules into simpler ones and release <b>CO₂ and H₂O</b>, increasing entropy.</li>
  <li>The entropy of organisms may <b>decrease</b>, as long as the <b>total entropy of the universe increases</b>.</li></ul>`,
 `<h2>Free energy</h2><div class="where">📍 is a reaction favorable?</div><ul>
  <li>Scientists use <b>free energy</b> to determine whether reactions in organisms are energetically favorable.</li>
  <li><b>ΔG = ΔH − TΔS</b> (ΔG change in free energy, ΔH change in total energy, ΔS change in entropy, T in K). <i>Beyond the AP exam.</i></li>
  <li><b>Spontaneous:</b> no outside input of energy required.</li></ul>`,
 `<h2>Exergonic vs endergonic</h2><div class="where">📍 classified by ΔG</div>${exTable}`,
 `<h2>Cells and work</h2><div class="where">📍 not at equilibrium</div><ul>
  <li>Constant flow of materials in and out; cells are <b>not at equilibrium</b>.</li>
  <li><b>Mechanical</b> work: beating cilia, moving chromosomes, contracting muscle.</li>
  <li><b>Transport</b> work: pumping substances against spontaneous movement.</li>
  <li><b>Chemical</b> work: synthesis of molecules (polymers from monomers).</li></ul>`,
 `<h2>ATP</h2><div class="where">📍 adenosine triphosphate</div><ul>
  <li>The molecule organisms use as a source of energy to perform work.</li>
  <li>Structure: <b>adenine</b> + <b>ribose</b> + <b>three phosphate groups</b>.</li></ul>`,
 `<h2>ATP hydrolysis & coupling</h2><div class="where">📍 powering cellular work</div><ul>
  <li>ATP <b>couples</b> exergonic reactions to endergonic reactions: the exergonic process drives the endergonic one.</li>
  <li>Energy is obtained by breaking the bond between the <b>2nd and 3rd phosphate</b> in a <b>hydrolysis</b> reaction: ATP → ADP.</li>
  <li>The energy comes from the <b>lowering of free energy</b>, NOT from the bond itself.</li>
  <li><b>Phosphorylation:</b> the released phosphate moves to another molecule to give it energy.</li></ul>`,
 `<h2>The ATP cycle</h2><div class="where">📍 regeneration</div><ul>
  <li>ADP is regenerated to ATP via the <b>ATP cycle</b>.</li>
  <li>ATP + H₂O → ADP + Pᵢ releases <b>energy for cellular work</b>.</li>
  <li>ADP + Pᵢ → ATP uses <b>energy from exergonic processes</b>.</li></ul>`,
 `<h2>Rate & activation energy</h2><div class="where">📍 Topic 3.2</div><ul>
  <li>Thermodynamics tells whether a reaction is spontaneous, not its <b>rate</b>.</li>
  <li>Hydrolysis of sucrose to glucose would take nearly <b>1000 years</b> spontaneously!</li>
  <li><b>Enzymes</b> catalyze (speed up) reactions by <b>lowering the activation energy</b>.</li></ul>`,
 `<h2>Enzyme structure</h2><div class="where">📍 a type of protein</div><ul>
  <li><b>Enzymes:</b> macromolecules that catalyze reactions; <b>not consumed</b> by the reaction.</li>
  <li>A type of <b>protein</b>; names end in <b>-ase</b>.</li>
  <li>The enzyme acts on a reactant called a <b>substrate</b>.</li>
  <li><b>Active site:</b> the area for the substrate to bind.</li></ul>`,
 `<h2>How enzymes work</h2><div class="where">📍 the enzyme cycle</div><ul>
  <li>Substrates bind → <b>enzyme-substrate complex</b> (held by weak interactions).</li>
  <li>Substrates are converted to <b>products</b>; products are released; the active site is open again.</li>
  <li><b>Induced fit:</b> the enzyme changes the shape of its active site so the substrate binds better.</li></ul>`,
 `<h2>Enzymes build & break</h2><div class="where">📍 catabolism & anabolism</div><ul>
  <li><b>Catabolism:</b> enzymes help break down complex molecules.</li>
  <li><b>Anabolism:</b> enzymes help build complex molecules.</li></ul>`,
 `<h2>Temperature & pH</h2><div class="where">📍 optimal conditions</div><ul>
  <li>Enzyme efficiency is affected by <b>temperature, pH and chemicals</b>. A change in shape = a change in function.</li>
  <li><b>Optimal conditions:</b> the temperature and pH where an enzyme works best.</li>
  <li>Rate increases with temperature (more collisions) up to a point, then the enzyme <b>denatures</b>.</li>
  <li>Outside its pH range, <b>hydrogen bonds</b> in the enzyme break, changing its shape.</li></ul>`,
 `<h2>Cofactors & coenzymes</h2><div class="where">📍 enzyme helpers</div><ul>
  <li><b>Cofactors:</b> non-protein molecules that assist enzyme function.</li>
  <li><b>Inorganic</b> cofactors are <b>metals</b>; bound loosely or tightly.</li>
  <li><b>Holoenzyme:</b> an enzyme with its cofactor attached.</li>
  <li><b>Coenzymes:</b> organic cofactors (e.g. vitamins).</li></ul>`,
 `<h2>Competitive inhibitors</h2><div class="where">📍 Topic 3.3</div><ul>
  <li><b>Enzyme inhibitors</b> reduce the activity of specific enzymes.</li>
  <li><b>Permanent</b>: binds with covalent bonds (toxins, poisons). <b>Reversible</b>: weak interactions.</li>
  <li><b>Competitive inhibitors</b> block substrates from binding to the <b>active site</b>.</li>
  <li>Can be <b>reversed</b> by increasing substrate concentration.</li></ul>`,
 `<h2>Noncompetitive inhibitors</h2><div class="where">📍 allosteric inhibition</div><ul>
  <li>Bind to an area other than the active site: the <b>allosteric site</b>.</li>
  <li>Cause a <b>conformational change</b> of the active site, preventing substrate binding.</li>
  <li>A type of <b>allosteric inhibition</b>.</li></ul>${inhTable}`,
 `<h2>Allosteric regulation</h2><div class="where">📍 regulatory sites</div><ul>
  <li>Cells regulate pathways by controlling <b>where and when</b> enzymes are active, or switching enzyme <b>genes on or off</b>.</li>
  <li>Allosteric enzymes have an <b>active site</b> and an <b>allosteric site</b> (often multi-subunit).</li>
  <li>Molecules bind (noncovalently) to the allosteric site, changing the active site's shape and function.</li>
  <li><b>Activator:</b> stabilizes the active form (sites open). <b>Inhibitor:</b> stabilizes the inactive form (sites closed).</li></ul>`,
 `<h2>Cooperativity</h2><div class="where">📍 more than one active site</div><ul>
  <li>Substrate binding to <b>one</b> active site stabilizes the active form of the <b>others</b>.</li>
  <li>Considered <b>allosteric regulation</b>, since binding at one site changes the shape of the other sites.</li></ul>`,
 `<h2>Feedback inhibition</h2><div class="where">📍 self-regulating pathways</div><ul>
  <li>The <b>end product</b> of a pathway acts as an <b>inhibitor</b> of an <b>early enzyme</b> in the same pathway.</li>
  <li>The product binds the <b>allosteric site of enzyme 1</b> → the active site becomes inactive.</li>
  <li>The pathway <b>continues</b> once the product is used up by the cell.</li></ul>`,
 `<h2>Putting it all together</h2><div class="where">📍 Topics 3.1–3.3</div>${exTable}${inhTable}`,
 `<h2>Recap</h2><ul><li><b>Metabolism:</b> catabolic (release) & anabolic (absorb) pathways</li><li><b>Laws:</b> energy conserved; entropy of the universe increases</li><li><b>ΔG:</b> exergonic (&lt;0) vs endergonic (&gt;0); ATP couples them</li><li><b>Enzymes:</b> lower activation energy; active site, induced fit; temperature, pH, cofactors</li><li><b>Regulation:</b> competitive/noncompetitive inhibitors, allosteric, cooperativity, feedback</li></ul>
  <div class="quiz"><b>Next:</b> press 📝 to label the diagram, try practice questions, and practice the FRQs!</div>`
];
const CARDS=[
  {a:24.4,b:30,html:`<div class="pixhead">A METABOLIC PATHWAY</div><div class="row">${ch('c-sub','substrate')}${op('→ enzyme 1 →')}${ch('c-enz','intermediate')}${op('→ enzyme 2 →')}${ch('c-enz','intermediate')}${op('→ enzyme 3 →')}${ch('c-exe','product')}</div>`},
  {a:48.4,b:54,html:`<div class="pixhead">TWO KINDS OF PATHWAYS</div><div class="oil"><div class="o"><big>CATABOLIC</big>breaks down · releases energy</div><div class="r" style="background:#dcebff;border-color:#2f8fff"><big>ANABOLIC</big>builds up · consumes energy</div></div>`},
  {a:146.4,b:152,html:`<div class="pixhead">LAWS OF THERMODYNAMICS</div><div class="oil"><div class="r"><big>1ST LAW</big>energy can't be created or destroyed, only transferred or transformed</div><div class="o"><big>2ND LAW</big>transformations increase the entropy of the universe (heat lost)</div></div>`},
  {a:194.4,b:200,html:`<div class="pixhead">EXERGONIC VS ENDERGONIC</div>${exTable}`},
  {a:262.4,b:270,html:`<div class="pixhead">ATP HYDROLYSIS</div><div class="row">${ch('c-atp','ATP')}${op('+')}${ch('c-ana','H₂O')}${op('→')}${ch('c-enz','ADP')}${op('+')}${ch('c-cat','Pᵢ','phosphorylates another molecule')}${op('+')}${ch('c-exe','energy for work')}</div>`},
  {a:335.4,b:340,html:`<div class="pixhead">ENZYMES</div><div class="row">${ch('c-enz','protein','names end in -ase')}${ch('c-sub','substrate','binds the active site')}${ch('c-exe','not consumed','reusable')}</div>`},
  {a:412.4,b:418,html:`<div class="pixhead">CHANGE IN SHAPE = CHANGE IN FUNCTION</div><div class="row">${ch('c-cat','temperature','too hot → denature')}${ch('c-ana','pH','H bonds break')}${ch('c-inh','chemicals','inhibitors')}</div>`},
  {a:477.4,b:486,html:`<div class="pixhead">TWO KINDS OF INHIBITORS</div>${inhTable}`},
  {a:527.4,b:534,html:`<div class="pixhead">ALLOSTERIC REGULATION</div><div class="row">${ch('c-act','activator','active form · sites open')}${ch('c-inh','inhibitor','inactive form · sites closed')}${ch('c-sub','cooperativity','one substrate opens the rest')}</div>`},
  {a:553.4,b:560,html:`<div class="pixhead">FEEDBACK INHIBITION</div><div class="row">${ch('c-sub','substrate')}${op('→ E1 →')}${ch('c-enz','intermediate')}${op('→ E2 →')}${ch('c-exe','product')}${op('⟲ inhibits E1')}</div>`}
];
//@@SCENES
const eyeE=[];
/* ---------- topic models ---------- */
function squirrel(){const g=new THREE.Group();const fur='#b5651d',lt='#e0a060';g.add(lobe(0,0,0,0.9,1.1,0.75,fur));g.add(lobe(0.1,-0.15,0.45,0.55,0.75,0.35,lt));
  const head=new THREE.Group();head.position.set(0.15,1.35,0.1);g.add(head);head.add(lobe(0,0,0,0.65,0.6,0.6,fur));[-1,1].forEach(sx=>head.add(lobe(sx*0.35,0.6,0,0.16,0.3,0.12,fur)));addEyes(head,V3(0,0.08,0.52),0.12,0.22,eyeE);head.add(lobe(0,-0.2,0.55,0.12,0.09,0.09,'#3a2010'));
  const tail=new THREE.Group();g.add(tail);for(let i=0;i<7;i++){const a=i/6*Math.PI*1.1;tail.add(lobe(-0.9-Math.sin(a)*0.9,-0.6+i*0.42,-0.3,0.55,0.5,0.45,i%2?fur:'#c87a30'));}
  [-1,1].forEach(sx=>{g.add(lobe(sx*0.45,-1.05,0.2,0.25,0.2,0.4,fur));g.add(lobe(sx*0.5,0.2,0.65,0.15,0.15,0.3,fur));});g.userData={tail};return g;}
function acorn(){const g=new THREE.Group();g.add(lobe(0,0,0,0.35,0.45,0.35,'#c8843a'));const cap=lobe(0,0.3,0,0.4,0.2,0.4,'#7a4a20');g.add(cap);g.add(stick(V3(0,0.45,0),V3(0,0.65,0),0.04,'#5a3010'));return g;}
function blob(col,r=0.6){const g=new THREE.Group();const m=flashMat(col);g.add(lobe(0,0,0,r,r*0.85,r*0.8,null,m));g.add(lobe(r*0.6,r*0.35,0,r*0.5,r*0.45,r*0.5,null,m));g.userData.mat=m;return g;}
function energyCurve(start,end,hump,col){return plot3(x=>{const base=lerp(start,end,sm(clamp((x-0.25)/0.5,0,1)));return base+hump*Math.exp(-Math.pow((x-0.5)/0.13,2));},{w:9,h:5,col});}
function multiEnzyme(col='#7c5cff'){const g=new THREE.Group();const subs=[];for(let i=0;i<4;i++){const e=enzymeModel(col,{R:1.15});const a=i/4*Math.PI*2+Math.PI/4;e.position.set(Math.cos(a)*1.6,Math.sin(a)*1.6,0);e.rotation.z=a;g.add(e);subs.push(e);}
  const core=lobe(0,0,0,0.8,0.8,0.6,'#3a2a7a');g.add(core);const pocket=new THREE.Mesh(new THREE.TorusGeometry(0.45,0.12,8,20),toon('#2a1a5a'));pocket.position.z=0.5;g.add(pocket);g.userData={subs};return g;}

/* ============================================================
   SCENE: METABOLISM (0–80)
   ============================================================ */
function buildMeta(){
  const S=mkScene('#e6f4ff','#fff6ea',0xeef2f4,'#c8d8e0');const s=S.scene;const O=0;floorDisc(s,'#e6f0ff',-6.4,200,40);
  const ens=[-6,0,6].map((x,i)=>{const e=enzymeModel(['#7c5cff','#4f8cff','#2fa36b'][i],{R:1.3,eyes:eyeE});e.position.set(x+2,-0.2,0);e.rotation.z=Math.PI;s.add(e);return e;});
  const enL=ens.map((e,i)=>{const l=textSprite('enzyme '+(i+1),'#6b7c93','#fff',0.42);l.position.set(e.position.x,-2.2,0.4);s.add(l);return l;});
  const tok=blob('#ffb703',0.6);s.add(tok);const tcols=[new THREE.Color('#ffb703'),new THREE.Color('#ff7a2f'),new THREE.Color('#ff3b8a'),new THREE.Color('#2fa36b')];
  // catabolic / anabolic
  const CX=34;const catG=new THREE.Group();catG.position.set(CX-6,0,0);s.add(catG);const catB=[];for(let i=0;i<6;i++){const b=ball(0.42,'#ff7a2f');catG.add(b);catB.push({b,home:V3((i-2.5)*0.8,0,0),out:V3((i-2.5)*1.8,rr(-2,2),rr(-1,1))});}
  const catS=[0,1,2,3].map(()=>{const sp=sparkle('#ffe14d','⚡');s.add(sp);return sp;});
  const anaG=new THREE.Group();anaG.position.set(CX+6,0,0);s.add(anaG);const anaB=[];for(let i=0;i<6;i++){const b=ball(0.42,'#2f8fff');anaG.add(b);anaB.push({b,home:V3((i-2.5)*0.8,0,0),out:V3((i-2.5)*1.8,rr(-2,2),rr(-1,1))});}
  const anaS=[0,1,2].map(()=>{const sp=sparkle('#ffe14d','⚡');s.add(sp);return sp;});
  // energy types
  const EX=66;const kin=ball(0.6,'#ff6fae');s.add(kin);const trackK=new THREE.Mesh(G.box,toon('#c8c8d8'));trackK.scale.set(5,0.2,1);trackK.position.set(EX-7.5,-1,0);s.add(trackK);
  const therm=[];for(let i=0;i<10;i++){const w=waterMol({s:0.35});s.add(w);therm.push({w,ph:rr(0,6),b:V3(EX-2.5+rr(-1.4,1.4),rr(-0.8,1.6),rr(-0.6,0.6))});}
  const ledge=new THREE.Mesh(G.box,toon('#a8b8c8'));ledge.scale.set(2,3,1.4);ledge.position.set(EX+2.6,-0.5,0);s.add(ledge);const pot=ball(0.6,'#2fa36b');pot.position.set(EX+2.6,1.6,0);s.add(pot);
  const glc=ringGlc();glc.position.set(EX+7.4,0.6,0);s.add(glc);function ringGlc(){const g=new THREE.Group();for(let i=0;i<6;i++){const a=Math.PI/2+i*Math.PI/3;const c=atom(i?'C':'O',0.3,{label:false});c.position.set(Math.cos(a)*0.9,Math.sin(a)*0.9,0);g.add(c);const n=(i+1)%6,b2=Math.PI/2+n*Math.PI/3;g.add(stick(c.position,V3(Math.cos(b2)*0.9,Math.sin(b2)*0.9,0),0.07,'#ffd23f'));}g.add(glow('#ffe14d',3.4,0.5));return g;}
  [[0.4,'boing'],[6.2,'pop'],[12.2,'ding'],[18.2,'boop'],[21,'boop'],[24,'boop'],[31,'pop'],[36.2,'zap'],[42.2,'bling'],[55,'pop'],[60.2,'whoosh'],[66.2,'ding'],[72.2,'bling']].forEach(([a,b])=>evG(a,b));
  S.labels=[['METABOLISM ⚙️',V3(2,4.4,0),6.2,30,'#7c5cff','huge'],['SUBSTRATE',V3(-6.4,1.6,0.6),18.2,30,'#e0a000','big'],['PRODUCT',V3(11,1.6,0.6),24,30,'#2fa36b','big'],
    ['CATABOLIC: break down → energy OUT',V3(CX-6,3,0),36.2,54,'#ff7a2f','big hot'],['ANABOLIC: build up → energy IN',V3(CX+6,3,0),42.2,54,'#2f8fff','big hot'],
    ['KINETIC',V3(EX-7.5,2.2,0),60.2,80,'#ff6fae','big'],['THERMAL',V3(EX-2.5,2.8,0),61,80,'#ff7a2f','big'],['POTENTIAL',V3(EX+2.6,3.2,0),66.2,80,'#2fa36b','big'],['CHEMICAL',V3(EX+7.4,2.6,0),72.2,80,'#e0a000','big hot']];
  const cam=[K(0,[2.6,1.5,25],[2.6,0.4,0]),K(30,[2.6,1.5,23],[2.6,0.4,0]),K(31.4,[CX,1,20],[CX,0.4,0]),K(54,[CX,1,19],[CX,0.4,0]),K(55.4,[EX+1,1.4,21],[EX+1,0.6,0]),K(80,[EX+1,1.4,20],[EX+1,0.6,0])];
  S.update=(t,rt)=>{
    ens.forEach((e,i)=>{popVis(e,t,12+i*0.4,30.6);e.position.y=-0.2+Math.sin(rt*2+i)*0.1;enL[i].visible=e.visible&&t>24;});
    const k=clamp((t-18)/11,0,1);tok.visible=t>17.6&&t<30.6;const x=lerp(-9,11,k);tok.position.set(x,1.2,0.4);const st=x<-4?0:x<2?1:x<8?2:3;tok.userData.mat.color.copy(tcols[st]);tok.scale.setScalar(0.8+st*0.12);tok.rotation.z=rt;
    const cv=t>30.6&&t<54.4;catG.visible=anaG.visible=cv;const kb=sm(seg(t,36.4,39));catB.forEach(o=>o.b.position.lerpVectors(o.home,o.out,kb));
    catS.forEach((sp,i)=>{sp.visible=cv&&kb>0.3;const q=(rt*0.5+i/4)%1;sp.position.set(CX-6+Math.cos(i*1.6)*2.4,1+q*3,0.6);});
    const ka=sm(seg(t,42.6,46));anaB.forEach(o=>o.b.position.lerpVectors(o.out,o.home,ka));anaS.forEach((sp,i)=>{sp.visible=cv&&t>42&&ka<0.98;const q=(rt*0.6+i/3)%1;sp.position.set(CX+6+Math.cos(i*2)*3*(1-q),3-q*3,0.6);});
    const ev=t>54.6;kin.visible=trackK.visible=ledge.visible=pot.visible=glc.visible=ev;kin.position.set(EX-7.5+Math.sin(rt*2)*2,-0.3,0);
    therm.forEach(o=>{o.w.visible=ev;o.w.position.copy(o.b).add(V3(Math.sin(rt*9+o.ph)*0.15,Math.cos(rt*8+o.ph)*0.15,0));o.w.rotation.set(rt*3+o.ph,rt*2,0);});
    glc.rotation.y=Math.sin(rt)*0.4;
    animEyes(eyeE,rt);setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: THERMODYNAMICS + FREE ENERGY (80–200)
   ============================================================ */
function buildThermo(){
  const S=mkScene('#bfe6ff','#f0fff0',0xe0f2ec,'#a8d090');const s=S.scene;const O=80;
  const gr=new THREE.Mesh(new THREE.CylinderGeometry(16,16,0.6,48),toon('#7cc95a'));gr.position.y=-4.6;s.add(gr);
  const tree=voxelTree(s,3,-1,()=>-4.3,9,2,'#3fb544','#2f9a3d');
  const sq=squirrel();s.add(sq);const nut=acorn();s.add(nut);
  const heat=[];for(let i=0;i<6;i++){const h=heatSquiggle();h.scale.setScalar(1.5);s.add(h);heat.push(h);}
  const blocks=[];for(let i=0;i<12;i++){const b=new THREE.Mesh(G.box,toon(['#ff6fae','#ffb703','#4f8cff','#2fa36b'][i%4]));b.scale.setScalar(0.7);s.add(b);blocks.push({b,home:V3(-8+(i%4)*0.75,-3.8+Math.floor(i/4)*0.75,2),out:V3(-8+rr(-4,4),rr(-3.6,2),rr(0,3)),r:V3(rr(0,6),rr(0,6),0)});}
  const exh=[];for(let i=0;i<6;i++){const m=i%2?co2Model():waterMol({s:0.5});m.scale.setScalar(i%2?0.6:1);s.add(m);exh.push({m,ph:i/6});}
  // free energy
  const FX=40;const eq=[['ΔG','#8a4dff'],['=','#6b7c93'],['ΔH','#ff7a2f'],['−','#6b7c93'],['TΔS','#2f8fff']].map(([tx,c],i)=>{const b=textSprite(tx,c,'#fff',1.1);b.position.set(FX-5+i*2.6,4,0);s.add(b);return b;});
  const exo=energyCurve(0.75,0.18,0.3,'#2fa36b');exo.g.position.set(FX-10.5,-3.6,0);s.add(exo.g);const endo=energyCurve(0.18,0.72,0.35,'#d6336c');endo.g.position.set(FX+1.5,-3.6,0);s.add(endo.g);
  const dgA=arrow3(V3(FX-2.6,-3.6+0.75*5,0.2),V3(FX-2.6,-3.6+0.2*5,0.2),0.1,'#2fa36b');s.add(dgA);const dgB=arrow3(V3(FX+9.4,-3.6+0.18*5,0.2),V3(FX+9.4,-3.6+0.7*5,0.2),0.1,'#d6336c');s.add(dgB);
  [[81,'pop'],[86.2,'ding'],[92.2,'chomp'],[98.2,'boing'],[105,'pop'],[110.2,'zap'],[116.2,'whoosh'],[129,'pop'],[134.2,'blip'],[140.2,'whoosh'],[146.2,'fanfare'],[153,'pop'],[158.2,'ding'],[175,'pop'],[180.2,'bling'],[187.2,'boing']].forEach(([a,b])=>evG(a,b));
  S.labels=[['1st LAW: energy is conserved',V3(-2,7,0),86.2,104,'#2fa36b','big hot'],['chemical (potential) energy 🌰',()=>nut.position.clone().add(V3(0,1.2,0.6)),92.2,98,'#c8843a','big'],['→ kinetic energy!',()=>sq.position.clone().add(V3(1.6,1.2,1)),98.2,104,'#ff6fae','big hot'],
    ['2nd LAW: entropy increases',V3(-2,7,0),104.8,128,'#ff7a2f','big hot'],['heat lost 🔥',()=>sq.position.clone().add(V3(1.8,0.6,1)),110.2,128,'#ff7a2f','big'],['order → disorder',V3(-8,2.6,2),116.2,128,'#8a4dff','big'],
    ['CO₂ + H₂O released',()=>sq.position.clone().add(V3(2,-0.4,1)),134.2,152,'#2f8fff','big hot'],['universe entropy ↑ ✅',V3(-2,7,0),146.2,152,'#2fa34a','big hot'],
    ['FREE ENERGY',V3(FX,6.4,0),152.8,174,'#8a4dff','huge'],['EXERGONIC: ΔG < 0 · spontaneous',V3(FX-6,3,0.4),180.2,200,'#2fa36b','big hot'],['ENDERGONIC: ΔG > 0 · not spontaneous',V3(FX+6,3,0.4),187.2,200,'#d6336c','big hot'],
    ['reactants',V3(FX-10,0.9,0.4),180.6,200,'#6b7c93'],['products',V3(FX-2,-1.8,0.4),181,200,'#6b7c93'],['cellular respiration',V3(FX-6,-4.8,0.5),182,200,'#2fa36b','big'],['photosynthesis',V3(FX+6,-4.8,0.5),188,200,'#d6336c','big']];
  const cam=[K(80,[-1,2,24],[-1,1,0]),K(104,[0,3,22],[0,2,0]),K(128,[-2,1.5,22],[-2,1,0]),K(152,[-1,2,23],[-1,1,0]),K(153.4,[FX,1.6,19],[FX,1.6,0]),K(174,[FX,1.6,19],[FX,1.6,0]),K(175.4,[FX,0.4,21],[FX,0,0]),K(200,[FX,0.4,20],[FX,0,0])];
  S.update=(t,rt)=>{
    const sv=t<152.4;sq.visible=sv;gr.visible=tree.visible=sv;
    const eat=sm(seg(t,92,94)),climb=sm(seg(t,98.4,103.6));sq.position.set(lerp(-6,1.6,sm(seg(t,86,92)))+(climb>0?0:0),-3.2+climb*7,0.6+climb*0.4);sq.rotation.y=climb>0.1?-0.6:0.5;sq.rotation.z=climb>0.05&&climb<0.98?0.4:0;
    sq.userData.tail.rotation.z=Math.sin(rt*3)*0.15;nut.visible=sv&&eat<0.95;nut.position.set(-1.4,-3.4+(t>86?Math.sin(rt*4)*0.05:0),1);nut.scale.setScalar(1-eat);
    heat.forEach((h,i)=>{h.visible=sv&&t>110;const q=(rt*0.5+i/6)%1;h.position.copy(sq.position).add(V3(Math.cos(i*1.05)*(1.2+q*2),Math.sin(i*1.05)*(1.2+q*2),0.6));h.material.opacity=0.9*(1-q);});
    const scat=sm(seg(t,116.4,120));blocks.forEach(o=>{o.b.visible=sv&&t>116;o.b.position.lerpVectors(o.home,o.out,scat);o.b.rotation.set(o.r.x*scat,o.r.y*scat,0);});
    exh.forEach((o,i)=>{o.m.visible=sv&&t>134;const q=(rt*0.35+o.ph)%1;o.m.position.copy(sq.position).add(V3(1+q*4,0.4+q*2,1));o.m.rotation.set(rt,rt,0);});
    eq.forEach((b,i)=>{const k=popScale(t,158.2+i*0.3,174.4,0.35,0.3);b.visible=k>0.01;const a=b.material.userData.aspect;b.scale.set(1.1*a*Math.max(k,0.001),1.1*Math.max(k,0.001),1);});
    exo.g.visible=t>174.6;exo.draw(sm(seg(t,180.2,183)));endo.g.visible=t>174.6&&t>187;endo.draw(sm(seg(t,187.2,190)));dgA.visible=t>183;dgB.visible=t>190;
    animEyes(eyeE,rt);setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: WORK & ATP (200–290)
   ============================================================ */
function buildATP(){
  const S=mkScene('#fff8d6','#fff0e6',0xfaf2e2,'#e0c8a0');const s=S.scene;const O=200;floorDisc(s,'#fff0c8',-6,200,30);
  // work
  const cil=new THREE.Group();cil.position.set(-7,-1,0);s.add(cil);const cb=new THREE.Mesh(G.box,toon('#c8f0d8'));cb.scale.set(4,0.8,1.6);cil.add(cb);const hairs=[];for(let i=0;i<6;i++){const h=new THREE.Group();h.position.set(-1.6+i*0.65,0.4,0);const m=new THREE.Mesh(capsuleGeo(0.08,1.6),toon('#4f8cff'));m.position.y=0.9;h.add(m);cil.add(h);hairs.push(h);}
  const pumpW=new THREE.Group();pumpW.position.set(0,-0.6,0);s.add(pumpW);const pm=new THREE.Mesh(G.box,toon('#ffd23f'));pm.scale.set(4,1,1.6);pumpW.add(pm);const pp=lobe(0,0,0,0.6,1.2,0.7,'#8a4dff');pumpW.add(pp);const pion=ionBall('Na','⁺',0.3);pumpW.add(pion);
  const chemW=new THREE.Group();chemW.position.set(7,-0.6,0);s.add(chemW);const cbs=[];for(let i=0;i<5;i++){const b=ball(0.38,'#2fa36b');chemW.add(b);cbs.push(b);}
  // ATP
  const AX=26;const atp=atpModel(3);atp.scale.setScalar(2.6);atp.position.set(AX-1,0.6,0);s.add(atp);const P3=atp.children.filter(c=>c.children&&c.children.length===4);
  const lastP=P3[P3.length-1];const water=waterMol({s:0.8});s.add(water);const bondGlow=glow('#ffe14d',2,0.9);s.add(bondGlow);
  const pumpT=new THREE.Group();pumpT.position.set(AX+7,-1.2,0);s.add(pumpT);const pt=lobe(0,0,0,0.9,1.6,0.9,null,flashMat('#8a4dff'));pumpT.add(pt);const flyP=phosphate();flyP.scale.setScalar(2.4);s.add(flyP);
  // ATP cycle
  const CX=54;const ring=new THREE.Group();ring.position.set(CX,0.4,0);s.add(ring);const R=3.4;const arc1=new THREE.Mesh(new THREE.TorusGeometry(R,0.14,8,60,Math.PI*0.85),toon('#ff7a2f'));arc1.rotation.z=Math.PI*0.075;ring.add(arc1);
  const arc2=new THREE.Mesh(new THREE.TorusGeometry(R,0.14,8,60,Math.PI*0.85),toon('#2f8fff'));arc2.rotation.z=Math.PI*1.075;ring.add(arc2);
  [[V3(-R,0.2,0),Math.PI],[V3(R,-0.2,0),0]].forEach(([p,r])=>{const c=new THREE.Mesh(new THREE.ConeGeometry(0.35,0.7,12),toon(r?'#2f8fff':'#ff7a2f'));c.position.copy(p);c.rotation.z=r;ring.add(c);});
  const aTop=atpLabeled(3);aTop.scale.setScalar(0.8);aTop.position.set(0,R+0.4,0);ring.add(aTop);const aBot=atpLabeled(2);aBot.scale.setScalar(0.8);aBot.position.set(0,-R-0.3,0);ring.add(aBot);const piB=phosphate();piB.scale.setScalar(1.4);piB.position.set(1.4,-R-0.3,0);ring.add(piB);
  [[201,'pop'],[206.2,'boing'],[212.2,'pew'],[216.2,'pop'],[223,'pop'],[228.2,'ding'],[234.2,'ding'],[239.2,'ding'],[245,'pop'],[250.2,'zap'],[256.2,'bling'],[262.2,'whoosh'],[271,'pop'],[276.2,'ding'],[283.2,'fanfare']].forEach(([a,b])=>evG(a,b));
  S.labels=[['CELLS DO WORK 💪',V3(0,4.8,0),200.8,222,'#ff7a2f','huge'],['MECHANICAL',V3(-7,2.6,0.6),206.2,222,'#4f8cff','big hot'],['TRANSPORT',V3(0,2.6,0.6),212.2,222,'#8a4dff','big hot'],['CHEMICAL',V3(7,2.6,0.6),216.2,222,'#2fa36b','big hot'],
    ['ATP 🔋',V3(AX,4.6,0),222.8,244,'#ffb703','huge'],['adenine',V3(AX-4,-1.2,0.6),228.2,244,'#2f6fd0','big hot'],['ribose',V3(AX-2,-2.2,0.6),234.2,244,'#c79a00','big hot'],['3 phosphate groups',V3(AX+1.4,-2.2,0.6),239.2,244,'#ff9f1c','big hot'],
    ['HYDROLYSIS: bond between 2nd & 3rd P',V3(AX+1,3.2,0.6),250.2,262,'#2f8fff','big hot'],['energy from lowering free energy',V3(AX+1,-2.8,0.6),256.2,262,'#e0a000','big'],['PHOSPHORYLATION ⚡',V3(AX+7,1.8,0.6),262.2,270,'#8a4dff','big hot'],
    ['ATP CYCLE ♻️',V3(CX,6,0),270.8,290,'#ff7a2f','huge'],['energy for cellular work',V3(CX+5.6,0.4,0.4),276.2,290,'#2f8fff','big'],['energy from exergonic processes',V3(CX-6,0.4,0.4),276.6,290,'#ff7a2f','big']];
  const cam=[K(200,[0,1.4,20],[0,0.4,0]),K(222,[0,1.4,19],[0,0.4,0]),K(223.4,[AX,0.8,17],[AX,0.4,0]),K(244,[AX,0.8,16],[AX,0.4,0]),K(245.4,[AX+2.4,0.8,18],[AX+2.4,0.2,0]),K(270,[AX+2.4,0.8,18],[AX+2.4,0.2,0]),K(271.4,[CX,1,20],[CX,0.4,0]),K(290,[CX,1,19],[CX,0.4,0])];
  const tmp=V3(0,0,0);
  S.update=(t,rt)=>{
    const wv=t<222.4;cil.visible=wv&&t>206;pumpW.visible=wv&&t>212;chemW.visible=wv&&t>216;hairs.forEach((h,i)=>h.rotation.z=Math.sin(rt*6-i*0.7)*0.6);pion.position.set(0,-1.2+((rt*0.5)%1)*2.4,0.8);
    cbs.forEach((b,i)=>{const k=sm(seg(t,217,220));b.position.set(lerp((i-2)*1.4,(i-2)*0.75,k),Math.sin(i*2)*(1-k)*0.8,0);});
    const av=t>222.6&&t<270.4;atp.visible=av;atp.rotation.y=Math.sin(rt*0.5)*0.2;
    atp.children.forEach(c=>{});lastP.updateMatrixWorld?0:0;
    atp.updateMatrixWorld(true);lastP.getWorldPosition(tmp);
    const wk=sm(seg(t,250.2,252.4));water.visible=av&&t>250&&t<262.4;water.position.set(tmp.x-1.2+lerp(0,0,wk),lerp(4,tmp.y+1,wk),0.8);bondGlow.visible=av&&t>250&&t<256.4;bondGlow.position.set(tmp.x-0.6,tmp.y,0.6);
    const fly=sm(seg(t,262.4,265.4));lastP.visible=!(t>256.4);flyP.visible=av&&t>256.4;flyP.position.copy(tmp).lerp(V3(AX+7.6,0,0.6),fly).add(V3(0,Math.sin(Math.PI*fly)*2,0));
    pumpT.visible=av&&t>256;setGlow(pt.material,fly>0.95?0.4+0.2*Math.sin(rt*6):0,[0.8,0.6,1]);pumpT.rotation.z=fly>0.95?Math.sin(rt*4)*0.1:0;
    popVis(ring,t,270.8,1e9);ring.rotation.z=0;aTop.rotation.y=aBot.rotation.y=Math.sin(rt)*0.3;
    setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: ENZYMES (290–388)
   ============================================================ */
function buildEnzyme(){
  const S=mkScene('#efe6ff','#e6f6ff',0xece8ff,'#c8c0e8');const s=S.scene;const O=290;floorDisc(s,'#e6dcff',-6.4,220,40);
  const noE=energyCurve(0.6,0.2,0.75,'#e0303f');noE.g.position.set(-5,-3.6,0);s.add(noE.g);const yesE=energyCurve(0.6,0.2,0.22,'#2fa36b');yesE.g.position.set(-5,-3.6,0.1);s.add(yesE.g);
  const ea1=arrow3(V3(-0.5,-3.6+0.6*5,0.3),V3(-0.5,-3.6+1.18*5,0.3),0.09,'#e0303f');s.add(ea1);const ea2=arrow3(V3(0.1,-3.6+0.6*5,0.3),V3(0.1,-3.6+0.68*5,0.3),0.09,'#2fa36b');s.add(ea2);
  const clock=new THREE.Group();clock.position.set(7,1,0);s.add(clock);clock.add(new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,0.3,32),toon('#ffffff')));const rimc=new THREE.Mesh(new THREE.TorusGeometry(1.6,0.12,8,32),toon('#8a4dff'));rimc.rotation.x=Math.PI/2;clock.add(rimc);clock.rotation.x=Math.PI/2;
  const hand=new THREE.Mesh(G.box,toon('#16351f'));hand.scale.set(0.1,1.2,0.1);hand.position.set(0,0.2,0.6);const handG=new THREE.Group();handG.position.set(7,1,0.2);handG.add(hand);hand.position.set(0,0.55,0);s.add(handG);
  // big enzyme
  const EX=30;const E=enzymeModel('#7c5cff',{R:2.6,eyes:eyeE});E.position.set(EX-1.4,0.4,0);E.rotation.z=Math.PI;s.add(E);
  const sub=substrateWedge('#ffb703',1.3);sub.rotation.z=Math.PI;s.add(sub);const prods=[0,1].map(i=>{const p=new THREE.Group();p.add(ball(0.5,i?'#2fa36b':'#ff6fae'));p.add(glow(i?'#2fa36b':'#ff6fae',1.6,0.4));s.add(p);return p;});
  // build & break
  const BX=58;const e1=enzymeModel('#ff7a2f',{R:1.6});e1.position.set(BX-5,0.4,0);e1.rotation.z=Math.PI;s.add(e1);const e2=enzymeModel('#2f8fff',{R:1.6});e2.position.set(BX+5,0.4,0);e2.rotation.z=Math.PI;s.add(e2);
  const big1=new THREE.Group();[0,1].forEach(i=>{const b=ball(0.45,'#ff9f4a');b.position.x=i?0.45:-0.45;big1.add(b);});s.add(big1);
  const sm1=[0,1].map(i=>{const b=ball(0.45,'#7fb8ff');s.add(b);return b;});
  [[291,'pop'],[296.2,'blip'],[302.2,'boop'],[308.2,'zap'],[319,'pop'],[324.2,'ding'],[330.2,'ding'],[335.2,'bling'],[341,'pop'],[346.2,'chomp'],[352.2,'zap'],[358.2,'pop'],[369,'pop'],[374.2,'zap'],[381.2,'bling']].forEach(([a,b])=>evG(a,b));
  const site=()=>E.localToWorld(E.userData.site.clone());
  S.labels=[['ACTIVATION ENERGY',V3(-0.5,4.8,0),290.8,318,'#8a4dff','huge'],['without enzyme',V3(-0.5,2.6,0.4),308.2,318,'#e0303f','big hot'],['WITH enzyme: lower!',V3(2.6,0.2,0.4),309,318,'#2fa36b','big hot'],['~1000 years ⏳',V3(7,3.2,0.4),296.2,308,'#8a4dff','big hot'],
    ['ENZYME (-ase)',V3(EX-1.4,4,0.4),318.8,340,'#7c5cff','big hot'],['SUBSTRATE',()=>sub.position.clone().add(V3(0,1.3,0.6)),324.2,340,'#e0a000','big hot'],['ACTIVE SITE',()=>site().add(V3(-0.6,-1.8,0.8)),330.2,340,'#3a2a7a','big hot'],
    ['ENZYME-SUBSTRATE COMPLEX',V3(EX-1,4,0.4),341,352,'#7c5cff','big hot'],['INDUCED FIT 🤏',()=>site().add(V3(0,-2.2,0.8)),346.2,352,'#ff6fae','big hot'],['PRODUCTS',V3(EX-6,2.6,0.6),358.2,368,'#2fa36b','big hot'],
    ['CATABOLISM: break down',V3(BX-5,3.4,0.4),374.2,388,'#ff7a2f','big hot'],['ANABOLISM: build up',V3(BX+5,3.4,0.4),381.2,388,'#2f8fff','big hot']];
  const cam=[K(290,[1,0.8,20],[1,0,0]),K(318,[1,0.8,19],[1,0,0]),K(319.4,[EX-1.6,0.6,17],[EX-1.6,0.4,0]),K(368,[EX-1.6,0.6,16],[EX-1.6,0.4,0]),K(369.4,[BX,0.8,19],[BX,0.4,0]),K(388,[BX,0.8,18],[BX,0.4,0])];
  S.update=(t,rt)=>{
    const gv=t<318.4;noE.g.visible=gv&&t>291;noE.draw(sm(seg(t,291,294)));yesE.g.visible=gv&&t>308;yesE.draw(sm(seg(t,308.2,311)));ea1.visible=gv&&t>302;ea2.visible=gv&&t>309;
    clock.visible=handG.visible=gv&&t>296&&t<318.4;handG.rotation.z=-rt*4;
    const ev=t>318.6&&t<368.4;E.visible=ev;E.updateMatrixWorld(true);const st=site();
    let k=0,sq=0,pr=0;if(t>340.8){const c=((t-340.8)%9)/9;k=sm(seg(c,0,0.3));sq=sm(seg(c,0.25,0.4))-sm(seg(c,0.7,0.8));pr=sm(seg(c,0.55,0.9));}else k=t>324.2?0.15+0.05*Math.sin(rt*2):0;
    E.userData.squeeze(sq);sub.visible=ev&&t>324&&pr<0.05;sub.position.copy(st).add(V3(lerp(-5,-0.1,k),0,0.3));sub.rotation.y=Math.sin(rt)*0.2;
    prods.forEach((p,i)=>{p.visible=ev&&pr>0.05;p.position.copy(st).add(V3(-pr*4,(i?1:-1)*pr*2.2,0.4));});
    setGlow(E.userData.mat,sq*0.3,[1,0.6,0.9]);
    const bv=t>368.6;e1.visible=e2.visible=bv;const c2=((rt*0.3)%1);e1.updateMatrixWorld(true);e2.updateMatrixWorld(true);const s1=e1.localToWorld(e1.userData.site.clone()),s2=e2.localToWorld(e2.userData.site.clone());
    big1.visible=bv&&t>374;const sp=sm(seg(c2,0.4,0.7));big1.position.copy(s1).add(V3(lerp(-3,0,sm(seg(c2,0,0.35))),0,0.5));big1.children.forEach((b,i)=>{b.position.set((i?0.45:-0.45)-sp*1.2,(i?1:-1)*sp*1.4,0);});e1.userData.squeeze(sm(seg(c2,0.3,0.4))-sm(seg(c2,0.6,0.7)));
    sm1.forEach((b,i)=>{b.visible=bv&&t>381;const j=sm(seg(c2,0.3,0.6));b.position.copy(s2).add(V3(lerp(-3.2,-0.4,sm(seg(c2,0,0.3)))+(i?0.45:-0.45)*j-(j<1?0:0),(i?1:-1)*lerp(1.4,0,j),0.5));if(j<0.01)b.position.x+= (i?0:0);});e2.userData.squeeze(sm(seg(c2,0.3,0.4))-sm(seg(c2,0.6,0.7)));
    animEyes(eyeE,rt);setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: CONDITIONS (388–438) temperature, pH, cofactors
   ============================================================ */
function buildCond(){
  const S=mkScene('#fff0f0','#f0f6ff',0xf6f0f4,'#e0c8c8');const s=S.scene;const O=388;floorDisc(s,'#ffe8e8',-6.4,200,20);
  const bell=(p,w)=>x=>{const d=x-p;return d<0?Math.exp(-Math.pow(d/w,2)):Math.max(0,1-Math.pow(d/(w*0.6),2));};
  const cs=[[0.22,0.12,'#2f8fff'],[0.38,0.13,'#2fa36b'],[0.75,0.12,'#ff7a2f']].map(([p,w,c],i)=>{const pl=plot3(bell(p,w),{w:10,h:5,col:c,axes:i===0});pl.g.position.set(-8,-3.6,0.05*i);s.add(pl.g);return pl;});
  const tL=textSprite('Temperature (°C) →','#3a4a3f','#fff',0.45);tL.position.set(-3,-4.6,0);s.add(tL);const rL=textSprite('Rate ↑','#3a4a3f','#fff',0.45);rL.position.set(-8.6,2.4,0);s.add(rL);
  const ens=['Enzyme 1','Enzyme 2','Enzyme 3'].map((n,i)=>{const l=textSprite(n,['#2f8fff','#2fa36b','#ff7a2f'][i],'#fff',0.42);l.position.set(-8+[0.22,0.38,0.75][i]*10,1.9,0.4);s.add(l);return l;});
  const E=enzymeModel('#7c5cff',{R:1.8,eyes:eyeE});E.position.set(8,0.4,0);E.rotation.z=Math.PI;s.add(E);const pieces=[];E.children[0].children.forEach(c=>pieces.push({c,home:c.position.clone(),d:V3(rr(-1,1),rr(-1,1),rr(-0.5,0.5))}));
  const thermo=thermoM();thermo.position.set(11.6,-1,0);s.add(thermo);function thermoM(){const g=new THREE.Group();const gl=new THREE.Mesh(capsuleGeo(0.25,3),toon('#ffffff',{transparent:true,opacity:0.6}));gl.position.y=1.5;g.add(gl);g.add(ball(0.4,'#ff3b3b'));const m=new THREE.Mesh(G.cyl,toon('#ff3b3b'));g.add(m);g.userData.m=m;return g;}
  const phT=textSprite('pH','#8a4dff','#fff',0.8);phT.position.set(8,3.6,0);s.add(phT);const hb=[];for(let i=0;i<5;i++){const d=hBondDash(5,'#ffb703');s.add(d);hb.push(d);}
  // cofactors
  const CX=30;const CE=enzymeModel('#9aa4b8',{R:2,allo:true});CE.position.set(CX,0.4,0);CE.rotation.z=Math.PI;s.add(CE);const zn=ionBall('Zn','²⁺',0.45,'#8aa0b8');s.add(zn);const vit=new THREE.Group();vit.add(new THREE.Mesh(capsuleGeo(0.3,0.8),toon('#ff9f1c')));const vl=letterSprite('C','#fff',0.4);vl.position.z=0.35;vit.add(vl);s.add(vit);
  [[389,'pop'],[394.2,'ding'],[400.2,'whoosh'],[406.2,'buzz'],[412.2,'zap'],[419,'pop'],[424.2,'bling'],[430.2,'bling']].forEach(([a,b])=>evG(a,b));
  S.labels=[['OPTIMAL CONDITIONS',V3(0,5.4,0),388.8,418,'#ff7a2f','huge'],['DENATURED 🥵',V3(8,3.2,0.6),406.2,412,'#e0303f','big hot'],['H bonds break',V3(8,-2.4,0.8),412.2,418,'#ffb703','big hot'],
    ['metal cofactor',()=>zn.position.clone().add(V3(0,0.9,0.4)),424.2,438,'#6b7c93','big'],['HOLOENZYME ✨',V3(CX,3.6,0.4),427,438,'#7c5cff','big hot'],['coenzyme (vitamin) 💊',()=>vit.position.clone().add(V3(0,1,0.4)),430.2,438,'#ff9f1c','big hot']];
  const cam=[K(388,[1,0.8,20],[1,0.2,0]),K(418,[1,0.8,19],[1,0.2,0]),K(419.4,[CX,0.6,15],[CX,0.4,0]),K(438,[CX,0.6,14.5],[CX,0.4,0])];
  S.update=(t,rt)=>{
    const gv=t<418.4;cs.forEach((c,i)=>{c.g.visible=gv;c.draw(sm(seg(t,400+i*0.6,403+i*0.6)));});tL.visible=rL.visible=gv&&t>399;ens.forEach(l=>l.visible=gv&&t>403);
    E.visible=thermo.visible=gv;const T=t<400?0.3:t<406?lerp(0.3,0.6,(t-400)/6):lerp(0.6,1,sm(seg(t,406,409)));thermo.userData.m.scale.set(0.12,0.2+T*2.8,0.12);thermo.userData.m.position.y=(0.2+T*2.8)/2;
    const den=t>406&&t<412?sm(seg(t,406.4,409)):0;E.rotation.y=Math.sin(rt*(t>400?6:1))*(t>400&&t<406?0.15:0.05);pieces.forEach(o=>{o.c.position.copy(o.home).addScaledVector(o.d,den*1.6);});setGlow(E.userData.mat,den*0.4,[1,0.3,0.2]);
    phT.visible=gv&&t>412;hb.forEach((d,i)=>{d.visible=gv&&t>394&&t<418;const a=i/5*Math.PI*2;const brk=t>412?sm(seg(t,412.4,414))*0.8:0;const p=V3(8+Math.cos(a)*1.2,0.4+Math.sin(a)*1.2,1.4);setDash(d,p,p.clone().add(V3(Math.cos(a+1.4),Math.sin(a+1.4),0).multiplyScalar(0.9*(1-brk))),0.06);});
    const cv=t>418.6;CE.visible=cv;CE.updateMatrixWorld(true);const ap=CE.localToWorld(CE.userData.alloSite.clone()),st=CE.localToWorld(CE.userData.site.clone());
    const kz=sm(seg(t,424.2,426.4));zn.visible=cv&&t>424;zn.position.copy(ap).add(V3(lerp(-3,0,kz),lerp(-2,0,kz),0.5));const act=kz>0.98;CE.userData.mat.color.set(act?'#7c5cff':'#9aa4b8');setGlow(CE.userData.mat,act&&t<430?0.25:0,[0.7,0.6,1]);
    const kv=sm(seg(t,430.4,432.6));vit.visible=cv&&t>430;vit.position.copy(st).add(V3(lerp(-3,-0.4,kv),lerp(2.4,1.2,kv),0.6));vit.rotation.z=rt*(1-kv);
    animEyes(eyeE,rt);setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: INHIBITION & REGULATION (438–560)
   ============================================================ */
function buildInhib(){
  const S=mkScene('#ffeef4','#eef4ff',0xf6eef4,'#e0c8d8');const s=S.scene;const O=438;floorDisc(s,'#ffe4ee',-6.4,260,60);
  // competitive
  const C=enzymeModel('#7c5cff',{R:2.2,eyes:eyeE});C.position.set(-1,0.4,0);C.rotation.z=Math.PI;s.add(C);const inh=substrateWedge('#e0303f',1.1);inh.rotation.z=Math.PI;s.add(inh);
  const subs=[];for(let i=0;i<7;i++){const w=substrateWedge('#ffb703',1.0);w.rotation.z=Math.PI;s.add(w);subs.push({w,ph:i/7});}
  // noncompetitive
  const NX=26;const N=enzymeModel('#7c5cff',{R:2.2,allo:true,eyes:eyeE});N.position.set(NX,0.4,0);N.rotation.z=Math.PI;s.add(N);const ninh=new THREE.Group();ninh.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.5),toon('#8a4dff')));ninh.add(glow('#b48cff',1.8,0.5));s.add(ninh);
  const nsub=substrateWedge('#ffb703',1.0);nsub.rotation.z=Math.PI;s.add(nsub);
  // allosteric multi-subunit + cooperativity
  const AX=52;const M=multiEnzyme('#7c5cff');M.position.set(AX,0.4,0);s.add(M);const actv=ball(0.42,'#2fa36b');actv.add(glow('#5fe08a',1.8,0.5));s.add(actv);const ainh=ball(0.42,'#e0303f');ainh.add(glow('#ff6a6a',1.8,0.5));s.add(ainh);
  const csubs=M.userData.subs.map(()=>{const w=substrateWedge('#ffb703',0.7);s.add(w);return w;});
  // feedback inhibition
  const FX=80;const fe=[-6,0,6].map((x,i)=>{const e=enzymeModel(['#7c5cff','#4f8cff','#2fa36b'][i],{R:1.3,allo:i===0});e.position.set(FX+x+1,-0.2,0);e.rotation.z=Math.PI;s.add(e);return e;});
  const fl=fe.map((e,i)=>{const l=textSprite('enzyme '+(i+1),'#6b7c93','#fff',0.42);l.position.set(e.position.x,-2.2,0.4);s.add(l);return l;});
  const flowT=[];for(let i=0;i<5;i++){const b=blob('#ffb703',0.35);s.add(b);flowT.push({b,ph:i/5});}const pile=[];for(let i=0;i<8;i++){const b=ball(0.32,'#2fa36b');s.add(b);pile.push(b);}const fbP=ball(0.36,'#2fa36b');fbP.add(glow('#5fe08a',1.6,0.6));s.add(fbP);
  [[439,'pop'],[444.2,'buzz'],[451.2,'buzz'],[458.2,'whoosh'],[465,'pop'],[470.2,'zap'],[477.2,'buzz'],[487,'pop'],[492.2,'ding'],[498.2,'bling'],[506.2,'wrong'],[515,'pop'],[520.2,'ding'],[521.6,'ding'],[523,'ding'],[535,'pop'],[540.2,'buzz'],[553.2,'bling']].forEach(([a,b])=>evG(a,b));
  const wsite=(e)=>e.localToWorld(e.userData.site.clone()),walo=(e)=>e.localToWorld(e.userData.alloSite.clone());
  S.labels=[['ENZYME INHIBITORS',V3(-1,4.4,0),438.8,444,'#e0303f','huge'],['COMPETITIVE INHIBITOR',()=>inh.position.clone().add(V3(0,1.4,0.6)),444.2,458,'#e0303f','big hot'],['blocks the ACTIVE SITE',V3(-1,-2.8,1),445,458,'#e0303f','big'],['more substrate wins! 🏆',V3(-1,-2.8,1),458.2,464,'#2fa36b','big hot'],
    ['NONCOMPETITIVE INHIBITOR',()=>ninh.position.clone().add(V3(0,1.2,0.6)),464.8,486,'#8a4dff','big hot'],['ALLOSTERIC SITE',()=>walo(N).add(V3(0.6,-1.2,0.8)),465.4,477,'#3a2a7a','big hot'],['active site changes shape',()=>wsite(N).add(V3(0,2,0.8)),470.2,486,'#e0303f','big'],
    ['ALLOSTERIC ENZYME',V3(AX,4.4,0),486.8,514,'#7c5cff','huge'],['activator ✅',()=>actv.position.clone().add(V3(0,1,0.6)),498.2,506,'#2fa36b','big hot'],['inhibitor ❌',()=>ainh.position.clone().add(V3(0,1,0.6)),506.2,514,'#e0303f','big hot'],
    ['COOPERATIVITY',V3(AX,4.4,0),514.8,534,'#e0a000','huge'],
    ['FEEDBACK INHIBITION',V3(FX+1,4.4,0),534.8,560,'#2fa36b','huge'],['product binds enzyme 1 🛑',()=>walo(fe[0]).add(V3(0,-1.4,0.8)),540.2,553,'#2fa36b','big hot'],['used up → pathway continues 🔁',V3(FX+1,-3.6,0.8),553.2,560,'#2f8fff','big hot']];
  const cam=[K(438,[-0.6,0.6,16],[-0.6,0.4,0]),K(464,[-0.6,0.6,15.5],[-0.6,0.4,0]),K(465.4,[NX,0.6,15],[NX,0.4,0]),K(486,[NX,0.6,14.5],[NX,0.4,0]),K(487.4,[AX,0.6,16],[AX,0.4,0]),K(534,[AX,0.6,15.5],[AX,0.4,0]),K(535.4,[FX+1,0.6,20],[FX+1,0.2,0]),K(560,[FX+1,0.6,19],[FX+1,0.2,0])];
  S.update=(t,rt)=>{
    const cv=t<464.4;C.visible=cv;C.updateMatrixWorld(true);const cs=wsite(C);
    const inK=sm(seg(t,444.4,446.4)),outK=sm(seg(t,458.6,460.6));inh.visible=cv&&t>444;inh.position.copy(cs).add(V3(lerp(-4,-0.1,inK)-outK*4,outK*3,0.4));
    subs.forEach((o,i)=>{o.w.visible=cv&&t>445&&(t>458||i<3);const a=o.ph*Math.PI*2+rt*0.6;const r=t>458?2.4+Math.sin(rt*3+i)*0.4:3.4;o.w.position.copy(cs).add(V3(-r*Math.abs(Math.cos(a))-1.2,Math.sin(a)*r*0.8,0.5));if(i===0&&t>460.6){o.w.position.copy(cs).add(V3(-0.1,0,0.4));}});
    C.userData.squeeze(t>460.6?0.6:0);
    const nv=t>464.6&&t<486.4;N.visible=nv;N.updateMatrixWorld(true);const na=walo(N),ns=wsite(N);const nk=sm(seg(t,465.6,468));ninh.visible=nv;ninh.position.copy(na).add(V3(lerp(-3,0,nk),lerp(-3,0,nk),0.6));ninh.rotation.set(rt,rt,0);
    N.userData.squeeze(t>470.2?1.5*sm(seg(t,470.2,471.6)):0);if(N.userData.allo)N.userData.allo.scale.setScalar(1);
    nsub.visible=nv&&t>470;const nb=((rt*0.6)%1);nsub.position.copy(ns).add(V3(-1.2-Math.abs(Math.sin(nb*Math.PI))*2.4,0,0.5));
    const mv=t>486.6&&t<534.4;M.visible=mv;M.rotation.z=Math.sin(rt*0.3)*0.1;
    let open=0.5;if(t>498.2&&t<506)open=sm(seg(t,499,500.4));else if(t>506)open=1-sm(seg(t,507,508.4));
    const kA=sm(seg(t,498.2,499.4)),kI=sm(seg(t,506.2,507.4));actv.visible=mv&&t>498&&t<506;actv.position.copy(M.position).add(V3(lerp(-4,0,kA),lerp(4,0,kA),0.9));ainh.visible=mv&&t>506&&t<514.4;ainh.position.copy(M.position).add(V3(lerp(4,0,kI),lerp(4,0,kI),0.9));
    M.userData.subs.forEach((e,i)=>{let o=open;if(t>514.4){o=i===0?sm(seg(t,520.2,521)):sm(seg(t,521.4+i*1.4,522.4+i*1.4));}e.userData.squeeze(lerp(1.5,0,o));setGlow(e.userData.mat,o>0.9?0.25:0,[0.6,1,0.6]);e.userData.mat.color.set(o<0.1?'#8a8aa8':'#7c5cff');});
    M.updateMatrixWorld(true);csubs.forEach((w,i)=>{const e=M.userData.subs[i];const st=e.localToWorld(e.userData.site.clone());w.visible=mv&&t>520&&(i===0||t>521.4+i*1.4);const dir=st.clone().sub(M.position).normalize();
      const k=i===0?sm(seg(t,520.2,521)):sm(seg(t,521.6+i*1.4,522.6+i*1.4));w.position.copy(st).addScaledVector(dir,lerp(2.4,0.3,k)).add(V3(0,0,0.4));w.quaternion.setFromUnitVectors(V3(-1,0,0),dir.clone().negate());});
    const fv=t>534.6;fe.forEach((e,i)=>{e.visible=fv;fl[i].visible=fv;});const blocked=t>541.2&&t<553.6;
    flowT.forEach((o,i)=>{o.b.visible=fv&&(!blocked||((rt*0.25+o.ph)%1)>0.25);const k=(rt*0.25+o.ph)%1;const x=lerp(FX-9,FX+8.6,k);o.b.position.set(x,1.4,0.5);const st=x<FX-4?0:x<FX+2?1:x<FX+8?2:3;o.b.userData.mat.color.set(['#ffb703','#ff7a2f','#ff3b8a','#2fa36b'][st]);});
    pile.forEach((b,i)=>{const n=t<540?(t-535)*1.4:t<553?8:Math.max(0,8-(t-553.2)*2);b.visible=fv&&i<n;b.position.set(FX+9.6+(i%3)*0.7,-1.4+Math.floor(i/3)*0.7,0.5);});
    fe[0].updateMatrixWorld(true);const ap=walo(fe[0]);const fk=sm(seg(t,540.2,541.4))-sm(seg(t,553.4,554.6));fbP.visible=fv&&t>540;fbP.position.copy(V3(FX+9.6,0.6,0.6)).lerp(ap.clone().add(V3(0,0,0.6)),fk);
    fe[0].userData.squeeze(fk>0.95?1.5:0);fe[0].userData.mat.color.set(fk>0.95?'#8a8aa8':'#7c5cff');
    animEyes(eyeE,rt);setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: TOGETHER (560–586) + FINALE
   ============================================================ */
function buildTogether(fin){
  const S=mkScene(fin?'#ffd9ec':'#fff6dc',fin?'#dcecff':'#e8fbff',0xf0eef6,'#c8d8c8');const s=S.scene;const O=fin?586:560;
  const E=enzymeModel('#7c5cff',{R:2.2,eyes:eyeE});E.rotation.z=Math.PI;E.position.set(-1.2,0.4,0);s.add(E);const sub=substrateWedge('#ffb703',1.1);sub.rotation.z=Math.PI;s.add(sub);
  const atp=atpLabeled(3);atp.scale.setScalar(1.1);atp.position.set(-8,2.6,0);s.add(atp);const curve=energyCurve(0.65,0.2,0.25,'#2fa36b');curve.g.scale.setScalar(0.55);curve.g.position.set(4.4,-3,0);s.add(curve.g);curve.draw(1);
  const badges=[['catabolic + anabolic','#ff7a2f'],['ATP couples reactions','#ffb703'],['lowers activation energy','#2fa36b'],['regulated!','#e0303f']].map(([tx,c],i)=>{const b=textSprite(tx,c,'#fff',0.55);b.position.set(-7+i*0.1,-2.2-i*0+0,0);s.add(b);return b;});
  const conf=fin?confettiIn(s):null;if(!fin)[[561,'pop'],[566.2,'ding'],[572.2,'ding'],[579.2,'fanfare']].forEach(([a,b])=>evG(a,b));
  S.labels=[];
  S.update=(t,rt)=>{E.updateMatrixWorld(true);const st=E.localToWorld(E.userData.site.clone());const c=(rt*0.25)%1;const k=sm(seg(c,0,0.35)),sq=sm(seg(c,0.3,0.45))-sm(seg(c,0.7,0.85));E.userData.squeeze(sq);sub.position.copy(st).add(V3(lerp(-4,-0.1,k)-sm(seg(c,0.75,1))*4,sm(seg(c,0.75,1))*3,0.4));
    atp.rotation.y=Math.sin(rt)*0.3;badges.forEach((b,i)=>{const show=fin||t>561+i*5.6;b.visible=show;const a=i/4*Math.PI*2+rt*0.2;b.position.set(Math.cos(a)*8.6-1,Math.sin(a)*4.4+0.4,1);});
    if(fin)E.position.y=0.4+Math.abs(Math.sin(rt*3))*0.6;animEyes(eyeE,rt);if(conf)conf(t-O,rt);
    const cx=fin?-5:-1;camera.position.set(cx+Math.sin(rt*0.2)*2,1,fin?26:22);camera.lookAt(cx,0.2,0);};
  return globalTime(S,O);
}
//@@SCHED
const SCHED=[[0,'meta'],[80,'thermo'],[200,'atp'],[290,'enzyme'],[388,'cond'],[438,'inhib'],[560,'together'],[586,'finale']];
const CUTS=[[80,'THERMODYNAMICS!'],[200,'POWER UP!'],[290,'SPEED IT UP!'],[388,'TOO HOT!'],[438,'BLOCKED!'],[560,'ALL TOGETHER!'],[586,'TA-DA!']];
//@@PIP
const FIN0=586;
const PIP_JUMPS=[53,103,151,199,269,317,367,437,485,533,559,584];
const PIP_SWEAT=[[406.2,412]],PIP_SHIVER=[];
const PIP_OUTFIT=on=>({explorer:on(80,152),shades:on(152,290),goggles:on(290,438),band:on(438,FIN0)});
//@@QUIZ
const ANS={1:'Enzyme',2:'Substrate',3:'Active site',4:'Products',5:'Competitive inhibitor',6:'Noncompetitive inhibitor',7:'Allosteric site',8:'Reactants',9:'Activation energy',10:'ΔG (free energy change)',11:'Activation energy with an enzyme',12:'Adenine',13:'Ribose',14:'Phosphate groups',15:'Bond broken in ATP hydrolysis',16:'Optimal temperature'};
const BANK=Object.values(ANS).slice().sort((a,b)=>a.localeCompare(b));
const NBL=Object.keys(ANS).length;
const DIAG_NOTE='Top left: an enzyme at work. Top right: two kinds of inhibitors. Bottom left: an energy diagram for an exergonic reaction. Bottom middle: ATP. Bottom right: enzyme rate vs temperature.';
const DIAG=(()=>{
  const F='font-family="Nunito,sans-serif"';
  const enz=(x,y,col,open=true)=>`<path d="M${x+40},${y-30} A50,50 0 1 0 ${x+40},${y+30} L${x+10},${y+12} L${x+10},${y-12} Z" fill="${col}" stroke="rgba(0,0,0,.3)" stroke-width="3"/>`;
  const wedge=(x,y,c)=>`<polygon points="${x},${y} ${x+40},${y-16} ${x+40},${y+16}" fill="${c}" stroke="rgba(0,0,0,.3)" stroke-width="2"/>`;
  const panelA=enz(90,120,'#7c5cff')+wedge(110,120,'#ffb703')+`<circle cx="230" cy="96" r="14" fill="#ff6fae"/><circle cx="246" cy="140" r="14" fill="#2fa36b"/><path d="M168,120 L206,110" stroke="#16351f" stroke-width="3" marker-end="url(#ah3)"/>`;
  const BX=470;const panelB=enz(BX,110,'#7c5cff')+wedge(BX+20,110,'#e0303f')+enz(BX,220,'#8a8aa8')+`<polygon points="${BX-52},${238} ${BX-36},${226} ${BX-20},${238} ${BX-36},${250}" fill="#8a4dff"/>`+`<circle cx="${BX-36}" cy="238" r="20" fill="none" stroke="#3a2a7a" stroke-width="3" stroke-dasharray="4 3"/>`;
  const curve=`<path d="M40,${420} L110,420 C140,420 150,320 180,320 C210,320 220,470 250,470 L320,470" fill="none" stroke="#e0303f" stroke-width="5"/><path d="M110,420 C140,420 150,390 180,390 C210,390 220,470 250,470" fill="none" stroke="#2fa36b" stroke-width="5" stroke-dasharray="7 5"/>
   <line x1="40" y1="500" x2="320" y2="500" stroke="#16351f" stroke-width="3"/><line x1="40" y1="500" x2="40" y2="300" stroke="#16351f" stroke-width="3"/>
   <line x1="180" y1="420" x2="180" y2="326" stroke="#e0303f" stroke-width="3" marker-end="url(#ar3)"/><line x1="290" y1="420" x2="290" y2="464" stroke="#8a4dff" stroke-width="3" marker-end="url(#ap3)"/><line x1="200" y1="420" x2="200" y2="396" stroke="#2fa36b" stroke-width="3"/>
   <line x1="110" y1="420" x2="300" y2="420" stroke="#999" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  const atpS=`<polygon points="400,400 420,388 440,400 440,424 420,436 400,424" fill="#4f8cff"/><polygon points="440,400 458,392 470,410 458,428 440,424" fill="#4f8cff"/><polygon points="470,440 492,432 506,448 494,466 472,462" fill="#e0b98a"/>`+[0,1,2].map(i=>`<circle cx="${530+i*42}" cy="452" r="16" fill="#ff9f1c" stroke="#c97a00" stroke-width="2"/><text x="${530+i*42}" y="457" text-anchor="middle" font-size="13" font-weight="900" fill="#3a1d00" ${F}>P</text>`).join('')+`<line x1="506" y1="452" x2="514" y2="452" stroke="#999" stroke-width="4"/><line x1="546" y1="452" x2="556" y2="452" stroke="#999" stroke-width="4"/><line x1="588" y1="452" x2="598" y2="452" stroke="#e0303f" stroke-width="5"/>`;
  const temp=`<line x1="660" y1="500" x2="840" y2="500" stroke="#16351f" stroke-width="3"/><line x1="660" y1="500" x2="660" y2="320" stroke="#16351f" stroke-width="3"/><path d="M670,495 C720,495 740,340 770,340 C790,340 800,440 815,495" fill="none" stroke="#2fa36b" stroke-width="5"/><line x1="770" y1="340" x2="770" y2="500" stroke="#2fa36b" stroke-width="2" stroke-dasharray="4 4"/>`;
  const marks=[[1,60,60],[2,130,190],[3,100,200],[4,280,118],[5,560,60],[6,370,262],[7,380,196],[8,70,390],[9,150,300],[10,320,440],[11,230,380],[12,410,370],[13,488,494],[14,572,410],[15,600,494],[16,800,320]];
  const ptr=[[60,60,80,90],[130,190,128,130],[100,200,110,140],[280,118,252,120],[560,60,516,104],[370,262,418,242],[380,196,420,230],[70,390,80,416],[150,300,178,340],[320,440,294,446],[230,380,202,404],[410,370,416,392],[488,494,486,464],[572,410,572,436],[600,494,593,458],[800,320,774,340]];
  return `<svg viewBox="0 0 860 540" role="img" aria-label="Diagram: an enzyme, inhibitors, an energy diagram, ATP and a temperature graph, with 16 numbered blanks">
<defs><marker id="ah3" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#16351f"/></marker><marker id="ar3" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#e0303f"/></marker><marker id="ap3" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#8a4dff"/></marker></defs>
<rect x="14" y="14" width="290" height="270" rx="16" fill="#f3eeff" stroke="#d0c0f0" stroke-width="3"/><rect x="314" y="14" width="532" height="270" rx="16" fill="#fff0f3" stroke="#f0c8d0" stroke-width="3"/>
<rect x="14" y="294" width="330" height="232" rx="16" fill="#effaf2" stroke="#c0e4cc" stroke-width="3"/><rect x="354" y="294" width="290" height="232" rx="16" fill="#fff8e6" stroke="#ecd8a0" stroke-width="3"/><rect x="654" y="294" width="192" height="232" rx="16" fill="#eef6ff" stroke="#c0d4f0" stroke-width="3"/>
${panelA}${panelB}${curve}${atpS}${temp}
<text x="600" y="120" font-size="15" font-weight="900" fill="#e0303f" ${F}>blocks the active site</text><text x="560" y="214" font-size="15" font-weight="900" fill="#8a4dff" ${F}>binds elsewhere → active site</text><text x="560" y="234" font-size="15" font-weight="900" fill="#8a4dff" ${F}>changes shape</text>
<text x="750" y="518" text-anchor="middle" font-size="12" font-weight="800" fill="#16351f" ${F}>temperature →</text><text x="180" y="518" text-anchor="middle" font-size="12" font-weight="800" fill="#16351f" ${F}>reaction progress →</text>
${ptr.map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#16351f" stroke-width="2.5"/>`).join('')}
${marks.map(([n,x,y])=>`<g class="mk" data-n="${n}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="15" fill="#1d6b2c" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" ${F}>${n}</text></g>`).join('')}
</svg>`;})();
const MCQ=[
 ['Metabolism is…',['All of the chemical reactions in an organism','Only the reactions that release energy','The breakdown of food in the stomach','The building of proteins only'],'Metabolic pathways build or break down molecules.',0],
 ['In a metabolic pathway, each step is usually catalyzed by…',['A specific enzyme','The same enzyme','ATP alone','Water'],'Substrate → intermediates → product.',0],
 ['Catabolic pathways…',['Release energy by breaking down complex molecules','Consume energy to build complex molecules','Never involve enzymes','Only happen in plants'],'Example: cellular respiration.',1],
 ['Anabolic pathways…',['Consume energy to build complex molecules from simpler ones','Release energy by breaking molecules down','Increase entropy only','Do not need enzymes'],'Example: building proteins from amino acids.',1],
 ['Energy stored in the bonds of glucose is an example of…',['Chemical energy (a form of potential energy)','Kinetic energy','Thermal energy','Light energy'],'Chemical energy is released in chemical reactions.',2],
 ['Thermal energy is associated with…',['The movement of atoms or molecules','Stored energy only','Light','Gravity'],'It is a type of kinetic energy.',2],
 ['The 1st law of thermodynamics states that energy…',['Cannot be created or destroyed, only transferred or transformed','Is always lost as heat','Can be created by cells','Decreases the entropy of the universe'],'The nut\'s chemical energy → the squirrel\'s kinetic energy.',3],
 ['The 2nd law of thermodynamics states that…',['Energy transformations increase the entropy of the universe','Energy can be created','Entropy always decreases','No energy is ever lost as heat'],'Some energy becomes unusable, often lost as heat.',4],
 ['How can organisms become more organized without breaking the 2nd law?',['The total entropy of the universe still increases (e.g. releasing CO₂, H₂O and heat)','Organisms are exempt from physics','They stop using energy','Entropy only applies to non-living things'],'Order inside, more disorder outside.',5],
 ['A reaction with ΔG < 0 is…',['Exergonic and spontaneous','Endergonic and not spontaneous','At equilibrium','Impossible'],'It releases free energy.',7],
 ['Which is an endergonic process?',['Photosynthesis','Cellular respiration','ATP hydrolysis','A ball rolling downhill'],'It absorbs free energy; ΔG > 0.',7],
 ['"Spontaneous" means a reaction…',['Requires no outside input of energy','Happens instantly','Needs an enzyme','Absorbs energy'],'Spontaneous reactions can still be very slow!',6],
 ['Which is an example of transport work?',['Pumping substances across membranes against their gradient','Beating cilia','Building a polymer','Moving chromosomes'],'Mechanical, transport and chemical work.',8],
 ['Cells are described as NOT being at equilibrium because…',['There is a constant flow of materials in and out','They never use energy','They have no enzymes','Their reactions are all reversible instantly'],'Living cells keep things moving.',8],
 ['ATP is made of…',['Adenine, ribose and three phosphate groups','Adenine, deoxyribose and one phosphate','Glucose and three phosphates','Amino acids and phosphate'],'Adenosine triphosphate.',9],
 ['During ATP hydrolysis, which bond is broken?',['The bond between the 2nd and 3rd phosphate','The bond between adenine and ribose','A hydrogen bond in water','The bond between ribose and the 1st phosphate'],'ATP → ADP + Pᵢ.',10],
 ['The energy released by ATP hydrolysis comes from…',['The lowering of free energy (products have less free energy), not the bond itself','The bond itself storing energy','Heat from the cell','The ribose sugar'],'A common misconception!',10],
 ['Phosphorylation is…',['Transferring a phosphate group to another molecule, giving it energy','Removing water from ATP','Breaking down glucose','Adding hydrogen to NAD⁺'],'It powers cellular work like pumps.',10],
 ['ATP couples exergonic reactions to endergonic reactions, meaning…',['The energy released by one process drives the other','Both reactions absorb energy','Both reactions release energy','Neither reaction changes'],'Exergonic drives endergonic.',10],
 ['In the ATP cycle, energy for regenerating ATP comes from…',['Exergonic processes like cellular respiration','Endergonic processes like muscle contraction','Hydrolysis of ATP','Enzymes themselves'],'ADP + Pᵢ → ATP.',11],
 ['Hydrolysis of sucrose would take ~1000 years without help. Cells do it quickly because of…',['Enzymes','Higher entropy','ATP synthesis','Osmosis'],'Enzymes speed up reactions.',12],
 ['Enzymes speed up reactions by…',['Lowering the activation energy','Raising the activation energy','Changing ΔG','Adding energy to the reaction'],'They don\'t change whether a reaction is spontaneous.',12],
 ['Which is TRUE about enzymes?',['They are proteins that are not consumed by the reaction','They are used up after one reaction','They are carbohydrates','They only break molecules down'],'Names often end in -ase.',13],
 ['The region of an enzyme where the substrate binds is the…',['Active site','Allosteric site','Cofactor','Product site'],'Its shape fits the substrate.',13],
 ['Induced fit means…',['The enzyme changes the shape of its active site to bind the substrate better','The substrate changes into the enzyme','The enzyme is destroyed','The substrate fits any enzyme'],'Forms the enzyme-substrate complex.',14],
 ['Substrates are held in the active site by…',['Weak interactions','Permanent covalent bonds','Peptide bonds','Ionic crystals'],'Then they are converted to products.',14],
 ['Enzymes can help…',['Both break down (catabolism) and build (anabolism) molecules','Only break down molecules','Only build molecules','Neither'],'They work in both kinds of pathways.',15],
 ['Why does enzyme activity increase with temperature at first?',['Molecules move faster and collide more often','The enzyme gets bigger','ATP is made','The active site disappears'],'Up to the optimal temperature.',16],
 ['What happens to an enzyme far above its optimal temperature?',['It denatures: its shape changes and it stops working','It works faster forever','It becomes a substrate','It turns into ATP'],'Change in shape = change in function.',16],
 ['A pH outside an enzyme\'s optimal range can…',['Break hydrogen bonds in the enzyme, changing its shape','Make the enzyme work better','Add more active sites','Increase substrate concentration'],'Each enzyme has an optimal pH.',16],
 ['Cofactors are…',['Non-protein molecules that assist enzyme function','Enzymes that break down proteins','Inhibitors','Substrates'],'Inorganic cofactors are metals.',17],
 ['A coenzyme is…',['An organic cofactor, like a vitamin','A metal ion','A competitive inhibitor','A type of substrate'],'Coenzymes help enzymes work.',17],
 ['A holoenzyme is…',['An enzyme with its cofactor attached','An enzyme with no active site','A denatured enzyme','A substrate bound to an inhibitor'],'Cofactor + enzyme.',17],
 ['A competitive inhibitor…',['Binds the active site and blocks the substrate','Binds the allosteric site','Speeds up the reaction','Is always permanent'],'It competes with the substrate.',18],
 ['How can competitive inhibition be reversed?',['By increasing the substrate concentration','By adding more inhibitor','By lowering the temperature to 0 °C','It can never be reversed'],'More substrate outcompetes the inhibitor.',18],
 ['Permanent (irreversible) inhibitors usually bind with…',['Covalent bonds (e.g. toxins and poisons)','Weak interactions','Hydrogen bonds only','No bonds'],'Reversible inhibitors use weak interactions.',18],
 ['A noncompetitive inhibitor…',['Binds the allosteric site and changes the shape of the active site','Binds the active site','Is the same shape as the substrate','Can be overcome by adding substrate'],'A type of allosteric inhibition.',19],
 ['Adding lots of substrate does NOT restore activity when an inhibitor is…',['Noncompetitive','Competitive','Absent','A cofactor'],'The active site is already the wrong shape.',19],
 ['An allosteric activator…',['Stabilizes the active form so the active sites stay open','Closes the active sites','Is a competitive inhibitor','Denatures the enzyme'],'An allosteric inhibitor stabilizes the inactive form.',20],
 ['Cells regulate metabolic pathways by…',['Controlling where and when enzymes are active, or switching enzyme genes on/off','Never changing enzyme activity','Making all enzymes permanent','Removing all substrates'],'Plus allosteric regulation.',20],
 ['Cooperativity occurs when…',['Substrate binding at one active site stabilizes the active form of the other sites','An inhibitor binds the active site','Two enzymes join permanently','A cofactor leaves the enzyme'],'It is a form of allosteric regulation.',21],
 ['In feedback inhibition…',['The end product of a pathway inhibits an early enzyme in the pathway','The substrate activates the last enzyme','The first product speeds up the pathway','Enzymes are destroyed'],'The product binds the allosteric site of enzyme 1.',22],
 ['Why is feedback inhibition useful to a cell?',['It stops the cell from wasting resources making product it doesn\'t need','It makes the cell produce unlimited product','It permanently shuts down enzymes','It increases entropy'],'The pathway continues once the product is used up.',22]
];
const FRQS=[
 {title:'Practice FRQ #1: Temperature and enzymes',prompt:'A researcher measures the rate of an enzyme-catalyzed reaction from 10 °C to 70 °C. The rate increases from 10 °C to 40 °C, peaks at 40 °C, and drops sharply above 45 °C, reaching zero at 60 °C.',
  parts:[['a','Identify the optimal temperature and explain why the rate increases from 10 °C to 40 °C.','<b>40 °C.</b> As temperature increases, molecules move faster, so <b>substrate and enzyme collide more often</b>, increasing the reaction rate.'],
   ['b','Explain why the rate drops to zero at 60 °C.','High temperatures break the weak bonds (like <b>hydrogen bonds</b>) holding the enzyme\'s shape, so the enzyme <b>denatures</b>. The <b>active site changes shape</b> and the substrate can no longer bind: a change in shape = a change in function.'],
   ['c','Predict how the results would change if the experiment were repeated at a pH far outside the enzyme\'s optimal range.','The rate would be <b>lower at every temperature</b>. Outside the optimal pH, hydrogen bonds in the enzyme break and its <b>shape changes</b>, so fewer enzyme molecules can bind substrate.']]},
 {title:'Practice FRQ #2: Inhibitors',prompt:'Two molecules, X and Y, each reduce the activity of an enzyme. Adding more substrate restores the enzyme\'s activity when X is present, but not when Y is present.',
  parts:[['a','Identify the type of inhibitor X is, and explain your reasoning.','X is a <b>competitive inhibitor</b>. It binds the <b>active site</b> and blocks the substrate; adding more substrate lets the substrate <b>outcompete</b> X, so inhibition is reversed.'],
   ['b','Identify the type of inhibitor Y is, and describe how it reduces enzyme activity.','Y is a <b>noncompetitive inhibitor</b>. It binds the <b>allosteric site</b> (not the active site), causing a <b>conformational change</b> in the active site so the substrate can\'t bind, no matter how much substrate is added.'],
   ['c','The enzyme is the first enzyme in a pathway whose final product is P. Describe how P could regulate the pathway through feedback inhibition.','When P builds up, it binds the <b>allosteric site of the first enzyme</b>, inactivating it and <b>shutting down</b> the pathway. When the cell uses up P, P is released, the enzyme becomes active, and the pathway <b>continues</b>. This avoids wasting energy and resources.']]},
 {title:'Practice FRQ #3: Energy and ATP',prompt:'A cell uses ATP to power a sodium-potassium pump, and regenerates ATP during cellular respiration.',
  parts:[['a','Classify ATP hydrolysis and cellular respiration as exergonic or endergonic, and identify the sign of ΔG for each.','Both are <b>exergonic</b>: they release free energy, so <b>ΔG &lt; 0</b>. (Regenerating ATP from ADP + Pᵢ is endergonic, ΔG &gt; 0.)'],
   ['b','Explain how ATP couples an exergonic reaction to an endergonic reaction to power the pump.','ATP hydrolysis (exergonic) releases energy; the released phosphate is transferred to the pump (<b>phosphorylation</b>), changing its shape so it can move ions <b>against their gradients</b> (endergonic). The exergonic process <b>drives</b> the endergonic one.'],
   ['c','Use the second law of thermodynamics to explain why some energy from respiration is lost as heat.','Every energy transformation <b>increases the entropy</b> of the universe; some energy becomes <b>unusable</b> and is released as <b>heat</b>, so not all of the energy in glucose ends up in ATP.']]}
];
//@@INIT
  build('meta',buildMeta);build('thermo',buildThermo);build('atp',buildATP);build('enzyme',buildEnzyme);build('cond',buildCond);build('inhib',buildInhib);
  build('together',()=>buildTogether(false));build('finale',()=>buildTogether(true));
