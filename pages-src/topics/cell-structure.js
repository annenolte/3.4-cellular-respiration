//@@TITLE
Pip's Cell Structure Deep Dive
//@@CSS
.c-pro{background:#2f8fff}.c-euk{background:#8a4dff}.c-endo{background:#ff6fae}.c-en{background:#ff9f1c;color:#3a2400}.c-cyt{background:#2fa36b}.c-pl{background:#2fa34a}.c-an{background:#d6336c}
//@@FINAL
    <div class="col lr"><h3>① Cells</h3><p class="where">📍 Topic 2.1</p><p>All cells: plasma membrane, cytosol, chromosomes, ribosomes. <b>Prokaryotes</b> (nucleoid) vs <b>eukaryotes</b> (nucleus + organelles).</p></div>
    <div class="col cc"><h3>② Endomembrane system</h3><p class="where">📍 nucleus → ER → Golgi</p><p>Rough ER makes proteins, smooth ER makes lipids & detoxifies; Golgi modifies, sorts, tags; lysosomes & vacuoles.</p></div>
    <div class="col ox"><h3>③ Energy organelles</h3><p class="where">📍 Topic 2.11 · endosymbiosis</p><p><b>Mitochondria</b> (respiration, cristae, matrix) and <b>chloroplasts</b> (photosynthesis, grana, stroma).</p></div>
    <div class="col fe"><h3>④ Cytoskeleton</h3><p class="where">📍 Topic 2.10 · compartments</p><p>Microtubules (tubulin), microfilaments (actin), intermediate filaments. Compartments keep reactions apart.</p></div>
//@@H1
PIP'S <span>CELL STRUCTURE</span> DEEP DIVE
//@@INTRO
Everything from Unit 2, Topics 2.1, 2.9 &amp; 2.10 (plus the endosymbiont theory): prokaryotes vs eukaryotes, a tour of every organelle, compartmentalization, and the cytoskeleton!
//@@HINT
about 9½ min · 🔊 sound on · Space = play/pause · N/P = next/prev chapter · ←/→ = skip 5s · C = chapters · I = notes · Q = quiz
//@@CONTENT
const TOTAL=558;
const PARTS={1:['Part 1 · Cells & organelles','#bfe9ff'],2:['Part 2 · Endomembrane system','#ffd0e6'],3:['Part 3 · Energy organelles','#ffe0b0'],4:['Part 4 · Cytoskeleton','#bff0d8'],5:['Wrap-up','#e3d4ff']};
const CHAPTERS=[
  {t:0,  p:1,name:'What every cell has'},
  {t:30, p:1,name:'Prokaryotes vs eukaryotes'},
  {t:58, p:1,name:'Organelles'},
  {t:80, p:1,name:'Compartmentalization'},
  {t:104,p:1,name:'Plant vs animal cells'},
  {t:128,p:2,name:'The nucleus'},
  {t:152,p:2,name:'Nucleolus & ribosome subunits'},
  {t:176,p:2,name:'Ribosomes'},
  {t:202,p:2,name:'Endoplasmic reticulum'},
  {t:230,p:2,name:'Golgi complex'},
  {t:260,p:2,name:'Lysosomes & peroxisomes'},
  {t:286,p:2,name:'Vacuoles'},
  {t:310,p:3,name:'Endosymbiont theory'},
  {t:338,p:3,name:'Mitochondria: structure'},
  {t:364,p:3,name:'Matrix & metabolic activity'},
  {t:388,p:3,name:'Chloroplasts'},
  {t:416,p:4,name:'The cytoskeleton'},
  {t:438,p:4,name:'Microtubules'},
  {t:462,p:4,name:'Microfilaments'},
  {t:484,p:4,name:'Intermediate filaments'},
  {t:504,p:5,name:'Putting it all together'},
  {t:532,p:5,name:'Recap'}
];
const CAPS=[
  [0.5,6,"Hiya, it's Pip! 🌱 Welcome to UNIT 2: CELL STRUCTURE AND FUNCTION!"],
  [6,12,"CELLS are the basic structural and functional units of every organism."],
  [12,18,"ALL cells share four things. ① A PLASMA MEMBRANE around the outside…"],
  [18,24,"② CYTOSOL, the fluid inside. ③ CHROMOSOMES that carry the genes…"],
  [24,30,"…and ④ RIBOSOMES that make proteins. Every cell, no exceptions!"],
  [30.8,36,"There are two types of cells: PROKARYOTES and EUKARYOTES."],
  [36,42,"PROKARYOTES are domains BACTERIA and ARCHAEA. Their DNA is in the NUCLEOID region, not a nucleus."],
  [42,48,"They're generally SMALLER than eukaryotes."],
  [48,53,"EUKARYOTES are protists, fungi, animals and plants. Their DNA is inside a NUCLEUS…"],
  [53,58,"…and they contain MEMBRANE-BOUND ORGANELLES! 🏠"],
  [58.8,64,"ORGANELLES are membrane-bound structures in eukaryotes. Let's tour an animal cell!"],
  [64,70,"ENDOMEMBRANE organelles: nuclear envelope, ER, Golgi, lysosomes, vesicles/vacuoles, and the plasma membrane."],
  [70,75,"ENERGY organelles: MITOCHONDRIA and CHLOROPLASTS. ⚡"],
  [75,80,"Each one has its own job, like rooms in a house."],
  [80.8,86,"Why so many compartments? COMPARTMENTALIZATION! (Topic 2.10)"],
  [86,92,"Organelles let different metabolic reactions happen in DIFFERENT LOCATIONS."],
  [92,98,"Folded membranes INCREASE SURFACE AREA for reactions to occur, like the folds in this mitochondrion."],
  [98,104,"And separate rooms PREVENT INTERFERING reactions from happening in the same place. 🚧"],
  [104.8,110,"Plant and animal cells each have some UNIQUE parts."],
  [110,116,"Only PLANTS: CHLOROPLASTS, a CENTRAL VACUOLE, a CELL WALL and PLASMODESMATA. 🌿"],
  [116,122,"Only ANIMALS: LYSOSOMES, CENTROSOMES and FLAGELLA. 🐾"],
  [122,128,"Now let's zoom in on each organelle, starting with the endomembrane system!"],
  [128.8,134,"The NUCLEUS contains the CHROMOSOMES: the cell's genetic information. 🧬"],
  [134,140,"It's enclosed by the NUCLEAR ENVELOPE, a DOUBLE membrane."],
  [140,146,"The envelope has PORES that regulate the entry and exit of materials."],
  [146,152,"Guarded doors for the cell's control center! 🚪"],
  [152.8,158,"Inside is the NUCLEOLUS, a dense region where RIBOSOMAL RNA (rRNA) is synthesized."],
  [158,164,"rRNA combines with proteins to form the LARGE and SMALL subunits of ribosomes."],
  [164,170,"The subunits exit through the NUCLEAR PORES and assemble into RIBOSOMES."],
  [170,176,"Ribosomes TRANSLATE the message on mRNA into the PRIMARY STRUCTURE of a polypeptide!"],
  [176.8,182,"RIBOSOMES are made of ribosomal RNA and protein. Their job: SYNTHESIZE PROTEINS."],
  [182,188,"FREE ribosomes float in the CYTOSOL. Their proteins generally work in the cytosol, like enzymes."],
  [188,195,"BOUND ribosomes sit on the ER or nuclear envelope. Their proteins can be SECRETED from the cell…"],
  [195,202,"…leaving in TRANSPORT VESICLES. 📦"],
  [202.8,208,"The ENDOPLASMIC RETICULUM (ER): a network of membranous sacs and tubes."],
  [208,214,"It SYNTHESIZES MEMBRANES, and keeps proteins made in the rough ER separate from those of free ribosomes."],
  [214,220,"ROUGH ER is studded with ribosomes bound to its membrane."],
  [220,226,"SMOOTH ER has NO ribosomes. It synthesizes LIPIDS, metabolizes CARBOHYDRATES and DETOXIFIES the cell."],
  [226,230,"Next stop: the Golgi! 📦"],
  [230.8,236,"The GOLGI COMPLEX: flattened membranous sacs called CISTERNAE. Each cisterna is separate."],
  [236,242,"It has DIRECTIONALITY! The CIS face receives vesicles from the ER…"],
  [242,248,"…and the TRANS face sends vesicles out to other locations, or to the plasma membrane for secretion."],
  [248,254,"In between, the Golgi MODIFIES materials, SORTS them and adds MOLECULAR TAGS. 🏷️"],
  [254,260,"It packages them into new vesicles that leave by EXOCYTOSIS, and makes sure proteins are folded and modified correctly."],
  [260.8,266,"LYSOSOMES: membranous sacs of HYDROLYTIC ENZYMES. They hydrolyze macromolecules in animal cells."],
  [266,272,"AUTOPHAGY: a lysosome recycles the cell's own organic materials, like this worn-out mitochondrion. ♻️"],
  [272,278,"That lets the cell RENEW itself!"],
  [278,286,"PEROXISOMES are similar: their reactions produce H₂O₂, then their enzymes break the H₂O₂ down to water."],
  [286.8,292,"VACUOLES are large vesicles that stem from the ER and Golgi. They're selective in transport."],
  [292,298,"FOOD VACUOLES form by PHAGOCYTOSIS (cell eating), then are digested by lysosomes. 🍽️"],
  [298,304,"CONTRACTILE VACUOLES maintain water levels by pumping extra water out. 💦"],
  [304,310,"The CENTRAL VACUOLE in plants holds inorganic ions and water, and is important for TURGOR PRESSURE."],
  [310.8,316,"The energy organelles have a wild origin story: the ENDOSYMBIONT THEORY! (Topic 2.11)"],
  [316,322,"An early eukaryotic cell ENGULFED a prokaryotic cell…"],
  [322,328,"…which became an ENDOSYMBIONT: a cell that lives inside another cell. Together they became one organism!"],
  [328,338,"Evidence: mitochondria and chloroplasts have DOUBLE MEMBRANES, their own RIBOSOMES and CIRCULAR DNA, and can function on their own."],
  [338.8,344,"MITOCHONDRIA: the site of CELLULAR RESPIRATION. ⚡"],
  [344,350,"The OUTER membrane is smooth. The INNER membrane has folds called CRISTAE."],
  [350,357,"The folds divide the inside into two compartments and INCREASE the SURFACE AREA."],
  [357,364,"The INTERMEMBRANE SPACE is the space between the inner and outer membranes."],
  [364.8,370,"The MITOCHONDRIAL MATRIX is enclosed by the inner membrane. It's where the KREBS CYCLE happens."],
  [370,376,"It contains the enzymes that catalyze respiration and make ATP, plus mitochondrial DNA and ribosomes."],
  [376,382,"The NUMBER of mitochondria in a cell matches its METABOLIC ACTIVITY."],
  [382,388,"Cells that move or contract, like muscle cells, are packed with mitochondria! 💪"],
  [388.8,394,"CHLOROPLASTS: specialized organelles in photosynthetic organisms, the site of PHOTOSYNTHESIS. 🌿"],
  [394,400,"They contain the green pigment CHLOROPHYLL, inside a double membrane."],
  [400,406,"THYLAKOIDS are membranous sacs stacked into GRANA. The light-dependent reactions happen there."],
  [406,416,"The STROMA is the fluid around the thylakoids: home of the CALVIN CYCLE, with chloroplast DNA, ribosomes and enzymes."],
  [416.8,422,"The CYTOSKELETON: a network of fibers throughout the cytoplasm. 🕸️"],
  [422,428,"It gives STRUCTURAL and MECHANICAL SUPPORT (especially in animal cells) and ANCHORS organelles."],
  [428,433,"It moves vesicles, organelles or the whole cell when it interacts with MOTOR PROTEINS."],
  [433,438,"Three kinds of fibers: MICROTUBULES, MICROFILAMENTS and INTERMEDIATE FILAMENTS."],
  [438.8,444,"MICROTUBULES: hollow rods made of the protein TUBULIN. They grow from the CENTROSOME."],
  [444,450,"They're TRACKS: motor proteins walk vesicles and organelles along them! 🚂"],
  [450,456,"They help separate CHROMOSOMES during cell division…"],
  [456,462,"…and make the cell move: CILIA and FLAGELLA are built from microtubules."],
  [462.8,468,"MICROFILAMENTS: thin solid rods made of the protein ACTIN."],
  [468,474,"They maintain CELL SHAPE and bear TENSION."],
  [474,479,"ACTIN works with MYOSIN to cause MUSCLE CONTRACTION and cell motility. 💪"],
  [479,484,"They also form the CONTRACTILE RING of the cleavage furrow that divides animal cells."],
  [484.8,490,"INTERMEDIATE FILAMENTS: fibrous proteins made of varying subunits, twisted like rope. 🪢"],
  [490,496,"They're PERMANENT structures: not assembled and broken down as fast as the other two."],
  [496,504,"They maintain cell shape, anchor the nucleus and organelles, and form the NUCLEAR LAMINA that lines the nuclear envelope."],
  [504.8,510,"Let's put it ALL together and follow a protein that gets SECRETED! 📦"],
  [510,516,"Genes in the NUCLEUS → a ribosome on the ROUGH ER builds the polypeptide…"],
  [516,522,"→ a transport VESICLE carries it to the GOLGI, which modifies, sorts and tags it…"],
  [522,532,"→ a new vesicle rides the CYTOSKELETON to the PLASMA MEMBRANE and releases it by EXOCYTOSIS! 🎉"],
  [532.8,538.5,"You did it! 🎉 Prokaryotes vs eukaryotes, and organelles that compartmentalize the cell."],
  [538.5,545,"The endomembrane system, energy organelles from endosymbiosis, and a cytoskeleton holding it together!"],
  [545,556,"Now hit REVIEW QUIZ! Label the diagram, try practice questions, and tackle the practice FRQs. 📝"]
];
const ch=(c,txt,sub)=>`<span class="chip ${c}">${txt}${sub?`<i>${sub}</i>`:''}</span>`;
const op=x=>`<span class="op">${x}</span>`;
const pkTable=`<table class="cmp sum"><tr><td></td><th style="background:#2f8fff">Prokaryotes</th><th style="background:#8a4dff">Eukaryotes</th></tr>
<tr><td>Who</td><td>Bacteria, Archaea</td><td>protists, fungi, animals, plants</td></tr><tr><td>DNA</td><td>nucleoid region</td><td>nucleus</td></tr>
<tr><td>Organelles</td><td>no membrane-bound organelles</td><td>membrane-bound organelles</td></tr><tr><td>Size</td><td>generally smaller</td><td>generally larger</td></tr></table>`;
const paTable=`<table class="cmp sum"><tr><td></td><th style="background:#2fa34a">Only in plants</th><th style="background:#d6336c">Only in animals</th></tr>
<tr><td>Parts</td><td>chloroplasts, central vacuole, cell wall, plasmodesmata</td><td>lysosomes, centrosomes, flagella</td></tr></table>`;
const cytoTable=`<table class="cmp sum"><tr><td></td><th style="background:#2f8fff">Microtubules</th><th style="background:#ff6fae">Microfilaments</th><th style="background:#9b6bff">Intermediate filaments</th></tr>
<tr><td>Made of</td><td>tubulin (hollow rods)</td><td>actin (thin solid rods)</td><td>varying fibrous subunits</td></tr>
<tr><td>Jobs</td><td>tracks for motor proteins, separate chromosomes, cilia & flagella</td><td>cell shape, tension, muscle contraction (with myosin), cleavage furrow</td><td>cell shape, anchor nucleus & organelles, nuclear lamina</td></tr></table>`;
const INFO=[
 `<h2>What every cell has</h2><div class="where">📍 Topic 2.1</div><ul>
  <li><b>Cells:</b> the basic structural and functional units of every organism.</li>
  <li>All cells are bound by a <b>plasma membrane</b>, and contain <b>cytosol</b>, <b>chromosomes</b> and <b>ribosomes</b>.</li></ul>`,
 `<h2>Prokaryotes vs eukaryotes</h2><div class="where">📍 two types of cells</div>${pkTable}`,
 `<h2>Organelles</h2><div class="where">📍 membrane-bound structures in eukaryotes</div><ul>
  <li><b>Endomembrane organelles:</b> nuclear envelope, endoplasmic reticulum, Golgi complex, lysosomes, vesicles/vacuoles, plasma membrane.</li>
  <li><b>Energy organelles:</b> mitochondria, chloroplasts.</li></ul>`,
 `<h2>Compartmentalization</h2><div class="where">📍 Topic 2.10</div><ul>
  <li>Organelles let <b>different metabolic reactions</b> occur in <b>different locations</b>.</li>
  <li>Increases <b>surface area</b> for reactions to occur.</li>
  <li>Prevents <b>interfering reactions</b> from occurring in the same location.</li></ul>`,
 `<h2>Plant vs animal cells</h2><div class="where">📍 unique cell components</div>${paTable}`,
 `<h2>The nucleus</h2><div class="where">📍 endomembrane system</div><ul>
  <li>Contains <b>chromosomes</b> (genetic information).</li>
  <li>Enclosed by the <b>nuclear envelope</b>: a <b>double membrane</b> with <b>pores</b>.</li>
  <li>Pores regulate the entry and exit of materials.</li></ul>`,
 `<h2>Nucleolus & ribosome subunits</h2><div class="where">📍 inside the nucleus</div><ul>
  <li><b>Nucleolus:</b> dense region where <b>ribosomal RNA (rRNA)</b> is synthesized.</li>
  <li>rRNA + proteins → <b>large and small subunits</b> of ribosomes.</li>
  <li>Subunits exit via <b>nuclear pores</b> and assemble into ribosomes.</li>
  <li>Ribosomes <b>translate</b> messages on mRNA into the <b>primary structure</b> of polypeptides.</li></ul>`,
 `<h2>Ribosomes</h2><div class="where">📍 protein factories</div><ul>
  <li>Made of <b>ribosomal RNA and protein</b>; function: <b>synthesize proteins</b>.</li>
  <li><b>Free</b> (in the cytosol): proteins generally function in the cytosol (e.g. enzymes).</li>
  <li><b>Bound</b> (to the ER or nuclear envelope): proteins can be <b>secreted</b> from the cell, leaving via <b>transport vesicles</b>.</li></ul>`,
 `<h2>Endoplasmic reticulum</h2><div class="where">📍 network of membranous sacs & tubes</div><ul>
  <li>Synthesizes <b>membranes</b>; compartmentalizes proteins made in the rough ER away from those of free ribosomes.</li>
  <li><b>Rough ER:</b> ribosomes bound to the ER membrane.</li>
  <li><b>Smooth ER:</b> no ribosomes; synthesizes <b>lipids</b>, metabolizes <b>carbohydrates</b>, <b>detoxifies</b> the cell.</li></ul>`,
 `<h2>Golgi complex</h2><div class="where">📍 shipping & receiving</div><ul>
  <li>Flattened membranous sacs: <b>cisternae</b> (not connected to each other).</li>
  <li><b>Cis face</b> receives vesicles from the ER. <b>Trans face</b> sends vesicles out into the cytosol or to the plasma membrane for secretion.</li>
  <li>Function: receives, <b>modifies</b>, <b>sorts</b>, adds <b>molecular tags</b>, packages into new vesicles (exocytosis); ensures proteins are folded/modified correctly.</li></ul>`,
 `<h2>Lysosomes & peroxisomes</h2><div class="where">📍 recycling centers</div><ul>
  <li><b>Lysosome:</b> membranous sac with <b>hydrolytic enzymes</b>; hydrolyzes macromolecules in animal cells.</li>
  <li><b>Autophagy:</b> lysosomes recycle the cell's own organic materials → the cell renews itself.</li>
  <li><b>Peroxisomes:</b> membrane-bound metabolic compartments; reactions produce <b>H₂O₂</b>, which their enzymes break down to <b>water</b>.</li></ul>`,
 `<h2>Vacuoles</h2><div class="where">📍 large vesicles from ER & Golgi</div><ul>
  <li><b>Food vacuole:</b> forms via <b>phagocytosis</b>; digested by lysosomes.</li>
  <li><b>Contractile vacuole:</b> maintains water levels in cells.</li>
  <li><b>Central vacuole</b> (plants): inorganic ions and water; important for <b>turgor pressure</b>.</li></ul>`,
 `<h2>Endosymbiont theory</h2><div class="where">📍 Topic 2.11</div><ul>
  <li>Explains why mitochondria and chloroplasts resemble <b>prokaryotes</b>.</li>
  <li>An early eukaryotic cell <b>engulfed</b> a prokaryotic cell, which became an <b>endosymbiont</b> (a cell living in another cell) → one functional organism.</li>
  <li><b>Evidence:</b> double membrane, ribosomes, circular DNA, capable of functioning on their own.</li></ul>`,
 `<h2>Mitochondria: structure</h2><div class="where">📍 site of cellular respiration</div><ul>
  <li><b>Outer membrane:</b> smooth.</li>
  <li><b>Inner membrane:</b> folds called <b>cristae</b>; divides the mitochondrion into two compartments and increases surface area.</li>
  <li><b>Intermembrane space:</b> between the inner and outer membranes.</li></ul>`,
 `<h2>Matrix & metabolic activity</h2><div class="where">📍 inside the inner membrane</div><ul>
  <li><b>Mitochondrial matrix:</b> location of the <b>Krebs cycle</b>.</li>
  <li>Contains enzymes that catalyze respiration and produce ATP, <b>mitochondrial DNA</b>, <b>ribosomes</b>.</li>
  <li>Number of mitochondria correlates with <b>metabolic activity</b>: cells that move/contract have more.</li></ul>`,
 `<h2>Chloroplasts</h2><div class="where">📍 site of photosynthesis</div><ul>
  <li>Specialized organelles in photosynthetic organisms; contain <b>chlorophyll</b>.</li>
  <li><b>Thylakoids:</b> membranous sacs stacked into <b>grana</b>; light-dependent reactions occur here.</li>
  <li><b>Stroma:</b> fluid around the thylakoids; location of the <b>Calvin cycle</b>; contains chloroplast DNA, ribosomes, enzymes.</li></ul>`,
 `<h2>The cytoskeleton</h2><div class="where">📍 fibers throughout the cytoplasm</div><ul>
  <li>Structural support (especially animal cells) and mechanical support; <b>anchors organelles</b>.</li>
  <li>Moves vesicles, organelles and/or the whole cell when it interacts with <b>motor proteins</b>.</li>
  <li>Fibers: <b>microtubules, microfilaments, intermediate filaments</b>.</li></ul>`,
 `<h2>Microtubules</h2><div class="where">📍 hollow rods of tubulin</div><ul>
  <li>Grow from the <b>centrosome</b>.</li>
  <li><b>Tracks</b> for organelles moved by motor proteins.</li>
  <li>Separate <b>chromosomes</b> during cell division.</li>
  <li>Cell motility: <b>cilia and flagella</b>.</li></ul>`,
 `<h2>Microfilaments</h2><div class="where">📍 thin solid rods of actin</div><ul>
  <li>Maintain <b>cell shape</b>; bear <b>tension</b>.</li>
  <li>Muscle contraction & cell motility: <b>actin + myosin</b>.</li>
  <li>Division of animal cells: <b>contractile ring</b> of the cleavage furrow.</li></ul>`,
 `<h2>Intermediate filaments</h2><div class="where">📍 fibrous proteins</div><ul>
  <li>Made of varying subunits; <b>permanent</b> structural elements (not assembled/broken down as fast).</li>
  <li>Maintain cell shape; <b>anchor nucleus and organelles</b>.</li>
  <li>Form the <b>nuclear lamina</b>, which lines the nuclear envelope.</li></ul>${cytoTable}`,
 `<h2>Putting it all together</h2><div class="where">📍 the secretory pathway</div><ul>
  <li>Nucleus (genes) → ribosome on rough ER → transport vesicle → Golgi (modify, sort, tag) → vesicle along the cytoskeleton → plasma membrane → exocytosis.</li></ul>${pkTable}`,
 `<h2>Recap</h2><ul><li><b>All cells:</b> membrane, cytosol, chromosomes, ribosomes</li><li><b>Prokaryote</b> (nucleoid) vs <b>eukaryote</b> (nucleus, organelles)</li><li><b>Endomembrane:</b> nucleus, ER, Golgi, lysosomes, vacuoles</li><li><b>Energy:</b> mitochondria & chloroplasts (endosymbiosis)</li><li><b>Cytoskeleton:</b> microtubules, microfilaments, intermediate filaments</li></ul>
  <div class="quiz"><b>Next:</b> press 📝 to label the diagram, try practice questions, and practice the FRQs!</div>`
];
const CARDS=[
  {a:24.4,b:30,html:`<div class="pixhead">EVERY CELL HAS…</div><div class="row">${ch('c-endo','plasma membrane')}${ch('c-pro','cytosol')}${ch('c-euk','chromosomes')}${ch('c-en','ribosomes')}</div>`},
  {a:53.4,b:58,html:`<div class="pixhead">TWO TYPES OF CELLS</div>${pkTable}`},
  {a:98.4,b:104,html:`<div class="pixhead">COMPARTMENTALIZATION</div><div class="row">${ch('c-pro','different reactions','different places')}${ch('c-en','more surface area','folded membranes')}${ch('c-endo','no interference','reactions kept apart')}</div>`},
  {a:122.4,b:128,html:`<div class="pixhead">PLANT VS ANIMAL</div>${paTable}`},
  {a:195.4,b:202,html:`<div class="pixhead">WHERE IS THE RIBOSOME?</div><div class="oil"><div class="r"><big>FREE</big>in the cytosol → proteins used in the cytosol (enzymes)</div><div class="o"><big>BOUND</big>on ER / nuclear envelope → proteins can be secreted</div></div>`},
  {a:254.4,b:260,html:`<div class="pixhead">GOLGI COMPLEX</div><div class="row">${ch('c-pro','CIS face','receives from ER')}${op('→')}${ch('c-endo','modify · sort · tag')}${op('→')}${ch('c-an','TRANS face','ships out')}</div>`},
  {a:330.4,b:338,html:`<div class="pixhead">EVIDENCE FOR ENDOSYMBIOSIS</div><div class="row">${ch('c-en','double membrane')}${ch('c-euk','own ribosomes')}${ch('c-pro','circular DNA')}${ch('c-pl','can function alone')}</div>`},
  {a:408.4,b:416,html:`<div class="pixhead">ENERGY ORGANELLES</div><div class="oil"><div class="o"><big>MITOCHONDRIA</big>cristae · intermembrane space · matrix (Krebs cycle)</div><div class="r"><big>CHLOROPLASTS</big>thylakoids → grana (light rxns) · stroma (Calvin cycle)</div></div>`},
  {a:496.4,b:504,html:`<div class="pixhead">THE CYTOSKELETON</div>${cytoTable}`},
  {a:524.4,b:532,html:`<div class="pixhead">THE SECRETORY PATHWAY</div><div class="row">${ch('c-euk','nucleus')}${op('→')}${ch('c-en','rough ER')}${op('→')}${ch('c-pro','vesicle')}${op('→')}${ch('c-endo','Golgi')}${op('→')}${ch('c-pro','vesicle')}${op('→')}${ch('c-an','exocytosis')}</div>`}
];
//@@SCENES
const eyeC=[];
/* ---------- organelle models ---------- */
function backShell(r,col,o={}){const m=new THREE.Mesh(new THREE.SphereGeometry(r,48,32,Math.PI,Math.PI),toon(col,{side:THREE.DoubleSide,transparent:o.op!=null,opacity:o.op??1}));return m;}
function rim(r,col,t=0.18){const m=new THREE.Mesh(new THREE.TorusGeometry(r,t,8,72),toon(col));return m;}
function ribo(s=1,col='#5a3a9a'){const g=new THREE.Group();g.add(lobe(0,0,0,0.3*s,0.24*s,0.26*s,col));g.add(lobe(0.05*s,0.27*s,0,0.22*s,0.15*s,0.2*s,'#8a6ad0'));return g;}
function riboCloud(n,box,col){const l=[];for(let i=0;i<n;i++)l.push(M4(rr(box[0],box[1]),rr(box[2],box[3]),rr(box[4],box[5]),0.16,0.13,0.14));return instanced(G.sphere,toon(col||'#5a3a9a'),l);}
function rrShape(w,h,r){const s=new THREE.Shape();const x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s;}
function quarterFace(r,a0,bands,place){const f=new THREE.Group();let r0=0;bands.forEach(([r1,col])=>{const m=new THREE.Mesh(new THREE.RingGeometry(r0*r,r1*r,40,1,a0,Math.PI/2),toon(col,{side:THREE.DoubleSide}));f.add(m);r0=r1;});place(f);return f;}
function cisterna(L,D,T,bend,mat){const geo=new THREE.SphereGeometry(1,56,14);const p=geo.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const rim=Math.pow(Math.min(1,Math.hypot(x,z*0.85)),8);
    p.setXYZ(i,x*L,y*T*(1+2.6*rim)+bend*(x*x+0.35*z*z),z*D);}
  geo.computeVertexNormals();return new THREE.Mesh(geo,mat);}
function nucleusM(r,o={}){const g=new THREE.Group();const inner=new THREE.Group();const corner=V3(-1,-1,1).normalize();inner.quaternion.setFromUnitVectors(corner,V3(-0.5,-0.18,0.85).normalize());g.add(inner);
  const shellM=toon(o.col||'#bf9bff');
  inner.add(new THREE.Mesh(new THREE.SphereGeometry(r,48,16,0,Math.PI*2,0,Math.PI/2),shellM));
  inner.add(new THREE.Mesh(new THREE.SphereGeometry(r,48,16,Math.PI/2,Math.PI*1.5,Math.PI/2,Math.PI/2),shellM));
  const bands=[[0.85,'#f3eaff'],[0.885,'#8a5ae0'],[0.94,'#fbf6ff'],[1.0,'#9b6bff']];
  inner.add(quarterFace(r,Math.PI,bands,f=>{}));
  inner.add(quarterFace(r,Math.PI,bands,f=>{f.rotation.y=Math.PI/2;}));
  inner.add(quarterFace(r,Math.PI/2,bands,f=>{f.rotation.x=Math.PI/2;}));
  const pores=[];const nP=o.pores||Math.round(46+r*6);
  for(let i=0;i<nP;i++){const y=1-(i+0.5)/nP*2,rad=Math.sqrt(1-y*y),a=i*2.399963;const d=V3(Math.cos(a)*rad,y,Math.sin(a)*rad);
    if(d.x<0.12&&d.y<0.12&&d.z>-0.12)continue;
    const p=new THREE.Group();p.add(new THREE.Mesh(new THREE.TorusGeometry(0.055*r,0.017*r,6,16),toon('#6a2cff')));const hole=new THREE.Mesh(new THREE.CircleGeometry(0.045*r,12),toon('#3a1580'));hole.position.z=-0.005*r;p.add(hole);
    p.position.copy(d.clone().multiplyScalar(r*1.0));p.quaternion.setFromUnitVectors(V3(0,0,1),d);inner.add(p);pores.push(p);}
  const nuc=new THREE.Group();nuc.add(ball(r*0.3,'#5a2a9a'));const rng0=mulberry(11);for(let i=0;i<22;i++){const d=V3(rng0()-0.5,rng0()-0.5,rng0()-0.5).normalize();const b=ball(r*0.045,i%2?'#7a44c0':'#4a1f86');b.position.copy(d.multiplyScalar(r*0.285));nuc.add(b);}
  nuc.position.copy(corner.clone().multiplyScalar(r*0.12));inner.add(nuc);
  const chrom=toon('#ff6fae');const rng=mulberry(3);const e=0.012*r;
  const maps=[(u,v)=>V3(-u,-v,e),(u,v)=>V3(-e,-u,v),(u,v)=>V3(-u,-e,v)];
  maps.forEach(mp=>{for(let s=0;s<3;s++){const pts=[];let u=r*(0.5+rng()*0.25),v=r*(0.15+rng()*0.6),h=rng()*6.28;for(let i=0;i<30;i++){h+=(rng()-0.5)*1.5;u+=Math.cos(h)*r*0.07;v+=Math.sin(h)*r*0.07;u=Math.max(0.05*r,u);v=Math.max(0.05*r,v);const L=Math.hypot(u,v);if(L>0.8*r){u*=0.8*r/L;v*=0.8*r/L;h+=2;}if(L<0.52*r){u*=0.52*r/L;v*=0.52*r/L;h+=2;}pts.push(mp(u,v));}
    inner.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,false,'centripetal'),160,0.02*r,5),chrom));}});
  const lamina=new THREE.Group();const lamM=toon('#6a2cd0');
  [[Math.PI,f=>{}],[Math.PI,f=>{f.rotation.y=Math.PI/2;}],[Math.PI/2,f=>{f.rotation.x=Math.PI/2;}]].forEach(([a0,pl])=>{const f=new THREE.Group();const pts=[];for(let i=0;i<=28;i++){const a=a0+i/28*Math.PI/2;const rr2=r*(i%2?0.80:0.845);pts.push(V3(Math.cos(a)*rr2,Math.sin(a)*rr2,0.015*r));}
    f.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),120,0.018*r,5),lamM));const arc=[];for(let i=0;i<=20;i++){const a=a0+i/20*Math.PI/2;arc.push(V3(Math.cos(a)*r*0.845,Math.sin(a)*r*0.845,0.015*r));}f.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arc),60,0.022*r,5),lamM));pl(f);lamina.add(f);});
  lamina.visible=!!o.lamina;inner.add(lamina);
  const cutDir=corner.clone().applyQuaternion(inner.quaternion);
  g.userData={pores,nucleolus:nuc.children[0],nucGroup:nuc,r,lamina,inner,cutDir};return g;}
function roughER(R0,n,o={}){const g=new THREE.Group();const arc=o.arc||Math.PI*0.9;const a0=o.rot??-arc/2;const gap=o.gap||0.8;const th=o.th||0.2;const dep=o.depth||1.8;const pts=[];const N=48;
  for(let i=0;i<n;i++){const R=R0+i*gap;const fw=i%2===0;
    for(let k=0;k<=N;k++){const f=fw?k/N:1-k/N;const a=a0+f*arc;const w=R+Math.sin(f*arc*R*1.3+i)*0.1;pts.push(V3(Math.cos(a)*w,Math.sin(a)*w,0));}
    if(i<n-1){const a=fw?a0+arc+gap*0.55/R:a0-gap*0.55/R;pts.push(V3(Math.cos(a)*(R+gap/2),Math.sin(a)*(R+gap/2),0));}}
  const curve=new THREE.CatmullRomCurve3(pts);const sheet=new THREE.Mesh(new THREE.TubeGeometry(curve,n*90,th,10),toon(o.col||'#ff9ec4'));sheet.scale.z=dep/(2*th);g.add(sheet);
  if(!o.smooth){const rb=[];const L=curve.getLength();const steps=Math.floor(L*(o.dens||1.8));const zs=[];for(let z=-dep/2+0.2;z<=dep/2-0.1;z+=0.6)zs.push(z);
    for(let k=0;k<steps;k++){const u=k/steps;const p=curve.getPointAt(u),tg=curve.getTangentAt(u);const nr=V3(-tg.y,tg.x,0);
      [1,-1].forEach(sd=>zs.forEach((z,zi)=>{const j=(zi%2)*0.5/steps;const q=curve.getPointAt(Math.min(1,u+j));rb.push(M4(q.x+nr.x*sd*(th+0.06),q.y+nr.y*sd*(th+0.06),z,0.1,0.085,0.1));}));
      rb.push(M4(p.x+nr.x*0.1*(k%2?1:-1),p.y+nr.y*0.1*(k%2?1:-1),dep/2+0.04,0.1,0.085,0.1));}
    g.add(instanced(G.sphere,toon('#5a3a9a'),rb));}
  g.userData={sheet,curve};return g;}
function smoothER(seed=5,o={}){const g=new THREE.Group();const r=mulberry(seed);const col=toon(o.col||'#ffc0a0');const W=o.W||4.6,H=o.H||3.6;const rad=o.rad||0.14;const nodes=[];
  let tries=0;while(nodes.length<(o.n||17)&&tries<900){tries++;const a=r()*6.283,d=Math.sqrt(r());const p=V3(Math.cos(a)*d*W/2,Math.sin(a)*d*H/2,0);if(nodes.some(q=>q.distanceTo(p)<1.05))continue;p.z=-0.3*p.x*p.x/W+(r()-0.5)*0.7;nodes.push(p);}
  const deg=nodes.map(()=>0);const E=[];const inT=[0];const key=new Set();
  while(inT.length<nodes.length){let best=null;inT.forEach(a=>nodes.forEach((q,b)=>{if(inT.includes(b))return;const d=nodes[a].distanceTo(q);if(!best||d<best[2])best=[a,b,d];}));inT.push(best[1]);E.push(best);}
  const extra=[];nodes.forEach((p,a)=>nodes.forEach((q,b)=>{if(b<=a)return;const d=p.distanceTo(q);if(d<2&&!E.some(e=>(e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a)))extra.push([a,b,d]);}));
  extra.sort(()=>r()-0.5).slice(0,o.loops??Math.round(nodes.length/4)).forEach(e=>E.push(e));
  E.forEach(([i,j])=>{deg[i]++;deg[j]++;const A=nodes[i],B=nodes[j];const mid=A.clone().lerp(B,0.5).add(V3((r()-0.5)*1.0,(r()-0.5)*1.0,(r()-0.5)*0.6));g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(A,mid,B),16,rad*(0.85+r()*0.4),8),col));});
  nodes.forEach((p,i)=>{if(!deg[i])return;const b=ball(rad*1.5,null,col);b.position.copy(p);g.add(b);if(deg[i]===1){const e=ball(rad*1.9,null,col);e.position.copy(p);g.add(e);}});
  return g;}
function golgi(o={}){const g=new THREE.Group();const n=o.n||6;const cols=['#7fb8ff','#a0a8ff','#c0a0ff','#e0a0f0','#ff9ed8','#ff8ac0'];const sacs=[];const dy=0.5;
  for(let i=0;i<n;i++){const L=2.7-i*0.17,bend=0.75+i*0.1;const m=cisterna(L,1.35-i*0.05,0.13,bend,flashMat(cols[i%6]));m.position.y=i*dy;g.add(m);sacs.push(m);
    [-1,1].forEach(sd=>{if((i+(sd>0?1:0))%2)return;const v=ball(0.2,cols[i%6]);v.position.set(sd*(L+0.22),i*dy+bend*0.95+0.05,0.1);g.add(v);});}
  [[-0.9,-0.55,0.5],[0.6,-0.65,-0.3],[-1.9,-0.3,0.2]].forEach(([x,y,z])=>{const v=ball(0.21,cols[0]);v.position.set(x,y,z);g.add(v);});
  const top=(n-1)*dy+0.75+(n-1)*0.1;[[-0.7,top+0.15,0.5],[0.8,top+0.25,-0.2],[1.9,top-0.05,0.3]].forEach(([x,y,z])=>{const v=ball(0.23,cols[5]);v.position.set(x,y,z);g.add(v);});
  g.userData={sacs,cis:V3(0,-0.4,0),trans:V3(0,top+0.4,0)};return g;}
function vesicle(col='#ff9ed8',r=0.42,cargo){const g=new THREE.Group();g.add(new THREE.Mesh(G.sphere,toon(col,{transparent:true,opacity:0.65})));g.children[0].scale.setScalar(r);const rm=new THREE.Mesh(new THREE.TorusGeometry(r,0.05,6,20),toon('#ff6fae'));g.add(rm);
  if(cargo){const c=ball(r*0.45,cargo);g.add(c);}return g;}
function lysosome(r=0.9){const g=new THREE.Group();g.add(new THREE.Mesh(G.sphere,toon('#e2d0ff',{transparent:true,opacity:0.7,depthWrite:false})));g.children[0].scale.setScalar(r);
  g.add(new THREE.Mesh(new THREE.TorusGeometry(r,0.075*r,8,40),toon('#8a4dff')));
  const rng=mulberry(Math.round(r*100));for(let i=0;i<10;i++){const e=new THREE.Group();const c=i%2?'#5a2a9a':'#7a44c0';e.add(lobe(0,0,0,0.13*r,0.1*r,0.1*r,c));e.add(lobe(0.12*r,0.08*r,0,0.08*r,0.07*r,0.07*r,c));
    const d=V3(rng()-0.5,rng()-0.5,(rng()-0.5)*0.6);d.setLength(r*(0.2+rng()*0.48));e.position.copy(d);e.rotation.z=rng()*6;g.add(e);}return g;}
function peroxisome(r=0.8){const g=new THREE.Group();g.add(new THREE.Mesh(G.sphere,toon('#c8f2d8',{transparent:true,opacity:0.7,depthWrite:false})));g.children[0].scale.setScalar(r);
  g.add(new THREE.Mesh(new THREE.TorusGeometry(r,0.075*r,8,40),toon('#2fa36b')));
  const c=new THREE.Mesh(new THREE.OctahedronGeometry(r*0.36),toon('#1f7a4d',{flatShading:true}));c.scale.set(1.3,0.85,0.85);c.rotation.set(0.3,0.5,0.5);g.add(c);
  const rng=mulberry(Math.round(r*77));for(let i=0;i<10;i++){const d=V3(rng()-0.5,rng()-0.5,(rng()-0.5)*0.5);d.setLength(r*(0.45+rng()*0.3));const b=ball(0.06*r,'#2fa36b');b.position.copy(d);g.add(b);}return g;}
function centriole(){const g=new THREE.Group();for(let i=0;i<9;i++){const a=i/9*Math.PI*2;for(let k=0;k<3;k++){const c=new THREE.Mesh(G.cyl,toon(k===0?'#2f8fff':'#7fb8ff'));c.scale.set(0.07,1.3,0.07);const rr2=0.36+k*0.1;c.position.set(Math.cos(a+k*0.18)*rr2,0,Math.sin(a+k*0.18)*rr2);g.add(c);}}return g;}
function centrosome(){const g=new THREE.Group();const a=centriole();g.add(a);const b=centriole();b.rotation.z=Math.PI/2;b.position.set(0.9,0,0);g.add(b);g.add(glow('#9fd8ff',3,0.4));return g;}
function chloroplastM(o={}){const g=new THREE.Group();const L=o.L||4,H=o.H||2,D=o.D||2;const sh=new THREE.Group();g.add(sh);sh.add(backShell(1,'#6cc35a'));sh.add(backShell(0.94,'#d6f5b8'));sh.add(rim(1,'#3d9a3d',0.04));sh.add(rim(0.94,'#5fb84a',0.03));sh.scale.set(L,H,D);
  const k=Math.max(1,L/4);const grana=[];const spots=[[-2.5,-0.25,5],[-1.7,0.35,6],[-0.85,-0.35,7],[0,0.3,6],[0.85,-0.3,7],[1.7,0.35,6],[2.5,-0.2,5]];
  const discM=[toon('#2fa84a'),toon('#46c255')];const edgeM=toon('#1f7a35');
  spots.forEach(([x,y,nd])=>{const st=new THREE.Group();st.position.set(x*L/4,y*H/2,-0.55*D/2);st.scale.setScalar(k);g.add(st);
    for(let i=0;i<nd;i++){const d=new THREE.Mesh(G.cyl,discM[i%2]);d.scale.set(0.36,0.1,0.36);d.position.y=(i-(nd-1)/2)*0.13;st.add(d);const e=new THREE.Mesh(new THREE.TorusGeometry(0.36,0.025,4,20),edgeM);e.rotation.x=Math.PI/2;e.position.y=d.position.y;st.add(e);}
    st.userData.h=nd*0.13;grana.push(st);});
  const lamM=toon('#6cc35a');
  for(let i=0;i<grana.length-1;i++){const a=grana[i],b=grana[i+1];[-0.25,0.25].forEach(off=>{const p=a.position.clone(),q=b.position.clone();p.y+=off*a.userData.h*k;q.y+=-off*b.userData.h*k;const d=q.clone().sub(p);const m=new THREE.Mesh(G.box,lamM);m.scale.set(d.length(),0.05*k,0.45*k);m.position.copy(p).lerp(q,0.5);m.rotation.z=Math.atan2(d.y,d.x);g.add(m);});}
  const dna=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.04,6,20),toon('#9b6bff'));dna.position.set(0.8*L/4,0.6*H/2,-0.9*D/2);g.add(dna);for(let i=0;i<6;i++){const r=ball(0.07,'#4a3a7a');r.position.set(rr(-2.5,2.5)*L/4,rr(-0.8,0.8)*H/2,rr(-1.2,-0.4)*D/2);g.add(r);}
  g.userData={grana,dna:dna.position.clone()};return g;}
function bacterium(){const g=new THREE.Group();const body=new THREE.Mesh(capsuleGeo(1.6,3.6,20),toon('#8fd6ff',{transparent:true,opacity:0.55,depthWrite:false}));body.rotation.z=Math.PI/2;g.add(body);
  const wall=new THREE.Mesh(capsuleGeo(1.75,3.6,20),toon('#2f8fff',{transparent:true,opacity:0.25,depthWrite:false,side:THREE.BackSide}));wall.rotation.z=Math.PI/2;g.add(wall);
  const pts=[];const r=mulberry(9);let p=V3(0,0,0);for(let i=0;i<60;i++){p=p.clone().add(V3((r()-0.5)*0.9,(r()-0.5)*0.6,(r()-0.5)*0.6));p.x=clamp(p.x,-1.8,1.8);p.y=clamp(p.y,-0.7,0.7);p.z=clamp(p.z,-0.7,0.7);pts.push(p);}
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),300,0.06,5),toon('#ff6fae')));
  g.add(riboCloud(30,[-2.8,2.8,-1.1,1.1,-1,1],'#5a3a9a'));
  const fl=[];for(let i=0;i<=40;i++)fl.push(V3(3.4+i*0.15,Math.sin(i*0.6)*0.35,Math.cos(i*0.6)*0.35));const flag=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(fl),80,0.05,5),toon('#2f6fd0'));g.add(flag);
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2;g.add(stick(V3(rr(-2.5,2.5),Math.cos(a)*1.6,Math.sin(a)*1.6),V3(rr(-2.5,2.5)*1.05,Math.cos(a)*2.2,Math.sin(a)*2.2),0.025,'#2f6fd0'));}
  g.userData={flag};return g;}
function microtubule(L,o={}){const n=Math.floor(L/0.16);const A=[],B=[];for(let j=0;j<n;j++)for(let i=0;i<13;i++){const a=i/13*Math.PI*2;const y=j*0.16+i*0.012;(j%2?B:A).push(M4(Math.cos(a)*0.36,y-L/2,Math.sin(a)*0.36,0.1,0.09,0.1));}
  const g=new THREE.Group();g.add(instanced(G.sphere,toon(o.a||'#4f8cff'),A));g.add(instanced(G.sphere,toon(o.b||'#9fd0ff'),B));return g;}
function actin(L){const g=new THREE.Group();const n=Math.floor(L/0.26);const A=[],B=[];for(let i=0;i<n;i++){const y=i*0.26-L/2;const a=i*0.45;A.push(M4(Math.cos(a)*0.13,y,Math.sin(a)*0.13,0.14,0.14,0.14));B.push(M4(Math.cos(a+Math.PI)*0.13,y+0.13,Math.sin(a+Math.PI)*0.13,0.14,0.14,0.14));}
  g.add(instanced(G.sphere,toon('#ff6fae'),A));g.add(instanced(G.sphere,toon('#ff9ec4'),B));return g;}
function ifRope(L,col='#9b6bff'){const g=new THREE.Group();for(let k=0;k<4;k++){const pts=[];for(let i=0;i<=40;i++){const a=i*0.5+k*Math.PI/2;pts.push(V3(Math.cos(a)*0.14,-L/2+i*L/40,Math.sin(a)*0.14));}g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),80,0.08,6),toon(k%2?col:'#c0a0ff')));}return g;}
function miniMito(L=3,R=1){const g=new THREE.Group();g.add(halfCaps(R,L,true,toon('#f6b26b',{side:THREE.DoubleSide})));g.add(halfCaps(R*0.82,L,true,toon('#2fa6d6',{side:THREE.DoubleSide})));
  g.add(new THREE.Mesh(new THREE.TubeGeometry(stadiumCurve(L/2,R*0.98),90,R*0.08,6,true),toon('#ff6a2a')));g.add(new THREE.Mesh(new THREE.TubeGeometry(stadiumCurve(L/2,R*0.82),90,R*0.06,6,true),toon('#ffc94d')));
  const n=Math.max(4,Math.round(L/R*1.9)),cl=R*1.05,cm=toon('#ffc94d');
  for(let i=0;i<n;i++){const x=-L/2-R*0.35+(L+R*0.7)*(i+0.5)/n;const sg=i%2?1:-1;const lim=Math.abs(x)>L/2?Math.sqrt(Math.max(0,(R*0.82)**2-(Math.abs(x)-L/2)**2)):R*0.82;const len=Math.min(cl,lim*1.25);
    const c=new THREE.Mesh(capsuleGeo(R*0.09,len),cm);c.position.set(x,sg*(lim-len/2),-R*0.2);c.scale.z=2.2;g.add(c);}
  return {g};}
function animalCell(o={}){const g=new THREE.Group();const R=o.R||10;const sh=new THREE.Group();g.add(sh);sh.add(backShell(1,'#ffc8dc'));sh.add(backShell(0.97,'#fff0f5'));sh.add(rim(1,'#ff6fae',0.018));sh.add(rim(0.97,'#ffa0c0',0.012));sh.scale.set(R*1.25,R*0.9,R*0.8);
  const U={};U.nuc=nucleusM(3);U.nuc.position.set(-3.2,0.6,-1.5);g.add(U.nuc);
  U.rer=roughER(3.6,3,{arc:Math.PI*1.1,rot:-Math.PI*0.55});U.rer.position.copy(U.nuc.position);U.rer.position.z=-1.2;g.add(U.rer);
  U.ser=smoothER(5);U.ser.position.set(3.4,4.6,-2.6);g.add(U.ser);
  U.golgi=golgi({n:5});U.golgi.scale.setScalar(0.75);U.golgi.position.set(5.6,-2.2,-1.6);U.golgi.rotation.z=-0.4;g.add(U.golgi);
  U.mitos=[[-8.6,-3.2,-2,0.4],[8.6,3.6,-2.2,-0.5],[-7.2,4.6,-2,0.8],[1.6,-5.6,-2.4,0.1]].map(([x,y,z,r])=>{const m=miniMito(3.2,1.05);m.g.position.set(x,y,z);m.g.rotation.z=r;g.add(m.g);return m.g;});
  U.lys=[[9.4,-3.8,-1.4],[-3.6,-6,-1.6]].map(p=>{const l=lysosome(0.8);l.position.set(...p);g.add(l);return l;});
  U.per=peroxisome(0.6);U.per.position.set(-9.6,0.6,-1.4);g.add(U.per);
  U.cen=centrosome();U.cen.position.set(4,-6,-1.8);U.cen.scale.setScalar(0.9);g.add(U.cen);
  U.ves=[0,1,2].map(i=>{const v=vesicle();g.add(v);return v;});
  g.add(riboCloud(70,[-11,11,-7,7,-4.5,-0.6]));
  const cyt=[];for(let i=0;i<12;i++){const a=i/12*Math.PI*2;cyt.push([V3(4,-6,-3.4),V3(Math.cos(a)*R*1.15,Math.sin(a)*R*0.82,-3.6)]);}
  U.cyto=new THREE.Group();const cytM=toon('#7fa8ff',{transparent:true,opacity:0.35,depthWrite:false});cyt.forEach(([a,b],i)=>U.cyto.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a,a.clone().lerp(b,0.5).add(V3(Math.sin(i*2.1)*1.6,Math.cos(i*1.7)*1.6,-1)),b),24,0.04,5),cytM)));g.add(U.cyto);
  g.userData=U;return g;}
function plantCell(o={}){const g=new THREE.Group();const W=o.W||10,H=o.H||8,D=o.D||5;
  const wallS=rrShape(W+1.3,H+1.3,1.5);wallS.holes.push(rrShape(W,H,1));const wg=new THREE.ExtrudeGeometry(wallS,{depth:D,bevelEnabled:true,bevelThickness:0.15,bevelSize:0.12,bevelSegments:2,curveSegments:10});wg.translate(0,0,-D/2);g.add(new THREE.Mesh(wg,toon('#4aa84a')));
  const memS=rrShape(W,H,1);memS.holes.push(rrShape(W-0.34,H-0.34,0.85));const mg=new THREE.ExtrudeGeometry(memS,{depth:D*0.96,bevelEnabled:false,curveSegments:10});mg.translate(0,0,-D/2);g.add(new THREE.Mesh(mg,toon('#b6ec8e')));
  const back=new THREE.Mesh(new THREE.ShapeGeometry(rrShape(W,H,1),10),toon('#f2fbe8'));back.position.z=-D/2+0.02;g.add(back);
  const vac=new THREE.Mesh(G.sphere,toon('#7cc8ff',{transparent:true,opacity:0.5,depthWrite:false}));vac.scale.set(W*0.3,H*0.33,D*0.3);vac.position.set(0.6,-0.3,-0.6);g.add(vac);
  const ton=new THREE.Mesh(new THREE.TorusGeometry(1,0.025,6,48),toon('#2f8fff'));vac.add(ton);
  const nuc=nucleusM(Math.min(W,H)*0.16);nuc.position.set(-W*0.32,H*0.24,-0.6);g.add(nuc);
  const chl=[[-W*0.36,-H*0.32,0.3],[W*0.34,H*0.33,-0.2],[-W*0.06,H*0.39,0.05],[W*0.36,-H*0.3,0.25],[-W*0.4,-0.02,1.4],[W*0.1,-H*0.4,-0.05],[W*0.41,0.1,1.5]].map(([x,y,a])=>{const c=chloroplastM({L:1.6,H:0.8,D:0.8});c.position.set(x,y,-0.4);c.rotation.z=a;g.add(c);return c;});
  const pd=[-H*0.25,0,H*0.25].map(y=>{const t=new THREE.Mesh(G.cyl,toon('#ffd23f'));t.scale.set(0.13,1.5,0.13);t.rotation.z=Math.PI/2;t.position.set(W/2+0.4,y,D/2-0.6);g.add(t);return t;});
  g.userData={vac,nuc,chl,pd,W,H};return g;}

/* ============================================================
   SCENE: CELLS (0–58): what all cells have, prokaryote vs eukaryote
   ============================================================ */
function buildCells(){
  const S=mkScene('#d6f0ff','#f2fbff',0xe6f4ff,'#b8d8e8');const s=S.scene;const O=0;floorDisc(s,'#dff1ff',-8);
  const bac=bacterium();bac.position.set(-8.4,0.4,0);bac.scale.setScalar(0.9);s.add(bac);
  const euk=new THREE.Group();euk.position.set(5.6,0.4,0);s.add(euk);const esh=new THREE.Group();euk.add(esh);esh.add(backShell(1,'#ffc8dc'));esh.add(backShell(0.96,'#fff4f8'));const erim=rim(1,'#ff6fae',0.03);esh.add(erim);esh.scale.set(6,5,4);
  const cytosol=new THREE.Mesh(G.sphere,toon('#ffe0ec',{transparent:true,opacity:0.18,depthWrite:false}));cytosol.scale.set(5.7,4.7,3.8);euk.add(cytosol);
  const en=nucleusM(1.9);en.position.set(-1.4,0.6,-1);euk.add(en);euk.add(riboCloud(40,[-5,5,-3.8,3.8,-3,-0.3]));
  const em=miniMito(2.2,0.75);em.g.position.set(3,-1.8,-1.4);euk.add(em.g);const er=roughER(2.3,2,{arc:2.4,rot:-1.6});er.position.set(-1.4,0.6,-0.8);euk.add(er);
  const chromos=[];for(let i=0;i<3;i++){const c=new THREE.Group();[[0.35,1],[-0.35,-1]].forEach(([r])=>{const a=new THREE.Mesh(capsuleGeo(0.14,1.1),toon('#ff6fae'));a.rotation.z=r;c.add(a);});const cp=en.position.clone().add(en.userData.cutDir.clone().multiplyScalar(1.9*0.78));c.position.set(cp.x+(i-1)*0.55,cp.y+(i%2?0.3:-0.2),cp.z+0.1);c.scale.setScalar(0.5);euk.add(c);chromos.push(c);}
  const membGlow=[erim];
  [[0.4,'boing'],[6.2,'pop'],[12.4,'ding'],[18.2,'ding'],[21,'ding'],[24.2,'ding'],[31,'pop'],[36.2,'pop'],[48.2,'pop'],[53.2,'bling']].forEach(([a,b])=>evG(a,b));
  S.labels=[
    ['① PLASMA MEMBRANE',V3(5.6,6.2,0),12.4,30,'#ff6fae','big hot'],['② CYTOSOL',V3(9.4,-1.4,1.5),18.2,30,'#e0603e','big'],['③ CHROMOSOMES',V3(4.2,2.8,1.2),21,30,'#d6336c','big'],['④ RIBOSOMES',V3(8.8,2.8,0.5),24.2,30,'#6a2cff','big'],
    ['PROKARYOTE',V3(-8.4,4.4,0),31,58,'#2f8fff','huge'],['EUKARYOTE',V3(5.6,6.2,0),31.2,58,'#8a4dff','huge'],
    ['bacteria & archaea',V3(-8.4,-2.8,1),36.2,48,'#2f8fff','big'],['NUCLEOID (no nucleus)',V3(-8.4,1.6,1.4),37,48,'#ff6fae','big hot'],['smaller',V3(-8.4,-4.2,1),42.2,48,'#2f8fff','big'],
    ['NUCLEUS',V3(4.2,3.2,1),48.2,58,'#8a4dff','big hot'],['membrane-bound organelles',V3(5.6,-5,1),53.2,58,'#ff9f1c','big hot']
  ];
  const cam=[K(0,[1.6,1.5,26],[1.6,0.4,0]),K(6,[1.6,1.2,22],[1.6,0.4,0]),K(12,[1.6,1,19],[1.6,0.4,0]),K(29.6,[1.6,1,18],[1.6,0.4,0]),K(31.6,[-1.4,1,25],[-1.4,0.2,0]),K(35.6,[-1.4,1,25],[-1.4,0.2,0]),K(36.8,[-8.4,0.8,13],[-8.4,0.4,0]),K(47.4,[-8.4,0.8,12.5],[-8.4,0.4,0]),K(48.6,[5,0.8,16],[5,0.4,0]),K(53,[5,0.8,16],[5,0.4,0]),K(54.4,[-1.4,1,25],[-1.4,0.2,0]),K(58,[-1.4,1,25],[-1.4,0.2,0])];
  S.update=(t,rt)=>{
    popVis(bac,t,30.6,1e9,0.9);bac.rotation.y=Math.sin(rt*0.5)*0.4;bac.position.y=0.4+Math.sin(rt*1.2)*0.15;
    euk.rotation.y=Math.sin(rt*0.35)*0.18;erim.material=erim.material;
    setGlow(cytosol.material.emissive?cytosol.material:cytosol.material,0);
    cytosol.material.opacity=t>18&&t<24?0.35+0.1*Math.sin(rt*4):0.15;
    chromos.forEach((c,i)=>{c.rotation.z=rt*0.3+i;c.scale.setScalar(t>21&&t<30?0.6+0.1*Math.sin(rt*5):0.5);});
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: TOUR (58–128): organelles, compartments, plant vs animal
   ============================================================ */
function buildTour(){
  const S=mkScene('#fff0f6','#eef6ff',0xf6eef4,'#e0c8d8');const s=S.scene;const O=58;floorDisc(s,'#ffe6f0',-11,200,30);
  const cell=animalCell();s.add(cell);const U=cell.userData;
  const hiE=[U.nuc,U.rer,U.ser,U.golgi,...U.lys],hiN=U.mitos;
  const sparks=[];[[U.mitos[0],'#ffd23f'],[U.lys[0],'#b48cff'],[U.per,'#2fa36b']].forEach(([o,c])=>{for(let i=0;i<4;i++){const sp=glow(c,0.9,0.95);s.add(sp);sparks.push({sp,o,ph:i*1.6});}});
  const wall=new THREE.Mesh(G.box,toon('#ff5a5a',{transparent:true,opacity:0.35}));wall.scale.set(0.15,4,4);s.add(wall);
  const PX=40;const pc=plantCell({W:12,H:9,D:5});pc.position.set(PX,0,0);s.add(pc);
  const flag=new THREE.Group();s.add(flag);{const pts=[];for(let i=0;i<=40;i++)pts.push(V3(-i*0.22,Math.sin(i*0.5)*0.5,0));flag.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,0.12,6),toon('#2f6fd0')));}flag.position.set(-12.4,-1,-1);
  [[58.8,'pop'],[64.2,'ding'],[70.2,'ding'],[81,'pop'],[86.2,'bling'],[92.2,'zap'],[98.2,'buzz'],[105,'whoosh'],[110.2,'ding'],[116.2,'ding'],[122.2,'boop']].forEach(([a,b])=>evG(a,b));
  const wp=o=>()=>o.getWorldPosition(V3(0,0,0));
  S.labels=[
    ['ANIMAL CELL TOUR 🔬',V3(0,10.4,0),58.8,80,'#d6336c','huge'],
    ['nucleus',()=>U.nuc.getWorldPosition(V3(0,0,0)).add(V3(0,3.6,1)),64.2,80,'#8a4dff','big'],['rough ER',()=>V3(1.2,2.6,0.5),64.6,80,'#ff6fae','big'],['smooth ER',()=>V3(3.4,6.6,0),65,80,'#ff9f6a','big'],
    ['Golgi',()=>U.golgi.getWorldPosition(V3(0,0,0)).add(V3(1,2.6,1)),65.4,80,'#c060e0','big'],['lysosome',()=>U.lys[0].getWorldPosition(V3(0,0,0)).add(V3(0,1.2,1)),65.8,80,'#8a4dff','big'],['vesicles',V3(8.4,-0.2,1),66.2,80,'#ff6fae'],
    ['mitochondria ⚡',()=>U.mitos[0].getWorldPosition(V3(0,0,0)).add(V3(0,1.8,1)),70.2,80,'#ff9f1c','big hot'],['plasma membrane',V3(-10.6,-6.6,1),66.6,80,'#ff6fae'],
    ['DIFFERENT REACTIONS, DIFFERENT PLACES',V3(0,10.4,0),86.2,98,'#2f8fff','big hot'],['folds = more surface area',()=>U.mitos[0].getWorldPosition(V3(0,0,0)).add(V3(0,1.8,1)),92.2,98,'#ff9f1c','big hot'],
    ['kept apart: no interference 🚧',()=>U.lys[0].getWorldPosition(V3(0,0,0)).add(V3(0,1.6,1)),98.2,104,'#ff5a5a','big hot'],
    ['PLANT CELL 🌿',V3(PX,6.4,0),104.8,128,'#2fa34a','huge'],['ANIMAL CELL 🐾',V3(0,10.4,0),116.2,122,'#d6336c','huge'],
    ['cell wall',V3(PX-6.4,-5.2,2.4),110.2,122,'#2c7a35','big hot'],['central vacuole',V3(PX+0.6,-0.3,1.2),110.6,122,'#2f8fff','big hot'],['chloroplasts',V3(PX+4.4,3.2,1),111,122,'#2fa34a','big hot'],['plasmodesmata',V3(PX+6,3.4,1),111.4,122,'#c79a00','big hot'],
    ['lysosomes',()=>U.lys[0].getWorldPosition(V3(0,0,0)).add(V3(0,1.4,1)),116.6,122,'#8a4dff','big hot'],['centrosome',()=>U.cen.getWorldPosition(V3(0,0,0)).add(V3(0,1.4,1)),117,122,'#2f8fff','big hot'],['flagellum',V3(-16,0.4,0),117.4,122,'#2f6fd0','big hot']
  ];
  const cam=[K(58,[0,2,36],[0,0,0]),K(63.6,[0,1.5,32],[0,0,0]),K(80,[0,1.5,30],[0,0,0]),K(81.4,[0,1.5,30],[0,0,0]),K(91.6,[0,1.5,29],[0,0,0]),K(92.8,[-8.4,-2.6,12],[-8.6,-3.2,-2]),K(97.6,[-8.4,-2.6,11.5],[-8.6,-3.2,-2]),K(98.8,[6.6,-3,15],[7,-3.8,-1.4]),K(104,[6.6,-3,15],[7,-3.8,-1.4]),
    K(105.4,[PX+3,1,26],[PX+3,0,0]),K(115.6,[PX+3,1,25],[PX+3,0,0]),K(117,[-2,1.5,33],[-2,0,0]),K(121.6,[-2,1.5,32],[-2,0,0]),K(123,[(PX)/2,2,62],[PX/2,0,0]),K(128,[(PX)/2,2,62],[PX/2,0,0])];
  const tmp=V3(0,0,0);
  S.update=(t,rt)=>{
    U.nuc.rotation.y=Math.sin(rt*0.3)*0.1;U.golgi.rotation.y=Math.sin(rt*0.4)*0.15;
    U.ves.forEach((v,i)=>{const k=((rt*0.18+i/3)%1);v.position.set(lerp(6.4,11.6,k),lerp(-0.4,1.6+i,k),-0.8);});
    const glE=t>64.2&&t<70?0.35+0.15*Math.sin(rt*5):0,glN=t>70.2&&t<75?0.35:0;
    U.golgi.userData.sacs.forEach(m=>setGlow(m.material,glE));
    sparks.forEach(o=>{o.sp.visible=t>86&&t<104;o.o.getWorldPosition(tmp);const a=rt*2+o.ph;o.sp.position.set(tmp.x+Math.cos(a)*1.2,tmp.y+Math.sin(a)*0.8,tmp.z+1.2);});
    wall.visible=t>98.2&&t<104;U.lys[0].getWorldPosition(tmp);wall.position.set(tmp.x-1.6,tmp.y,tmp.z+0.4);
    popVis(pc,t,104.6,1e9);pc.rotation.y=Math.sin(rt*0.3)*0.12;pc.userData.pd.forEach(p=>setGlow(p.material,0));
    flag.visible=t>116;flag.children[0].rotation.x=rt*3;
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: NUCLEUS & RIBOSOMES (128–202)
   ============================================================ */
function buildNucleus(){
  const S=mkScene('#efe6ff','#fff0f8',0xf0eaf8,'#d0c0e8');const s=S.scene;const O=128;floorDisc(s,'#ebe0ff',-9,200,30);
  const N=nucleusM(6);N.position.set(0,0.4,-1);s.add(N);const tmp2=V3(0,0,0);N.updateMatrixWorld(true);
  const exitP=N.userData.pores.map(p=>[p,p.getWorldPosition(V3(0,0,0))]).filter(([p,w])=>w.x>1.5&&w.y>2.4&&w.z>0.5).sort((a,b)=>b[1].z-a[1].z).slice(0,4).map(a=>a[0]);
  const subs=[];for(let i=0;i<6;i++){const big=i%2===0;const g=new THREE.Group();g.add(lobe(0,0,0,big?0.55:0.4,big?0.42:0.28,0.45,big?'#5a3a9a':'#8a6ad0'));s.add(g);subs.push({g,big,ph:i});}
  const rna=[];for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TubeGeometry(curve([[0,0,0],[0.3,0.25,0],[0.6,-0.1,0],[0.9,0.2,0],[1.2,0,0]]),20,0.06,5),toon('#ffd23f'));s.add(r);rna.push(r);}
  // translation
  const TX=22;const mrna=new THREE.Mesh(new THREE.TubeGeometry(curve([[-6,0,0],[-3,0.3,0],[0,0,0],[3,-0.3,0],[6,0,0]]),60,0.12,6),toon('#ff9f1c'));mrna.position.set(TX,-1,0);s.add(mrna);
  const codon=[];for(let i=0;i<20;i++){const b=new THREE.Mesh(G.box,toon(BASECOL['AUGC'[i%4]]));b.scale.set(0.12,0.4,0.12);b.position.set(TX-5.7+i*0.6,-0.7,0);s.add(b);codon.push(b);}
  const R=ribo(3.2);s.add(R);const pep=[];for(let i=0;i<10;i++){const b=ball(0.26,new THREE.Color().setHSL(i/10,0.7,0.6).getStyle());s.add(b);pep.push(b);}
  // free vs bound
  const FX=48;const erm=new THREE.Group();erm.position.set(FX+3.4,0,0);s.add(erm);{const lum=new THREE.Mesh(new THREE.ShapeGeometry(stadiumShape(4.2,1.45),24),toon('#ffe6f0'));lum.rotation.z=Math.PI/2;lum.position.set(1.2,0,-0.2);erm.add(lum);const memb=new THREE.Mesh(new THREE.TubeGeometry(stadiumCurve(4.2,1.45),160,0.3,8,true),toon('#ff9ec4'));memb.rotation.z=Math.PI/2;memb.position.set(1.2,0,-0.2);memb.scale.z=1.6;erm.add(memb);}
  const bound=[-3,-1,1,3].map(y=>{const r=ribo(2);r.position.set(FX+2.6,y,0.6);r.rotation.z=-Math.PI/2;s.add(r);return r;});
  const freeR=[[FX-6,2.4],[FX-4,-2.2],[FX-7.4,-0.6]].map(([x,y])=>{const r=ribo(2);r.position.set(x,y,0.6);s.add(r);return r;});
  const fprot=freeR.map(()=>{const p=foldBlob('#ffd23f');s.add(p);return p;});
  const lprot=bound.map(()=>{const p=foldBlob('#7fd0ff');s.add(p);return p;});
  const tv=vesicle('#ff9ed8',0.8,'#7fd0ff');s.add(tv);
  function foldBlob(c){const g=new THREE.Group();for(let i=0;i<5;i++){const b=ball(0.2,c);b.position.set(rr(-0.3,0.3),rr(-0.3,0.3),rr(-0.2,0.2));g.add(b);}return g;}
  [[128.8,'pop'],[134.2,'ding'],[140.2,'bling'],[153,'pop'],[158.2,'boop'],[164.2,'whoosh'],[170.2,'ding'],[177,'pop'],[182.2,'pop'],[188.2,'pop'],[195.2,'whoosh']].forEach(([a,b])=>evG(a,b));
  S.labels=[
    ['NUCLEUS 🧬',V3(0,7.8,0),128.8,152,'#8a4dff','huge'],['chromosomes (chromatin)',V3(-2.4,-1.6,1.6),129.4,146,'#ff6fae','big'],
    ['NUCLEAR ENVELOPE: double membrane',V3(-4.4,-6.6,1),134.2,152,'#9b6bff','big hot'],['pores 🚪',V3(3.6,4.6,0.5),140.2,152,'#6a2cff','big hot'],
    ['NUCLEOLUS: makes rRNA',V3(0,-2.6,3.6),153,170,'#5a2a9a','big hot'],['large + small subunits',V3(5,-4.4,1.6),158.2,170,'#8a6ad0','big'],['exit through pores →',V3(6.6,3.4,1.2),164.2,170,'#6a2cff','big'],
    ['mRNA',V3(TX-5.6,-2.4,0.5),170.2,176,'#ff9f1c','big'],['RIBOSOME',V3(TX,2.6,0.5),170.4,176,'#5a3a9a','big hot'],['polypeptide',V3(TX+3.8,3.4,0.5),171.4,176,'#d6336c','big'],
    ['FREE ribosomes (cytosol)',V3(FX-5.6,5.4,0),182.2,202,'#c79a00','big hot'],['proteins work in cytosol (enzymes)',V3(FX-5.6,-5.4,1),183,188,'#c79a00','big'],
    ['BOUND ribosomes (on ER)',V3(FX+3.2,5.6,0),188.2,202,'#2f8fff','big hot'],['→ can be secreted',V3(FX+5.4,-5.4,1),189,195,'#2f8fff','big'],['TRANSPORT VESICLE 📦',()=>tv.position.clone().add(V3(0,1.4,0)),195.2,202,'#ff6fae','big hot']
  ];
  const cam=[K(128,[0,1,26],[0,0.4,0]),K(133.6,[0,1,22],[0,0.4,0]),K(139.6,[0,1,21],[0,0.4,0]),K(141,[3,3.4,13],[3,3,-3]),K(146,[3,3.4,13],[3,3,-3]),K(147.4,[0,1,21],[0,0.4,0]),K(157.6,[1,0.6,16],[1,0,-1]),K(169.4,[2,1,20],[2,0.6,0]),
    K(170.8,[TX,0.6,14],[TX,0.4,0]),K(176,[TX,0.6,13],[TX,0.4,0]),K(177.4,[FX-1,0.6,22],[FX-1,0,0]),K(202,[FX-1,0.6,21],[FX-1,0,0])];
  const tmp=V3(0,0,0);
  S.update=(t,rt)=>{
    const kN=popVis(N,t,128.6,176.2);N.rotation.y=Math.sin(rt*0.3)*0.12;N.userData.pores.forEach(p=>{p.scale.setScalar(t>140&&t<146?1.3+0.2*Math.sin(rt*6):1);});setGlow(N.userData.nucleolus.material.emissive?N.userData.nucleolus.material:N.userData.nucleolus.material,0);
    const nW=N.userData.nucGroup.getWorldPosition(tmp2).clone().add(N.userData.cutDir.clone().multiplyScalar(2.2));
    subs.forEach((o,i)=>{const k=((t-158)*0.25+i/6)%1;o.g.visible=t>158&&t<170.4;const st=nW;const pp=exitP[i%exitP.length];const end=pp.getWorldPosition(V3(0,0,0)).add(pp.getWorldDirection(V3(0,0,0)).multiplyScalar(0.9));o.g.position.lerpVectors(st,end,t<164?k*0.4:sm(seg(t,164+i*0.3,166+i*0.3))*0.6+0.4);o.g.rotation.set(rt+i,rt*0.7,0);});
    rna.forEach((r,i)=>{r.visible=t>153&&t<164;const a=rt*1.2+i*2.1;r.position.set(nW.x+Math.cos(a)*2.2,nW.y+Math.sin(a)*1.4,nW.z+0.4);r.rotation.z=a;});
    const tv1=t>170&&t<176.4;mrna.visible=tv1;codon.forEach(c=>c.visible=tv1);R.visible=tv1;const rx=TX-4+((t-170)*0.9)%8;R.position.set(rx,-0.2,0.2);
    pep.forEach((b,i)=>{b.visible=tv1&&i<(t-170)*2;b.position.set(rx-0.2+Math.sin(i*0.9)*0.5,1.4+i*0.42,0.4);});
    const fv=t>176.6;erm.visible=fv;bound.forEach(r=>r.visible=fv&&t>188);freeR.forEach(r=>r.visible=fv);
    fprot.forEach((p,i)=>{p.visible=fv&&t>182;const r=freeR[i].position;p.position.set(r.x+Math.cos(rt+i)*1.4,r.y+Math.sin(rt+i)*1.1,0.8);});
    lprot.forEach((p,i)=>{p.visible=t>189;const k=((rt*0.4+i/4)%1);p.position.set(FX+4+k*1.2,bound[i].position.y,0.5);});
    tv.visible=t>195.2;const kv=sm(seg(t,195.4,199.5));tv.position.set(FX+5.3,lerp(0,7.4,kv),lerp(0,1.6,kv));
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: ENDOMEMBRANE (202–310): ER, Golgi, lysosomes, peroxisomes, vacuoles
   ============================================================ */
function buildEndo(){
  const S=mkScene('#fff0f6','#f4ecff',0xf8eef6,'#e0c8e0');const s=S.scene;const O=202;floorDisc(s,'#ffe4f0',-8,240,50);
  const rer=roughER(2.6,4,{arc:Math.PI*0.95,rot:Math.PI*0.52,depth:2.6,dens:1.3});rer.position.set(-4,-2,0);rer.rotation.x=-0.42;s.add(rer);
  const ser=smoothER(7,{col:'#ffb890',W:6.4,H:4.8,n:20,rad:0.13,loops:7});ser.scale.setScalar(1.05);ser.position.set(5.2,1.4,0);s.add(ser);
  const lip=[];for(let i=0;i<5;i++){const p=phospholipid({s:0.35});s.add(p);lip.push(p);}const tox=[];for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.OctahedronGeometry(0.35),toon('#6a8a2a'));s.add(b);tox.push(b);}
  // golgi
  const GX=30;const gol=golgi({n:6});gol.scale.setScalar(1.35);gol.position.set(GX,-2.2,0);gol.rotation.x=0.28;s.add(gol);
  const inV=[0,1].map(()=>{const v=vesicle('#7fb8ff',0.45,'#ffd23f');s.add(v);return v;});const outV=[0,1,2].map(()=>{const v=vesicle('#ff8ac0',0.45,'#ffd23f');s.add(v);return v;});
  const tags=outV.map(v=>{const tg=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.3,3),toon('#2fa36b'));v.add(tg);tg.position.set(0.45,0.2,0);return tg;});
  const pm=new THREE.Group();pm.position.set(GX,9.4,0);s.add(pm);pm.add(lipidBilayer(-6,6,-1.2,1.2,{sp:0.75,head:'#ff9ec4',head2:'#ff6fae',core:false}));pm.scale.setScalar(0.65);
  // lysosomes / peroxisomes
  const LX=56;const lys=lysosome(1.7);s.add(lys);const old=miniMito(2.4,0.8);old.g.position.set(LX+3.6,0,0);s.add(old.g);
  const per=peroxisome(1.5);per.position.set(LX+8,0.2,0);s.add(per);const h2o2=[0,1,2].map(()=>{const g=new THREE.Group();const o1=atom('O',0.24),o2=atom('O',0.24);o1.position.x=-0.25;o2.position.x=0.25;g.add(o1,o2);[[-0.55,0.3],[0.55,-0.3]].forEach(([x,y])=>{const h=atom('H',0.15,{label:false});h.position.set(x,y,0);g.add(h);});s.add(g);return g;});
  const wout=[0,1,2].map(()=>{const w=waterMol({s:0.5});s.add(w);return w;});
  // vacuoles
  const VX=84;const amoeba=new THREE.Group();amoeba.position.set(VX-6,0,0);s.add(amoeba);const am=new THREE.Mesh(G.sphere,toon('#7fd8a8',{transparent:true,opacity:0.75}));am.scale.set(3,2.4,1.4);amoeba.add(am);
  const pod=[-1,1].map(sd=>{const p=lobe(2.6,sd*1.2,0,1.4,0.6,0.6,null,toon('#7fd8a8',{transparent:true,opacity:0.75}));amoeba.add(p);return p;});
  const food=ball(0.6,'#c87a3a');s.add(food);const fv=new THREE.Mesh(G.sphere,toon('#ffd8a8',{transparent:true,opacity:0.45}));s.add(fv);const ly2=lysosome(0.6);s.add(ly2);
  const cv=new THREE.Group();cv.position.set(VX-7.8,1.4,0.6);s.add(cv);const cvb=new THREE.Mesh(G.sphere,toon('#7cc8ff',{transparent:true,opacity:0.7}));cv.add(cvb);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;cv.add(stick(V3(0,0,0),V3(Math.cos(a)*0.9,Math.sin(a)*0.9,0),0.06,'#7cc8ff'));}
  const drops=[0,1,2,3].map(()=>{const d=ball(0.12,'#4fb6ff');s.add(d);return d;});
  const pc=plantCell({W:8,H:7,D:4});pc.position.set(VX+9,0,0);s.add(pc);
  const turg=[0,1,2,3].map(i=>{const a=arrow3(V3(0,0,0),V3(1.2,0,0),0.1,'#2f8fff');s.add(a);return a;});
  [[203,'pop'],[208.2,'ding'],[214.2,'ding'],[220.2,'ding'],[226.2,'whoosh'],[231,'pop'],[236.2,'boop'],[242.2,'boop'],[248.2,'bling'],[254.2,'whoosh'],[261,'pop'],[266.4,'chomp'],[272.2,'bling'],[278.2,'pop'],[287,'pop'],[292.4,'chomp'],[298.2,'blip'],[304.2,'boing']].forEach(([a,b])=>evG(a,b));
  S.labels=[
    ['ENDOPLASMIC RETICULUM',V3(0,6.2,0),202.8,230,'#ff6fae','huge'],['ROUGH ER: ribosomes',V3(-4,4.4,1),214.2,230,'#d6336c','big hot'],['SMOOTH ER: no ribosomes',V3(5.4,5.4,1),220.2,230,'#ff7a2f','big hot'],
    ['makes lipids',V3(8.4,-1.6,1),221,226,'#e0a000','big'],['detoxifies',V3(2.4,-2.6,1),221.4,226,'#6a8a2a','big'],['makes membranes',V3(-4,-5.6,1),208.4,214,'#ff6fae','big'],
    ['GOLGI COMPLEX',V3(GX,6.4,0),230.8,260,'#c060e0','huge'],['CIS face: receives from ER',V3(GX-4.6,-2.6,1),236.2,254,'#2f8fff','big hot'],['TRANS face: ships out',V3(GX+4.8,2.6,1),242.2,254,'#ff6fae','big hot'],
    ['cisternae',V3(GX+4.6,0.4,1.4),231.4,242,'#c060e0','big'],['modify · sort · tag 🏷️',V3(GX,0.6,2),248.2,254,'#2fa36b','big hot'],['EXOCYTOSIS',V3(GX+3,7.4,1),254.2,260,'#ff6fae','big hot'],
    ['LYSOSOME',()=>lys.position.clone().add(V3(0,2.4,0)),260.8,278,'#8a4dff','huge'],['hydrolytic enzymes',()=>lys.position.clone().add(V3(0,-2.4,1)),261.4,266,'#5a2a9a','big'],['AUTOPHAGY ♻️',V3(LX+1.8,3.2,1),266.4,278,'#2fa36b','big hot'],
    ['PEROXISOME',V3(LX+8,2.6,0),278.2,286,'#2fa36b','big hot'],['H₂O₂ → H₂O',V3(LX+8,-2.4,1),279,286,'#2f8fff','big'],
    ['FOOD VACUOLE (phagocytosis)',V3(VX-4.4,3.8,1),292.4,298,'#c87a3a','big hot'],['CONTRACTILE VACUOLE 💦',V3(VX-7.8,3.4,1),298.2,304,'#2f8fff','big hot'],['CENTRAL VACUOLE: turgor pressure',V3(VX+9,4.6,1),304.2,310,'#2f8fff','big hot'],['VACUOLES',V3(VX,7,0),286.8,292,'#2f8fff','huge']
  ];
  const cam=[K(202,[0.6,1,22],[0.6,0,0]),K(213.6,[0.6,1,21],[0.6,0,0]),K(214.8,[-3.4,0.4,14],[-3.4,0,0]),K(219.6,[-3.4,0.4,14],[-3.4,0,0]),K(220.8,[4.6,1.4,15],[4.6,1,0]),K(226,[4.6,1.4,15],[4.6,1,0]),K(228.6,[GX,2,25],[GX,1,0]),
    K(235.6,[GX,1.6,22],[GX,0.8,0]),K(248,[GX,1.6,21],[GX,0.8,0]),K(254,[GX,3,23],[GX,2.6,0]),K(260,[GX,3,23],[GX,2.6,0]),K(261.4,[LX+2,0.8,16],[LX+2,0.2,0]),K(277.6,[LX+2,0.8,15],[LX+2,0.2,0]),K(278.8,[LX+8,0.6,12],[LX+8,0.2,0]),K(286,[LX+8,0.6,12],[LX+8,0.2,0]),
    K(287.4,[VX,1,26],[VX,0,0]),K(291.6,[VX,1,25],[VX,0,0]),K(292.8,[VX-5,0.6,14],[VX-5,0,0]),K(303.6,[VX-5,0.6,14],[VX-5,0,0]),K(304.8,[VX+9,0.6,17],[VX+9,0,0]),K(310,[VX+9,0.6,16.5],[VX+9,0,0])];
  const tmp=V3(0,0,0);
  S.update=(t,rt)=>{
    const kE=popVis(rer,t,202.8,230.4);popVis(ser,t,203.2,230.4,1.1);ser.rotation.y=Math.sin(rt*0.3)*0.35;
    lip.forEach((p,i)=>{p.visible=t>220.6&&t<226.4;const k=((rt*0.3+i/5)%1);p.position.set(5.2+k*5,1.4-k*3,1);p.rotation.z=rt+i;});
    tox.forEach((b,i)=>{b.visible=t>221&&t<226.4;const k=((rt*0.4+i/4)%1);b.position.set(lerp(-0.4,4.4,k),-1.8+Math.sin(i)*0.6,1);b.scale.setScalar(k<0.7?1:1-(k-0.7)/0.3);b.rotation.set(rt,rt,0);});
    popVis(gol,t,230.8,260.4,1.35);gol.rotation.y=Math.sin(rt*0.3)*0.25;
    const cis=V3(GX,-3,0.8),trans=V3(GX,3.8,0.8);
    inV.forEach((v,i)=>{const k=((rt*0.3+i/2)%1);v.visible=t>236&&t<260.4;v.position.copy(V3(GX-8,-4.5,0.6)).lerp(cis,sm(k));v.scale.setScalar(k>0.9?1-(k-0.9)*10:1);});
    outV.forEach((v,i)=>{const k=((rt*0.25+i/3)%1);v.visible=t>242&&t<260.4;const top=V3(GX+1+i*1.4,8.6,0.4);v.position.copy(trans).lerp(top,sm(k));tags[i].visible=t>248;});
    gol.userData.sacs.forEach((m,i)=>setGlow(m.material,t>248&&t<254?0.25+0.2*Math.sin(rt*5-i):0));popVis(pm,t,242,260.4,0.65);
    const lv=t>260.6&&t<286.4;lys.visible=lv;const eng=sm(seg(t,266.6,270));lys.position.set(LX+lerp(0,3.4,eng),0,0);lys.scale.setScalar(lv?1+eng*0.3:0.001);
    old.g.visible=lv&&t<274;old.g.scale.setScalar(1-sm(seg(t,270,274)));old.g.rotation.z=rt*0.3;
    const pv=popVis(per,t,278,286.4);h2o2.forEach((h,i)=>{h.visible=t>278.4&&t<286.4;const a=rt+i*2.1;h.position.set(LX+8+Math.cos(a)*0.8,0.2+Math.sin(a)*0.8,1.4);h.visible=h.visible&&((rt*0.5+i/3)%1)<0.5;});
    wout.forEach((w,i)=>{w.visible=t>279&&t<286.4&&((rt*0.5+i/3)%1)>=0.5;const k=((rt*0.5+i/3)%1-0.5)*2;w.position.set(LX+8+lerp(0.6,3,k),0.2+i*0.6-0.6,1);});
    const vv=t>286.6;amoeba.visible=vv&&t<304;const eat=sm(seg(t,292.4,295));pod.forEach((p,i)=>{p.position.x=2.6+eat*0.6;p.position.y=(i?1:-1)*lerp(1.2,0.5,eat);});
    food.visible=vv&&t>292&&t<304;food.position.set(VX-6+lerp(4.6,1.2,eat),0,0.2);fv.visible=food.visible&&eat>0.9;fv.position.copy(food.position);fv.scale.setScalar(0.9);
    ly2.visible=food.visible&&t>295;ly2.position.copy(food.position).add(V3(lerp(-2.4,-0.7,sm(seg(t,295,296.6))),0,0.3));
    cv.visible=vv&&t>298&&t<304;cv.scale.setScalar(0.7+0.4*Math.abs(Math.sin(rt*2)));drops.forEach((d,i)=>{d.visible=cv.visible;const k=((rt*0.8+i/4)%1);d.position.set(VX-7.8-k*3,1.4+k*1.4,0.6);});
    popVis(pc,t,303.8,1e9);pc.userData.vac.scale.set(8*0.3*(1+(t>304?0.06*Math.sin(rt*3):0)),7*0.33,4*0.3);
    turg.forEach((a,i)=>{a.visible=t>305;const an=i*Math.PI/2;a.position.set(VX+9+0.6+Math.cos(an)*1.9,-0.3+Math.sin(an)*1.8,1.4);a.rotation.z=an;});
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: ENERGY ORGANELLES (310–416)
   ============================================================ */
function buildEnergy(){
  const S=mkScene('#fff4e0','#f0fff0',0xf8f6e8,'#d8d0a8');const s=S.scene;const O=310;floorDisc(s,'#fff0d0',-8,240,50);
  const host=new THREE.Group();host.position.set(-2,0,0);s.add(host);const hb=new THREE.Mesh(G.sphere,toon('#ff9fc0',{transparent:true,opacity:0.55,depthWrite:false}));hb.scale.set(5,4,3);host.add(hb);const hn=nucleusM(1.4);hn.position.set(-1.6,0.4,0);host.add(hn);
  const hpods=[-1,1].map(sd=>{const p=lobe(4,sd*1.6,0,2,0.8,0.8,null,toon('#ff9fc0',{transparent:true,opacity:0.55,depthWrite:false}));host.add(p);return p;});
  const prok=bacterium();prok.scale.setScalar(0.42);s.add(prok);const wrap=new THREE.Mesh(capsuleGeo(0.95,1.9,18),toon('#ffb0c8',{transparent:true,opacity:0.35,depthWrite:false,side:THREE.DoubleSide}));wrap.rotation.z=Math.PI/2;s.add(wrap);
  // mitochondrion
  const MX=28;const M=mitoModel({L:11,R:3.4,cristae:7,open:true});M.g.position.set(MX,0.4,0);s.add(M.g);
  const tissue=new THREE.Group();tissue.position.set(MX+22,0,0);s.add(tissue);
  const muscle=new THREE.Group();tissue.add(muscle);{const b=new THREE.Mesh(capsuleGeo(2,7),toon('#ff9fb0',{transparent:true,opacity:0.6,depthWrite:false}));b.rotation.z=Math.PI/2;muscle.add(b);for(let i=0;i<16;i++){const m=miniMito(1.2,0.42);m.g.position.set(rr(-4.2,4.2),rr(-1.1,1.1),rr(-0.6,0.6));m.g.rotation.z=rr(-0.4,0.4);muscle.add(m.g);}}
  muscle.position.y=2.6;
  const skin=new THREE.Group();skin.position.y=-3;tissue.add(skin);{const b=new THREE.Mesh(G.box,toon('#ffe0c8',{transparent:true,opacity:0.6,depthWrite:false}));b.scale.set(5,3,2);skin.add(b);for(let i=0;i<2;i++){const m=miniMito(1.2,0.42);m.g.position.set(-1+i*2,0,0);skin.add(m.g);}}
  // chloroplast
  const CX=80;const C=chloroplastM({L:7,H:3.4,D:3.4});C.position.set(CX,0.4,0);s.add(C);
  const sun=new THREE.Group();sun.add(ball(1,null,basic('#ffd23f')));sun.add(glow('#ffe066',5,0.7));sun.position.set(CX-6,6,2);s.add(sun);
  [[310.8,'pop'],[316.2,'chomp'],[322.4,'bling'],[328.4,'ding'],[339,'pop'],[344.2,'ding'],[350.2,'ding'],[357.2,'ding'],[365,'pop'],[370.2,'bling'],[376.2,'boop'],[382.2,'fanfare'],[389,'pop'],[394.2,'bling'],[400.2,'ding'],[406.2,'ding']].forEach(([a,b])=>evG(a,b));
  const L=M.L,R=M.R,R2=M.R2;
  S.labels=[
    ['ENDOSYMBIONT THEORY',V3(-1,6.2,0),310.8,338,'#ff9f1c','huge'],['early eukaryote',V3(-3.6,-4.8,1),311.4,322,'#d6336c','big'],['prokaryote 🦠',()=>prok.position.clone().add(V3(0,1.8,0.5)),312,322,'#2f8fff','big'],
    ['ENDOSYMBIONT!',V3(2.8,2.6,1.6),322.4,338,'#ff9f1c','big hot'],['double membrane',V3(4.8,-0.8,1.6),328.4,338,'#ff6fae','big'],
    ['MITOCHONDRION ⚡',V3(MX,5.4,0),338.8,388,'#ff7a2f','huge'],['OUTER membrane (smooth)',V3(MX-3.4,R+1.2,0.6),344.2,364,'#ff6a2a','big hot'],['INNER membrane',V3(MX+3.6,-R-1.1,0.6),344.6,364,'#e0a000','big hot'],
    ['CRISTAE (folds)',V3(MX+M.xs[2],1.2,1),345.2,364,'#c79a00','big hot'],['INTERMEMBRANE SPACE',V3(MX-5.6,-R+0.6,1.2),357.2,364,'#b8323a','big hot'],
    ['MATRIX: Krebs cycle',V3(MX+1.6,-0.4,1.6),365,388,'#2f8fff','big hot'],['mtDNA (circular)',V3(MX-3.4,-1.4,1),370.2,376,'#9b6bff','big'],['ribosomes',V3(MX+1,-2.4,1),370.6,376,'#4a3a7a','big'],
    ['MUSCLE CELL: lots! 💪',V3(MX+22,5.6,0),376.2,388,'#d6336c','big hot'],['less active cell: few',V3(MX+22,-5.4,0.5),377,388,'#c87a3a','big'],
    ['CHLOROPLAST 🌿',V3(CX,4.8,0),388.8,416,'#2fa34a','huge'],['double membrane',V3(CX-5.4,-2.6,1),394.2,406,'#3d9a3d','big'],['THYLAKOIDS → GRANA (light reactions)',V3(CX-1,2.6,1),400.2,416,'#2fa84a','big hot'],['STROMA (Calvin cycle)',V3(CX+2.6,-2.6,1),406.2,416,'#5fb84a','big hot']
  ];
  const cam=[K(310,[-1,1,22],[-1,0,0]),K(338,[0,1,20],[0,0,0]),K(339.4,[MX,0.8,24],[MX,0.4,0]),K(356.6,[MX,0.8,22],[MX,0.4,0]),K(357.8,[MX-4,-1,13],[MX-4,-1.6,0]),K(364,[MX-4,-1,13],[MX-4,-1.6,0]),K(365.4,[MX,0,15],[MX,-0.4,0]),K(375.6,[MX,0,15],[MX,-0.4,0]),
    K(377,[MX+22,0.6,20],[MX+22,0,0]),K(388,[MX+22,0.6,19],[MX+22,0,0]),K(389.4,[CX,1,21],[CX,0.4,0]),K(399.6,[CX,1,20],[CX,0.4,0]),K(400.8,[CX-1,0.8,13],[CX-1,0.4,-1]),K(416,[CX,0.8,15],[CX,0.4,-1])];
  S.update=(t,rt)=>{
    const ev=t<338.4;host.visible=ev;const eng=sm(seg(t,316.2,321.6));
    hpods.forEach((p,i)=>{p.position.x=lerp(4,5.6,eng)-(t>320?sm(seg(t,320,322))*3:0);p.position.y=(i?1:-1)*lerp(1.6,0.6,sm(seg(t,319,321.6)));p.visible=t<322.4;});
    prok.visible=ev;prok.position.set(lerp(9,2.8,eng)+Math.sin(rt*2)*0.1*(1-eng),lerp(0.6,0.2,eng),0.4);prok.rotation.z=Math.sin(rt)*0.2;
    wrap.visible=ev&&t>322.2;wrap.position.copy(prok.position);
    popVis(M.g,t,338.8,388.4);M.g.rotation.y=Math.sin(rt*0.3)*0.12;
    popVis(tissue,t,376.2,388.4);muscle.rotation.x=Math.sin(rt*3)*0.05;muscle.scale.x=1+0.04*Math.sin(rt*4);
    popVis(C,t,388.8,1e9);C.rotation.y=Math.sin(rt*0.3)*0.15;C.userData.grana.forEach((g,i)=>g.children.forEach(d=>setGlow(d.material,0)));sun.visible=t>394;
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: CYTOSKELETON (416–504)
   ============================================================ */
function buildCyto(){
  const S=mkScene('#e6fff2','#eef4ff',0xeef8f2,'#b8d8c8');const s=S.scene;const O=416;floorDisc(s,'#ddf6e8',-9,240,50);
  const cell=new THREE.Group();s.add(cell);const sh=new THREE.Group();cell.add(sh);sh.add(backShell(1,'#c8f0d8'));sh.add(backShell(0.97,'#f4fff8'));sh.add(rim(1,'#2fa36b',0.02));sh.scale.set(11,8,6);
  const cn=nucleusM(2.2);cn.position.set(-2,0.6,-1.4);cell.add(cn);const cen=centrosome();cen.position.set(2.4,-1.2,-1.2);cell.add(cen);
  const mts=[],mfs=[],ifs=[];for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const end=V3(Math.cos(a)*10.4,Math.sin(a)*7.4,-2.4);const st=V3(2.4,-1.2,-1.4);
    const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(st,end),4,0.09,6),toon('#4f8cff'));cell.add(m);mts.push(m);}
  for(let i=0;i<20;i++){const a=i/20*Math.PI*2;const p=V3(Math.cos(a)*10,Math.sin(a)*7.2,-1.6),q=V3(Math.cos(a+0.32)*10,Math.sin(a+0.32)*7.2,-1.6);const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(p,q),2,0.06,5),toon('#ff6fae'));cell.add(m);mfs.push(m);}
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2+0.2;const st=V3(-2+Math.cos(a)*2.3,0.6+Math.sin(a)*2.3,-1.4),end=V3(Math.cos(a)*9.6,Math.sin(a)*6.8,-2);const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(st,st.clone().lerp(end,0.5).add(V3(0,1,0)),end),20,0.07,5),toon('#9b6bff'));cell.add(m);ifs.push(m);}
  const orgs=[[6,3],[-7,-3.6],[6.4,-4]].map(([x,y])=>{const m=miniMito(2.2,0.75);m.g.position.set(x,y,-1.6);cell.add(m.g);return m.g;});
  // microtubule close-up
  const TX=34;const MT=microtubule(10);MT.rotation.z=Math.PI/2;MT.position.set(TX,0.6,0);s.add(MT);
  const motor=new THREE.Group();s.add(motor);[-1,1].forEach(sd=>{const f=lobe(sd*0.35,-0.6,0,0.22,0.22,0.22,'#ffb703');motor.add(f);motor.add(stick(V3(sd*0.35,-0.6,0),V3(0,0.4,0),0.07,'#e09a00'));});const mv=vesicle('#ff9ed8',0.9,'#ffd23f');mv.position.y=1.4;motor.add(mv);
  const spindle=new THREE.Group();spindle.position.set(TX+16,0.6,0);s.add(spindle);[-1,1].forEach(sd=>{const c=centrosome();c.scale.setScalar(0.6);c.position.x=sd*5;spindle.add(c);});
  const chroms=[];for(let i=0;i<3;i++){const c=new THREE.Group();[0.35,-0.35].forEach(r=>{const a=new THREE.Mesh(capsuleGeo(0.16,1.3),toon('#ff6fae'));a.rotation.z=r;c.add(a);});spindle.add(c);chroms.push(c);}
  const fibers=[];for(let i=0;i<6;i++){const m=new THREE.Mesh(G.cyl,toon('#4f8cff'));m.scale.set(0.05,1,0.05);spindle.add(m);fibers.push(m);}
  const cil=new THREE.Group();cil.position.set(TX+16,-5.6,0);s.add(cil);const cb=new THREE.Mesh(G.box,toon('#c8f0d8'));cb.scale.set(8,1,2);cil.add(cb);const hairs=[];for(let i=0;i<9;i++){const h=new THREE.Group();h.position.set(-3.6+i*0.9,0.5,0);const m=new THREE.Mesh(capsuleGeo(0.08,1.6),toon('#4f8cff'));m.position.y=0.9;h.add(m);cil.add(h);hairs.push(h);}
  // actin/myosin + contractile ring
  const AX=70;const act=[0,1].map(i=>{const a=actin(8);a.rotation.z=Math.PI/2;s.add(a);return a;});const myo=new THREE.Group();s.add(myo);{const rod=new THREE.Mesh(G.cyl,toon('#8a6a4a'));rod.scale.set(0.16,5,0.16);rod.rotation.z=Math.PI/2;myo.add(rod);for(let i=0;i<8;i++){const sd=i<4?-1:1;const x=sd*(0.8+(i%4)*0.5);const hd=lobe(x,0.45,0,0.22,0.16,0.16,'#c08a5a');myo.add(hd);myo.add(stick(V3(x,0,0),V3(x+sd*0.2,0.4,0),0.04,'#8a6a4a'));}}
  const div=new THREE.Group();div.position.set(AX+14,0,0);s.add(div);const halves=[-1,1].map(sd=>{const b=new THREE.Mesh(G.sphere,toon('#7fd8a8',{transparent:true,opacity:0.8}));b.scale.set(2.4,2.4,2.2);div.add(b);return b;});const ringM=new THREE.Mesh(new THREE.TorusGeometry(2.3,0.3,10,48),toon('#ff3b8a'));ringM.rotation.y=Math.PI/2;div.add(ringM);
  // intermediate filaments + lamina
  const IX=100;const rope=ifRope(9);rope.rotation.z=Math.PI/2;rope.position.set(IX-1,4.4,0);s.add(rope);const nl=nucleusM(3);nl.position.set(IX,-1.6,-1);s.add(nl);
  const lamina=nl.userData.lamina;
  [[417,'pop'],[422.2,'ding'],[428.2,'boop'],[433.2,'bling'],[439,'pop'],[444.2,'blip'],[450.2,'whoosh'],[456.2,'boing'],[463,'pop'],[468.2,'ding'],[474.2,'zap'],[479.2,'chomp'],[485,'pop'],[490.2,'ding'],[496.2,'bling']].forEach(([a,b])=>evG(a,b));
  S.labels=[
    ['THE CYTOSKELETON 🕸️',V3(0,9.4,0),416.8,438,'#2fa36b','huge'],['anchors organelles',V3(6,4.6,1),422.4,433,'#2fa36b','big'],
    ['MICROTUBULES',V3(6,-6.4,1),433.2,438,'#2f8fff','big hot'],['MICROFILAMENTS',V3(-8.4,6.8,1),433.6,438,'#ff6fae','big hot'],['INTERMEDIATE FILAMENTS',V3(-6.4,-5.8,1),434,438,'#9b6bff','big hot'],
    ['MICROTUBULE: hollow, made of TUBULIN',V3(TX,3.4,0),438.8,450,'#2f8fff','big hot'],['motor protein 🚂',()=>motor.position.clone().add(V3(0,-1.6,0.6)),444.2,450,'#e09a00','big hot'],
    ['separate chromosomes',V3(TX+16,3.6,0),450.2,456,'#ff6fae','big hot'],['CILIA',V3(TX+16,-2.6,0.6),456.2,462,'#2f8fff','big hot'],
    ['MICROFILAMENTS: ACTIN',V3(AX,3.6,0),462.8,479,'#ff6fae','big hot'],['myosin',V3(AX,-1.6,0.6),474.2,479,'#8a6a4a','big hot'],['CONTRACTILE RING',V3(AX+14,3.4,0),479.2,484,'#ff6fae','big hot'],
    ['INTERMEDIATE FILAMENTS 🪢',V3(IX-1,6.4,0),484.8,504,'#9b6bff','huge'],['NUCLEAR LAMINA',V3(IX,-5.6,1),496.2,504,'#9b6bff','big hot']
  ];
  const cam=[K(416,[0,1,28],[0,0,0]),K(438,[0,1,26],[0,0,0]),K(439.4,[TX,1,16],[TX,0.4,0]),K(449.6,[TX,1,15],[TX,0.4,0]),K(450.8,[TX+16,1,18],[TX+16,-0.6,0]),K(462,[TX+16,-1,18],[TX+16,-2,0]),
    K(463.4,[AX,0.6,15],[AX,0.4,0]),K(478.6,[AX,0.6,14],[AX,0.4,0]),K(479.8,[AX+14,0.6,13],[AX+14,0.4,0]),K(484,[AX+14,0.6,13],[AX+14,0.4,0]),K(485.4,[IX,1,20],[IX,0.6,0]),K(504,[IX,1,19],[IX,0.6,0])];
  S.update=(t,rt)=>{
    popVis(cell,t,416.6,438.4);cn.rotation.y=Math.sin(rt*0.3)*0.1;
    const hi=(arr,on)=>arr.forEach(m=>setGlow(m.material,on?0.4+0.2*Math.sin(rt*5):0));hi(mts,t>433.2&&t<434.6);hi(mfs,t>433.6&&t<435);hi(ifs,t>434&&t<436);
    orgs.forEach((o,i)=>{o.rotation.z=Math.sin(rt*0.5+i)*0.15;});
    popVis(MT,t,438.8,450.4);MT.rotation.x=rt*0.3;const mk=((t-444)*0.12)%1;motor.visible=t>444&&t<450.4;motor.position.set(TX-4.5+mk*9,1.4,0);motor.children.forEach((c,i)=>{if(i<4)c.rotation.z=Math.sin(rt*8)*0.3;});
    const sp=t>450&&t<462.4;spindle.visible=sp;const sep=sm(seg(t,451.4,455.6));chroms.forEach((c,i)=>{c.position.set(0,(i-1)*1.4,0);c.children.forEach((a,k)=>{a.position.x=(k?1:-1)*sep*3.6;a.rotation.z=k?0:0;});});
    fibers.forEach((f,i)=>{const sd=i<3?-1:1;const ci=i%3;const a=V3(sd*5,0,0),b=V3(sd*(0.3+sep*3.3),(ci-1)*1.4,0);f.position.copy(a).lerp(b,0.5);f.scale.set(0.05,a.distanceTo(b),0.05);f.quaternion.setFromUnitVectors(UP,b.clone().sub(a).normalize());});
    cil.visible=t>456&&t<462.4;hairs.forEach((h,i)=>{h.rotation.z=Math.sin(rt*6-i*0.6)*0.6;});
    const av=t>462.6&&t<479.4;const con=t>474?sm(seg(t,474.4,476))*(0.5+0.5*Math.sin((t-476)*2)):0;act.forEach((a,i)=>{a.visible=av;a.position.set(AX+(i?1:-1)*(4.6-con*1.6),i?0.4:0.4,0);});act[1].position.y=-0.0;act[0].position.y=0.8;act[1].position.y=-0.0;
    act[0].position.y=0.9;act[1].position.y=-0.1;myo.visible=av&&t>474;myo.position.set(AX,0.4,0.4);myo.children.forEach((c,k)=>{if(k>0)c.rotation.z=Math.sin(rt*6+k)*0.25;});
    const dv=t>479&&t<484.4;div.visible=dv;const pinch=sm(seg(t,479.6,483.4));halves.forEach((h,i)=>{h.position.x=(i?1:-1)*lerp(0.6,2.1,pinch);});ringM.scale.setScalar(lerp(1.1,0.25,pinch));
    popVis(rope,t,484.8,504.4);rope.rotation.x=rt*0.4;popVis(nl,t,485.4,504.4);lamina.visible=t>496;
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: TOGETHER (504–532): the secretory pathway, + FINALE
   ============================================================ */
function buildTogether(fin){
  const S=mkScene(fin?'#ffd9ec':'#fff0f6',fin?'#dcecff':'#eef6ff',0xf6eef4,'#e0c8d8');const s=S.scene;const O=fin?532:504;
  const cell=animalCell();s.add(cell);const U=cell.userData;
  const path=[V3(-3.2,0.6,-1.5),V3(0.6,2.6,0),V3(3.2,0.6,0),V3(4.2,-1.6,0),V3(7.4,-0.2,0),V3(10.6,2.2,0),V3(12.6,3.2,0)];
  const cargo=vesicle('#ff8ac0',0.6,'#ffd23f');s.add(cargo);const prot=ball(0.4,'#ffd23f');s.add(prot);const tracer=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(path),120,0.07,6),basic('#ffb703'));s.add(tracer);
  const conf=fin?confettiIn(s):null;
  if(!fin)[[504.8,'pop'],[510.2,'boop'],[516.2,'whoosh'],[522.2,'whoosh'],[528,'fanfare']].forEach(([a,b])=>evG(a,b));
  S.labels=fin?[]:[['FOLLOW THE PROTEIN 📦',V3(0,10.4,0),504.8,532,'#d6336c','huge'],['① nucleus: genes',V3(-3.2,4.4,1),510.2,532,'#8a4dff','big'],['② rough ER ribosome',V3(0.4,3.6,1.2),512.4,532,'#ff6fae','big'],
    ['③ vesicle → Golgi',V3(5.6,1.6,1.2),516.2,532,'#c060e0','big'],['④ vesicle → membrane',V3(9.6,4,1.2),522.2,532,'#ff6fae','big'],['⑤ EXOCYTOSIS!',V3(13.4,5.4,1),526.4,532,'#2fa36b','big hot']];
  const curveP=new THREE.CatmullRomCurve3(path);
  S.update=(t,rt)=>{
    const k=fin?((rt*0.12)%1):clamp((t-510)/18,0,1);const p=curveP.getPoint(k);cargo.position.copy(p).add(V3(0,0,0.6));cargo.visible=fin||(t>516&&k<0.97);prot.visible=!fin&&t>510&&t<516.4;prot.position.copy(p).add(V3(0,0,0.6));
    tracer.visible=!fin;if(!fin){tracer.geometry.setDrawRange(0,Math.floor(120*k)*6*6);}
    U.ves.forEach((v,i)=>{const q=((rt*0.18+i/3)%1);v.position.set(lerp(6.4,11.6,q),lerp(-0.4,1.6+i,q),-0.8);});
    if(conf)conf(t-O,rt);
    const cx=fin?-5:1;camera.position.set(cx+Math.sin(rt*0.2)*2.4,1.5+Math.sin(rt*0.3)*0.5,fin?36:30);camera.lookAt(cx,0,0);
  };
  return globalTime(S,O);
}
//@@SCHED
const SCHED=[[0,'cells'],[58,'tour'],[128,'nucleus'],[202,'endo'],[310,'energy'],[416,'cyto'],[504,'together'],[532,'finale']];
const CUTS=[[58,'CELL TOUR!'],[128,'ZOOM IN!'],[202,'SHIPPING DEPT!'],[310,'POWER UP!'],[416,'SCAFFOLDING!'],[504,'ALL TOGETHER!'],[532,'TA-DA!']];
//@@PIP
const FIN0=532;
const PIP_JUMPS=[57,103,127,175,201,259,309,337,387,415,503,530];
const PIP_SWEAT=[],PIP_SHIVER=[];
const PIP_OUTFIT=on=>({explorer:on(30,128),goggles:on(128,310),shades:on(310,416),band:on(416,FIN0)});
//@@QUIZ
const ANS={1:'Nucleus',2:'Nucleolus',3:'Nuclear pore',4:'Rough ER',5:'Smooth ER',6:'Ribosome',7:'Golgi complex',8:'Transport vesicle',9:'Lysosome',10:'Mitochondrion',11:'Plasma membrane',12:'Centrosome',13:'Cell wall',14:'Central vacuole',15:'Chloroplast',16:'Plasmodesmata'};
const BANK=Object.values(ANS).slice().sort((a,b)=>a.localeCompare(b));
const NBL=Object.keys(ANS).length;
const DIAG_NOTE='Left: an animal cell. Right: a plant cell with its unique parts.';
const DIAG=(()=>{
  const F='font-family="Nunito,sans-serif"';
  let er='';[0,1,2].forEach(i=>{const r=92+i*16;er+=`<path d="M${200+r*Math.cos(-1.2)},${230+r*Math.sin(-1.2)} A${r},${r} 0 0 1 ${200+r*Math.cos(1.0)},${230+r*Math.sin(1.0)}" fill="none" stroke="#ff9ec4" stroke-width="9" stroke-linecap="round"/>`;for(let k=0;k<9;k++){const a=-1.2+k*0.27;er+=`<circle cx="${(200+(r+7)*Math.cos(a)).toFixed(1)}" cy="${(230+(r+7)*Math.sin(a)).toFixed(1)}" r="2.6" fill="#5a3a9a"/>`;}});
  let gol='';[0,1,2,3,4].forEach(i=>{gol+=`<path d="M${318+i*10},${330} Q${348+i*10},${380} ${318+i*10},${430}" fill="none" stroke="${['#7fb8ff','#a0a8ff','#c0a0ff','#e0a0f0','#ff9ed8'][i]}" stroke-width="7" stroke-linecap="round"/>`;});
  const mito=(x,y,rot)=>`<g transform="translate(${x},${y}) rotate(${rot})"><ellipse cx="0" cy="0" rx="40" ry="20" fill="#f6b26b" stroke="#ff6a2a" stroke-width="3"/><path d="M-30,0 L-22,-12 L-14,12 L-6,-12 L2,12 L10,-12 L18,12 L26,-12 L32,0" fill="none" stroke="#ffc94d" stroke-width="4"/></g>`;
  const ser=`<path d="M300,120 C320,100 340,140 360,118 S400,100 390,140 C380,170 340,150 330,170" fill="none" stroke="#ffb890" stroke-width="9" stroke-linecap="round"/>`;
  const pores=[[-0.9],[0.2],[1.4],[2.6],[3.6]].map(([a])=>`<circle cx="${(200+66*Math.cos(a)).toFixed(1)}" cy="${(230+66*Math.sin(a)).toFixed(1)}" r="5" fill="#6a2cff"/>`).join('');
  const cen=`<g transform="translate(250,420)"><rect x="-14" y="-6" width="28" height="12" rx="3" fill="#2f8fff"/><rect x="-6" y="-14" width="12" height="28" rx="3" fill="#7fb8ff"/></g>`;
  let rib='';for(let i=0;i<22;i++){const x=60+((i*137)%320),y=110+((i*89)%340);if(Math.hypot(x-200,y-230)<120)continue;rib+=`<circle cx="${x}" cy="${y}" r="3.2" fill="#5a3a9a"/>`;}
  let chl='';[[560,160],[760,150],[560,420],[770,410],[640,110]].forEach(([x,y])=>{chl+=`<ellipse cx="${x}" cy="${y}" rx="30" ry="15" fill="#7ccf6a" stroke="#3d9a3d" stroke-width="3"/>`;[-14,0,14].forEach(dx=>chl+=`<rect x="${x+dx-5}" y="${y-6}" width="10" height="12" rx="2" fill="#2fa84a"/>`);});
  const marks=[[1,96,300],[2,200,262],[3,112,176],[4,252,72],[5,396,92],[6,58,80],[7,374,312],[8,410,250],[9,96,446],[10,348,470],[11,40,240],[12,280,452],[13,850,280],[14,666,196],[15,612,454],[16,860,360]];
  const ptr=[[96,300,146,272],[200,262,206,240],[112,176,138,198],[252,72,243,116],[396,92,372,112],[58,80,72,100],[374,312,350,340],[410,250,392,268],[96,446,118,424],[348,470,330,456],[40,240,38,262],[280,452,262,428],[850,280,822,280],[666,196,670,230],[612,454,592,428],[860,360,826,352]];
  return `<svg viewBox="0 0 880 540" role="img" aria-label="Diagram: an animal cell and a plant cell with 16 numbered blanks">
<ellipse cx="220" cy="270" rx="200" ry="240" fill="#fff0f5" stroke="#ff6fae" stroke-width="5"/>
${rib}${er}
<circle cx="200" cy="230" r="70" fill="#e6d6ff" stroke="#9b6bff" stroke-width="5"/><circle cx="200" cy="230" r="62" fill="none" stroke="#c9a6ff" stroke-width="3"/>${pores}
<circle cx="214" cy="244" r="22" fill="#5a2a9a"/>${ser}${gol}
<circle cx="392" cy="270" r="10" fill="#ff9ed8" stroke="#ff6fae" stroke-width="2"/><circle cx="380" cy="390" r="9" fill="#ff8ac0" stroke="#ff6fae" stroke-width="2"/>
<circle cx="130" cy="410" r="20" fill="#b48cff" stroke="#8a4dff" stroke-width="3"/>${mito(300,470,-15)}${mito(90,140,30)}${cen}
<rect x="476" y="40" width="372" height="460" rx="14" fill="#3d9a3d"/><rect x="492" y="56" width="340" height="428" rx="10" fill="#e8fbd8"/>
<rect x="560" y="200" width="220" height="170" rx="40" fill="#7cc8ff" opacity=".75"/>
<circle cx="530" cy="290" r="34" fill="#e6d6ff" stroke="#9b6bff" stroke-width="4"/>${chl}
<rect x="826" y="250" width="40" height="8" fill="#ffd23f"/><rect x="826" y="350" width="40" height="8" fill="#ffd23f"/>
${ptr.map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#16351f" stroke-width="2.5"/>`).join('')}
${marks.map(([n,x,y])=>`<g class="mk" data-n="${n}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="15" fill="#1d6b2c" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" ${F}>${n}</text></g>`).join('')}
</svg>`;})();
const MCQ=[
 ['Which structures are found in ALL cells?',['Plasma membrane, cytosol, chromosomes, ribosomes','Nucleus, mitochondria, ER, Golgi','Cell wall, chloroplasts, central vacuole','Lysosomes, centrosomes, flagella'],'Every cell, prokaryote or eukaryote, has these four.',0],
 ['Where is the DNA of a prokaryotic cell?',['In the nucleoid region','In the nucleus','In the Golgi','In the mitochondria only'],'Prokaryotes have no nucleus.',1],
 ['Which organisms are prokaryotes?',['Bacteria and archaea','Plants and animals','Fungi and protists','All eukaryotes'],'Domains Bacteria and Archaea.',1],
 ['Compared with eukaryotic cells, prokaryotic cells are generally…',['Smaller, with no membrane-bound organelles','Larger, with more organelles','The same size, with a nucleus','Larger, with no ribosomes'],'Eukaryotes have a nucleus and membrane-bound organelles.',1],
 ['Which are ENERGY organelles?',['Mitochondria and chloroplasts','Golgi and ER','Lysosomes and vacuoles','Nucleus and nucleolus'],'The others listed are part of the endomembrane system.',2],
 ['Which is NOT part of the endomembrane system?',['Mitochondrion','Nuclear envelope','Golgi complex','Lysosome'],'Mitochondria are energy organelles.',2],
 ['Which is a benefit of compartmentalization?',['It prevents interfering reactions from occurring in the same location','It removes the need for membranes','It makes cells larger','It stops all metabolism'],'It also increases surface area for reactions.',3],
 ['How do folded internal membranes help a cell?',['They increase surface area for reactions','They decrease surface area','They block reactions','They store DNA'],'The cristae of mitochondria are a great example.',3],
 ['Which structures are found in plant cells but NOT animal cells?',['Cell wall, central vacuole, chloroplasts, plasmodesmata','Lysosomes and centrosomes','Ribosomes and mitochondria','Plasma membrane and cytosol'],'Animal cells have lysosomes, centrosomes and flagella instead.',4],
 ['Which structures are unique to animal cells (from your notes)?',['Lysosomes, centrosomes, flagella','Cell wall and chloroplasts','Central vacuole and plasmodesmata','Ribosomes and nucleus'],'Plants have their own unique set.',4],
 ['The nuclear envelope is…',['A double membrane with pores that regulate what enters and exits','A single membrane with no openings','Made of cellulose','Only found in prokaryotes'],'Pores control the traffic of materials.',5],
 ['What is made in the nucleolus?',['Ribosomal RNA (rRNA)','Lipids','ATP','Glucose'],'rRNA combines with proteins to form ribosome subunits.',6],
 ['How do ribosome subunits get out of the nucleus?',['Through the nuclear pores','By breaking the envelope','Through the Golgi','They never leave'],'They assemble into ribosomes in the cytoplasm.',6],
 ['What does a ribosome do?',['Synthesizes proteins by translating mRNA','Makes lipids','Digests old organelles','Stores water'],'Ribosomes are made of rRNA and protein.',7],
 ['Proteins made by FREE ribosomes usually…',['Function within the cytosol (like enzymes)','Are secreted from the cell','Become part of the cell wall','Go into lysosomes only'],'Bound ribosomes make proteins that can be secreted.',7],
 ['A protein that will be secreted from the cell is most likely made by…',['Ribosomes bound to the ER','Free ribosomes in the cytosol','The nucleolus','The smooth ER'],'It then leaves in transport vesicles.',7],
 ['What is the difference between rough and smooth ER?',['Rough ER has bound ribosomes; smooth ER has none','Smooth ER has ribosomes; rough ER has none','Rough ER makes lipids; smooth ER makes proteins','There is no difference'],'Ribosomes give rough ER its "rough" look.',8],
 ['Which is a function of the smooth ER?',['Synthesizing lipids and detoxifying the cell','Making ribosomes','Translating mRNA','Photosynthesis'],'It also metabolizes carbohydrates.',8],
 ['The cis face of the Golgi…',['Receives vesicles from the ER','Sends vesicles to the plasma membrane','Makes rRNA','Contains chlorophyll'],'The trans face ships vesicles out.',9],
 ['Which is a function of the Golgi complex?',['Modifying, sorting and tagging materials, then packaging them in vesicles','Synthesizing rRNA','Making ATP by respiration','Breaking down H₂O₂'],'It also ensures proteins are folded/modified correctly.',9],
 ['Lysosomes contain…',['Hydrolytic enzymes that break down macromolecules','Chlorophyll','DNA only','Ribosomes'],'They hydrolyze macromolecules in animal cells.',10],
 ['Autophagy is when…',['Lysosomes recycle the cell\'s own organic materials','A cell eats another cell','Ribosomes leave the nucleus','Water leaves a vacuole'],'It lets the cell renew itself.',10],
 ['Peroxisomes…',['Produce H₂O₂ in their reactions and then break it down to water','Make proteins for secretion','Store starch','Pump out extra water'],'They are membrane-bound metabolic compartments like lysosomes.',10],
 ['A food vacuole forms by…',['Phagocytosis (cell eating)','Exocytosis','Osmosis','Translation'],'Then it is digested by lysosomes.',11],
 ['The central vacuole of a plant cell is important for…',['Turgor pressure','Making ribosomes','Cellular respiration','Cell division'],'It holds water and inorganic ions.',11],
 ['A contractile vacuole…',['Maintains water levels in a cell','Digests food','Makes lipids','Holds chromosomes'],'It pumps extra water out.',11],
 ['The endosymbiont theory states that…',['An early eukaryotic cell engulfed a prokaryotic cell that became an endosymbiont','Mitochondria formed from the nucleus','Chloroplasts came from the Golgi','Prokaryotes evolved from eukaryotes'],'The engulfed cell and host became one functional organism.',12],
 ['Which is evidence for the endosymbiont theory?',['Mitochondria and chloroplasts have double membranes, their own ribosomes and circular DNA','Mitochondria have no DNA','Chloroplasts are made by the ER','Mitochondria are found in prokaryotes'],'They can also function on their own.',12],
 ['The folds of the inner mitochondrial membrane are called…',['Cristae','Grana','Cisternae','Thylakoids'],'Cristae increase surface area.',13],
 ['The space between the inner and outer mitochondrial membranes is the…',['Intermembrane space','Matrix','Stroma','Lumen'],'The matrix is enclosed by the inner membrane.',13],
 ['Where does the Krebs cycle take place?',['Mitochondrial matrix','Intermembrane space','Stroma','Cytosol'],'The matrix also has mtDNA and ribosomes.',14],
 ['Which cell would likely have the MOST mitochondria?',['A muscle cell','A skin cell that rarely divides','A red blood cell','A fat storage cell'],'Cells that move/contract have high metabolic activity.',14],
 ['In a chloroplast, the light-dependent reactions happen in the…',['Thylakoids (grana)','Stroma','Matrix','Cristae'],'Thylakoids stack into grana.',15],
 ['The Calvin cycle takes place in the…',['Stroma','Thylakoid membrane','Intermembrane space','Nucleolus'],'The stroma is the fluid around the thylakoids.',15],
 ['Which is a function of the cytoskeleton?',['Anchoring organelles and moving vesicles with motor proteins','Making proteins','Storing genetic information','Photosynthesis'],'It also gives structural and mechanical support.',16],
 ['Microtubules are made of the protein…',['Tubulin','Actin','Myosin','Keratin'],'They are hollow rods that grow from the centrosome.',17],
 ['Which is a job of microtubules?',['Separating chromosomes during cell division','Forming the nuclear lamina','Muscle contraction with myosin','Making rRNA'],'They also act as tracks and build cilia and flagella.',17],
 ['Microfilaments are made of ___ and work with ___ in muscle contraction.',['actin; myosin','tubulin; kinesin','keratin; actin','myosin; tubulin'],'They also form the contractile ring during division.',18],
 ['Which cytoskeleton fiber forms the cleavage furrow\'s contractile ring?',['Microfilaments','Microtubules','Intermediate filaments','Cilia'],'Actin pinches the animal cell in two.',18],
 ['Intermediate filaments…',['Are permanent structures that anchor the nucleus and form the nuclear lamina','Are hollow tubes of tubulin','Make up cilia','Are broken down every few seconds'],'They are not assembled and broken down as fast as the others.',19],
 ['Put the secretory pathway in order.',['Rough ER ribosome → vesicle → Golgi → vesicle → plasma membrane','Golgi → rough ER → nucleus → membrane','Plasma membrane → Golgi → ER → nucleus','Lysosome → Golgi → ER → ribosome'],'The protein leaves the cell by exocytosis.',20]
];
const FRQS=[
 {title:'Practice FRQ #1: The secretory pathway',prompt:'Pancreas cells make large amounts of digestive enzymes (proteins) that are secreted out of the cell. A researcher labels newly made enzyme molecules and tracks where they go inside the cell.',
  parts:[['a','Identify the type of ribosome that makes these enzymes and explain your choice.','<b>Ribosomes bound to the rough ER.</b> Proteins made by bound ribosomes can be <b>secreted</b> from the cell, while free ribosomes make proteins that generally work in the cytosol.'],
   ['b','Describe the path of the enzyme from where it is made to outside the cell.','Rough ER → <b>transport vesicle</b> → <b>cis face of the Golgi</b> (modified, sorted, tagged) → <b>trans face</b> → new vesicle → travels (along the cytoskeleton) to the <b>plasma membrane</b> → released by <b>exocytosis</b>.'],
   ['c','Predict what would happen to secretion if the Golgi complex could not function. Justify.','Secretion would <b>decrease or stop</b>. The enzymes would not be <b>modified, sorted and packaged</b> into vesicles headed to the plasma membrane, so they could not be released (or would be misfolded/mis-tagged).']]},
 {title:'Practice FRQ #2: Mitochondria',prompt:'Scientists compare cells from the heart muscle and from the outer skin.',
  parts:[['a','Predict which cell type has more mitochondria and justify your prediction.','<b>Heart muscle cells.</b> The number of mitochondria correlates with <b>metabolic activity</b>; cells that contract constantly need lots of <b>ATP</b> from cellular respiration.'],
   ['b','Explain how the structure of the inner mitochondrial membrane helps its function.','The inner membrane is folded into <b>cristae</b>, which <b>increase surface area</b> for the reactions of respiration and divide the mitochondrion into compartments (intermembrane space and <b>matrix</b>).'],
   ['c','Describe TWO pieces of evidence that mitochondria were once free-living prokaryotes.','Any two: a <b>double membrane</b>, their own <b>ribosomes</b>, <b>circular DNA</b>, and they are <b>capable of functioning on their own</b> (endosymbiont theory).']]}
];
//@@INIT
  build('cells',buildCells);build('tour',buildTour);build('nucleus',buildNucleus);build('endo',buildEndo);build('energy',buildEnergy);build('cyto',buildCyto);
  build('together',()=>buildTogether(false));build('finale',()=>buildTogether(true));
