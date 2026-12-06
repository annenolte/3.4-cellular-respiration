//@@TITLE
Pip's Macromolecules Deep Dive
//@@CSS
.c-carb{background:#e08a00}.c-lip{background:#e0b000;color:#3a2400}.c-nuc{background:#7a3fe0}.c-pro{background:#d6336c}.c-mono{background:#2f8fff}.c-poly{background:#2fa36b}.c-h2o{background:#2f8fff}
//@@FINAL
    <div class="col lr"><h3>① Carbohydrates</h3><p class="where">📍 Topic 1.4 · C, H, O</p><p>Monosaccharides (glucose) → disaccharides (sucrose) → polysaccharides: <b>starch, glycogen</b> (storage), <b>cellulose, chitin</b> (structure).</p></div>
    <div class="col cc"><h3>② Lipids</h3><p class="where">📍 Topic 1.5 · nonpolar</p><p>No true polymers. <b>Fats</b> (glycerol + 3 fatty acids), <b>phospholipids</b> (membranes), <b>steroids</b> (4 fused rings).</p></div>
    <div class="col ox"><h3>③ Nucleic acids</h3><p class="where">📍 Topic 1.6 · DNA & RNA</p><p>Nucleotide = phosphate + sugar + base. DNA: double helix, antiparallel, A–T & C–G. RNA: single strand, A–U.</p></div>
    <div class="col fe"><h3>④ Proteins</h3><p class="where">📍 Topic 1.7 · C, H, O, N, S</p><p>Amino acids + peptide bonds → polypeptides. 4 levels of structure. <b>Shape determines function!</b></p></div>
//@@H1
PIP'S <span>MACROMOLECULES</span> DEEP DIVE
//@@INTRO
Everything from Unit 1, Topics 1.4–1.7: carbohydrates, lipids, nucleic acids and proteins. Build them atom by atom and see how their structure decides what they do!
//@@HINT
about 10½ min · 🔊 sound on · Space = play/pause · N/P = next/prev chapter · ←/→ = skip 5s · C = chapters · I = notes · Q = quiz
//@@CONTENT
const TOTAL=626;
const PARTS={1:['Part 1 · Carbohydrates','#ffe0b0'],2:['Part 2 · Lipids','#fff3a8'],3:['Part 3 · Nucleic acids','#e3d4ff'],4:['Part 4 · Proteins','#ffd0e0'],5:['Wrap-up','#bff0d8']};
const CHAPTERS=[
  {t:0,  p:1,name:'Biological macromolecules'},
  {t:30, p:1,name:'Carbohydrates & monosaccharides'},
  {t:58, p:1,name:'Disaccharides'},
  {t:82, p:1,name:'Storage polysaccharides'},
  {t:106,p:1,name:'Structural polysaccharides'},
  {t:128,p:2,name:'Lipids'},
  {t:150,p:2,name:'Fats'},
  {t:176,p:2,name:'Saturated vs unsaturated'},
  {t:200,p:2,name:'Phospholipids'},
  {t:226,p:2,name:'Steroids'},
  {t:246,p:3,name:'Nucleic acids'},
  {t:268,p:3,name:'Nucleotides'},
  {t:292,p:3,name:'Nitrogenous bases'},
  {t:318,p:3,name:'Sugars & the 5′ carbon'},
  {t:344,p:3,name:'Polynucleotides'},
  {t:372,p:3,name:'DNA'},
  {t:398,p:3,name:'RNA'},
  {t:418,p:4,name:'Proteins & amino acids'},
  {t:446,p:4,name:'Side chains (R groups)'},
  {t:468,p:4,name:'Peptide bonds & polypeptides'},
  {t:496,p:4,name:'Functions of proteins'},
  {t:518,p:4,name:'Primary & secondary structure'},
  {t:546,p:4,name:'Tertiary & quaternary structure'},
  {t:574,p:5,name:'Putting it all together'},
  {t:600,p:5,name:'Recap'}
];
const CAPS=[
  [0.5,6,"Hiya, it's Pip! 🌱 Welcome to the BIOLOGICAL MACROMOLECULES: Topics 1.4 to 1.7!"],
  [6,12,"Life is built from four big kinds of molecules: CARBOHYDRATES, LIPIDS, NUCLEIC ACIDS and PROTEINS."],
  [12,18,"Many are POLYMERS: long chains built from small repeating units called MONOMERS. 🔗"],
  [18,24,"Monomers join by a DEHYDRATION reaction: an –OH and an –H leave as WATER to make each bond. 💧"],
  [24,30,"And HYDROLYSIS breaks the bonds by adding water back. Let's meet each molecule!"],
  [30.8,36,"CARBOHYDRATES include SUGARS and polymers of sugars. They're made of C, H and O."],
  [36,42,"They contain a CARBONYL group (C=O) and many HYDROXYL groups (–OH)."],
  [42,48,"MONOSACCHARIDES are simple sugars, with formulas in multiples of CH₂O. The most common: GLUCOSE, C₆H₁₂O₆!"],
  [48,53,"Glucose is nutrients and fuel for cells: it's used in CELLULAR RESPIRATION. ⚡"],
  [53,58,"Monosaccharides can also be building blocks for amino acids, and monomers for bigger sugars."],
  [58.8,64,"A DISACCHARIDE is two monosaccharides joined together by a covalent bond."],
  [64,70,"The most common is SUCROSE (table sugar). Its monomers: GLUCOSE + FRUCTOSE."],
  [70,76,"Watch: they join by dehydration, and a water molecule pops out! 💧"],
  [76,82,"Plants transfer carbohydrates from their roots to their leaves in the form of sucrose. 🌱"],
  [82.8,88,"POLYSACCHARIDES are polymers with MANY sugars joined by dehydration reactions."],
  [88,94,"STORAGE polysaccharides save sugar for later. Plants store STARCH, a polymer of glucose monomers. 🥔"],
  [94,100,"Starch lets plants store their excess glucose."],
  [100,106,"Animals store GLYCOGEN, also a polymer of glucose, in their LIVER and MUSCLE cells. 💪"],
  [106.8,112,"STRUCTURAL polysaccharides build things!"],
  [112,118,"CELLULOSE is a tough substance that forms PLANT CELL WALLS. Its straight chains line up side by side."],
  [118,128,"CHITIN forms the EXOSKELETON of arthropods, like this beetle. 🪲"],
  [128.8,134,"LIPIDS! They're a class of molecules that do NOT include true polymers."],
  [134,140,"They're generally small, so they're often not considered true macromolecules."],
  [140,145,"Lipids are NONPOLAR and HYDROPHOBIC: they don't mix with water. See the oil drop? 🫧"],
  [145,150,"Three types to know: FATS, PHOSPHOLIPIDS and STEROIDS."],
  [150.8,156,"FATS are composed of GLYCEROL and FATTY ACIDS."],
  [156,162,"Glycerol is classified as an alcohol: it has three HYDROXYL groups (–OH)."],
  [162,168,"A fatty acid is a long CARBON CHAIN with a CARBOXYL group (–COOH) at one end."],
  [168,176,"Three fatty acids join one glycerol by ESTER LINKAGES: bonds between a hydroxyl and a carboxyl. Out pop 3 waters!"],
  [176.8,182,"Each fatty acid is SATURATED or UNSATURATED."],
  [182,188,"SATURATED: no double bonds between carbons, so more hydrogen. Think: saturated with hydrogen! 🧈"],
  [188,194,"UNSATURATED: one or more C=C double bonds, which put KINKS in the chain. 🫒"],
  [194,200,"Straight saturated chains pack tightly together. Kinked chains can't pack as closely."],
  [200.8,206,"PHOSPHOLIPIDS are the major component of CELL MEMBRANES."],
  [206,212,"Two fatty acids are attached to a glycerol and a PHOSPHATE group."],
  [212,218,"The HEAD is HYDROPHILIC (water-loving). The TAILS are HYDROPHOBIC (water-fearing)."],
  [218,226,"In water they assemble as a BILAYER: heads face the water, tails hide inside. 🫧"],
  [226.8,232,"STEROIDS are lipids that have FOUR FUSED RINGS."],
  [232,238,"The unique groups attached to the rings determine the type of steroid."],
  [238,246,"Example: TESTOSTERONE! The same four-ring skeleton with its own special groups."],
  [246.8,252,"NUCLEIC ACIDS: polymers made of NUCLEOTIDE monomers. 🧬"],
  [252,258,"They STORE, TRANSMIT and EXPRESS hereditary information."],
  [258,268,"Two forms: DEOXYRIBONUCLEIC ACID (DNA) and RIBONUCLEIC ACID (RNA). Nucleotides → polynucleotides → nucleic acids!"],
  [268.8,274,"A NUCLEOTIDE has 3 parts. Let's build one!"],
  [274,280,"① a NITROGENOUS BASE…"],
  [280,286,"② a five-carbon sugar (a PENTOSE)…"],
  [286,292,"③ and a PHOSPHATE group. In a polynucleotide, each monomer has only ONE phosphate."],
  [292.8,298,"Nitrogenous bases come in two types: PYRIMIDINES and PURINES."],
  [298,304,"PYRIMIDINES have ONE ring of 6 atoms: CYTOSINE, THYMINE and URACIL."],
  [304,310,"THYMINE is only found in DNA. URACIL is only found in RNA."],
  [310,318,"PURINES have a 6-atom ring bonded to a 5-atom ring: ADENINE and GUANINE. Two rings = purine!"],
  [318.8,324,"A sugar is bonded to the base. In DNA it's DEOXYRIBOSE; in RNA it's RIBOSE."],
  [324,330,"They differ in structure: ribose has an –OH on its 2′ carbon; deoxyribose has just an H there."],
  [330,337,"Number the carbons: start at the carbon right of the oxygen, then go clockwise. The ′ (prime) means a sugar carbon."],
  [337,344,"A phosphate is added to the 5′ CARBON to make a nucleotide. Without the phosphate, it's a NUCLEOSIDE."],
  [344.8,350,"Phosphate groups link neighboring nucleotides with PHOSPHODIESTER LINKAGES."],
  [350,356,"That builds a SUGAR-PHOSPHATE BACKBONE, with the nitrogenous bases sticking out."],
  [356,362,"The strand has DIRECTIONALITY: a 5′ PHOSPHATE end and a 3′ HYDROXYL end. 5′ → 3′!"],
  [362,372,"The base sequence is unique for each gene. It dictates the amino acid sequence → primary structure → 3D structure of a protein!"],
  [372.8,378,"DNA has TWO polynucleotides twisted into a DOUBLE HELIX."],
  [378,384,"The strands are ANTIPARALLEL: they run in opposite directions."],
  [384,390,"They're held together by HYDROGEN BONDS between the bases."],
  [390,398,"ADENINE binds THYMINE, and CYTOSINE binds GUANINE. A–T, C–G!"],
  [398.8,404,"RNA is a SINGLE-STRANDED polynucleotide."],
  [404,410,"It's variable in shape, because bases WITHIN the same RNA strand can pair up and fold it."],
  [410,418,"In RNA, ADENINE bonds to URACIL, and CYTOSINE bonds to GUANINE."],
  [418.8,424,"PROTEINS! Polypeptides (polymers of AMINO ACIDS) folded into a 3D shape."],
  [424,430,"They're made of C, H, O, N and S. And remember: SHAPE determines FUNCTION!"],
  [430,436,"An AMINO ACID has an AMINO group and a CARBOXYL group, both attached to a central carbon."],
  [436,446,"R is the variable SIDE CHAIN. There are 20 different amino acids, each with a unique R!"],
  [446.8,452,"The side chain's physical and chemical properties make each amino acid unique."],
  [452,458,"Side chains can be NONPOLAR (hydrophobic), POLAR (hydrophilic), or CHARGED/IONIC (hydrophilic)."],
  [458,468,"Side chains interact with each other, and those interactions determine the SHAPE and FUNCTION of the protein."],
  [468.8,474,"To form a PEPTIDE BOND, the carboxyl group of one amino acid lines up next to the amino group of another."],
  [474,480,"It's a DEHYDRATION reaction: out pops a water molecule! 💧"],
  [480,486,"Many amino acids linked by peptide bonds make a POLYPEPTIDE: a repetitive backbone with side chains sticking out."],
  [486,496,"Each end is chemically unique: a free AMINO group (N-terminus) and a free CARBOXYL group (C-terminus)."],
  [496.8,502,"Proteins do so many jobs! ANTIBODIES help protect the body from disease. 🛡️"],
  [502,507,"ENZYMES carry out chemical reactions. MESSENGERS (like hormones) transmit signals."],
  [507,512,"STRUCTURAL proteins provide support. TRANSPORT/STORAGE proteins carry small molecules through the body."],
  [512,518,"Quick! How is a polypeptide's unique sequence of amino acids determined? By GENES! 🧬"],
  [518.8,524,"Protein structure has FOUR levels. PRIMARY: the linear chain of amino acids."],
  [524,530,"The primary structure is determined by genes, and it dictates the secondary and tertiary forms."],
  [530,536,"SECONDARY: coils and folds from HYDROGEN BONDS within the polypeptide BACKBONE."],
  [536,541,"The α HELIX: hydrogen bonds between every 4th amino acid. 🌀"],
  [541,546,"The β PLEATED SHEET: hydrogen bonds between chains lying side by side."],
  [546.8,552,"TERTIARY: the 3D folding from interactions between the SIDE CHAINS."],
  [552,558,"It's reinforced by HYDROPHOBIC interactions and DISULFIDE BRIDGES: covalent S–S bonds between two cysteines."],
  [558,564,"QUATERNARY: two or more polypeptides associate. Only some proteins have this level."],
  [564,574,"All four levels of structure determine the protein's FUNCTION. Change the shape, change the function!"],
  [574.8,580,"Let's put it ALL together! Four macromolecules, four kinds of building blocks."],
  [580,586,"CARBS: C, H, O · monosaccharide → polysaccharide. LIPIDS: C, H, O (+P) · glycerol & fatty acids, no true polymers."],
  [586,593,"PROTEINS: C, H, O, N, S · amino acids → polypeptides. NUCLEIC ACIDS: C, H, O, N, P · nucleotides → DNA & RNA."],
  [593,600,"Monomers join by DEHYDRATION and split by HYDROLYSIS. 🔗💧"],
  [600.8,606.5,"You did it! 🎉 Carbs for fuel and structure, lipids for storage and membranes."],
  [606.5,613,"Nucleic acids store genetic info, and proteins do the work. Shape determines function!"],
  [613,624,"Now hit REVIEW QUIZ! Label the diagram, try practice questions, and tackle the practice FRQs. 📝"]
];
const ch=(c,txt,sub)=>`<span class="chip ${c}">${txt}${sub?`<i>${sub}</i>`:''}</span>`;
const op=x=>`<span class="op">${x}</span>`;
const chart=`<table class="cmp sum"><tr><td></td><th style="background:#e08a00">Carbohydrates</th><th style="background:#d6336c">Proteins</th><th style="background:#c79a00">Lipids</th><th style="background:#7a3fe0">Nucleic acids</th></tr>
<tr><td>Elements</td><td>C, H, O</td><td>C, H, O, N, S</td><td>C, H, O (P in phospholipids)</td><td>C, H, O, N, P</td></tr>
<tr><td>Monomer</td><td>monosaccharide</td><td>amino acids</td><td>glycerol & fatty acids</td><td>nucleotides</td></tr>
<tr><td>Polymer</td><td>polysaccharide</td><td>polypeptides</td><td>no true polymers</td><td>DNA, RNA</td></tr></table>`;
const levels=`<table class="cmp sum"><tr><td></td><th style="background:#d6336c">What it is</th><th style="background:#7a3fe0">Held by</th></tr>
<tr><td>Primary</td><td>linear chain of amino acids</td><td>peptide bonds (set by genes)</td></tr>
<tr><td>Secondary</td><td>α helix, β pleated sheet</td><td>H bonds in the backbone</td></tr>
<tr><td>Tertiary</td><td>3D folding</td><td>side-chain interactions, hydrophobic interactions, disulfide bridges</td></tr>
<tr><td>Quaternary</td><td>2+ polypeptides together</td><td>only some proteins</td></tr></table>`;
const dnaRna=`<table class="cmp sum"><tr><td></td><th style="background:#7a3fe0">DNA</th><th style="background:#ff6fae">RNA</th></tr>
<tr><td>Sugar</td><td>deoxyribose</td><td>ribose</td></tr><tr><td>Bases</td><td>A, T, C, G</td><td>A, U, C, G</td></tr>
<tr><td>Strands</td><td>2 (double helix, antiparallel)</td><td>1 (variable shape)</td></tr><tr><td>Pairs</td><td>A–T, C–G</td><td>A–U, C–G</td></tr></table>`;
const INFO=[
 `<h2>Biological macromolecules</h2><div class="where">📍 Topics 1.4–1.7</div><ul>
  <li>Four kinds: <b>carbohydrates, lipids, nucleic acids, proteins</b>.</li>
  <li>Most are <b>polymers</b> made of repeating <b>monomers</b>.</li>
  <li><b>Dehydration reaction:</b> joins monomers; a water molecule is removed.</li>
  <li><b>Hydrolysis:</b> breaks polymers apart by adding water.</li></ul>`,
 `<h2>Carbohydrates</h2><div class="where">📍 Topic 1.4 · C, H, O</div><ul>
  <li>Include <b>sugars and polymers of sugars</b>.</li>
  <li>Contain a <b>carbonyl group</b> and many <b>hydroxyl groups</b>.</li>
  <li><b>Monosaccharides:</b> simple sugars; formulas are multiples of <b>CH₂O</b>. Most common: <b>glucose</b>.</li>
  <li>Nutrients and fuel for cells (used in <b>cellular respiration</b>); building blocks for amino acids; monomers for di- and polysaccharides.</li></ul>
  <div class="quiz"><b>Practice:</b> a 4-carbon monosaccharide → (CH₂O)×4 = <b>C₄H₈O₄</b> (threose).</div>`,
 `<h2>Disaccharides</h2><div class="where">📍 two sugars</div><ul>
  <li><b>Disaccharide:</b> two monosaccharides joined by a <b>covalent bond</b>.</li>
  <li>Most common: <b>sucrose</b> = <b>glucose + fructose</b>.</li>
  <li>Plants transfer carbohydrates from roots to leaves in the form of sucrose.</li></ul>`,
 `<h2>Storage polysaccharides</h2><div class="where">📍 sugar savings accounts</div><ul>
  <li><b>Polysaccharide:</b> polymer with many sugars joined via <b>dehydration reactions</b>.</li>
  <li>Plants store <b>starch</b> (polymer of glucose): lets them store excess glucose.</li>
  <li>Animals store <b>glycogen</b> (polymer of glucose) in <b>liver and muscle cells</b>.</li></ul>`,
 `<h2>Structural polysaccharides</h2><div class="where">📍 building materials</div><ul>
  <li><b>Cellulose:</b> tough substance that forms <b>plant cell walls</b>.</li>
  <li><b>Chitin:</b> forms the <b>exoskeleton of arthropods</b>.</li></ul>`,
 `<h2>Lipids</h2><div class="where">📍 Topic 1.5</div><ul>
  <li>Class of molecules that do <b>not include true polymers</b>.</li>
  <li>Generally small; often not considered a macromolecule.</li>
  <li>Lipids are <b>nonpolar</b> and <b>hydrophobic</b>.</li>
  <li>Types: <b>fats, phospholipids, steroids</b>.</li></ul>`,
 `<h2>Fats</h2><div class="where">📍 glycerol + fatty acids</div><ul>
  <li><b>Glycerol:</b> an alcohol (hydroxyl groups).</li>
  <li><b>Fatty acids:</b> long carbon chains with a <b>carboxyl group</b> at one end.</li>
  <li><b>3 fatty acids</b> join a glycerol via <b>ester linkages</b>: bonds between a hydroxyl and a carboxyl group.</li></ul>`,
 `<h2>Saturated vs unsaturated</h2><div class="where">📍 fatty acid tails</div><ul>
  <li><b>Saturated:</b> no double bonds between carbons → more hydrogen ("saturated with hydrogen"); straight chains.</li>
  <li><b>Unsaturated:</b> one or more <b>C=C double bonds</b> → kinks in the chain.</li></ul>`,
 `<h2>Phospholipids</h2><div class="where">📍 cell membranes</div><ul>
  <li>Major component of <b>cell membranes</b>.</li>
  <li><b>Two fatty acids</b> attached to a <b>glycerol</b> and a <b>phosphate</b>.</li>
  <li><b>Head:</b> hydrophilic. <b>Tails:</b> hydrophobic.</li>
  <li>Assemble as a <b>bilayer</b> in water.</li></ul>`,
 `<h2>Steroids</h2><div class="where">📍 four fused rings</div><ul>
  <li>Lipids that have <b>four fused rings</b>.</li>
  <li>Unique groups attached to the rings determine the type of steroid.</li>
  <li>Example: <b>testosterone</b>.</li></ul>`,
 `<h2>Nucleic acids</h2><div class="where">📍 Topic 1.6</div><ul>
  <li><b>Polymers</b> made of <b>nucleotide</b> monomers.</li>
  <li>Function: <b>store, transmit and express</b> hereditary information.</li>
  <li>Two forms: <b>DNA</b> (deoxyribonucleic acid) and <b>RNA</b> (ribonucleic acid).</li>
  <li>Nucleotides → polynucleotides → nucleic acids.</li></ul>`,
 `<h2>Nucleotides</h2><div class="where">📍 the monomer</div><ul>
  <li>3 parts: <b>nitrogenous base</b>, <b>five-carbon sugar (pentose)</b>, <b>phosphate group(s)</b>.</li>
  <li>In polynucleotides each monomer has only <b>one</b> phosphate group.</li></ul>`,
 `<h2>Nitrogenous bases</h2><div class="where">📍 pyrimidines & purines</div><ul>
  <li><b>Pyrimidines:</b> one ring with 6 atoms: <b>cytosine, thymine, uracil</b>.</li>
  <li><b>Thymine:</b> only in DNA. <b>Uracil:</b> only in RNA.</li>
  <li><b>Purines:</b> a 6-atom ring bonded to a 5-atom ring: <b>adenine, guanine</b>.</li></ul>`,
 `<h2>Sugars & the 5′ carbon</h2><div class="where">📍 pentose sugars</div><ul>
  <li>DNA: <b>deoxyribose</b>. RNA: <b>ribose</b>. They differ in structure (ribose has –OH on the 2′ carbon) and function.</li>
  <li>Number the carbons: start right of the ring oxygen, go clockwise. ′ = a sugar carbon.</li>
  <li>A phosphate is added to the <b>5′ carbon</b> to form a nucleotide.</li>
  <li><b>Nucleoside:</b> the portion without the phosphate group.</li></ul>`,
 `<h2>Polynucleotides</h2><div class="where">📍 a strand</div><ul>
  <li>Phosphate groups link adjacent nucleotides: <b>phosphodiester linkage</b>.</li>
  <li><b>Sugar-phosphate backbone</b> with nitrogenous bases attached.</li>
  <li><b>Directionality:</b> 5′ phosphate end → 3′ hydroxyl end.</li>
  <li>Base sequence is unique for each gene → dictates AA sequence → primary structure → 3D structure of a protein.</li></ul>`,
 `<h2>DNA</h2><div class="where">📍 double helix</div><ul>
  <li>Two polynucleotides forming a <b>double helix</b>.</li>
  <li>Strands are <b>antiparallel</b>.</li>
  <li>Held together by <b>hydrogen bonds</b> between bases.</li>
  <li><b>A–T</b> and <b>C–G</b>.</li></ul>
  <div class="quiz"><b>Practice:</b> 5′-CATGTCAAC-3′ → complement <b>3′-GTACAGTTG-5′</b></div>`,
 `<h2>RNA</h2><div class="where">📍 single strand</div><ul>
  <li><b>Single-stranded</b> polynucleotide.</li>
  <li><b>Variable in shape</b>, due to base pairing within the RNA.</li>
  <li><b>A–U</b> and <b>C–G</b>.</li></ul>${dnaRna}`,
 `<h2>Proteins & amino acids</h2><div class="where">📍 Topic 1.7 · C, H, O, N, S</div><ul>
  <li><b>Protein:</b> polypeptides (polymers of amino acids) folded into a 3D shape.</li>
  <li><b>Shape determines function.</b></li>
  <li><b>Amino acid:</b> an <b>amino group</b> and a <b>carboxyl group</b>; <b>R</b> = variable side chain.</li>
  <li><b>20</b> different amino acids.</li>
  <li>Amino acid → peptide → polypeptide → protein.</li></ul>`,
 `<h2>Side chains (R groups)</h2><div class="where">📍 what makes each AA unique</div><ul>
  <li>Unique properties come from the side chain's <b>physical and chemical properties</b>.</li>
  <li>Groups: <b>nonpolar</b> (hydrophobic), <b>polar</b> (hydrophilic), <b>charged/ionic</b> (hydrophilic).</li>
  <li>Side chains interact, which determines <b>shape and function</b>.</li></ul>`,
 `<h2>Peptide bonds & polypeptides</h2><div class="where">📍 dehydration reaction</div><ul>
  <li>Carboxyl group of one AA positioned next to the amino group of another → <b>peptide bond</b> (dehydration reaction).</li>
  <li><b>Polypeptide:</b> many AA linked by peptide bonds; repetitive backbone with side chains.</li>
  <li>Unique sequence and <b>directionality</b>: free amino group (<b>N-terminus</b>) and free carboxyl group (<b>C-terminus</b>).</li></ul>`,
 `<h2>Functions of proteins</h2><div class="where">📍 jobs</div><ul>
  <li><b>Antibody:</b> protect the body from disease.</li>
  <li><b>Enzyme:</b> carry out chemical reactions / assist in creating new molecules.</li>
  <li><b>Messenger:</b> transmit signals (hormones).</li>
  <li><b>Structural:</b> provide structure and support.</li>
  <li><b>Transport/storage:</b> bind and carry small atoms and molecules.</li></ul>
  <div class="term"><b>Think-pair-share:</b> the AA sequence of a polypeptide is determined by <b>genes</b>.</div>`,
 `<h2>Primary & secondary structure</h2><div class="where">📍 levels 1 and 2</div><ul>
  <li><b>Primary:</b> linear chain of AA; determined via genes; dictates secondary and tertiary forms.</li>
  <li><b>Secondary:</b> coils and folds due to <b>hydrogen bonding within the backbone</b>.</li>
  <li><b>α helix:</b> H bonds between every 4th AA.</li>
  <li><b>β pleated sheet:</b> H bonds between polypeptide chains lying side by side.</li></ul>`,
 `<h2>Tertiary & quaternary structure</h2><div class="where">📍 levels 3 and 4</div><ul>
  <li><b>Tertiary:</b> 3D folding due to interactions between <b>side chains</b>; reinforced by <b>hydrophobic interactions</b> and <b>disulfide bridges</b> (covalent bond between sulfur atoms of two cysteines).</li>
  <li><b>Quaternary:</b> association of two or more polypeptides; found in only some proteins.</li>
  <li>All four levels determine the protein's function.</li></ul>${levels}`,
 `<h2>Putting it all together</h2><div class="where">📍 Topics 1.4–1.7</div>${chart}`,
 `<h2>Recap</h2><ul><li><b>Carbs:</b> glucose → sucrose → starch, glycogen, cellulose, chitin</li><li><b>Lipids:</b> fats (sat./unsat.), phospholipids (bilayer), steroids (4 rings)</li><li><b>Nucleic acids:</b> nucleotides; DNA (A–T, C–G, antiparallel) & RNA (A–U)</li><li><b>Proteins:</b> amino acids, peptide bonds, 4 levels of structure; shape → function</li></ul>
  <div class="quiz"><b>Next:</b> press 📝 to label the diagram, try practice questions, and practice the FRQs!</div>`
];
const CARDS=[
  {a:24.4,b:30,html:`<div class="pixhead">BUILD IT UP, BREAK IT DOWN</div><div class="oil"><div class="r"><big>DEHYDRATION</big>monomers join · water OUT 💧</div><div class="o"><big>HYDROLYSIS</big>polymer splits · water IN 💧</div></div>`},
  {a:53.4,b:58,html:`<div class="pixhead">PRACTICE: MYSTERY SUGAR</div><div class="sub">An unknown monosaccharide has <b>4 carbons</b>. Formula? (CH₂O) × 4 = <b>C₄H₈O₄</b>: <b>threose</b>!</div>`},
  {a:76.4,b:82,html:`<div class="pixhead">SUCROSE</div><div class="row">${ch('c-carb','glucose')}${op('+')}${ch('c-carb','fructose')}${op('→')}${ch('c-poly','sucrose','disaccharide')}${op('+')}${ch('c-h2o','H₂O')}</div>`},
  {a:122.4,b:128,html:`<div class="pixhead">POLYSACCHARIDES</div><div class="oil"><div class="o"><big>STORAGE</big>starch (plants)<br>glycogen (animals: liver, muscle)</div><div class="r"><big>STRUCTURE</big>cellulose (plant cell walls)<br>chitin (arthropod exoskeletons)</div></div>`},
  {a:194.4,b:200,html:`<div class="pixhead">FATTY ACIDS</div><div class="oil"><div class="o"><big>SATURATED</big>no C=C · max hydrogen · straight</div><div class="r"><big>UNSATURATED</big>1+ C=C double bonds · kinked</div></div>`},
  {a:264.4,b:268,html:`<div class="pixhead">BUILDING NUCLEIC ACIDS</div><div class="row">${ch('c-nuc','nucleotides')}${op('→')}${ch('c-nuc','polynucleotides')}${op('→')}${ch('c-nuc','nucleic acids','DNA, RNA')}</div>`},
  {a:312.4,b:318,html:`<div class="pixhead">NITROGENOUS BASES</div><div class="oil"><div class="r"><big>PYRIMIDINES</big>1 ring: C, T (DNA), U (RNA)</div><div class="o"><big>PURINES</big>2 rings: A, G</div></div>`},
  {a:391.4,b:398,html:`<div class="pixhead">PRACTICE: COMPLEMENTARY STRAND</div><div class="row">${ch('c-nuc','5′- C A T G T C A A C -3′')}</div><div class="row">${ch('c-pro','3′- G T A C A G T T G -5′')}</div><div class="sub">A pairs with T, C pairs with G, and the strands are <b>antiparallel</b>.</div>`},
  {a:410.4,b:418,html:`<div class="pixhead">DNA VS RNA</div>${dnaRna}`},
  {a:488.4,b:496,html:`<div class="pixhead">AMINO ACID → PROTEIN</div><div class="row">${ch('c-pro','amino acid')}${op('→')}${ch('c-pro','peptide')}${op('→')}${ch('c-pro','polypeptide')}${op('→')}${ch('c-poly','protein','folded 3D shape')}</div>`},
  {a:566.4,b:574,html:`<div class="pixhead">FOUR LEVELS OF PROTEIN STRUCTURE</div>${levels}`},
  {a:588.4,b:600,html:`<div class="pixhead">PUTTING IT ALL TOGETHER</div>${chart}`}
];
//@@SCENES
const eyeM=[];
/* ---------- topic models ---------- */
function hexBead(col='#ffc93c',s=1){const m=new THREE.Mesh(G.hexP,toon(col));m.scale.set(2.6*s,2.6*s,2.6*s);m.rotation.x=Math.PI/2;return m;}
function monomer(col){const g=new THREE.Group();const b=new THREE.Mesh(capsuleGeo(0.55,0.5),flashMat(col));b.rotation.z=Math.PI/2;g.add(b);
  const H=atom('H',0.24);H.position.set(-1.05,0,0);g.add(H);const sH=bond(g,V3(-0.55,0,0),H.position,0.06);
  const O=atom('O',0.3);O.position.set(1.0,0,0);g.add(O);const sO=bond(g,V3(0.55,0,0),O.position,0.06);const H2=atom('H',0.22);H2.position.set(1.42,0.3,0);g.add(H2);const sH2=bond(g,O.position,H2.position,0.05);
  g.userData={H,O,H2,sH,sO,sH2,mat:b.material};return g;}
function linearGlucose(s=1){ // Fischer-style chain: C1 carbonyl at top, OH groups down the chain
  const g=new THREE.Group();const C=[];
  for(let i=0;i<6;i++){const c=atom('C',0.34*s);c.position.set(0,(2.5-i)*1.05*s,0);g.add(c);C.push(c);if(i)bond(g,C[i-1].position,c.position,0.07*s);}
  const O1=atom('O',0.32*s);O1.position.set(0.95*s,3.2*s,0);g.add(O1);bond(g,C[0].position,O1.position,0.06*s,'#f2f2f2',2);
  const H1=atom('H',0.2*s);H1.position.set(-0.85*s,3.15*s,0);g.add(H1);bond(g,C[0].position,H1.position,0.05*s);
  const OH=[];[1,2,3,4,5].forEach(i=>{const side=(i===2)?-1:1;const p=C[i].position;const o=atom('O',0.28*s);o.position.set(p.x+side*1.0*s,p.y,0);g.add(o);bond(g,p,o.position,0.05*s);
    const h=atom('H',0.18*s);h.position.set(p.x+side*1.55*s,p.y+0.25*s,0);g.add(h);bond(g,o.position,h.position,0.04*s);OH.push(o.position.clone());
    const hh=atom('H',0.18*s,{label:false});hh.position.set(p.x-side*0.8*s,p.y,0);g.add(hh);bond(g,p,hh.position,0.04*s);});
  g.userData={carbonyl:O1.position.clone(),OH};return g;}
function ringSugar(n,s=1,col){ // hexagon (glucose) or pentagon (fructose) ring with C & O atoms
  const g=new THREE.Group();const R=n===6?0.85*s:0.75*s;const pts=[];for(let i=0;i<n;i++){const a=Math.PI/2+i*Math.PI*2/n;pts.push(V3(Math.cos(a)*R,Math.sin(a)*R,0));}
  pts.forEach((p,i)=>{const a=atom(i===0?'O':'C',(i===0?0.26:0.28)*s,{label:false});a.position.copy(p);g.add(a);bond(g,p,pts[(i+1)%n],0.06*s);
    if(i>0){const d=p.clone().normalize().multiplyScalar(0.45*s);const o=atom('O',0.18*s,{label:false});o.position.copy(p).add(d);g.add(o);bond(g,p,o.position,0.035*s);}});
  const disc=new THREE.Mesh(new THREE.CircleGeometry(R*0.8,n),toon(col||(n===6?'#ffd23f':'#ff9f4a'),{transparent:true,opacity:0.55,side:THREE.DoubleSide}));disc.rotation.z=Math.PI/2;g.add(disc);return g;}
function sugarChain(n,o={}){const g=new THREE.Group();const pts=[];
  for(let i=0;i<n;i++){let p;if(o.helix){const a=i*0.55;p=V3(Math.cos(a)*1.3,i*0.32-n*0.16,Math.sin(a)*1.3);}else p=V3((i-(n-1)/2)*0.95,0,0);pts.push(p);const b=hexBead(o.col||'#ffc93c',0.55);b.position.copy(p);g.add(b);if(i)g.add(stick(pts[i-1],p,0.06,'#c08a2a'));}
  return g;}
function glycogenTree(){const g=new THREE.Group();const rec=(p,dir,depth,len)=>{let prev=p.clone();for(let i=0;i<len;i++){const q=prev.clone().addScaledVector(dir,0.85);const b=hexBead('#ff9fb8',0.5);b.position.copy(q);g.add(b);g.add(stick(prev,q,0.05,'#c05a7a'));prev=q;
    if(depth<3&&i===Math.floor(len/2)){const nd=dir.clone().applyAxisAngle(V3(0,0,1),(depth%2?1:-1)*0.9).normalize();rec(q,nd,depth+1,len-1);}}};
  rec(V3(0,-2.6,0),V3(0,1,0),0,6);rec(V3(0,-2.6,0),V3(0.6,0.8,0).normalize(),1,5);rec(V3(0,-2.6,0),V3(-0.6,0.8,0).normalize(),1,5);return g;}
function beetle(){const g=new THREE.Group();const sh=flashMat('#2f9a6a');g.add(lobe(0,0,0,1.6,0.9,2.2,null,sh));g.add(lobe(0,0.05,2.3,0.9,0.6,0.7,'#1f5a40'));
  const seam=new THREE.Mesh(G.box,toon('#164a30'));seam.scale.set(0.08,0.2,3.8);seam.position.set(0,0.88,0);g.add(seam);
  [[-1,1],[-1,0],[-1,-1],[1,1],[1,0],[1,-1]].forEach(([sx,z])=>{const a=V3(sx*1.2,-0.2,z*1.1),b=V3(sx*2.4,-0.9,z*1.5);g.add(stick(a,b,0.09,'#1f3a2a'));g.add(stick(b,V3(sx*2.8,-1.6,z*1.8),0.07,'#1f3a2a'));});
  [-1,1].forEach(sx=>g.add(stick(V3(sx*0.3,0.3,2.9),V3(sx*0.9,0.9,3.9),0.05,'#1f3a2a')));addEyes(g,V3(0,0.4,2.85),0.14,0.32,eyeM);g.userData.mat=sh;return g;}
function fattyAcid(n,kinkAt=-1,s=1){ // zigzag carbon chain with H atoms; carboxyl head at index 0; optional C=C kink
  const g=new THREE.Group();const C=[];let x=0,y=0,dir=0;
  for(let i=0;i<n;i++){if(kinkAt>=0&&i===kinkAt+1)dir=-0.55;const p=V3(x,y+(i%2?0.35*s:-0.35*s),0);x+=Math.cos(dir)*0.75*s;y+=Math.sin(dir)*0.75*s;C.push(p);
    const c=atom('C',0.26*s,{label:false});c.position.copy(p);g.add(c);if(i)bond(g,C[i-1],p,0.055*s,kinkAt>=0&&i===kinkAt+1?'#ff6fae':'#f2f2f2',kinkAt>=0&&i===kinkAt+1?2:1);
    if(i>0){const up=(i%2?1:-1);const hs=(kinkAt>=0&&(i===kinkAt||i===kinkAt+1))?[up]:[up,up];hs.forEach((u,k)=>{const h=atom('H',0.15*s,{label:false});h.position.copy(p).add(V3((k?0.22:-0.22)*s,u*0.55*s,hs.length>1?(k?0.25:-0.25)*s:0));g.add(h);bond(g,p,h.position,0.03*s);});}}
  const O1=atom('O',0.26*s,{label:false});O1.position.copy(C[0]).add(V3(-0.25*s,0.75*s,0));g.add(O1);bond(g,C[0],O1.position,0.045*s,'#f2f2f2',2);
  const O2=atom('O',0.26*s,{label:false});O2.position.copy(C[0]).add(V3(-0.75*s,-0.35*s,0));g.add(O2);const sO=bond(g,C[0],O2.position,0.045*s);
  const H=atom('H',0.15*s,{label:false});H.position.copy(O2.position).add(V3(-0.4*s,-0.15*s,0));g.add(H);const sH=bond(g,O2.position,H.position,0.03*s);
  g.userData={C,O2,H,sO,sH,head:C[0].clone()};return g;}
function glycerol(s=1){const g=new THREE.Group();const C=[],O=[],Hs=[];
  for(let i=0;i<3;i++){const c=atom('C',0.3*s);c.position.set(0,(1-i)*1.5*s,0);g.add(c);C.push(c);if(i)bond(g,C[i-1].position,c.position,0.06*s);
    const o=atom('O',0.27*s);o.position.set(0.9*s,(1-i)*1.5*s,0);g.add(o);bond(g,c.position,o.position,0.05*s);O.push(o);
    const h=atom('H',0.17*s,{label:false});h.position.set(1.4*s,(1-i)*1.5*s,0);g.add(h);const sh=bond(g,o.position,h.position,0.04*s);Hs.push({h,sh});
    [-1,1].forEach(z=>{const hh=atom('H',0.15*s,{label:false});hh.position.set(-0.6*s,(1-i)*1.5*s+0.2*s,z*0.35*s);g.add(hh);bond(g,c.position,hh.position,0.03*s);});}
  g.userData={C,O,Hs};return g;}
function steroid(a=1){const g=new THREE.Group();const s3=Math.sqrt(3);
  const hexV=(c)=>[...Array(6)].map((_,k)=>{const an=Math.PI/2+k*Math.PI/3;return V3(c.x+Math.cos(an)*a,c.y+Math.sin(an)*a,0);});
  const A=V3(0,0,0),B=V3(s3*a,0,0),Cc=B.clone().add(V3(s3*a*Math.cos(Math.PI/3),s3*a*Math.sin(Math.PI/3),0)),D=Cc.clone().add(V3(0.866*a+0.688*a,0,0));
  const R=0.851*a;const pentV=[144,216,288,0,72].map(d=>{const an=d*Math.PI/180;return V3(D.x+Math.cos(an)*R,D.y+Math.sin(an)*R,0);});
  const rings=[hexV(A),hexV(B),hexV(Cc),pentV];const cols=['#ffd23f','#ffb347','#ff9f6a','#ff7aa8'];const seen=[];const discs=[];
  rings.forEach((vs,ri)=>{const sh=new THREE.Shape();vs.forEach((v,i)=>i?sh.lineTo(v.x,v.y):sh.moveTo(v.x,v.y));const d=new THREE.Mesh(new THREE.ShapeGeometry(sh),toon(cols[ri],{transparent:true,opacity:0.75,side:THREE.DoubleSide}));d.position.z=-0.05;g.add(d);discs.push(d);
    vs.forEach((v,i)=>{const w=vs[(i+1)%vs.length];g.add(stick(v,w,0.07,'#5a4a2a'));if(!seen.some(p=>p.distanceTo(v)<0.05)){seen.push(v);const c=atom('C',0.2,{label:false});c.position.copy(v);g.add(c);}});});
  g.userData={A,B,C:Cc,D,ringV:rings,discs};return g;}
function ladderPair(b1,b2){const g=new THREE.Group();return g;}

/* ============================================================
   SCENE: INTRO (0–30) monomers, dehydration & hydrolysis
   ============================================================ */
function buildIntro(){
  const S=mkScene('#ffe9f4','#e6f4ff',0xf4eef8,'#e0c8d8');const s=S.scene;const O=0;floorDisc(s,'#ffe4ef',-6.6);
  const icons=[];const glc=ringSugar(6,1.2);const fat=new THREE.Group();{const gl=new THREE.Mesh(G.box,toon('#f2c98a'));gl.scale.set(0.5,2.4,0.4);fat.add(gl);[0.9,0,-0.9].forEach(y=>{const t=new THREE.Mesh(G.box,toon('#ffd23f'));t.scale.set(2.4,0.22,0.22);t.position.set(1.45,y,0);fat.add(t);});}
  const nt=nucleotide('A',{s:0.9});const aa=aminoAcid('#ff6fae',{s:0.8});
  [[glc,'CARBOHYDRATES','#e08a00'],[fat,'LIPIDS','#c79a00'],[nt,'NUCLEIC ACIDS','#7a3fe0'],[aa,'PROTEINS','#d6336c']].forEach(([m,l,c],i)=>{const g=new THREE.Group();g.add(m);g.position.set(-9+i*6,3.4,0);s.add(g);icons.push(g);});
  const cols=['#ff9f4a','#4f8cff','#3fd26b','#c86bff'];const mons=cols.map(c=>{const m=monomer(c);s.add(m);return m;});
  const waters=[0,1,2].map(()=>{const w=waterMol({s:0.7});s.add(w);return w;});
  [[0.4,'boing'],[6.2,'pop'],[7,'pop'],[7.8,'pop'],[8.6,'pop'],[12.2,'boop'],[18.6,'pop'],[19.8,'pop'],[21,'pop'],[24.6,'whoosh']].forEach(([a,b])=>evG(a,b));
  S.labels=[['MACROMOLECULES',V3(0,7.6,0),1,12,'#d6336c','huge'],
    ['carbohydrates',V3(-9,1,0.5),6.2,12,'#e08a00','big'],['lipids',V3(-3,1,0.5),7,12,'#c79a00','big'],['nucleic acids',V3(3,1,0.5),7.8,12,'#7a3fe0','big'],['proteins',V3(9,1,0.5),8.6,12,'#d6336c','big'],
    ['MONOMERS',V3(0,0.6,0),12.2,18,'#2f8fff','big hot'],['POLYMER 🔗',V3(0,0.6,0),19,24,'#2fa36b','big hot'],['DEHYDRATION: H₂O out',V3(0,-5.4,1),18.4,24,'#2f8fff','big'],['HYDROLYSIS: H₂O in',V3(0,-5.4,1),24.6,30,'#ff6fae','big hot']];
  const cam=[K(0,[-4,4,27],[-4,2,0]),K(11.5,[-4,3.5,25],[-4,2,0]),K(13,[-4.5,-1,17],[-4.5,-2.4,0]),K(30,[-4.5,-1,16],[-4.5,-2.4,0])];
  const tmp=V3(0,0,0),tmp2=V3(0,0,0);
  S.update=(t,rt)=>{
    icons.forEach((g,i)=>{popVis(g,t,6.2+i*0.8,13);g.rotation.y=Math.sin(rt*0.8+i)*0.4;bobY(g,3.4,rt,0.15,1.6,i);});
    const J=[0,1,2].map(k=>sm(seg(t,18.4+k*1.2,19.2+k*1.2))-sm(seg(t,24.6+k*0.9,25.6+k*0.9)));
    let x=0;const xs=[0];for(let k=0;k<3;k++){x+=lerp(3.4,2.15,J[k]);xs.push(x);}const off=x/2;
    mons.forEach((m,i)=>{const k=popScale(t,12.2+i*0.25,1e9,0.35,0.3);m.visible=k>0.01;m.scale.setScalar(Math.max(0.001,k));m.position.set(xs[i]-off,-2.4+Math.sin(rt*2+i)*0.08,0);
      const lj=i<3?J[i]:0,rj=i>0?J[i-1]:0;m.userData.O.visible=m.userData.H2.visible=m.userData.sO.visible=m.userData.sH2.visible=lj<0.5;m.userData.H.visible=m.userData.sH.visible=rj<0.5;setGlow(m.userData.mat,(lj>0.5||rj>0.5)?0.15:0);});
    waters.forEach((w,k)=>{const j=J[k];w.visible=t>18.4+k*1.2&&j>0.02&&j<0.999||(j>0.98);const jx=(xs[k]+xs[k+1])/2-off;w.position.set(jx,-2.4+0.6+j*2.6,0.6);w.rotation.z=Math.sin(rt*2+k)*0.4;w.scale.setScalar(Math.min(1,j*1.5));});
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: CARBOHYDRATES (30–128)
   ============================================================ */
function buildCarbs(){
  const S=mkScene('#fff4d6','#ffe9f0',0xfff0e6,'#e8c8a0');const s=S.scene;const O=30;floorDisc(s,'#ffe8c8',-6.6,160,50);
  const lin=linearGlucose(1.05);lin.position.set(-4.5,0.4,0);s.add(lin);const ring=ringSugar(6,2.1);ring.position.set(5,0.8,0);s.add(ring);
  const fuel=[0,1,2,3].map(i=>{const sp=sparkle('#ffe14d','⚡ ATP');s.add(sp);return sp;});
  // disaccharide
  const DX=30;const gl=ringSugar(6,1.6),fr=ringSugar(5,1.6);s.add(gl,fr);const dw=waterMol({s:0.9});s.add(dw);const glyB=stick(V3(-0.75,0,0),V3(0.75,0,0),0.1,'#ff6fae');s.add(glyB);
  const plant=new THREE.Group();plant.position.set(DX+15,-6.3,0);s.add(plant);const stem=new THREE.Mesh(G.cyl,toon('#3fb544',{transparent:true,opacity:0.6}));stem.scale.set(0.35,8,0.35);stem.position.y=4;plant.add(stem);
  [[1.6,6.6,0.5],[-1.6,5.2,-0.5],[1.3,3.8,0.4]].forEach(([x,y,r])=>{const l=lobe(x,y,0,1.5,0.25,0.8,'#4cc94c');l.rotation.z=r;plant.add(l);});
  for(let i=0;i<6;i++){const r=stick(V3(0,0,0),V3(Math.cos(i)*1.8,-1.4-i%2*0.6,Math.sin(i)*1.2),0.08,'#b07a45');plant.add(r);}
  const sucs=[];for(let i=0;i<5;i++){const sp=sugarSprite(0.5);s.add(sp);sucs.push(sp);}
  // storage
  const SX=62;const amy=new THREE.Mesh(G.sphere,toon('#fff1c8',{transparent:true,opacity:0.5,depthWrite:false}));amy.scale.set(3.4,3.4,2.6);amy.position.set(SX-5,0.6,0);s.add(amy);
  const starch=sugarChain(26,{helix:true});starch.position.set(SX-5,0.6,0);s.add(starch);
  const glyc=glycogenTree();glyc.position.set(SX+5,0.6,0);s.add(glyc);
  const liver=lobe(SX+3.2,-4.6,1.5,1.8,0.9,1,'#a8323e');s.add(liver);const mus=new THREE.Mesh(capsuleGeo(0.7,2.4),toon('#ff7a8a'));mus.rotation.z=Math.PI/2;mus.position.set(SX+7.4,-4.4,1.5);s.add(mus);
  for(let i=0;i<5;i++){const st=new THREE.Mesh(G.box,toon('#d64a5a'));st.scale.set(0.08,1.3,1.45);st.position.set(SX+6.2+i*0.6,-4.4,1.5);s.add(st);}
  // structure
  const CX=92;const wall=new THREE.Group();wall.position.set(CX-5,0.4,0);s.add(wall);const wb=new THREE.Mesh(G.box,toon('#bfe6a8',{transparent:true,opacity:0.5}));wb.scale.set(6,7,1);wb.position.z=-1.2;wall.add(wb);
  const chains=[];for(let r=0;r<4;r++){const c=sugarChain(8,{col:'#9fe08a'});c.position.set(0,(r-1.5)*1.25,0);wall.add(c);chains.push(c);}
  for(let r=0;r<3;r++)for(let i=0;i<8;i+=2){const d=hBondDash(5,'#ffb703');setDash(d,V3((i-3.5)*0.95,(r-1.5)*1.25+0.25,0.1),V3((i-3.5)*0.95,(r-0.5)*1.25-0.25,0.1),0.06);wall.add(d);}
  const bug=beetle();bug.position.set(CX+5.5,-1,0);bug.scale.setScalar(1.2);s.add(bug);
  [[30.6,'pop'],[36.2,'ding'],[42.2,'bling'],[48.2,'zap'],[59,'pop'],[70.4,'whoosh'],[71.4,'bling'],[76.2,'boop'],[83,'pop'],[88.2,'ding'],[100.2,'ding'],[107,'pop'],[112.2,'bling'],[118.2,'boing']].forEach(([a,b])=>evG(a,b));
  const tmp=V3(0,0,0);
  S.labels=[
    ['CARBOHYDRATES 🍬',V3(0,7.4,0),30.8,58,'#e08a00','huge'],
    ['carbonyl group C=O',()=>lin.localToWorld(lin.userData.carbonyl.clone()).add(V3(0.6,0.7,0)),36.2,48,'#ff3b3b','big hot'],
    ['hydroxyl groups –OH',()=>lin.localToWorld(lin.userData.OH[2].clone()).add(V3(1.2,0.4,0)),36.6,48,'#2f8fff','big hot'],
    ['GLUCOSE C₆H₁₂O₆',V3(5,4.4,0),42.2,58,'#e08a00','big hot'],['(CH₂O) × 6',V3(5,-2.6,0.5),43,53,'#e08a00','big'],
    ['DISACCHARIDE',V3(DX,4.8,0),58.8,82,'#e08a00','huge'],['glucose',V3(DX-3,-2.4,0),64.2,70,'#c79a00','big'],['fructose',V3(DX+3,-2.4,0),64.4,70,'#ff7a2f','big'],
    ['SUCROSE',V3(DX,-2.6,0),71.8,82,'#2fa36b','big hot'],['H₂O out 💧',()=>dw.position.clone().add(V3(0,1.1,0)),70.6,76,'#2f8fff','big'],['roots ⇄ leaves',V3(DX+15,4.2,1),76.2,82,'#2fa34a','big'],
    ['STORAGE POLYSACCHARIDES',V3(SX,6.2,0),82.8,106,'#e08a00','huge'],['STARCH 🥔 (plants)',V3(SX-5,-3.4,1),88.2,106,'#c79a00','big hot'],['GLYCOGEN (animals)',V3(SX+5,4.2,0.5),100.2,106,'#d6336c','big hot'],
    ['liver',V3(SX+3.2,-3.2,2),101,106,'#a8323e'],['muscle',V3(SX+7.4,-3.2,2),101.4,106,'#d64a5a'],
    ['STRUCTURAL POLYSACCHARIDES',V3(CX,6.2,0),106.8,128,'#2fa36b','huge'],['CELLULOSE: plant cell walls',V3(CX-5,-3.6,1),112.2,128,'#2fa34a','big hot'],['H bonds link the chains',V3(CX-5,4.2,1),113,118,'#e0a000','big'],
    ['CHITIN: exoskeleton 🪲',V3(CX+5.5,2.6,1),118.2,128,'#2f9a6a','big hot']
  ];
  const cam=[K(30,[0,1.5,24],[0,0.6,0]),K(35.6,[0,1.5,22],[0,0.6,0]),K(36.8,[-4,1.2,14],[-4,1,0]),K(41.6,[-4,1.2,14],[-4,1,0]),K(43,[1,1,20],[1,0.6,0]),K(58,[1,1,19],[1,0.6,0]),
    K(59.4,[DX,1,17],[DX,0,0]),K(75.4,[DX,1,15],[DX,0,0]),K(76.6,[DX+7.5,1,24],[DX+7.5,0,0]),K(82,[DX+7.5,1,24],[DX+7.5,0,0]),
    K(83.4,[SX,1,24],[SX,0.4,0]),K(87.6,[SX,1,23],[SX,0.4,0]),K(88.8,[SX-5,0.8,14],[SX-5,0.4,0]),K(99.4,[SX-5,0.8,14],[SX-5,0.4,0]),K(100.6,[SX+5,0,17],[SX+5,-0.6,0]),K(106,[SX+5,0,17],[SX+5,-0.6,0]),
    K(107.4,[CX,1,24],[CX,0.4,0]),K(111.6,[CX,1,23],[CX,0.4,0]),K(112.8,[CX-5,0.6,14],[CX-5,0.4,0]),K(117.6,[CX-5,0.6,14],[CX-5,0.4,0]),K(118.8,[CX+5,2,15],[CX+5.5,-0.6,0]),K(128,[CX+5,2,14.5],[CX+5.5,-0.6,0])];
  S.update=(t,rt)=>{
    popVis(lin,t,30.6,58);lin.rotation.y=Math.sin(rt*0.5)*0.25;popVis(ring,t,42.2,58);ring.rotation.y=Math.sin(rt*0.6)*0.4;
    fuel.forEach((f,i)=>{const show=t>48.2&&t<53;f.visible=show;if(show){const k=((rt*0.5+i/4)%1);f.position.set(5+Math.cos(i*1.6)*3,0.8+k*4,1);f.scale.setScalar(1-k*0.6);}});
    const app=sm(seg(t,64.2,69.6)),join=sm(seg(t,70.2,71.6));const vis=t>58.6&&t<82.2;gl.visible=fr.visible=vis;
    gl.position.set(DX-lerp(5,2.25,app),0.2,0);fr.position.set(DX+lerp(5,2.15,app),0.2,0);gl.rotation.z=Math.sin(rt)*0.1*(1-join);fr.rotation.z=-Math.sin(rt)*0.1*(1-join);
    [gl,fr].forEach(g=>{const k=popScale(t,58.8,82.2,0.4,0.3);g.scale.setScalar(Math.max(0.001,k));});
    glyB.visible=join>0.5&&vis;glyB.position.set(DX,0.2,0);dw.visible=vis&&t>70.2;dw.position.set(DX,0.6+join*2.8+(t>72?Math.sin(rt*2)*0.15:0),0.8);dw.rotation.z=rt;
    sucs.forEach((sp,i)=>{sp.visible=t>76.2&&t<82.2;const k=(rt*0.35+i/5)%1;const up=i%2===0;sp.position.set(DX+15,-6.3+(up?k:1-k)*7.6,0.5);});
    popVis(amy,t,88.2,106,1);popVis(starch,t,88.4,106);starch.rotation.y=rt*0.4;popVis(glyc,t,100.2,106);glyc.rotation.y=Math.sin(rt*0.6)*0.4;popVis(liver,t,100.8,106);popVis(mus,t,101.2,106);
    popVis(wall,t,112.2,128);wall.rotation.y=Math.sin(rt*0.5)*0.25;popVis(bug,t,118.2,128,1.2);bug.rotation.y=Math.sin(rt*0.6)*0.5+0.4;setGlow(bug.userData.mat,t>119&&t<124?0.25:0,[0.4,1,0.6]);
    animEyes(eyeM,rt);setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: LIPIDS (128–246)
   ============================================================ */
function buildLipids(){
  const S=mkScene('#fff8d0','#e8f6ff',0xf6f6e6,'#d8d0a0');const s=S.scene;const O=128;floorDisc(s,'#fff2c0',-6.6,180,60);
  // oil in water
  const tank=new THREE.Mesh(G.box,toon('#7cc8ff',{transparent:true,opacity:0.35,depthWrite:false}));tank.scale.set(12,8,5);tank.position.set(0,-1.5,0);s.add(tank);
  const oil=new THREE.Group();oil.position.set(0,0.6,0);s.add(oil);const ob=lobe(0,0,0,2.2,1.5,1.6,'#ffd23f');oil.add(ob);oil.add(glow('#ffe066',6,0.4));
  const ws=[];for(let i=0;i<16;i++){const w=waterMol({s:0.5});s.add(w);ws.push({w,a:i/16*Math.PI*2,r:rr(3.2,5.2),y:rr(-4.6,1.6)});}
  const types=[['FATS','#e0b000'],['PHOSPHOLIPIDS','#4f8cff'],['STEROIDS','#ff7aa8']].map(([tx,c],i)=>{const b=textSprite(tx,c,'#fff',0.8);b.position.set(-5+i*5,4.6,1);s.add(b);return b;});
  // fat assembly
  const FX=28;const gly=glycerol(1);s.add(gly);const fas=[0,1,2].map(i=>{const f=fattyAcid(12,-1,0.9);s.add(f);return f;});const fw=[0,1,2].map(()=>{const w=waterMol({s:0.6});s.add(w);return w;});
  const est=[0,1,2].map(()=>{const m=new THREE.Mesh(G.cyl,toon('#ff6fae'));m.scale.set(0.1,1.0,0.1);m.rotation.z=Math.PI/2;s.add(m);return m;});
  // sat vs unsat
  const UX=56;const sat=fattyAcid(14,-1,1);sat.position.set(UX-5.6,2.2,0);s.add(sat);const uns=fattyAcid(14,6,1);uns.position.set(UX-5.6,-2.6,0);s.add(uns);
  const pack=new THREE.Group();pack.position.set(UX,0,-0.5);s.add(pack);const packS=[],packU=[];
  for(let i=0;i<6;i++){const t1=new THREE.Mesh(G.box,toon('#ffd23f'));t1.scale.set(0.22,4,0.22);t1.position.set(-6+i*0.42,0,0);pack.add(t1);packS.push(t1);}
  for(let i=0;i<5;i++){const g=new THREE.Group();g.position.set(2+i*1.1,0,0);const a=new THREE.Mesh(G.box,toon('#ffe680'));a.scale.set(0.22,2,0.22);a.position.y=1;g.add(a);const b=new THREE.Mesh(G.box,toon('#ffe680'));b.scale.set(0.22,2,0.22);b.position.set(0.45,-0.9,0);b.rotation.z=0.45;g.add(b);pack.add(g);packU.push(g);}
  // phospholipid + bilayer
  const PX=86;const pl=phospholipid({s:2.0,kink:true});pl.position.set(PX-6,0.6,0);s.add(pl);
  const pw=new THREE.Mesh(G.box,toon('#7cc8ff',{transparent:true,opacity:0.3,depthWrite:false}));pw.scale.set(13,10,6);pw.position.set(PX+4,-0.2,0);s.add(pw);
  const lips=[];for(let i=0;i<20;i++){const p=phospholipid({s:0.62,kink:i%3===0});s.add(p);const top=i<10;const col=i%10;lips.push({p,top,home:V3(PX-0.5+col*0.95,top?1.6:-1.6,0),from:V3(PX+4+rr(-5,5),rr(-4,4),rr(-2,2)),r0:rr(0,6)});}
  // steroid
  const STX=114;const ster=steroid(1.25);ster.position.set(STX-4,-0.6,0);s.add(ster);
  const tGroups=new THREE.Group();ster.add(tGroups);{const v=ster.userData.ringV;const a=v[0][2];const o=atom('O',0.34);o.position.copy(a).add(V3(-0.9,-0.1,0));tGroups.add(o);tGroups.add(stick(a,o.position,0.06,'#f2f2f2'));
    const d=v[3][4];const oh=atom('O',0.3);oh.position.copy(d).add(V3(0.6,0.75,0));tGroups.add(oh);tGroups.add(stick(d,oh.position,0.05,'#f2f2f2'));const h=atom('H',0.18);h.position.copy(oh.position).add(V3(0.45,0.25,0));tGroups.add(h);tGroups.add(stick(oh.position,h.position,0.04,'#f2f2f2'));
    [v[0][1],v[2][1]].forEach(p=>{const m=atom('C',0.26);m.position.copy(p).add(V3(0,1,0.4));tGroups.add(m);tGroups.add(stick(p,m.position,0.05,'#f2f2f2'));});}
  [[128.6,'pop'],[140.2,'boing'],[145.2,'pop'],[151,'pop'],[156.2,'ding'],[162.2,'ding'],[168.6,'pop'],[169.8,'pop'],[171,'pop'],[177,'pop'],[188.2,'zap'],[194.2,'boop'],[201,'pop'],[212.2,'bling'],[218.6,'whoosh'],[227,'pop'],[232.2,'ding'],[238.2,'fanfare']].forEach(([a,b])=>evG(a,b));
  const tmp=V3(0,0,0),tmp2=V3(0,0,0);
  S.labels=[
    ['LIPIDS 🫒',V3(0,7.2,0),128.8,150,'#c79a00','huge'],['no true polymers',V3(0,-6.4,3),130,140,'#c79a00','big'],['NONPOLAR · HYDROPHOBIC',V3(0,3.2,2),140.2,145,'#e0a000','big hot'],
    ['FATS',V3(FX,6.4,0),150.8,176,'#e0b000','huge'],['GLYCEROL',V3(FX-4.2,3.6,0),156.2,176,'#c79a00','big hot'],['fatty acid: carbon chain',V3(FX+5,4.6,0),162.2,168,'#e0a000','big'],['carboxyl –COOH',V3(FX-0.6,-3.4,0.5),162.8,168,'#ff3b3b','big'],
    ['ESTER LINKAGES',V3(FX-2.4,-4,1),168.8,176,'#ff6fae','big hot'],
    ['SATURATED: straight, max H',V3(UX-0.8,4.4,0.5),182.2,200,'#e0a000','big hot'],['UNSATURATED: C=C kink',V3(UX-0.8,-0.6,0.5),188.2,200,'#ff6fae','big hot'],
    ['packs tightly',V3(UX-5,3,0),194.4,200,'#e0a000','big'],['can\'t pack closely',V3(UX+4.2,3,0),194.6,200,'#ff6fae','big'],
    ['PHOSPHOLIPID',V3(PX-6,6.4,0),200.8,212,'#4f8cff','huge'],['phosphate group',()=>pl.localToWorld(pl.userData.phos.clone()).add(V3(-2.2,0,0.6)),206.2,218.8,'#ff9f1c','big'],
    ['glycerol',()=>pl.localToWorld(pl.userData.gly.clone()).add(V3(2.2,0,0.6)),206.6,218.8,'#c79a00','big'],['2 fatty acids',()=>pl.localToWorld(pl.userData.tails.clone()).add(V3(2.6,0,0.6)),207,212,'#e0a000','big'],
    ['HYDROPHILIC head 💧',()=>pl.localToWorld(pl.userData.head.clone()).add(V3(0,1,0.6)),212.2,218.8,'#2f8fff','big hot'],['HYDROPHOBIC tails',()=>pl.localToWorld(pl.userData.tails.clone()).add(V3(-2.8,-0.4,0.6)),212.6,218.8,'#e0a000','big hot'],
    ['BILAYER',V3(PX+3.8,4.4,0),219,226,'#4f8cff','big hot'],['heads face water',V3(PX+3.8,-3.8,1),220.6,226,'#2f8fff','big'],['tails inside',V3(PX+9.6,0,1),221,226,'#e0a000','big'],
    ['STEROIDS: 4 FUSED RINGS',V3(STX,5.6,0),226.8,246,'#ff7aa8','huge'],['TESTOSTERONE',V3(STX,-4.6,0.5),238.2,246,'#d6336c','big hot'],['special groups',()=>ster.localToWorld(ster.userData.ringV[3][4].clone()).add(V3(0.8,1.8,0.5)),238.8,246,'#ff3b3b','big']
  ];
  const cam=[K(128,[0,1.5,22],[0,0,0]),K(150,[0,1.5,20],[0,0,0]),K(151.4,[FX,0.8,22],[FX,0,0]),K(168,[FX,0.8,20],[FX,0,0]),K(169.4,[FX+1,0.5,17],[FX+1,-0.6,0]),K(176,[FX+1,0.5,17],[FX+1,-0.6,0]),
    K(177.4,[UX-0.6,0.5,19],[UX-0.6,0,0]),K(193.6,[UX-0.6,0.5,18],[UX-0.6,0,0]),K(194.8,[UX,0.5,18],[UX,0,-0.5]),K(200,[UX,0.5,18],[UX,0,-0.5]),
    K(201.4,[PX-6,1,14],[PX-6,0.6,0]),K(217.6,[PX-6,1,13.5],[PX-6,0.6,0]),K(219.2,[PX+3,0.6,17],[PX+3,0,0]),K(226,[PX+3,0.6,16],[PX+3,0,0]),K(227.4,[STX-1.4,0.5,17],[STX-1.4,0.4,0]),K(246,[STX-1.4,0.5,16],[STX-1.4,0.4,0])];
  S.update=(t,rt)=>{
    const v1=t<150.4;tank.visible=oil.visible=v1;oil.scale.set(1+Math.sin(rt*2)*0.04,1-Math.sin(rt*2)*0.04,1);
    ws.forEach(o=>{o.w.visible=v1;const a=o.a+rt*0.3;o.w.position.set(Math.cos(a)*o.r,o.y,Math.sin(a)*o.r*0.4);o.w.rotation.set(rt+o.a,rt*0.6,0);});
    types.forEach((b,i)=>{const k=popScale(t,145.2+i*0.4,150.4,0.35,0.3);b.visible=k>0.01;const sc=b.material.userData.aspect;b.scale.set(0.8*sc*Math.max(k,0.001),0.8*Math.max(k,0.001),1);});
    // fat
    const fv=t>150.6&&t<176.4;const kG=popScale(t,150.8,176.4,0.4,0.3);gly.visible=fv;gly.scale.setScalar(Math.max(0.001,kG));gly.position.set(FX-3.6,0,0);gly.updateMatrixWorld(true);
    fas.forEach((f,i)=>{const kA=popScale(t,162.2+i*0.3,176.4,0.4,0.3);f.visible=fv&&kA>0.01;f.scale.setScalar(Math.max(0.001,kA*0.9));const j=sm(seg(t,168.4+i*1.2,169.4+i*1.2));
      gly.userData.O[i].getWorldPosition(tmp);f.position.set(tmp.x+1.0+lerp(3,0,j),tmp.y,0);
      f.userData.O2.visible=f.userData.H.visible=f.userData.sO.visible=f.userData.sH.visible=j<0.5;gly.userData.Hs[i].h.visible=gly.userData.Hs[i].sh.visible=j<0.5;
      const e=est[i];e.visible=j>0.5&&fv;e.position.copy(tmp);e.position.x+=0.5;
      const w=fw[i];w.visible=fv&&j>0.02;w.position.set(tmp.x+1.2,tmp.y+0.5+j*2.4+(j>=1?Math.sin(rt*2+i)*0.15:0),1);w.scale.setScalar(Math.min(1,j*1.5));});
    // sat/unsat
    const sv=t>176.6&&t<194.6;popVis(sat,t,177,194.6);popVis(uns,t,188.2,194.6);sat.visible=sat.visible&&sv;
    const pk=popVis(pack,t,194.4,200.4);packS.forEach((m,i)=>{m.position.y=Math.sin(rt*3+i)*0.05;});packU.forEach((g,i)=>{g.rotation.z=Math.sin(rt*1.5+i)*0.2;});
    // phospholipid
    const kp=popScale(t,200.8,219.2,0.4,0.3);pl.visible=kp>0.01;pl.scale.setScalar(Math.max(0.001,kp));pl.rotation.y=Math.sin(rt*0.5)*0.3;
    pw.visible=t>218.4&&t<226.4;
    lips.forEach((o,i)=>{const k=sm(seg(t,218.6+i*0.12,221+i*0.12));o.p.visible=t>218.4&&t<226.4;o.p.position.lerpVectors(o.from,o.home,k);
      const flip=o.top?0:Math.PI;o.p.rotation.set(0,0,lerp(o.r0+rt*0.5,flip,k));});
    // steroid
    popVis(ster,t,226.8,246.4);ster.rotation.y=Math.sin(rt*0.5)*0.35;ster.userData.discs.forEach((d,i)=>{d.material.opacity=t>227.4+i*0.5&&t<232?0.95:0.6;});tGroups.visible=t>238.2;
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: NUCLEIC ACIDS (246–418)
   ============================================================ */
function helixDNA(n,o={}){ // double helix: sugar-phosphate backbones + colored base pairs with H-bond dashes
  const g=new THREE.Group();const R=o.R||1.6,dy=o.dy||0.68;const seq=o.seq||'ATGCATGCCGTAATGC';const comp={A:'T',T:'A',G:'C',C:'G'};const rungs=[];
  const bb=[[],[]];
  for(let i=0;i<n;i++){const b=seq[i%seq.length],c=comp[b];const rg=new THREE.Group();g.add(rg);
    const l=new THREE.Mesh(G.box,toon(BASECOL[b]));l.scale.set(R*0.9,0.22,0.3);l.position.x=-R*0.45;rg.add(l);
    const r=new THREE.Mesh(G.box,toon(BASECOL[c]));r.scale.set(R*0.9,0.22,0.3);r.position.x=R*0.45;rg.add(r);
    const nb=(b==='G'||b==='C')?3:2;for(let k=0;k<nb;k++){const d=ball(0.055,null,basic('#ffffff'));d.position.set((k-(nb-1)/2)*0.16,0,0.2);rg.add(d);}
    [-1,1].forEach((sd,si)=>{const sg=new THREE.Mesh(G.pentP,toon('#e0b98a'));sg.scale.setScalar(2.2);sg.rotation.x=Math.PI/2;sg.position.x=sd*R;rg.add(sg);const ph=ball(0.22,'#ff9f1c');ph.position.set(sd*R,0.34,0);rg.add(ph);});
    rungs.push({rg,i,b,c});}
  g.userData={rungs,R,dy,place:(twist,spin)=>{rungs.forEach(o=>{o.rg.position.y=(o.i-(n-1)/2)*dy;o.rg.rotation.y=o.i*0.6*twist+spin;});}};
  g.userData.place(1,0);return g;}
function pentose(ribose,s=1){ // furanose ring: O top, C1' right, then clockwise
  const g=new THREE.Group();const R=1.0*s;const ang=[90,18,-54,-126,162];const P=ang.map(d=>V3(Math.cos(d*Math.PI/180)*R,Math.sin(d*Math.PI/180)*R,0));
  P.forEach((p,i)=>{const a=atom(i===0?'O':'C',(i===0?0.3:0.32)*s);a.position.copy(p);g.add(a);bond(g,p,P[(i+1)%5],0.07*s);});
  const disc=new THREE.Mesh(new THREE.CircleGeometry(R*0.78,5),toon(ribose?'#ffc0dc':'#f2d2a8',{transparent:true,opacity:0.7,side:THREE.DoubleSide}));disc.rotation.z=Math.PI/2;disc.position.z=-0.05;g.add(disc);
  const C5=atom('C',0.3*s);C5.position.copy(P[4]).add(V3(-0.5*s,1.0*s,0));g.add(C5);bond(g,P[4],C5.position,0.06*s);
  const O3=atom('O',0.26*s);O3.position.copy(P[3]).add(V3(-0.2*s,-0.95*s,0));g.add(O3);bond(g,P[3],O3.position,0.05*s);const H3=atom('H',0.16*s,{label:false});H3.position.copy(O3.position).add(V3(0.4*s,-0.2*s,0));g.add(H3);bond(g,O3.position,H3.position,0.035*s);
  const X2=ribose?atom('O',0.26*s):atom('H',0.18*s);X2.position.copy(P[2]).add(V3(0.2*s,-0.95*s,0));g.add(X2);bond(g,P[2],X2.position,0.05*s);
  let H2=null;if(ribose){H2=atom('H',0.16*s,{label:false});H2.position.copy(X2.position).add(V3(0.4*s,-0.2*s,0));g.add(H2);bond(g,X2.position,H2.position,0.035*s);}
  const nums=['1′','2′','3′','4′','5′'];const tags=[P[1],P[2],P[3],P[4],C5.position].map((p,i)=>{const l=letterSprite(nums[i],'#7a3fe0',0.42*s,'rgba(255,255,255,.95)',false);l.position.copy(p).add(V3(i===0?0.6*s:i===4?-0.6*s:i===1?0.55*s:i===2?-0.55*s:-0.6*s,i===0?0.3*s:i===4?0.2*s:0.1*s,0.4));g.add(l);return l;});
  g.userData={P,C5:C5.position.clone(),C1:P[1].clone(),X2,tags,O2:X2.position.clone()};return g;}
function buildNucleic(){
  const S=mkScene('#efe6ff','#e2f4ff',0xece8ff,'#c8c0e8');const s=S.scene;const O=246;floorDisc(s,'#e6dcff',-7.4,220,80);
  const big=helixDNA(16);big.position.set(-3.6,0.6,0);s.add(big);
  const rna=new THREE.Group();rna.position.set(5,0.6,0);s.add(rna);{const pts=[];for(let i=0;i<14;i++){pts.push(V3(Math.sin(i*0.8)*1.2,(i-6.5)*0.7,Math.cos(i*0.8)*0.6));}
    rna.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,0.12,6),toon('#ff6fae')));pts.forEach((p,i)=>{const b=new THREE.Mesh(G.box,toon(BASECOL['AUGC'[i%4]]));b.scale.set(0.9,0.2,0.25);b.position.copy(p).add(V3(0.45,0,0));rna.add(b);});}
  // build-a-nucleotide
  const NX=32;const nt=nucleotide('A',{s:1.6});nt.position.set(NX,0.6,0);s.add(nt);const ntHome={ph:nt.userData.ph.position.clone(),su:nt.userData.sugar.position.clone(),ba:nt.userData.base.position.clone()};
  const gal=[['C',false],['T',false],['U',false],['A',true],['G',true]].map(([b],i)=>{const n=nucleotide(b,{s:1.0,rna:b==='U'});n.position.set(NX-8+i*4+(i>2?1.4:0),0.8,0);n.userData.ph.visible=false;s.add(n);return n;});
  // sugars
  const SGX=62;const deo=pentose(false,1.3);deo.position.set(SGX-4.4,0.6,0);s.add(deo);const rib=pentose(true,1.3);rib.position.set(SGX+4.4,0.6,0);s.add(rib);
  const ph5=phosphate();ph5.scale.setScalar(1.8);s.add(ph5);const ring2=new THREE.Mesh(new THREE.TorusGeometry(0.75,0.07,8,32),basic('#ff6fae'));s.add(ring2);
  const baseOn=nucleotide('G',{s:1.3});baseOn.userData.ph.visible=false;baseOn.userData.sugar.visible=false;s.add(baseOn);
  // strand
  const PX=90;const strand=new THREE.Group();strand.position.set(PX,0,0);s.add(strand);const seq='CATGT';const sp=[];
  seq.split('').forEach((b,i)=>{const n=nucleotide(b,{s:1.05});n.position.set(0,(2-i)*1.9,0);strand.add(n);sp.push(n);if(i)strand.add(stick(V3(-0.75*1.05,(2-i)*1.9+0.55*1.05,0),V3(-0.1,(3-i)*1.9-0.1,0),0.07,'#ff6fae'));});
  const hEnd=atom('O',0.3);hEnd.position.set(0.1,-8.2+1.9*0,0);strand.add(hEnd);strand.add(stick(V3(-0.1,(2-4)*1.9-0.1,0),hEnd.position,0.06,'#f2f2f2'));const hh=atom('H',0.18,{label:false});hh.position.set(0.55,-8.35,0);strand.add(hh);
  const arrow=arrow3(V3(-3.2,4.4,0),V3(-3.2,-5.4,0),0.14,'#7a3fe0');strand.add(arrow);
  const geneArrow=new THREE.Group();geneArrow.position.set(PX+6.5,0,0);s.add(geneArrow);['DNA sequence','amino acid sequence','protein shape'].forEach((tx,i)=>{const b=textSprite(tx,['#7a3fe0','#d6336c','#2fa36b'][i],'#fff',0.62);b.position.set(0,3-i*3,0);geneArrow.add(b);if(i)geneArrow.add(arrow3(V3(0,3-i*3+2.3,0),V3(0,3-i*3+0.6,0),0.09,'#3a4a3f'));});
  // DNA ladder → helix
  const DX=120;const dna=helixDNA(9,{R:2.1,dy:1.05,seq:'CATGTCAAC'});dna.position.set(DX,0,0);s.add(dna);
  const aL=arrow3(V3(-3.4,4.6,0),V3(-3.4,-4.6,0),0.13,'#2f8fff'),aR=arrow3(V3(3.4,-4.6,0),V3(3.4,4.6,0),0.13,'#ff6fae');dna.add(aL,aR);
  // RNA hairpin
  const RX=148;const hp=new THREE.Group();hp.position.set(RX,0,0);s.add(hp);const hpts=[];
  for(let i=0;i<6;i++)hpts.push(V3(-1.1,-4+i*1.1,0));for(let i=0;i<=6;i++){const a=Math.PI-i/6*Math.PI;hpts.push(V3(Math.cos(a)*1.1,2.6+Math.sin(a)*1.5,0));}for(let i=5;i>=0;i--)hpts.push(V3(1.1,-4+i*1.1,0));
  hp.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hpts),120,0.14,6),toon('#ff6fae')));
  const st='GCAUCA',cm={A:'U',U:'A',G:'C',C:'G'};for(let i=0;i<6;i++){[[-1,st[i]],[1,cm[st[i]]]].forEach(([sd,b])=>{const r=new THREE.Mesh(G.box,toon(BASECOL[b]));r.scale.set(0.85,0.24,0.3);r.position.set(sd*0.62,-4+i*1.1,0);hp.add(r);const l=letterSprite(b,'#ffffff',0.36);l.position.set(sd*0.62,-4+i*1.1,0.25);hp.add(l);});
    const d=hBondDash(4,'#ffffff');setDash(d,V3(-0.18,-4+i*1.1,0.2),V3(0.18,-4+i*1.1,0.2),0.05);hp.add(d);}
  [[246.6,'pop'],[252.2,'bling'],[258.2,'ding'],[268.8,'pop'],[274.2,'boop'],[280.2,'boop'],[286.2,'boop'],[292.8,'pop'],[298.2,'ding'],[304.2,'buzz'],[310.2,'ding'],[318.8,'pop'],[324.2,'bling'],[330.4,'blip'],[337.2,'pop'],[344.8,'pop'],[356.2,'whoosh'],[362.2,'ding'],[373,'pop'],[378.6,'whoosh'],[384.4,'bling'],[390.2,'ding'],[399,'pop'],[404.2,'boing'],[410.2,'ding']].forEach(([a,b])=>evG(a,b));
  const wl=(g,v)=>()=>g.localToWorld(v.clone());
  S.labels=[
    ['NUCLEIC ACIDS 🧬',V3(0.6,7.4,0),246.8,268,'#7a3fe0','huge'],['DNA',V3(-3.6,-5.6,1),247.4,268,'#7a3fe0','big hot'],['RNA',V3(5,-5.6,1),247.8,268,'#ff6fae','big hot'],
    ['store · transmit · express hereditary info',V3(0.6,5.6,1),252.2,258,'#7a3fe0','big'],
    ['NUCLEOTIDE',V3(NX,4.6,0),268.8,292,'#7a3fe0','huge'],['① nitrogenous base',()=>nt.userData.base.getWorldPosition(V3(0,0,0)).add(V3(0.6,1.8,0.5)),274.2,292,'#ff5a5a','big hot'],
    ['② pentose sugar',()=>nt.userData.sugar.getWorldPosition(V3(0,0,0)).add(V3(0,-1.8,0.5)),280.2,292,'#c79a00','big hot'],['③ phosphate',()=>nt.userData.ph.getWorldPosition(V3(0,0,0)).add(V3(-0.6,1.6,0.5)),286.2,292,'#ff9f1c','big hot'],
    ['PYRIMIDINES: 1 ring',V3(NX-4,3.2,0),298.2,318,'#4f8cff','big hot'],['PURINES: 2 rings',V3(NX+6.4,3.2,0),310.2,318,'#ff5a5a','big hot'],
    ['C',V3(NX-6.9,-2.6,0.6),298.4,318,'#4f8cff'],['T · DNA only',V3(NX-2.9,-2.6,0.6),304.2,318,'#c79a00','big'],['U · RNA only',V3(NX+1.1,-2.6,0.6),304.6,318,'#ff7a2f','big'],['A',V3(NX+6.7,-2.6,0.6),310.4,318,'#ff5a5a'],['G',V3(NX+10.7,-2.6,0.6),310.6,318,'#2fa34a'],
    ['DEOXYRIBOSE (DNA)',V3(SGX-4.4,4.2,0),318.8,344,'#c79a00','big hot'],['RIBOSE (RNA)',V3(SGX+4.4,4.2,0),319.2,344,'#ff6fae','big hot'],
    ['2′: just H',wl(deo,deo.userData.O2.clone().add(V3(0,-0.8,0))),324.2,330,'#6b7c93','big'],['2′: –OH',wl(rib,rib.userData.O2.clone().add(V3(0,-0.8,0))),324.4,330,'#ff3b3b','big'],
    ['phosphate on the 5′ carbon',()=>ph5.position.clone().add(V3(0,1.4,0)),337.2,344,'#ff9f1c','big hot'],['no phosphate = NUCLEOSIDE',V3(SGX+4.4,-4.4,0.5),339.4,344,'#7a3fe0','big'],
    ['5′ PHOSPHATE END',V3(PX-0.6,6.4,0),356.2,372,'#ff9f1c','big hot'],['3′ HYDROXYL END',V3(PX+0.4,-9.4,0),356.6,372,'#ff3b3b','big hot'],
    ['phosphodiester linkage',V3(PX-3.6,1.5,0.6),344.8,356,'#ff6fae','big'],['sugar-phosphate backbone',V3(PX-4.4,-3.6,0.6),350.2,356,'#c79a00','big'],['bases',V3(PX+3,2.8,0.6),350.6,356,'#ff5a5a','big'],
    ['DOUBLE HELIX',V3(DX,6.4,0),372.8,398,'#7a3fe0','huge'],['5′→3′',V3(DX-3.4,5.2,0.5),378.6,390,'#2f8fff','big'],['3′→5′ ANTIPARALLEL',V3(DX+3.4,-5.6,0.5),378.8,390,'#ff6fae','big hot'],
    ['hydrogen bonds',V3(DX+0.4,2.6,1.4),384.4,390,'#6b7c93','big hot'],['A–T · C–G',V3(DX,-5.8,1),390.2,398,'#7a3fe0','big hot'],
    ['RNA: single strand',V3(RX,6,0),398.8,418,'#ff6fae','huge'],['folds back on itself',V3(RX+3.4,3,0.5),404.2,410,'#ff6fae','big'],['A–U · C–G',V3(RX,-5.6,0.5),410.2,418,'#7a3fe0','big hot']
  ];
  const cam=[K(246,[0.6,1.2,22],[0.6,0.4,0]),K(268,[0.6,1.2,20],[0.6,0.4,0]),K(269.4,[NX,0.8,14],[NX,0.4,0]),K(291.6,[NX,0.8,13],[NX,0.4,0]),K(293.2,[NX+1.6,0.6,16],[NX+1.6,-0.2,0]),K(318,[NX+1.6,0.6,15.5],[NX+1.6,-0.2,0]),
    K(319.4,[SGX,0.6,19],[SGX,0.2,0]),K(323.6,[SGX,0.6,18],[SGX,0.2,0]),K(324.8,[SGX+0.5,-0.6,14],[SGX+0.5,-0.8,0]),K(329.6,[SGX+0.5,-0.6,14],[SGX+0.5,-0.8,0]),K(330.8,[SGX-4.4,0.8,11],[SGX-4.4,0.8,0]),K(336.6,[SGX-4.4,0.8,11],[SGX-4.4,0.8,0]),K(337.8,[SGX,1,19],[SGX,0.6,0]),K(344,[SGX,1,19],[SGX,0.6,0]),
    K(345.4,[PX+1,-0.8,20],[PX+1,-1,0]),K(362,[PX+1,-0.8,19],[PX+1,-1,0]),K(363.4,[PX+3.4,-0.6,21],[PX+3.4,-1,0]),K(372,[PX+3.4,-0.6,21],[PX+3.4,-1,0]),
    K(373.4,[DX,0.4,22],[DX,0,0]),K(383.6,[DX,0.4,21],[DX,0,0]),K(384.8,[DX,1.4,11],[DX,1.2,0]),K(389.6,[DX,1.4,11],[DX,1.2,0]),K(390.8,[DX,0.4,21],[DX,0,0]),K(398,[DX,0.4,21],[DX,0,0]),K(399.4,[RX,0.4,19],[RX,0,0]),K(418,[RX,0.4,18],[RX,0,0])];
  S.update=(t,rt)=>{
    popVis(big,t,246.6,268.4);big.userData.place(1,rt*0.5);popVis(rna,t,247.2,268.4);rna.rotation.y=rt*0.4;
    const kn=popScale(t,268.8,292.4,0.4,0.3);nt.visible=kn>0.01;nt.scale.setScalar(Math.max(0.001,kn*1.6));nt.rotation.y=Math.sin(rt*0.5)*0.3;
    const pb=sm(seg(t,274.2,275.4)),ps=sm(seg(t,280.2,281.4)),pp=sm(seg(t,286.2,287.4));const U=nt.userData;
    U.base.position.copy(ntHome.ba).add(V3(lerp(6,0,pb),0,0));U.base.visible=pb>0.01;U.sugar.position.copy(ntHome.su).add(V3(0,lerp(-6,0,ps),0));U.sugar.visible=ps>0.01;U.ph.position.copy(ntHome.ph).add(V3(lerp(-6,0,pp),0,0));U.ph.visible=pp>0.01;
    gal.forEach((n,i)=>{const a=i<3?298.2+i*0.3:310.2+(i-3)*0.3;popVis(n,t,a,318.4);n.rotation.y=Math.sin(rt*0.7+i)*0.3;n.userData.sugar.visible=t>298;});
    popVis(deo,t,318.8,344.4);popVis(rib,t,319.2,344.4);[deo,rib].forEach(g=>{g.rotation.y=Math.sin(rt*0.5)*0.15;g.userData.tags.forEach(l=>{l.visible=t>330.4;});});
    rib.userData.X2.userData.body.material=rib.userData.X2.userData.body.material;
    deo.updateMatrixWorld(true);const c5=deo.localToWorld(deo.userData.C5.clone());const kph=sm(seg(t,337.2,338.6));ph5.visible=t>337&&t<344.4;ph5.position.copy(c5).add(V3(lerp(-5,-0.95,kph),lerp(2,0.35,kph),0));
    ring2.visible=t>330.6&&t<337;ring2.position.copy(deo.localToWorld(deo.userData.C1.clone()));ring2.position.z+=0.3;ring2.scale.setScalar(1+0.1*Math.sin(rt*6));
    const c1=deo.localToWorld(deo.userData.C1.clone());baseOn.visible=t>319&&t<344.4;baseOn.position.copy(c1).add(V3(0.1,-0.02,0));baseOn.userData.base.position.x=0.95*1.3;
    popVis(strand,t,344.6,372.4);sp.forEach((n,i)=>{n.userData.base.rotation.y=Math.sin(rt+i)*0.2;});arrow.visible=t>356.2;popVis(geneArrow,t,362.2,372.4);
    const kd=popVis(dna,t,372.8,398.4);const tw=sm(seg(t,378.6,383.4))*(t<384.2||t>390?1:1);dna.userData.place(t<384.4?tw:t<390?0:1,t>390?(rt-390)*0.5:0);
    aL.visible=aR.visible=t>378.6&&t<390;
    popVis(hp,t,398.8,418.4);hp.rotation.y=Math.sin(rt*0.6)*0.35;
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: PROTEINS (418–574)
   ============================================================ */
function foldPath(n,R,seed){const r=mulberry(seed);const pts=[V3(0,0,0)];let d=V3(1,0,0);for(let i=1;i<n;i++){const p=pts[i-1];const rnd=V3(r()-0.5,r()-0.5,r()-0.5).multiplyScalar(1.6);d.add(rnd).add(p.clone().multiplyScalar(-0.12)).normalize();let q=p.clone().addScaledVector(d,0.85);if(q.length()>R)q.setLength(R);pts.push(q);}return pts;}
function foldedProtein(col,seed,o={}){const g=new THREE.Group();const pts=foldPath(o.n||46,o.R||2.6,seed);g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),240,o.r||0.22,8),toon(col)));
  const core=[];pts.forEach((p,i)=>{if(i%3===0){const inner=p.length()<(o.R||2.6)*0.55;const b=ball(0.2,inner?'#ffd23f':'#7fd0ff');b.position.copy(p);g.add(b);if(inner)core.push(b);}});g.userData={pts,core};return g;}
function antibody(){const g=new THREE.Group();const c='#4f8cff';[[V3(0,-2,0),V3(0,0,0)],[V3(0,0,0),V3(-1.4,1.6,0)],[V3(0,0,0),V3(1.4,1.6,0)]].forEach(([a,b])=>{const m=new THREE.Mesh(capsuleGeo(0.32,a.distanceTo(b)),toon(c));m.position.copy(a).lerp(b,0.5);m.quaternion.setFromUnitVectors(UP,b.clone().sub(a).normalize());g.add(m);});
  [V3(-1.5,1.75,0),V3(1.5,1.75,0)].forEach(p=>{const tip=ball(0.4,'#ffb703');tip.position.copy(p);g.add(tip);});return g;}
function collagen(){const g=new THREE.Group();['#ff9f6a','#ffd0a0','#ff7a5c'].forEach((c,k)=>{const pts=[];for(let i=0;i<=40;i++){const a=i*0.5+k*2.1;pts.push(V3(Math.cos(a)*0.35,-2.5+i*0.125,Math.sin(a)*0.35));}g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),80,0.16,6),toon(c)));});return g;}
function buildProtein(){
  const S=mkScene('#ffe6ef','#eaf4ff',0xf6ecf2,'#e0c0cc');const s=S.scene;const O=418;floorDisc(s,'#ffe0ea',-7.2,200,70);
  const AA=aminoAcid('#ff6fae',{s:1.7});AA.position.set(0,0.4,0);s.add(AA);
  const twenty=[];for(let i=0;i<20;i++){const b=ball(0.32,new THREE.Color().setHSL(i/20,0.7,0.62).getStyle());s.add(b);twenty.push(b);}
  const rTypes=[['#ffd23f','NONPOLAR','hydrophobic'],['#3fd26b','POLAR','hydrophilic'],['#4f8cff','CHARGED','hydrophilic']].map(([c],i)=>{const a=aminoAcid(c,{s:1.25});a.position.set(-7+i*7,-0.2,0);s.add(a);return a;});
  const chg=[chargeTag('+','#1f5fbf',0.6)];rTypes[2].userData.R.add(chg[0]);chg[0].position.set(0.45,0.3,0.3);
  // peptide bond
  const PX=30;const A1=aminoAcid('#ffd23f',{s:1.25}),A2=aminoAcid('#3fd26b',{s:1.25});s.add(A1,A2);const pw=waterMol({s:0.8});s.add(pw);const pbond=stick(V3(0,0,0),V3(1,0,0),0.11,'#ff6fae');s.add(pbond);
  const chainG=new THREE.Group();chainG.position.set(PX,-0.6,0);s.add(chainG);const cps=[];for(let i=0;i<9;i++){const p=V3((i-4)*1.6,i%2?0.35:-0.35,0);cps.push(p);const bb=ball(0.36,'#8a8aa0');bb.position.copy(p);chainG.add(bb);
    const sc=ball(0.3,['#ffd23f','#3fd26b','#4f8cff','#ff6fae'][i%4]);sc.position.copy(p).add(V3(0,i%2?1:-1,0).multiplyScalar(1.0));chainG.add(sc);chainG.add(stick(p,sc.position,0.06,'#bbbbbb'));if(i)chainG.add(stick(cps[i-1],p,0.09,'#6a6a80'));}
  // functions
  const FX=60;const fns=[];const ab=antibody();const en=enzymeModel('#7c5cff',{R:1.5});const ms=new THREE.Group();ms.add(ligandCone('#e0453a',1.6));ms.add(glow('#ff8a6a',3,0.4));
  const cg=collagen();const tr=new THREE.Group();tr.add(lobe(0,0,0,1.5,1.3,1.3,'#d6334a'));[0,1,2,3].forEach(i=>{const o=o2Model();o.position.set(Math.cos(i*1.57)*1.6,Math.sin(i*1.57)*1.4,0.8);o.scale.setScalar(0.8);tr.add(o);});
  [[ab,'ANTIBODY 🛡️','#4f8cff'],[en,'ENZYME ⚙️','#7c5cff'],[ms,'MESSENGER 📨','#e0453a'],[cg,'STRUCTURAL 🏗️','#ff7a5c'],[tr,'TRANSPORT 🚚','#d6334a']].forEach(([m,l,c],i)=>{const g=new THREE.Group();g.add(m);g.position.set(FX-10+i*5,0.4,0);s.add(g);fns.push(g);});
  const sub=substrateWedge('#ffb703',0.8);s.add(sub);
  // structure levels
  const LX=90;const prim=new THREE.Group();prim.position.set(LX,4.2,0);s.add(prim);for(let i=0;i<14;i++){const b=ball(0.36,new THREE.Color().setHSL(i/14,0.7,0.6).getStyle());b.position.set((i-6.5)*0.85,0,0);prim.add(b);if(i)prim.add(stick(V3((i-7.5)*0.85,0,0),b.position,0.08,'#6a6a80'));}
  const hel=new THREE.Group();hel.position.set(LX-4,-2,0);s.add(hel);const hp=[];for(let i=0;i<22;i++){const a=i*100*Math.PI/180;hp.push(V3(Math.cos(a)*1.1,-3+i*0.27,Math.sin(a)*1.1));}
  hel.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hp),200,0.18,8),toon('#ff6fae')));hp.forEach(p=>{const b=ball(0.17,'#8a8aa0');b.position.copy(p);hel.add(b);});
  for(let i=0;i+4<hp.length;i+=2){const d=hBondDash(5,'#ffb703');setDash(d,hp[i],hp[i+4],0.05);hel.add(d);}
  const sht=new THREE.Group();sht.position.set(LX+4,-2,0);s.add(sht);for(let k=0;k<3;k++){const x=(k-1)*1.3;const dir=k%2?-1:1;const pts=[];for(let i=0;i<9;i++)pts.push(V3(x+(i%2?0.18:-0.18),dir*(-2.4+i*0.6),0));
    sht.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,0.13,6),toon('#4f8cff')));const hd=new THREE.Mesh(new THREE.ConeGeometry(0.42,0.7,4),toon('#4f8cff'));hd.position.set(x,dir*2.8,0);if(dir<0)hd.rotation.z=Math.PI;sht.add(hd);
    if(k<2)for(let i=1;i<8;i+=2){const d=hBondDash(4,'#ffb703');setDash(d,V3(x+0.2,-2.4+i*0.6,0),V3(x+1.1,-2.4+i*0.6,0),0.05);sht.add(d);}}
  const TX=118;const tert=foldedProtein('#ff6fae',11,{n:52,R:2.8});tert.position.set(TX-4,0.4,0);s.add(tert);
  const pA=tert.userData.pts[8],pB=tert.userData.pts[37];const S1=atom('S',0.34),S2=atom('S',0.34);S1.position.copy(pA);S2.position.copy(pB);tert.add(S1,S2);tert.add(stick(pA,pB,0.1,'#ffd21f'));
  const quat=new THREE.Group();quat.position.set(TX+5.5,0.4,0);s.add(quat);const qs=[['#ff6fae',3],['#4f8cff',5],['#3fd26b',7],['#ffb703',9]].map(([c,sd],i)=>{const f=foldedProtein(c,sd,{n:30,R:1.6,r:0.18});quat.add(f);return {f,home:V3(i%2?1.4:-1.4,i<2?1.4:-1.4,0)};});
  [[418.8,'pop'],[430.2,'ding'],[436.2,'bling'],[447,'pop'],[452.2,'ding'],[469,'pop'],[474.4,'pop'],[480.2,'whoosh'],[486.2,'ding'],[497,'pop'],[502.2,'pop'],[507.2,'pop'],[512.2,'bling'],[519,'pop'],[530.4,'boop'],[536.2,'bling'],[541.2,'bling'],[547,'pop'],[552.4,'zap'],[558.4,'boing'],[564.2,'fanfare']].forEach(([a,b])=>evG(a,b));
  const wp=(g,k)=>()=>{g.updateMatrixWorld(true);return g.userData[k].getWorldPosition?g.userData[k].getWorldPosition(V3(0,0,0)):g.localToWorld(g.userData[k].clone());};
  S.labels=[
    ['PROTEINS 💪',V3(0,6.4,0),418.8,446,'#d6336c','huge'],['C · H · O · N · S',V3(0,-4.8,1),424.2,430,'#d6336c','big'],
    ['AMINO group',()=>AA.localToWorld(AA.userData.amino.clone()).add(V3(-0.6,1.4,0.5)),430.2,446,'#3d6bff','big hot'],['CARBOXYL group',()=>AA.localToWorld(AA.userData.carboxyl.clone()).add(V3(0.6,1.6,0.5)),430.6,446,'#ff3b3b','big hot'],
    ['central carbon',()=>AA.localToWorld(V3(0,0,0)).add(V3(1.4,0.6,0.6)),431,436,'#41414f','big'],['R = side chain',()=>AA.userData.R.getWorldPosition(V3(0,0,0)).add(V3(0,-1.2,0.5)),436.2,446,'#ff6fae','big hot'],['20 different R groups!',V3(0,-5.6,1),440,446,'#d6336c','big'],
    ['NONPOLAR · hydrophobic',V3(-7,-3.4,0.5),452.2,468,'#c79a00','big hot'],['POLAR · hydrophilic',V3(0,-3.4,0.5),452.6,468,'#2fa34a','big hot'],['CHARGED · hydrophilic',V3(7,-3.4,0.5),453,468,'#2f6fd0','big hot'],
    ['PEPTIDE BOND',()=>pbond.position.clone().add(V3(0,1.2,0.4)),476,486,'#ff6fae','big hot'],['H₂O out 💧',()=>pw.position.clone().add(V3(0,1.1,0)),474.6,480,'#2f8fff','big'],
    ['POLYPEPTIDE',V3(PX,3.6,0),480.2,496,'#d6336c','huge'],['N-terminus (amino end)',V3(PX-6.8,-3.2,0.5),486.2,496,'#3d6bff','big hot'],['C-terminus (carboxyl end)',V3(PX+6.8,-3.2,0.5),486.6,496,'#ff3b3b','big hot'],['backbone',V3(PX-1,-2.2,0.5),481,486,'#6a6a80'],
    ['antibody',V3(FX-10,-2.6,0.5),497,518,'#4f8cff','big'],['enzyme',V3(FX-5,-2.6,0.5),502.2,518,'#7c5cff','big'],['messenger',V3(FX,-2.6,0.5),502.8,518,'#e0453a','big'],['structural',V3(FX+5,-2.6,0.5),507.2,518,'#ff7a5c','big'],['transport',V3(FX+10,-2.6,0.5),507.6,518,'#d6334a','big'],
    ['GENES decide the sequence 🧬',V3(FX,4.6,0),512.2,518,'#7a3fe0','big hot'],
    ['① PRIMARY: AA sequence',V3(LX,5.8,0),519,546,'#d6336c','big hot'],['② SECONDARY',V3(LX,2,0),530.4,546,'#7a3fe0','huge'],['α HELIX: every 4th AA',V3(LX-4,-6.2,0.5),536.2,546,'#ff6fae','big hot'],['β PLEATED SHEET',V3(LX+4,-6.2,0.5),541.2,546,'#4f8cff','big hot'],
    ['③ TERTIARY',V3(TX-4,4.4,0),546.8,574,'#ff6fae','huge'],['hydrophobic core',V3(TX-4,-3.4,1),552.4,558,'#e0a000','big'],['disulfide bridge S–S',()=>tert.localToWorld(pA.clone().lerp(pB,0.5)).add(V3(0,1,1)),552.8,564,'#c79a00','big hot'],
    ['④ QUATERNARY',V3(TX+5.5,4.4,0),558.4,574,'#4f8cff','huge'],['2+ polypeptides',V3(TX+5.5,-3.4,1),559,574,'#4f8cff','big']
  ];
  const cam=[K(418,[0,1,18],[0,0.4,0]),K(429.6,[0,1,17],[0,0.4,0]),K(430.8,[0,0.6,13],[0,0.2,0]),K(446,[0,0.6,13],[0,0.2,0]),K(447.4,[0,0.6,18],[0,-0.4,0]),K(468,[0,0.6,17],[0,-0.4,0]),
    K(469.4,[PX,0.6,18],[PX,0.2,0]),K(479.6,[PX,0.6,17],[PX,0.2,0]),K(480.8,[PX,0.4,20],[PX,-0.4,0]),K(496,[PX,0.4,19],[PX,-0.4,0]),K(497.4,[FX,1,24],[FX,0.2,0]),K(518,[FX,1,23],[FX,0.2,0]),
    K(519.4,[LX,4.4,13],[LX,4,0]),K(529.6,[LX,4.4,13],[LX,4,0]),K(531,[LX,0.6,21],[LX,0,0]),K(535.6,[LX,0.6,21],[LX,0,0]),K(536.6,[LX-4,-1.6,12],[LX-4,-2,0]),K(540.6,[LX-4,-1.6,12],[LX-4,-2,0]),K(541.6,[LX+4,-1.6,12],[LX+4,-2,0]),K(546,[LX+4,-1.6,12],[LX+4,-2,0]),
    K(547.4,[TX-4,0.8,14],[TX-4,0.4,0]),K(557.6,[TX-4,0.8,13],[TX-4,0.4,0]),K(558.8,[TX+1,0.8,22],[TX+1,0.4,0]),K(574,[TX+1,0.8,21],[TX+1,0.4,0])];
  const tmp=V3(0,0,0),tmp2=V3(0,0,0);
  S.update=(t,rt)=>{
    const ka=popScale(t,418.8,446.6,0.4,0.3);AA.visible=ka>0.01;AA.scale.setScalar(Math.max(0.001,ka));AA.rotation.y=Math.sin(rt*0.5)*0.3;setGlow(AA.userData.rMat,t>436?0.3+0.2*Math.sin(rt*5):0);
    twenty.forEach((b,i)=>{b.visible=t>440&&t<446.4;const a=i/20*Math.PI*2+rt*0.4;b.position.set(Math.cos(a)*5.4,0.4+Math.sin(a)*3.4,-1);});
    rTypes.forEach((a,i)=>{popVis(a,t,447+i*0.4,468.4);a.rotation.y=Math.sin(rt*0.6+i)*0.3;setGlow(a.userData.rMat,t>452.2+i*0.4?0.35:0);});
    const pv=t>468.6&&t<480.4;const ap=sm(seg(t,469,473.6)),j=sm(seg(t,474.4,475.6));
    [A1,A2].forEach((a,i)=>{a.visible=pv;a.scale.setScalar(Math.max(0.001,popScale(t,468.8,480.4,0.4,0.3)*1.25));});
    A1.position.set(PX-lerp(5.4,2.75,ap)-1.4,0.2,0);A2.position.set(PX+lerp(5.4,2.75,ap)-1.4+1.4,0.2,0);
    const u1=A1.userData,u2=A2.userData;u1.O2.visible=u1.H2.visible=u1.sO2.visible=u1.sH2.visible=j<0.5;u2.HN[1].visible=u2.sHN[1].visible=j<0.5;
    A1.updateMatrixWorld(true);A2.updateMatrixWorld(true);const c2=u1.C2.getWorldPosition(tmp),n2=u2.N.getWorldPosition(tmp2);pbond.visible=pv&&j>0.5;if(pbond.visible){pbond.position.copy(c2);pbond.scale.set(0.12,c2.distanceTo(n2),0.12);pbond.quaternion.setFromUnitVectors(UP,n2.clone().sub(c2).normalize());pbond.position.lerp(n2,0.5);}
    pw.visible=pv&&j>0.02;pw.position.set(PX,-1.4-j*2.4,0.8);pw.scale.setScalar(Math.min(1,j*1.5));pw.rotation.z=rt;
    popVis(chainG,t,480.2,496.4);chainG.rotation.x=Math.sin(rt*0.6)*0.2;
    fns.forEach((g,i)=>{const a=i===0?497:i<3?502.2+(i-1)*0.4:507.2+(i-3)*0.4;popVis(g,t,a,518.4);g.rotation.y=Math.sin(rt*0.7+i)*0.35;bobY(g,0.4,rt,0.15,1.5,i);});
    sub.visible=t>502.4&&t<518;if(sub.visible){const k=((rt*0.4)%1);fns[1].updateMatrixWorld(true);const site=fns[1].localToWorld(en.userData.site.clone());sub.position.copy(site).add(V3(lerp(3,0,sm(k*2)),0,0.3));en.userData.squeeze(sm(seg(k,0.5,0.7))-sm(seg(k,0.85,1)));}
    popVis(prim,t,519,546.4);popVis(hel,t,530.4,546.4);hel.rotation.y=rt*0.5;popVis(sht,t,530.8,546.4);sht.rotation.y=Math.sin(rt*0.6)*0.5;
    popVis(tert,t,546.8,574.4);tert.rotation.y=rt*0.35;tert.userData.core.forEach(b=>b.scale.setScalar(t>552.2&&t<558?0.28+0.06*Math.sin(rt*6):0.2));
    popVis(quat,t,558.4,574.4);quat.rotation.y=Math.sin(rt*0.5)*0.4;qs.forEach((q,i)=>{const k=sm(seg(t,559+i*0.5,561+i*0.5));q.f.position.copy(q.home).multiplyScalar(lerp(3,1,k));q.f.rotation.set(rt*0.3+i,rt*0.2,0);});
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: TOGETHER (574–600) + FINALE (600–626)
   ============================================================ */
function buildTogether(fin){
  const S=mkScene(fin?'#ffd9ec':'#fff6dc',fin?'#dcecff':'#e8fbff',0xf0eef6,'#c8d8c8');const s=S.scene;const O=fin?600:574;
  if(!fin)floorDisc(s,'#ffeccc',-6.6);
  const items=[[ringSugar(6,1.3),sugarChain(7,{helix:false}),'#e08a00'],[glycerol(0.6),(()=>{const g=new THREE.Group();const gl=new THREE.Mesh(G.box,toon('#f2c98a'));gl.scale.set(0.5,2.4,0.4);g.add(gl);[0.9,0,-0.9].forEach(y=>{const t=new THREE.Mesh(G.box,toon('#ffd23f'));t.scale.set(2.6,0.22,0.22);t.position.set(1.55,y,0);g.add(t);});return g;})(),'#c79a00'],
    [nucleotide('G',{s:0.8}),helixDNA(8,{R:1.0,dy:0.42}),'#7a3fe0'],[aminoAcid('#ff6fae',{s:0.7}),foldedProtein('#ff6fae',4,{n:34,R:1.7,r:0.17}),'#d6336c']];
  const groups=items.map(([m,p,c],i)=>{const g=new THREE.Group();g.position.set(-10.5+i*7,0,0);s.add(g);m.position.y=2.6;p.position.y=-2.4;g.add(m,p);if(!fin)g.add(arrow3(V3(0,1.1,0),V3(0,-0.4,0),0.1,c));if(!fin)pedestal(s,-10.5+i*7,-5.8,0,'#ffffff',1.9);return {g,m,p};});
  const conf=fin?confettiIn(s):null;
  if(!fin)[[574.8,'pop'],[580.2,'ding'],[586.2,'ding'],[593.2,'bling']].forEach(([a,b])=>evG(a,b));
  S.labels=fin?[]:[['CARBOHYDRATES',V3(-10.5,5,0),575,600,'#e08a00','big'],['LIPIDS',V3(-3.5,5,0),575.4,600,'#c79a00','big'],['NUCLEIC ACIDS',V3(3.5,5,0),575.8,600,'#7a3fe0','big'],['PROTEINS',V3(10.5,5,0),576.2,600,'#d6336c','big'],
    ['monomer',V3(-15.4,2.6,0),576.6,600,'#2f8fff'],['polymer',V3(-15.4,-2.4,0),577,600,'#2fa36b']];
  S.update=(t,rt)=>{
    groups.forEach((o,i)=>{if(!fin){popVis(o.g,t,574.8+i*0.4,1e9);}o.m.rotation.y=Math.sin(rt*0.7+i)*0.4;o.p.rotation.y=rt*0.4+i;if(o.p.userData.place)o.p.userData.place(1,rt*0.5);
      if(fin){o.g.position.y=Math.abs(Math.sin(rt*3.2+i))*0.8;o.g.rotation.z=Math.sin(rt*3+i)*0.15;}});
    if(conf)conf(t-O,rt);
    const cx=fin?-3:0;camera.position.set(cx+Math.sin(rt*0.22)*2.4,0.8+Math.sin(rt*0.35)*0.4,fin?27:23);camera.lookAt(cx,0,0);
  };
  return globalTime(S,O);
}
//@@SCHED
const SCHED=[[0,'intro'],[30,'carbs'],[128,'lipids'],[246,'nucleic'],[418,'protein'],[574,'together'],[600,'finale']];
const CUTS=[[30,'SWEET!'],[128,'OILY!'],[246,'GENETIC!'],[418,'POWER UP!'],[574,'ALL TOGETHER!'],[600,'TA-DA!']];
//@@PIP
const FIN0=600;
const PIP_JUMPS=[29,81,127,175,245,291,371,417,467,495,573,598];
const PIP_SWEAT=[],PIP_SHIVER=[];
const PIP_OUTFIT=on=>({chef:on(30,246),goggles:on(246,418),band:on(418,574),explorer:on(574,FIN0)});
//@@QUIZ
const ANS={1:'Amino group',2:'Carboxyl group',3:'R group (side chain)',4:'Peptide bond',5:'Phosphate group',6:'Five-carbon sugar',7:'Nitrogenous base',8:'Hydrogen bonds',9:'5′ end',10:'3′ end',11:'Hydrophilic head',12:'Hydrophobic tails',13:'Glycerol',14:'Monosaccharide',15:'α helix',16:'β pleated sheet'};
const BANK=Object.values(ANS).slice().sort((a,b)=>a.localeCompare(b));
const NBL=Object.keys(ANS).length;
const DIAG_NOTE='Top left: two amino acids joined. Top right: a short piece of DNA. Bottom left: a phospholipid and a glucose molecule. Bottom right: protein secondary structures.';
const DIAG=(()=>{
  const F='font-family="Nunito,sans-serif"';
  const T=(x,y,s,c='#16351f',sz=14)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz}" font-weight="900" fill="${c}" ${F}>${s}</text>`;
  const at=(x,y,r,fill,lab,tc='#fff')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="rgba(0,0,0,.3)" stroke-width="2"/>${lab?T(x,y+5,lab,tc,13):''}`;
  const L=(a,b,c,d,col='#777',w=4)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col}" stroke-width="${w}"/>`;
  const aa=(x,y,rc)=>L(x-50,y,x,y)+L(x,y,x+50,y)+L(x,y,x,y+44)+L(x+50,y,x+70,y-30)+L(x+52,y-4,x+72,y-34)+at(x-50,y,15,'#3d6bff','N')+at(x,y,15,'#41414f','C')+at(x+50,y,15,'#41414f','C')+at(x+72,y-32,13,'#ff3b3b','O')+at(x,y+46,16,rc,'R');
  const leftAA=aa(88,110,'#ffd23f')+L(38,110,26,92)+L(38,110,26,128)+at(26,92,8,'#fff')+at(26,128,8,'#fff');
  const rightAA=aa(256,110,'#3fd26b')+L(306,110,330,128)+at(330,130,12,'#ff3b3b','O')+L(330,130,352,140)+at(352,142,8,'#fff');
  const pep=L(138,110,206,110,'#ff6fae',7);
  const base=(x,y,c,lab)=>`<rect x="${x}" y="${y-11}" width="64" height="22" rx="6" fill="${c}"/>`+T(x+32,y+5,lab,'#fff',13);
  let dna='';const sq=[['A','T'],['C','G'],['G','C'],['T','A']];sq.forEach(([a,b],i)=>{const y=68+i*48;dna+=`<polygon points="${pentP(520,y)}" fill="#e0b98a" stroke="#a07a4a" stroke-width="2"/>`+at(496,y-24,10,'#ff9f1c')+`<polygon points="${pentP(740,y)}" fill="#e0b98a" stroke="#a07a4a" stroke-width="2"/>`+at(764,y+24,10,'#ff9f1c')+base(540,y,BASECOL[a],a)+base(656,y,BASECOL[b],b)+`<line x1="606" y1="${y}" x2="654" y2="${y}" stroke="#7a3fe0" stroke-width="3" stroke-dasharray="4 4"/>`;
    if(i)dna+=L(496,y-24,520,y-48-12,'#ff9f1c',3)+L(764,y-24,740,y-48+12,'#ff9f1c',3);});
  function pentP(cx,cy){return [90,18,-54,-126,162].map(d=>`${(cx+Math.cos(d*Math.PI/180)*18).toFixed(1)},${(cy-Math.sin(d*Math.PI/180)*18).toFixed(1)}`).join(' ');}
  const phl=at(110,330,22,'#4f8cff')+at(110,372,16,'#ff9f1c','P')+`<rect x="80" y="396" width="60" height="22" rx="6" fill="#f2c98a"/>`+`<path d="M95,418 L88,440 L98,462 L90,484 L100,506" stroke="#e0b000" stroke-width="7" fill="none"/><path d="M125,418 L132,440 L122,462 L140,478 L150,500" stroke="#e0b000" stroke-width="7" fill="none"/>`;
  const hexPts=(cx,cy,r)=>[0,1,2,3,4,5].map(i=>{const a=Math.PI/2+i*Math.PI/3;return `${(cx+Math.cos(a)*r).toFixed(1)},${(cy-Math.sin(a)*r).toFixed(1)}`;}).join(' ');
  const glc=`<polygon points="${hexPts(300,420,48)}" fill="#ffe680" stroke="#c79a00" stroke-width="4"/>`+T(300,426,'glucose','#7a5a00',13)+at(300,372,11,'#ff3b3b','O');
  let hel='';for(let i=0;i<=16;i++){const y=318+i*12,x=560+Math.sin(i*1.2)*30;hel+=(i?`<line x1="${(560+Math.sin((i-1)*1.2)*30).toFixed(1)}" y1="${y-12}" x2="${x.toFixed(1)}" y2="${y}" stroke="#ff6fae" stroke-width="8" stroke-linecap="round"/>`:'');}
  let sh='';[0,1,2].forEach(k=>{const x=700+k*40;sh+=`<path d="M${x},${k%2?318:500} L${x},${k%2?500:318}" stroke="#4f8cff" stroke-width="12" marker-end="url(#ab)"/>`;});
  [0,1,2,3].forEach(i=>{const y=350+i*40;sh+=`<line x1="706" y1="${y}" x2="734" y2="${y}" stroke="#ffb703" stroke-width="3" stroke-dasharray="4 3"/><line x1="746" y1="${y}" x2="774" y2="${y}" stroke="#ffb703" stroke-width="3" stroke-dasharray="4 3"/>`;});
  const marks=[[1,52,56],[2,392,50],[3,88,214],[4,172,150],[5,462,96],[6,462,170],[7,572,30],[8,630,250],[9,466,32],[10,500,250],[11,180,320],[12,180,470],[13,190,406],[14,380,470],[15,620,300],[16,830,300]];
  const ptr=[[52,56,62,100],[392,50,350,82],[88,214,88,170],[172,150,172,116],[462,96,484,92],[462,170,502,166],[572,30,572,56],[630,250,630,214],[466,32,488,40],[500,250,516,226],[180,320,134,330],[180,470,140,470],[190,406,142,406],[380,470,340,446],[620,300,592,320],[830,300,800,320]];
  return `<svg viewBox="0 0 860 540" role="img" aria-label="Diagram with 16 numbered blanks: amino acids, DNA, a phospholipid, glucose and protein structures">
<defs><marker id="ab" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#4f8cff"/></marker></defs>
<rect x="16" y="16" width="410" height="250" rx="18" fill="#ffeef4" stroke="#f0c0d0" stroke-width="3"/><rect x="438" y="16" width="408" height="250" rx="18" fill="#f0eaff" stroke="#d0c0f0" stroke-width="3"/>
<rect x="16" y="278" width="410" height="246" rx="18" fill="#fff8dc" stroke="#ecd88a" stroke-width="3"/><rect x="438" y="278" width="408" height="246" rx="18" fill="#eef6ff" stroke="#c0d4f0" stroke-width="3"/>
${pep}${leftAA}${rightAA}${T(220,244,'two amino acids joined','#d6336c',14)}
${dna}${T(470,252,'','#000')}${T(642,30,'','#000')}
${phl}${glc}${hel}${sh}${T(560,516,'protein','#d6336c',13)}${T(740,516,'protein','#2f6fd0',13)}
${ptr.map(([a,b,c,d])=>L(a,b,c,d,'#16351f',2.5)).join('')}
${marks.map(([n,x,y])=>`<g class="mk" data-n="${n}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="16" fill="#1d6b2c" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" ${F}>${n}</text></g>`).join('')}
</svg>`;})();
const MCQ=[
 ['Polymers are built from monomers by a ___ reaction, which ___ a water molecule.',['dehydration; removes','hydrolysis; removes','dehydration; adds','hydrolysis; adds'],'Hydrolysis is the reverse: it adds water to break bonds.',0],
 ['Which elements make up carbohydrates?',['C, H and O','C, H, O, N and S','C, H, O, N and P','Only C and H'],'Carbohydrates are made of carbon, hydrogen and oxygen.',1],
 ['Carbohydrates contain which functional groups?',['A carbonyl group and many hydroxyl groups','Amino and carboxyl groups','Only phosphate groups','No functional groups'],'Carbonyl (C=O) plus many hydroxyls (–OH).',1],
 ['A monosaccharide has 4 carbons. What is its formula?',['C₄H₈O₄','C₄H₄O₄','C₄H₁₀O₂','C₆H₁₂O₆'],'Monosaccharides are multiples of CH₂O: (CH₂O)×4 = C₄H₈O₄ (threose).',1],
 ['Glucose is mainly used by cells for…',['Fuel in cellular respiration','Building cell membranes','Storing genetic information','Making exoskeletons'],'Monosaccharides are nutrients and fuel for cells.',1],
 ['Sucrose is a disaccharide made of…',['Glucose + fructose','Glucose + glucose','Glycerol + fatty acids','Two amino acids'],'Plants transport carbohydrates as sucrose.',2],
 ['Plants store excess glucose as ___, while animals store it as ___.',['starch; glycogen','glycogen; starch','cellulose; chitin','sucrose; starch'],'Glycogen is stored in liver and muscle cells.',3],
 ['Where do animals store glycogen?',['Liver and muscle cells','Bones and skin','The cell wall','The nucleus'],'Glycogen is a storage polysaccharide.',3],
 ['Which polysaccharide forms plant cell walls?',['Cellulose','Glycogen','Chitin','Starch'],'Cellulose is a tough structural polysaccharide.',4],
 ['Chitin forms…',['The exoskeleton of arthropods','Plant cell walls','Cell membranes','Animal fat stores'],'Chitin is a structural polysaccharide.',4],
 ['Why are lipids often not considered true macromolecules?',['They do not include true polymers and are generally small','They contain no carbon','They are polar','They are made of amino acids'],'Lipids are not built from repeating monomers.',5],
 ['Lipids are…',['Nonpolar and hydrophobic','Polar and hydrophilic','Charged and water-soluble','Made of nucleotides'],'That\'s why oil doesn\'t mix with water.',5],
 ['A fat is made of…',['One glycerol and three fatty acids','Two glycerols and one fatty acid','Four fused rings','Amino acids linked by peptide bonds'],'Fatty acids join glycerol by ester linkages.',6],
 ['An ester linkage forms between…',['A hydroxyl group and a carboxyl group','Two amino groups','Two phosphate groups','A base and a sugar'],'Glycerol\'s –OH + a fatty acid\'s –COOH (water is released).',6],
 ['A saturated fatty acid has…',['No double bonds between carbons, so the maximum number of hydrogens','One or more C=C double bonds','A kinked tail','A phosphate head'],'Think: saturated with hydrogen.',7],
 ['What do C=C double bonds do to a fatty acid?',['Put kinks in the chain (unsaturated)','Make it saturated','Turn it into a steroid','Make it hydrophilic'],'Kinked chains can\'t pack as tightly.',7],
 ['A phospholipid has…',['Two fatty acids attached to a glycerol and a phosphate group','Three fatty acids and a glycerol','Four fused rings','A nitrogenous base'],'Phospholipids are the main component of cell membranes.',8],
 ['In a phospholipid, the head is ___ and the tails are ___.',['hydrophilic; hydrophobic','hydrophobic; hydrophilic','nonpolar; polar','charged; charged'],'In water they form a bilayer with tails inside.',8],
 ['Steroids are lipids with…',['Four fused rings','Three fatty acids','A phosphate head','A double helix'],'The groups attached to the rings decide the type of steroid.',9],
 ['Which is an example of a steroid?',['Testosterone','Glycogen','Sucrose','Insulin'],'Testosterone has the four-ring steroid skeleton.',9],
 ['What is the function of nucleic acids?',['Store, transmit and express hereditary information','Store energy as fat','Form cell walls','Speed up reactions'],'DNA and RNA carry genetic information.',10],
 ['A nucleotide is made of…',['A nitrogenous base, a five-carbon sugar and a phosphate group','An amino group, a carboxyl group and an R group','Glycerol and fatty acids','Glucose and fructose'],'In a polynucleotide, each monomer has one phosphate.',11],
 ['Pyrimidines have ___ ring(s); purines have ___.',['one; two','two; one','one; one','two; two'],'Pyrimidines: C, T, U. Purines: A, G.',12],
 ['Which base is found only in RNA?',['Uracil','Thymine','Adenine','Guanine'],'Thymine is only found in DNA.',12],
 ['Which are purines?',['Adenine and guanine','Cytosine and thymine','Uracil and cytosine','Thymine and uracil'],'Purines have a 6-atom ring fused to a 5-atom ring.',12],
 ['DNA contains the sugar ___, and RNA contains ___.',['deoxyribose; ribose','ribose; deoxyribose','glucose; fructose','ribose; glucose'],'Ribose has an –OH on the 2′ carbon; deoxyribose does not.',13],
 ['To form a nucleotide, the phosphate group is attached to the sugar\'s…',['5′ carbon','1′ carbon','2′ carbon','3′ carbon'],'Without the phosphate, the sugar + base is a nucleoside.',13],
 ['Adjacent nucleotides are linked by…',['Phosphodiester linkages','Peptide bonds','Ester linkages','Disulfide bridges'],'They form the sugar-phosphate backbone.',14],
 ['A polynucleotide has a 5′ end with a ___ and a 3′ end with a ___.',['phosphate; hydroxyl','hydroxyl; phosphate','base; sugar','amino group; carboxyl group'],'Strands have directionality: 5′ → 3′.',14],
 ['The sequence of bases in a gene dictates…',['The amino acid sequence, and so the protein\'s structure','The number of fatty acids in a fat','The type of sugar in starch','Nothing about proteins'],'Sequence → primary structure → 3D structure.',14],
 ['What holds the two strands of DNA together?',['Hydrogen bonds between bases','Peptide bonds','Phosphodiester linkages between the strands','Disulfide bridges'],'The strands are antiparallel.',15],
 ['What is the complement of 5′-CATGTCAAC-3′?',['3′-GTACAGTTG-5′','5′-GTACAGTTG-3′','3′-CATGTCAAC-5′','3′-GUACAGUUG-5′'],'A–T and C–G, and the new strand runs antiparallel.',15],
 ['A fragment has the sequence ACUGA. Is it DNA or RNA?',['RNA, because it contains uracil','DNA, because it contains adenine','DNA, because it contains guanine','It could be either'],'Uracil is only found in RNA.',16],
 ['Why is RNA variable in shape?',['Bases within the single strand can pair with each other','It has two strands','It contains thymine','It has no sugar'],'In RNA, A pairs with U and C with G.',16],
 ['Proteins are made of which elements?',['C, H, O, N and S','C, H and O','C, H, O, N and P','C and H only'],'Sulfur appears in some side chains (cysteine).',17],
 ['Every amino acid has…',['An amino group, a carboxyl group and a unique R group','A phosphate, a sugar and a base','Glycerol and three fatty acids','Four fused rings'],'There are 20 different amino acids.',17],
 ['What makes each amino acid unique?',['Its side chain (R group)','Its amino group','Its carboxyl group','Its central carbon'],'R groups can be nonpolar, polar or charged.',18],
 ['A peptide bond forms between…',['The carboxyl group of one amino acid and the amino group of another','Two R groups','Two phosphate groups','A sugar and a base'],'It\'s a dehydration reaction: water is released.',19],
 ['The two ends of a polypeptide are…',['The N-terminus (free amino group) and the C-terminus (free carboxyl group)','The 5′ and 3′ ends','The head and the tails','The purine and pyrimidine ends'],'Each end is chemically unique.',19],
 ['Which protein function is matched correctly?',['Antibody: helps protect the body from disease','Enzyme: stores genetic information','Messenger: forms cell walls','Structural: carries out reactions'],'Enzymes carry out reactions; messengers (hormones) transmit signals.',20],
 ['How is the amino acid sequence of a polypeptide determined?',['By genes','By the R groups','By the cell membrane','Randomly'],'DNA → amino acid sequence.',20],
 ['Secondary structure (α helix, β pleated sheet) is held together by…',['Hydrogen bonds within the polypeptide backbone','Side-chain interactions','Peptide bonds only','Phosphodiester linkages'],'α helix: H bonds between every 4th amino acid.',21],
 ['Tertiary structure is caused by…',['Interactions between side chains, reinforced by hydrophobic interactions and disulfide bridges','Hydrogen bonds in the backbone only','The linear sequence only','Two or more polypeptides joining'],'Disulfide bridges are covalent S–S bonds between cysteines.',22],
 ['Quaternary structure is…',['The association of two or more polypeptides (only some proteins)','The linear chain of amino acids','An α helix','Found in every protein'],'All four levels determine function.',22],
 ['Alpha amylase works best at pH 6.7–7.0. What would most likely happen at pH 8.5?',['It would not work optimally or could denature, because its shape changes','It would work twice as fast','It would turn into a carbohydrate','Nothing, pH never affects proteins'],'Shape determines function; changing conditions can change the shape.',22],
 ['Which pair is matched correctly?',['Nucleic acids: nucleotides → DNA and RNA','Lipids: amino acids → polypeptides','Proteins: monosaccharides → polysaccharides','Carbohydrates: glycerol and fatty acids'],'Review the "putting it all together" chart.',23]
];
const FRQS=[
 {title:'Practice FRQ #1: Cystic fibrosis',prompt:'Cystic fibrosis is a serious disease affecting the lungs and digestive system. It results from the deletion of three nucleotides in the CFTR gene. This gene codes for a transmembrane protein that regulates ion channels in epithelial tissue.',
  parts:[['a','Explain how deleting three nucleotides could change the CFTR protein.','The DNA <b>base sequence dictates the amino acid sequence</b>. Deleting three nucleotides removes (or changes) an amino acid, changing the protein\'s <b>primary structure</b>.'],
   ['b','Explain how this change could result in cystic fibrosis.','A change in primary structure changes how the <b>side chains interact</b>, so the protein folds into a different <b>3D (tertiary) shape</b>. Because <b>shape determines function</b>, the misfolded CFTR protein cannot regulate the ion channels properly, causing the disease.']]},
 {title:'Practice FRQ #2: Alpha amylase',prompt:'Saliva is a mix of water, electrolytes and enzymes. One important enzyme in saliva is alpha amylase, which begins the digestion of starch into maltose.',
  parts:[['a','Identify the type of monomer of which alpha amylase is composed.','<b>Amino acids.</b> Enzymes are <b>proteins</b>, which are polymers of amino acids.'],
   ['b','Identify and explain how the reaction that lets alpha amylase break down starch occurs.','A <b>hydrolysis</b> reaction. Alpha amylase uses <b>water</b> to break the bonds between the glucose monomers of starch, breaking it into smaller pieces (maltose).'],
   ['c','The optimum pH for alpha amylase is 6.7–7.0. Predict what would happen if the pH of the mouth increased to 8.5.','pH 8.5 is outside the optimal range, so the enzyme would <b>not function optimally</b> or could <b>denature</b>: its <b>shape changes</b>, so it can no longer break down starch well.']]},
 {title:'Practice FRQ #3: DNA vs RNA',prompt:'Your lab partner hands you a fragment of genetic material with the sequence ACUGA.',
  parts:[['a','Describe the main differences between DNA and RNA.','<b>Sugar:</b> DNA has deoxyribose, RNA has ribose. <b>Bases:</b> DNA uses A, T, C, G; RNA uses A, U, C, G. <b>Strands:</b> DNA is double-stranded (double helix); RNA is single-stranded.'],
   ['b','Is the fragment DNA or RNA? Justify your answer.','<b>RNA</b>, because it contains <b>uracil (U)</b>, which is only found in RNA.'],
   ['c','Write the complementary strand of 5′-CATGTCAAC-3′.','<b>3′-GTACAGTTG-5′</b>. A pairs with T and C pairs with G, and the strands are <b>antiparallel</b>.']]}
];
//@@INIT
  build('intro',buildIntro);build('carbs',buildCarbs);build('lipids',buildLipids);build('nucleic',buildNucleic);build('protein',buildProtein);
  build('together',()=>buildTogether(false));build('finale',()=>buildTogether(true));
