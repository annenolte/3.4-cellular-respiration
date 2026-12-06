//@@TITLE
Pip's Water & Chemistry Deep Dive
//@@CSS
.c-mat{background:#8a7a6a}.c-ele{background:#ff4d5e}.c-cmp{background:#2f8fff}.c-cov{background:#2fa36b}.c-ion{background:#8a4dff}.c-hb{background:#e0a000;color:#3a2400}.c-pol{background:#d6336c}.c-npol{background:#6b7c93}
.c-coh{background:#2f8fff}.c-adh{background:#16a58c}.c-cap{background:#5a7dff}.c-sh{background:#ff7a2f}.c-evap{background:#ff6fae}.c-ice{background:#5fb8e0}.c-sol{background:#8a4dff}
//@@FINAL
    <div class="col lr"><h3>① Chemistry review</h3><p class="where">📍 atoms & the periodic table</p><p><b>Matter → elements → compounds.</b> CHON = 96% of living matter. Atomic # = protons. Bohr & Lewis models show electrons.</p></div>
    <div class="col cc"><h3>② Bonds</h3><p class="where">📍 sharing or transferring e⁻</p><p><b>Covalent</b> (nonpolar = equal, polar = unequal), <b>ionic</b> (cation + anion), <b>hydrogen bonds</b> between polar molecules.</p></div>
    <div class="col ox"><h3>③ Water is polar</h3><p class="where">📍 δ− oxygen, δ+ hydrogens</p><p>Polarity → hydrogen bonds → cohesion, adhesion, capillary action.</p></div>
    <div class="col fe"><h3>④ Life-saving properties</h3><p class="where">📍 Topic 1.1</p><p>High specific heat, evaporative cooling, floating ice, and a versatile <b>solvent</b>.</p></div>
//@@H1
PIP'S <span>WATER &amp; CHEMISTRY</span> DEEP DIVE
//@@INTRO
Everything from Unit 1, Topic 1.1: a chemistry review (atoms, the periodic table, Bohr &amp; Lewis models, bonds) and the amazing properties of water that make life possible!
//@@HINT
about 10 min · 🔊 sound on · Space = play/pause · N/P = next/prev chapter · ←/→ = skip 5s · C = chapters · I = notes · Q = quiz
//@@CONTENT
const TOTAL=614;
const PARTS={1:['Part 1 · Chemistry review','#bfe9ff'],2:['Part 2 · Chemical bonds','#e3d4ff'],3:['Part 3 · Hydrogen bonds','#fff3a8'],4:['Part 4 · Properties of water','#bff0d8'],5:['Wrap-up','#ffd0e6']};
const CHAPTERS=[
  {t:0,  p:1,name:'Why chemistry?'},
  {t:30, p:1,name:'Matter, elements & compounds'},
  {t:56, p:1,name:'Essential & trace elements'},
  {t:80, p:1,name:'Reading the periodic table'},
  {t:108,p:1,name:'The Bohr model'},
  {t:136,p:1,name:'Lewis dot models'},
  {t:160,p:2,name:'Bonds & electronegativity'},
  {t:186,p:2,name:'Covalent bonds'},
  {t:210,p:2,name:'Nonpolar vs polar covalent'},
  {t:238,p:2,name:'Ionic bonds'},
  {t:266,p:3,name:'Hydrogen bonds'},
  {t:294,p:3,name:"Water's hydrogen-bond network"},
  {t:318,p:4,name:'Polarity'},
  {t:340,p:4,name:'Cohesion & surface tension'},
  {t:366,p:4,name:'Adhesion'},
  {t:388,p:4,name:'Capillary action'},
  {t:412,p:4,name:'High specific heat'},
  {t:440,p:4,name:'Evaporative cooling'},
  {t:464,p:4,name:'Floating ice'},
  {t:490,p:4,name:'Water, the solvent'},
  {t:514,p:4,name:'Like dissolves like'},
  {t:536,p:4,name:'Dissolving ions'},
  {t:562,p:5,name:'Putting it all together'},
  {t:588,p:5,name:'Recap'}
];
const CAPS=[
  [0.5,6,"Hiya, it's Pip! 🌱 Welcome to UNIT 1: the CHEMISTRY OF LIFE!"],
  [6,12,"Every living thing is built from chemicals, and the most important one is right here: WATER! 💧"],
  [12,18,"This is one water molecule: H₂O. One OXYGEN atom (red) bonded to two HYDROGEN atoms (white)."],
  [18,24,"Why is water so special? To find out, we need a quick CHEMISTRY REVIEW first. 🧪"],
  [24,30,"Atoms, then bonds, then water's amazing properties. Let's go! 🚀"],
  [30.8,36,"MATTER is anything that takes up space and has mass. Rocks, metals, oils, gases, organisms: all matter!"],
  [36,42,"An ELEMENT is a substance that can't be broken down into other substances by chemical reactions."],
  [42,48,"92 elements occur in nature. You'll find them all on the PERIODIC TABLE."],
  [48,56,"A COMPOUND is two or more different elements combined in a FIXED RATIO, like H₂O or NaCl (table salt). 🧂"],
  [56.8,62,"Of the 92 natural elements, about 20–25% are ESSENTIAL: organisms need them to survive and reproduce."],
  [62,68,"Just FOUR of them make up 96% of living matter: Carbon, Hydrogen, Oxygen and Nitrogen. CHON (or HONC)!"],
  [68,74,"TRACE ELEMENTS are required too, but only in very small quantities."],
  [74,80,"Like iron in your blood or iodine for your thyroid. Tiny amounts, big jobs! 💪"],
  [80.8,86,"Each box on the periodic table tells you a lot. Let's zoom in on CARBON."],
  [86,92,"The ATOMIC NUMBER is the number of PROTONS. Carbon has 6."],
  [92,98,"The ATOMIC MASS is protons + neutrons, averaged over all isotopes. Carbon: about 12."],
  [98,103,"Elements in the same COLUMN (group) have the same number of VALENCE ELECTRONS."],
  [103,108,"Elements in the same ROW (period) have the same number of ELECTRON SHELLS."],
  [108.8,114,"The BOHR MODEL shows electrons orbiting the nucleus of an atom. Meet LITHIUM! ⚛️"],
  [114,120,"The nucleus holds PROTONS (red) and NEUTRONS (grey). ELECTRONS sit on SHELLS around it."],
  [120,126,"Each shell is a different ENERGY LEVEL. 1st shell holds 2 e⁻, 2nd holds 8, 3rd holds 18."],
  [126,131,"Lithium: 3 protons → 3 electrons. Period 2 → 2 shells. Group 1 → 1 valence electron."],
  [131,136,"The outermost shell is the VALENCE SHELL. It decides how an atom bonds!"],
  [136.8,142,"A LEWIS DOT MODEL is a simplified Bohr diagram. It doesn't show energy levels."],
  [142,148,"It only shows VALENCE electrons, as dots around the element symbol. Lithium gets just one dot."],
  [148,154,"Elements want to be STABLE, with a full valence shell. Atoms with incomplete valence shells can interact…"],
  [154,160,"So how do they get stable? They form CHEMICAL BONDS! 🔗"],
  [160.8,166,"A CHEMICAL BOND is an attraction between two atoms from SHARING or TRANSFERRING valence electrons."],
  [166,172,"ELECTRONEGATIVITY is an atom's ability to attract electrons to itself. 🧲"],
  [172,179,"It INCREASES as you go across a row → and DECREASES as you go down a column ↓."],
  [179,186,"Fluorine is the strongest puller. Oxygen and nitrogen are strong too. Remember that for water!"],
  [186.8,192,"COVALENT BONDS: two atoms SHARE electrons. They form molecules and compounds."],
  [192,198,"SINGLE bond: 1 shared pair of electrons, like H–H."],
  [198,204,"DOUBLE bond: 2 shared pairs, like O=O."],
  [204,210,"TRIPLE bond: 3 shared pairs, like N≡N. More pairs, tighter hold!"],
  [210.8,216,"NONPOLAR covalent: electrons are shared EQUALLY. O₂ is two identical atoms, a perfect tie. 🤝"],
  [216,222,"POLAR covalent: electrons are NOT shared equally. Look at H₂O!"],
  [222,229,"Oxygen is more electronegative, so it pulls the shared electrons closer to itself…"],
  [229,238,"…giving oxygen a PARTIAL NEGATIVE charge (δ−) and each hydrogen a PARTIAL POSITIVE charge (δ+)."],
  [238.8,244,"IONIC BONDS: one atom TRANSFERS electrons to another. Watch sodium and chlorine!"],
  [244,250,"Sodium has 1 valence electron and gives it away. Chlorine has 7 and grabs it to fill its shell. ⚡"],
  [250,256,"Now sodium is a CATION (positive ion, Na⁺) and chlorine is an ANION (negative ion, Cl⁻)."],
  [256,261,"Opposite charges ATTRACT. That attraction between the cation and anion IS the ionic bond!"],
  [261,266,"Ionic bonds form ionic compounds and SALTS, like NaCl and LiF. 🧂"],
  [266.8,272,"Now for water's secret weapon: the HYDROGEN BOND! 💛"],
  [272,278,"When H is bonded to an electronegative atom (usually O, N or F), electrons aren't shared equally…"],
  [278,284,"…so the H gets a δ+ charge and is attracted to the δ− oxygen of ANOTHER polar molecule."],
  [284,289,"A hydrogen bond is an INTERMOLECULAR bond: it forms BETWEEN molecules."],
  [289,294,"Solid sticks = polar covalent bonds INSIDE a molecule. Dashed lines = hydrogen bonds BETWEEN molecules."],
  [294.8,300,"Here's a crowd of water molecules. See all the dashed hydrogen bonds?"],
  [300,306,"Hydrogen bonds make water more STRUCTURED than most liquids."],
  [306,312,"But water molecules move a lot! Hydrogen bonds FORM, BREAK, and RE-FORM constantly."],
  [312,318,"Almost every special property of water comes from these hydrogen bonds. Let's see them all!"],
  [318.8,324,"Property #1: POLARITY. The unequal sharing of electrons makes water a POLAR molecule."],
  [324,330,"The oxygen end is slightly negative; the hydrogen ends are slightly positive."],
  [330,335,"Like a tiny magnet with two ends! 🧲"],
  [335,340,"Polarity is WHY water can hydrogen bond… and that leads to everything next."],
  [340.8,346,"COHESION: the attraction of molecules for other molecules of the SAME kind. Water sticks to water!"],
  [346,352,"Hydrogen bonds hold H₂O molecules together and increase cohesive forces."],
  [352,359,"Cohesion causes SURFACE TENSION: the surface resists an outside force. This bug can walk on it! 🐜"],
  [359,366,"In plants, cohesion helps transport water and nutrients UP the xylem, against gravity. 🌿"],
  [366.8,372,"ADHESION: the clinging of one molecule to a DIFFERENT kind of molecule."],
  [372,378,"It's due to water's POLARITY. Water molecules stick to the xylem wall."],
  [378,388,"In plants, adhesion lets water cling to the cell walls and resist the downward pull of gravity. ⬆️"],
  [388.8,394,"CAPILLARY ACTION: the upward movement of water due to cohesion, adhesion, and surface tension."],
  [394,400,"It happens when ADHESION is greater than COHESION. Water climbs the walls and pulls the rest along!"],
  [400,406,"The narrower the tube, the higher the water climbs. 📏"],
  [406,412,"In plants, capillary action is important for moving water and nutrients through the xylem."],
  [412.8,418,"TEMPERATURE CONTROL! Water has a HIGH SPECIFIC HEAT: it resists changes in temperature. 🌡️"],
  [418,424,"How? Hydrogen bonds! Heat must be ABSORBED to break them, and heat is RELEASED when they form."],
  [424,430,"① It moderates air temperature: big lakes absorb heat in the day and release it at night. ☀️🌙"],
  [430,435,"② It stabilizes ocean temperature, which benefits marine life. 🐟"],
  [435,440,"③ Organisms (mostly water!) can resist changes in their own internal temperature."],
  [440.8,446,"EVAPORATIVE COOLING: water has a high HEAT OF VAPORIZATION, for the same reason: hydrogen bonds."],
  [446,452,"The molecules with the MOST kinetic energy leave as gas… so what's left behind is cooler!"],
  [452,458,"That's why sweating cools me down! 💦 It also keeps leaves from getting too warm in the sun."],
  [458,464,"It moderates Earth's climate and stabilizes the temperature of lakes and ponds."],
  [464.8,470,"FLOATING ICE! As water solidifies it EXPANDS and becomes LESS DENSE. 🧊 Brrr!"],
  [470,476,"When cooled, molecules move too slowly to break their hydrogen bonds…"],
  [476,482,"…so they lock into an open CRYSTAL. Each molecule makes FOUR hydrogen bonds with its neighbors."],
  [482,490,"Ice floats on top, so marine life can survive under floating ice sheets! 🐠"],
  [490.8,496,"Water is a VERSATILE SOLVENT. Its polar molecules are attracted to ions and other polar molecules."],
  [496,502,"A SOLUTION is a homogeneous mix of 2 or more substances."],
  [502,508,"The SOLVENT is the dissolving agent (water!). The SOLUTE is the substance that gets dissolved."],
  [508,514,"Sugar in water: sugar = solute, water = solvent, sugar water = solution. 🍬"],
  [514.8,520,"\"LIKE DISSOLVES LIKE\": polar substances dissolve in polar water."],
  [520,526,"Sugars and proteins contain lots of oxygen and hydrogen, so water can interact with them."],
  [526,536,"Water forms HYDROGEN BONDS with the sugar, surrounds it, and dissolves it."],
  [536.8,542,"Now an IONIC compound: salt! NaCl. 🧂"],
  [542,548,"The partially NEGATIVE oxygen of water is attracted to the POSITIVE Na⁺."],
  [548,554,"The partially POSITIVE hydrogens are attracted to the NEGATIVE Cl⁻."],
  [554,562,"Water surrounds each ion and pulls the crystal apart: Na⁺ surrounded by oxygens, Cl⁻ surrounded by hydrogens!"],
  [562.8,568,"Let's put it ALL together! It starts with POLARITY: the unequal sharing of electrons."],
  [568,574,"Polarity lets water form HYDROGEN BONDS…"],
  [574,581,"…which give cohesion, adhesion, capillary action, high specific heat, evaporative cooling, floating ice…"],
  [581,588,"…and a versatile SOLVENT. That's why water is ESSENTIAL TO ALL LIFE! 💧"],
  [588.8,594.5,"You did it! 🎉 Matter → elements → compounds, and Bohr & Lewis models show the electrons."],
  [594.5,601,"Covalent, ionic, and hydrogen bonds. Water is POLAR, so it hydrogen bonds!"],
  [601,612,"Now hit REVIEW QUIZ! Label the diagram, try practice questions, and tackle the practice FRQs. 📝"]
];
const ch=(c,txt,sub)=>`<span class="chip ${c}">${txt}${sub?`<i>${sub}</i>`:''}</span>`;
const op=x=>`<span class="op">${x}</span>`;
const bondTable=`<table class="cmp sum"><tr><td></td><th style="background:#6b7c93">Nonpolar covalent</th><th style="background:#d6336c">Polar covalent</th><th style="background:#8a4dff">Ionic</th><th style="background:#e0a000">Hydrogen</th></tr>
<tr><td>Electrons</td><td>shared equally</td><td>shared unequally</td><td>transferred</td><td>none: attraction of δ+ H to δ− atom</td></tr>
<tr><td>Between</td><td>atoms (same pull)</td><td>atoms (different pull)</td><td>cation + anion</td><td>molecules</td></tr>
<tr><td>Example</td><td>O₂</td><td>H₂O</td><td>NaCl, LiF</td><td>water to water</td></tr></table>`;
const propTable=`<table class="cmp sum"><tr><td></td><th style="background:#2f8fff">Property</th><th style="background:#2fa36b">Why it matters</th></tr>
<tr><td>Cohesion</td><td>water sticks to water</td><td>surface tension; water pulled up xylem</td></tr>
<tr><td>Adhesion</td><td>water sticks to other things</td><td>clings to xylem walls against gravity</td></tr>
<tr><td>Capillary action</td><td>adhesion > cohesion → water climbs</td><td>transport in plants</td></tr>
<tr><td>High specific heat</td><td>resists temperature change</td><td>stable climate, oceans, bodies</td></tr>
<tr><td>Evaporative cooling</td><td>fast molecules leave as gas</td><td>sweating, cool leaves, stable lakes</td></tr>
<tr><td>Floating ice</td><td>ice less dense than liquid</td><td>life survives under ice</td></tr>
<tr><td>Solvent</td><td>dissolves ions & polar molecules</td><td>chemistry of life happens in water</td></tr></table>`;
const INFO=[
 `<h2>Why chemistry?</h2><div class="where">📍 Unit 1 · Topic 1.1</div><ul>
  <li>All living things are made of <b>chemicals</b>.</li>
  <li>Water (<b>H₂O</b>) = 1 oxygen atom + 2 hydrogen atoms.</li>
  <li>To understand water's properties you need: atoms → bonds → polarity → hydrogen bonds.</li></ul>`,
 `<h2>Matter, elements & compounds</h2><div class="where">📍 chemistry review</div><ul>
  <li><b>Matter:</b> anything that takes up space and has mass (rocks, metals, oils, gases, organisms).</li>
  <li><b>Element:</b> a substance that cannot be broken down into other substances by chemical reactions. <b>92</b> occur in nature (periodic table).</li>
  <li><b>Compound:</b> two or more different elements combined in a <b>fixed ratio</b> (H₂O, NaCl).</li></ul>`,
 `<h2>Essential & trace elements</h2><div class="where">📍 elements of life</div><ul>
  <li><b>Essential elements:</b> of the 92 natural elements, <b>20–25%</b> are essential to survive and reproduce.</li>
  <li><b>C, H, O, N</b> (CHON / HONC) make up <b>96%</b> of living matter.</li>
  <li><b>Trace elements:</b> required by an organism in very small quantities.</li></ul>`,
 `<h2>Reading the periodic table</h2><div class="where">📍 one box = one element</div><ul>
  <li><b>Atomic number:</b> number of <b>protons</b>.</li>
  <li><b>Element symbol</b> (C = carbon).</li>
  <li><b>Atomic mass:</b> protons + neutrons, averaged over all isotopes.</li>
  <li>Same <b>column</b> (group) → same number of <b>valence electrons</b>.</li>
  <li>Same <b>row</b> (period) → same total number of <b>electron shells</b>.</li></ul>`,
 `<h2>The Bohr model</h2><div class="where">📍 example: lithium</div><ul>
  <li>Shows <b>electrons orbiting the nucleus</b> of an atom.</li>
  <li>Electrons are placed on <b>shells</b>; each shell is a different <b>energy level</b>.</li>
  <li>Shell capacity: 1st = <b>2 e⁻</b>, 2nd = <b>8 e⁻</b>, 3rd = <b>18 e⁻</b>.</li>
  <li>Lithium: period 2 = 2 shells · group 1 = 1 valence e⁻ · 3 protons = 3 electrons.</li></ul>`,
 `<h2>Lewis dot models</h2><div class="where">📍 simplified Bohr diagrams</div><ul>
  <li>Do <b>not</b> show energy levels.</li>
  <li>Only show electrons in the <b>valence shell</b> (outermost shell), as dots around the symbol.</li>
  <li>Elements want to be <b>stable</b>: atoms with <b>incomplete valence shells</b> interact and <b>form chemical bonds</b>.</li></ul>`,
 `<h2>Chemical bonds & electronegativity</h2><div class="where">📍 sharing or transferring e⁻</div><ul>
  <li><b>Chemical bond:</b> an attraction between two atoms, resulting from the sharing or transferring of valence electrons.</li>
  <li><b>Electronegativity:</b> an atom's ability to attract electrons to itself.</li>
  <li>Increases <b>across a row →</b>; decreases <b>down a column ↓</b>.</li></ul>
  <div class="term"><b>Big three:</b> O, N and F are very electronegative.</div>`,
 `<h2>Covalent bonds</h2><div class="where">📍 sharing electrons</div><ul>
  <li>Sharing of electrons by two atoms; forms <b>molecules and compounds</b>.</li>
  <li><b>Single</b> bond: 1 pair of shared e⁻ (H–H).</li>
  <li><b>Double</b> bond: 2 pairs of shared e⁻ (O=O).</li>
  <li><b>Triple</b> bond: 3 pairs of shared e⁻ (N≡N).</li></ul>`,
 `<h2>Nonpolar vs polar covalent</h2><div class="where">📍 equal or unequal sharing</div><ul>
  <li><b>Nonpolar covalent:</b> electrons shared <b>equally</b> between two atoms (O₂).</li>
  <li><b>Polar covalent:</b> electrons <b>not</b> shared equally (H₂O).</li>
  <li>Unequal sharing gives <b>partial charges</b>: oxygen δ−, hydrogen δ+.</li></ul>`,
 `<h2>Ionic bonds</h2><div class="where">📍 transferring electrons</div><ul>
  <li><b>Ionic bond:</b> the attraction between oppositely charged atoms (<b>ions</b>).</li>
  <li><b>Transfer</b> of electrons from one atom to another forms ions.</li>
  <li><b>Cation:</b> positively charged ion (Na⁺). <b>Anion:</b> negatively charged ion (Cl⁻).</li>
  <li>Forms ionic compounds and <b>salts</b>: NaCl, LiF.</li></ul>`,
 `<h2>Hydrogen bonds</h2><div class="where">📍 between polar molecules</div><ul>
  <li>The <b>partially positive hydrogen</b> in one polar covalent molecule is attracted to an <b>electronegative atom</b> in another polar molecule.</li>
  <li><b>Intermolecular bond:</b> forms between molecules.</li>
  <li>Why? H bonded to O, N or F shares electrons unequally (polar covalent) → H is δ+, the other atom is δ−.</li></ul>
  <div class="quiz"><b>Diagram tip:</b> hydrogen bonds are drawn as <b>dashed lines</b>.</div>`,
 `<h2>Water's hydrogen-bond network</h2><div class="where">📍 liquid water</div><ul>
  <li>Hydrogen bonds between water make it <b>more structured</b> than most liquids.</li>
  <li>Water molecules move a lot! Hydrogen bonds <b>form, break, and re-form</b> with great frequency.</li></ul>`,
 `<h2>Polarity</h2><div class="where">📍 property of water</div><ul>
  <li><b>Unequal sharing</b> of electrons makes water a <b>polar molecule</b>.</li>
  <li>Oxygen end δ−; hydrogen ends δ+.</li>
  <li>Polarity → hydrogen bonds → all the other properties.</li></ul>`,
 `<h2>Cohesion</h2><div class="where">📍 water sticking to water</div><ul>
  <li><b>Cohesion:</b> attraction of molecules for other molecules of the <b>same kind</b>.</li>
  <li>Hydrogen bonds hold H₂O molecules together and increase cohesive forces.</li>
  <li>Responsible for <b>surface tension</b> (the surface resists an external force).</li>
  <li>Allows transport of water and nutrients <b>against gravity</b> in plants.</li></ul>`,
 `<h2>Adhesion</h2><div class="where">📍 water sticking to other things</div><ul>
  <li><b>Adhesion:</b> the clinging of one molecule to a <b>different</b> molecule.</li>
  <li>Due to the <b>polarity</b> of H₂O.</li>
  <li>In plants, water clings to the <b>cell walls</b> of the xylem to resist the downward pull of gravity.</li></ul>`,
 `<h2>Capillary action</h2><div class="where">📍 xylem of a leaf</div><ul>
  <li>The <b>upward movement</b> of water due to cohesion, adhesion, and surface tension.</li>
  <li>Occurs when <b>adhesion is greater than cohesion</b>.</li>
  <li>Important for transport of water and nutrients in plants.</li></ul>`,
 `<h2>High specific heat</h2><div class="where">📍 temperature control</div><ul>
  <li>H₂O <b>resists changes in temperature</b>.</li>
  <li>Heat must be <b>absorbed to break</b> hydrogen bonds; heat is <b>released when they form</b>.</li>
  <li>① Moderates air temperature (lakes absorb heat by day, release it at night).</li>
  <li>② Stabilizes ocean temperature (benefits marine life).</li>
  <li>③ Organisms resist changes in their internal temperature.</li></ul>`,
 `<h2>Evaporative cooling</h2><div class="where">📍 heat of vaporization</div><ul>
  <li>Water has a <b>high heat of vaporization</b> (same reason: hydrogen bonds).</li>
  <li>The molecules with the <b>highest kinetic energy</b> leave as gas, cooling what remains.</li>
  <li>Moderates Earth's climate, stabilizes lake and pond temperatures, prevents overheating (sweating!), keeps leaves cool.</li></ul>`,
 `<h2>Floating ice</h2><div class="where">📍 solid water</div><ul>
  <li>As water solidifies it <b>expands</b> and becomes <b>less dense</b>, due to hydrogen bonds.</li>
  <li>When cooled, molecules move too slowly to break the bonds → a <b>crystalline structure</b>.</li>
  <li>In ice, each water molecule makes <b>four</b> hydrogen bonds with its neighbors.</li>
  <li>Lets marine life survive under floating ice sheets.</li></ul>`,
 `<h2>Water, the solvent</h2><div class="where">📍 solutions</div><ul>
  <li>Water is a <b>versatile solvent</b>: its polar molecules are attracted to ions and to polar molecules it can hydrogen bond with.</li>
  <li><b>Solution:</b> homogeneous mix of 2+ substances.</li>
  <li><b>Solvent:</b> dissolving agent. <b>Solute:</b> substance that is dissolved.</li></ul>`,
 `<h2>Like dissolves like</h2><div class="where">📍 polar + polar</div><ul>
  <li>Water can interact with <b>sugars or proteins</b> that contain many oxygens and hydrogens.</li>
  <li>Water forms <b>hydrogen bonds</b> with the sugar or protein to dissolve it.</li></ul>`,
 `<h2>Dissolving ions</h2><div class="where">📍 ionic compounds (NaCl)</div><ul>
  <li>The <b>partially negative oxygen</b> in water interacts with a <b>positive</b> ion (Na⁺ surrounded by oxygens).</li>
  <li>The <b>partially positive hydrogens</b> interact with a <b>negative</b> ion (Cl⁻ surrounded by hydrogens).</li>
  <li>Water dissolves ions.</li></ul>
  <div class="quiz"><b>Concept check:</b> KCl works the same way: K⁺ surrounded by water's O, Cl⁻ by water's H.</div>`,
 `<h2>Putting it all together</h2><div class="where">📍 Topic 1.1</div>${propTable}`,
 `<h2>Recap</h2><ul><li><b>Matter → elements → compounds</b>; CHON = 96% of living matter</li><li><b>Atomic # = protons</b>; groups share valence e⁻, periods share shells</li><li><b>Bonds:</b> covalent (nonpolar/polar), ionic, hydrogen</li><li><b>Water is polar</b> → hydrogen bonds → cohesion, adhesion, capillary action, high specific heat, evaporative cooling, floating ice, solvent</li></ul>
  <div class="quiz"><b>Next:</b> press 📝 to label the diagram, try practice questions, and practice the FRQs!</div>`
];
const CARDS=[
  {a:51.6,b:56,html:`<div class="pixhead">MATTER → ELEMENT → COMPOUND</div><div class="row">${ch('c-mat','Matter','space + mass')}${op('→')}${ch('c-ele','Element','can\'t be broken down')}${op('→')}${ch('c-cmp','Compound','2+ elements, fixed ratio')}</div>`},
  {a:70.4,b:80,html:`<div class="pixhead">ELEMENTS OF LIFE</div><div class="oil"><div class="r"><big>ESSENTIAL</big>C, H, O, N = 96% of living matter</div><div class="o"><big>TRACE</big>needed in very small quantities</div></div>`},
  {a:128.4,b:136,html:`<div class="pixhead">LITHIUM, BY THE NUMBERS</div><div class="row">${ch('c-ele','3 protons','= 3 electrons')}${ch('c-cmp','Period 2','= 2 shells')}${ch('c-cov','Group 1','= 1 valence e⁻')}</div>`},
  {a:206.4,b:210,html:`<div class="pixhead">COVALENT BONDS</div><div class="row">${ch('c-npol','Single','1 shared pair · H–H')}${ch('c-cmp','Double','2 shared pairs · O=O')}${ch('c-ion','Triple','3 shared pairs · N≡N')}</div>`},
  {a:232.4,b:238,html:`<div class="pixhead">SHARING ELECTRONS</div><div class="oil"><div class="r" style="background:#e8edf3;border-color:#6b7c93"><big>NONPOLAR</big>shared equally · O₂</div><div class="o" style="background:#ffe0ea;border-color:#d6336c"><big>POLAR</big>shared unequally · H₂O<br>O is δ−, H is δ+</div></div>`},
  {a:261.4,b:266,html:`<div class="pixhead">FOUR KINDS OF BONDS</div>${bondTable}`},
  {a:404.4,b:412,html:`<div class="pixhead">WATER ON THE MOVE IN PLANTS</div><div class="row">${ch('c-coh','Cohesion','water ↔ water')}${op('+')}${ch('c-adh','Adhesion','water ↔ wall')}${op('+')}${ch('c-sh','Surface tension')}${op('=')}${ch('c-cap','Capillary action','adhesion > cohesion')}</div>`},
  {a:432.4,b:440,html:`<div class="pixhead">HIGH SPECIFIC HEAT: HYDROGEN BONDS</div><div class="oil"><div class="o"><big>BREAK</big>absorbs heat 🔥</div><div class="r"><big>FORM</big>releases heat ✨</div></div><div class="sub">① moderates air temp · ② stabilizes ocean temp · ③ organisms resist temp changes</div>`},
  {a:506.4,b:514,html:`<div class="pixhead">SOLUTIONS</div><div class="row">${ch('c-sol','Solute','sugar (gets dissolved)')}${op('+')}${ch('c-coh','Solvent','water (dissolver)')}${op('=')}${ch('c-cov','Solution','homogeneous mix')}</div>`},
  {a:555.4,b:562,html:`<div class="pixhead">WATER DISSOLVES IONS</div><div class="oil"><div class="o" style="background:#efe6ff;border-color:#9b6bff"><big>Na+</big>surrounded by water's δ− OXYGEN</div><div class="r"><big>Cl-</big>surrounded by water's δ+ HYDROGENS</div></div>`},
  {a:582.4,b:588,html:`<div class="pixhead">WHY WATER IS ESSENTIAL TO LIFE</div>${propTable}`}
];
//@@SCENES
/* ---------- topic models ---------- */
function rock(s=1){const m=new THREE.Mesh(new THREE.DodecahedronGeometry(1.1*s,0),toon('#8f8a84'));m.rotation.set(0.4,0.3,0.2);return m;}
function nacl(){const g=new THREE.Group();const a=ionBall('Na','',0.5);a.position.x=-0.6;const b=ionBall('Cl','',0.66);b.position.x=0.62;g.add(a,b);return g;}
function strider(){const g=new THREE.Group();g.add(lobe(0,0.35,0,0.9,0.22,0.22,'#3a2a20'));g.add(lobe(0.95,0.4,0,0.22,0.2,0.2,'#4a3a2a'));
  const feet=[];[[-0.6,1],[0,1],[0.6,1],[-0.6,-1],[0,-1],[0.6,-1]].forEach(([x,sz])=>{const knee=V3(x*1.6,0.9,sz*1.0),foot=V3(x*2.4,0.02,sz*1.9);g.add(stick(V3(x*0.6,0.35,sz*0.15),knee,0.04,'#3a2a20'));g.add(stick(knee,foot,0.035,'#3a2a20'));feet.push(foot);});
  addEyes(g,V3(1.12,0.48,0),0.07,0,null);g.userData.feet=feet;return g;}
function fish(col){const g=new THREE.Group();g.add(lobe(0,0,0,0.8,0.42,0.28,col));const tl=new THREE.Mesh(new THREE.ConeGeometry(0.36,0.6,4),toon(col));tl.rotation.z=Math.PI/2;tl.position.x=-0.95;g.add(tl);
  const e=ball(0.08,'#151515');e.position.set(0.5,0.12,0.24);g.add(e);return g;}
function sugarMol(s=1){ // glucose ring with OH oxygens exposed (for H-bonding)
  const g=new THREE.Group();const pts=[],OH=[];
  for(let i=0;i<6;i++){const a=Math.PI/2+i*Math.PI/3;pts.push(V3(Math.cos(a)*0.8*s,Math.sin(a)*0.8*s,0));}
  pts.forEach((p,i)=>{const at=atom(i===0?'O':'C',(i===0?0.26:0.27)*s,{label:false});at.position.copy(p);g.add(at);bond(g,p,pts[(i+1)%6],0.06*s);
    if(i>0&&i<5){const d=p.clone().normalize().multiplyScalar(0.5*s);const op=p.clone().add(d);const o=atom('O',0.2*s,{label:false});o.position.copy(op);g.add(o);bond(g,p,op,0.04*s);
      const hp=op.clone().add(d.clone().multiplyScalar(0.55));const h=atom('H',0.12*s,{label:false});h.position.copy(hp);g.add(h);bond(g,op,hp,0.03*s);OH.push(op);}});
  const c6=pts[5].clone().add(V3(-0.4*s,0.55*s,0));const c=atom('C',0.25*s,{label:false});c.position.copy(c6);g.add(c);bond(g,pts[5],c6,0.05*s);
  const o6=c6.clone().add(V3(-0.2*s,0.5*s,0));const o=atom('O',0.2*s,{label:false});o.position.copy(o6);g.add(o);bond(g,c6,o6,0.04*s);OH.push(o6);
  g.userData.OH=OH;return g;}
function thermometer(h=5){const g=new THREE.Group();const glass=new THREE.Mesh(capsuleGeo(0.38,h),toon('#ffffff',{transparent:true,opacity:0.55,depthWrite:false}));glass.position.y=h/2;g.add(glass);
  const bulb=ball(0.62,'#ff3b3b');g.add(bulb);const merc=new THREE.Mesh(G.cyl,toon('#ff3b3b'));g.add(merc);
  for(let i=1;i<6;i++){const tk=new THREE.Mesh(G.box,toon('#55606a'));tk.scale.set(0.3,0.05,0.05);tk.position.set(0.42,i*h/6,0.1);g.add(tk);}
  g.userData.set=k=>{const top=0.4+k*(h-0.6);merc.scale.set(0.2,top,0.2);merc.position.y=top/2;};g.userData.set(0.5);return g;}
function badge(txt,bg,fg='#fff',h=0.7){return textSprite(txt,bg,fg,h);}
const eye3=[];

/* ============================================================
   SCENE: INTRO (0–80): island, a water molecule, matter/element/compound, CHON
   ============================================================ */
function buildIntro(){
  const S=mkScene('#9fdcff','#eafbff',0xd8f2ff,'#9fd08a');const s=S.scene;const O=0;
  const sea=new THREE.Mesh(new THREE.CylinderGeometry(160,160,0.4,64),toon('#59b9ff'));sea.position.y=-9.2;s.add(sea);
  const isl=new THREE.Mesh(new THREE.CylinderGeometry(24,25,2,56),toon('#7cc95a'));isl.position.y=-7;s.add(isl);
  const dirt=new THREE.Mesh(new THREE.CylinderGeometry(25,19,5,56),toon('#b07a45'));dirt.position.y=-10.4;s.add(dirt);
  const pond=new THREE.Mesh(new THREE.CylinderGeometry(7.5,7.5,0.3,48),toon('#3aa8ff'));pond.position.set(0,-5.9,-5);s.add(pond);
  const gY=()=>-6;[[-16,-9,4,2],[14,-11,5,2],[-9,-17,4,2],[18,-2,3,2],[-19,2,3,1]].forEach(([x,z,h,R])=>voxelTree(s,x,z,gY,h,R,'#3fb544','#2f9a3d'));
  const W=waterMol({s:2.4,charges:true,cloud:true,flash:true});W.position.set(0,2.6,-5);s.add(W);
  const minis=[];for(let i=0;i<10;i++){const m=waterMol({s:0.55});s.add(m);minis.push({m,a:i/10*Math.PI*2,r:rr(5,8),y:rr(-4.4,-2.5),sp:rr(0.25,0.45)});}
  // matter / element / compound pedestals
  const PZ=6,PY=-5.6;const peds=[-8.5,0,8.5].map((x,i)=>{const p=pedestal(s,x,PY,PZ,['#e8ded2','#ffe0e4','#dcecff'][i],2.3);p.visible=false;return p;});
  const mat=new THREE.Group();mat.position.set(-8.5,-4.2,PZ);s.add(mat);const rk=rock(0.9);rk.position.set(-0.9,0.1,0);mat.add(rk);
  const oil=lobe(0.8,-0.25,0.4,0.55,0.4,0.55,'#ffcf3a');mat.add(oil);const org=cellBlob('#9fe8c0',0.65,eye3);org.position.set(0.3,1.0,-0.4);mat.add(org);
  const el=atom('O',1.15,{text:'O'});el.position.set(0,-3.4,PZ);s.add(el);
  const cmp=new THREE.Group();cmp.position.set(8.5,-3.6,PZ);s.add(cmp);const cw=waterMol({s:0.9});cw.position.x=-1.1;cmp.add(cw);const cn=nacl();cn.position.set(1.3,-0.2,0);cn.scale.setScalar(0.85);cmp.add(cn);
  // CHON + trace
  const CH=['C','H','O','N'].map((sy,i)=>{const a=atom(sy,sy==='H'?1.0:1.3);a.position.set(-6+i*4,3,-3);s.add(a);return a;});
  const bar=new THREE.Group();bar.position.set(0,-0.6,-3);s.add(bar);let x0=-8;[['O',65],['C',18.5],['H',9.5],['N',3.3],['rest',3.7]].forEach(([sy,w])=>{const L=w/100*16;const b=new THREE.Mesh(G.box,toon(sy==='rest'?'#d8d8d8':CPK[sy]==='#ffffff'?'#e8eef5':CPK[sy]));b.scale.set(L,0.9,0.9);b.position.x=x0+L/2;bar.add(b);x0+=L;});
  const trace=['Fe','I','Zn'].map((sy,i)=>{const a=atom(sy,0.42,{text:sy});s.add(a);return a;});
  [[0.4,'boing'],[12,'bling'],[31,'pop'],[36.4,'boop'],[42.4,'boop'],[48.4,'boop'],[57,'pop'],[62.2,'fanfare'],[68.2,'ding']].forEach(([a,b])=>evG(a,b));
  S.labels=[
    ['WATER 💧 H₂O',V3(0,6.4,-5),7,30,'#2f8fff','huge'],
    ['oxygen',V3(0,3.9,-3.6),12.4,24,'#ff3b3b','big'],['hydrogen',V3(-1.9,0.9,-3.6),12.8,24,'#6b7c93','big'],['hydrogen',V3(1.9,0.9,-3.6),13.2,24,'#6b7c93','big'],
    ['MATTER',V3(-8.5,-1.3,PZ),36,56,'#8a7a6a','big hot'],['takes up space & has mass',V3(-8.5,-7.4,PZ+1),36.4,42,'#8a7a6a'],
    ['ELEMENT',V3(0,-1.3,PZ),42,56,'#ff4d5e','big hot'],['can\'t be broken down',V3(0,-7.4,PZ+1),42.4,48,'#ff4d5e'],
    ['COMPOUND',V3(8.5,-1.3,PZ),48,56,'#2f8fff','big hot'],['H₂O · NaCl: fixed ratios',V3(8.5,-7.4,PZ+1),48.4,55,'#2f8fff'],
    ['ESSENTIAL ELEMENTS',V3(0,6.4,-3),57,68,'#2fa34a','huge'],
    ['C + H + O + N = 96% of living matter',V3(0,0.8,-3),62.2,80,'#2fa34a','big hot'],
    ['TRACE ELEMENTS 🔬',V3(0,-3.4,1),68.2,80,'#c2307a','big']
  ];
  const cam=[K(0,[0,9,50],[0,-1,0]),K(6,[0,5,36],[0,0,-3]),K(11.5,[-3.2,3.4,16],[-3.2,2.4,-5]),K(23.5,[-3.2,3.4,15.5],[-3.2,2.4,-5]),K(27,[0,5,32],[0,-1,0]),
    K(31.5,[0,0.6,23],[0,-3.4,PZ]),K(35.4,[0,0.6,23],[0,-3.4,PZ]),K(36.6,[-8.5,-1.8,15.5],[-8.5,-3.8,PZ]),K(41.6,[-8.5,-1.8,15],[-8.5,-3.8,PZ]),K(42.6,[0,-1.6,14.5],[0,-3.6,PZ]),K(47.6,[0,-1.6,14],[0,-3.6,PZ]),
    K(48.6,[8.5,-1.6,15.5],[8.5,-3.8,PZ]),K(54,[8.5,-1.6,15],[8.5,-3.8,PZ]),K(56.4,[0,3,25],[0,1.8,-3]),K(67.6,[0,3,24],[0,1.8,-3]),K(69.6,[0,0.5,17],[0,0,-1]),K(80,[0,0.5,16],[0,0,-1])];
  S.update=(t,rt)=>{
    const kw=popVis(W,t,0,56.2,1,0.4,0.5);if(kw>0){W.rotation.y=Math.sin(rt*0.6)*0.35;bobY(W,2.6,rt,0.25,1.2);W.userData.tags.forEach(g=>{g.visible=t>13;});setGlow(W.userData.mat,t>12&&t<24?0.3+0.2*Math.sin(rt*4):0,[1,0.5,0.5]);}
    minis.forEach(o=>{const a=o.a+rt*o.sp;o.m.position.set(Math.cos(a)*o.r,o.y+Math.sin(rt*1.5+o.a)*0.3,-5+Math.sin(a)*o.r*0.6);o.m.rotation.set(rt*0.7+o.a,rt*0.5,0);o.m.visible=t<56;});
    peds.forEach((p,i)=>{const k=popScale(t,30.6+i*0.15,56,0.4,0.3);p.visible=k>0.01;p.scale.set(k,1,k);});
    popVis(mat,t,30.8,56);popVis(el,t,31,56);popVis(cmp,t,31.2,56);mat.rotation.y=Math.sin(rt*0.7)*0.3;cmp.rotation.y=Math.sin(rt*0.8)*0.35;el.position.y=-3.4+Math.sin(rt*2)*0.12;
    CH.forEach((a,i)=>{popVis(a,t,57+i*0.4,80);a.position.y=3+Math.sin(rt*2+i)*0.2;setGlow(a.userData.mat,t>62&&t<68?0.25:0);});
    popVis(bar,t,62.2,80);
    trace.forEach((a,i)=>{popVis(a,t,68.2+i*0.3,80);const an=rt*0.8+i*2.1;a.position.set(Math.cos(an)*5.5,-3.2+Math.sin(an*1.3)*0.6,1+Math.sin(an)*2);});
    animEyes(eye3,rt);updParts(S.parts,t);setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: PERIODIC TABLE (80–108)
   ============================================================ */
const PTE=['H','He','Li','Be','B','C','N','O','F','Ne','Na','Mg','Al','Si','P','S','Cl','Ar','K','Ca','Sc','Ti','V','Cr','Mn','Fe','Co','Ni','Cu','Zn','Ga','Ge','As','Se','Br','Kr'];
function ptPos(i){const n=i+1;if(n===1)return[1,1];if(n===2)return[18,1];if(n<=4)return[n-2,2];if(n<=10)return[n+8,2];if(n<=12)return[n-10,3];if(n<=18)return[n,3];return[n-18,4];}
function buildPTable(){
  const S=mkScene('#efe6ff','#dff3ff',0xe8ecff,'#c8c0e8');const s=S.scene;const O=80;
  floorDisc(s,'#e6dcff',-6.6);
  const tiles=[];const tc=(g,n)=>n===1?'#ffffff':g===1?'#ff9e9e':g===2?'#ffcf8a':g<=12?'#b9c8ff':g===17?'#fff3a8':g===18?'#d6b8ff':'#9fe8c0';
  PTE.forEach((sy,i)=>{const [gp,pr]=ptPos(i);const g=new THREE.Group();g.position.set((gp-9.5)*1.9,(2.6-pr)*2.2+1,0);const mat=flashMat(tc(gp,i+1));
    const b=new THREE.Mesh(G.box,mat);b.scale.set(1.75,2.0,0.4);g.add(b);const l=letterSprite(sy,'#16351f',0.8,'rgba(255,255,255,.9)');l.position.set(0,-0.12,0.26);g.add(l);
    const n=letterSprite(String(i+1),'#16351f',0.42,'rgba(255,255,255,.9)');n.position.set(0,0.62,0.26);g.add(n);s.add(g);tiles.push({g,mat,gp,pr,sy});});
  // big carbon tile
  const big=new THREE.Group();big.position.set(0,1,6);s.add(big);const bm=new THREE.Mesh(G.box,toon('#9fe8c0'));bm.scale.set(4.6,5.4,0.6);big.add(bm);
  const fr=new THREE.Mesh(G.box,toon('#1d6b2c'));fr.scale.set(4.9,5.7,0.4);fr.position.z=-0.15;big.add(fr);
  const tN=letterSprite('6','#16351f',1.0,'rgba(255,255,255,.9)');tN.position.set(0,1.8,0.4);big.add(tN);
  const tS=letterSprite('C','#16351f',2.1,'rgba(255,255,255,.9)');tS.position.set(0,0.2,0.4);big.add(tS);
  const tW=letterSprite('Carbon','#16351f',0.6,'rgba(255,255,255,.9)');tW.position.set(0,-1.3,0.4);big.add(tW);
  const tM=letterSprite('12.01','#16351f',0.75,'rgba(255,255,255,.9)');tM.position.set(0,-2.1,0.4);big.add(tM);
  [[80.4,'whoosh'],[81.4,'pop'],[86.2,'ding'],[92.2,'ding'],[98.2,'bling'],[103.2,'bling']].forEach(([a,b])=>evG(a,b));
  S.labels=[
    ['THE PERIODIC TABLE',V3(0,6.6,0),80.6,86,'#6a2cff','huge'],
    ['ATOMIC NUMBER = # protons',V3(3.4,3.2,6.4),86.2,98,'#ff4d5e','big hot'],
    ['element symbol',V3(-3.6,1.6,6.4),87,98,'#2fa34a','big'],
    ['ATOMIC MASS = protons + neutrons',V3(3.6,-1.3,6.4),92.2,98,'#2f8fff','big hot'],
    ['GROUP 1 ↓ same # valence e⁻',V3((1-9.5)*1.9,6.4,0.4),98.4,103,'#d6336c','big hot'],
    ['PERIOD 2 → same # of shells',V3(0,(2.6-2)*2.2+2.6,0.4),103.4,108,'#2f6fd0','big hot']
  ];
  const cam=[K(80,[0,1,32],[0,0.6,0]),K(85.6,[0,1,30],[0,0.6,0]),K(86.6,[0,1.2,21.5],[0,1,6]),K(97.4,[0,1.2,21],[0,1,6]),K(98.6,[-4,1.6,28],[-4,0.6,0]),K(102.6,[-4,1.6,27],[-4,0.6,0]),K(103.6,[0,1.6,28],[0,0.6,0]),K(108,[0,1.6,27],[0,0.6,0])];
  S.update=(t,rt)=>{
    tiles.forEach((T,i)=>{const k=easeOutBack(seg(t,80.3+i*0.025,80.8+i*0.025));T.g.visible=k>0.01;T.g.scale.setScalar(Math.max(0.001,k));
      let gl=0;if(t>98.2&&t<103&&T.gp===1)gl=0.45+0.2*Math.sin(rt*5);if(t>103.2&&T.pr===2)gl=0.45+0.2*Math.sin(rt*5);if(T.sy==='C'&&t>81&&t<98)gl=0.5;setGlow(T.mat,gl,[1,0.85,0.4]);
      T.g.position.z=(gl>0.3?0.5:0);});
    const kb=popScale(t,81.2,98,0.45,0.4);big.visible=kb>0.01;big.scale.setScalar(Math.max(0.001,kb));big.rotation.y=Math.sin(rt*0.8)*0.12;
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: BOHR + LEWIS (108–160)
   ============================================================ */
function buildBohr(){
  const S=mkScene('#13234a','#2c3f7a',0x1e2f5a,'#3a4a8a');const s=S.scene;const O=108;
  const stars=[];for(let i=0;i<90;i++)stars.push(M4(rr(-40,40),rr(-20,24),rr(-30,-10),0.08,0.08,0.08));s.add(instanced(G.box,basic('#ffffff'),stars));
  const Li=bohrAtom('Li',3,4,[2,1],{r0:1.9,dr:1.6,ringCol:'#9fb6ff'});Li.scale.setScalar(1.3);s.add(Li);
  const cap=new THREE.Group();cap.position.set(11,0,0);s.add(cap);const capR=[1.2,2.4,3.6],capN=[2,8,18];const capE=[];
  capR.forEach((R,i)=>{cap.add(new THREE.Mesh(new THREE.TorusGeometry(R,0.04,6,72),basic(['#7fe7ff','#b48cff','#ffb0cc'][i])));for(let k=0;k<capN[i];k++){const e=ball(0.13,null,basic('#30e6ff'));cap.add(e);capE.push({e,R,a:k/capN[i]*Math.PI*2,i});}});
  cap.add(ball(0.45,'#ff4d5e'));
  const lw=[['Li',1],['H',1],['C',4],['N',5],['O',6],['Cl',7]].map(([sy,n],i)=>{const g=lewis(sy,n,{h:1.2,col:'#ffffff',dot:'#5ff3ff'});g.children[0].material=letterSprite(sy,'#ffffff',1.2,'rgba(0,0,0,.6)').material;g.position.set(-10+i*4,-5.2,1);s.add(g);return g;});
  const LiL=lewis('Li',1,{h:2.2,d:1.6,dot:'#5ff3ff'});LiL.children[0].material=letterSprite('Li','#ffffff',2.2,'rgba(0,0,0,.6)').material;LiL.children[0].scale.multiplyScalar(1);s.add(LiL);
  [[108.4,'zap'],[114.2,'blip'],[120.2,'ding'],[126.2,'ding'],[131.2,'bling'],[137,'whoosh'],[142.2,'pop'],[148.2,'boop'],[154.2,'fanfare']].forEach(([a,b])=>evG(a,b));
  const shellLab=(i)=>()=>V3(0,(1.9+i*1.6)*1.3+0.4,0.5);
  S.labels=[
    ['BOHR MODEL: LITHIUM ⚛️',V3(0,7.4,0),108.6,126,'#ffd23f','huge'],
    ['nucleus',V3(0,-1.3,1.2),114.2,126,'#ff4d5e','big'],['proton (+)',V3(-1.6,0.6,1.2),114.6,120,'#ff4d5e'],['neutron',V3(1.6,0.7,1.2),115,120,'#a9b3c4'],
    ['1st shell: 2 e⁻',shellLab(0),120.2,131,'#7fe7ff','big'],['2nd shell = VALENCE: 1 e⁻',shellLab(1),126.2,136,'#ffd23f','big hot'],
    ['1st: 2',V3(11,1.7,0.5),120.6,136,'#7fe7ff'],['2nd: 8',V3(11,2.9,0.5),121.2,136,'#b48cff'],['3rd: 18',V3(11,4.1,0.5),121.8,136,'#ffb0cc'],
    ['LEWIS DOT MODEL',V3(0,4.4,0),137,154,'#5ff3ff','huge'],['valence electrons only!',V3(0,-2.6,0),142.2,148,'#5ff3ff','big'],
    ['incomplete valence shells → BOND! 🔗',V3(0,-2.2,1),148.4,160,'#ff6fae','big hot']
  ];
  const cam=[K(108,[0,1,26],[0,0.5,0]),K(113.6,[0,0.6,17],[0,0.5,0]),K(119.6,[0,0.6,16],[0,0.5,0]),K(121,[5.5,0.8,24],[5.5,0.5,0]),K(130.6,[5.5,0.8,23],[5.5,0.5,0]),K(131.6,[0,0.6,17],[0,0.5,0]),K(136,[0,0.6,17],[0,0.5,0]),K(137.4,[0,0,15],[0,0,0]),K(147.6,[0,-0.6,16],[0,-0.8,0]),K(149,[0,-1,22],[0,-1.6,0]),K(160,[0,-1,21],[0,-1.6,0])];
  S.update=(t,rt)=>{
    const kL=popScale(t,108.3,137.4,0.45,0.6);Li.visible=kL>0.01;Li.scale.setScalar(Math.max(0.001,kL*1.3));Li.userData.spin(rt,1.2);Li.rotation.y=Math.sin(rt*0.4)*0.25;
    Li.userData.rings.forEach((r,i)=>{r.material.color.set(t>131&&i===1?'#ffd23f':'#9fb6ff');});
    Li.userData.els.forEach(E=>{if(E.val&&t>126&&t<136)E.e.scale.setScalar(1.3+0.3*Math.sin(rt*8));else E.e.scale.setScalar(1);});
    popVis(cap,t,120.4,131);capE.forEach(E=>{const a=E.a+rt*(0.8/(E.i+1));E.e.position.set(Math.cos(a)*E.R,Math.sin(a)*E.R,0);});
    const kl=popScale(t,137,160,0.5,0.3);LiL.visible=kl>0.01;LiL.scale.setScalar(Math.max(0.001,kl));LiL.position.y=t>148?lerp(0,1.6,sm(seg(t,148,149.5))):0;
    LiL.userData.dots.forEach(d=>d.scale.setScalar(0.13*(1+0.35*Math.sin(rt*6))));
    lw.forEach((g,i)=>{popVis(g,t,148.4+i*0.3,160);g.position.y=-5.2+(t>154?Math.abs(Math.sin(rt*4+i))*0.4:0);});
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: BONDS (160–266): electronegativity, covalent, polar, ionic
   ============================================================ */
function sharedPair(){const g=new THREE.Group();[-0.16,0.16].forEach(y=>{const e=new THREE.Group();e.add(ball(0.12,null,basic('#30e6ff')));e.add(glow('#5ff3ff',0.6,0.9));e.position.y=y;g.add(e);});return g;}
function buildBonds(){
  const S=mkScene('#fff3e0','#e8f0ff',0xf4f0f0,'#e0c8b0');const s=S.scene;const O=160;
  floorDisc(s,'#ffe9cf',-6.6,140,50);
  // electronegativity bars (period 2)
  const EN=[['Li',1.0],['Be',1.6],['B',2.0],['C',2.6],['N',3.0],['O',3.4],['F',4.0]];
  const bars=EN.map(([sy,v],i)=>{const g=new THREE.Group();g.position.set(-9+i*3,-6.3,0);s.add(g);const h=v*2.2;const c=new THREE.Color().setHSL(0.6-i*0.1,0.75,0.6);
    const b=new THREE.Mesh(G.box,toon('#'+c.getHexString()));b.scale.set(1.8,h,1.8);b.position.y=h/2;g.add(b);const a=atom(sy,0.75);a.position.y=h+0.8;g.add(a);g.userData.h=h;return g;});
  const enArrow=arrow3(V3(-10,4.6,0),V3(10,4.6,0),0.14,'#ff6fae');s.add(enArrow);
  // covalent row
  const CX=34;const mols=[];
  const mk=(sym,r,n,x,d)=>{const g=new THREE.Group();g.position.set(x,0,0);s.add(g);const a=atom(sym,r),b=atom(sym,r);a.position.x=-d/2;b.position.x=d/2;g.add(a,b);bond(g,a.position,b.position,0.09,'#ffffff',n);
    for(let i=0;i<n;i++){const p=sharedPair();p.position.set(0,(i-(n-1)/2)*0.55,0.75);p.rotation.z=Math.PI/2;g.add(p);}mols.push(g);return g;};
  mk('H',0.75,1,CX-8,1.5);mk('O',1.05,2,CX,2.0);mk('N',1.0,3,CX+8,1.9);
  // nonpolar vs polar
  const PX=70;const o2=new THREE.Group();o2.position.set(PX-6,0,0);s.add(o2);const oa=atom('O',1.05),ob=atom('O',1.05);oa.position.x=-1;ob.position.x=1;o2.add(oa,ob);bond(o2,oa.position,ob.position,0.09,'#ffffff',2);
  const cl1=glow('#7fd8ff',4.6,0.5);cl1.position.z=-0.4;o2.add(cl1);
  const hw=waterMol({s:2.0});hw.position.set(PX+5,0.6,0);s.add(hw);const cl2=glow('#ff7aa8',3.4,0.55);s.add(cl2);
  const ep=hw.userData.Hs.map(H=>{const p=sharedPair();hw.add(p);return {p,H};});
  const tags=[chargeTag('δ−','#d6336c',0.9),chargeTag('δ+','#1f5fbf',0.8),chargeTag('δ+','#1f5fbf',0.8)];tags.forEach(g=>s.add(g));
  // ionic
  const IX=104;const Na=bohrAtom('Na',11,12,[2,8,1],{r0:1.25,dr:0.8});Na.position.set(IX-4.6,0,0);s.add(Na);
  const Cl=bohrAtom('Cl',17,18,[2,8,7],{r0:1.25,dr:0.8});Cl.position.set(IX+4.6,0,0);s.add(Cl);
  const vE=Na.userData.els[Na.userData.els.length-1];const flyE=vE.e;
  const lat=new THREE.Group();lat.position.set(IX+16,0,0);s.add(lat);for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++){const isNa=(i+j+k)%2===0;const b=ball(isNa?0.42:0.6,isNa?CPK.Na:CPK.Cl);b.position.set((i-1)*1.3,(j-1)*1.3,(k-1)*1.3);lat.add(b);}
  [[160.4,'pop'],[166.4,'boop'],[172.4,'bling'],[186.6,'pop'],[192.2,'ding'],[198.2,'ding'],[204.2,'ding'],[211,'boop'],[222.4,'whoosh'],[229.2,'bling'],[239,'pop'],[245,'zap'],[250.4,'ding'],[256.4,'boing'],[261.4,'fanfare']].forEach(([a,b])=>evG(a,b));
  S.labels=[
    ['CHEMICAL BONDS 🔗',V3(0,8.4,0),160.6,166,'#ff6fae','huge'],
    ['ELECTRONEGATIVITY increases →',V3(0,5.6,0),166.4,186,'#ff6fae','big hot'],
    ['decreases going down a column ↓',V3(0,-8,2),172.4,179,'#6a2cff','big'],
    ['strongest pull!',()=>V3(9,-6.3+bars[6].userData.h+2.2,0),179.2,186,'#2fa34a','big'],
    ['COVALENT = sharing',V3(CX,4.2,0),186.8,210,'#2fa36b','huge'],
    ['SINGLE · H–H',V3(CX-8,-2.4,0),192.2,210,'#6b7c93','big'],['DOUBLE · O=O',V3(CX,-2.6,0),198.2,210,'#2f8fff','big'],['TRIPLE · N≡N',V3(CX+8,-2.6,0),204.2,210,'#8a4dff','big'],
    ['shared pair',V3(CX-8,1.5,0.8),193,198,'#14a8c8'],
    ['NONPOLAR: shared equally',V3(PX-6,2.9,0),211,238,'#6b7c93','big hot'],
    ['POLAR: shared unequally',V3(PX+5,3.9,0),216.2,238,'#d6336c','big hot'],
    ['e⁻ pulled toward O',V3(PX+5,-2.4,1),222.4,229,'#d6336c','big'],
    ['IONIC = transfer',V3(IX,5.6,0),239,266,'#8a4dff','huge'],
    ['1 valence e⁻',V3(IX-4.6,-4.4,0),244.2,250,'#9b6bff','big'],['7 valence e⁻',V3(IX+4.6,-4.4,0),244.4,250,'#2fa34a','big'],
    ['Na⁺ CATION',()=>Na.position.clone().add(V3(0,-3.8,0)),250.4,266,'#9b6bff','big hot'],['Cl⁻ ANION',()=>Cl.position.clone().add(V3(0,-4.4,0)),250.8,266,'#2fa34a','big hot'],
    ['attraction = IONIC BOND',V3(IX,3.8,0),256.4,261,'#ff6fae','big'],['NaCl crystal (salt)',V3(IX+16,2.9,0),261.4,266,'#8a4dff','big']
  ];
  const cam=[K(160,[0,1.5,26],[0,-0.5,0]),K(165.6,[0,1.2,24],[0,-0.6,0]),K(179,[0,1.2,23],[0,-0.6,0]),K(180.6,[5,1,17],[5,-1,0]),K(186,[5,1,17],[5,-1,0]),
    K(187.4,[CX,1,22],[CX,0,0]),K(191.6,[CX,1,21],[CX,0,0]),K(192.6,[CX-8,0.5,11],[CX-8,0,0]),K(197.6,[CX-8,0.5,11],[CX-8,0,0]),K(198.6,[CX,0.5,12],[CX,0,0]),K(203.6,[CX,0.5,12],[CX,0,0]),K(204.6,[CX+8,0.5,12],[CX+8,0,0]),K(209,[CX+8,0.5,12],[CX+8,0,0]),
    K(211,[PX-6,0.8,13],[PX-6,0,0]),K(215.6,[PX-6,0.8,12.5],[PX-6,0,0]),K(216.8,[PX+5,0.8,14],[PX+5,0.2,0]),K(237,[PX+5,0.8,13.5],[PX+5,0.2,0]),
    K(239,[IX,0.8,19],[IX,0,0]),K(260,[IX,0.8,17.5],[IX,0,0]),K(261.6,[IX+8,1.5,28],[IX+8,0,0]),K(266,[IX+8,1.5,27],[IX+8,0,0])];
  const tmp=V3(0,0,0),tmp2=V3(0,0,0);
  S.update=(t,rt)=>{
    bars.forEach((g,i)=>{const k=easeOutBack(seg(t,160.4+i*0.25,161+i*0.25));g.scale.set(1,Math.max(0.001,k),1);g.visible=t<187;});
    enArrow.visible=t>166.4&&t<187;
    mols.forEach((g,i)=>{popVis(g,t,186.6+i*0.3,211);g.rotation.y=Math.sin(rt*0.7+i)*0.3;});
    popVis(o2,t,210.8,239);o2.rotation.y=Math.sin(rt*0.6)*0.25;
    const kh=popVis(hw,t,216,239,1);const pull=sm(seg(t,222.4,228));
    ep.forEach(({p,H})=>{p.position.copy(H.position).multiplyScalar(lerp(0.5,0.22,pull));p.position.z=0.6;p.rotation.z=Math.atan2(H.position.y,H.position.x)+Math.PI/2;});
    hw.updateMatrixWorld(true);cl2.visible=kh>0.1;cl2.position.set(PX+5,0.6+lerp(-0.6,0.4,pull),-0.4);cl2.scale.setScalar(lerp(3.6,2.6,pull));cl2.material.color.set(pull>0.5?'#ff7aa8':'#9fd8ff');
    tags.forEach((g,i)=>{const k=popScale(t,229.2+i*0.3,239,0.35,0.3);g.visible=k>0.01;if(!g.visible)return;g.scale.set(g.scale.y/g.scale.y*0.9*k*(g.material.userData.aspect||1.4),0.9*k,1);
      if(i===0)g.position.set(PX+5,0.6+1.6,0.9);else{hw.userData.Hs[i-1].getWorldPosition(tmp);g.position.copy(tmp).add(V3((i===1?-1:1)*0.9,-0.6,0.9));}});
    const kI=popScale(t,238.8,266,0.45,0.3);[Na,Cl].forEach(a=>{a.visible=kI>0.01;a.scale.setScalar(Math.max(0.001,kI));});
    Na.userData.spin(rt,0.8);Cl.userData.spin(rt,0.8);
    const fk=sm(seg(t,245,248.6));const att=sm(seg(t,256.4,259.4));
    Na.position.x=IX-4.6+att*1.3;Cl.position.x=IX+4.6-att*1.3;
    if(t>245){Na.updateMatrixWorld(true);Cl.updateMatrixWorld(true);const a=rt*0.3+0.2;const tg=Cl.localToWorld(V3(Math.cos(a)*2.85,Math.sin(a)*2.85,0));Na.worldToLocal(tg);
      if(fk<1){const st=flyE.position.clone();flyE.position.lerpVectors(st,tg,fk);flyE.position.z+=Math.sin(Math.PI*fk)*2;}else flyE.position.copy(tg);}
    Na.userData.rings[2].visible=t<249;
    const kl=popVis(lat,t,261.4,266);lat.rotation.set(rt*0.3,rt*0.5,0);
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: HYDROGEN BONDS (266–340): two molecules, network, polarity
   ============================================================ */
function buildHBond(){
  const S=mkScene('#fff8d6','#dff6ff',0xf4f6e8,'#d8e0a0');const s=S.scene;const O=266;
  floorDisc(s,'#fff0b8',-7,160,40);
  const A=waterMol({s:2,charges:true,flash:true}),B=waterMol({s:2,charges:true,flash:true});A.rotation.z=0.66;B.rotation.z=Math.PI/2;s.add(A,B);
  const hb=hBondDash(9,'#ffb703');s.add(hb);
  // network
  const NX=34,net=[];for(let i=0;i<18;i++){const m=waterMol({s:0.85});m.position.set(NX+rr(-6,6),rr(-3.2,3.6),rr(-3,3));m.rotation.set(rr(0,6),rr(0,6),rr(0,6));s.add(m);net.push({m,b:m.position.clone(),r:V3(rr(-0.5,0.5),rr(-0.5,0.5),rr(-0.5,0.5)),ph:rr(0,6)});}
  const dashes=[];for(let i=0;i<36;i++){const d=hBondDash(6,'#ffb703');s.add(d);dashes.push(d);}
  // polarity magnet
  const PX=70;const P=waterMol({s:2.6,charges:true,cloud:true});P.position.set(PX,0.4,0);s.add(P);
  const neg=glow('#ff5a8a',3.6,0.55),pos=glow('#5a9aff',4.6,0.5);s.add(neg,pos);
  [[266.6,'pop'],[278.2,'boing'],[281.4,'bling'],[284.4,'ding'],[295,'pop'],[306.2,'blip'],[318.8,'zap'],[330.2,'boop']].forEach(([a,b])=>evG(a,b));
  const tmp=V3(0,0,0),tmp2=V3(0,0,0);
  const mid=()=>{A.userData.Hs[1].getWorldPosition(tmp);B.userData.O.getWorldPosition(tmp2);return tmp.clone().lerp(tmp2,0.5).add(V3(0,0.8,0));};
  S.labels=[
    ['HYDROGEN BOND 💛',V3(0,5.6,0),266.8,289,'#e0a000','huge'],
    ['H bonded to O, N or F',V3(-3,-3.4,0.5),272.2,278,'#6b7c93','big'],
    ['δ+ H attracted to δ− O',mid,281.4,289,'#e0a000','big hot'],
    ['INTERMOLECULAR: between molecules',V3(0,-4.4,0.5),284.4,294,'#e0a000','big'],
    ['polar covalent bond (inside)',()=>{A.userData.Hs[0].getWorldPosition(tmp);return tmp.clone().add(V3(-0.6,-0.6,0.5));},289.2,294,'#d6336c','big'],
    ['hydrogen bond (between)',mid,289.6,294,'#e0a000','big hot'],
    ['form · break · re-form',V3(NX,6.2,0),306.2,318,'#e0a000','big hot'],
    ['more STRUCTURED than most liquids',V3(NX,-5,2),300.2,306,'#2f8fff','big'],
    ['POLAR MOLECULE',V3(PX,5.6,0),318.8,340,'#d6336c','huge'],
    ['δ− end',V3(PX,3.6,1),324.2,340,'#d6336c','big hot'],['δ+ ends',V3(PX,-3.4,1),324.6,340,'#1f5fbf','big hot']
  ];
  const cam=[K(266,[0,0.5,20],[0,0,0]),K(271.6,[0,0.5,18],[0,0,0]),K(284,[0.8,0.4,13],[0.8,0,0]),K(294,[0.8,0.4,13.5],[0.8,0,0]),K(295.4,[NX,1,22],[NX,0.2,0]),K(305.6,[NX-2,1.5,18],[NX,0.2,0]),K(317,[NX+2,1,17],[NX,0.2,0]),K(319,[PX,0.5,15],[PX,0.3,0]),K(340,[PX,0.5,14],[PX,0.3,0])];
  S.update=(t,rt)=>{
    const near=sm(seg(t,278.2,281.4));const on=t<295;A.visible=B.visible=on;
    A.position.set(-2.6,0.6+Math.sin(rt*1.2)*0.08,0);B.position.set(lerp(7.4,3.2,near),0.6+0.3+Math.sin(rt*1.1+1)*0.08,0);
    const fl=t>281&&t<289.5?0.25+0.2*Math.sin(rt*6):0;setGlow(A.userData.mat,fl,[1,0.8,0.3]);setGlow(B.userData.mat,fl,[1,0.8,0.3]);
    A.updateMatrixWorld(true);B.updateMatrixWorld(true);A.userData.Hs[1].getWorldPosition(tmp);B.userData.O.getWorldPosition(tmp2);
    const kd=on?sm(seg(t,281,282)):0;hb.visible=kd>0.01;if(hb.visible){const end=tmp.clone().lerp(tmp2,0.78*kd/1);setDash(hb,tmp,end,0.09);}
    // network
    const nv=t>294.4&&t<319;net.forEach((o,i)=>{o.m.visible=nv;if(!nv)return;o.m.position.set(o.b.x+Math.sin(rt*0.9+o.ph)*0.5,o.b.y+Math.cos(rt*0.8+o.ph)*0.4,o.b.z+Math.sin(rt*0.7+o.ph*2)*0.4);
      o.m.rotation.set(o.m.rotation.x+o.r.x*0.01,o.m.rotation.y+o.r.y*0.01,o.m.rotation.z+o.r.z*0.01);o.m.updateMatrixWorld(true);});
    let di=0;if(nv){const Hp=V3(0,0,0),Op=V3(0,0,0);net.forEach((a,i)=>a.m.userData.Hs.forEach(H=>{if(di>=dashes.length)return;H.getWorldPosition(Hp);let best=null,bd=2.6;
      net.forEach((b,j)=>{if(i===j)return;b.m.userData.O.getWorldPosition(Op);const d=Hp.distanceTo(Op);if(d<bd){bd=d;best=Op.clone();}});
      if(best){const d=dashes[di++];d.visible=true;setDash(d,Hp,Hp.clone().lerp(best,0.72),0.06);}}));}
    for(;di<dashes.length;di++)dashes[di].visible=false;
    const kp=popVis(P,t,318.6,340);P.rotation.y=Math.sin(rt*0.7)*0.4;neg.visible=pos.visible=t>324&&kp>0.1;neg.position.set(PX,2.2,-0.6);pos.position.set(PX,-1.8,-0.6);
    neg.material.opacity=0.45+0.15*Math.sin(rt*4);pos.material.opacity=0.4+0.15*Math.sin(rt*4+2);
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: PLANT WATER (340–412): surface tension, xylem cohesion/adhesion, capillary tubes
   ============================================================ */
function buildPlant(){
  const S=mkScene('#d9f7ff','#effbe6',0xe6f8ee,'#a8d890');const s=S.scene;const O=340;
  floorDisc(s,'#c9efb0',-7,160,10);
  // surface tension pond
  const SX=-18;const surf=new THREE.Mesh(G.box,toon('#59b9ff',{transparent:true,opacity:0.8}));surf.scale.set(14,3,9);surf.position.set(SX,-5.4,0);s.add(surf);
  const skin=new THREE.Mesh(new THREE.PlaneGeometry(14,9,1,1),toon('#bfe9ff',{transparent:true,opacity:0.55,side:THREE.DoubleSide}));skin.rotation.x=-Math.PI/2;skin.position.set(SX,-3.88,0);s.add(skin);
  const bug=strider();bug.position.set(SX,-3.85,0);bug.scale.setScalar(1.3);s.add(bug);
  const dimples=bug.userData.feet.map(f=>{const d=new THREE.Mesh(new THREE.CircleGeometry(0.45,20),basic('#7cc8ff',{transparent:true,opacity:0.8}));d.rotation.x=-Math.PI/2;s.add(d);return {d,f};});
  const row=[];for(let i=0;i<7;i++){const m=waterMol({s:0.6});m.position.set(SX-5.4+i*1.8,-4.6,3.2);m.rotation.z=i%2?0.5:-0.5;s.add(m);row.push(m);}
  const rowD=[];for(let i=0;i<6;i++){const d=hBondDash(5);s.add(d);rowD.push(d);}
  // xylem tube
  const XR=1.9,XH=16;const tube=new THREE.Mesh(new THREE.CylinderGeometry(XR,XR,XH,40,1,true),toon('#7ccf6a',{transparent:true,opacity:0.28,side:THREE.DoubleSide,depthWrite:false}));tube.position.y=1;s.add(tube);
  const hel=[];for(let i=0;i<=160;i++){const a=i/160*Math.PI*2*9;hel.push(V3(Math.cos(a)*XR,-7+i/160*XH,Math.sin(a)*XR));}s.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hel),400,0.1,6),toon('#3d9a3d')));
  const leaf=lobe(0,10.6,0,4.2,0.5,2.6,'#4cc94c');leaf.rotation.z=0.25;s.add(leaf);
  const col=[];for(let i=0;i<14;i++){const m=waterMol({s:0.62});s.add(m);col.push({m,y0:-6.5+i*1.12,x:(i%3-1)*0.75,ph:i*1.3});}
  const cohD=[];for(let i=0;i<13;i++){const d=hBondDash(5);s.add(d);cohD.push(d);}
  const adhD=[];for(let i=0;i<14;i++){const d=hBondDash(5,'#16a58c');s.add(d);adhD.push(d);}
  // capillary tubes
  const CX=20;const dish=new THREE.Mesh(new THREE.CylinderGeometry(5,5,1.4,40),toon('#59b9ff',{transparent:true,opacity:0.7}));dish.position.set(CX,-6.1,0);s.add(dish);
  const caps=[[0.32,CX-2.6,7],[0.6,CX,4.2],[1.0,CX+2.8,2.1]].map(([r,x,h])=>{const gl=new THREE.Mesh(new THREE.CylinderGeometry(r+0.08,r+0.08,11,24,1,true),toon('#ffffff',{transparent:true,opacity:0.35,side:THREE.DoubleSide,depthWrite:false}));gl.position.set(x,-1,0);s.add(gl);
    const w=new THREE.Mesh(G.cyl,toon('#2f8fff'));s.add(w);return {r,x,h,w};});
  [[341,'pop'],[346.2,'blip'],[352.4,'boing'],[359.2,'whoosh'],[367,'pop'],[372.4,'bling'],[389,'pop'],[394.4,'whoosh'],[400.2,'ding']].forEach(([a,b])=>evG(a,b));
  const tmp=V3(0,0,0),tmp2=V3(0,0,0);
  S.labels=[
    ['COHESION: water ↔ water',V3(SX,1.8,0),340.8,352,'#2f8fff','huge'],
    ['hydrogen bonds hold H₂O together',V3(SX,-6.4,4.4),346.2,352,'#e0a000','big'],
    ['SURFACE TENSION 🐜',V3(SX,-0.4,0),352.4,359,'#2f8fff','big hot'],
    ['XYLEM 🌿',V3(0,11.8,0),359.2,412,'#2fa34a','huge'],['cohesion pulls water UP',V3(-3.4,2,1),359.4,366,'#2f8fff','big'],
    ['ADHESION: water ↔ wall',V3(0,-3.2,2.4),366.8,388,'#16a58c','big hot'],['xylem wall',V3(XR+1.6,4,0),367.4,388,'#3d9a3d','big'],['gravity ↓',V3(-XR-2,-4.6,0),378.2,388,'#6b7c93','big'],
    ['CAPILLARY ACTION',V3(CX,7.2,0),388.8,412,'#5a7dff','huge'],['adhesion > cohesion',V3(CX,-3.4,3),394.4,412,'#16a58c','big hot'],['narrow tube = higher',V3(CX-2.6,-2.6+7.4,0.6),400.2,412,'#5a7dff','big']
  ];
  const cam=[K(340,[SX,2,22],[SX,-3,0]),K(351.6,[SX,1,19],[SX,-3.6,0]),K(352.8,[SX+3,-1.6,12],[SX,-3.8,0]),K(358.6,[SX+3,-1.8,11],[SX,-3.8,0]),K(360.2,[0,2,27],[0,2,0]),K(366,[0,2,26],[0,2,0]),
    K(367.4,[2,0,15],[0,-0.5,0]),K(377.6,[2,0.5,14],[0,0,0]),K(378.6,[0,1.5,24],[0,1.5,0]),K(388,[0,1.5,24],[0,1.5,0]),K(389.4,[CX,1,22],[CX,0.5,0]),K(399.6,[CX,1,21],[CX,0.5,0]),K(400.6,[CX-2,1,14],[CX-1.5,1,0]),K(412,[CX-2,1,14],[CX-1.5,1,0])];
  S.update=(t,rt)=>{
    bug.position.y=-3.85+Math.sin(rt*2)*0.05;bug.rotation.y=Math.sin(rt*0.5)*0.5;bug.updateMatrixWorld(true);
    dimples.forEach(({d,f})=>{tmp.copy(f);bug.localToWorld(tmp);d.position.set(tmp.x,-3.86,tmp.z);d.visible=t>352;});
    row.forEach((m,i)=>{m.position.y=-4.6+Math.sin(rt*2+i)*0.12;m.updateMatrixWorld(true);});
    rowD.forEach((d,i)=>{d.visible=t>346;if(!d.visible)return;row[i].userData.Hs[1].getWorldPosition(tmp);row[i+1].userData.O.getWorldPosition(tmp2);setDash(d,tmp,tmp.clone().lerp(tmp2,0.8),0.06);});
    const up=t>359?(t-359)*0.45:0;
    col.forEach((c,i)=>{let y=c.y0+up;y=((y+6.5)%(14*1.12))-6.5;c.m.position.set(c.x+Math.sin(rt+c.ph)*0.15,y,Math.cos(rt*0.8+c.ph)*0.3);c.m.rotation.set(0,rt*0.4+c.ph,Math.sin(rt+c.ph)*0.6);c.m.updateMatrixWorld(true);});
    const sorted=col.slice().sort((a,b)=>a.m.position.y-b.m.position.y);
    cohD.forEach((d,i)=>{d.visible=t>346&&t<412;if(!d.visible)return;const a=sorted[i],b=sorted[i+1];if(b.m.position.y-a.m.position.y>2){d.visible=false;return;}a.m.userData.Hs[0].getWorldPosition(tmp);b.m.userData.O.getWorldPosition(tmp2);setDash(d,tmp,tmp.clone().lerp(tmp2,0.8),0.06);});
    adhD.forEach((d,i)=>{d.visible=t>367;if(!d.visible)return;const c=col[i];c.m.userData.O.getWorldPosition(tmp);const a=Math.atan2(tmp.z,tmp.x);tmp2.set(Math.cos(a)*XR,tmp.y,Math.sin(a)*XR);setDash(d,tmp,tmp2,0.06);});
    caps.forEach(c=>{const k=sm(seg(t,394.2,400));const top=-5.4+lerp(0.6,c.h,k);c.w.scale.set(c.r,top+5.6,c.r);c.w.position.set(c.x,(top-5.6)/2,0);});
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: HEAT (412–464): specific heat day/night, evaporative cooling
   ============================================================ */
function buildHeat(){
  const S={parts:[],labels:[]};const s=new THREE.Scene();S.scene=s;const O=412;s.background=new THREE.Color('#9fdcff');addLights(s,'#ffffff','#a8c890',0.95,0.8);
  const DAY=new THREE.Color('#9fdcff'),NIGHT=new THREE.Color('#1c2550');
  const land=new THREE.Mesh(G.box,toon('#8bc34a'));land.scale.set(16,3,14);land.position.set(-9,-6,0);s.add(land);
  const lake=new THREE.Mesh(G.box,toon('#2f8fff',{transparent:true,opacity:0.72}));lake.scale.set(16,3,14);lake.position.set(7.4,-6.4,0);s.add(lake);
  const bed=new THREE.Mesh(G.box,toon('#c9a26b'));bed.scale.set(16,0.6,14);bed.position.set(7.4,-8,0);s.add(bed);
  const sun=new THREE.Group();sun.add(ball(1.4,null,basic('#ffd23f')));sun.add(glow('#ffe066',6,0.8));s.add(sun);
  const moon=new THREE.Group();moon.add(ball(1.0,null,basic('#f4f4ff')));moon.add(glow('#c8d0ff',4,0.6));s.add(moon);
  const thL=thermometer(5);thL.position.set(-9,-3.8,2);s.add(thL);const thW=thermometer(5);thW.position.set(7.4,-3.8,2);s.add(thW);
  const fishes=[0,1,2].map(i=>{const f=fish(['#ff8a3d','#ffd23f','#ff6fae'][i]);f.scale.setScalar(0.8);s.add(f);return f;});
  // bond break/form demo
  const da=waterMol({s:0.9}),db=waterMol({s:0.9});da.rotation.z=0.66;db.rotation.z=Math.PI/2;s.add(da,db);const dd=hBondDash(6);s.add(dd);
  const heat=[0,1,2].map(()=>{const h=heatSquiggle();h.scale.setScalar(2);s.add(h);return h;});
  // evaporation
  const EX=40;const pool=new THREE.Mesh(G.box,toon('#2f8fff',{transparent:true,opacity:0.8}));pool.scale.set(16,4,8);pool.position.set(EX,-6,0);s.add(pool);
  const ev=[];for(let i=0;i<26;i++){const m=waterMol({s:0.6,flash:true});s.add(m);ev.push({m,x:EX+rr(-7,7),z:rr(-3,3),ph:rr(0,6),fast:i%4===0,t0:446+(i%13)*0.9});}
  const thE=thermometer(5);thE.position.set(EX+9.6,-4,0);s.add(thE);
  const leaf=lobe(EX-10,-1,0,2.6,0.25,1.4,'#4cc94c');leaf.rotation.z=-0.3;s.add(leaf);
  [[412.8,'ding'],[418.4,'zap'],[421.2,'bling'],[424.2,'whoosh'],[430.2,'boop'],[435.2,'ding'],[441,'pop'],[446.4,'whoosh'],[452.2,'pew']].forEach(([a,b])=>evG(a,b));
  const tmp=V3(0,0,0),tmp2=V3(0,0,0);
  S.labels=[
    ['HIGH SPECIFIC HEAT 🌡️',V3(0,7.4,0),412.8,424,'#ff7a2f','huge'],
    ['break: ABSORBS heat',V3(0,4.6,4),418.4,421.2,'#ff7a2f','big hot'],['form: RELEASES heat',V3(0,4.6,4),421.2,424,'#2fa36b','big hot'],
    ['land: big swings',V3(-9,2.2,2),424.4,440,'#8a5a2b','big'],['lake: steady',V3(7.4,2.2,2),424.8,440,'#2f8fff','big hot'],
    ['ocean life stays comfy 🐟',V3(7.4,-3.2,7.4),430.2,435,'#2f8fff','big'],
    ['EVAPORATIVE COOLING',V3(EX,6.4,0),440.8,464,'#ff6fae','huge'],
    ['fastest molecules escape as gas',V3(EX,2.8,2),446.4,452,'#ff7a2f','big'],['what stays is cooler ❄️',V3(EX,-2.6,4.4),448.6,458,'#2f8fff','big hot'],
    ['keeps leaves cool',V3(EX-10,0.8,0),452.4,458,'#2fa34a','big']
  ];
  const cam=[K(412,[0,2,30],[0,-1,0]),K(417.6,[0,2,28],[0,-1,0]),K(418.8,[0,4,13],[0,3.2,4]),K(423.6,[0,4,13],[0,3.2,4]),K(425,[-0.8,1.5,30],[-0.8,-1.5,0]),K(429.6,[-0.8,1.5,29],[-0.8,-1.5,0]),K(430.8,[7.4,-3.6,18],[7.4,-5.4,0]),K(434.6,[7.4,-3.6,17],[7.4,-5.4,0]),K(436,[-0.8,1.5,29],[-0.8,-1.5,0]),K(440,[-0.8,1.5,29],[-0.8,-1.5,0]),
    K(441.4,[EX,1.5,24],[EX,-1,0]),K(451.6,[EX,1.5,23],[EX,-1,0]),K(452.6,[EX-6,1,18],[EX-5,-1,0]),K(458,[EX-6,1,18],[EX-5,-1,0]),K(459.4,[EX,2,25],[EX,-1,0]),K(464,[EX,2,25],[EX,-1,0])];
  S.update=(t,rt)=>{
    const cyc=t<424?0.25:0.25+(t-424)/8;const ang=cyc*Math.PI*2;const sy=Math.sin(ang);
    sun.position.set(Math.cos(ang)*-16,4+sy*8,-14);moon.position.set(Math.cos(ang)*16,4-sy*8,-14);
    const day=t>440?1:clamp(sy*2+0.5,0,1);s.background.copy(NIGHT).lerp(DAY,day);
    thL.userData.set(0.5+0.4*Math.sin(ang));thW.userData.set(0.5+0.08*Math.sin(ang-0.6));
    fishes.forEach((f,i)=>{const a=rt*0.6+i*2.1;f.position.set(7.4+Math.cos(a)*5,-6.4+Math.sin(a*1.7)*0.6,Math.sin(a)*4);f.rotation.y=-a-Math.PI/2;f.visible=t<441;});
    const dv=t>418&&t<424.2;da.visible=db.visible=dv;
    if(dv){const brk=t<421.2;const sep=brk?sm(seg(t,418.6,420.4)):1-sm(seg(t,421.4,422.8));da.position.set(-1.6-sep*0.8,3,4);db.position.set(1.7+sep*0.8,3.2,4);da.updateMatrixWorld(true);db.updateMatrixWorld(true);
      da.userData.Hs[1].getWorldPosition(tmp);db.userData.O.getWorldPosition(tmp2);dd.visible=sep<0.4;if(dd.visible)setDash(dd,tmp,tmp.clone().lerp(tmp2,0.75),0.06);
      heat.forEach((h,i)=>{h.visible=true;const k=((rt*0.7+i/3)%1);h.position.set(-1+i*1,brk?6-k*2.6:3.6+k*2.6,4);h.material.color.set(brk?'#ff7a2a':'#ff9f1c');});}
    else{dd.visible=false;heat.forEach(h=>h.visible=false);}
    let left=0;ev.forEach((o,i)=>{const fly=o.fast&&t>o.t0;const k=fly?(t-o.t0)/3:0;o.m.visible=t>440.4&&(!fly||k<1);
      o.m.position.set(o.x+Math.sin(rt+o.ph)*0.2,-3.9+Math.sin(rt*3+o.ph)*0.15+k*9,o.z);o.m.rotation.set(rt*(o.fast?2:0.6)+o.ph,rt*0.5,0);
      setGlow(o.m.userData.mat,o.fast?0.6:(t>448?0.0:0.15),o.fast?[1,0.5,0.1]:[0.3,0.6,1]);if(fly&&k<1)left++;});
    thE.userData.set(lerp(0.7,0.35,sm(seg(t,446,458))));
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: ICE (464–490): liquid vs crystal, floating ice + fish
   ============================================================ */
function buildIce(){
  const S=mkScene('#7fc4f0','#d6efff',0xc0e2f8,'#a8d0e8');const s=S.scene;const O=464;
  floorDisc(s,'#bfe3f7',-7,160,20);
  const liq=[];for(let i=0;i<16;i++){const m=waterMol({s:0.62});m.position.set(-9+rr(-2.6,2.6),rr(-2.4,2.6),rr(-2,2));s.add(m);liq.push({m,b:m.position.clone(),ph:rr(0,6)});}
  // honeycomb ice (two layers)
  const ice=new THREE.Group();ice.position.set(8,0.2,0);s.add(ice);const a=1.9;const Os=[];
  const vtx=[];for(let q=-2;q<=2;q++)for(let r=-2;r<=1;r++){const cx=(q+r*0.5)*a*Math.sqrt(3),cy=r*a*1.5;for(let k=0;k<6;k++){const an=Math.PI/6+k*Math.PI/3;const p=V3(cx+Math.cos(an)*a,cy+Math.sin(an)*a,0);if(Math.abs(p.x)>6.6||Math.abs(p.y)>4.2)continue;if(!vtx.some(v=>v.distanceTo(p)<0.1))vtx.push(p);}}
  vtx.forEach(p=>{const o=atom('O',0.36,{label:false});o.position.copy(p);ice.add(o);Os.push(p);});
  const edges=[];vtx.forEach((p,i)=>vtx.forEach((q,j)=>{if(j>i&&p.distanceTo(q)<a*1.05)edges.push([i,j]);}));
  edges.forEach(([i,j],n)=>{const A=vtx[n%2?i:j],B=vtx[n%2?j:i];const h=A.clone().lerp(B,0.36);const H=atom('H',0.18,{label:false});H.position.copy(h);ice.add(H);ice.add(stick(A,h,0.05,'#ffffff'));const d=hBondDash(5,'#5fb8e0');setDash(d,h,A.clone().lerp(B,0.78),0.06);ice.add(d);});
  const focus=ice.children.find(c=>c.position&&c.position.distanceTo(vtx[Math.floor(vtx.length/2)])<0.01);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.0,0.07,8,40),basic('#ff6fae'));ring.position.copy(vtx[Math.floor(vtx.length/2)]).add(V3(8,0.2,0.3));s.add(ring);
  // floating ice lake
  const FX=40;const lake=new THREE.Mesh(G.box,toon('#2f8fff',{transparent:true,opacity:0.75}));lake.scale.set(18,7,8);lake.position.set(FX,-3.6,0);s.add(lake);
  const sheet=new THREE.Mesh(G.box,toon('#e8f8ff'));sheet.scale.set(18.2,1.1,8.2);sheet.position.set(FX,0.4,0);s.add(sheet);
  const cracks=[];for(let i=0;i<10;i++)cracks.push(M4(FX+rr(-8,8),0.97,rr(-3.8,3.8),rr(1,2.6),0.04,0.08,0,rr(0,3),0));s.add(instanced(G.box,toon('#a8d8f0'),cracks));
  const fishes=[0,1,2,3].map(i=>{const f=fish(['#ff8a3d','#ffd23f','#ff6fae','#7cff9f'][i]);s.add(f);return f;});
  const sn=[];for(let i=0;i<40;i++)sn.push({b:ball(0.1,null,basic('#ffffff')),x:rr(-20,50),z:rr(-6,6),v:rr(0.8,1.6),ph:rr(0,20)});sn.forEach(o=>s.add(o.b));
  [[464.8,'pop'],[470.2,'blip'],[476.2,'bling'],[482.4,'boing']].forEach(([a,b])=>evG(a,b));
  S.labels=[
    ['LIQUID: dense, bonds break',V3(-9,4.6,0),465,482,'#2f8fff','big'],['ICE: open crystal 🧊',V3(8,5.6,0),465.4,482,'#5fb8e0','big hot'],
    ['too slow to break H-bonds',V3(8,-5.2,1),470.2,476,'#5fb8e0','big'],['4 hydrogen bonds each',()=>ring.position.clone().add(V3(0,1.4,0)),476.2,482,'#ff6fae','big hot'],
    ['LESS DENSE → FLOATS',V3(FX,3.8,0),482.4,490,'#5fb8e0','huge'],['life survives below 🐠',V3(FX,-6.2,4.4),483.6,490,'#2f8fff','big']
  ];
  const cam=[K(464,[0,0.5,26],[0,0,0]),K(475.6,[0,0.5,25],[0,0,0]),K(476.8,[ring.position.x,ring.position.y+0.5,10],[ring.position.x,ring.position.y,0]),K(481.4,[ring.position.x,ring.position.y+0.5,10],[ring.position.x,ring.position.y,0]),K(482.8,[FX,1,24],[FX,-1.5,0]),K(490,[FX,1,23],[FX,-1.5,0])];
  S.update=(t,rt)=>{
    liq.forEach((o,i)=>{o.m.position.set(o.b.x+Math.sin(rt*2+o.ph)*0.4,o.b.y+Math.cos(rt*1.7+o.ph)*0.4,o.b.z);o.m.rotation.set(rt*1.2+o.ph,rt*0.9,o.ph);});
    ice.rotation.y=Math.sin(rt*0.3)*0.15;ring.visible=t>476;ring.scale.setScalar(1+0.08*Math.sin(rt*5));
    fishes.forEach((f,i)=>{const a=rt*0.5+i*1.6;f.position.set(FX+Math.cos(a)*6.5,-3.8+Math.sin(a*1.3+i)*1.4,Math.sin(a)*2.6);f.rotation.y=-a-Math.PI/2;});
    sn.forEach(o=>{o.b.position.set(o.x+Math.sin(rt+o.ph)*0.4,12-((rt*o.v+o.ph)%20),o.z);});
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: SOLVENT (490–562): beaker, sugar + H-bonds, NaCl hydration shells
   ============================================================ */
function hydrate(ion,n,toward,R){const shell=[];for(let i=0;i<n;i++){const y=1-(i+0.5)/n*2,rad=Math.sqrt(1-y*y),a=i*2.399963;const dir=V3(Math.cos(a)*rad,y,Math.sin(a)*rad).normalize();
  const w=waterMol({s:0.55});w.position.copy(dir.clone().multiplyScalar(R));w.quaternion.setFromUnitVectors(toward==='O'?V3(0,1,0):V3(0,-1,0),dir.clone().negate());ion.add(w);shell.push(w);}return shell;}
function buildSolvent(){
  const S=mkScene('#f3ecff','#e6f7ff',0xeef0ff,'#c8c0e8');const s=S.scene;const O=490;
  labFloor(s);
  const bk=new THREE.Mesh(new THREE.CylinderGeometry(4.2,4.2,8,40,1,true),toon('#ffffff',{transparent:true,opacity:0.3,side:THREE.DoubleSide,depthWrite:false}));bk.position.set(0,-2,0);s.add(bk);
  const wat=new THREE.Mesh(new THREE.CylinderGeometry(4.05,4.05,6,40),toon('#7cc8ff',{transparent:true,opacity:0.35,depthWrite:false}));wat.position.set(0,-3,0);s.add(wat);
  const bw=[];for(let i=0;i<16;i++){const m=waterMol({s:0.5});s.add(m);bw.push({m,a:rr(0,6.28),r:rr(0.8,3.4),y:rr(-5.5,-0.6),ph:rr(0,6)});}
  const sug=sugarMol(0.75);s.add(sug);const bits=[];for(let i=0;i<10;i++){const b=sugarSprite(0.6);s.add(b);bits.push({b,a:rr(0,6.28),r:rr(0.6,3.4),y:rr(-5.5,-0.8)});}
  // like dissolves like
  const LX=24;const big=sugarMol(1.7);big.position.set(LX,0.5,0);s.add(big);
  const lw=big.userData.OH.map((p,i)=>{const w=waterMol({s:0.7});s.add(w);const dir=p.clone().normalize();return {w,p,dir,d:hBondDash(5)};});lw.forEach(o=>s.add(o.d));
  // NaCl
  const NX=50;const crys=new THREE.Group();crys.position.set(NX-5,0,0);s.add(crys);const ions=[];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<2;k++){const isNa=(i+j+k)%2===0;const b=ionBall(isNa?'Na':'Cl',isNa?'⁺':'⁻',isNa?0.42:0.6);b.position.set((i-1)*1.35,(j-1)*1.35,(k-0.5)*1.35);crys.add(b);ions.push({b,isNa,home:b.position.clone()});}
  const NaI=ionBall('Na','⁺',0.7);s.add(NaI);const ClI=ionBall('Cl','⁻',0.95);s.add(ClI);
  hydrate(NaI,6,'O',1.75);hydrate(ClI,6,'H',2.15);
  [[490.8,'pop'],[496.2,'boop'],[497,'whoosh'],[502.2,'ding'],[508.2,'bling'],[515,'pop'],[526.2,'bling'],[537,'pop'],[542.2,'boing'],[548.2,'boing'],[554.2,'fanfare']].forEach(([a,b])=>evG(a,b));
  const tmp=V3(0,0,0);
  S.labels=[
    ['VERSATILE SOLVENT 💧',V3(0,5.4,0),490.8,514,'#8a4dff','huge'],
    ['SOLUTION: homogeneous mix',V3(0,2.9,0),496.2,514,'#2fa36b','big'],['SOLVENT: water',V3(-4.6,-1.4,3),502.2,514,'#2f8fff','big hot'],['SOLUTE: sugar',V3(4.4,-0.6,3),502.6,514,'#8a4dff','big hot'],
    ['LIKE DISSOLVES LIKE',V3(LX,5.6,0),514.8,536,'#8a4dff','huge'],['lots of O and H',V3(LX,-3.6,1),520.2,526,'#ff3b3b','big'],['hydrogen bonds 💛',V3(LX+3.2,2.6,1),526.2,536,'#e0a000','big hot'],
    ['NaCl crystal',V3(NX-5,3,0),537,548,'#8a4dff','big'],
    ['Na⁺ surrounded by OXYGEN',V3(NX+1.6,4.4,0),542.2,562,'#9b6bff','big hot'],['Cl⁻ surrounded by HYDROGEN',V3(NX+7.8,-4.4,0),548.2,562,'#2fa34a','big hot']
  ];
  const cam=[K(490,[0,1,20],[0,-1,0]),K(495.6,[0,1,19],[0,-1,0]),K(507.6,[0,0.5,16],[0,-1.5,0]),K(514,[0,0.5,16],[0,-1.5,0]),K(515.4,[LX,1,16],[LX,0.5,0]),K(536,[LX,1,14],[LX,0.5,0]),
    K(537.4,[NX,0.5,20],[NX,0,0]),K(541.6,[NX,0.5,20],[NX,0,0]),K(542.6,[NX+1.6,1,12],[NX+1.6,1.2,0]),K(547.6,[NX+1.6,1,12],[NX+1.6,1.2,0]),K(548.6,[NX+7.6,-1,13],[NX+7.6,-1.4,0]),K(553.6,[NX+7.6,-1,13],[NX+7.6,-1.4,0]),K(555,[NX+1,0.5,22],[NX+1,0,0]),K(562,[NX+1,0.5,21],[NX+1,0,0])];
  S.update=(t,rt)=>{
    bw.forEach(o=>{const a=o.a+rt*0.4;o.m.position.set(Math.cos(a)*o.r,o.y+Math.sin(rt+o.ph)*0.2,Math.sin(a)*o.r);o.m.rotation.set(rt+o.ph,rt*0.7,0);});
    const drop=sm(seg(t,496.6,499));const dis=sm(seg(t,504,512));
    sug.visible=t>496.4&&dis<0.98;sug.position.set(0,lerp(5,-2.6,drop),0.5);sug.scale.setScalar(Math.max(0.001,1-dis));sug.rotation.set(rt*0.6,rt*0.8,0);
    bits.forEach(o=>{o.b.visible=dis>0.05;const a=o.a+rt*0.3;const r=o.r*dis;o.b.position.set(Math.cos(a)*r,lerp(-2.6,o.y,dis),Math.sin(a)*r);o.b.material.opacity=1;});
    big.rotation.y=Math.sin(rt*0.5)*0.3;big.updateMatrixWorld(true);
    lw.forEach((o,i)=>{const k=sm(seg(t,520.4+i*0.35,523+i*0.35));const tgt=big.localToWorld(o.p.clone());const dir=tgt.clone().sub(big.position).normalize();
      const pos=tgt.clone().add(dir.clone().multiplyScalar(lerp(7,1.6,k)));o.w.position.copy(pos);o.w.visible=t>520;o.w.quaternion.setFromUnitVectors(V3(0,-1,0),dir.clone().negate());o.w.rotateY(rt*0.5);
      o.d.visible=t>526&&k>0.98;if(o.d.visible){o.w.updateMatrixWorld(true);o.w.userData.Hs[0].getWorldPosition(tmp);setDash(o.d,tmp,tmp.clone().lerp(tgt,0.75),0.07);}});
    crys.rotation.y=Math.sin(rt*0.4)*0.3;
    ions.forEach((o,i)=>{const k=sm(seg(t,542+i*0.6,546+i*0.6));o.b.position.copy(o.home).add(o.home.clone().normalize().multiplyScalar(k*6));o.b.visible=k<0.99;});
    const kN=popVis(NaI,t,542,562);NaI.position.set(NX+1.6,1.2+Math.sin(rt)*0.15,0);NaI.rotation.y=rt*0.4;
    popVis(ClI,t,548,562);ClI.position.set(NX+7.6,-1.4+Math.sin(rt+1)*0.15,0);ClI.rotation.y=-rt*0.4;
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: TOGETHER (562–588) + FINALE (588–614)
   ============================================================ */
function buildTogether(fin){
  const S=mkScene(fin?'#ffd9ec':'#e8fbff',fin?'#dcecff':'#fff6dc',0xf0eef6,'#c8d8c8');const s=S.scene;const O=fin?588:562;
  const W=waterMol({s:2.6,charges:true,cloud:true,flash:true});s.add(W);
  const items=[['COHESION','#2f8fff'],['ADHESION','#16a58c'],['CAPILLARY ACTION','#5a7dff'],['HIGH SPECIFIC HEAT','#ff7a2f'],['EVAPORATIVE COOLING','#ff6fae'],['FLOATING ICE','#5fb8e0'],['VERSATILE SOLVENT','#8a4dff']];
  const bs=items.map(([tx,c])=>{const b=badge(tx,c,'#fff',0.85);s.add(b);return b;});
  const ds=items.map(()=>{const d=hBondDash(10);s.add(d);return d;});
  const dancers=[];if(fin)for(let i=0;i<12;i++){const m=waterMol({s:0.9});s.add(m);dancers.push({m,a:i/12*Math.PI*2});}
  const conf=fin?confettiIn(s):null;
  if(!fin)[[562.8,'pop'],[568.2,'bling'],[574.2,'ding'],[581.2,'fanfare']].forEach(([a,b])=>evG(a,b));
  S.labels=fin?[]:[['POLARITY',V3(0,4.6,0),562.8,588,'#d6336c','huge'],['→ HYDROGEN BONDS 💛',V3(0,-4.2,0),568.2,588,'#e0a000','big hot']];
  S.update=(t,rt)=>{
    W.rotation.y=Math.sin(rt*0.6)*0.5;bobY(W,0.3,rt,0.2,1.4);setGlow(W.userData.mat,0.15+0.1*Math.sin(rt*3));
    bs.forEach((b,i)=>{const show=fin||t>574.2+i*0.6;const k=fin?1:easeOutBack(seg(t,574.2+i*0.6,574.8+i*0.6));b.visible=show&&k>0.01;const a=i/items.length*Math.PI*2+rt*0.15;
      b.position.set(Math.cos(a)*7.4,Math.sin(a)*4.4+0.3,Math.sin(a*2)*0.6);const sc=b.material.userData.aspect;b.scale.set(0.85*sc*Math.max(k,0.001),0.85*Math.max(k,0.001),1);
      const d=ds[i];d.visible=b.visible&&!fin;if(d.visible)setDash(d,V3(0,0.3,0),b.position.clone().multiplyScalar(0.7),0.07);});
    dancers.forEach((o,i)=>{const a=o.a+rt*0.5;o.m.position.set(Math.cos(a)*12,Math.sin(a)*6-1+Math.abs(Math.sin(rt*3.4+i))*0.8,-3);o.m.rotation.set(0,rt*2+i,Math.sin(rt*3+i)*0.5);});
    if(conf)conf(t-O,rt);
    const cx=fin?-4:0;camera.position.set(cx+Math.sin(rt*0.22)*3,0.8+Math.sin(rt*0.35)*0.4,fin?26:21);camera.lookAt(cx,0,0);
  };
  return globalTime(S,O);
}
//@@SCHED
const SCHED=[[0,'intro'],[80,'ptable'],[108,'bohr'],[160,'bonds'],[266,'hbond'],[340,'plant'],[412,'heat'],[464,'ice'],[490,'solvent'],[562,'together'],[588,'finale']];
const CUTS=[[80,'ELEMENTS!'],[108,'ZOOM IN!'],[160,'BOND TIME!'],[266,'STICKY!'],[340,'GO WITH THE FLOW!'],[412,'HEAT WAVE!'],[464,'BRRR!'],[490,'DISSOLVE!'],[562,'ALL TOGETHER!'],[588,'TA-DA!']];
//@@PIP
const FIN0=588;
const PIP_JUMPS=[55,107,159,237,265,293,339,411,489,561,586];
const PIP_SWEAT=[[452,458]],PIP_SHIVER=[[464.8,470]];
const PIP_OUTFIT=on=>({explorer:on(30,108),goggles:on(108,340),straw:on(340,412),shades:on(412,452)||on(458,464),band:on(490,FIN0)});
//@@QUIZ
const ANS={1:'Oxygen atom',2:'Hydrogen atom',3:'Partial negative charge (δ−)',4:'Partial positive charge (δ+)',5:'Polar covalent bond',6:'Hydrogen bond',7:'Nucleus',8:'Proton',9:'Neutron',10:'Electron',11:'Valence shell',12:'Cation',13:'Anion',14:'Solvent',15:'Cohesion',16:'Adhesion'};
const BANK=Object.values(ANS).slice().sort((a,b)=>a.localeCompare(b));
const NBL=Object.keys(ANS).length;
const DIAG_NOTE='Top left: two water molecules. Bottom left: a Bohr model of lithium. Top right: salt dissolving in water. Bottom right: water moving up a xylem tube.';
const DIAG=(()=>{
  const F='font-family="Nunito,sans-serif"';
  const wat=(x,y,rot,s=1)=>`<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><line x1="0" y1="0" x2="-34" y2="30" stroke="#8a8a8a" stroke-width="6"/><line x1="0" y1="0" x2="34" y2="30" stroke="#8a8a8a" stroke-width="6"/><circle cx="0" cy="0" r="20" fill="#ff3b3b" stroke="#b81e1e" stroke-width="2.5"/><circle cx="-34" cy="30" r="12" fill="#fff" stroke="#8a9a9a" stroke-width="2.5"/><circle cx="34" cy="30" r="12" fill="#fff" stroke="#8a9a9a" stroke-width="2.5"/></g>`;
  const mini=(x,y,rot)=>wat(x,y,rot,0.45);
  let nuc='';[[0,0,1],[12,-7,0],[-11,-8,1],[9,11,0],[-10,10,0],[2,-14,1],[-1,14,0]].forEach(([dx,dy,p])=>{nuc+=`<circle cx="${110+dx}" cy="${410+dy}" r="9.5" fill="${p?'#ff4d5e':'#a9b3c4'}" stroke="#333" stroke-width="1.2"/>`;});
  const el=(cx,cy,R,a)=>`<circle cx="${(cx+R*Math.cos(a)).toFixed(1)}" cy="${(cy+R*Math.sin(a)).toFixed(1)}" r="7.5" fill="#30c6e6" stroke="#0a7a96" stroke-width="2"/>`;
  let shell=`<circle cx="110" cy="410" r="50" fill="none" stroke="#9fb0d0" stroke-width="2.5"/><circle cx="110" cy="410" r="92" fill="none" stroke="#e0a000" stroke-width="3" stroke-dasharray="7 5"/>`+el(110,410,50,0.4)+el(110,410,50,3.54)+el(110,410,92,-0.6);
  let shellsNa='';for(let i=0;i<6;i++){const a=i/6*Math.PI*2;shellsNa+=mini(560+Math.cos(a)*62,120+Math.sin(a)*62,(a*180/Math.PI)+90+180);}
  let shellsCl='';for(let i=0;i<6;i++){const a=i/6*Math.PI*2;shellsCl+=mini(740+Math.cos(a)*70,130+Math.sin(a)*70,(a*180/Math.PI)+90);}
  let xy='';for(let i=0;i<6;i++){xy+=wat(650,500-i*36,i%2?-18:14,0.42);}
  const marks=[[1,68,68],[2,68,228],[3,186,52],[4,200,206],[5,40,146],[6,234,182],[7,54,362],[8,44,470],[9,176,478],[10,246,336],[11,34,300],[12,520,40],[13,826,40],[14,466,212],[15,560,330],[16,762,330]];
  return `<svg viewBox="0 0 860 540" role="img" aria-label="Diagram with 16 numbered blanks: water molecules, a Bohr model, salt dissolving and a xylem tube">
<rect x="16" y="16" width="410" height="244" rx="18" fill="#fff8d6" stroke="#e8d48a" stroke-width="3"/>
<rect x="16" y="272" width="410" height="252" rx="18" fill="#1c2a55" stroke="#3a4a8a" stroke-width="3"/>
<rect x="438" y="16" width="408" height="244" rx="18" fill="#eef3ff" stroke="#c0c8f0" stroke-width="3"/>
<rect x="438" y="272" width="408" height="252" rx="18" fill="#effbe6" stroke="#bfe3a8" stroke-width="3"/>
${wat(120,120,-41.4,1.3)}${wat(300,120,-90,1.3)}
<line x1="196" y1="120" x2="272" y2="120" stroke="#ffb703" stroke-width="5" stroke-dasharray="7 6"/>
<text x="140" y="86" font-size="19" font-weight="900" fill="#d6336c" ${F}>δ−</text><text x="170" y="160" font-size="19" font-weight="900" fill="#1f5fbf" ${F}>δ+</text>
<line x1="80" y1="80" x2="104" y2="104" stroke="#16351f" stroke-width="2.5"/><line x1="78" y1="216" x2="102" y2="190" stroke="#16351f" stroke-width="2.5"/><line x1="56" y1="146" x2="110" y2="150" stroke="#16351f" stroke-width="2.5"/>
<line x1="176" y1="64" x2="160" y2="80" stroke="#16351f" stroke-width="2.5"/><line x1="196" y1="192" x2="186" y2="166" stroke="#16351f" stroke-width="2.5"/><line x1="234" y1="166" x2="234" y2="126" stroke="#16351f" stroke-width="2.5"/>
<text x="330" y="236" text-anchor="middle" font-size="13" font-weight="800" fill="#16351f" ${F}>two water molecules</text>
${shell}${nuc}
<text x="300" y="400" text-anchor="middle" font-size="24" font-weight="900" fill="#fff" ${F}>Lithium</text><text x="300" y="428" text-anchor="middle" font-size="14" font-weight="800" fill="#cfd8ff" ${F}>3 protons · 4 neutrons</text><text x="300" y="448" text-anchor="middle" font-size="14" font-weight="800" fill="#cfd8ff" ${F}>3 electrons</text>
<line x1="64" y1="372" x2="96" y2="402" stroke="#fff" stroke-width="2.5"/><line x1="56" y1="458" x2="100" y2="416" stroke="#fff" stroke-width="2.5"/><line x1="166" y1="466" x2="121" y2="424" stroke="#fff" stroke-width="2.5"/><line x1="232" y1="340" x2="190" y2="356" stroke="#fff" stroke-width="2.5"/><line x1="40" y1="316" x2="52" y2="340" stroke="#fff" stroke-width="2.5"/>
${shellsNa}${shellsCl}
<circle cx="560" cy="120" r="26" fill="#9b6bff" stroke="#6a2cff" stroke-width="3"/><text x="560" y="127" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" ${F}>Na⁺</text>
<circle cx="740" cy="130" r="34" fill="#3fd26b" stroke="#1f8f4c" stroke-width="3"/><text x="740" y="137" text-anchor="middle" font-size="17" font-weight="900" fill="#16351f" ${F}>Cl⁻</text>
<line x1="530" y1="52" x2="550" y2="94" stroke="#16351f" stroke-width="2.5"/><line x1="814" y1="52" x2="770" y2="104" stroke="#16351f" stroke-width="2.5"/><line x1="482" y1="200" x2="512" y2="168" stroke="#16351f" stroke-width="2.5"/>
<rect x="608" y="290" width="84" height="230" rx="10" fill="#dff7d0" stroke="#3d9a3d" stroke-width="5"/>
${xy}
<line x1="650" y1="470" x2="650" y2="446" stroke="#ffb703" stroke-width="4" stroke-dasharray="5 4"/><line x1="650" y1="398" x2="650" y2="374" stroke="#ffb703" stroke-width="4" stroke-dasharray="5 4"/>
<line x1="668" y1="420" x2="692" y2="420" stroke="#16a58c" stroke-width="4" stroke-dasharray="5 4"/><line x1="664" y1="350" x2="692" y2="350" stroke="#16a58c" stroke-width="4" stroke-dasharray="5 4"/>
<line x1="574" y1="342" x2="642" y2="388" stroke="#16351f" stroke-width="2.5"/><line x1="748" y1="342" x2="694" y2="350" stroke="#16351f" stroke-width="2.5"/>
<text x="760" y="460" font-size="14" font-weight="800" fill="#2c7a35" ${F}>xylem wall</text><text x="760" y="490" font-size="14" font-weight="800" fill="#2c7a35" ${F}>water moves ↑</text>
${marks.map(([n,x,y])=>`<g class="mk" data-n="${n}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="16" fill="#1d6b2c" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" ${F}>${n}</text></g>`).join('')}
</svg>`;})();
const MCQ=[
 ['Which best defines matter?',['Anything that takes up space and has mass','Only living things','A substance that cannot be broken down','Energy stored in bonds'],'Rocks, metals, oils, gases and organisms are all matter.',1],
 ['An element is…',['A substance that cannot be broken down into other substances by chemical reactions','Two or more elements in a fixed ratio','Anything with mass','A charged atom'],'92 elements occur in nature.',1],
 ['Which of these is a compound?',['NaCl','O','Na','He'],'A compound is two or more different elements combined in a fixed ratio.',1],
 ['Which four elements make up about 96% of living matter?',['Carbon, hydrogen, oxygen, nitrogen','Carbon, sodium, chlorine, iron','Oxygen, helium, neon, argon','Hydrogen, calcium, iron, iodine'],'Remember CHON (or HONC).',2],
 ['Trace elements are…',['Required by an organism in very small quantities','Never needed by living things','The four elements that make up 96% of life','Elements made only in labs'],'They are essential, just in tiny amounts.',2],
 ['The atomic number of an element is the number of…',['Protons','Neutrons','Protons + neutrons','Electron shells'],'Carbon\'s atomic number, 6, means 6 protons.',3],
 ['Atomic mass is…',['Protons plus neutrons, averaged over all isotopes','The number of electrons','The number of protons only','The number of shells'],'Carbon\'s atomic mass is about 12.01.',3],
 ['Elements in the same COLUMN (group) of the periodic table have the same…',['Number of valence electrons','Number of electron shells','Atomic mass','Number of neutrons'],'Group 1 elements all have 1 valence electron.',3],
 ['Elements in the same ROW (period) have the same…',['Total number of electron shells','Number of valence electrons','Number of protons','Electronegativity'],'Period 2 elements have 2 shells.',3],
 ['In a Bohr model, how many electrons can the 1st, 2nd and 3rd shells hold?',['2, 8, 18','8, 8, 8','2, 2, 8','1, 2, 3'],'Each shell is a different energy level with its own capacity.',4],
 ['Lithium has 3 protons. How many electrons and how many valence electrons does a neutral lithium atom have?',['3 electrons, 1 valence electron','3 electrons, 3 valence electrons','1 electron, 3 valence electrons','6 electrons, 2 valence electrons'],'2 electrons fill the 1st shell; 1 sits in the 2nd (valence) shell.',4],
 ['A Lewis dot model shows…',['Only the valence electrons, as dots around the element symbol','Every electron on every shell','Only protons and neutrons','Energy levels in color'],'It is a simplified Bohr diagram.',5],
 ['Why do atoms form chemical bonds?',['Atoms with incomplete valence shells interact to become more stable','To lose all their protons','Because they have full valence shells','To become new elements'],'Elements "want" a full valence shell.',5],
 ['A chemical bond is an attraction between two atoms resulting from…',['Sharing or transferring valence electrons','Sharing protons','Swapping nuclei','Losing neutrons'],'Covalent bonds share; ionic bonds transfer.',6],
 ['Electronegativity is…',['An atom\'s ability to attract electrons to itself','The number of protons','The mass of an atom','The number of shells'],'O, N and F are very electronegative.',6],
 ['On the periodic table, electronegativity generally…',['Increases across a row and decreases down a column','Decreases across a row and increases down a column','Is the same for all elements','Only depends on atomic mass'],'That is why fluorine is the most electronegative.',6],
 ['A double covalent bond has…',['2 pairs of shared electrons','2 shared electrons total','1 pair of shared electrons','3 pairs of shared electrons'],'O=O is a double bond.',7],
 ['N₂ (N≡N) contains a…',['Triple bond: 3 shared pairs','Single bond','Ionic bond','Hydrogen bond'],'Three pairs of electrons are shared.',7],
 ['In a nonpolar covalent bond, electrons are…',['Shared equally','Shared unequally','Transferred','Not involved'],'O₂: two identical atoms pull equally.',8],
 ['Why is the O–H bond in water polar?',['Oxygen is more electronegative, so it pulls the shared electrons closer','Hydrogen is more electronegative than oxygen','The electrons are transferred to hydrogen','Water is an ionic compound'],'Unequal sharing gives O a δ− charge and H a δ+ charge.',8],
 ['In a water molecule, which atom has a partial negative charge?',['Oxygen','Each hydrogen','Both hydrogens equally','None of them'],'Electrons spend more time near the oxygen.',8],
 ['An ionic bond is…',['The attraction between oppositely charged ions','Equal sharing of electrons','A bond between two water molecules','A bond inside the nucleus'],'Electron transfer forms the ions; their attraction is the bond.',9],
 ['When sodium gives its valence electron to chlorine, sodium becomes a(n)…',['Cation (Na⁺)','Anion (Na⁻)','Neutral atom','Isotope'],'Losing a negative electron leaves it positive.',9],
 ['An anion is…',['A negatively charged ion','A positively charged ion','A neutral molecule','A shared pair of electrons'],'Cl⁻ is an anion.',9],
 ['A hydrogen bond forms when…',['A δ+ hydrogen in one polar molecule is attracted to an electronegative atom in another molecule','Two hydrogen atoms share electrons equally','An electron is transferred between ions','Protons are shared between nuclei'],'Hydrogen bonds are intermolecular (between molecules).',10],
 ['Hydrogen bonds usually involve H bonded to which atoms?',['O, N or F','C, H or He','Na, K or Li','Fe, Zn or I'],'These atoms are very electronegative.',10],
 ['In diagrams, hydrogen bonds between water molecules are usually shown as…',['Dashed lines','Solid double lines','Arrows','Plus signs'],'Solid lines are covalent bonds inside a molecule.',10],
 ['Which is true about hydrogen bonds in liquid water?',['They form, break and re-form with great frequency','They never break','They are stronger than covalent bonds','They only form in ice'],'They make water more structured than most liquids.',11],
 ['Which quality of water most directly contributes to its unique properties?',['Its polarity, which allows hydrogen bonding','Its color','Its high mass','Its ionic bonds'],'Polarity → hydrogen bonds → all the properties.',12],
 ['Cohesion is the attraction of…',['Molecules for other molecules of the same kind','Molecules for different kinds of molecules','Ions for electrons','Water for oil'],'Water sticks to water, thanks to hydrogen bonds.',13],
 ['Surface tension (like a bug walking on water) is a result of…',['Cohesion','Adhesion only','Ionic bonding','Evaporative cooling'],'Cohesion lets the surface resist an external force.',13],
 ['Adhesion is…',['The clinging of one molecule to a different molecule','Water sticking to water','Water freezing','Water evaporating'],'In plants, water clings to xylem cell walls.',14],
 ['Capillary action occurs when…',['Adhesion is greater than cohesion','Cohesion is greater than adhesion','Water freezes','There is no surface tension'],'Water climbs the walls and pulls the rest upward.',15],
 ['Water has a high specific heat because…',['Heat must be absorbed to break hydrogen bonds and is released when they form','Water molecules are nonpolar','Water has no hydrogen bonds','Water is an ionic compound'],'That lets water resist changes in temperature.',16],
 ['Which is an effect of water\'s high specific heat?',['Large lakes moderate air temperature by absorbing heat in the day and releasing it at night','Ice floats','Salt dissolves in water','Water climbs up thin tubes'],'It also stabilizes ocean temperatures and body temperatures.',16],
 ['Sweating cools you down because…',['The fastest-moving water molecules evaporate, carrying heat away','Water is nonpolar','Water has low heat of vaporization','Sweat freezes on your skin'],'This is evaporative cooling.',17],
 ['Why does ice float?',['Hydrogen bonds hold water in an open crystal, so ice is less dense than liquid water','Ice is denser than liquid water','Ice has no hydrogen bonds','Air gets trapped in ice cubes only'],'As water solidifies it expands.',18],
 ['In ice, how many hydrogen bonds can one water molecule make with its neighbors?',['Four','One','Two','Eight'],'Each molecule bonds to four neighbors in the crystal.',18],
 ['Which property of water most helps marine life survive cold winters?',['Ice floats, insulating the water below','Water dissolves salt','Water has adhesion','Water is a gas at room temperature'],'If ice sank, lakes could freeze solid from the bottom up.',18],
 ['In sugar water, the solute is ___ and the solvent is ___.',['sugar; water','water; sugar','sugar water; sugar','water; sugar water'],'The solvent dissolves; the solute gets dissolved.',19],
 ['"Like dissolves like" means…',['Polar substances dissolve in polar solvents like water','Only identical molecules mix','Nonpolar substances dissolve best in water','Ions only dissolve in oil'],'Water hydrogen bonds with sugars and proteins rich in O and H.',20],
 ['When NaCl dissolves, water molecules arrange around Na⁺ with their…',['Oxygen (δ−) side facing the ion','Hydrogen (δ+) side facing the ion','Random orientation','Nothing: Na⁺ does not interact with water'],'Opposites attract: δ− oxygen ↔ positive ion.',21],
 ['Around a Cl⁻ ion, water molecules point their…',['Hydrogens (δ+) toward the ion','Oxygens (δ−) toward the ion','Neutrons toward the ion','Lone pairs toward the ion'],'δ+ hydrogens are attracted to the negative ion.',21],
 ['Which property list best explains why "water is essential to all life"?',['Cohesion, high specific heat, and being a versatile solvent','Being nonpolar, nonreactive and dense as ice','Being an ionic compound','Having no hydrogen bonds'],'Polarity and hydrogen bonds give water its life-supporting properties.',22]
];
const FRQS=[
 {title:'Practice FRQ #1: Water is essential to all life',prompt:'Describe THREE properties of water to justify the following statement: "Water is essential to all life."',
  parts:[['a','Describe one property of water and how it supports life.','<b>Cohesion:</b> water molecules stick to each other through <b>hydrogen bonds</b>. Cohesion (with adhesion) lets water be pulled <b>up the xylem</b> of plants against gravity, delivering water and nutrients to leaves.'],
   ['b','Describe a second property of water and how it supports life.','<b>High specific heat:</b> heat must be absorbed to break hydrogen bonds, so water <b>resists temperature change</b>. This <b>stabilizes ocean and lake temperatures</b> for marine life and helps organisms (mostly water) keep a stable internal temperature.'],
   ['c','Describe a third property of water and how it supports life.','<b>Versatile solvent:</b> water is <b>polar</b>, so it dissolves ions and polar molecules (like sugars). The chemical reactions of life happen <b>in solution</b>. (Other good answers: floating ice insulates lakes; evaporative cooling prevents overheating; adhesion/capillary action.)']]},
 {title:'Practice FRQ #2: Hydrogen bonds in ethanoic acid',prompt:'Two molecules of ethanoic acid (CH₃COOH) can pair up. Each molecule has a –COOH group: a carbon double-bonded to one oxygen (C=O) and single-bonded to an –OH group. In the pair, the –OH hydrogen of each molecule lines up with the C=O oxygen of the other molecule.',
  parts:[['a','Identify the hydrogen bonds that form between the two molecules.','There are <b>two hydrogen bonds</b>. Each one forms between the <b>hydrogen of one molecule\'s –OH group</b> and the <b>C=O oxygen of the other molecule</b>. They are drawn as <b>dashed lines</b> because they are attractions <b>between molecules</b>, not covalent bonds.'],
   ['b','Discuss the partial charges associated with these hydrogen bonds.','The O–H bond is <b>polar covalent</b>: oxygen is more <b>electronegative</b>, so it pulls the shared electrons closer. The <b>hydrogens have a partial positive charge (δ+)</b> and the <b>oxygens have a partial negative charge (δ−)</b>. The δ+ hydrogen is attracted to the δ− oxygen of the other molecule.']]},
 {title:'Practice FRQ #3: Concept check',prompt:'Potassium chloride (KCl) is an ionic compound made of K⁺ and Cl⁻ ions. Answer the questions about how KCl and water interact, and about ice.',
  parts:[['a','Describe what happens when KCl is mixed with water. (Sketch it: which part of each water molecule faces each ion?)','KCl <b>dissolves</b>. Water is polar: the <b>partially negative oxygen</b> of water is attracted to the <b>positive K⁺</b>, and the <b>partially positive hydrogens</b> are attracted to the <b>negative Cl⁻</b>. Water molecules surround each ion and pull the ions apart, so KCl is the <b>solute</b> and water is the <b>solvent</b>.'],
   ['b','Identify one property of water that contributes to the suitability of the environment for marine life.','<b>Floating ice</b> (ice is less dense, so it insulates the water below) or <b>high specific heat</b> (ocean temperatures stay stable). Either is supported by hydrogen bonding.'],
   ['c','Predict one disruption that would occur in the environment if ice were MORE dense than water.','Ice would <b>sink</b>. Lakes and oceans could <b>freeze from the bottom up</b> and possibly solid, with no insulating ice layer on top, so <b>aquatic organisms could not survive</b> the winter.']]}
];
//@@INIT
  build('intro',buildIntro);build('ptable',buildPTable);build('bohr',buildBohr);build('bonds',buildBonds);build('hbond',buildHBond);build('plant',buildPlant);
  build('heat',buildHeat);build('ice',buildIce);build('solvent',buildSolvent);build('together',()=>buildTogether(false));build('finale',()=>buildTogether(true));
