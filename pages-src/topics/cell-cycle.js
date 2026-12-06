//@@TITLE
Pip's Cell Cycle Deep Dive
//@@CSS
.c-g1{background:#2fa36b}.c-s{background:#2f8fff}.c-g2{background:#8a4dff}.c-m{background:#ff6fae}.c-ck{background:#ff9f1c;color:#3a2400}.c-go{background:#2fa34a}.c-stop{background:#e03131}.c-mom{background:#ff6fae}.c-dad{background:#4f8cff}.c-cyc{background:#ff9f1c;color:#3a2400}.c-cdk{background:#2f6fd0}
.steps{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:9px}
.steps span{background:#fff;border:2.5px solid var(--c);color:var(--ink);border-radius:10px;padding:5px 9px;font-weight:900;font-size:clamp(12px,1.5vw,16px)}
.steps span i{display:block;font-style:normal;font-size:10px;font-weight:800;opacity:.75}
.calc{margin-top:9px;background:#eef8ff;border-radius:9px;padding:7px 10px;font-size:12.5px;line-height:1.5;font-variant-numeric:tabular-nums}
.calc b{color:#1d4f9a}
//@@FINAL
    <div class="col lr"><h3>① DNA → chromosomes</h3><p class="where">📍 Topic 4.5</p><p>DNA + <b>histones</b> → nucleosomes → <b>chromatin</b> → condensed <b>chromosome</b>. Sister chromatids join at the <b>centromere</b>; kinetochores grab the spindle.</p></div>
    <div class="col cc"><h3>② Cell cycle & mitosis</h3><p class="where">📍 G1 → S → G2 → M</p><p>Interphase is ~90%. Prophase, prometaphase, metaphase, anaphase, telophase + <b>cytokinesis</b> → 2 identical diploid cells.</p></div>
    <div class="col ox"><h3>③ Regulation</h3><p class="where">📍 Topic 4.6</p><p><b>G1</b> (→ G0), <b>G2</b> and <b>M</b> checkpoints. <b>Cyclins</b> rise & fall; <b>CDKs</b> stay constant. Growth factors, contact & anchorage.</p></div>
    <div class="col fe"><h3>④ Cancer</h3><p class="where">📍 evading the cycle</p><p>Mutations → ignore checkpoints, avoid apoptosis. Benign vs <b>malignant</b> → metastasis. <b>Oncogene</b> = stuck gas; tumor suppressor = brakes.</p></div>
//@@H1
PIP'S <span>CELL CYCLE</span> DEEP DIVE
//@@INTRO
Everything from Unit 4, Topics 4.5 &amp; 4.6: how DNA is packed into chromosomes, the cell cycle, every stage of mitosis, cell cycle checkpoints, cyclins &amp; CDKs, and how cancer cells escape control!
//@@HINT
about 10 min · 🔊 sound on · Space = play/pause · N/P = next/prev chapter · ←/→ = skip 5s · C = chapters · I = notes · Q = quiz
//@@CONTENT
const TOTAL=604;
const PARTS={1:['Part 1 · DNA & chromosomes','#bfe9ff'],2:['Part 2 · Cell cycle & mitosis','#ffd0e6'],3:['Part 3 · Regulation','#fff3a8'],4:['Part 4 · Cancer','#ffd8c8'],5:['Wrap-up','#bff0d8']};
const CHAPTERS=[
  {t:0,  p:1,name:'Why cells divide'},
  {t:24, p:1,name:'Packing up DNA'},
  {t:58, p:1,name:'Sister chromatids'},
  {t:80, p:1,name:'The genome'},
  {t:104,p:1,name:'Diploid vs haploid'},
  {t:128,p:2,name:'The cell cycle'},
  {t:150,p:2,name:'Interphase: G1, S, G2'},
  {t:176,p:2,name:'M phase'},
  {t:194,p:2,name:'Prophase'},
  {t:218,p:2,name:'Prometaphase'},
  {t:236,p:2,name:'Metaphase'},
  {t:254,p:2,name:'Anaphase'},
  {t:272,p:2,name:'Telophase'},
  {t:290,p:2,name:'Cytokinesis'},
  {t:314,p:2,name:'Tracking chromosomes'},
  {t:344,p:3,name:'Checkpoints'},
  {t:358,p:3,name:'G1 checkpoint & G0'},
  {t:386,p:3,name:'G2 checkpoint'},
  {t:404,p:3,name:'M (spindle) checkpoint'},
  {t:420,p:3,name:'Cyclins & CDKs'},
  {t:450,p:3,name:'External signals'},
  {t:480,p:4,name:'Cancer & mutations'},
  {t:496,p:4,name:'Normal vs cancer cells'},
  {t:516,p:4,name:'Tumors & metastasis'},
  {t:540,p:4,name:'Proto-oncogenes & tumor suppressors'},
  {t:566,p:4,name:'Cancer prevention'},
  {t:586,p:5,name:'Recap'}
];
const CAPS=[
  [0.5,6,"Hiya, it's Pip! 🌱 Today: Topics 4.5 and 4.6, the CELL CYCLE. How does one cell become two?"],
  [6,12,"Cell division is an integral part of life. It lets organisms REPRODUCE… 🐣"],
  [12,18,"…GROW, by making more and more cells… 📈"],
  [18,24,"…and REPAIR tissue, filling in a gap with brand-new cells. 🩹"],
  [24.8,30,"The CELL CYCLE is the life of a cell from its formation until it divides."],
  [30,36,"Before dividing, a cell must ORGANIZE and PACKAGE its DNA. Here's the long DNA double helix…"],
  [36,42,"DNA wraps around proteins called HISTONES, forming NUCLEOSOMES, like beads on a string. 📿"],
  [42,48,"Strings of nucleosomes form CHROMATIN. When a cell isn't dividing, chromatin is NON-CONDENSED."],
  [48,53,"After DNA replication, chromatin CONDENSES to form a CHROMOSOME…"],
  [53,58,"…densely packed, so it's much easier to divide. Like packing a suitcase before a trip! 🧳"],
  [58.8,64,"Since the DNA was REPLICATED, each chromosome has a duplicated copy."],
  [64,69,"The copies join together to form SISTER CHROMATIDS. 👯"],
  [69,74,"The CENTROMERE is the region where the sister chromatids are most closely attached."],
  [74,80,"KINETOCHORES are proteins on the centromere that link each sister chromatid to the MITOTIC SPINDLE."],
  [80.8,86,"The GENOME is all of a cell's genetic information: all of its DNA."],
  [86,92,"PROKARYOTES have a single, CIRCULAR DNA molecule. ⭕"],
  [92,98,"EUKARYOTES have one or more LINEAR chromosomes."],
  [98,104,"Every eukaryote has a specific number: humans 46, chimps 48, elephants 56! 🐘"],
  [104.8,110,"Two types of cells! SOMATIC (body) cells are DIPLOID, 2n: two sets of chromosomes."],
  [110,116,"One set comes from each parent: in humans 2n = 46, 23 from mom and 23 from dad."],
  [116,122,"GAMETES (eggs and sperm) are HAPLOID, n: one set. In humans, n = 23."],
  [122,128,"Body cells divide by MITOSIS; gametes come from MEIOSIS. This unit focuses on mitosis!"],
  [128.8,134,"Here's the CELL CYCLE! It alternates between INTERPHASE and the M PHASE."],
  [134,140,"The order: G1 → S → G2 → mitosis → cytokinesis… then around again! 🔁"],
  [140,150,"INTERPHASE is the longest part: about 90% of the cycle."],
  [150.8,157,"G1, the first gap phase: the cell GROWS and carries out its normal functions."],
  [157,164,"S, the synthesis phase: DNA REPLICATION happens and the chromosomes are duplicated."],
  [164,170,"G2, the second gap phase: final growth and preparation for mitosis."],
  [170,176,"Notice: the chromosomes are copied in S, BEFORE the cell divides."],
  [176.8,182,"Then the M PHASE: MITOSIS divides the nucleus, and CYTOKINESIS divides the cytoplasm."],
  [182,188,"Mitosis results in 2 IDENTICAL DIPLOID daughter cells."],
  [188,194,"Mitosis has 5 stages: prophase, prometaphase, metaphase, anaphase, telophase (+ cytokinesis)."],
  [194.8,200,"PROPHASE! The chromatin CONDENSES into chromosomes."],
  [200,206,"The NUCLEOLUS disappears…"],
  [206,211,"…and the duplicated chromosomes appear as SISTER CHROMATIDS."],
  [211,218,"The MITOTIC SPINDLE begins to form, and the CENTROSOMES move away from each other."],
  [218.8,224,"PROMETAPHASE! The NUCLEAR ENVELOPE fragments. 💥"],
  [224,231,"Microtubules enter the nuclear area, and some attach to the KINETOCHORES."],
  [231,236,"The chromosomes get tugged toward the middle…"],
  [236.8,242,"METAPHASE! The centrosomes are at OPPOSITE POLES."],
  [242,248,"The chromosomes LINE UP at the METAPHASE PLATE, right down the middle. 📏"],
  [248,254,"Microtubules are attached to EACH kinetochore. Ready to pull!"],
  [254.8,261,"ANAPHASE! The sister chromatids SEPARATE and move to opposite ends…"],
  [261,267,"…because the microtubules attached to them SHORTEN. ⬅️➡️"],
  [267,272,"The cell ELONGATES. Each end now has a full set of chromosomes."],
  [272.8,278,"TELOPHASE! Two DAUGHTER NUCLEI form."],
  [278,284,"The chromosomes become LESS CONDENSED…"],
  [284,290,"…and the NUCLEOLI reappear."],
  [290.8,296,"CYTOKINESIS divides the cytoplasm. In ANIMAL cells, a CLEAVAGE FURROW appears…"],
  [296,302,"…pinched by a CONTRACTILE RING of actin filaments. Squeeeeze! 🤏"],
  [302,308,"PLANT cells have a cell wall, so instead, vesicles from the GOLGI travel to the middle…"],
  [308,314,"…and fuse to form a CELL PLATE, which becomes the new wall between the two cells. 🧱"],
  [314.8,320,"Let's TRACK the chromosomes! This parent cell is 2n = 2: one maternal, one paternal chromosome."],
  [320,326,"After S phase: still 2 chromosomes, but now 4 CHROMATIDS."],
  [326,332,"In ANAPHASE, the chromatids separate. Each one now counts as its own chromosome: 4!"],
  [332,338,"Result: two 2n = 2 daughter cells, each with 2 chromosomes, identical to the parent. ✅"],
  [338,344,"Count = number of centromeres! Human cells: 46 → 46 (92 chromatids) → 92 in anaphase → 46 + 46."],
  [344.8,351,"Topic 4.6: REGULATION. Throughout the cycle there are CHECKPOINTS: control points that regulate it."],
  [351,358,"At each checkpoint, the cell gets STOP or GO signals. 🚦"],
  [358.8,364,"The G1 CHECKPOINT is the MOST IMPORTANT one."],
  [364,370,"It checks the cell's SIZE, GROWTH FACTORS, and DNA DAMAGE."],
  [370,376,"GO! The cell completes the whole cell cycle. 🟢"],
  [376,381,"STOP! The cell enters a non-dividing state called G0. 🔴"],
  [381,386,"Some cells, like muscle and nerve cells, stay in G0 forever. Others can be called back."],
  [386.8,392,"The G2 CHECKPOINT checks that DNA replication is COMPLETE, and for DNA damage."],
  [392,398,"GO: on to mitosis! STOP: the cycle stops and the cell attempts to REPAIR the damage. 🔧"],
  [398,404,"If the damage can't be fixed, the cell undergoes APOPTOSIS: programmed cell death."],
  [404.8,410,"The M, or SPINDLE, CHECKPOINT happens at metaphase."],
  [410,415,"It checks that microtubules are attached at EVERY kinetochore. One's missing… PAUSE! ⏸️"],
  [415,420,"All attached? GO! The cell proceeds to anaphase and completes mitosis."],
  [420.8,426,"What sends the stop and go signals? An internal control system: CYCLINS and CDKs."],
  [426,432,"CYCLINS are proteins whose concentration VARIES. They're made and broken down at specific stages."],
  [432,438,"CDKs, cyclin-dependent kinases, are enzymes that stay CONSTANT…"],
  [438,444,"…but are only ACTIVE when their specific cyclin is present. Together: a cyclin-CDK complex!"],
  [444,450,"Active complexes PHOSPHORYLATE target proteins, which trigger key events in the cycle."],
  [450.8,456,"EXTERNAL regulators too! GROWTH FACTORS are signals released by cells that stimulate growth."],
  [456,462,"They start a SIGNAL TRANSDUCTION pathway that activates CDKs, so the cycle moves forward."],
  [462,468,"CONTACT (density) INHIBITION: when cells touch, receptors start a pathway that stops the cycle in G1."],
  [468,474,"That's why normal cells stop dividing once they form a single layer."],
  [474,480,"ANCHORAGE DEPENDENCE: cells must be attached to other cells or the extracellular matrix to divide. ⚓"],
  [480.8,486,"Part 4: CANCER. Normal cells become cancerous through DNA MUTATIONS: changes in the DNA."],
  [486,496,"Cancer cells have, on average, 60 or more mutations in genes that regulate cell growth. 🧬"],
  [496.8,502,"NORMAL cells follow checkpoints and divide about 20 to 50 times in a petri dish."],
  [502,508,"They go through APOPTOSIS when there are significant errors."],
  [508,516,"CANCER cells don't follow checkpoints, evade apoptosis, and divide forever: they're 'immortal'."],
  [516.8,522,"Uncontrolled growth can form a TUMOR: a mass of tissue formed by abnormal cells."],
  [522,528,"A BENIGN tumor's cells are abnormal but stay at the tumor site. They can't spread."],
  [528,534,"A MALIGNANT tumor is cancerous: its cells lose anchorage dependence and can leave…"],
  [534,540,"…and spread elsewhere in the body through the blood. That's METASTASIS. 🩸"],
  [540.8,546,"Two kinds of genes control the cycle. PROTO-ONCOGENES stimulate division: the GAS pedal. 🟢"],
  [546,552,"TUMOR-SUPPRESSOR genes inhibit division: the BRAKES. 🔴"],
  [552,559,"A mutated proto-oncogene becomes an ONCOGENE: more protein made, or each protein more active. Gas stuck down!"],
  [559,566,"Break the brakes too, and the cell divides out of control. Mutations in these genes can lead to cancer."],
  [566.8,572,"Cancer can affect anyone, but you can LOWER your risk! Don't smoke or vape: nicotine causes mutations. 🚭"],
  [572,577,"Eat healthy and drink water. 🍎💧"],
  [577,582,"Protect your skin with SPF: the sun can cause mutations in skin cells. 🧴☀️"],
  [582,586,"And ask about family history and get regular cancer screenings. 🩺"],
  [586.8,592,"You did it! 🎉 DNA → chromatin → chromosomes. G1 → S → G2 → mitosis → cytokinesis."],
  [592,598,"Checkpoints, cyclins and CDKs keep the cycle in check. Cancer cells escape control."],
  [598,604,"Now hit REVIEW QUIZ! Label the diagram, try practice questions, and tackle the FRQs. 📝"]
];
const ch=(c,txt,sub)=>`<span class="chip ${c}">${txt}${sub?`<i>${sub}</i>`:''}</span>`;
const op=x=>`<span class="op">${x}</span>`;
const stageRow=`<div class="steps"><span style="--c:#8a4dff">Prophase<i>condense · spindle</i></span><span style="--c:#c060e0">Prometaphase<i>envelope breaks</i></span><span style="--c:#ff6fae">Metaphase<i>line up</i></span><span style="--c:#ff9f1c">Anaphase<i>chromatids split</i></span><span style="--c:#2fa36b">Telophase<i>2 nuclei</i></span><span style="--c:#2f8fff">Cytokinesis<i>2 cells</i></span></div>`;
const ncTable=`<table class="cmp sum"><tr><td></td><th style="background:#2fa36b">Normal cells</th><th style="background:#e03131">Cancer cells</th></tr>
<tr><td>Checkpoints</td><td>follow them</td><td>ignore them</td></tr><tr><td>Divisions (in a dish)</td><td>about 20–50</td><td>infinite ("immortal")</td></tr><tr><td>Errors</td><td>apoptosis</td><td>evade apoptosis, keep dividing</td></tr></table>`;
const ckTable=`<table class="cmp sum"><tr><td></td><th style="background:#2fa36b">G1</th><th style="background:#8a4dff">G2</th><th style="background:#ff6fae">M (spindle)</th></tr>
<tr><td>Checks</td><td>size, growth factors, DNA damage</td><td>DNA replication done, DNA damage</td><td>spindle attached at every kinetochore</td></tr><tr><td>Stop →</td><td>G0</td><td>repair, or apoptosis</td><td>pause until attached</td></tr></table>`;
const INFO=[
 `<h2>Why cells divide</h2><div class="where">📍 Topic 4.5</div><ul>
  <li>Cell division is an integral part of life.</li>
  <li>It allows for <b>reproduction</b> of cells, <b>growth</b>, and <b>tissue repair</b>.</li></ul>
  <div class="term"><b>Cell cycle:</b> the life of a cell from its formation until it divides.</div>`,
 `<h2>Packing up DNA</h2><div class="where">📍 organization of DNA</div><ul>
  <li>Cells must organize and package their DNA before division.</li>
  <li>DNA wraps around proteins called <b>histones</b> → <b>nucleosomes</b>.</li>
  <li>Strings of nucleosomes form <b>chromatin</b>.</li>
  <li>Not dividing: chromatin is <b>non-condensed</b>.</li>
  <li>After DNA replication, chromatin <b>condenses</b> into a <b>chromosome</b>: densely packed for easier division.</li></ul>`,
 `<h2>Sister chromatids</h2><div class="where">📍 a duplicated chromosome</div><ul>
  <li>Since the DNA was replicated, each chromosome has a <b>duplicated copy</b>.</li>
  <li>The copies join to form <b>sister chromatids</b>.</li>
  <li><b>Centromere:</b> the region where the sister chromatids are most closely attached.</li>
  <li><b>Kinetochore:</b> proteins on the centromere that link each sister chromatid to the <b>mitotic spindle</b>.</li></ul>`,
 `<h2>The genome</h2><div class="where">📍 all of a cell's DNA</div><ul>
  <li><b>Genome:</b> all of a cell's genetic information (DNA).</li>
  <li><b>Prokaryotes:</b> a single, <b>circular</b> DNA.</li>
  <li><b>Eukaryotes:</b> one or more <b>linear</b> chromosomes.</li>
  <li>Every eukaryote has a specific number: humans <b>46</b>, chimps <b>48</b>, elephants <b>56</b>.</li></ul>`,
 `<h2>Diploid vs haploid</h2><div class="where">📍 types of cells</div><ul>
  <li><b>Somatic (body) cells:</b> <b>diploid (2n)</b>, two sets of chromosomes, one from each parent. Divide by <b>mitosis</b>. Humans: 2n = 46 (23 from mom, 23 from dad).</li>
  <li><b>Gametes (eggs/sperm):</b> <b>haploid (n)</b>, one set. Made by <b>meiosis</b>. Humans: n = 23.</li></ul>
  <div class="term"><b>Note:</b> this unit focuses on mitosis.</div>`,
 `<h2>The cell cycle</h2><div class="where">📍 interphase ⇄ M phase</div><ul>
  <li>The cell cycle alternates between <b>interphase</b> and <b>mitosis</b>.</li>
  <li><b>G1 → S → G2 → mitosis → cytokinesis</b></li>
  <li>Interphase is the <b>longest</b> portion (about <b>90%</b>).</li></ul>`,
 `<h2>Interphase: G1, S, G2</h2><div class="where">📍 ~90% of the cycle</div><ul>
  <li><b>G1</b> ("first gap"): the cell grows and carries out normal functions.</li>
  <li><b>S</b> ("synthesis"): DNA replication and chromosome duplication.</li>
  <li><b>G2</b> ("second gap"): final growth and preparation for mitosis.</li></ul>`,
 `<h2>M phase</h2><div class="where">📍 mitosis + cytokinesis</div><ul>
  <li><b>Mitosis:</b> the nucleus divides.</li><li><b>Cytokinesis:</b> the cytoplasm divides.</li>
  <li>Mitosis results in <b>2 identical diploid daughter cells</b>.</li>
  <li>5 stages: <b>prophase, prometaphase, metaphase, anaphase, telophase</b> (and cytokinesis).</li></ul>`,
 `<h2>Prophase</h2><div class="where">📍 stage 1</div><ul>
  <li>Chromatin <b>condenses</b>.</li><li><b>Nucleoli disappear</b>.</li>
  <li>Duplicated chromosomes appear as <b>sister chromatids</b>.</li>
  <li>The <b>mitotic spindle</b> begins to form.</li><li><b>Centrosomes</b> move away from each other.</li></ul>`,
 `<h2>Prometaphase</h2><div class="where">📍 stage 2</div><ul>
  <li>The <b>nuclear envelope fragments</b>.</li>
  <li>Microtubules enter the nuclear area and some <b>attach to kinetochores</b>.</li></ul>`,
 `<h2>Metaphase</h2><div class="where">📍 stage 3</div><ul>
  <li>Centrosomes are at <b>opposite poles</b>.</li>
  <li>Chromosomes <b>line up at the metaphase plate</b>.</li>
  <li>Microtubules are attached to <b>each kinetochore</b>.</li></ul>`,
 `<h2>Anaphase</h2><div class="where">📍 stage 4</div><ul>
  <li><b>Sister chromatids separate</b> and move to opposite ends of the cell, because the microtubules <b>shorten</b>.</li>
  <li>The cell <b>elongates</b>.</li></ul>`,
 `<h2>Telophase</h2><div class="where">📍 stage 5</div><ul>
  <li><b>Two daughter nuclei</b> form.</li><li><b>Nucleoli reappear</b>.</li>
  <li>Chromosomes become <b>less condensed</b>.</li></ul>`,
 `<h2>Cytokinesis</h2><div class="where">📍 the cytoplasm divides</div><ul>
  <li><b>Animals:</b> a <b>cleavage furrow</b> appears, due to a <b>contractile ring of actin filaments</b>.</li>
  <li><b>Plants:</b> <b>vesicles</b> made by the <b>Golgi</b> travel to the middle of the cell and form a <b>cell plate</b>.</li></ul>`,
 `<h2>Tracking chromosomes</h2><div class="where">📍 count the centromeres</div><ul>
  <li><b>Parent cell</b> 2n = 2: 2 chromosomes (1 maternal, 1 paternal).</li>
  <li><b>After S phase:</b> 2 chromosomes, <b>4 chromatids</b>.</li>
  <li><b>Anaphase:</b> 4 chromosomes.</li>
  <li><b>Daughter cells:</b> 2n = 2, 2 chromosomes each.</li></ul><div class="calc" id="stats"></div>`,
 `<h2>Checkpoints</h2><div class="where">📍 Topic 4.6</div><ul>
  <li>Throughout the cell cycle there are <b>checkpoints</b>: control points that regulate the cell cycle.</li>
  <li>Cells receive <b>stop/go signals</b>.</li></ul>${ckTable}`,
 `<h2>G1 checkpoint & G0</h2><div class="where">📍 the most important checkpoint</div><ul>
  <li>Checks <b>cell size</b>, <b>growth factors</b> and <b>DNA damage</b>.</li>
  <li><b>Go:</b> the cell completes the whole cell cycle.</li>
  <li><b>Stop:</b> the cell enters a nondividing (quiescent) state, <b>G0</b>.</li>
  <li>Some cells stay in G0 forever (<b>muscle/nerve</b> cells); some can be called back into the cycle.</li></ul>`,
 `<h2>G2 checkpoint</h2><div class="where">📍 before mitosis</div><ul>
  <li>Checks for <b>completion of DNA replication</b> and <b>DNA damage</b>.</li>
  <li><b>Go:</b> the cell proceeds to mitosis.</li>
  <li><b>Stop:</b> the cycle stops and the cell attempts to <b>repair</b> the damage.</li>
  <li>If it can't be repaired: <b>apoptosis</b> (programmed cell death).</li></ul>`,
 `<h2>M (spindle) checkpoint</h2><div class="where">📍 at metaphase</div><ul>
  <li>Checks for <b>microtubule attachment</b> to chromosomes at the <b>kinetochores</b>.</li>
  <li><b>Go:</b> the cell proceeds to anaphase and completes mitosis.</li>
  <li><b>Stop:</b> mitosis pauses so the spindle can finish attaching.</li></ul>`,
 `<h2>Cyclins & CDKs</h2><div class="where">📍 internal regulators</div><ul>
  <li><b>Cyclins:</b> proteins whose <b>concentration varies</b>; synthesized and degraded at specific stages.</li>
  <li><b>CDKs</b> (cyclin-dependent kinases): enzymes whose concentration stays <b>constant</b>; <b>active only when their specific cyclin is present</b>.</li>
  <li>Each <b>cyclin-CDK complex</b> has a specific effect: active complexes <b>phosphorylate target proteins</b> that regulate key events.</li></ul>`,
 `<h2>External signals</h2><div class="where">📍 external regulators</div><ul>
  <li><b>Growth factors:</b> released by cells to stimulate growth → signal transduction → <b>CDKs activated</b> → cycle progresses.</li>
  <li><b>Contact (density) inhibition:</b> surface receptors sense contact with other cells → pathway <b>stops the cycle in G1</b>.</li>
  <li><b>Anchorage dependence:</b> cells must be attached to other cells or the <b>extracellular matrix</b> to divide.</li></ul>`,
 `<h2>Cancer & mutations</h2><div class="where">📍 evasion of the cell cycle</div><ul>
  <li>Normal cells become cancerous through <b>DNA mutations</b> (changes in the DNA).</li>
  <li>Cancer cells have, on average, <b>60 or more mutations</b> in genes that regulate cell growth.</li></ul>`,
 `<h2>Normal vs cancer cells</h2><div class="where">📍 in a petri dish</div>${ncTable}`,
 `<h2>Tumors & metastasis</h2><div class="where">📍 uncontrolled growth</div><ul>
  <li><b>Tumor:</b> a mass of tissue formed by abnormal cells.</li>
  <li><b>Benign:</b> abnormal but not cancerous (yet); cells stay at the tumor site.</li>
  <li><b>Malignant:</b> cancerous cells that <b>lose anchorage dependence</b> and can leave the tumor.</li>
  <li><b>Metastasis:</b> cells separate from the tumor and spread elsewhere in the body.</li></ul>`,
 `<h2>Proto-oncogenes & tumor suppressors</h2><div class="where">📍 control of the cell cycle</div><ul>
  <li><b>Proto-oncogene:</b> stimulates normal cell growth & division (the gas).</li>
  <li><b>Tumor-suppressor gene:</b> inhibits cell division (the brakes).</li>
  <li>A mutated proto-oncogene = an <b>oncogene</b> (cancer-causing): <b>more product</b> made, or <b>each protein more active</b>.</li>
  <li>Mutations in these genes can lead to cancer.</li></ul>`,
 `<h2>Cancer prevention</h2><div class="where">📍 lower your risk</div><ul>
  <li><b>Don't smoke</b> (cigarettes, vapes): nicotine causes mutations at high rates.</li>
  <li><b>Eat healthy and drink water.</b></li>
  <li><b>Use SPF:</b> sun damages skin cells and can cause mutations.</li>
  <li>Ask about <b>family history</b>; get regular <b>screenings</b>.</li></ul>`,
 `<h2>Recap</h2><ul><li>DNA + histones → nucleosomes → chromatin → chromosome</li><li>G1 → S → G2 → mitosis (PPMAT) → cytokinesis</li><li>Checkpoints G1/G0, G2, M · cyclins vary, CDKs constant</li><li>Cancer: mutations in proto-oncogenes & tumor suppressors</li></ul>
  <div class="quiz"><b>Next:</b> press 📝 to label the diagram, try practice questions, and practice the FRQs!</div>`
];
const CARDS=[
  {a:53.4,b:58,html:`<div class="pixhead">PACKING DNA</div><div class="row">${ch('c-s','DNA')}${op('→')}${ch('c-ck','histones','proteins')}${op('→')}${ch('c-m','nucleosomes')}${op('→')}${ch('c-g2','chromatin')}${op('→')}${ch('c-g1','chromosome','condensed')}</div>`},
  {a:98.4,b:104,html:`<div class="pixhead">CHROMOSOME NUMBERS</div><div class="row">${ch('c-m','Humans','46')}${ch('c-g2','Chimps','48')}${ch('c-s','Elephants','56')}</div>`},
  {a:116.4,b:122,html:`<div class="pixhead">TYPES OF CELLS</div><div class="oil"><div class="r"><big>SOMATIC</big>diploid 2n · mitosis · humans 2n = 46</div><div class="o"><big>GAMETES</big>haploid n · meiosis · humans n = 23</div></div>`},
  {a:188.4,b:194,html:`<div class="pixhead">THE STAGES OF MITOSIS</div>${stageRow}`},
  {a:338.4,b:344,html:`<div class="pixhead">HUMAN CELLS: TRACKING CHROMOSOMES</div><div class="row">${ch('c-g1','Parent','46 chromosomes')}${op('→')}${ch('c-s','After S','46 · 92 chromatids')}${op('→')}${ch('c-ck','Anaphase','92 chromosomes')}${op('→')}${ch('c-m','Daughters','46 + 46')}</div>`},
  {a:351.4,b:358,html:`<div class="pixhead">3 MAJOR CHECKPOINTS</div><div class="row">${ch('c-g1','G1','size · growth factors · DNA')}${ch('c-g2','G2','replication done? damage?')}${ch('c-m','M (spindle)','all kinetochores attached?')}</div>`},
  {a:486.4,b:496,html:`<div class="pixhead">CANCER = MUTATIONS</div><div class="sub">Cancer cells average <b>60 or more mutations</b> in genes that regulate cell growth.</div>`},
  {a:508.4,b:516,html:`<div class="pixhead">NORMAL VS CANCER CELLS</div>${ncTable}`},
  {a:559.4,b:566,html:`<div class="pixhead">CONTROL OF THE CELL CYCLE</div><div class="oil"><div class="r"><big>PROTO-ONCOGENE</big>stimulates division (gas) → mutated = ONCOGENE</div><div class="o"><big>TUMOR SUPPRESSOR</big>inhibits division (brakes)</div></div>`}
];
//@@SCENES
const eyeC=[];
const MOM='#ff6fae',DAD='#4f8cff';
/* ---------- shared models ---------- */
function setStick(m,a,b){const d=b.clone().sub(a);const L=d.length();m.position.copy(a).addScaledVector(d,0.5);const r=m.userData.r||0.05;m.scale.set(r,Math.max(L,0.001),r);if(L>1e-4)m.quaternion.setFromUnitVectors(UP,d.multiplyScalar(1/L));}
function mtLine(col='#4f8cff',r=0.05,mat){const m=new THREE.Mesh(G.cyl,mat||toon(col));m.userData.r=r;return m;}
/* chromosome: replicated = two sister chromatids in an X, joined at the centromere, kinetochores on the outer faces */
function chromo(col,len=1.6,o={}){const g=new THREE.Group();const r=o.r||0.2;const mat=o.mat||flashMat(col);const sis=[];const n=o.single?1:2;
const armGeo=capsuleGeo(r,len*0.5,10);
  for(let i=0;i<n;i++){const s=n===1?0:(i?1:-1);const c=new THREE.Group();c.position.x=s*r*0.85;g.add(c);
    const up=new THREE.Group(),dn=new THREE.Group();c.add(up,dn);
    const a=new THREE.Mesh(armGeo,mat);a.position.y=len*0.25+r*0.2;up.add(a);const b=new THREE.Mesh(armGeo,mat);b.position.y=-(len*0.25+r*0.2);dn.add(b);
    const band=toon('#ffffff',{transparent:true,opacity:0.35});[0.55,-0.45].forEach(f=>{const t=new THREE.Mesh(new THREE.CylinderGeometry(r*1.02,r*1.02,r*0.35,12),band);t.position.y=f*len*0.5;(f>0?up:dn).add(t);});
    const cen=ball(r*0.62,o.cen||'#3a2a5a');c.add(cen);
    const kin=new THREE.Mesh(new THREE.CylinderGeometry(r*0.55,r*0.55,r*0.4,12),flashMat('#ffd23f'));kin.rotation.z=Math.PI/2;kin.position.x=(s||1)*r*0.95;kin.visible=n===2&&o.kin!==false;c.add(kin);
    c.userData={s,up,dn,kin,cen};sis.push(c);}
  g.userData={sis,r,len,mat};setSplay(g,o.single?0:0.22,0);return g;}
/* splay = X opening; trail = arms dragged behind while moving (anaphase) */
function setSplay(g,sp,trail){g.userData.sis.forEach(c=>{const s=c.userData.s;c.userData.up.rotation.z=-s*sp+s*trail;c.userData.dn.rotation.z=s*sp-s*trail;});}
function chromatinTangle(cols,R,seed=4,rad=0.07){const g=new THREE.Group();const r=mulberry(seed);cols.forEach((c,k)=>{const pts=[];let p=V3((r()-0.5)*R,(r()-0.5)*R,(r()-0.5)*R*0.6);let h=V3(r()-0.5,r()-0.5,r()-0.5).normalize();
  for(let i=0;i<60;i++){h.add(V3(r()-0.5,r()-0.5,(r()-0.5)*0.6).multiplyScalar(0.9)).normalize();p=p.clone().addScaledVector(h,R*0.16);if(p.length()>R*0.85){p.setLength(R*0.85);h.negate();}pts.push(p);}
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,false,'centripetal'),260,rad,5),toon(c)));});return g;}
function centrioles(s=1){const g=new THREE.Group();const m=toon('#2f8fff'),m2=toon('#9fd0ff');
  [0,1].forEach(k=>{const c=new THREE.Group();for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const t=new THREE.Mesh(G.cyl,i%2?m2:m);t.scale.set(0.06,0.7,0.06);t.position.set(Math.cos(a)*0.26,0,Math.sin(a)*0.26);c.add(t);}
    if(k){c.rotation.z=Math.PI/2;c.position.set(0.5,0.1,0);}g.add(c);});g.add(glow('#9fd8ff',2.2,0.6));g.scale.setScalar(s);return g;}
function aster(n=10,L=1.4,col='#7fb0ff'){const g=new THREE.Group();const m=toon(col);for(let i=0;i<n;i++){const a=i/n*Math.PI*2+0.2;const st=mtLine(col,0.035,m);setStick(st,V3(0,0,0),V3(Math.cos(a)*L,Math.sin(a)*L,(i%3-1)*0.4));g.add(st);}return g;}
/* a cell body you can stretch along x and pinch in the middle (lathe around the x axis) */
function cellBody(R,L,col='#fff3dc',edge='#ffa86b'){const pts=[];const N=48;for(let i=0;i<=N;i++){const a=-Math.PI/2+i/N*Math.PI;pts.push(new THREE.Vector2(Math.cos(a)+1e-3,Math.sin(a)));}
  const geo=new THREE.LatheGeometry(pts,56);const pos=geo.attributes.position;const base=[];for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);const rr2=Math.hypot(x,z)||1e-3;base.push([y,x/rr2,z/rr2]);}
  const inner=new THREE.Mesh(geo,toon(col,{transparent:true,opacity:0.22,depthWrite:false}));const outer=new THREE.Mesh(geo,toon(edge,{transparent:true,opacity:0.38,depthWrite:false,side:THREE.BackSide}));
  const g=new THREE.Group();g.add(outer,inner);g.rotation.z=-Math.PI/2;
  const set=(Lh,pinch)=>{for(let i=0;i<pos.count;i++){const [u,dx,dz]=base[i];const rad=R*Math.sqrt(Math.max(0,1-u*u))*(1-pinch*Math.exp(-((u/0.22)**2)));pos.setXYZ(i,dx*rad,u*Lh,dz*rad);}pos.needsUpdate=true;geo.computeVertexNormals();};
  set(L,0);g.userData={set,R,mat:inner.material};return g;}
function histone(s=1){const g=new THREE.Group();[[0.2,0.2],[-0.2,0.2],[0.2,-0.2],[-0.2,-0.2]].forEach(([x,y],i)=>[-0.17,0.17].forEach((z,k)=>{g.add(lobe(x*s,y*s,z*s,0.27*s,0.27*s,0.22*s,(i+k)%2?'#ffb703':'#ffd23f'));}));return g;}
/* the cell-cycle wheel: segments clockwise from the top */
const PH=[['G1',0,0.4,'#2fa36b'],['S',0.4,0.7,'#2f8fff'],['G2',0.7,0.88,'#8a4dff'],['M',0.88,0.96,'#ff6fae'],['C',0.96,1,'#ff9fc8']];
const angOf=f=>Math.PI/2-f*Math.PI*2;
function cycleWheel(R=4.5){const g=new THREE.Group();const segs={};
  PH.forEach(([k,a,b,c])=>{const m=new THREE.Mesh(new THREE.TorusGeometry(R,0.55,12,90,(b-a)*Math.PI*2-0.03),flashMat(c));m.rotation.z=angOf(b)+0.015;g.add(m);segs[k]=m;});
  const br=(a,b,col,rr2)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(rr2,0.09,6,90,(b-a)*Math.PI*2),toon(col));m.rotation.z=angOf(b);g.add(m);return m;};
  const inter=br(0,0.88,'#2fa36b',R+1.05),mph=br(0.88,1,'#ff6fae',R+1.05);
  const arrows=[];for(let i=0;i<5;i++){const f=(i+0.5)/5;const a=angOf(f);const c=new THREE.Mesh(new THREE.ConeGeometry(0.28,0.5,3),toon('#ffffff'));c.position.set(Math.cos(a)*R,Math.sin(a)*R,0.6);c.rotation.z=a+Math.PI;g.add(c);arrows.push(c);}
  g.userData={segs,R,inter,mph};return g;}
const ptOn=(R,f,z=0)=>V3(Math.cos(angOf(f))*R,Math.sin(angOf(f))*R,z);
function gate(){const g=new THREE.Group();const post=new THREE.Mesh(G.cyl,toon('#6a6a7a'));post.scale.set(0.08,1.4,0.08);post.position.y=-0.7;g.add(post);
  const sign=new THREE.Mesh(new THREE.CylinderGeometry(0.62,0.62,0.16,8),flashMat('#e03131'));sign.rotation.x=Math.PI/2;sign.rotation.y=Math.PI/8;g.add(sign);
  const rim2=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.06,6,8),toon('#ffffff'));rim2.rotation.z=Math.PI/8;rim2.position.z=0.09;g.add(rim2);g.userData={sign};return g;}
function setGate(gt,state,rt){const m=gt.userData.sign.material;m.color.set(state==='go'?'#2fb34a':state==='stop'?'#e03131':'#9a9aa8');setGlow(m,state?0.3+0.15*Math.sin(rt*6):0,state==='go'?[0.3,1,0.4]:[1,0.3,0.3]);}
function dish(R=5){const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.CylinderGeometry(R,R,0.18,48),toon('#eaf6ff',{transparent:true,opacity:0.75})));
  const wall=new THREE.Mesh(new THREE.CylinderGeometry(R,R,0.9,48,1,true),toon('#bfe4ff',{transparent:true,opacity:0.35,side:THREE.DoubleSide,depthWrite:false}));wall.position.y=0.4;g.add(wall);
  const lip=new THREE.Mesh(new THREE.TorusGeometry(R,0.07,6,48),toon('#9fd0ff'));lip.rotation.x=Math.PI/2;lip.position.y=0.85;g.add(lip);return g;}
function flatCell(col,r=0.8,eyes){const c=cellBlob(col,r,eyes);c.scale.set(1,0.55,1);return c;}
/* ============================================================
   SCENE: DNA (0–128): why divide, packing DNA, chromatids, genome, ploidy
   ============================================================ */
function buildDNA(){
  const S=mkScene('#d6f0ff','#fff6e6',0xeef4f2,'#c8d8b8');const s=S.scene;const O=0;floorDisc(s,'#e6f4dc',-6,260,60);
  // why divide: cells multiplying + tissue repair
  const kids=[];const CX=8.5;for(let i=0;i<8;i++){const c=cellBlob(CELLCOLS[i%6],1.05,eyeC);s.add(c);kids.push(c);}
  const homes=[[0,0],[2.3,0],[-2.3,0],[4.6,0],[-4.6,0],[1.15,-2.1],[-1.15,-2.1],[3.45,-2.1]].map(([x,y])=>V3(CX+x,1.2+y,0));
  const tissue=[];for(let i=0;i<7;i++){const b=new THREE.Mesh(G.sphere,flashMat('#ffc8a8'));b.scale.set(0.9,0.72,0.75);b.position.set(CX-5.1+i*1.7,-3.4,0);s.add(b);tissue.push(b);}
  const plug=new THREE.Mesh(G.sphere,flashMat('#9fe8c0'));s.add(plug);
  // packing DNA, left → right along x
  const PX=34;const helix=dnaModel(6);helix.position.set(PX-12,0.6,0);s.add(helix);
  const nucs=[];const pts=[];const NC=5;for(let i=0;i<NC;i++){const cx=PX-4.4+i*2.2;const h=histone(1);h.position.set(cx,0.6,0);s.add(h);nucs.push(h);
    if(i===0)pts.push(V3(cx-1.4,0.6,0.2));for(let k=0;k<=22;k++){const a=Math.PI*0.5-k/22*Math.PI*2*1.7;pts.push(V3(cx+Math.cos(a)*0.62,0.6+Math.sin(a)*0.62,-0.35+k/22*0.7));}}
  pts.push(V3(PX+5.2,0.6,0.2));const wrap=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),500,0.085,6),flashMat('#7a3fe0'));s.add(wrap);
  const fiber=new THREE.Group();fiber.position.set(PX+11,0.6,0);s.add(fiber);{const fp=[];for(let i=0;i<=30;i++){const a=i*0.9;const p=V3(-3+i*0.2,Math.cos(a)*0.75,Math.sin(a)*0.75);fp.push(p);if(i%2===0){const h=ball(0.3,'#ffb703');h.position.copy(p);fiber.add(h);}}
    fiber.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(fp),200,0.06,5),toon('#7a3fe0')));}
  const loose=chromatinTangle(['#9b6bff'],2.4,7,0.06);loose.position.set(PX+11,0.6,0);s.add(loose);
  const big=chromo('#9b6bff',3.4,{r:0.42});big.position.set(PX+20,0.6,0);s.add(big);
  const arrs=[[PX-8.4,PX-6.6],[PX+5.6,PX+7.4],[PX+14.6,PX+16.6]].map(([a,b])=>{const m=arrow3(V3(a,0.6,0),V3(b,0.6,0),0.1,'#16351f');s.add(m);return m;});
  // sister chromatids close-up
  const SX=PX+20;const single=chromo(MOM,3.4,{r:0.42,single:true});single.position.set(SX,0.6,0);s.add(single);
  // genome
  const GX=96;const bact=new THREE.Group();bact.position.set(GX-5,0.6,0);s.add(bact);{const b=new THREE.Mesh(capsuleGeo(1.5,3.2,20),toon('#8fd6ff',{transparent:true,opacity:0.5,depthWrite:false}));b.rotation.z=Math.PI/2;bact.add(b);
    const ring=[];for(let i=0;i<=60;i++){const a=i/60*Math.PI*2;ring.push(V3(Math.cos(a)*1.7+Math.sin(a*5)*0.18,Math.sin(a)*0.8+Math.cos(a*4)*0.15,Math.sin(a*3)*0.3));}bact.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ring,true),160,0.08,6,true),toon('#ff6fae')));}
  const euk=new THREE.Group();euk.position.set(GX+5,0.6,0);s.add(euk);{const nb=new THREE.Mesh(G.sphere,toon('#c9a6ff',{transparent:true,opacity:0.35,depthWrite:false}));nb.scale.setScalar(2.8);euk.add(nb);
    [[-1.2,0.6,0.2,'#ff6fae',1.8],[0,1,0.6,'#4f8cff',2.2],[1.1,-0.2,0.0,'#2fa36b',1.4],[-0.3,-1.2,0.5,'#ff9f1c',1.6]].forEach(([x,y,r,c,l])=>{const m=new THREE.Mesh(capsuleGeo(0.16,l),toon(c));m.position.set(x,y,0.8);m.rotation.z=r+0.4;euk.add(m);});}
  // diploid vs haploid
  const DX=128;const soma=cellBlob('#ffe0ec',3.2,null);soma.position.set(DX-4.5,0.6,-1);s.add(soma);const gam=cellBlob('#fff2c8',2.1,null);gam.position.set(DX+5,0.6,-1);s.add(gam);
  const somaC=[],gamC=[];[1.5,1.1,0.7].forEach((L,k)=>{[MOM,DAD].forEach((c,j)=>{const m=chromo(c,L,{single:true,r:0.17});m.position.set(DX-6+k*1.4+j*0.55,0.6+(k%2?0.4:-0.3),2);s.add(m);somaC.push(m);});
    const m=chromo(k%2?DAD:MOM,L,{single:true,r:0.17});m.position.set(DX+4+k*0.95,0.6+(k%2?0.3:-0.2),1.6);s.add(m);gamC.push(m);});
  [[0.4,'boing'],[6.2,'pop'],[12.2,'pop'],[18.2,'ding'],[25,'pop'],[30.2,'whoosh'],[36.2,'ding'],[42.2,'ding'],[48.2,'zap'],[53.2,'bling'],[59,'pop'],[64.2,'ding'],[69.2,'ding'],[74.2,'ding'],[81,'pop'],[86.2,'boop'],[92.2,'boop'],[98.2,'bling'],[105,'pop'],[110.2,'ding'],[116.2,'ding'],[122.2,'bling']].forEach(([a,b])=>evG(a,b));
  S.labels=[
    ['REPRODUCTION 🐣',V3(CX,4.2,0),6.2,24,'#ff6fae','big hot'],['GROWTH 📈',V3(CX+4.6,2.8,0),12.2,24,'#2fa36b','big hot'],['TISSUE REPAIR 🩹',V3(CX,-5.4,1.6),18.2,24,'#ff9f1c','big hot'],
    ['DNA double helix',V3(PX-12,2.4,0),30.2,58,'#7a3fe0','big'],['HISTONES (proteins)',()=>nucs[2].position.clone().add(V3(0,-1.9,0.6)),36.2,58,'#e09a00','big hot'],['NUCLEOSOMES 📿',V3(PX,2.6,0),37,58,'#ff6fae','big hot'],
    ['CHROMATIN',V3(PX+11,3.6,0),42.2,58,'#9b6bff','big hot'],['non-condensed',V3(PX+11,-2.6,1),44,52,'#9b6bff','big'],['CHROMOSOME (condensed)',V3(PX+20,3.8,0),48.4,58,'#6a2cff','big hot'],
    ['SISTER CHROMATIDS 👯',V3(SX,4.2,0),64.2,80,'#d6336c','big hot'],['CENTROMERE',V3(SX-2.6,0.6,1.4),69.2,80,'#3a2a5a','big hot'],['KINETOCHORES',V3(SX+2.4,-1.6,1.4),74.2,80,'#c79a00','big hot'],['copy!',V3(SX+1.6,2.4,1),59.4,64,'#4f8cff','big'],
    ['THE GENOME',V3(GX,5.2,0),80.8,104,'#2fa36b','huge'],['PROKARYOTE: 1 circular DNA',V3(GX-5,-2.2,1),86.2,104,'#2f8fff','big hot'],['EUKARYOTE: linear chromosomes',V3(GX+5,-3.2,1),92.2,104,'#8a4dff','big hot'],
    ['SOMATIC CELL: diploid (2n)',V3(DX-4.5,4.6,0),104.8,128,'#d6336c','big hot'],['from mom',V3(DX-6.6,-1.6,2),110.2,122,MOM,'big'],['from dad',V3(DX-3.6,-1.6,2),110.6,122,'#2f6fd0','big'],['GAMETE: haploid (n)',V3(DX+5,3.6,0),116.2,128,'#c79a00','big hot'],
    ['mitosis',V3(DX-4.5,-3.4,1.6),122.2,128,'#2fa36b','big hot'],['meiosis',V3(DX+5,-2.4,1.6),122.6,128,'#8a4dff','big hot']
  ];
  const cam=[K(0,[3.2,1.5,24],[3.2,0.2,0]),K(24,[5.5,1.5,21],[5.5,0.2,0]),K(26,[PX-10,1.6,13],[PX-10,0.6,0]),K(34,[PX-6,1.6,14],[PX-6,0.6,0]),K(41,[PX,1.6,13],[PX,0.6,0]),K(46,[PX+11,1.6,12],[PX+11,0.6,0]),K(52,[PX+19,1.6,13],[PX+19,0.6,0]),K(56,[PX+4,2,34],[PX+4,0.6,0]),
    K(59,[SX,1.2,15],[SX,0.6,0]),K(80,[SX,1.2,14],[SX,0.6,0]),K(81.4,[GX,1.4,21],[GX,0.6,0]),K(104,[GX,1.4,20],[GX,0.6,0]),K(105.4,[DX,1.4,22],[DX,0.6,0]),K(128,[DX,1.4,21],[DX,0.6,0])];
  S.update=(t,rt)=>{
    // why divide
    const n=t<6?1:t<12?1+Math.min(1,(t-6)/2.5):t<14?2:2+Math.min(6,(t-12)*2.2);
    kids.forEach((c,i)=>{c.visible=t<25&&i<Math.ceil(n);const k=clamp(n-i,0,1);const from=homes[i===0?0:Math.floor((i-1)/2)];c.position.copy(from).lerp(homes[i],sm(k));c.position.y+=Math.sin(rt*2+i)*0.08;c.scale.setScalar(0.6+0.4*sm(k));});
    const rep=t>18&&t<25;tissue.forEach((b,i)=>{b.visible=rep;});tissue[3].visible=false;plug.visible=rep&&t>19.4;const pk=sm(seg(t,19.4,21.6));plug.position.set(CX-5.1+3*1.7,-3.4+(1-pk)*2.4,0);plug.scale.set(0.9*pk+0.01,0.72*pk+0.01,0.75);setGlow(plug.material,t>21.6?0.3*(1-seg(t,22,24)):0,[0.4,1,0.6]);
    // packing
    const pv=t>24&&t<58.6;popVis(helix,t,29.6,58.6);helix.rotation.x=rt*0.8;
    nucs.forEach((h,i)=>{popVis(h,t,35.6+i*0.25,58.6);h.rotation.z=rt*0.3;});popVis(wrap,t,35.4,58.6);
    popVis(fiber,t,41.6,58.6);fiber.rotation.x=rt*0.3;popVis(loose,t,42,47.6);loose.rotation.y=rt*0.4;fiber.visible=fiber.visible&&t>47.4;
    arrs.forEach((a,i)=>{a.visible=pv&&t>[35,41.6,48][i];});
    // big X: pops at 48, then is the close-up chromosome
    const kx=popVis(big,t,48,80.4);const splay=t<59?0.22:t<64?0.22*sm(seg(t,63,64.6)):0.22;
    single.visible=t>58.6&&t<64.4;single.position.x=SX-0.36;if(t>58.6&&t<64.4){big.visible=t>59.6;big.userData.sis[0].visible=false;big.userData.sis[1].position.x=lerp(2.6,0.36,sm(seg(t,60.6,63.6)));}else{big.userData.sis[0].visible=true;big.userData.sis[1].position.x=0.36;}
    setSplay(big,splay,0);big.rotation.y=t<58?rt*0.5:Math.sin(rt*0.4)*0.35;
    big.userData.sis.forEach(c=>{setGlow(c.userData.cen.material.emissive?c.userData.cen.material:c.userData.cen.material,0);setGlow(c.userData.kin.material,t>74?0.5+0.3*Math.sin(rt*6):0);});
    setGlow(big.userData.mat,t>64.2&&t<69?0.25+0.15*Math.sin(rt*5):0,[1,0.5,0.7]);
    // genome
    popVis(bact,t,85.8,104.4);bact.rotation.y=Math.sin(rt*0.5)*0.3;popVis(euk,t,91.8,104.4);euk.rotation.y=Math.sin(rt*0.4)*0.3;
    // ploidy
    popVis(soma,t,104.6,1e9,1);somaC.forEach((m,i)=>popVis(m,t,105.4+i*0.15,1e9));popVis(gam,t,116.2,1e9);gamC.forEach((m,i)=>popVis(m,t,116.6+i*0.2,1e9));
    [...somaC,...gamC].forEach((m,i)=>{m.rotation.z=Math.sin(rt+i)*0.15;});
    animEyes(eyeC,rt);setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: CYCLE (128–194): the wheel, interphase, M phase
   ============================================================ */
function buildCycle(){
  const S=mkScene('#fff0f6','#eef6ff',0xf6eef4,'#d8c8e0');const s=S.scene;const O=128;floorDisc(s,'#ffe6f0',-7,200,0);
  const W=cycleWheel(4.6);W.position.set(0,0.8,0);s.add(W);const U=W.userData;
  const rider=cellBlob('#ffe08a',0.75,eyeC);s.add(rider);
  const mini=new THREE.Group();mini.position.set(0,0.8,0.6);s.add(mini);const mc=cellBody(1.9,2.1);mini.add(mc);const mn=new THREE.Mesh(G.sphere,toon('#c9a6ff',{transparent:true,opacity:0.4,depthWrite:false}));mn.scale.setScalar(1.1);mini.add(mn);
  const one=[chromo(MOM,0.9,{single:true,r:0.12}),chromo(DAD,0.9,{single:true,r:0.12})];const two=[chromo(MOM,0.9,{r:0.12,kin:false}),chromo(DAD,0.9,{r:0.12,kin:false})];
  [...one,...two].forEach((c,i)=>{c.position.set((i%2?0.35:-0.35),0,0.9);mini.add(c);});
  const halves=[-1,1].map(sd=>{const c=cellBlob('#ffe0ec',1.3,null);c.position.set(sd*1.3,0.8,0.6);s.add(c);const a=chromo(MOM,0.7,{single:true,r:0.1});a.position.set(-0.25,0,1.2);c.add(a);const b=chromo(DAD,0.7,{single:true,r:0.1});b.position.set(0.25,0,1.2);c.add(b);return c;});
  [[128.8,'pop'],[134.2,'whoosh'],[140.2,'ding'],[151,'pop'],[157.2,'zap'],[164.2,'ding'],[170.2,'bling'],[177,'pop'],[182.2,'boing'],[188.2,'ding']].forEach(([a,b])=>evG(a,b));
  const lab=(f,R)=>ptOn(R,f).add(V3(0,0.8,0.6));
  S.labels=[['THE CELL CYCLE 🔁',V3(0,7.8,0),128.8,150,'#d6336c','huge'],['G1',lab(0.2,4.6),134.2,194,'#2fa36b','big hot'],['S',lab(0.55,4.6),135,194,'#2f8fff','big hot'],['G2',lab(0.79,4.6),135.8,194,'#8a4dff','big hot'],['M',lab(0.92,4.6),136.6,194,'#ff6fae','big hot'],
    ['INTERPHASE (~90%)',ptOn(6.6,0.44).add(V3(0,0.8,0)),140.2,194,'#2fa36b','big'],['M PHASE',ptOn(6.4,0.94).add(V3(-0.4,0.8,0)),141,194,'#ff6fae','big'],
    ['grows 🌱',lab(0.2,2.6),151,157,'#2fa36b','big'],['DNA replicated 🧬',V3(0,-1.6,2),157.2,164,'#2f8fff','big hot'],['prep for mitosis',lab(0.79,2.6),164.2,170,'#8a4dff','big'],
    ['MITOSIS: nucleus divides',V3(-7.2,4.6,0.6),177,194,'#ff6fae','big hot'],['CYTOKINESIS: cytoplasm divides',V3(-7.2,2.9,0.6),178,194,'#e0609a','big hot'],['2 identical diploid cells',V3(0,-2.6,2),182.2,194,'#2fa36b','big hot']];
  const cam=[K(128,[0,1.4,24],[0,0.6,0]),K(150,[0,1.4,22],[0,0.6,0]),K(176,[0,1.4,22],[0,0.6,0]),K(178,[1.4,1.6,20],[1.4,1.2,0]),K(194,[1.4,1.6,20],[1.4,1.2,0])];
  S.update=(t,rt)=>{
    popVis(W,t,128.6,1e9);
    let f;if(t<150)f=((t-128.6)/20)%1;else if(t<176)f=lerp(0.02,0.86,sm(seg(t,150.4,174)));else f=lerp(0.86,1.0,sm(seg(t,176.4,186)));
    if(t<134)f=0;rider.position.copy(ptOn(4.6,f,1.1)).add(V3(0,0.8,0));rider.scale.setScalar(t<150?1:(f<0.4?0.8+0.5*f/0.4:1)*1);rider.visible=t>128.8&&t<186.4;
    const hiPh=t>150?(f<0.4?'G1':f<0.7?'S':f<0.88?'G2':f<0.96?'M':'C'):null;
    PH.forEach(([k])=>{const on=(t>134.2+'G1 S G2 M C'.split(' ').indexOf(k)*0.8&&t<140)||hiPh===k||(t>176.4&&(k==='M'||k==='C'));setGlow(U.segs[k].material,on?0.35+0.15*Math.sin(rt*5):0);});
    U.inter.visible=t>140;U.mph.visible=t>141;
    // center cell: chromosomes copy in S, divides in M
    const dup=t>150&&f>=0.55;const split=sm(seg(t,183,186));mini.visible=t>129&&split<0.5;one.forEach(c=>c.visible=!dup);two.forEach(c=>c.visible=dup);mc.userData.set(2.1+(t>150?f:0)*0.6,0);mini.scale.setScalar(0.85+(t>150?f*0.3:0));
    halves.forEach((c,i)=>{c.visible=split>0.02;c.position.x=(i?1:-1)*lerp(0.4,1.6,split);c.scale.setScalar(split);});
    W.rotation.y=Math.sin(rt*0.3)*0.08;animEyes(eyeC,rt);setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: MITOSIS (194–314): one cell through every stage, + plant cytokinesis
   ============================================================ */
function rrShape(w,h,r){const s=new THREE.Shape();const x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s;}
const CH4=[[MOM,1.9],[DAD,1.9],[MOM,1.25],[DAD,1.25]];
const PRO=[[-0.9,0.75,0.5,0.5],[0.85,0.85,-0.2,-0.6],[-0.7,-0.85,0.3,1.1],[0.9,-0.7,0.5,-0.3]];
const MET=[1.95,0.65,-0.65,-1.95];
function spindleCell(o={}){const g=new THREE.Group();const R=o.R||4.4,L=o.L||6;
  const body=cellBody(R,L);g.add(body);
  const env=new THREE.Mesh(G.sphere,toon('#c9a6ff',{transparent:true,opacity:0.33,depthWrite:false}));env.scale.setScalar(2.4);g.add(env);
  const envRim=new THREE.Mesh(new THREE.TorusGeometry(2.4,0.07,6,48),toon('#9b6bff'));g.add(envRim);
  const shards=[];const sr=mulberry(21);for(let i=0;i<16;i++){const d=V3(sr()-0.5,sr()-0.5,(sr()-0.5)*0.8).normalize();const m=new THREE.Mesh(G.sphere,toon('#a98af0'));m.scale.set(0.5,0.32,0.07);m.position.copy(d.clone().multiplyScalar(2.4));m.lookAt(d.clone().multiplyScalar(5));m.userData.d=d;g.add(m);shards.push(m);}
  const nucleolus=ball(0.55,'#5a2a9a');nucleolus.position.set(0.7,0.4,0.6);g.add(nucleolus);
  const chromatin=chromatinTangle([MOM,DAD,MOM,DAD],2.1,5,0.06);g.add(chromatin);
  const chs=CH4.map(([c,l],i)=>{const m=chromo(c,l,{r:0.19});m.position.set(PRO[i][0],PRO[i][1],PRO[i][2]);g.add(m);return m;});
  const cens=[centrioles(0.8),centrioles(0.8)];cens.forEach(c=>{const a=aster(10,1.5);c.add(a);c.userData.aster=a;g.add(c);});
  const mtM=toon('#4f8cff');const kMT=[];chs.forEach((c,i)=>[0,1].forEach(k=>{const m=mtLine('#4f8cff',0.05,mtM);g.add(m);kMT.push({m,c,i,k});}));
  const pMT=[];for(let i=0;i<8;i++){const m=mtLine('#7fb0ff',0.04);g.add(m);pMT.push({m,side:i%2?1:-1,off:((i>>1)-1.5)*0.55,z:(i%3-1)*0.5});}
  const plate=new THREE.Mesh(new THREE.CircleGeometry(3.4,40),toon('#ffd23f',{transparent:true,opacity:0.28,side:THREE.DoubleSide,depthWrite:false}));plate.rotation.y=Math.PI/2;g.add(plate);
  const dN=[-1,1].map(sd=>{const n=new THREE.Group();n.position.set(sd*4.3,0,0);const e=new THREE.Mesh(G.sphere,toon('#c9a6ff',{transparent:true,opacity:0.33,depthWrite:false}));e.scale.setScalar(1.9);n.add(e);
    const rim2=new THREE.Mesh(new THREE.TorusGeometry(1.9,0.06,6,40),toon('#9b6bff'));n.add(rim2);const ct=chromatinTangle([MOM,DAD,MOM,DAD],1.6,9+sd,0.05);n.add(ct);const no=ball(0.42,'#5a2a9a');no.position.set(0.4,0.4,0.5);n.add(no);n.userData={ct,no,e,rim2};g.add(n);return n;});
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1,0.11,8,60),flashMat('#ff3b8a'));ring.rotation.y=Math.PI/2;g.add(ring);
  g.userData={body,env,envRim,shards,nucleolus,chromatin,chs,cens,kMT,pMT,plate,dN,ring,R,L};return g;}
const _k=V3(0,0,0);
/* drive the spindle cell with a "stage clock": all keyframes come from st = {pro, envOff, attach, line, sep, elong, telo, decond, nucl, pinch, cenOut} each 0..1 */
function driveCell(C,st,rt){const U=C.userData;
  U.body.userData.set(U.L+st.elong*1.6,st.pinch);
  const nv=st.envOff<0.02;U.env.visible=U.envRim.visible=nv;U.shards.forEach(m=>{m.visible=st.envOff>0.02&&st.envOff<0.98;m.position.copy(m.userData.d).multiplyScalar(2.4+st.envOff*2.2);m.scale.set(0.5*(1-st.envOff*0.8),0.32*(1-st.envOff*0.8),0.07);});
  U.nucleolus.visible=st.pro<0.75;U.nucleolus.scale.setScalar(Math.max(0.01,0.55*(1-st.pro/0.75)));
  U.chromatin.visible=st.pro<0.98;U.chromatin.scale.setScalar(Math.max(0.01,1-st.pro));
  U.chs.forEach((c,i)=>{const show=st.pro>0.02&&st.decond<0.99;c.visible=show;const k=st.line;const w=(1-k)*Math.min(1,st.attach*3)*0.25;
    c.position.set(lerp(PRO[i][0],0,k)+Math.sin(rt*3+i)*w,lerp(PRO[i][1],MET[i],k)+Math.cos(rt*2.6+i)*w,lerp(PRO[i][2],i%2?-0.35:0.35,k));c.rotation.z=lerp(PRO[i][3],0,k);
    const sc=Math.max(0.01,Math.min(st.pro*1.2,1)*(1-st.decond));c.scale.setScalar(sc);
    c.userData.sis.forEach(sg=>{const s=sg.userData.s;sg.position.set(s*(0.16+st.sep*4.1),-MET[i]*0.4*st.sep,0);sg.userData.kin.visible=st.decond<0.5;});setSplay(c,0.22*(1-st.sep),0.95*st.sep);});
  const px=lerp(0.6,5.3,st.cenOut)+st.elong*1.5,py=lerp(2.9,0,st.cenOut);U.cens[0].position.set(-px,py,0);U.cens[1].position.set(px,py,0);U.cens.forEach(c=>{c.rotation.z=rt*0.3;c.userData.aster.visible=st.pro>0.6&&st.pinch<0.9;});
  U.kMT.forEach(o=>{const vis=st.attach>0.01&&st.decond<0.4;o.m.visible=vis;if(!vis)return;const sg=o.c.userData.sis[o.k];sg.userData.kin.getWorldPosition(_k);C.worldToLocal(_k);const pole=U.cens[o.k].position;
    const kk=clamp(st.attach*4-o.i*0.6,0,1);setStick(o.m,pole,pole.clone().lerp(_k,kk));});
  U.pMT.forEach(o=>{const vis=st.pro>0.55&&st.pinch<0.6;o.m.visible=vis;if(!vis)return;const P=U.cens[o.side>0?1:0].position;const len=clamp((st.pro-0.55)/0.45,0,1)*(px+0.9);setStick(o.m,P,V3(P.x-o.side*len,o.off*(0.35+0.65*Math.min(1,st.cenOut*1.5)),o.z));});
  U.plate.visible=st.line>0.95&&st.sep<0.05;U.plate.material.opacity=0.2+0.1*Math.sin(rt*4);
  U.dN.forEach(n=>{const k=st.telo;n.visible=k>0.01;n.scale.setScalar(Math.max(0.01,k));n.userData.ct.scale.setScalar(Math.max(0.01,st.decond));n.userData.no.visible=st.nucl>0.02;n.userData.no.scale.setScalar(Math.max(0.01,st.nucl));});
  U.ring.visible=st.pinch>0.005&&st.pinch<0.97;const cr=U.R*(1-st.pinch)+0.05;U.ring.scale.set(cr,cr,cr);
}
function stagesAt(t,T){return {pro:sm(seg(t,T.pro0,T.pro1)),envOff:sm(seg(t,T.env0,T.env1)),attach:sm(seg(t,T.att0,T.att1)),line:sm(seg(t,T.line0,T.line1)),sep:sm(seg(t,T.sep0,T.sep1)),elong:sm(seg(t,T.el0,T.el1)),
  telo:sm(seg(t,T.telo0,T.telo1)),decond:sm(seg(t,T.dc0,T.dc1)),nucl:sm(seg(t,T.nu0,T.nu1)),pinch:sm(seg(t,T.pi0,T.pi1)),cenOut:Math.min(0.55*sm(seg(t,T.cen0,T.cen1))+0.45*sm(seg(t,T.cen1,T.cen2)),1)};}
function buildMitosis(){
  const S=mkScene('#f4ecff','#fff4f8',0xf6eef6,'#d8c8e0');const s=S.scene;const O=194;floorDisc(s,'#efe4ff',-7,240,40);
  const C=spindleCell();s.add(C);
  const T={pro0:195.6,pro1:201.4,cen0:211.4,cen1:217,cen2:232,env0:219.2,env1:223.4,att0:224.4,att1:231,line0:229,line1:241,sep0:255.4,sep1:263,el0:262,el1:268,telo0:273.2,telo1:277.4,dc0:278.4,dc1:283.6,nu0:284.4,nu1:286.6,pi0:291.4,pi1:300.6};
  // plant cytokinesis
  const PXc=30;const pl=new THREE.Group();pl.position.set(PXc,0,0);s.add(pl);const W=12,H=8,D=4;
  {const ws=rrShape(W+1.2,H+1.2,1.4);ws.holes.push(rrShape(W,H,0.9));const wg=new THREE.ExtrudeGeometry(ws,{depth:D,bevelEnabled:true,bevelThickness:0.12,bevelSize:0.1,bevelSegments:2,curveSegments:10});wg.translate(0,0,-D/2);pl.add(new THREE.Mesh(wg,toon('#4aa84a')));
   const back=new THREE.Mesh(new THREE.ShapeGeometry(rrShape(W,H,0.9),10),toon('#eefbe2'));back.position.z=-D/2+0.02;pl.add(back);
   [-1,1].forEach(sd=>{const n=new THREE.Group();n.position.set(sd*3.2,0.2,0);const e=new THREE.Mesh(G.sphere,toon('#c9a6ff',{transparent:true,opacity:0.4,depthWrite:false}));e.scale.setScalar(1.5);n.add(e);n.add(chromatinTangle([MOM,DAD],1.3,30+sd,0.05));const no=ball(0.32,'#5a2a9a');no.position.set(0.3,0.3,0.6);n.add(no);pl.add(n);});
   [[-2.2,3,1],[2.4,-3,-1]].forEach(([x,y,fl])=>{for(let i=0;i<3;i++){const m=new THREE.Mesh(G.sphere,toon(['#a0a8ff','#c0a0ff','#ff9ed8'][i]));m.scale.set(1.2-i*0.12,0.13,0.6);m.position.set(x,y-fl*i*0.3,0.4);pl.add(m);}});}
  const ves=[];const vr=mulberry(8);for(let i=0;i<16;i++){const b=ball(0.22,'#ff9ed8');pl.add(b);const top=i%2===0;ves.push({b,from:V3(top?-2.2+vr()*0.6:2.4-vr()*0.6,top?2.6:-2.6,0.4),to:V3(0,(top?1:-1)*(0.3+((i>>1)/8)*3.3),0.4),d:(i>>1)*0.42});}
  const cplate=new THREE.Mesh(G.box,flashMat('#ffd23f'));pl.add(cplate);
  [[195,'pop'],[196,'zap'],[200.2,'boop'],[206.2,'ding'],[211.2,'whoosh'],[219,'pop'],[219.6,'zap'],[224.2,'pew'],[237,'pop'],[242.2,'ding'],[248.2,'bling'],[255,'pop'],[255.8,'whoosh'],[261.2,'zap'],[267.2,'boing'],[273,'pop'],[278.2,'ding'],[284.2,'bling'],[291,'pop'],[296.2,'chomp'],[302.6,'whoosh'],[308.2,'bling']].forEach(([a,b])=>evG(a,b));
  const U=C.userData;const cw=i=>()=>U.cens[i].getWorldPosition(V3(0,0,0)).add(V3(0,1.6,0.6));
  S.labels=[
    ['PROPHASE',V3(0,6.4,0),194.8,218,'#8a4dff','huge'],['chromatin condenses',V3(-3.6,-3.4,2.4),195.6,202,'#d6336c','big hot'],['nucleolus disappears',V3(1.2,1.6,2),200.2,206,'#5a2a9a','big hot'],
    ['sister chromatids',()=>U.chs[0].getWorldPosition(V3(0,0,0)).add(V3(-0.6,1.6,1)),206.2,211,'#d6336c','big hot'],['centrosome',cw(0),211.2,218,'#2f8fff','big hot'],['centrosome',cw(1),211.6,218,'#2f8fff','big hot'],['MITOTIC SPINDLE forms',V3(0,-3.6,2),212.4,218,'#2f6fd0','big hot'],
    ['PROMETAPHASE',V3(0,6.4,0),218.8,236,'#c060e0','huge'],['nuclear envelope fragments 💥',V3(0,-3.6,2),219.4,224,'#9b6bff','big hot'],['microtubules → kinetochores',V3(0,-3.6,2),224.4,236,'#2f8fff','big hot'],
    ['METAPHASE',V3(0,6.4,0),236.8,254,'#ff6fae','huge'],['POLE',cw(0),237.2,248,'#2f8fff','big hot'],['POLE',cw(1),237.4,248,'#2f8fff','big hot'],['METAPHASE PLATE',V3(0,4.1,1),242.2,254,'#c79a00','big hot'],['attached to EVERY kinetochore',V3(0,-3.8,2),248.2,254,'#2f6fd0','big hot'],
    ['ANAPHASE',V3(0,6.4,0),254.8,272,'#ff9f1c','huge'],['sister chromatids separate',V3(0,-3.8,2),255.6,261,'#d6336c','big hot'],['microtubules SHORTEN',V3(0,3.4,2),261.2,267,'#2f8fff','big hot'],['cell elongates ↔',V3(0,-4.4,2),267.2,272,'#ff6fae','big hot'],
    ['TELOPHASE',V3(0,6.4,0),272.8,290,'#2fa36b','huge'],['daughter nucleus',V3(-4.4,2.8,1),273.6,278,'#8a4dff','big hot'],['daughter nucleus',V3(4.4,2.8,1),273.8,278,'#8a4dff','big hot'],['less condensed',V3(0,-3.8,2),278.2,284,'#d6336c','big hot'],['nucleoli reappear',V3(0,-3.8,2),284.2,290,'#5a2a9a','big hot'],
    ['CYTOKINESIS',V3(0,6.4,0),290.8,302,'#2f8fff','huge'],['CLEAVAGE FURROW',V3(0,4.8,1),291.6,302,'#ff6fae','big hot'],['contractile ring (actin)',V3(0,-4.8,1.6),296.2,302,'#ff3b8a','big hot'],
    ['PLANT CELL 🌿',V3(PXc,6,0),302.6,314,'#2fa34a','huge'],['vesicles from the Golgi',V3(PXc-3.4,3.4,2),303.4,314,'#ff6fae','big'],['CELL PLATE',V3(PXc,-4.8,2),308.2,314,'#c79a00','big hot']
  ];
  const cam=[K(194,[0,1.2,21],[0,0.2,0]),K(206,[0,1.2,19],[0,0.2,0]),K(211,[0,1.2,21],[0,0.2,0]),K(236,[0,1.2,21],[0,0.2,0]),K(254,[0,1.2,20],[0,0.2,0]),K(262,[0,1.2,23],[0,0.2,0]),K(301.6,[0,1.2,23],[0,0.2,0]),K(303.4,[PXc,1,19],[PXc,0,0]),K(314,[PXc,1,18],[PXc,0,0])];
  S.update=(t,rt)=>{
    C.visible=t<303.4;driveCell(C,stagesAt(t,T),rt);C.rotation.y=Math.sin(rt*0.3)*0.12;
    U.chs.forEach(c=>{setGlow(c.userData.mat,t>206.2&&t<211?0.25+0.15*Math.sin(rt*5):0,[1,0.5,0.7]);c.userData.sis.forEach(sg=>setGlow(sg.userData.kin.material,(t>224.4&&t<231)||(t>248.2&&t<254)?0.5+0.3*Math.sin(rt*6):0));});
    setGlow(U.ring.material,0.3+0.2*Math.sin(rt*6));
    pl.visible=t>302;ves.forEach(o=>{const k=sm(seg(t,303.2+o.d,305.6+o.d));o.b.visible=t>303&&k<0.98;o.b.position.copy(o.from).lerp(o.to,k);});
    const pk=sm(seg(t,305,312));cplate.visible=pk>0.01;cplate.scale.set(0.32,Math.max(0.01,pk*H),D*0.8);setGlow(cplate.material,t>308?0.25+0.15*Math.sin(rt*5):0);
    setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: TRACK (314–344): counting chromosomes, 2n = 2
   ============================================================ */
function buildTrack(){
  const S=mkScene('#fff8d6','#e8f6ff',0xf6f6e6,'#d8d0a0');const s=S.scene;const O=314;floorDisc(s,'#fff2c0',-6,200,0);
  const XS=[-11,-3.7,3.7,11];const P=[];
  const A=new THREE.Group();A.position.set(XS[0],0.8,0);s.add(A);A.add(cellBody(2.2,2.3));[MOM,DAD].forEach((c,i)=>{const m=chromo(c,1.4,{single:true,r:0.18});m.position.set(i?0.5:-0.5,0,0.6);A.add(m);});P.push(A);
  const B=new THREE.Group();B.position.set(XS[1],0.8,0);s.add(B);B.add(cellBody(2.2,2.3));[MOM,DAD].forEach((c,i)=>{const m=chromo(c,1.4,{r:0.18,kin:false});m.position.set(i?0.6:-0.6,0,0.6);B.add(m);});P.push(B);
  const Cc=new THREE.Group();Cc.position.set(XS[2],0.8,0);s.add(Cc);Cc.add(cellBody(2.2,3.2));[MOM,DAD].forEach((c,i)=>[-1,1].forEach(sd=>{const m=chromo(c,1.4,{single:true,r:0.18});m.position.set(sd*1.9,i?-0.6:0.6,0.6);m.rotation.z=sd*(i?-0.5:0.5);Cc.add(m);}));P.push(Cc);
  const Dd=new THREE.Group();Dd.position.set(XS[3],0.8,0);s.add(Dd);[-1,1].forEach(sd=>{const c=new THREE.Group();c.position.y=sd*2;c.add(cellBody(1.6,1.7));[MOM,DAD].forEach((col,i)=>{const m=chromo(col,1,{single:true,r:0.15});m.position.set(i?0.35:-0.35,0,0.5);c.add(m);});Dd.add(c);});P.push(Dd);
  const ar=[0,1,2].map(i=>{const a=arrow3(V3(XS[i]+2.6,0.8,0),V3(XS[i+1]-2.7,0.8,0),0.1,'#16351f');s.add(a);return a;});
  [[315,'pop'],[320.2,'pop'],[326.2,'pop'],[332.2,'pop'],[338.2,'fanfare']].forEach(([a,b])=>evG(a,b));
  S.labels=[['PARENT 2n = 2',V3(XS[0],4,0),315,344,'#2fa36b','big hot'],['2 chromosomes',V3(XS[0],-2.4,1.6),315.6,344,'#2fa36b','big'],['maternal',V3(XS[0]-1.3,2.2,1),316.2,326,MOM,'big'],['paternal',V3(XS[0]+1.3,2.2,1),316.6,326,'#2f6fd0','big'],
    ['AFTER S PHASE',V3(XS[1],4,0),320.2,344,'#2f8fff','big hot'],['2 chromosomes · 4 chromatids',V3(XS[1],-2.4,1.6),320.8,344,'#2f8fff','big'],
    ['ANAPHASE',V3(XS[2],4,0),326.2,344,'#ff9f1c','big hot'],['4 chromosomes',V3(XS[2],-2.4,1.6),326.8,344,'#c76a00','big'],
    ['DAUGHTERS 2n = 2',V3(XS[3],5.4,0),332.2,344,'#d6336c','big hot'],['2 chromosomes each',V3(XS[3],-3.6,1.6),332.8,344,'#d6336c','big']];
  S.stats=lt=>{const t=lt+O;const rows=[['Parent cell',2,2],['After S phase',2,4],['Anaphase',4,4],['Each daughter',2,2]];const n=t<320?1:t<326?2:t<332?3:4;
    return rows.slice(0,n).map(([a,c,ct])=>`<b>${a}:</b> ${c} chromosomes · ${ct} chromatids`).join('<br>');};
  S.update=(t,rt)=>{P.forEach((p,i)=>{popVis(p,t,[315,320.2,326.2,332.2][i],1e9);p.rotation.y=Math.sin(rt*0.4+i)*0.2;});ar.forEach((a,i)=>a.visible=t>[320,326,332][i]);
    camera.position.set(1.6+Math.sin(rt*0.2)*0.8,1.4,30);camera.lookAt(1.6,0.4,0);};
  return globalTime(S,O);
}
/* ============================================================
   SCENE: CHECKS (344–450): checkpoints, G0, apoptosis, spindle checkpoint, cyclins & CDKs
   ============================================================ */
function buildChecks(){
  const S=mkScene('#fff6dc','#eef6ff',0xf6f2e6,'#d8d0b0');const s=S.scene;const O=344;floorDisc(s,'#fff0c8',-7,260,40);
  const W=cycleWheel(4.6);W.position.set(0,0.8,0);s.add(W);const U=W.userData;
  const F={G1:0.37,G2:0.86,M:0.915};const gp=f=>ptOn(6.1,f).add(V3(0,0.8,0.3));
  const gates={};Object.keys(F).forEach(k=>{const g=gate();g.position.copy(gp(F[k]));s.add(g);gates[k]=g;});
  const g0=new THREE.Mesh(new THREE.TorusGeometry(1.3,0.32,10,40),flashMat('#9a9aa8'));g0.position.copy(ptOn(8.6,0.3).add(V3(0,0.8,0)));s.add(g0);
  const g0link=new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(ptOn(4.6,0.36).add(V3(0,0.8,0)),ptOn(7,0.37).add(V3(0,0.8,0)),g0.position.clone().add(V3(-0.6,-1.1,0))),20,0.12,6),toon('#9a9aa8'));s.add(g0link);
  const r1=cellBlob('#ffe08a',0.7,eyeC),r2=cellBlob('#9fd8ff',0.7,eyeC),r3=cellBlob('#ffcf8a',0.7,eyeC);s.add(r1,r2,r3);
  // G1 check icons
  const icons=new THREE.Group();s.add(icons);const ruler=new THREE.Mesh(G.box,toon('#ffd23f'));ruler.scale.set(1.6,0.3,0.1);const gfb=ligandBall('#ff8a1f',0.32);const mini=dnaModel(1.8);mini.scale.setScalar(0.8);
  [ruler,gfb,mini].forEach((o,i)=>{o.position.set(8.2,1.6-i*2,0.6);icons.add(o);});
  // G2: damaged DNA + repair, apoptosis
  const dmg=chromo('#9b6bff',1.6,{r:0.2,kin:false});dmg.position.set(-9.4,5.6,0.6);s.add(dmg);const spark=glow('#ff3b3b',1.8,0.9);s.add(spark);const fix=glow('#3fd26b',2,0.9);s.add(fix);
  const doomed=cellBlob('#d8c8ff',1.4,eyeC);doomed.position.set(-12.4,1.2,0);s.add(doomed);const bits=[];for(let i=0;i<7;i++){const b=ball(0.36,'#d8c8ff');s.add(b);bits.push(b);}
  // M checkpoint: mini spindle
  const MX=0,MY=0.8;const sp=new THREE.Group();sp.position.set(MX,MY,0.6);s.add(sp);sp.add(cellBody(2.5,3.3));const poles=[-1,1].map(sd=>{const c=centrioles(0.55);c.position.set(sd*3,0,0);sp.add(c);return c;});
  const mch=[[MOM,0.9],[DAD,-0.9]].map(([c,y])=>{const m=chromo(c,1.3,{r:0.16});m.position.set(0,y,0);sp.add(m);return m;});
  const mmt=[];mch.forEach((c,i)=>[0,1].forEach(k=>{const m=mtLine('#4f8cff',0.045);sp.add(m);mmt.push({m,c,k,late:i===1&&k===1});}));
  // cyclins & CDKs
  const CX=36;const cdk=relayBlob('#2f6fd0',1.3,eyeC);cdk.position.set(CX-3,2.6,0);s.add(cdk);
  const cycM=flashMat('#ff9f1c');const mkCyc=()=>{const m=new THREE.Mesh(new THREE.TorusGeometry(0.55,0.24,8,20,Math.PI*1.15),cycM);return m;};
  const cycs=[];for(let i=0;i<9;i++){const m=mkCyc();s.add(m);cycs.push({m,ph:i*0.7});}const dock=mkCyc();s.add(dock);
  const target=relayBlob('#2fa36b',1,null);target.position.set(CX+4.4,2.6,0);s.add(target);const phos=phosphate();phos.scale.setScalar(1.6);s.add(phos);
  const gW=14,gH=3.4;const cyc=x=>{const c=(x*2)%1;return c<0.82?0.12+0.85*c/0.82:0.97-0.85*(c-0.82)/0.18;};
  const g1=plot3(cyc,{w:gW,h:gH,col:'#ff9f1c',n:160});g1.g.position.set(CX-gW/2,-4.4,0);s.add(g1.g);const g2=plot3(()=>0.55,{w:gW,h:gH,col:'#2f6fd0',axes:false});g2.g.position.copy(g1.g.position);s.add(g2.g);
  [[345,'pop'],[346.2,'ding'],[347.2,'ding'],[348.2,'ding'],[351.2,'blip'],[359,'pop'],[364.2,'boop'],[370.2,'correct'],[376.2,'wrong'],[381.2,'boop'],[387,'pop'],[392.2,'zap'],[395,'correct'],[398.2,'wrong'],[405,'pop'],[410.2,'buzz'],[412.6,'pew'],[415.2,'correct'],[421,'pop'],[426.2,'ding'],[432.2,'ding'],[440,'chomp'],[444.2,'zap'],[447,'bling']].forEach(([a,b])=>evG(a,b));
  const gl=k=>()=>gates[k].position.clone().add(V3(0,1.3,0.2));const t0M=()=>gates.M.position.x>5?0:1.6;
  S.labels=[['CHECKPOINTS 🚦',V3(0,8.4,0),344.8,358,'#ff7a2a','huge'],['G1 checkpoint',gl('G1'),346.2,404.4,'#2fa36b','big hot'],['G2 checkpoint',gl('G2'),347.2,404.4,'#8a4dff','big hot'],['M checkpoint',()=>gates.M.position.clone().add(V3(t0M(),1.3,0.2)),348.2,420,'#ff6fae','big hot'],
    ['size?',V3(8.2,2.4,0.6),364.2,370,'#c79a00','big'],['growth factors?',V3(8.2,0.4,0.6),365,370,'#ff7a2a','big'],['DNA damage?',V3(8.2,-1.6,0.6),365.8,370,'#7a3fe0','big'],
    ['GO → finish the cycle',V3(5.6,-5.2,1),370.2,376,'#2fa34a','big hot'],['STOP → G0',()=>g0.position.clone().add(V3(0,1.8,0.4)),376.2,386,'#6a6a7a','big hot'],['muscle & nerve cells: G0 forever',()=>g0.position.clone().add(V3(0,-2.2,0.6)),381.2,386,'#6a6a7a','big'],
    ['replication done? DNA damage?',V3(-9.4,7.6,0.6),387,398,'#8a4dff','big hot'],['REPAIR 🔧',V3(-7.4,5.6,1),395,398,'#2fa34a','big hot'],['APOPTOSIS: programmed cell death',V3(-12.4,3.6,0.6),398.2,404,'#e03131','big hot'],
    ['not attached! PAUSE ⏸️',V3(MX+2.6,MY-3.2,1.4),410.2,415,'#e03131','big hot'],['all attached → ANAPHASE',V3(MX,MY+3.4,1.4),415.2,420,'#2fa34a','big hot'],
    ['CDK (constant)',()=>cdk.position.clone().add(V3(-0.4,1.8,0)),421,450,'#2f6fd0','big hot'],['CYCLINS (vary)',V3(CX-3,-0.4,1.6),426.2,438,'#e08a00','big hot'],['cyclin-CDK complex ✨',()=>cdk.position.clone().add(V3(0,-1.9,0.6)),440.2,450,'#e08a00','big hot'],['target protein',V3(CX+4.4,4.3,0),444.2,450,'#2fa36b','big'],['phosphorylated!',V3(CX+4.4,0.8,1.2),446.4,450,'#ff7a2a','big hot'],
    ['cyclin',V3(CX+gW/2+0.6,-0.6,0),427,450,'#e08a00','big'],['CDK',V3(CX+gW/2+0.8,-2.2,0),433,450,'#2f6fd0','big'],['time →',V3(CX+gW/2+0.6,-5.2,0),427,450,'#3a4a3f']];
  const cam=[K(344,[0,1.4,27],[0,0.8,0]),K(358,[0,1.4,27],[0,0.8,0]),K(360,[3.6,-0.2,20],[3.6,-0.8,0]),K(376,[3.6,-0.2,20],[3.6,-0.8,0]),K(378,[4.4,0.2,21],[4.4,-0.4,0]),K(386,[4.4,0.2,21],[4.4,-0.4,0]),K(388,[-6.6,3.6,19],[-6.6,3,0]),K(404,[-6.6,3,19],[-6.6,2.4,0]),
    K(405.6,[1.4,1.2,16],[1.4,0.8,0]),K(420,[1.4,1.2,16],[1.4,0.8,0]),K(421.6,[CX,0.4,22],[CX,-0.2,0]),K(450,[CX,0.4,21],[CX,-0.2,0])];
  const tmp=V3(0,0,0);
  S.update=(t,rt)=>{
    const wv=t<404.6;W.visible=wv;Object.keys(gates).forEach((k,i)=>{popVis(gates[k],t,346.2+i,k==='M'?421:404.6);});if(t>404.6)gates.M.position.set(5.6,3.4,0.6);else gates.M.position.copy(gp(F.M));
    const flick=t>351&&t<358?(Math.floor(rt*2+0)%2?'go':'stop'):null;
    setGate(gates.G1,flick||(t>370&&t<376?'go':t>376&&t<386?'stop':t>363&&t<370?'stop':null),rt);setGate(gates.G2,flick||(t>390&&t<395?'stop':t>395&&t<398?'go':null),rt);setGate(gates.M,flick||(t>410&&t<415?'stop':t>415&&t<420?'go':null),rt);
    g0.visible=g0link.visible=wv&&t>376;setGlow(g0.material,t>376&&t<386?0.25:0,[0.7,0.7,0.8]);
    // riders
    const f1=t<363?lerp(0.02,F.G1-0.02,sm(seg(t,359,363))):t<370?F.G1-0.02:lerp(F.G1-0.02,1,sm(seg(t,370,375.6)));r1.visible=t>358.8&&t<375.8;r1.position.copy(ptOn(4.6,f1,1.1)).add(V3(0,0.8,0));
    r2.visible=t>376.2&&t<386.2;if(r2.visible){const k=sm(seg(t,376.6,380));if(k<1){r2.position.copy(ptOn(4.6,F.G1-0.02,1.1)).add(V3(0,0.8,0)).lerp(g0.position.clone().add(V3(0,0,1)),k);}else{const a=rt*1.6;r2.position.copy(g0.position).add(V3(Math.cos(a)*1.3,Math.sin(a)*1.3,1));}}
    r3.visible=t>386.8&&t<404.2;const f3=t<390?lerp(0.5,F.G2-0.02,sm(seg(t,386.8,390))):t<398?F.G2-0.02:lerp(F.G2-0.02,0.98,sm(seg(t,398,402)));r3.position.copy(ptOn(4.6,f3,1.1)).add(V3(0,0.8,0));
    icons.visible=t>364&&t<370.4;icons.children.forEach((o,i)=>{o.rotation.y=rt+i;});
    // G2 damage/repair, apoptosis
    popVis(dmg,t,391.6,398.4);dmg.rotation.z=Math.sin(rt)*0.2;spark.visible=t>392.2&&t<395;spark.position.copy(dmg.position).add(V3(0.3,0.6,0.6));spark.scale.setScalar(1.4+0.4*Math.sin(rt*12));fix.visible=t>395&&t<398;fix.position.copy(spark.position);
    const ap=sm(seg(t,399,402.4));doomed.visible=t>397.6&&t<402.6;doomed.scale.set(1-ap*0.5+0.06*Math.sin(rt*20)*ap,(1-ap*0.5)*(1+0.1*Math.sin(rt*15)*ap),1-ap*0.5);
    bits.forEach((b,i)=>{b.visible=t>401.6&&t<404.2;const a=i/7*Math.PI*2;const k=sm(seg(t,401.6,403.6));b.position.copy(doomed.position).add(V3(Math.cos(a)*(0.6+k*1.6),Math.sin(a)*(0.6+k*1.6),0.3));b.scale.setScalar(0.36*(1-k*0.4));});
    // M checkpoint mini spindle
    sp.visible=t>404.6&&t<420.4;const sepK=sm(seg(t,415.4,419));
    mch.forEach(c=>{c.userData.sis.forEach(sg=>{const sd=sg.userData.s;sg.position.x=sd*(0.14+sepK*2);setGlow(sg.userData.kin.material,0);});setSplay(c,0.22*(1-sepK),0.9*sepK);});
    mmt.forEach(o=>{const sg=o.c.userData.sis[o.k];sg.userData.kin.getWorldPosition(tmp);sp.worldToLocal(tmp);const pole=poles[o.k].position;const kk=o.late?sm(seg(t,412.4,414.4)):1;o.m.visible=kk>0.01;setStick(o.m,pole,pole.clone().lerp(tmp,kk));
      if(o.late)setGlow(sg.userData.kin.material,t>409&&t<414.4?0.8+0.4*Math.sin(rt*10):0,[1,0.2,0.2]);});
    // cyclins & CDKs
    const cv=t>420.6;cdk.visible=target.visible=cv;g1.g.visible=g2.g.visible=cv;
    const prog=clamp((t-426)/22,0,1);g1.draw(sm(seg(t,426.4,431))*1);g2.draw(sm(seg(t,432.4,435)));
    const lvl=cyc(((rt*0.08)%1));cycs.forEach((o,i)=>{o.m.visible=cv&&t>426&&i<Math.round(lvl*9);const a=rt*0.6+o.ph;o.m.position.set(CX-3+Math.cos(a)*3.1,2.6+Math.sin(a*1.3)*1.6,-0.6+Math.sin(a)*0.6);o.m.rotation.set(rt+i,rt*0.7,0);});
    const dk=sm(seg(t,438.4,441));dock.visible=cv&&t>437.8;dock.position.copy(cdk.position).add(V3(lerp(-3,1.05,dk),lerp(2.4,0.55,dk),0.3));dock.rotation.set(0,0,dk>0.99?-0.6:rt);
    setGlow(cdk.userData.mat,t>441?0.35+0.2*Math.sin(rt*5):0,[0.4,0.7,1]);setGlow(cycM,t>441?0.3:0);
    const pk=sm(seg(t,444.4,446.4));phos.visible=t>444.2;phos.position.copy(cdk.position).add(V3(1.2,0.4,0.6)).lerp(target.position.clone().add(V3(-0.3,0.7,0.8)),pk);setGlow(target.userData.mat,t>446.4?0.35+0.2*Math.sin(rt*6):0,[0.4,1,0.5]);
    cdk.position.y=2.6+Math.sin(rt*1.4)*0.1;target.position.y=2.6+Math.sin(rt*1.2+1)*0.1;
    animEyes(eyeC,rt);setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: EXTERNAL (450–480): growth factors, contact inhibition, anchorage dependence
   ============================================================ */
function buildExternal(){
  const S=mkScene('#e6fff2','#eef4ff',0xeef8f2,'#b8d8c8');const s=S.scene;const O=450;floorDisc(s,'#ddf6e8',-6,260,40);
  const cell=cellBlob('#ffc8dc',2.8,eyeC);cell.position.set(0,-1.6,0);s.add(cell);const twin=cellBlob('#ffc8dc',2.8,eyeC);twin.position.set(0,-1.6,-0.2);s.add(twin);
  const rec=receptorModel('#3d4fd6');rec.scale.setScalar(0.62);rec.position.set(0,1.05,0);s.add(rec);const gf=ligandBall('#ff8a1f',0.4);s.add(gf);
  const relay=[0,1,2].map(()=>{const b=ball(0.26,'#ffd23f');b.add(glow('#ffd23f',1.2,0.7));s.add(b);return b;});const cdkI=relayBlob('#2f6fd0',0.55,null);cdkI.position.set(0,-1.8,2.4);s.add(cdkI);
  // contact inhibition
  const DX=22;const d1=dish(5.6);d1.position.set(DX,-0.6,0);s.add(d1);const spots=[];for(let j=0;j<3;j++)for(let i=0;i<4;i++)spots.push(V3(DX-3.3+i*2.2,-0.25,-2.2+j*2.2));
  const dc=spots.map((p,i)=>{const c=flatCell(CELLCOLS[i%6],1.08,null);c.position.copy(p);s.add(c);return c;});const stopS=gate();stopS.position.set(DX,3.4,0);stopS.scale.setScalar(1.3);s.add(stopS);
  // anchorage
  const AX=40;const ecm=new THREE.Group();ecm.position.set(AX,-1.2,0);s.add(ecm);{const slab=new THREE.Mesh(G.box,toon('#e8d8b8'));slab.scale.set(11,0.4,5);ecm.add(slab);for(let i=0;i<12;i++){const f=new THREE.Mesh(G.cyl,toon('#c8a878'));f.scale.set(0.05,10,0.05);f.rotation.z=Math.PI/2;f.rotation.y=i*0.27;f.position.y=0.25;ecm.add(f);}}
  const anch=[-3,0,3].map((x,i)=>{const c=flatCell(CELLCOLS[i+1],1.1,eyeC);c.position.set(AX+x,-0.35,0);s.add(c);[-0.6,0.6].forEach(fx=>{const l=stick(V3(fx,-0.2,0),V3(fx*1.4,-0.85,0),0.06,'#8a6a4a');c.add(l);});return c;});
  const babies=[0,1].map(i=>{const c=flatCell(CELLCOLS[3+i],1.0,null);s.add(c);return c;});
  const floater=cellBlob('#c8c8d0',1,eyeC);floater.position.set(AX+1.5,4.2,0);s.add(floater);
  [[451,'pop'],[453.6,'chomp'],[455,'zap'],[456.2,'blip'],[458.4,'boing'],[462.6,'pop'],[468.2,'wrong'],[474.6,'pop'],[477,'boing']].forEach(([a,b])=>evG(a,b));
  S.labels=[['GROWTH FACTOR',()=>gf.position.clone().add(V3(0,0.9,0)),450.8,456,'#ff7a2a','big hot'],['receptor',V3(-1.8,2,1),453.6,462,'#3d4fd6','big'],['signal transduction → CDKs on',V3(0,-5.4,2),456.2,462,'#2f6fd0','big hot'],
    ['CONTACT (DENSITY) INHIBITION',V3(DX,6.2,0),462.6,474,'#d6336c','big hot'],['touching → STOP in G1',V3(DX,-3.6,3),468.2,474,'#e03131','big hot'],
    ['ANCHORAGE DEPENDENCE ⚓',V3(AX,5.6,0),474.6,480,'#2f6fd0','big hot'],['attached to the matrix → divides',V3(AX,-3.4,2.6),475.4,480,'#2fa36b','big'],['not anchored → no division',V3(AX+4.6,4.4,0),476.4,480,'#6a6a7a','big']];
  const cam=[K(450,[0,1.4,19],[0,0.2,0]),K(462,[1,1.4,19],[1,0.2,0]),K(463.4,[DX,8,13],[DX,-0.6,0]),K(474,[DX,8,13],[DX,-0.6,0]),K(475.2,[AX-2.6,2.6,17],[AX-2.6,-0.2,0]),K(480,[AX-2.6,2.6,16.5],[AX-2.6,-0.2,0])];
  S.update=(t,rt)=>{
    const gk=sm(seg(t,451,454));gf.visible=t>450.6&&t<462.4;gf.position.set(Math.sin(rt)*0.6*(1-gk),lerp(6.6,2.95,gk),0.4);activateRec(rec,sm(seg(t,453.6,455)));rec.visible=cell.visible=t<462.4;
    relay.forEach((b,i)=>{const k=((t-455+i*0.4)/2.4);b.visible=t>455&&t<458.6&&k>0&&k<1;b.position.set(0.3*Math.sin(i),lerp(0.2,-1.6,k),1.8);});
    cdkI.visible=t>456.8&&t<462.4;setGlow(cdkI.userData.mat,0.4+0.2*Math.sin(rt*6),[0.4,0.7,1]);
    const sp=sm(seg(t,458.4,461.4));twin.visible=t>458.4&&t<462.4;twin.position.x=sp*5.8;cell.position.x=-sp*0.6;
    // dish fills then stops
    const n=t<462.6?0:Math.min(12,1+Math.floor((t-462.6)*2.1));dc.forEach((c,i)=>{c.visible=t>462.4&&t<474.4&&i<n;c.scale.set(1,0.55,1);c.position.y=-0.25+Math.sin(rt*2+i)*0.03;});
    stopS.visible=t>468&&t<474.4;setGate(stopS,'stop',rt);
    // anchorage
    const av=t>474.4;ecm.visible=av;anch.forEach(c=>c.visible=av);floater.visible=av&&t>476;floater.position.y=4.2+Math.sin(rt*1.5)*0.3;
    babies.forEach((b,i)=>{const k=sm(seg(t,477,479));b.visible=av&&k>0.01;const p=anch[i*2].position;b.position.set(p.x+(i?1:-1)*1.6*k,p.y,p.z+1.2*k);b.scale.set(k,0.55*k,k);});
    animEyes(eyeC,rt);setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: CANCER (480–586): mutations, normal vs cancer, tumors, genes, prevention
   ============================================================ */
function buildCancer(){
  const S=mkScene('#fff0ec','#eef4ff',0xf8f0ee,'#d8c0c0');const s=S.scene;const O=480;floorDisc(s,'#ffe6e0',-6,300,60);
  // mutation
  const dna=dnaModel(12);dna.position.set(0,0.8,0);s.add(dna);const mut=glow('#ff3b3b',2.2,0.9);mut.position.set(1.2,0.8,0.8);s.add(mut);
  const sparks=[];for(let i=0;i<14;i++){const g=glow('#ff5a5a',0.9,0.85);g.position.set(rr(-6,6),rr(-1.6,3.2),rr(0.4,1.4));s.add(g);sparks.push(g);}
  // normal vs cancer dishes
  const NX=18,CX2=30;const dn=dish(4.6);dn.position.set(NX,-0.6,0);s.add(dn);const dk=dish(4.6);dk.position.set(CX2,-0.6,0);s.add(dk);
  const nspots=[];for(let j=0;j<3;j++)for(let i=0;i<3;i++)nspots.push(V3(NX-2.2+i*2.2,-0.25,-2.2+j*2.2));const ncells=nspots.map((p,i)=>{const c=flatCell(CELLCOLS[(i+2)%6],1.05,null);c.position.copy(p);s.add(c);return c;});
  const kr=mulberry(5);const kcells=[];for(let i=0;i<42;i++){const c=cellBlob(i%3?'#ff6b6b':'#ff9a7a',0.8,null);const lvl=Math.floor(i/9);const a=kr()*6.28,rad=Math.sqrt(kr())*(3.4-lvl*0.55);c.position.set(CX2+Math.cos(a)*rad,-0.1+lvl*0.95+kr()*0.3,Math.sin(a)*rad);c.scale.setScalar(0.001);s.add(c);kcells.push(c);}
  // tumor & metastasis
  const TX=52;const tissue=[];for(let i=0;i<9;i++){const b=new THREE.Mesh(G.sphere,toon(i===4?'#ff9a8a':'#ffc0b0'));b.scale.set(0.98,0.78,0.95);b.position.set(TX-7.6+i*1.9,-0.4,0);s.add(b);tissue.push(b);}
  const base=new THREE.Mesh(G.box,toon('#e8c8b8'));base.scale.set(18,0.3,2.4);base.position.set(TX,-1.3,0);s.add(base);
  const vessel=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,26,24,1,true),toon('#ff9aa8',{transparent:true,opacity:0.45,side:THREE.DoubleSide,depthWrite:false}));vessel.rotation.z=Math.PI/2;vessel.position.set(TX+3,-3.8,0);s.add(vessel);
  const rbc=[];for(let i=0;i<12;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(0.32,0.18,8,16),toon('#e0303a'));s.add(r);rbc.push({r,ph:i/12});}
  const tum=[];const tr=mulberry(9);for(let i=0;i<20;i++){const c=ball(0.62,i%4?'#ff6b6b':'#ff8a6a');const a=tr()*6.28,e=tr()*1.3;c.userData.p=V3(TX+Math.cos(a)*(0.4+e),0.9+tr()*1.8,Math.sin(a)*0.8);c.position.copy(c.userData.p);s.add(c);tum.push(c);}
  const caps=new THREE.Mesh(G.sphere,toon('#ffe6a8',{transparent:true,opacity:0.35,depthWrite:false}));caps.scale.set(2.6,2,1.6);caps.position.set(TX,1.7,0);s.add(caps);
  const runners=[0,1,2].map(i=>{const c=ball(0.55,'#ff4d4d');c.add(glow('#ff4d4d',1.6,0.5));s.add(c);return c;});
  const met=[];for(let i=0;i<5;i++){const c=ball(0.5,'#ff6b6b');c.position.set(TX+7.6+(i%3-1)*0.8,0.7+Math.floor(i/3)*0.8,0);s.add(c);met.push(c);}
  // gas & brakes
  const PX=82;const pedBase=new THREE.Mesh(G.box,toon('#4a4a5a'));pedBase.scale.set(8,0.5,3.4);pedBase.position.set(PX+1.4,-1.2,0);s.add(pedBase);
  const gas=new THREE.Group();gas.position.set(PX-0.4,-0.3,0);s.add(gas);const gasM=flashMat('#2fb34a');{const p=new THREE.Mesh(G.box,gasM);p.scale.set(1.5,0.5,2.6);p.position.x=0.4;gas.add(p);}
  const brk=new THREE.Group();brk.position.set(PX+3.4,-0.3,0);s.add(brk);const brkM=flashMat('#e03131');{const p=new THREE.Mesh(G.box,brkM);p.scale.set(2.2,0.35,2.6);brk.add(p);}
  const crack=new THREE.Group();brk.add(crack);[[-0.4,0.3],[0.2,-0.5],[0.5,0.2]].forEach(([x,r])=>{const c=new THREE.Mesh(G.box,toon('#2a2a2a'));c.scale.set(0.9,0.4,0.08);c.position.set(x,0.05,0.4);c.rotation.y=r;crack.add(c);});
  const gcells=[];for(let i=0;i<24;i++){const c=cellBlob(i<2?'#9fe8c0':'#ff7a7a',0.62,null);const a=i*2.4,rad=0.4+Math.sqrt(i)*0.55;c.position.set(PX+Math.cos(a)*rad,4.4+Math.sin(a)*rad*0.7,-0.6);s.add(c);gcells.push(c);}
  const prot=[];for(let i=0;i<12;i++){const b=ball(0.2,'#3fd26b');s.add(b);prot.push(b);}
  // prevention
  const VX=110;const ic=[];const mkIc=()=>{const g=new THREE.Group();s.add(g);ic.push(g);return g;};
  {const g=mkIc();g.position.set(VX-7.5,0.8,0);const cig=new THREE.Mesh(G.cyl,toon('#ffffff'));cig.scale.set(0.22,2.6,0.22);cig.rotation.z=Math.PI/2;g.add(cig);const fl=new THREE.Mesh(G.cyl,toon('#e8a060'));fl.scale.set(0.23,0.8,0.23);fl.rotation.z=Math.PI/2;fl.position.x=-1.6;g.add(fl);const tip=ball(0.24,null,basic('#ff5a2a'));tip.position.x=1.32;g.add(tip);
   const no=new THREE.Mesh(new THREE.TorusGeometry(1.8,0.18,8,40),toon('#e03131'));g.add(no);const sl=new THREE.Mesh(G.box,toon('#e03131'));sl.scale.set(3.6,0.3,0.3);sl.rotation.z=-Math.PI/4;sl.position.z=0.3;g.add(sl);}
  {const g=mkIc();g.position.set(VX-2.5,0.8,0);const ap=ball(1,'#e83a3a');ap.scale.set(1,0.92,1);ap.position.x=-0.7;g.add(ap);const st=stick(V3(-0.7,0.8,0),V3(-0.6,1.3,0),0.07,'#6a4a2a');g.add(st);const lf=lobe(-0.3,1.25,0,0.35,0.15,0.2,'#3fbf4a');g.add(lf);
   const dr=new THREE.Group();dr.position.set(1.1,-0.1,0);dr.add(ball(0.7,'#4fb6ff'));const cn=new THREE.Mesh(new THREE.ConeGeometry(0.62,1.1,20),toon('#4fb6ff'));cn.position.y=0.75;dr.add(cn);g.add(dr);}
  {const g=mkIc();g.position.set(VX+2.5,0.8,0);const sun=ball(0.8,null,basic('#ffd23f'));sun.position.set(-0.6,1,0);g.add(sun);{const sg=glow('#ffe066',3,0.6);sg.position.set(-0.6,1,0);g.add(sg);}
   const bt=new THREE.Mesh(capsuleGeo(0.55,1.3),toon('#ffffff'));bt.position.set(0.7,-0.4,0.3);g.add(bt);const cap=new THREE.Mesh(G.cyl,toon('#ff9f1c'));cap.scale.set(0.35,0.4,0.35);cap.position.set(0.7,0.8,0.3);g.add(cap);const lab=textSprite('SPF','#ff9f1c','#fff',0.4);lab.position.set(0.7,-0.4,1);g.add(lab);}
  {const g=mkIc();g.position.set(VX+7.5,0.8,0);const cb=new THREE.Mesh(G.box,toon('#c8a070'));cb.scale.set(2,2.6,0.15);g.add(cb);const pp=new THREE.Mesh(G.box,toon('#ffffff'));pp.scale.set(1.7,2.1,0.05);pp.position.set(0,-0.1,0.1);g.add(pp);
   for(let i=0;i<3;i++){const ln=new THREE.Mesh(G.box,toon('#9aa8b8'));ln.scale.set(1,0.1,0.05);ln.position.set(0.15,0.5-i*0.6,0.15);g.add(ln);const ck=new THREE.Mesh(G.box,toon('#2fb34a'));ck.scale.set(0.25,0.25,0.05);ck.position.set(-0.55,0.5-i*0.6,0.15);g.add(ck);}}
  [[481,'pop'],[482.4,'zap'],[486.2,'buzz'],[497,'pop'],[502.2,'boop'],[508.2,'buzz'],[517,'pop'],[522.2,'ding'],[528.2,'zap'],[534.2,'whoosh'],[541,'pop'],[546.2,'boop'],[552.2,'zap'],[559.2,'wrong'],[567,'pop'],[572.2,'pop'],[577.2,'pop'],[582.2,'pop']].forEach(([a,b])=>evG(a,b));
  S.labels=[['CANCER 🎗️',V3(0,5,0),480.8,496,'#e03131','huge'],['MUTATION = change in DNA',V3(1.2,-1.6,1.4),482.4,496,'#e03131','big hot'],
    ['NORMAL',V3(NX,4,0),496.8,516,'#2fa36b','big hot'],['CANCER',V3(CX2,5.6,0),496.8,516,'#e03131','big hot'],['divides ~20–50 times',V3(NX,-3.2,3),497.6,508,'#2fa36b','big'],['apoptosis if errors',V3(NX,-4.4,3),502.2,508,'#6a6a7a','big'],['ignores checkpoints · immortal ∞',V3(CX2,-3.4,3),508.2,516,'#e03131','big hot'],
    ['TUMOR',V3(TX,5.6,0),516.8,540,'#e03131','huge'],['BENIGN: stays put',V3(TX-5.6,3.4,1),522.2,528,'#c79a00','big hot'],['MALIGNANT: cells break away',V3(TX-5.6,3.4,1),528.2,540,'#e03131','big hot'],['blood vessel',V3(TX-8,-5.6,1.4),529,540,'#e0303a','big'],['METASTASIS',V3(TX+7.6,3.2,0),534.2,540,'#e03131','big hot'],
    ['PROTO-ONCOGENE: gas 🟢',V3(PX-0.2,0.9,2.4),541,566,'#2fa34a','big hot'],['TUMOR SUPPRESSOR: brakes 🔴',V3(PX+3.6,1.6,2.8),546.2,566,'#e03131','big hot'],['ONCOGENE: stuck on!',V3(PX-0.2,-2.4,2.4),552.2,566,'#2fa34a','big hot'],['more protein · more active',V3(PX-5.4,3.6,1),554,566,'#2fa34a','big'],['brakes broken 💥',V3(PX+3.8,-2.4,2.4),559.2,566,'#e03131','big hot'],
    ['LOWER YOUR RISK',V3(VX,5.2,0),566.8,586,'#2fa36b','huge'],['no smoking or vaping',V3(VX-7.5,-1.8,1),567,586,'#e03131','big'],['eat healthy · drink water',V3(VX-2.5,-1.8,1),572.2,586,'#2f8fff','big'],['use SPF',V3(VX+2.5,-1.8,1),577.2,586,'#ff9f1c','big'],['screenings · family history',V3(VX+7.5,-1.8,1),582.2,586,'#8a4dff','big']];
  const cam=[K(480,[0,1.4,19],[0,0.8,0]),K(496,[0,1.4,18],[0,0.8,0]),K(497.4,[(NX+CX2)/2,7.6,18],[(NX+CX2)/2,0,0]),K(516,[(NX+CX2)/2,7.6,17.5],[(NX+CX2)/2,0,0]),K(517.4,[TX+1.6,1.6,22],[TX+1.6,0,0]),K(540,[TX+1.6,1.6,22],[TX+1.6,0,0]),
    K(541.4,[PX-1,2.6,18],[PX-1,1.4,0]),K(566,[PX-1,2.6,18],[PX-1,1.4,0]),K(567.4,[VX,1.2,22],[VX,0.6,0]),K(586,[VX,1.2,21],[VX,0.6,0])];
  S.update=(t,rt)=>{
    popVis(dna,t,480.6,496.4);dna.rotation.x=rt*0.6;mut.visible=t>482.4&&t<496;mut.scale.setScalar(1.8+0.6*Math.sin(rt*8));sparks.forEach((g,i)=>{g.visible=t>486.2+i*0.3&&t<496;g.material.opacity=0.5+0.4*Math.sin(rt*6+i);});
    const dv=t>496.6&&t<516.4;dn.visible=dk.visible=dv;
    const nn=Math.min(9,Math.floor((t-497)*1.8)+1);ncells.forEach((c,i)=>{const dead=i===4&&t>503;c.visible=dv&&i<nn;c.scale.set(dead?Math.max(0.01,1-(t-503)*0.5):1,0.55*(dead?Math.max(0.01,1-(t-503)*0.5):1),dead?Math.max(0.01,1-(t-503)*0.5):1);});
    const kn=t<497?0:(t-497)*(t<508?0.8:3.6);kcells.forEach((c,i)=>{c.visible=dv;c.scale.setScalar(Math.max(0.001,clamp(kn-i,0,1)));});
    const tv=t>516.6&&t<540.4;tissue.forEach(b=>b.visible=tv);base.visible=vessel.visible=tv;
    rbc.forEach(o=>{o.r.visible=tv;const k=(rt*0.08+o.ph)%1;o.r.position.set(TX-10+k*26,-3.8+Math.sin(o.ph*20)*0.4,Math.cos(o.ph*30)*0.4);o.r.rotation.set(rt,o.ph*6,0);});
    const tn=(t-517)*3.4;tum.forEach((c,i)=>{c.visible=tv&&tn>i;c.position.copy(c.userData.p);c.position.y+=Math.sin(rt*2+i)*0.05;});caps.visible=t>522.2&&t<528.2;caps.material.opacity=0.28+0.08*Math.sin(rt*4);
    runners.forEach((c,i)=>{const k1=sm(seg(t,528.8+i*0.5,531.6+i*0.5)),k2=sm(seg(t,533.4+i*0.4,538+i*0.4));c.visible=t>528.6&&t<540.4&&k2<0.99;const p=V3(TX+0.6*i,1.2,0.4).lerp(V3(TX-1+i,-3.8,0),k1);p.x+=k2*8;p.y+=k2*(i*0.3);c.position.copy(p);});
    met.forEach((c,i)=>{c.visible=t>537.6+i*0.4&&t<540.4;});
    const pv=t>540.6&&t<566.4;pedBase.visible=gas.visible=brk.visible=pv;const press=t<552?0.15+0.1*Math.sin(rt*2):0.55;gas.rotation.z=-press;setGlow(gasM,t>552?0.4+0.2*Math.sin(rt*6):0,[0.3,1,0.4]);
    const bp=t>546.2&&t<552?0.4:0;brk.rotation.z=bp;crack.visible=t>559.2;brkM.color.set(t>559.2?'#8a8a8a':'#e03131');setGlow(brkM,t>546.2&&t<552?0.35:0,[1,0.3,0.3]);
    const gn=t<552?2:2+(t-552)*(t<559?1.2:2.8);gcells.forEach((c,i)=>{c.visible=pv&&i<gn;c.position.y=4.4+Math.sin(i*2.4)*(0.4+Math.sqrt(i)*0.55)*0.7+Math.sin(rt*3+i)*0.05;});
    prot.forEach((b,i)=>{b.visible=pv&&t>554&&i<(t-554)*2;const a=rt*1.2+i*0.52;b.position.set(PX-3+Math.cos(a)*1.4,2+Math.sin(a)*0.5,1.2);b.scale.setScalar(0.2*(1+0.3*Math.sin(rt*8+i)));});
    ic.forEach((g,i)=>{popVis(g,t,[566.8,572,577,582][i],1e9);g.rotation.y=Math.sin(rt*0.8+i)*0.3;});
    setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   FINALE (586+)
   ============================================================ */
function buildFinale(){
  const S=mkScene('#ffd9ec','#dcecff',0xf6eef4,'#e0c8d8');const s=S.scene;const O=586;
  const W=cycleWheel(4);W.position.set(-6,1,0);s.add(W);const r=cellBlob('#ffe08a',0.7,eyeC);s.add(r);
  const C=spindleCell({R:2.6,L:3.4});C.scale.setScalar(0.6);C.position.set(-6,1,1.2);s.add(C);
  const cells=[];for(let i=0;i<6;i++){const c=cellBlob(CELLCOLS[i],1,eyeC);c.position.set(-14+i*3.2,-4.4,1);s.add(c);cells.push(c);}
  const conf=confettiIn(s);const T={pro0:0,pro1:1,cen0:1,cen1:2,cen2:3,env0:2,env1:3,att0:3,att1:4,line0:3.5,line1:5,sep0:6,sep1:7,el0:6.5,el1:7.5,telo0:7.6,telo1:8.4,dc0:8.4,dc1:9,nu0:9,nu1:9.4,pi0:9.4,pi1:10.6};
  S.update=(t,rt)=>{const lt=(rt*0.9)%12;driveCell(C,stagesAt(lt,T),rt);const f=(rt*0.08)%1;r.position.copy(ptOn(4,f,1)).add(V3(-6,1,0));
    cells.forEach((c,i)=>{c.position.y=-4.4+Math.abs(Math.sin(rt*3.4+i))*0.8;});conf(t-O,rt);animEyes(eyeC,rt);
    camera.position.set(-6+Math.sin(rt*0.2)*1.6,1.4,24);camera.lookAt(-6,0.4,0);};
  return globalTime(S,O);
}
//@@SCHED
const SCHED=[[0,'dna'],[128,'cycle'],[194,'mitosis'],[314,'track'],[344,'checks'],[450,'external'],[480,'cancer'],[586,'finale']];
const CUTS=[[128,'ROUND & ROUND!'],[194,'MITOSIS!'],[314,'COUNT THEM!'],[344,'STOP OR GO?'],[450,'OUTSIDE SIGNALS!'],[480,'WHEN IT GOES WRONG'],[586,'TA-DA!']];
//@@PIP
const FIN0=586;
const PIP_JUMPS=[57,103,127,175,193,253,289,313,343,385,419,449,479,515,539,565,584];
const PIP_SWEAT=[[398,404],[559,566]],PIP_SHIVER=[];
const PIP_OUTFIT=on=>({explorer:on(30,128),goggles:on(128,344),band:on(344,480),shades:on(480,FIN0)});
//@@QUIZ
const ANS={1:'G1',2:'S phase',3:'G2',4:'Mitosis',5:'Cytokinesis',6:'G0',7:'Centrosome',8:'Spindle microtubule',9:'Sister chromatids',10:'Centromere',11:'Kinetochore',12:'Metaphase plate',13:'G1 checkpoint'};
const BANK=Object.values(ANS).slice().sort((a,b)=>a.localeCompare(b));
const NBL=Object.keys(ANS).length;
const DIAG_NOTE='Left: the cell cycle (clockwise from the top) with a checkpoint gate. Right: a cell in metaphase.';
const DIAG=(()=>{
  const F='font-family="Nunito,sans-serif"';const cx=200,cy=270,R=130;
  const P=[[0,0.4,'#2fa36b'],[0.4,0.7,'#2f8fff'],[0.7,0.88,'#8a4dff'],[0.88,0.96,'#ff6fae'],[0.96,1,'#ff9fc8']];
  const pt=(f,r)=>[cx+Math.cos(Math.PI/2-f*Math.PI*2)*r,cy-Math.sin(Math.PI/2-f*Math.PI*2)*r];
  const arc=(a,b,col)=>{const [x1,y1]=pt(a,R),[x2,y2]=pt(b,R);return `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${R},${R} 0 ${b-a>0.5?1:0} 1 ${x2.toFixed(1)},${y2.toFixed(1)}" fill="none" stroke="${col}" stroke-width="30"/>`;};
  const ring=P.map(([a,b,c])=>arc(a+0.004,b-0.004,c)).join('');
  const [gx,gy]=pt(0.37,R+40);const gateS=`<line x1="${gx.toFixed(0)}" y1="${gy.toFixed(0)}" x2="${gx.toFixed(0)}" y2="${(gy+30).toFixed(0)}" stroke="#6a6a7a" stroke-width="4"/><polygon points="${[0,1,2,3,4,5,6,7].map(i=>{const a=Math.PI/8+i*Math.PI/4;return (gx+Math.cos(a)*16).toFixed(0)+','+(gy+Math.sin(a)*16).toFixed(0);}).join(' ')}" fill="#e03131" stroke="#fff" stroke-width="3"/>`;
  const ox=330,oy=478;const g0=`<path d="M${(gx-6).toFixed(0)},${(gy+20).toFixed(0)} Q${(gx-30).toFixed(0)},${(oy-10).toFixed(0)} ${ox-24},${oy}" fill="none" stroke="#9a9aa8" stroke-width="6"/><circle cx="${ox}" cy="${oy}" r="24" fill="none" stroke="#9a9aa8" stroke-width="12"/>`;
  const mx=620,my=270;
  const cell=`<ellipse cx="${mx}" cy="${my}" rx="190" ry="150" fill="#ffe0ec" stroke="#ff6fae" stroke-width="5"/><line x1="${mx}" y1="${my-130}" x2="${mx}" y2="${my+130}" stroke="#ffd23f" stroke-width="5" stroke-dasharray="8 8"/>`;
  const poles=[-1,1].map(sd=>`<g transform="translate(${mx+sd*150},${my})"><rect x="-10" y="-4" width="20" height="8" rx="3" fill="#2f8fff"/><rect x="-4" y="-10" width="8" height="20" rx="3" fill="#2f8fff"/></g>`).join('');
  const ys=[-90,-30,30,90];
  const mts=ys.map(y=>[-1,1].map(sd=>`<line x1="${mx+sd*150}" y1="${my}" x2="${mx+sd*14}" y2="${my+y}" stroke="#4f8cff" stroke-width="3"/>`).join('')).join('');
  const chroms=ys.map((y,i)=>{const c=i%2?'#4f8cff':'#ff6fae';return [-1,1].map(sd=>`<path d="M${mx+sd*8},${my+y} L${mx+sd*20},${my+y-26} M${mx+sd*8},${my+y} L${mx+sd*20},${my+y+26}" stroke="${c}" stroke-width="11" stroke-linecap="round"/><rect x="${mx+sd*16-4}" y="${my+y-5}" width="8" height="10" fill="#ffd23f"/>`).join('')+`<circle cx="${mx}" cy="${my+y}" r="6" fill="#3a2a5a"/>`;}).join('');
  const out=(f,r)=>pt(f,r).map(v=>Math.round(v));
  const M=[[1,...out(0.2,R+52),...out(0.2,R+16)],[2,...out(0.55,R+52),...out(0.55,R+16)],[3,...out(0.79,R+50),...out(0.79,R+16)],[4,...out(0.92,R+54),...out(0.92,R+16)],[5,...out(0.985,R+58),...out(0.985,R+16)],
    [6,ox+52,oy-6,ox+28,oy],[7,800,150,mx+150,my-8],[8,520,120,mx-80,my-50],[9,520,420,mx-14,my+92],[10,650,470,mx+2,my+96],[11,760,420,mx+18,my+94],[12,620,80,mx,my-128],[13,Math.round(gx+44),Math.round(gy-26),Math.round(gx+14),Math.round(gy-8)]];
  const marks=M.map(([n,x,y])=>[n,x,y]),ptr=M.map(([n,a,b,c,d])=>[a,b,c,d]);
  return `<svg viewBox="0 0 860 540" role="img" aria-label="Diagram: the cell cycle and a cell in metaphase, with 13 numbered blanks">
<rect x="16" y="16" width="400" height="508" rx="18" fill="#f2fbf5" stroke="#c8e8d4" stroke-width="3"/><rect x="430" y="16" width="414" height="508" rx="18" fill="#fff6fa" stroke="#f0c8d8" stroke-width="3"/>
${ring}${gateS}${g0}${cell}${mts}${poles}${chroms}
<text x="${cx}" y="${cy+6}" text-anchor="middle" font-size="16" font-weight="900" fill="#16351f" ${F}>cell cycle</text><text x="${mx}" y="512" text-anchor="middle" font-size="15" font-weight="900" fill="#16351f" ${F}>metaphase</text>
${ptr.map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#16351f" stroke-width="2.5"/>`).join('')}
${marks.map(([n,x,y])=>`<g class="mk" data-n="${n}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="16" fill="#1d6b2c" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" ${F}>${n}</text></g>`).join('')}
</svg>`;})();
const MCQ=[
 ['Which is NOT a reason cells divide?',['To make gametes by mitosis','Reproduction','Growth','Tissue repair'],'Gametes are made by meiosis; mitosis is for reproduction (of cells), growth and repair.',0],
 ['DNA wraps around proteins called ___ to form nucleosomes.',['Histones','Kinetochores','Cyclins','Centrioles'],'DNA + histones = nucleosomes, "beads on a string."',1],
 ['When a cell is NOT dividing, its DNA is in the form of…',['Non-condensed chromatin','Condensed chromosomes','Sister chromatids lined up at the plate','Separated chromatids'],'Chromatin condenses into chromosomes only after DNA replication, for division.',1],
 ['The region where sister chromatids are most closely attached is the…',['Centromere','Kinetochore','Centrosome','Nucleosome'],'Kinetochores are proteins ON the centromere.',2],
 ['Kinetochores link each sister chromatid to the…',['Mitotic spindle','Nuclear envelope','Cell plate','Nucleolus'],'Spindle microtubules attach at the kinetochores.',2],
 ['How is a prokaryote\'s genome different from a eukaryote\'s?',['Prokaryotes have a single circular DNA; eukaryotes have linear chromosomes','Prokaryotes have more chromosomes','Eukaryotes have one circular chromosome','There is no difference'],'Circular vs linear.',3],
 ['A human body (somatic) cell is ___, with ___ chromosomes.',['Diploid; 46','Haploid; 23','Diploid; 23','Haploid; 46'],'2n = 46: 23 from mom + 23 from dad.',4],
 ['What is the correct order of the cell cycle?',['G1 → S → G2 → mitosis → cytokinesis','S → G1 → G2 → mitosis → cytokinesis','G1 → G2 → S → cytokinesis → mitosis','Mitosis → G1 → G2 → S'],'G1, S, G2 make up interphase.',5],
 ['About what portion of the cell cycle is interphase?',['About 90%','About 10%','About 50%','About 1%'],'Interphase is the longest portion.',5],
 ['DNA replication occurs during…',['S phase','G1','G2','Anaphase'],'S = synthesis.',6],
 ['Which describes G2?',['Final growth and preparation for mitosis','DNA replication','The nucleus divides','The cell enters a non-dividing state'],'G2 = second gap.',6],
 ['Mitosis followed by cytokinesis produces…',['2 identical diploid daughter cells','4 haploid cells','2 haploid cells','1 larger cell'],'Identical to the parent cell.',7],
 ['In which stage does chromatin condense, the nucleolus disappear, and the spindle begin to form?',['Prophase','Metaphase','Anaphase','Telophase'],'Centrosomes also move apart in prophase.',8],
 ['The nuclear envelope fragments and microtubules attach to kinetochores during…',['Prometaphase','Prophase','Telophase','Cytokinesis'],'Stage 2.',9],
 ['Chromosomes line up at the metaphase plate during…',['Metaphase','Anaphase','Prophase','G2'],'Centrosomes are at opposite poles.',10],
 ['What happens in anaphase?',['Sister chromatids separate as microtubules shorten, and the cell elongates','Chromosomes line up in the middle','Two nuclei form','The nuclear envelope breaks down'],'Chromatids move to opposite ends.',11],
 ['Two daughter nuclei form and nucleoli reappear during…',['Telophase','Prometaphase','Metaphase','S phase'],'Chromosomes also become less condensed.',12],
 ['How does cytokinesis differ in plant and animal cells?',['Animals form a cleavage furrow (contractile ring of actin); plants form a cell plate from Golgi vesicles','Plants form a cleavage furrow; animals form a cell plate','Both form a cell plate','Only animal cells undergo cytokinesis'],'The plant cell wall can\'t pinch in.',13],
 ['A cell with 2n = 2 has how many chromatids right after S phase?',['4','2','1','8'],'Still 2 chromosomes, but each has 2 sister chromatids.',14],
 ['A human cell in anaphase has how many chromosomes?',['92','46','23','184'],'Separated chromatids each count as a chromosome.',14],
 ['Which is the MOST important checkpoint?',['G1 checkpoint','G2 checkpoint','M checkpoint','S checkpoint'],'It checks size, growth factors and DNA damage.',16],
 ['A cell gets a "stop" signal at the G1 checkpoint. It…',['Enters G0, a non-dividing state','Undergoes mitosis right away','Skips S phase','Becomes a gamete'],'Some cells (nerve, muscle) stay in G0 forever.',16],
 ['At the G2 checkpoint, a cell finds DNA damage that cannot be repaired. It will…',['Undergo apoptosis','Enter anaphase','Make more cyclins','Divide faster'],'Apoptosis = programmed cell death.',17],
 ['The M (spindle) checkpoint checks that…',['Microtubules are attached to every kinetochore at metaphase','DNA replication is complete','The cell is large enough','Growth factors are present'],'If not, mitosis pauses.',18],
 ['Which statement about cyclins and CDKs is correct?',['Cyclin levels rise and fall; CDK levels stay constant but CDKs are active only with their cyclin','CDK levels rise and fall; cyclin levels stay constant','Both stay constant','Cyclins phosphorylate CDKs'],'Active cyclin-CDK complexes phosphorylate target proteins.',19],
 ['Normal cells stop dividing when they touch each other. This is…',['Contact (density) inhibition','Anchorage dependence','Metastasis','Apoptosis'],'Receptors sense contact and stop the cycle in G1.',20],
 ['Growth factors stimulate cell division by…',['Starting a signal transduction pathway that activates CDKs','Breaking down cyclins','Blocking the G1 checkpoint permanently','Causing apoptosis'],'An external regulator.',20],
 ['Which is TRUE of cancer cells?',['They ignore checkpoints, evade apoptosis and divide indefinitely','They divide only 20–50 times','They always stay at one site','They have no mutations'],'They are "immortal" in culture.',22],
 ['Cells that break away from a malignant tumor and spread to other parts of the body is called…',['Metastasis','Apoptosis','Contact inhibition','Cytokinesis'],'Malignant cells lose anchorage dependence.',23],
 ['A mutated proto-oncogene that causes cancer is called a(n)…',['Oncogene','Tumor-suppressor gene','Cyclin','Histone'],'Its protein is overproduced or overactive: a stuck gas pedal.',24]
];
const FRQS=[
 {title:'Practice FRQ #1: Tracking chromosomes',prompt:'A cell from an organism with a diploid number of 2n = 8 goes through one complete cell cycle and divides by mitosis.',
  parts:[['a','Identify the number of chromosomes and chromatids in the cell in G1, after S phase, and in anaphase.','<b>G1:</b> 8 chromosomes, 8 chromatids. <b>After S:</b> 8 chromosomes, <b>16 chromatids</b> (each is two sister chromatids joined at a centromere). <b>Anaphase:</b> sister chromatids separate, so <b>16 chromosomes</b>.'],
   ['b','Describe the events of metaphase and anaphase, and predict the chromosome number of each daughter cell.','<b>Metaphase:</b> centrosomes at opposite poles; chromosomes <b>line up at the metaphase plate</b>; microtubules attached to <b>each kinetochore</b>. <b>Anaphase:</b> <b>sister chromatids separate</b> and move to opposite poles as the microtubules <b>shorten</b>; the cell elongates. Each daughter cell is <b>2n = 8</b>, genetically identical to the parent.']]},
 {title:'Practice FRQ #2: Regulation and cancer',prompt:'A researcher grows normal cells and cancer cells in separate petri dishes. The normal cells stop dividing once they form a single layer; the cancer cells keep dividing and pile up.',
  parts:[['a','Explain why the normal cells stop dividing.','<b>Contact (density) inhibition:</b> surface receptors detect contact with neighboring cells, starting a <b>signal transduction pathway</b> that <b>stops the cell cycle in G1</b> (the cells may enter <b>G0</b>).'],
   ['b','Explain how mutations could allow the cancer cells to keep dividing. Refer to cyclins/CDKs or to proto-oncogenes and tumor-suppressor genes.','Mutations in <b>proto-oncogenes</b> create <b>oncogenes</b> that make <b>more</b> growth-promoting protein or <b>more active</b> protein (for example, a cyclin-CDK pathway stuck "on"). Mutations in <b>tumor-suppressor genes</b> remove the "brakes." The cells then <b>ignore checkpoints</b>, <b>evade apoptosis</b> and divide indefinitely.']]}
];
//@@INIT
  build('dna',buildDNA);build('cycle',buildCycle);build('mitosis',buildMitosis);build('track',buildTrack);build('checks',buildChecks);build('external',buildExternal);build('cancer',buildCancer);build('finale',buildFinale);
