//@@TITLE
Pip's Membrane Transport Deep Dive
//@@CSS
.c-pas{background:#2fa36b}.c-act{background:#ff6fae}.c-atp{background:#ffb703;color:#3a2400}.c-na{background:#9b6bff}.c-k{background:#e0a000;color:#3a2400}.c-h{background:#ff4f9a}.c-suc{background:#e08a00}.c-ves{background:#2f8fff}
//@@FINAL
    <div class="col lr"><h3>① Selective permeability</h3><p class="where">📍 Topic 2.5</p><p>Small nonpolar (O₂, CO₂, N₂) slip through. Polar, large and ions need help (sugars, water, ions).</p></div>
    <div class="col cc"><h3>② Passive transport</h3><p class="where">📍 down the gradient · no energy</p><p>Diffusion, osmosis, facilitated diffusion (channels, aquaporins, carriers).</p></div>
    <div class="col ox"><h3>③ Active transport</h3><p class="where">📍 against the gradient · ATP</p><p>Pumps (Na⁺/K⁺: 3 out, 2 in; proton pump), membrane potential, cotransport (sucrose-H⁺).</p></div>
    <div class="col fe"><h3>④ Bulk transport</h3><p class="where">📍 Topic 2.8 · vesicles</p><p><b>Exocytosis</b> out. <b>Endocytosis</b> in: phagocytosis, pinocytosis, receptor-mediated.</p></div>
//@@H1
PIP'S <span>MEMBRANE TRANSPORT</span> DEEP DIVE
//@@INTRO
Everything from Unit 2, Topics 2.5, 2.6 &amp; 2.8: selective permeability, diffusion, osmosis, facilitated diffusion, pumps, the sodium-potassium pump, cotransport, exocytosis and endocytosis!
//@@HINT
about 8 min · 🔊 sound on · Space = play/pause · N/P = next/prev chapter · ←/→ = skip 5s · C = chapters · I = notes · Q = quiz
//@@CONTENT
const TOTAL=484;
const PARTS={1:['Part 1 · Selective permeability','#bfe9ff'],2:['Part 2 · Passive transport','#bff0d8'],3:['Part 3 · Active transport','#ffd0e6'],4:['Part 4 · Bulk transport','#fff3a8'],5:['Wrap-up','#e3d4ff']};
const CHAPTERS=[
  {t:0,  p:1,name:'Who gets through?'},
  {t:30, p:1,name:'Passive vs active'},
  {t:54, p:2,name:'Diffusion'},
  {t:80, p:2,name:'Diffusion across a membrane'},
  {t:100,p:2,name:'Osmosis'},
  {t:122,p:2,name:'Facilitated diffusion'},
  {t:148,p:2,name:'Channel proteins'},
  {t:172,p:2,name:'Carrier proteins'},
  {t:194,p:3,name:'Active transport'},
  {t:216,p:3,name:'ATP powers the pump'},
  {t:238,p:3,name:'Pumps & membrane potential'},
  {t:262,p:3,name:'Sodium-potassium pump'},
  {t:296,p:3,name:'Proton pump'},
  {t:314,p:3,name:'Cotransport'},
  {t:340,p:4,name:'Exocytosis'},
  {t:364,p:4,name:'Phagocytosis'},
  {t:388,p:4,name:'Pinocytosis'},
  {t:408,p:4,name:'Receptor-mediated endocytosis'},
  {t:432,p:5,name:'Putting it all together'},
  {t:458,p:5,name:'Recap'}
];
const CAPS=[
  [0.5,6,"Hiya, it's Pip! 🌱 Today: MEMBRANE TRANSPORT, Topics 2.5, 2.6 and 2.8!"],
  [6,12,"The membrane is SELECTIVELY PERMEABLE: some substances cross much more easily than others."],
  [12,18,"EASY passage: SMALL, NONPOLAR, HYDROPHOBIC molecules, like hydrocarbons, CO₂, O₂ and N₂. They slip right through! 💨"],
  [18,24,"DIFFICULT (or protein-assisted) passage: HYDROPHILIC, POLAR molecules, LARGE molecules and IONS…"],
  [24,30,"…like SUGARS and WATER. The oily middle of the bilayer blocks them. ✋"],
  [30.8,36,"There are two main types of transport: PASSIVE and ACTIVE."],
  [36,42,"PASSIVE transport needs NO energy from the cell, because the solute moves WITH its concentration (or electrochemical) gradient. ⬇️"],
  [42,48,"It imports materials and exports waste. Types: DIFFUSION, OSMOSIS and FACILITATED DIFFUSION."],
  [48,54,"ACTIVE transport REQUIRES energy, because it moves a solute AGAINST its gradient. Uphill! ⬆️"],
  [54.8,60,"DIFFUSION: a spontaneous process, caused by the constant motion of molecules."],
  [60,67,"Substances move from HIGH concentration to LOW concentration…"],
  [67,74,"…which we call moving DOWN the CONCENTRATION GRADIENT. 📉"],
  [74,80,"No push needed: just random motion spreading things out!"],
  [80.8,86,"Molecules can diffuse DIRECTLY across the membrane."],
  [86,92,"Different molecules diffuse at DIFFERENT RATES."],
  [92,100,"Remember: even with diffusion, the membrane is still SELECTIVELY PERMEABLE."],
  [100.8,106,"OSMOSIS: the diffusion of WATER across a selectively permeable membrane. 💧"],
  [106,112,"Here, the solute can't cross, but water can, so water moves toward the side with MORE solute."],
  [112,122,"Maintaining WATER BALANCE is crucial for the survival of ALL organisms!"],
  [122.8,128,"FACILITATED DIFFUSION: diffusion through the membrane with help from TRANSPORT PROTEINS."],
  [128,134,"It increases the rate of diffusion for small IONS, WATER and CARBOHYDRATES."],
  [134,140,"Two categories: CHANNEL proteins and CARRIER proteins. Each one is SPECIFIC for what it moves."],
  [140,148,"It's still PASSIVE: substances move DOWN their gradient, and NO energy is required. 🛝"],
  [148.8,154,"CHANNEL PROTEINS provide a channel for molecules and ions to pass. The channel is HYDROPHILIC."],
  [154,160,"Many are GATED channels: they only open when there's a STIMULUS. 🚪"],
  [160,172,"AQUAPORINS are channel proteins specific for WATER. Watch them pass single file!"],
  [172.8,178,"CARRIER PROTEINS work differently."],
  [178,186,"They undergo a CONFORMATIONAL CHANGE: the protein changes shape to move the substance across."],
  [186,194,"Grab on one side, flip, release on the other side. Still downhill, still passive!"],
  [194.8,200,"ACTIVE TRANSPORT moves a molecule AGAINST its concentration gradient, so it REQUIRES ENERGY. ⚡"],
  [200,206,"Types: PUMPS, COTRANSPORT, EXOCYTOSIS and ENDOCYTOSIS."],
  [206,216,"It's like pushing a ball uphill: you have to put energy in!"],
  [216.8,222,"The energy source cells use is ATP: ADENOSINE TRIPHOSPHATE. 🔋"],
  [222,228,"ATP can transfer its TERMINAL PHOSPHATE GROUP to the transport protein…"],
  [228,238,"…which changes the protein's SHAPE (a CONFORMATIONAL CHANGE), so it can move the substance better."],
  [238.8,244,"PUMPS maintain the MEMBRANE POTENTIAL."],
  [244,250,"Membrane potential: unequal concentrations of ions across the membrane create an ELECTRICAL CHARGE."],
  [250,256,"The cytoplasm is relatively NEGATIVE compared to the extracellular fluid. ➖ ➕"],
  [256,262,"ELECTROGENIC PUMPS generate this voltage, which the cell can later use as an energy source!"],
  [262.8,268,"The SODIUM-POTASSIUM PUMP! Animal cells keep LOW Na⁺ inside and HIGH K⁺ inside, compared to outside."],
  [268,273,"① In this shape, the pump has an affinity for Na⁺. Three Na⁺ bind from inside the cell."],
  [273,279,"② ATP PHOSPHORYLATES the pump: a CONFORMATIONAL CHANGE opens it to the outside, and the 3 Na⁺ leave."],
  [279,285,"③ The new shape has an affinity for K⁺. Two K⁺ bind from outside, and the phosphate group is released."],
  [285,290,"④ Losing the phosphate returns the pump to its ORIGINAL SHAPE, and the 2 K⁺ are released inside."],
  [290,296,"3 Na⁺ out, 2 K⁺ in: a net +1 charge moves to the extracellular fluid each cycle! ⚡"],
  [296.8,302,"The PROTON PUMP is used by PLANTS, FUNGI and BACTERIA."],
  [302,308,"It uses ATP to pump H⁺ OUT of the cell…"],
  [308,314,"…building up an H⁺ gradient: stored energy the cell can use next!"],
  [314.8,320,"COTRANSPORT couples a FAVORABLE movement of one substance with an UNFAVORABLE movement of another."],
  [320,326,"Favorable = downhill diffusion. Unfavorable = uphill transport."],
  [326,333,"Plants use it for sugars and amino acids. The SUCROSE-H⁺ COTRANSPORTER: H⁺ flows back IN, down its gradient…"],
  [333,340,"…and sucrose rides along INTO the cell, against its own gradient! Teamwork! 🤝"],
  [340.8,346,"Large molecules move by EXOCYTOSIS and ENDOCYTOSIS."],
  [346,352,"EXOCYTOSIS: secreting molecules in VESICLES that fuse with the plasma membrane."],
  [352,358,"The vesicle membrane merges into the bilayer, and its contents are released into the extracellular fluid."],
  [358,364,"Example: nerve cells releasing NEUROTRANSMITTERS! 🧠"],
  [364.8,370,"ENDOCYTOSIS is the opposite: taking molecules IN with vesicles made from the plasma membrane."],
  [370,376,"PHAGOCYTOSIS (cell eating): the cell surrounds a particle with PSEUDOPODIA… 🍽️"],
  [376,382,"…packages it into a FOOD VACUOLE…"],
  [382,388,"…which fuses with a LYSOSOME to be digested."],
  [388.8,394,"PINOCYTOSIS (cell drinking): NONSPECIFIC uptake of extracellular fluid with dissolved molecules. 🥤"],
  [394,400,"The cell takes it in with a PROTEIN-COATED vesicle."],
  [400,408,"The protein coat helps to mediate the transport of molecules."],
  [408.8,414,"RECEPTOR-MEDIATED ENDOCYTOSIS: SPECIFIC uptake of molecules."],
  [414,420,"Solutes bind to RECEPTORS on the plasma membrane…"],
  [420,426,"…cluster together in a COATED VESICLE, and get pulled into the cell."],
  [426,432,"This lets the cell take up LARGE quantities of one SPECIFIC substance! 🎯"],
  [432.8,438,"Let's put it ALL together! Small nonpolar molecules diffuse straight through."],
  [438,444,"Channels, aquaporins and carriers help others go DOWNHILL: facilitated diffusion, no energy."],
  [444,450,"Pumps use ATP to go UPHILL, and cotransport rides another gradient."],
  [450,458,"And big stuff moves in vesicles: EXOCYTOSIS out, ENDOCYTOSIS in! 📦"],
  [458.8,464.5,"You did it! 🎉 Passive = down the gradient, no energy. Active = against it, needs energy."],
  [464.5,471,"Na⁺/K⁺ pump: 3 out, 2 in. Cotransport, exocytosis and endocytosis: you've got them all!"],
  [471,482,"Now hit REVIEW QUIZ! Label the diagram, try practice questions, and tackle the practice FRQs. 📝"]
];
const ch=(c,txt,sub)=>`<span class="chip ${c}">${txt}${sub?`<i>${sub}</i>`:''}</span>`;
const op=x=>`<span class="op">${x}</span>`;
const paTable=`<table class="cmp sum"><tr><td></td><th style="background:#2fa36b">Passive transport</th><th style="background:#ff6fae">Active transport</th></tr>
<tr><td>Gradient</td><td>down / with the gradient (high → low)</td><td>against the gradient (low → high)</td></tr><tr><td>Energy</td><td>none from the cell</td><td>required (ATP)</td></tr>
<tr><td>Types</td><td>diffusion, osmosis, facilitated diffusion</td><td>pumps, cotransport, exocytosis, endocytosis</td></tr></table>`;
const endoTable=`<table class="cmp sum"><tr><td></td><th style="background:#c87a3a">Phagocytosis</th><th style="background:#2f8fff">Pinocytosis</th><th style="background:#8a4dff">Receptor-mediated</th></tr>
<tr><td>Takes in</td><td>particles ("cell eating")</td><td>extracellular fluid ("cell drinking")</td><td>a specific substance</td></tr><tr><td>Specific?</td><td>particles</td><td>nonspecific</td><td>specific (receptors)</td></tr>
<tr><td>How</td><td>pseudopodia → food vacuole → lysosome</td><td>protein-coated vesicle</td><td>receptors cluster in a coated vesicle</td></tr></table>`;
const INFO=[
 `<h2>Selective permeability</h2><div class="where">📍 Topic 2.5</div><ul>
  <li>Some substances cross the membrane more easily than others.</li>
  <li><b>Easy passage:</b> small, nonpolar, hydrophobic molecules: hydrocarbons, CO₂, O₂, N₂.</li>
  <li><b>Difficult or protein-assisted passage:</b> hydrophilic, polar molecules, large molecules, ions: sugars, water.</li></ul>`,
 `<h2>Passive vs active</h2><div class="where">📍 two main types</div>${paTable}
  <div class="term"><b>Passive transport</b> is involved in the import of materials and export of waste.</div>`,
 `<h2>Diffusion</h2><div class="where">📍 passive transport</div><ul>
  <li>Spontaneous process resulting from the <b>constant motion</b> of molecules.</li>
  <li>Substances move from <b>high to low</b> concentration.</li>
  <li>They move <b>down the concentration gradient</b>.</li></ul>`,
 `<h2>Diffusion across a membrane</h2><div class="where">📍 passive transport</div><ul>
  <li>Molecules diffuse <b>directly across</b> the membrane.</li>
  <li><b>Different rates</b> of diffusion for different molecules.</li>
  <li>Even with diffusion, the membrane is still <b>selectively permeable</b>.</li></ul>`,
 `<h2>Osmosis</h2><div class="where">📍 passive transport</div><ul>
  <li><b>Osmosis:</b> the diffusion of <b>water</b> across a selectively permeable membrane.</li>
  <li>Maintaining <b>water balance</b> is crucial for the survival of all organisms.</li></ul>`,
 `<h2>Facilitated diffusion</h2><div class="where">📍 passive transport</div><ul>
  <li>Diffusion of molecules through the membrane via <b>transport proteins</b>.</li>
  <li>Increases the rate of diffusion for <b>small ions, water, carbohydrates</b>.</li>
  <li>Two categories: <b>channel</b> and <b>carrier</b> proteins; each is <b>specific</b>.</li>
  <li>Still <b>passive</b>: substances move <b>down</b> their gradient and <b>no energy</b> is required.</li></ul>`,
 `<h2>Channel proteins</h2><div class="where">📍 facilitated diffusion</div><ul>
  <li>Provide a channel for molecules and ions to pass; the channel is <b>hydrophilic</b>.</li>
  <li>Many are <b>gated channels</b>: they only allow passage when there is a <b>stimulus</b>.</li>
  <li><b>Aquaporins:</b> specific channel proteins for <b>water</b>.</li></ul>`,
 `<h2>Carrier proteins</h2><div class="where">📍 facilitated diffusion</div><ul>
  <li>Undergo <b>conformational changes</b> for substances to pass.</li></ul>`,
 `<h2>Active transport</h2><div class="where">📍 Topic 2.6</div><ul>
  <li>Transport of a molecule that <b>requires energy</b> because it moves a solute <b>against</b> its concentration gradient.</li>
  <li>Types: <b>pumps, cotransport, exocytosis, endocytosis</b>.</li></ul>`,
 `<h2>ATP powers the pump</h2><div class="where">📍 adenosine triphosphate</div><ul>
  <li><b>ATP:</b> energy source used by cells; used in active transport.</li>
  <li>ATP transfers its <b>terminal phosphate group</b> to the transport protein.</li>
  <li>This changes the protein's shape (<b>conformational change</b>) to better move a substance.</li></ul>`,
 `<h2>Pumps & membrane potential</h2><div class="where">📍 active transport</div><ul>
  <li>Pumps maintain the <b>membrane potential</b>: unequal concentrations of ions across the membrane → an <b>electrical charge</b>.</li>
  <li>The <b>cytoplasm is relatively negative</b> compared to the extracellular fluid.</li>
  <li><b>Electrogenic pumps:</b> generate voltage across membranes, which can later be used as an energy source.</li></ul>`,
 `<h2>Sodium-potassium pump</h2><div class="where">📍 animal cells</div><ul>
  <li>Animal cells: <b>low Na⁺ inside</b> (vs outside), <b>high K⁺ inside</b> (vs outside).</li>
  <li>① Pump has an affinity for <b>Na⁺</b>; 3 Na⁺ bind.</li>
  <li>② <b>ATP phosphorylates</b> the pump → conformational change → 3 Na⁺ pumped <b>out</b>.</li>
  <li>③ New shape has an affinity for <b>K⁺</b>; 2 K⁺ bind; the phosphate is released.</li>
  <li>④ Pump returns to its original shape → 2 K⁺ released <b>in</b>.</li>
  <li>Result: <b>+1 net charge</b> to the extracellular fluid per cycle.</li></ul>`,
 `<h2>Proton pump</h2><div class="where">📍 plants, fungi, bacteria</div><ul>
  <li>Pumps <b>H⁺ out</b> of the cell (uses energy).</li>
  <li>Builds an H⁺ gradient (an electrochemical gradient) used for other work.</li></ul>`,
 `<h2>Cotransport</h2><div class="where">📍 active transport</div><ul>
  <li>Coupling of a <b>favorable</b> movement of one substance (downhill diffusion) with an <b>unfavorable</b> movement of another (uphill transport).</li>
  <li>Plants use cotransport for <b>sugars and amino acids</b>.</li>
  <li><b>Sucrose-H⁺ cotransporter:</b> sucrose enters against its gradient only if coupled with H⁺ diffusing down its electrochemical gradient.</li></ul>`,
 `<h2>Exocytosis</h2><div class="where">📍 Topic 2.8 · large molecules</div><ul>
  <li><b>Exocytosis:</b> secretion of molecules via <b>vesicles</b> that fuse to the plasma membrane.</li>
  <li>Vesicles fuse by forming a bilayer; contents are released to the extracellular fluid.</li>
  <li>Example: nerve cells releasing <b>neurotransmitters</b>.</li></ul>`,
 `<h2>Phagocytosis</h2><div class="where">📍 endocytosis</div><ul>
  <li><b>Endocytosis:</b> uptake of molecules in vesicles formed from the plasma membrane (opposite of exocytosis).</li>
  <li><b>Phagocytosis:</b> cell engulfs particles to be digested by lysosomes.</li>
  <li>Surrounds the particle with <b>pseudopodia</b> → <b>food vacuole</b> → fuses with a <b>lysosome</b>.</li></ul>`,
 `<h2>Pinocytosis</h2><div class="where">📍 endocytosis</div><ul>
  <li><b>Nonspecific</b> uptake of extracellular fluid containing dissolved molecules.</li>
  <li>Taken in by a <b>protein-coated vesicle</b>; the coat helps mediate transport.</li></ul>`,
 `<h2>Receptor-mediated endocytosis</h2><div class="where">📍 endocytosis</div><ul>
  <li><b>Specific</b> uptake: solutes bind to <b>receptors</b> on the plasma membrane.</li>
  <li>Allows uptake of <b>large quantities</b> of a specific substance.</li>
  <li>Bound solutes cluster in a <b>coated vesicle</b> taken into the cell.</li></ul>${endoTable}`,
 `<h2>Putting it all together</h2><div class="where">📍 Topics 2.5, 2.6, 2.8</div>${paTable}`,
 `<h2>Recap</h2><ul><li><b>Passive:</b> diffusion, osmosis, facilitated diffusion (channels, aquaporins, carriers)</li><li><b>Active:</b> ATP; pumps (Na⁺/K⁺ 3 out, 2 in; proton pump), cotransport</li><li>Membrane potential: cytoplasm negative</li><li><b>Bulk:</b> exocytosis; phagocytosis, pinocytosis, receptor-mediated endocytosis</li></ul>
  <div class="quiz"><b>Next:</b> press 📝 to label the diagram, try practice questions, and practice the FRQs!</div>`
];
const CARDS=[
  {a:24.4,b:30,html:`<div class="pixhead">WHO GETS THROUGH?</div><div class="oil"><div class="r"><big>EASY</big>small, nonpolar: O₂, CO₂, N₂, hydrocarbons</div><div class="o"><big>HARD</big>polar, large, ions: sugars, water</div></div>`},
  {a:48.4,b:54,html:`<div class="pixhead">TWO TYPES OF TRANSPORT</div>${paTable}`},
  {a:140.4,b:148,html:`<div class="pixhead">FACILITATED DIFFUSION</div><div class="row">${ch('c-pas','channel proteins','hydrophilic tunnel · gated · aquaporins')}${ch('c-pas','carrier proteins','change shape')}</div><div class="sub">Still <b>passive</b>: down the gradient, no energy.</div>`},
  {a:290.4,b:296,html:`<div class="pixhead">SODIUM-POTASSIUM PUMP</div><div class="row">${ch('c-na','3 Na⁺ OUT')}${ch('c-k','2 K⁺ IN')}${ch('c-atp','1 ATP')}${op('→')}${ch('c-act','+1 net charge outside')}</div>`},
  {a:333.4,b:340,html:`<div class="pixhead">SUCROSE-H⁺ COTRANSPORTER</div><div class="row">${ch('c-h','H⁺ IN','downhill (favorable)')}${op('+')}${ch('c-suc','sucrose IN','uphill (unfavorable)')}</div>`},
  {a:426.4,b:432,html:`<div class="pixhead">ENDOCYTOSIS</div>${endoTable}`},
  {a:450.4,b:458,html:`<div class="pixhead">PASSIVE VS ACTIVE</div>${paTable}`}
];
//@@SCENES
const eyeT=[];
/* ---------- membrane & transport protein models ---------- */
function slabMembrane(x0,x1,o={}){return lipidBilayer(x0,x1,o.z0||-2.2,o.z1||2.2,{sp:0.75,skip:o.skip,head:o.head||'#5aa0ff',head2:'#ff9f1c',core:false});}
function channelProt(col='#2fa36b',o={}){const g=new THREE.Group();const mat=flashMat(col);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;const c=new THREE.Mesh(capsuleGeo(0.36,2.6),mat);c.position.set(Math.cos(a)*0.85,0,Math.sin(a)*0.85);g.add(c);}
  const lining=new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.5,3.2,18,1,true),toon(o.hour?'#9fd8ff':'#bff0ff',{side:THREE.DoubleSide,transparent:true,opacity:0.6}));g.add(lining);
  let gate=null;if(o.gate){gate=new THREE.Group();gate.position.set(-0.85,1.9,0);const lid=lobe(0.85,0,0,0.95,0.22,0.95,o.gateCol||'#ff6fae');gate.add(lid);g.add(gate);}
  g.userData={mat,gate};return g;}
function carrierProt(col='#ff9f4a'){const g=new THREE.Group();const m=flashMat(col);const L=new THREE.Group(),R=new THREE.Group();[L,R].forEach((h,i)=>{const sd=i?1:-1;const lb=lobe(sd*0.7,0,0,0.75,1.9,1.0,null,m);h.add(lb);g.add(h);});
  g.userData={L,R,mat:m,set:k=>{L.rotation.z=lerp(-0.28,0.28,k);R.rotation.z=-lerp(-0.28,0.28,k);}};g.userData.set(0);return g;}
function pumpProt(col='#8a4dff'){const g=carrierProt(col);g.userData.L.children[0].scale.set(0.85,2.3,1.1);g.userData.R.children[0].scale.set(0.85,2.3,1.1);return g;}
function hIon(){return ionBall('H','⁺',0.3,'#ff4f9a');}
function naIon(){return ionBall('Na','⁺',0.42,'#9b6bff');}
function kIon(){return ionBall('K','⁺',0.5,'#e0a000');}
function atpMini(){const g=atpLabeled(3);g.scale.setScalar(0.7);return g;}
function coatedPit(n=10,col='#2f8fff'){const g=new THREE.Group();for(let i=0;i<n;i++){const a=Math.PI+i/(n-1)*Math.PI;const c=new THREE.Mesh(new THREE.TetrahedronGeometry(0.22),toon(col));c.position.set(Math.cos(a)*1.25,Math.sin(a)*1.25,0);g.add(c);}return g;}

/* ============================================================
   SCENE: PERMEABILITY (0–54)
   ============================================================ */
function buildPerm(){
  const S=mkScene('#dff3ff','#fff4ea',0xeef4f4,'#c8d8e0');const s=S.scene;const O=0;
  const mem=slabMembrane(-10,10);s.add(mem);
  const out=textSprite('OUTSIDE','#2f8fff','#fff',0.55);out.position.set(8,4.4,1);s.add(out);const inn=textSprite('INSIDE','#d6336c','#fff',0.55);inn.position.set(8,-4.4,1);s.add(inn);
  const easy=[];[['O₂',()=>o2Model()],['CO₂',()=>co2Model()],['N₂',()=>{const g=new THREE.Group();[-1,1].forEach(sx=>{const a=atom('N',0.26,{label:false});a.position.x=sx*0.3;g.add(a);});return g;}],['C₃H₈',()=>carbonChain(3)]].forEach(([n,f],i)=>{for(let k=0;k<2;k++){const m=f();m.scale.setScalar(0.8);s.add(m);easy.push({m,x:1.6+i*1.4+k*0.6,ph:(i*2+k)/8});}});
  const hard=[];[()=>naIon(),()=>ionBall('Cl','⁻',0.5),()=>waterMol({s:0.55}),()=>sugarSprite(1)].forEach((f,i)=>{for(let k=0;k<2;k++){const m=f();s.add(m);hard.push({m,x:7.6+i*1.2+k*0.5,ph:(i*2+k)/8});}});
  // hill analogy
  const HX=30;const hill=new THREE.Mesh(new THREE.ConeGeometry(6,5,4),toon('#8bc34a'));hill.rotation.y=Math.PI/4;hill.position.set(HX,-3.4,-2);s.add(hill);const ground=floorDisc(s,'#c9efb0',-6,30,HX);
  const ballP=ball(0.6,'#2fa36b'),ballA=ball(0.6,'#ff6fae');s.add(ballP,ballA);const atpH=atpMini();s.add(atpH);
  [[0.4,'boing'],[6.2,'pop'],[12.4,'whoosh'],[18.2,'buzz'],[24.2,'buzz'],[31,'pop'],[36.2,'whoosh'],[48.2,'zap']].forEach(([a,b])=>evG(a,b));
  S.labels=[['SELECTIVELY PERMEABLE',V3(0,6.2,0),6.2,30,'#ff6fae','huge'],['small & nonpolar: EASY 💨',V3(4,3.6,2.4),12.4,30,'#2fa36b','big hot'],['polar, large, ions: HARD ✋',V3(9.6,5,2.4),18.2,30,'#d6336c','big hot'],
    ['PASSIVE: downhill, no energy',V3(HX-3,4.2,0),36.2,54,'#2fa36b','big hot'],['ACTIVE: uphill, needs energy ⚡',V3(HX+3,4.2,0),48.2,54,'#ff6fae','big hot']];
  const cam=[K(0,[-1.5,3,20],[-1.5,0.4,0]),K(12,[2.6,3,20],[2.6,0.6,0]),K(30,[2.6,3,20],[2.6,0.6,0]),K(31.6,[HX,1,18],[HX,-1,0]),K(54,[HX,1,17],[HX,-1,0])];
  S.update=(t,rt)=>{
    easy.forEach(o=>{o.m.visible=t>12&&t<31;const k=(rt*0.22+o.ph)%1;o.m.position.set(o.x,lerp(4.6,-4.6,k),0.6);o.m.rotation.set(rt,rt*0.6,0);});
    hard.forEach(o=>{o.m.visible=t>18&&t<31;const k=(rt*0.35+o.ph)%1;const y=3.6-Math.abs(Math.sin(k*Math.PI))*1.8;o.m.position.set(o.x,y,0.6);if(o.m.rotation)o.m.rotation.z=rt;});
    const hv=t>30.6;hill.visible=ground.visible=hv;
    const kp=((t-36)*0.25)%1;ballP.visible=hv&&t>36;ballP.position.set(HX-0.3-kp*5.2,-0.9-kp*4.6+0.6,0.6);
    const ka=t>48?Math.min(1,(t-48.2)*0.25):0;ballA.visible=hv&&t>48;ballA.position.set(HX+5.5-ka*5.2,-5.4+ka*4.6+0.6,0.6);atpH.visible=ballA.visible;atpH.position.copy(ballA.position).add(V3(1.2,-0.4,0.4));
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: PASSIVE (54–194): diffusion, osmosis, facilitated, channels, carriers
   ============================================================ */
function buildPassive(){
  const S=mkScene('#e6fff2','#eef6ff',0xeef8f2,'#b8d8c8');const s=S.scene;const O=54;
  // diffusion box
  const box=new THREE.Mesh(G.box,toon('#ffffff',{transparent:true,opacity:0.25,depthWrite:false}));box.scale.set(14,8,4);box.position.set(0,0.4,0);s.add(box);
  box.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1,1,1)),new THREE.LineBasicMaterial({color:'#16351f'})));
  const dye=[];for(let i=0;i<70;i++){const b=ball(0.17,'#ff6fae');s.add(b);dye.push({b,s0:V3(-6+rr(0,2.6),rr(-3.3,4.1),rr(-1.6,1.6)),s1:V3(rr(-6.6,6.6),rr(-3.3,4.1),rr(-1.6,1.6)),ph:rr(0,6)});}
  const grad=new THREE.Mesh(G.box,new THREE.MeshBasicMaterial({vertexColors:false,color:'#ff6fae',transparent:true,opacity:0.0}));
  const gArrow=arrow3(V3(-5,5.4,0),V3(5,5.4,0),0.15,'#ff6fae');s.add(gArrow);
  // membrane crossing
  const MX=26;const mem=slabMembrane(-8,8,{skip:(x,z)=>false});mem.rotation.z=Math.PI/2;mem.position.set(0,0,0);const memG=new THREE.Group();memG.add(mem);memG.position.set(MX,0,0);s.add(memG);
  const crossers=[];for(let i=0;i<14;i++){const m=i%2?o2Model():co2Model();m.scale.setScalar(0.7);s.add(m);crossers.push({m,ph:i/14,fast:i%2===0,y:rr(-6,6),z:rr(-1.5,1.5)});}
  // osmosis U
  const OX=52;const tank=new THREE.Mesh(G.box,toon('#7cc8ff',{transparent:true,opacity:0.3,depthWrite:false}));tank.scale.set(14,8,4);tank.position.set(OX,0,0);s.add(tank);
  const smem=new THREE.Mesh(G.box,toon('#ffd23f',{transparent:true,opacity:0.7}));smem.scale.set(0.3,8,4);smem.position.set(OX,0,0);s.add(smem);
  const sol=[];for(let i=0;i<14;i++){const b=sugarSprite(0.8);s.add(b);sol.push({b,p:V3(OX+rr(1,6.4),rr(-3.4,3.4),rr(-1.5,1.5)),ph:rr(0,6)});}
  const ws=[];for(let i=0;i<12;i++){const w=waterMol({s:0.42});s.add(w);ws.push({w,ph:i/12,y:rr(-3.4,3.4),z:rr(-1.5,1.5)});}
  const lvlL=new THREE.Mesh(G.box,toon('#2f8fff',{transparent:true,opacity:0.35}));s.add(lvlL);const lvlR=lvlL.clone();lvlR.material=toon('#2f8fff',{transparent:true,opacity:0.35});s.add(lvlR);
  // facilitated diffusion membrane with channel, aquaporin, carrier
  const FX=80;const fm=slabMembrane(FX-11,FX+11,{skip:(x,z)=>(Math.abs(x-(FX-6))<1.6||Math.abs(x-FX)<1.6||Math.abs(x-(FX+6))<1.9)&&Math.abs(z)<1.8});s.add(fm);
  const chan=channelProt('#2fa36b',{gate:true});chan.position.set(FX-6,0,0);s.add(chan);const aqua=channelProt('#2f8fff',{hour:true});aqua.position.set(FX,0,0);s.add(aqua);const carr=carrierProt('#ff9f4a');carr.position.set(FX+6,0,0);s.add(carr);
  const ionsC=[];for(let i=0;i<6;i++){const m=ionBall('Na','⁺',0.34,'#9b6bff');s.add(m);ionsC.push({m,ph:i/6});}
  const wq=[];for(let i=0;i<8;i++){const w=waterMol({s:0.42});s.add(w);wq.push({w,ph:i/8});}
  const glc=[];for(let i=0;i<2;i++){const g=sugarSprite(1.1);s.add(g);glc.push({g,ph:i/2});}
  const fOut=textSprite('HIGH concentration','#2fa36b','#fff',0.5);fOut.position.set(FX-8.4,4.2,1);s.add(fOut);const fIn=textSprite('LOW concentration','#6b7c93','#fff',0.5);fIn.position.set(FX-8.4,-4.2,1);s.add(fIn);
  [[55,'pop'],[60.2,'whoosh'],[67.2,'ding'],[81,'pop'],[86.2,'pew'],[92.2,'ding'],[101,'pop'],[106.2,'blip'],[112.2,'bling'],[123,'pop'],[128.2,'ding'],[134.2,'ding'],[140.2,'bling'],[149,'pop'],[154.2,'boop'],[160.2,'bling'],[173,'pop'],[178.2,'boing'],[186.2,'boing']].forEach(([a,b])=>evG(a,b));
  S.labels=[['DIFFUSION',V3(0,6.8,0),54.8,80,'#2fa36b','huge'],['HIGH',V3(-4.8,-4.4,2),60.2,80,'#ff6fae','big hot'],['LOW',V3(4.8,-4.4,2),60.6,80,'#6b7c93','big hot'],['DOWN the concentration gradient',V3(0,5.6,1),67.2,80,'#ff6fae','big'],
    ['straight through the membrane',V3(MX,6.2,0),80.8,100,'#2fa36b','big hot'],['different rates',V3(MX,-6.4,1),86.2,92,'#2f8fff','big'],
    ['OSMOSIS 💧',V3(OX,5.4,0),100.8,122,'#2f8fff','huge'],['solute can\'t cross',V3(OX+3.6,-4.6,2),106.2,112,'#e08a00','big'],['water moves toward MORE solute →',V3(OX-1,4.2,2),106.6,122,'#2f8fff','big hot'],['selectively permeable membrane',V3(OX,-5.6,2),101.4,106,'#c79a00','big'],
    ['FACILITATED DIFFUSION',V3(FX,6.6,0),122.8,148,'#2fa36b','huge'],['CHANNEL',V3(FX-6,3.6,1.4),134.2,172,'#2fa36b','big hot'],['CARRIER',V3(FX+6,3.6,1.4),134.6,194,'#ff7a2f','big hot'],
    ['GATED: opens on a stimulus',V3(FX-6,4.8,1.4),154.2,160,'#ff6fae','big'],['AQUAPORIN: water only',V3(FX,3.6,1.4),160.2,172,'#2f8fff','big hot'],['CONFORMATIONAL CHANGE',V3(FX+6,-3.8,1.6),178.2,194,'#ff7a2f','big hot']];
  const cam=[K(54,[0,1.5,20],[0,0.4,0]),K(80,[0,1.5,19],[0,0.4,0]),K(81.4,[MX,1,20],[MX,0,0]),K(100,[MX,1,19],[MX,0,0]),K(101.4,[OX,1,20],[OX,0,0]),K(122,[OX,1,19],[OX,0,0]),K(123.4,[FX,2.6,25],[FX,0,0]),K(148,[FX,2.6,24],[FX,0,0]),
    K(149.4,[FX-5,1.6,14],[FX-5,0,0]),K(159.6,[FX-5,1.6,14],[FX-5,0,0]),K(160.6,[FX,1.6,13],[FX,0,0]),K(172,[FX,1.6,13],[FX,0,0]),K(173.4,[FX+5.4,1.6,14],[FX+5.4,0,0]),K(194,[FX+5.4,1.6,14],[FX+5.4,0,0])];
  S.update=(t,rt)=>{
    const dv=t<80.4;box.visible=gArrow.visible=dv;gArrow.visible=dv&&t>67;const spread=sm(seg(t,60.2,74));
    dye.forEach(o=>{o.b.visible=dv;o.b.position.lerpVectors(o.s0,o.s1,spread).add(V3(Math.sin(rt*3+o.ph)*0.12,Math.cos(rt*2.6+o.ph)*0.12,0));});
    const mv=t>80.4&&t<100.4;memG.visible=mv;crossers.forEach(o=>{o.m.visible=mv;const k=(rt*(o.fast?0.3:0.12)+o.ph)%1;o.m.position.set(MX+lerp(-7,7,k),o.y,o.z);o.m.rotation.set(rt,rt*0.6,0);});
    const ov=t>100.4&&t<122.4;tank.visible=smem.visible=lvlL.visible=lvlR.visible=ov;const shift=sm(seg(t,106.4,118));
    sol.forEach(o=>{o.b.visible=ov;o.b.position.copy(o.p).add(V3(Math.sin(rt+o.ph)*0.3,Math.cos(rt*0.8+o.ph)*0.3,0));});
    ws.forEach(o=>{o.w.visible=ov;const k=(rt*0.25+o.ph)%1;o.w.position.set(OX+lerp(-6,6,k),o.y,o.z);o.w.rotation.set(rt+o.ph,rt,0);});
    const hL=lerp(6,4.6,shift),hR=lerp(6,7.4,shift);lvlL.scale.set(6.8,hL,3.9);lvlL.position.set(OX-3.5,-4+hL/2,0);lvlR.scale.set(6.8,hR,3.9);lvlR.position.set(OX+3.5,-4+hR/2,0);
    const fv=t>122.4;fm.visible=chan.visible=aqua.visible=carr.visible=fOut.visible=fIn.visible=fv;
    const open=t<154?1:(Math.sin((t-154)*1.3)>0?1:0);if(chan.userData.gate)chan.userData.gate.rotation.z=lerp(chan.userData.gate.rotation.z,open?1.2:0,0.15);
    ionsC.forEach(o=>{o.m.visible=fv&&t>128;const k=(rt*0.3+o.ph)%1;const inside=k>0.4&&k<0.6;const blocked=!open&&k>0.3;o.m.position.set(FX-6+(inside?0:Math.sin(o.ph*20)*1.4),blocked?2.6+Math.sin(rt*4+o.ph*10)*0.2:lerp(4.2,-4.2,k),0.4);});
    wq.forEach(o=>{o.w.visible=fv&&t>128;const k=(rt*0.3+o.ph)%1;const inT=k>0.35&&k<0.65;o.w.position.set(FX+(inT?0:Math.sin(o.ph*30)*1.4),lerp(4.2,-4.2,k),0.3);o.w.rotation.set(0,rt,inT?Math.PI/2:rt);});
    const ck=((rt*0.25)%1);const st=ck<0.5?sm(seg(ck,0.15,0.4)):1-sm(seg(ck,0.65,0.9));carr.userData.set(t<178?0:st);
    glc.forEach((o,i)=>{o.g.visible=fv&&t>128&&(t<178||i===0);let y;if(t<178)y=lerp(4,-4,(rt*0.2+o.ph)%1);else{const k=(rt*0.25)%1;y=k<0.15?lerp(4,1,k/0.15):k<0.5?lerp(1,0.3,(k-0.15)/0.35):k<0.65?lerp(0.3,-0.3,(k-0.5)/0.15):lerp(-0.3,-4,(k-0.65)/0.35);}o.g.position.set(FX+6,y,0.9);});
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: ACTIVE (194–340): uphill, ATP, membrane potential, Na/K pump, proton pump, cotransport
   ============================================================ */
function buildActive(){
  const S=mkScene('#ffeef6','#f2ecff',0xf6eef6,'#d8c8e0');const s=S.scene;const O=194;
  const PX=0;const mem=slabMembrane(PX-12,PX+12,{skip:(x,z)=>Math.abs(x-PX)<1.9&&Math.abs(z)<1.9,head:'#7fb0ff'});s.add(mem);
  const pump=pumpProt('#8a4dff');pump.position.set(PX,0,0);s.add(pump);
  const outT=textSprite('EXTRACELLULAR FLUID','#2f8fff','#fff',0.5);outT.position.set(PX-8,4.6,1);s.add(outT);const inT=textSprite('CYTOPLASM','#d6336c','#fff',0.5);inT.position.set(PX-8,-4.6,1);s.add(inT);
  const bgNa=[],bgK=[];for(let i=0;i<10;i++){const n=naIon();n.scale.setScalar(0.8);s.add(n);bgNa.push({n,p:V3(PX+rr(-11,11),rr(3,5.4),rr(-1.6,1.6)),ph:rr(0,6)});}for(let i=0;i<3;i++){const n=naIon();n.scale.setScalar(0.8);s.add(n);bgNa.push({n,p:V3(PX+rr(-11,11),rr(-5.4,-3),rr(-1.6,1.6)),ph:rr(0,6)});}
  for(let i=0;i<10;i++){const k=kIon();k.scale.setScalar(0.8);s.add(k);bgK.push({k,p:V3(PX+rr(-11,11),rr(-5.4,-3),rr(-1.6,1.6)),ph:rr(0,6)});}for(let i=0;i<3;i++){const k=kIon();k.scale.setScalar(0.8);s.add(k);bgK.push({k,p:V3(PX+rr(-11,11),rr(3,5.4),rr(-1.6,1.6)),ph:rr(0,6)});}
  const charges=[];for(let i=0;i<8;i++){const p=chargeTag('+','#d6336c',0.9);s.add(p);charges.push({p,x:PX-10+i*2.8,y:2.6});const m=chargeTag('−','#2f6fd0',0.9);s.add(m);charges.push({p:m,x:PX-10+i*2.8,y:-2.6});}
  const na3=[0,1,2].map(()=>{const n=naIon();s.add(n);return n;}),k2=[0,1].map(()=>{const k=kIon();s.add(k);return k;});
  const atp=atpMini();s.add(atp);const pg=phosphate();pg.scale.setScalar(1.4);withLabel(pg,'P','#ff9f1c','#3a1d00',0.34,0.5);s.add(pg);const adp=atpLabeled(2);adp.scale.setScalar(0.7);s.add(adp);
  const hillB=new THREE.Group();hillB.position.set(PX+30,0,0);s.add(hillB);{const h=new THREE.Mesh(new THREE.ConeGeometry(5,4.4,4),toon('#ff9ec4'));h.rotation.y=Math.PI/4;h.position.y=-2.4;hillB.add(h);}const pushB=ball(0.55,'#ff6fae');hillB.add(pushB);const pushA=atpMini();hillB.add(pushA);
  // proton pump + cotransport
  const CX=56;const cm=slabMembrane(CX-11,CX+11,{skip:(x,z)=>(Math.abs(x-(CX-4))<1.9||Math.abs(x-(CX+4))<1.9)&&Math.abs(z)<1.9});s.add(cm);
  const pp=pumpProt('#ff4f9a');pp.position.set(CX-4,0,0);s.add(pp);const co=carrierProt('#e08a00');co.position.set(CX+4,0,0);s.add(co);
  const hs=[];for(let i=0;i<16;i++){const h=hIon();s.add(h);hs.push({h,ph:i/16,p:V3(CX+rr(-10,10),rr(3,5.6),rr(-1.6,1.6))});}
  const pumpH=[0,1,2].map(()=>{const h=hIon();s.add(h);return h;});const coH=hIon();s.add(coH);const coS=sugarSprite(1.0);s.add(coS);const atp2=atpMini();s.add(atp2);
  const sucBg=[];for(let i=0;i<8;i++){const sp=sugarSprite(0.7);s.add(sp);sucBg.push({sp,p:V3(CX+rr(-10,10),rr(-5.6,-3),rr(-1.6,1.6))});}for(let i=0;i<2;i++){const sp=sugarSprite(0.7);s.add(sp);sucBg.push({sp,p:V3(CX+rr(-10,10),rr(3,5.6),rr(-1.6,1.6))});}
  [[195,'pop'],[200.2,'ding'],[206.2,'boing'],[217,'pop'],[222.4,'bling'],[228.2,'zap'],[239,'pop'],[244.2,'blip'],[250.2,'ding'],[256.2,'zap'],[263,'pop'],[268.6,'pop'],[269.4,'pop'],[270.2,'pop'],[272,'zap'],[273.6,'whoosh'],[276.2,'pew'],[279.4,'pop'],[280.2,'pop'],[282.8,'boop'],[285.4,'whoosh'],[287.6,'pew'],[290.2,'fanfare'],[297,'pop'],[302.2,'zap'],[315,'pop'],[326.2,'whoosh'],[333.2,'bling']].forEach(([a,b])=>evG(a,b));
  S.labels=[['ACTIVE TRANSPORT ⚡',V3(PX+30,5.6,0),194.8,216,'#ff6fae','huge'],['against the gradient: needs energy',V3(PX+30,-5.6,1),195.4,216,'#ff6fae','big'],
    ['ATP 🔋',()=>atp.position.clone().add(V3(0,1,0.4)),217,228,'#ffb703','big hot'],['phosphate → pump: SHAPE CHANGE',V3(PX,4.6,1.6),228.2,238,'#ff9f1c','big hot'],
    ['MEMBRANE POTENTIAL',V3(PX,6.6,0),238.8,262,'#8a4dff','huge'],['cytoplasm: relatively NEGATIVE',V3(PX+5,-4.6,1.6),250.2,262,'#2f6fd0','big hot'],['ELECTROGENIC PUMP',V3(PX,3.6,1.8),256.2,262,'#8a4dff','big hot'],
    ['Na⁺/K⁺ PUMP',V3(PX,6.4,0),262.8,296,'#8a4dff','huge'],['3 Na⁺ bind',V3(PX+2.6,-2.4,1.6),268.4,273,'#9b6bff','big hot'],['ATP phosphorylates',V3(PX+3.4,-2.2,1.6),271.6,275,'#ffb703','big hot'],['3 Na⁺ OUT ⬆️',V3(PX+2.6,4.2,1.6),275.4,279,'#9b6bff','big hot'],
    ['2 K⁺ bind',V3(PX+2.6,2.6,1.6),279.4,283,'#e0a000','big hot'],['phosphate released',V3(PX+3.4,-2.4,1.6),282.8,285,'#ff9f1c','big'],['2 K⁺ IN ⬇️',V3(PX+2.6,-4.2,1.6),287.4,290,'#e0a000','big hot'],
    ['PROTON PUMP',V3(CX-4,4.4,1.4),296.8,314,'#ff4f9a','big hot'],['H⁺ pumped OUT',V3(CX-4,6,0),302.2,314,'#ff4f9a','big'],['H⁺ gradient (stored energy)',V3(CX+6,6,0),308.2,314,'#ff4f9a','big'],
    ['COTRANSPORT',V3(CX+4,6.2,0),314.8,340,'#e08a00','huge'],['H⁺ downhill',V3(CX+6.6,2.6,1.6),326.2,340,'#ff4f9a','big hot'],['sucrose uphill',V3(CX+6.6,-2.6,1.6),326.6,340,'#e08a00','big hot']];
  const cam=[K(194,[PX+30,1,18],[PX+30,-0.6,0]),K(216,[PX+30,1,17],[PX+30,-0.6,0]),K(217.4,[PX,1.4,17],[PX,0,0]),K(238,[PX,1.4,16],[PX,0,0]),K(239.4,[PX,2,25],[PX,0,0]),K(262,[PX,2,24],[PX,0,0]),K(263.4,[PX+1.4,1,14],[PX+1.4,0,0]),K(296,[PX+1.4,1,13.5],[PX+1.4,0,0]),
    K(297.4,[CX-3,1.4,17],[CX-3,0,0]),K(314,[CX-1,1.4,19],[CX-1,0,0]),K(315.4,[CX+2.4,1.4,17],[CX+2.4,0,0]),K(340,[CX+2.4,1.4,16.5],[CX+2.4,0,0])];
  S.update=(t,rt)=>{
    const hv=t<216.4;hillB.visible=hv;const ka=Math.min(1,Math.max(0,(t-200)*0.12));pushB.position.set(5-ka*4.6,-4.4+ka*4.1+0.55,0.6);pushA.position.copy(pushB.position).add(V3(1.2,-0.4,0.4));
    const pv=t>216.6&&t<296.4;mem.visible=pump.visible=outT.visible=inT.visible=pv;
    bgNa.forEach(o=>{o.n.visible=pv&&t>239;o.n.position.copy(o.p).add(V3(Math.sin(rt+o.ph)*0.3,Math.cos(rt*0.8+o.ph)*0.2,0));});bgK.forEach(o=>{o.k.visible=pv&&t>239;o.k.position.copy(o.p).add(V3(Math.sin(rt+o.ph)*0.3,Math.cos(rt*0.8+o.ph)*0.2,0));});
    charges.forEach(o=>{o.p.visible=pv&&t>244&&t<262.6;o.p.position.set(o.x,o.y+(o.y>0?2:-2),2);});
    // pump state machine
    let k=0;if(t>228&&t<238)k=sm(seg(t,228.4,230.4))-sm(seg(t,234,236));
    else if(t>262){k=sm(seg(t,273.6,275.4))-sm(seg(t,285.4,287.2));}pump.userData.set(k);
    setGlow(pump.userData.mat,t>256&&t<262?0.3+0.2*Math.sin(rt*5):0,[0.8,0.6,1]);
    const naSites=[V3(-0.3,0.5,0.9),V3(0.3,0.5,0.9),V3(0,-0.1,0.9)],kSites=[V3(-0.28,0.2,0.9),V3(0.28,0.2,0.9)];
    na3.forEach((n,i)=>{const bind=sm(seg(t,268.4+i*0.8,269.4+i*0.8)),rel=sm(seg(t,276+i*0.3,278.4+i*0.3));n.visible=t>266&&t<296.4;
      const from=V3(PX-2+i*2,-4.4,0.9),site=naSites[i].clone().add(V3(PX,0,0)),to=V3(PX-2.4+i*2.4,4.6,0.9);n.position.copy(from).lerp(site,bind).lerp(to,rel);});
    k2.forEach((n,i)=>{const bind=sm(seg(t,279.4+i*0.8,280.6+i*0.8)),rel=sm(seg(t,287.6+i*0.4,289.6+i*0.4));n.visible=t>278&&t<296.4;
      const from=V3(PX-1.6+i*3.2,4.6,0.9),site=kSites[i].clone().add(V3(PX,0,0)),to=V3(PX-2+i*4,-4.6,0.9);n.position.copy(from).lerp(site,bind).lerp(to,rel);});
    const a1=t>217&&t<238,a2=t>270.4&&t<274;atp.visible=a1||a2;const ak=a1?sm(seg(t,222.6,227.6)):sm(seg(t,270.6,272));atp.position.set(PX+lerp(5,1.6,ak),-2.4,1.2);atp.rotation.z=Math.sin(rt*2)*0.1;
    const pOn=(t>227.6&&t<235)||(t>272&&t<283.4);pg.visible=pOn||(t>282.6&&t<285);const pFall=sm(seg(t,282.8,284.6));pg.position.set(PX+1.25+pFall*2.4,-1.4-pFall*2.6,1.2);
    adp.visible=(t>227.6&&t<231)||(t>272&&t<275.4);adp.position.set(PX+3+((t>272)?(t-272):(t-227.6))*1.6,-3.2,1.2);
    // proton pump & cotransport
    const cv=t>296.6;cm.visible=pp.visible=co.visible=cv;
    hs.forEach((o,i)=>{o.h.visible=cv&&t>308-((i<8)?6:0);o.h.position.copy(o.p).add(V3(Math.sin(rt+o.ph*6)*0.3,Math.cos(rt*0.9+o.ph*6)*0.2,0));});
    const pk=((rt*0.3)%1);pp.userData.set(cv?(pk<0.5?sm(seg(pk,0.2,0.4)):1-sm(seg(pk,0.7,0.9))):0);
    pumpH.forEach((h,i)=>{h.visible=cv&&t<330;const kk=(pk+i*0.12)%1;h.position.set(CX-4+(i-1)*0.3,kk<0.45?lerp(-4.4,0,kk/0.45):lerp(0,4.4,(kk-0.45)/0.55),1);});
    atp2.visible=cv&&t>302&&t<330;atp2.position.set(CX-4+1.8,-2.2-((rt*0.3)%1)*0.4,1.2);
    const ck=((rt*0.22)%1);co.userData.set(t>326?(ck<0.5?sm(seg(ck,0.25,0.45)):1-sm(seg(ck,0.7,0.9))):1);
    coH.visible=coS.visible=cv&&t>326;const yH=ck<0.25?lerp(4.6,0.4,ck/0.25):ck<0.5?0.4:ck<0.7?lerp(0.4,-4.6,(ck-0.5)/0.2):-4.6;coH.position.set(CX+3.6,yH,1);
    const yS=ck<0.25?lerp(3.8,0.2,ck/0.25):ck<0.5?0.2:ck<0.7?lerp(0.2,-4.6,(ck-0.5)/0.2):-4.6;coS.position.set(CX+4.5,yS,1);
    sucBg.forEach(o=>{o.sp.visible=cv&&t>314;o.sp.position.copy(o.p).add(V3(Math.sin(rt+o.p.x)*0.2,0,0));});
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: BULK (340–432): exocytosis, phagocytosis, pinocytosis, receptor-mediated
   ============================================================ */
function curvedMembrane(R,arc,col='#5aa0ff'){const g=new THREE.Group();const heads=[],tails=[];const n=Math.floor(R*arc/0.55);for(let i=0;i<n;i++){const a=Math.PI/2-arc/2+i/(n-1)*arc;[1,-1].forEach(sd=>{const r=R+sd*1.2;heads.push(M4(Math.cos(a)*r,Math.sin(a)*r,0));tails.push(M4(Math.cos(a)*(R+sd*0.55),Math.sin(a)*(R+sd*0.55),0,0.08,1.0,0.08,0,0,a-Math.PI/2));});}
  g.add(instanced(new THREE.SphereGeometry(0.3,10,8),toon(col),heads));g.add(instanced(G.cyl,toon('#ffd23f'),tails));return g;}
function buildBulk(){
  const S=mkScene('#fff8d6','#eef6ff',0xf6f6e6,'#d8d0a0');const s=S.scene;const O=340;
  // exocytosis: flat membrane at y=3, vesicle rises and fuses
  const EX=0;const em=slabMembrane(EX-10,EX+10,{skip:(x,z)=>Math.abs(x-EX)<1.5&&Math.abs(z)<1.5,z0:-1.5,z1:1.5});em.position.y=3;s.add(em);
  const ves=new THREE.Group();s.add(ves);ves.add(new THREE.Mesh(new THREE.SphereGeometry(1.3,24,16),toon('#9fc8ff',{transparent:true,opacity:0.45})));ves.add(new THREE.Mesh(new THREE.TorusGeometry(1.3,0.18,8,30),toon('#5aa0ff')));
  const nts=[];for(let i=0;i<8;i++){const b=ligandCone('#e0453a',0.5);s.add(b);nts.push({b,o:V3(rr(-0.6,0.6),rr(-0.6,0.6),rr(-0.5,0.5)),d:V3(rr(-3,3),rr(2,4),rr(-1,1))});}
  const axon=new THREE.Mesh(capsuleGeo(2.2,4),toon('#ffd0a8',{transparent:true,opacity:0.35,depthWrite:false}));axon.position.set(EX,-2,-2);s.add(axon);
  // phagocytosis
  const PX=28;const amo=new THREE.Group();amo.position.set(PX-2,-1,0);s.add(amo);const amB=new THREE.Mesh(G.sphere,toon('#7fd8a8',{transparent:true,opacity:0.75}));amB.scale.set(3.4,2.6,1.6);amo.add(amB);const anu=ball(0.9,'#9b6bff');anu.position.set(-1.4,-0.4,0.2);amo.add(anu);
  const pods=[-1,1].map(sd=>{const p=lobe(0,0,0,1.6,0.6,0.7,null,toon('#7fd8a8',{transparent:true,opacity:0.8}));s.add(p);return p;});
  const bac=new THREE.Mesh(capsuleGeo(0.55,1.2),toon('#c87a3a'));bac.rotation.z=Math.PI/2;s.add(bac);const fvac=new THREE.Mesh(new THREE.SphereGeometry(1.2,20,14),toon('#ffd8a8',{transparent:true,opacity:0.4}));s.add(fvac);const lys=lysoMini();s.add(lys);
  function lysoMini(){const g=new THREE.Group();g.add(new THREE.Mesh(G.sphere,toon('#b48cff',{transparent:true,opacity:0.6})));g.children[0].scale.setScalar(0.7);for(let i=0;i<5;i++){const e=new THREE.Mesh(new THREE.TetrahedronGeometry(0.15),toon('#5a2a9a'));e.position.set(rr(-0.3,0.3),rr(-0.3,0.3),rr(-0.3,0.3));g.add(e);}return g;}
  // pinocytosis & receptor-mediated: membrane at y=0 with a pit
  const QX=56;const qm=slabMembrane(QX-10,QX+10,{skip:(x,z)=>Math.abs(x-QX)<2&&Math.abs(z)<2,z0:-1.5,z1:1.5});s.add(qm);
  const pit=curvedMembrane(2.2,Math.PI*1.1);pit.rotation.z=Math.PI;s.add(pit);const coat=coatedPit(12,'#2f8fff');s.add(coat);
  const fluid=[];for(let i=0;i<12;i++){const b=ball(0.16,['#3fd26b','#ff9f1c','#ff6fae'][i%3]);s.add(b);fluid.push({b,p:V3(QX+rr(-6,6),rr(1.8,5),rr(-1,1)),ph:rr(0,6)});}
  const RX=82;const rm=slabMembrane(RX-10,RX+10,{skip:(x,z)=>Math.abs(x-RX)<2&&Math.abs(z)<2,z0:-1.5,z1:1.5});s.add(rm);
  const rpit=curvedMembrane(2.2,Math.PI*1.1);rpit.rotation.z=Math.PI;s.add(rpit);const rcoat=coatedPit(12,'#8a4dff');s.add(rcoat);
  const recs=[];for(let i=0;i<6;i++){const r=new THREE.Group();const st=new THREE.Mesh(G.cyl,toon('#3d4fd6'));st.scale.set(0.1,0.9,0.1);st.position.y=0.45;r.add(st);[-1,1].forEach(sd=>{const p=new THREE.Mesh(G.cyl,toon('#3d4fd6'));p.scale.set(0.08,0.45,0.08);p.position.set(sd*0.15,1.05,0);p.rotation.z=-sd*0.5;r.add(p);});s.add(r);recs.push({r,x0:RX-8+i*3.2});}
  const ligs=[];for(let i=0;i<6;i++){const l=ballLig();s.add(l);ligs.push(l);}function ballLig(){const g=new THREE.Group();g.add(ball(0.26,'#ffb703'));g.add(glow('#ffd23f',1.2,0.5));return g;}
  const others=[];for(let i=0;i<5;i++){const b=new THREE.Mesh(G.box,toon('#6b7c93'));b.scale.setScalar(0.32);s.add(b);others.push({b,p:V3(RX+rr(-8,8),rr(2.4,5),rr(-1,1)),ph:rr(0,6)});}
  [[341,'pop'],[346.2,'whoosh'],[352.2,'pop'],[358.2,'ding'],[365,'pop'],[370.2,'boing'],[376.2,'chomp'],[382.2,'zap'],[389,'pop'],[394.2,'whoosh'],[400.2,'ding'],[409,'pop'],[414.2,'ding'],[420.2,'whoosh'],[426.2,'fanfare']].forEach(([a,b])=>evG(a,b));
  S.labels=[['EXOCYTOSIS 📤',V3(EX,7.4,0),340.8,364,'#2f8fff','huge'],['vesicle',()=>ves.position.clone().add(V3(1.8,0.6,0.8)),346.2,352,'#2f8fff','big'],['fuses with the membrane',V3(EX+4,4.8,1.6),352.2,358,'#5aa0ff','big hot'],['neurotransmitters!',V3(EX,6.2,1),358.2,364,'#e0453a','big hot'],
    ['PHAGOCYTOSIS 🍽️',V3(PX,5.6,0),364.8,388,'#c87a3a','huge'],['pseudopodia',V3(PX+3.6,3,1.6),370.2,376,'#2fa36b','big hot'],['food vacuole',V3(PX+0.4,-3.8,2),376.2,388,'#c87a3a','big hot'],['lysosome',()=>lys.position.clone().add(V3(0,1,0.6)),382.2,388,'#8a4dff','big'],
    ['PINOCYTOSIS 🥤',V3(QX,6.4,0),388.8,408,'#2f8fff','huge'],['nonspecific: takes in fluid',V3(QX,4.8,1),389.4,400,'#2f8fff','big'],['protein-coated vesicle',V3(QX+3.6,-3.4,1.6),394.2,408,'#2f8fff','big hot'],
    ['RECEPTOR-MEDIATED 🎯',V3(RX,6.4,0),408.8,432,'#8a4dff','huge'],['receptors',V3(RX-6.4,-1.6,1.6),414.2,420,'#3d4fd6','big hot'],['coated vesicle',V3(RX+3.6,-3.6,1.6),420.2,432,'#8a4dff','big hot'],['only the SPECIFIC ligand',V3(RX,4.6,1.4),426.2,432,'#ffb703','big hot']];
  const cam=[K(340,[EX,2,18],[EX,1.4,0]),K(364,[EX,2,17],[EX,1.4,0]),K(365.4,[PX,1,18],[PX,0,0]),K(388,[PX,1,17],[PX,0,0]),K(389.4,[QX,1.4,17],[QX,0.4,0]),K(408,[QX,1.4,16],[QX,0.4,0]),K(409.4,[RX,1.4,18],[RX,0.4,0]),K(432,[RX,1.4,17],[RX,0.4,0])];
  S.update=(t,rt)=>{
    const ev=t<364.4;em.visible=axon.visible=ev;const rise=sm(seg(t,346.2,351.6)),fuse=sm(seg(t,352.2,355));ves.visible=ev&&fuse<0.98;ves.position.set(EX,lerp(-3,3-0.6*fuse,rise),0);ves.scale.setScalar(lerp(1,0.2,fuse));
    nts.forEach(o=>{o.b.visible=ev&&t>346;const rel=sm(seg(t,353,357.4));o.b.position.copy(ves.position).add(o.o).lerp(V3(EX,3,0).add(o.d),rel);if(rel>0)o.b.rotation.z=rt+o.o.x;});
    const pv=t>364.6&&t<388.4;amo.visible=pv;const reach=sm(seg(t,370.2,375)),eng=sm(seg(t,375.4,378));
    pods.forEach((p,i)=>{p.visible=pv;const sd=i?1:-1;p.position.set(PX+1.6+reach*1.8,-1+sd*lerp(2.0,0.95,reach)*(1-eng*0.5),0);p.rotation.z=sd*lerp(0.2,0.6,reach);});
    bac.visible=pv;bac.position.set(PX+lerp(6,3.2,sm(seg(t,365,370)))-eng*2.2,-1,0.2);bac.rotation.y=rt;fvac.visible=pv&&eng>0.95;fvac.position.copy(bac.position);
    lys.visible=pv&&t>380;lys.position.copy(bac.position).add(V3(lerp(-2.4,-0.7,sm(seg(t,382.2,384.6))),0.3,0.4));if(t>385)bac.scale.setScalar(1-sm(seg(t,385,388))*0.7);
    const qv=t>388.6&&t<408.4;qm.visible=qv;const dip=sm(seg(t,390,396)),pinch=sm(seg(t,396,401));
    pit.visible=coat.visible=qv;pit.position.set(QX,1.2-dip*1.4-pinch*2.8,0);pit.scale.set(1,lerp(0.25,1,dip),1);coat.position.copy(pit.position);coat.scale.copy(pit.scale);coat.visible=qv&&t>394;
    fluid.forEach((o,i)=>{o.b.visible=qv;const inside=i<5&&dip>0.3;if(inside){o.b.position.set(QX+Math.cos(i*1.3)*0.9,pit.position.y-0.8+Math.sin(i*1.3)*0.6,0.4);}else o.b.position.copy(o.p).add(V3(Math.sin(rt+o.ph)*0.3,0,0));});
    const rv=t>408.6;rm.visible=rv;const cl=sm(seg(t,420.2,423)),rdip=sm(seg(t,421,425)),rpinch=sm(seg(t,425.4,429));
    rpit.visible=rcoat.visible=rv&&t>420;rpit.position.set(RX,1.2-rdip*1.4-rpinch*2.8,0);rpit.scale.set(1,lerp(0.25,1,rdip),1);rcoat.position.copy(rpit.position);rcoat.scale.copy(rpit.scale);
    recs.forEach((o,i)=>{o.r.visible=rv;const x=lerp(o.x0,RX+(i-2.5)*0.75,cl);const y=1.6-(cl>0.5?(rdip*1.4+rpinch*2.8)*(Math.abs(x-RX)<2.2?1:0):0);o.r.position.set(x,Math.abs(x-RX)<2.2&&cl>0.5?pit2y(x):1.6,0.6);});
    function pit2y(x){return rpit.position.y-Math.sqrt(Math.max(0,4.8-(x-RX)**2))*rpit.scale.y+0.9;}
    ligs.forEach((l,i)=>{l.visible=rv&&t>414;const bind=sm(seg(t,414.4+i*0.4,416+i*0.4));const r=recs[i].r.position;l.position.set(lerp(r.x+rr(-0.01,0.01),r.x,bind),lerp(5,r.y+1.35,bind),0.6);});
    others.forEach(o=>{o.b.visible=rv;o.b.position.copy(o.p).add(V3(Math.sin(rt+o.ph)*0.4,Math.cos(rt+o.ph)*0.2,0));o.b.rotation.set(rt,rt,0);});
    setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: TOGETHER (432–458) + FINALE
   ============================================================ */
function buildTogether(fin){
  const S=mkScene(fin?'#ffd9ec':'#fff6dc',fin?'#dcecff':'#e8fbff',0xf0eef6,'#c8d8c8');const s=S.scene;const O=fin?458:432;
  const xs=[-7.5,-2.5,2.5,7.5];const mem=slabMembrane(-12,12,{skip:(x,z)=>xs.some(c=>Math.abs(x-c)<1.8)&&Math.abs(z)<1.8});s.add(mem);
  const ch1=channelProt('#2fa36b');ch1.position.x=xs[1];const aq=channelProt('#2f8fff',{hour:true});aq.position.x=xs[0];const ca=carrierProt('#ff9f4a');ca.position.x=xs[2];const pu=pumpProt('#8a4dff');pu.position.x=xs[3];s.add(ch1,aq,ca,pu);
  const o2=[0,1,2].map(()=>{const m=o2Model();m.scale.setScalar(0.7);s.add(m);return m;});const ws=[0,1].map(()=>{const w=waterMol({s:0.4});s.add(w);return w;});const io=[0,1].map(()=>{const m=naIon();m.scale.setScalar(0.7);s.add(m);return m;});
  const kk=kIon();s.add(kk);const nn=naIon();s.add(nn);const conf=fin?confettiIn(s):null;
  if(!fin)[[433,'pop'],[438.2,'whoosh'],[444.2,'zap'],[450.2,'fanfare']].forEach(([a,b])=>evG(a,b));
  S.labels=fin?[]:[['simple diffusion',V3(-11,3.6,1.6),433,458,'#2fa36b','big'],['aquaporin',V3(xs[0],-3.6,1.6),438.2,458,'#2f8fff','big'],['channel',V3(xs[1],-3.6,1.6),438.6,458,'#2fa36b','big'],['carrier',V3(xs[2],-3.6,1.6),439,458,'#ff7a2f','big'],['Na⁺/K⁺ pump (ATP)',V3(xs[3],-3.6,1.6),444.2,458,'#8a4dff','big hot']];
  S.update=(t,rt)=>{
    o2.forEach((m,i)=>{const k=(rt*0.25+i/3)%1;m.position.set(-11+i*0.8,lerp(4,-4,k),0.5);m.rotation.z=rt;});ws.forEach((w,i)=>{const k=(rt*0.25+i/2)%1;w.position.set(xs[0],lerp(4,-4,k),0.3);w.rotation.y=rt;});
    io.forEach((m,i)=>{const k=(rt*0.3+i/2)%1;m.position.set(xs[1],lerp(4,-4,k),0.4);});const ck=(rt*0.25)%1;ca.userData.set(ck<0.5?sm(seg(ck,0.2,0.4)):1-sm(seg(ck,0.7,0.9)));
    const pk=(rt*0.2)%1;pu.userData.set(pk<0.5?sm(seg(pk,0.2,0.4)):1-sm(seg(pk,0.7,0.9)));nn.position.set(xs[3],pk<0.5?lerp(-4,0,pk*2):lerp(0,4,(pk-0.5)*2),1);kk.position.set(xs[3]+0.4,pk<0.5?lerp(4,0,pk*2):lerp(0,-4,(pk-0.5)*2),1);
    if(conf)conf(t-O,rt);const cx=fin?-4:0;camera.position.set(cx+Math.sin(rt*0.2)*2,2.6,fin?24:21);camera.lookAt(cx,0,0);
  };
  return globalTime(S,O);
}
//@@SCHED
const SCHED=[[0,'perm'],[54,'passive'],[194,'active'],[340,'bulk'],[432,'together'],[458,'finale']];
const CUTS=[[54,'GO WITH THE FLOW!'],[194,'POWER UP!'],[340,'SHIPPING!'],[432,'ALL TOGETHER!'],[458,'TA-DA!']];
//@@PIP
const FIN0=458;
const PIP_JUMPS=[53,99,147,193,237,295,339,387,431,456];
const PIP_SWEAT=[[206,216]],PIP_SHIVER=[];
const PIP_OUTFIT=on=>({goggles:on(30,194),band:on(194,340),explorer:on(340,432),shades:on(432,FIN0)});
//@@QUIZ
const ANS={1:'Simple diffusion',2:'Channel protein',3:'Aquaporin',4:'Carrier protein',5:'Sodium-potassium pump',6:'ATP',7:'Cotransporter',8:'Exocytosis',9:'Phagocytosis',10:'Receptor-mediated endocytosis',11:'Extracellular fluid',12:'Cytoplasm',13:'Concentration gradient'};
const BANK=Object.values(ANS).slice().sort((a,b)=>a.localeCompare(b));
const NBL=Object.keys(ANS).length;
const DIAG_NOTE='The membrane runs across the middle: outside the cell on top, inside on the bottom. Follow each substance across.';
const DIAG=(()=>{
  const F='font-family="Nunito,sans-serif"';
  let lip='';for(let x=24;x<=836;x+=18){if([[120,170],[236,286],[352,402],[468,518],[584,640],[690,740]].some(([a,b])=>x>a&&x<b))continue;lip+=`<circle cx="${x}" cy="238" r="7" fill="#5aa0ff"/><circle cx="${x}" cy="302" r="7" fill="#5aa0ff"/><line x1="${x-2}" y1="245" x2="${x-2}" y2="295" stroke="#e0b000" stroke-width="2.5"/><line x1="${x+2}" y1="245" x2="${x+2}" y2="295" stroke="#e0b000" stroke-width="2.5"/>`;}
  const prot=(x,w,c,extra='')=>`<rect x="${x}" y="222" width="${w}" height="96" rx="16" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="3"/>${extra}`;
  const chan=prot(124,42,'#2fa36b',`<rect x="139" y="222" width="12" height="96" fill="#bff0ff"/>`);
  const aqua=prot(240,42,'#2f8fff',`<path d="M255,222 L261,270 L255,318 L267,318 L261,270 L267,222 z" fill="#bff0ff"/>`);
  const carr=`<path d="M356,230 Q376,270 356,312 L374,312 Q384,270 374,230 z" fill="#ff9f4a"/><path d="M398,230 Q378,270 398,312 L380,312 Q370,270 380,230 z" fill="#ff9f4a"/>`;
  const pump=prot(472,44,'#8a4dff');const co=prot(588,48,'#e08a00');
  const ion=(x,y,c,t)=>`<circle cx="${x}" cy="${y}" r="10" fill="${c}"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="9" font-weight="900" fill="#fff" ${F}>${t}</text>`;
  const ar=(x1,y1,x2,y2,c)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3" marker-end="url(#m${c.slice(1)})"/>`;
  const cols=['#ff3b3b','#2fa36b','#2f8fff','#ff9f4a','#9b6bff','#e0a000','#ff4f9a','#e08a00','#16351f'];
  const defs=cols.map(c=>`<marker id="m${c.slice(1)}" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="${c}"/></marker>`).join('');
  const o2=(x,y)=>`<circle cx="${x-6}" cy="${y}" r="7" fill="#ff3b3b"/><circle cx="${x+6}" cy="${y}" r="7" fill="#ff3b3b"/>`;
  const body=o2(70,180)+o2(70,360)+ar(70,192,70,346,'#ff3b3b')+ion(145,190,'#9b6bff','Na⁺')+ar(145,205,145,370,'#2fa36b')+`<circle cx="261" cy="180" r="9" fill="#2f8fff"/>`+ar(261,192,261,370,'#2f8fff')+`<polygon points="377,170 389,177 389,191 377,198 365,191 365,177" fill="#ffc93c"/>`+ar(377,200,377,372,'#ff9f4a')
   +ion(482,370,'#9b6bff','Na⁺')+ion(506,370,'#9b6bff','Na⁺')+ar(494,354,494,190,'#9b6bff')+ion(480,170,'#e0a000','K⁺')+ion(506,170,'#e0a000','K⁺')+ar(510,190,510,350,'#e0a000')+`<g transform="translate(530,350)"><rect x="0" y="-12" width="46" height="24" rx="10" fill="#ffb703"/><text x="23" y="5" text-anchor="middle" font-size="12" font-weight="900" fill="#3a2400" ${F}>ATP</text></g>`
   +ion(600,180,'#ff4f9a','H⁺')+ar(600,196,600,370,'#ff4f9a')+`<polygon points="624,374 636,381 636,395 624,402 612,395 612,381" fill="#ffc93c"/>`+ar(624,200,624,360,'#e08a00')
   +`<circle cx="715" cy="380" r="26" fill="#ffd0e6" stroke="#ff6fae" stroke-width="4"/>`+[0,1,2].map(i=>`<polygon points="${706+i*8},372 ${712+i*8},380 ${700+i*8},380" fill="#e0453a"/>`).join('')+ar(715,350,715,200,'#16351f')
   +`<path d="M770,236 Q760,170 800,150 Q840,170 830,236" fill="none" stroke="#7fd8a8" stroke-width="10"/><rect x="788" y="150" width="24" height="14" rx="6" fill="#c87a3a"/>`
   +`<path d="M24,140 L24,60" stroke="#16351f" stroke-width="0"/>`;
  const rme=`<path d="M60,452 Q90,500 120,452" fill="none" stroke="#5aa0ff" stroke-width="8"/>`;
  const gradient=`<rect x="34" y="470" width="300" height="20" rx="10" fill="url(#gg)"/><text x="40" y="510" font-size="13" font-weight="800" fill="#16351f" ${F}>high</text><text x="300" y="510" font-size="13" font-weight="800" fill="#16351f" ${F}>low</text>`;
  const rmeArt=`<path d="M600,302 Q600,340 640,346" stroke="#16351f" stroke-width="0"/>`;
  const marks=[[1,30,180],[2,145,110],[3,261,110],[4,377,110],[5,494,110],[6,560,420],[7,612,110],[8,715,440],[9,808,100],[10,812,420],[11,840,40],[12,840,500],[13,186,470]];
  const ptr=[[30,180,58,182],[145,110,145,178],[261,110,261,168],[377,110,377,166],[494,110,494,220],[560,420,552,362],[612,110,612,220],[715,440,715,408],[808,100,804,148],[812,420,790,300],[840,40,800,60],[840,500,800,470],[186,470,186,478]];
  const rmeBox=`<path d="M760,302 Q780,360 800,302" fill="none" stroke="#8a4dff" stroke-width="8"/><circle cx="780" cy="338" r="18" fill="none" stroke="#8a4dff" stroke-width="4" stroke-dasharray="4 3"/><circle cx="780" cy="338" r="6" fill="#ffb703"/>`;
  return `<svg viewBox="0 0 860 540" role="img" aria-label="Diagram: kinds of membrane transport with 13 numbered blanks">
<defs>${defs}<linearGradient id="gg" x1="0" x2="1"><stop offset="0" stop-color="#ff6fae"/><stop offset="1" stop-color="#ffe0ee"/></linearGradient></defs>
<rect x="10" y="10" width="840" height="214" rx="14" fill="#e6f4ff"/><rect x="10" y="316" width="840" height="214" rx="14" fill="#ffeef4"/>
${lip}${chan}${aqua}${carr}${pump}${co}${body}${rmeBox}${gradient}
${ptr.map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#16351f" stroke-width="2.5"/>`).join('')}
${marks.map(([n,x,y])=>`<g class="mk" data-n="${n}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="15" fill="#1d6b2c" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" ${F}>${n}</text></g>`).join('')}
</svg>`;})();
const MCQ=[
 ['Which molecule crosses the membrane most easily by simple diffusion?',['O₂ (small and nonpolar)','Glucose','Na⁺','A large protein'],'Small nonpolar molecules (O₂, CO₂, N₂, hydrocarbons) slip through.',0],
 ['Why do ions have difficulty crossing the plasma membrane on their own?',['They are charged, and the membrane\'s interior is hydrophobic','They are too small','They are nonpolar','They are made of lipids'],'They need protein-assisted passage.',0],
 ['Passive transport…',['Does not require energy because the solute moves down its gradient','Requires ATP','Moves solutes against their gradient','Only moves large molecules'],'It imports materials and exports waste.',1],
 ['Which is NOT passive transport?',['The sodium-potassium pump','Diffusion','Osmosis','Facilitated diffusion'],'Pumps use energy: active transport.',1],
 ['Diffusion is the movement of a substance…',['From high to low concentration (down the gradient)','From low to high concentration','Only through proteins','Only when ATP is added'],'It\'s spontaneous, caused by the constant motion of molecules.',2],
 ['Even when a molecule diffuses directly across a membrane, the membrane…',['Is still selectively permeable','Lets every molecule through at the same rate','Uses ATP','Breaks apart'],'Different molecules diffuse at different rates.',3],
 ['Osmosis is…',['The diffusion of water across a selectively permeable membrane','The pumping of ions','Cell eating','The release of vesicles'],'Water balance is crucial for survival.',4],
 ['In osmosis, water moves toward the side with…',['More solute (less free water)','Less solute','No membrane','More ATP'],'Water diffuses to where solute concentration is higher.',4],
 ['Facilitated diffusion…',['Uses transport proteins but no energy, moving substances down their gradient','Uses ATP to move substances uphill','Only moves O₂','Moves substances in vesicles'],'Still passive transport.',5],
 ['Facilitated diffusion increases the rate of diffusion for…',['Small ions, water and carbohydrates','O₂ and CO₂ only','Steroids','Large proteins'],'They need a protein to pass.',5],
 ['Transport proteins are…',['Specific for the substances they move','Able to move any molecule','Made of carbohydrates','Only found in plants'],'Each one is specific.',5],
 ['A gated channel…',['Only allows passage when there is a stimulus','Is always open','Uses ATP to pump','Moves vesicles'],'Many channel proteins are gated.',6],
 ['Aquaporins are…',['Channel proteins specific for water','Pumps for sodium','Carrier proteins for glucose','Vesicles'],'Water passes through single file.',6],
 ['How do carrier proteins move substances?',['They undergo a conformational change (change shape)','They open a permanent hole','They form vesicles','They break the membrane'],'Grab, change shape, release.',7],
 ['Active transport…',['Requires energy because it moves a solute against its concentration gradient','Never uses proteins','Moves solutes down their gradient','Is the same as osmosis'],'Pumps, cotransport, exocytosis, endocytosis.',8],
 ['How does ATP power a transport protein?',['It transfers its terminal phosphate to the protein, changing the protein\'s shape','It becomes part of the membrane','It carries ions itself','It heats the membrane'],'Phosphorylation → conformational change.',9],
 ['Membrane potential is…',['An electrical charge across the membrane caused by unequal ion concentrations','The number of proteins in the membrane','The thickness of the membrane','The speed of diffusion'],'Pumps maintain it.',10],
 ['Compared with the extracellular fluid, the cytoplasm is relatively…',['Negative','Positive','Neutral','Acidic only'],'The Na⁺/K⁺ pump helps create this.',10],
 ['Electrogenic pumps…',['Generate voltage across membranes that can later be used as an energy source','Only move water','Never use ATP','Destroy membrane potential'],'Example: the sodium-potassium pump.',10],
 ['The sodium-potassium pump moves…',['3 Na⁺ out and 2 K⁺ in per cycle','2 Na⁺ out and 3 K⁺ in','3 K⁺ out and 2 Na⁺ in','Only water'],'Net +1 charge goes to the extracellular fluid.',11],
 ['Animal cells keep ___ inside the cell compared with outside.',['low Na⁺ and high K⁺','high Na⁺ and low K⁺','high Na⁺ and high K⁺','equal Na⁺ and K⁺'],'The pump works against both gradients.',11],
 ['In the Na⁺/K⁺ pump, what happens right after 3 Na⁺ bind?',['ATP phosphorylates the pump, causing a shape change that releases Na⁺ outside','K⁺ is released inside','The phosphate is removed','The pump forms a vesicle'],'Then 2 K⁺ bind from outside.',11],
 ['What causes the Na⁺/K⁺ pump to return to its original shape?',['Release (loss) of the phosphate group','Binding of more Na⁺','Adding a second ATP','Exocytosis'],'Then K⁺ is released inside.',11],
 ['Proton pumps are used by plants, fungi and bacteria to…',['Pump H⁺ out of the cell','Pump water in','Make glucose','Release vesicles'],'This builds an H⁺ gradient.',12],
 ['Cotransport couples…',['A favorable (downhill) movement of one substance with an unfavorable (uphill) movement of another','Two downhill movements','Exocytosis and endocytosis','Osmosis and diffusion'],'Example: the sucrose-H⁺ cotransporter.',13],
 ['In the sucrose-H⁺ cotransporter, sucrose enters the cell against its gradient because…',['H⁺ is diffusing down its electrochemical gradient at the same time','Sucrose is small and nonpolar','ATP binds to sucrose','Water pushes it'],'Plants use cotransport for sugars and amino acids.',13],
 ['Exocytosis is…',['Secretion of molecules in vesicles that fuse with the plasma membrane','Taking in fluid','Diffusion of water','Pumping ions'],'Example: nerve cells releasing neurotransmitters.',14],
 ['Phagocytosis involves…',['Pseudopodia surrounding a particle, forming a food vacuole that fuses with a lysosome','Taking in fluid nonspecifically','Receptors binding a specific solute','A pump using ATP'],'"Cell eating."',15],
 ['Pinocytosis is…',['Nonspecific uptake of extracellular fluid in a protein-coated vesicle','Specific uptake using receptors','Cell eating with pseudopodia','Release of vesicles'],'"Cell drinking."',16],
 ['Receptor-mediated endocytosis lets a cell…',['Take up large quantities of a specific substance','Take in any fluid nonspecifically','Release neurotransmitters','Pump H⁺ out'],'Solutes bind receptors, which cluster in a coated vesicle.',17],
 ['A drug blocks ATP production. Which process would stop FIRST?',['The sodium-potassium pump','Diffusion of O₂','Osmosis','Facilitated diffusion through aquaporins'],'Active transport depends on energy.',18],
 ['Glucose moves into a cell through a carrier protein, from high to low concentration, without ATP. This is…',['Facilitated diffusion','Active transport','Exocytosis','Cotransport'],'Down the gradient + protein = facilitated diffusion.',18]
];
const FRQS=[
 {title:'Practice FRQ #1: The sodium-potassium pump',prompt:'Ouabain is a toxin that binds to the sodium-potassium pump and stops it from working.',
  parts:[['a','Describe how the sodium-potassium pump normally moves ions across the membrane.','The pump binds <b>3 Na⁺</b> from inside. <b>ATP phosphorylates</b> the pump, causing a <b>conformational change</b> that releases Na⁺ <b>outside</b>. The new shape binds <b>2 K⁺</b> from outside; the <b>phosphate is released</b>, the pump returns to its original shape, and K⁺ is released <b>inside</b>.'],
   ['b','Identify the type of transport and justify your answer.','<b>Active transport</b>: Na⁺ and K⁺ are each moved <b>against</b> their concentration gradients, which <b>requires energy</b> from <b>ATP</b>.'],
   ['c','Predict what would happen to the ion concentrations and membrane potential in a cell treated with ouabain.','Na⁺ would build up <b>inside</b> and K⁺ would leak <b>out</b>, so the gradients would <b>run down</b>. The cell would lose its <b>membrane potential</b> (the cytoplasm would no longer be as negative relative to the outside), because the pump no longer moves a net positive charge out.']]},
 {title:'Practice FRQ #2: Getting sugar into cells',prompt:'Some cells take in glucose through a carrier protein when glucose is more concentrated outside the cell. Plant cells take in sucrose using a sucrose-H⁺ cotransporter, even when sucrose is more concentrated inside the cell.',
  parts:[['a','Identify the type of transport used for glucose and explain why no ATP is needed.','<b>Facilitated diffusion</b> (a type of passive transport). Glucose moves <b>down</b> its concentration gradient through a <b>carrier protein</b>, so <b>no energy</b> is required.'],
   ['b','Explain how the sucrose-H⁺ cotransporter moves sucrose against its gradient.','A <b>proton pump</b> uses ATP to pump H⁺ out, building an H⁺ gradient. The cotransporter <b>couples</b> the <b>favorable</b> diffusion of H⁺ back <b>into</b> the cell (down its gradient) with the <b>unfavorable</b> movement of sucrose into the cell (against its gradient).'],
   ['c','Predict what would happen to sucrose uptake if the proton pumps stopped working. Justify.','Sucrose uptake would <b>decrease</b>. Without the pumps, the <b>H⁺ gradient</b> would disappear, so there would be no downhill H⁺ flow to power the cotransporter.']]}
];
//@@INIT
  build('perm',buildPerm);build('passive',buildPassive);build('active',buildActive);build('bulk',buildBulk);build('together',()=>buildTogether(false));build('finale',()=>buildTogether(true));
