//@@TITLE
Pip's Water Potential Deep Dive
//@@CSS
.c-iso{background:#2fa36b}.c-hyper{background:#ff6fae}.c-hypo{background:#2f8fff}.c-psi{background:#8a4dff}.c-ps{background:#e08a00}.c-pp{background:#16a58c}
.calc{margin-top:9px;background:#eef8ff;border-radius:9px;padding:7px 10px;font-size:12.5px;line-height:1.55;font-variant-numeric:tabular-nums}
.calc b{color:#1d4f9a}
//@@FINAL
    <div class="col lr"><h3>① Tonicity</h3><p class="where">📍 Topic 2.7</p><p>Depends on solutes that <b>can't cross</b> the membrane. Isotonic, hypertonic, hypotonic.</p></div>
    <div class="col cc"><h3>② Cells in solutions</h3><p class="where">📍 animal vs plant</p><p>Hypertonic: shrivel / <b>plasmolysis</b>. Hypotonic: animal cells <b>lyse</b>, plant cells are <b>turgid</b> (optimal).</p></div>
    <div class="col ox"><h3>③ Water potential</h3><p class="where">📍 Ψ = Ψs + Ψp</p><p>Water flows from <b>high Ψ → low Ψ</b>. Pure water = 0 MPa; solutes make Ψs negative; open air Ψp = 0.</p></div>
    <div class="col fe"><h3>④ Ψs = −iCRT</h3><p class="where">📍 R = 0.0831 L·bar/mol·K</p><p>i = particles (NaCl 2, sucrose 1); C in M; T in K = °C + 273.</p></div>
//@@H1
PIP'S <span>WATER POTENTIAL</span> DEEP DIVE
//@@INTRO
Everything from Unit 2, Topic 2.7: osmosis, tonicity (isotonic, hypertonic, hypotonic), what happens to animal and plant cells, water potential, and solute potential calculations with worked practice problems!
//@@HINT
about 6 min · 🔊 sound on · Space = play/pause · N/P = next/prev chapter · ←/→ = skip 5s · C = chapters · I = notes · Q = quiz
//@@CONTENT
const TOTAL=364;
const PARTS={1:['Part 1 · Tonicity','#bfe9ff'],2:['Part 2 · Water potential','#e3d4ff'],3:['Part 3 · Practice problems','#fff3a8'],4:['Wrap-up','#bff0d8']};
const CHAPTERS=[
  {t:0,  p:1,name:'Osmosis review'},
  {t:28, p:1,name:'Tonicity & osmoregulation'},
  {t:54, p:1,name:'Isotonic'},
  {t:78, p:1,name:'Hypertonic'},
  {t:106,p:1,name:'Hypotonic'},
  {t:132,p:2,name:'Water potential'},
  {t:160,p:2,name:'Ψ = Ψs + Ψp'},
  {t:190,p:2,name:'Solute potential: Ψs = −iCRT'},
  {t:218,p:3,name:'Practice #1: which way?'},
  {t:240,p:3,name:'Practice #2: sugar solution'},
  {t:268,p:3,name:'Practice #3: NaCl'},
  {t:290,p:3,name:'Practice #4: root tissue'},
  {t:316,p:4,name:'Putting it all together'},
  {t:338,p:4,name:'Recap'}
];
const CAPS=[
  [0.5,6,"Hiya, it's Pip! 🌱 Today: Topic 2.7, TONICITY and WATER POTENTIAL. 💧"],
  [6,12,"Quick review: what is OSMOSIS? It's the DIFFUSION OF WATER across a selectively permeable membrane."],
  [12,18,"Here, the sugar can't cross the membrane, but water can…"],
  [18,28,"…so water moves toward the side with MORE solute, and that side's level rises!"],
  [28.8,34,"TONICITY: the ability of an extracellular solution to make a cell GAIN or LOSE water."],
  [34,40,"It depends on the concentration of solutes that CANNOT pass through the cell membrane."],
  [40,46,"Cells can be in three types of solutions: ISOTONIC, HYPERTONIC and HYPOTONIC."],
  [46,54,"OSMOREGULATION: cells must regulate solute concentrations and keep water balance. Animal cells react differently than cells with walls!"],
  [54.8,60,"ISOTONIC: the concentration of nonpenetrating solutes inside the cell EQUALS the concentration outside."],
  [60,66,"Water moves IN at the same rate it moves OUT…"],
  [66,78,"…so there's NO NET MOVEMENT of water. The animal cell stays normal, and the plant cell's vacuole isn't pushing hard on the wall."],
  [78.8,84,"HYPERTONIC: the concentration of nonpenetrating solutes is HIGHER OUTSIDE the cell."],
  [84,90,"Water moves OUT of the cell into the extracellular fluid. 💨"],
  [90,97,"The animal cell SHRIVELS and can die. 😵"],
  [97,106,"In the plant cell, the vacuole shrinks and the membrane pulls away from the wall: PLASMOLYSIS!"],
  [106.8,112,"HYPOTONIC: the concentration of nonpenetrating solutes is LOWER OUTSIDE the cell."],
  [112,118,"The cell GAINS water. 💧"],
  [118,124,"Animal cells SWELL and can LYSE (burst)! 💥"],
  [124,132,"But plant cells work OPTIMALLY: the wall pushes back, maintaining TURGOR PRESSURE. 🌿"],
  [132.8,138,"How do we predict which way water will move? WATER POTENTIAL!"],
  [138,144,"Water potential is a physical property that includes the effects of SOLUTE CONCENTRATION and PHYSICAL PRESSURE."],
  [144,150,"Water flows from HIGH water potential to LOW water potential… like water flowing downhill. ⛰️"],
  [150,160,"That means from LOW solute to HIGH solute concentration, and from HIGH pressure to LOW pressure."],
  [160.8,166,"The formula: Ψ = Ψs + Ψp. Ψ (the Greek letter psi) is water potential, measured in MPa or bars. 1 MPa = 10 bars."],
  [166,172,"Ψs is SOLUTE (osmotic) POTENTIAL. Solutes bind up free water, which REDUCES water potential."],
  [172,178,"So Ψs is always a NEGATIVE number, and PURE WATER is 0 MPa."],
  [178,184,"Ψp is PRESSURE POTENTIAL: the physical pressure on a solution. It can be + or −."],
  [184,190,"A beaker in OPEN AIR has Ψp = 0 MPa."],
  [190.8,196,"To calculate solute potential: Ψs = −iCRT."],
  [196,202,"i is the IONIZATION CONSTANT: the number of particles formed. Sucrose stays 1 particle (i = 1); NaCl splits into 2 (i = 2)."],
  [202,208,"C is the MOLAR CONCENTRATION. R is the PRESSURE CONSTANT: 0.0831 liter·bars/mol·K."],
  [208,218,"T is TEMPERATURE in KELVIN: K = 273 + °C. All of these are given on the AP exam!"],
  [218.8,224,"PRACTICE #1: A plant cell has 0.15 M NaCl inside. It's placed in a 0.3 M NaCl solution."],
  [224,232,"Which way will water diffuse? From LOW solute concentration to HIGH solute concentration…"],
  [232,240,"…so water will LEAVE the cell! The solution is hypertonic. 💨"],
  [240.8,246,"PRACTICE #2: A 0.3 M sugar solution sits in an open beaker at 27 °C. Find the solute potential in bars."],
  [246,252,"Sugar doesn't ionize, so i = 1. C = 0.3 mol/L. R = 0.0831. T = 27 + 273 = 300 K."],
  [252,258,"Ψs = −(1)(0.3)(0.0831)(300) = −7.48 bars!"],
  [258,268,"Now the water potential: open beaker, so Ψp = 0. Ψ = −7.48 + 0 = −7.48 bars."],
  [268.8,274,"PRACTICE #3: Solute potential of a 0.2 M NaCl solution at 30 °C, in bars."],
  [274,280,"NaCl splits into Na⁺ and Cl⁻, so i = 2! C = 0.2. R = 0.0831. T = 30 + 273 = 303 K."],
  [280,290,"Ψs = −(2)(0.2)(0.0831)(303) = −10.07 bars."],
  [290.8,296,"PRACTICE #4: Root tissue has Ψ = −4.6 bars. It's placed in 0.2 M sucrose at 20 °C, in an open beaker."],
  [296,302,"Solution: Ψs = −(1)(0.2)(0.0831)(293) = −4.87 bars. Open beaker, so Ψ = −4.87 bars."],
  [302,309,"Compare: root −4.6 bars vs solution −4.87 bars. Water flows from HIGH Ψ to LOW Ψ…"],
  [309,316,"…so water moves OUT of the root and INTO the solution!"],
  [316.8,322,"Let's put it ALL together! Water always moves from HIGH water potential to LOW water potential."],
  [322,328,"Adding solute makes Ψs more negative and lowers Ψ. Pressure can raise or lower Ψ."],
  [328,338,"Hypertonic surroundings pull water out; hypotonic surroundings push water in. Now you can calculate it! 🧮"],
  [338.8,344.5,"You did it! 🎉 Isotonic, hypertonic, hypotonic: no net, out, in."],
  [344.5,351,"Ψ = Ψs + Ψp and Ψs = −iCRT. Water flows from high Ψ to low Ψ!"],
  [351,362,"Now hit REVIEW QUIZ! Label the diagram, try practice questions, and tackle the practice FRQs. 📝"]
];
const ch=(c,txt,sub)=>`<span class="chip ${c}">${txt}${sub?`<i>${sub}</i>`:''}</span>`;
const op=x=>`<span class="op">${x}</span>`;
const tonTable=`<table class="cmp sum"><tr><td></td><th style="background:#2fa36b">Isotonic</th><th style="background:#ff6fae">Hypertonic</th><th style="background:#2f8fff">Hypotonic</th></tr>
<tr><td>Solute outside</td><td>equal to inside</td><td>higher outside</td><td>lower outside</td></tr><tr><td>Water</td><td>no net movement</td><td>leaves the cell</td><td>enters the cell</td></tr>
<tr><td>Animal cell</td><td>normal</td><td>shrivels</td><td>swells & lyses</td></tr><tr><td>Plant cell</td><td>no net change</td><td>plasmolysis</td><td>turgid (optimal)</td></tr></table>`;
const psiTable=`<table class="cmp sum"><tr><td></td><th style="background:#e08a00">Ψs solute potential</th><th style="background:#16a58c">Ψp pressure potential</th></tr>
<tr><td>Sign</td><td>always negative (pure water = 0)</td><td>+ or −</td></tr><tr><td>Effect</td><td>more solute → lower Ψ</td><td>open air → 0</td></tr></table>`;
const INFO=[
 `<h2>Osmosis review</h2><div class="where">📍 Topic 2.7</div><ul>
  <li><b>Osmosis:</b> the diffusion of water across a selectively permeable membrane.</li>
  <li>Water moves toward the side with <b>more solute</b> (that the membrane blocks).</li></ul>`,
 `<h2>Tonicity & osmoregulation</h2><div class="where">📍 water balance</div><ul>
  <li><b>Tonicity:</b> the ability of an extracellular solution to cause a cell to gain or lose water.</li>
  <li>Depends on the concentration of solutes that <b>cannot pass</b> through the cell membrane.</li>
  <li>Three types: <b>isotonic, hypertonic, hypotonic</b>.</li>
  <li><b>Osmoregulation:</b> cells regulate solute concentrations and maintain water balance.</li>
  <li>Animal cells react differently than cells with walls (plants, fungi, some protists).</li></ul>`,
 `<h2>Isotonic</h2><div class="where">📍 equal solutes</div><ul>
  <li>Nonpenetrating solute concentration inside = outside.</li>
  <li>Water diffuses in at the same rate it moves out → <b>no net movement</b>.</li></ul>`,
 `<h2>Hypertonic</h2><div class="where">📍 more solute outside</div><ul>
  <li>Concentration of nonpenetrating solutes is <b>higher outside</b> the cell.</li>
  <li>Cells <b>lose water</b> to their surroundings.</li>
  <li>Animal cells <b>shrivel</b> and die.</li>
  <li>Plant cells: <b>plasmolysis</b>: the vacuole shrinks and the plasma membrane pulls away from the cell wall.</li></ul>`,
 `<h2>Hypotonic</h2><div class="where">📍 less solute outside</div><ul>
  <li>Concentration of nonpenetrating solutes is <b>lower outside</b> the cell.</li>
  <li>The cell <b>gains water</b>.</li>
  <li>Animal cells <b>swell and lyse</b>.</li>
  <li>Plant cells work <b>optimally</b>: they maintain <b>turgor pressure</b>.</li></ul>${tonTable}`,
 `<h2>Water potential</h2><div class="where">📍 predicts the direction of water flow</div><ul>
  <li>A physical property that includes the effects of <b>solute concentration</b> and <b>physical pressure</b>.</li>
  <li>Water flows from <b>high</b> water potential → <b>low</b> water potential.</li>
  <li>From <b>low solute</b> → <b>high solute</b> concentration.</li>
  <li>From <b>high pressure</b> → <b>low pressure</b>.</li></ul>`,
 `<h2>Ψ = Ψs + Ψp</h2><div class="where">📍 measured in MPa or bars (1 MPa = 10 bars)</div><ul>
  <li><b>Ψs (solute/osmotic potential):</b> more solutes bind more free water → reduces water potential; always <b>negative</b>; pure water = <b>0 MPa</b>.</li>
  <li><b>Ψp (pressure potential):</b> physical pressure on a solution; + or − relative to atmospheric pressure.</li>
  <li>"Open air" means <b>Ψp = 0 MPa</b>.</li></ul>${psiTable}`,
 `<h2>Solute potential: Ψs = −iCRT</h2><div class="where">📍 given on the AP exam</div><ul>
  <li><b>i</b> = ionization constant (particles formed; 1 if no ions, e.g. sucrose; NaCl = 2)</li>
  <li><b>C</b> = molar concentration (mol/L)</li>
  <li><b>R</b> = pressure constant: 0.0831 L·bar/mol·K (or 0.00831 L·MPa/mol·K)</li>
  <li><b>T</b> = temperature in K (K = 273 + °C)</li></ul><div class="calc" id="stats"></div>`,
 `<h2>Practice #1: which way?</h2><div class="where">📍 0.15 M NaCl in the cell, 0.3 M outside</div><ul>
  <li>Water moves from <b>low solute → high solute</b> concentration.</li>
  <li>The outside has more solute (hypertonic), so <b>water will leave the cell</b>.</li></ul>`,
 `<h2>Practice #2: sugar solution</h2><div class="where">📍 0.3 M sugar, 27 °C, open beaker</div><ul>
  <li>i = 1 · C = 0.3 mol/L · R = 0.0831 · T = 27 + 273 = 300 K</li>
  <li>Ψs = −(1)(0.3)(0.0831)(300) = <b>−7.48 bars</b></li>
  <li>Ψp = 0 (open) → Ψ = −7.48 + 0 = <b>−7.48 bars</b></li></ul><div class="calc" id="stats"></div>`,
 `<h2>Practice #3: NaCl</h2><div class="where">📍 0.2 M NaCl, 30 °C</div><ul>
  <li>NaCl → Na⁺ + Cl⁻, so <b>i = 2</b> · C = 0.2 · R = 0.0831 · T = 303 K</li>
  <li>Ψs = −(2)(0.2)(0.0831)(303) = <b>−10.07 bars</b></li></ul><div class="calc" id="stats"></div>`,
 `<h2>Practice #4: root tissue</h2><div class="where">📍 root Ψ = −4.6 bars; 0.2 M sucrose, 20 °C, open beaker</div><ul>
  <li>Ψs = −(1)(0.2)(0.0831)(293) = <b>−4.87 bars</b>; Ψp = 0 → Ψ = <b>−4.87 bars</b></li>
  <li>Root (−4.6) is <b>higher</b> than the solution (−4.87).</li>
  <li>Water flows high → low: <b>out of the root into the solution</b>.</li></ul><div class="calc" id="stats"></div>`,
 `<h2>Putting it all together</h2><div class="where">📍 Topic 2.7</div>${tonTable}${psiTable}`,
 `<h2>Recap</h2><ul><li>Tonicity: iso (no net), hyper (water out), hypo (water in)</li><li>Animal: shrivel / lyse · Plant: plasmolysis / turgid</li><li>Water flows high Ψ → low Ψ</li><li>Ψ = Ψs + Ψp · Ψs = −iCRT · K = °C + 273</li></ul>
  <div class="quiz"><b>Next:</b> press 📝 to label the diagram, try practice questions, and practice the FRQs!</div>`
];
const CARDS=[
  {a:48.4,b:54,html:`<div class="pixhead">THREE KINDS OF SOLUTIONS</div><div class="row">${ch('c-iso','Isotonic','equal')}${ch('c-hyper','Hypertonic','more solute outside')}${ch('c-hypo','Hypotonic','less solute outside')}</div>`},
  {a:126.4,b:132,html:`<div class="pixhead">CELLS IN SOLUTIONS</div>${tonTable}`},
  {a:184.4,b:190,html:`<div class="pixhead">WATER POTENTIAL</div><div class="row">${ch('c-psi','Ψ','water potential')}${op('=')}${ch('c-ps','Ψs','solute potential (−)')}${op('+')}${ch('c-pp','Ψp','pressure potential')}</div>`},
  {a:208.4,b:218,html:`<div class="pixhead">SOLUTE POTENTIAL</div><div class="row">${ch('c-ps','Ψs')}${op('= −')}${ch('c-psi','i','particles')}${ch('c-hypo','C','molarity')}${ch('c-pp','R','0.0831')}${ch('c-hyper','T','°C + 273')}</div>`},
  {a:258.4,b:268,html:`<div class="pixhead">PRACTICE #2</div><div class="sub">Ψs = −(1)(0.3)(0.0831)(300) = <b>−7.48 bars</b><br>Ψ = Ψs + Ψp = −7.48 + 0 = <b>−7.48 bars</b></div>`},
  {a:284.4,b:290,html:`<div class="pixhead">PRACTICE #3</div><div class="sub">Ψs = −(2)(0.2)(0.0831)(303) = <b>−10.07 bars</b></div>`},
  {a:309.4,b:316,html:`<div class="pixhead">PRACTICE #4</div><div class="row">${ch('c-iso','root','Ψ = −4.6 bars')}${op('→ water →')}${ch('c-hyper','solution','Ψ = −4.87 bars')}</div><div class="sub">Water flows from <b>high Ψ</b> to <b>low Ψ</b>.</div>`}
];
//@@SCENES
/* ---------- topic models ---------- */
function rbc(){const g=new THREE.Group();const m=flashMat('#e0303f');const t=new THREE.Mesh(new THREE.TorusGeometry(1,0.55,16,40),m);g.add(t);const c=new THREE.Mesh(new THREE.CylinderGeometry(1,1,0.5,32),m);c.rotation.x=Math.PI/2;g.add(c);g.userData.mat=m;return g;}
function plantCellT(){const g=new THREE.Group();const W=5,H=5;const wall=toon('#3d9a3d');[[0,-H/2,W+0.6,0.5],[0,H/2,W+0.6,0.5],[-W/2,0,0.5,H+0.6],[W/2,0,0.5,H+0.6]].forEach(([x,y,a,b])=>{const m=new THREE.Mesh(G.box,wall);m.position.set(x,y,0);m.scale.set(a,b,2.4);g.add(m);});
  const back=new THREE.Mesh(G.box,toon('#dff7d0'));back.scale.set(W,H,0.2);back.position.z=-1.1;g.add(back);
  const memb=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),toon('#c8f5a8',{transparent:true,opacity:0.45,depthWrite:false}));g.add(memb);
  const membE=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1,1,1)),new THREE.LineBasicMaterial({color:'#e0a000'}));g.add(membE);
  const vac=new THREE.Mesh(G.sphere,toon('#7cc8ff',{transparent:true,opacity:0.8}));g.add(vac);const nuc=ball(0.45,'#9b6bff');g.add(nuc);
  const chl=[0,1,2,3].map(i=>{const c=lobe(0,0,0,0.42,0.22,0.22,'#2fa84a');g.add(c);return c;});
  g.userData={memb,membE,vac,nuc,chl,W,H,set:k=>{const s=lerp(0.55,0.94,k);memb.scale.set(W*s,H*s,1.2);membE.scale.copy(memb.scale);vac.scale.set(W*s*0.36,H*s*0.36,0.55);vac.position.z=0.4;nuc.position.set(-W*s*0.36,H*s*0.32,0.8);
    chl.forEach((c,i)=>c.position.set((i%2?1:-1)*W*s*0.38,(i<2?-1:1)*H*s*0.38*0.9,0.85));}};g.userData.set(0.8);return g;}
function solutes(n,box,col){const L=[];for(let i=0;i<n;i++){const sp=sugarSprite(0.55);L.push({sp,p:V3(rr(box[0],box[1]),rr(box[2],box[3]),rr(-0.6,0.6)),ph:rr(0,6)});}return L;}
/* ============================================================
   SCENE: OSMOSIS + TONICITY INTRO (0–54)
   ============================================================ */
function buildOsmo(){
  const S=mkScene('#d6f0ff','#f2fbff',0xe6f4ff,'#b8d8e8');const s=S.scene;const O=0;labFloor(s,'#e6f4ff','#c8e0f0');
  const tank=new THREE.Mesh(G.box,toon('#ffffff',{transparent:true,opacity:0.25,depthWrite:false}));tank.scale.set(12,9,3);tank.position.set(3,-1.5,0);s.add(tank);
  const memb=new THREE.Mesh(G.box,toon('#ffd23f',{transparent:true,opacity:0.8}));memb.scale.set(0.25,9,3);memb.position.set(3,-1.5,0);s.add(memb);
  const L=new THREE.Mesh(G.box,toon('#4fb6ff',{transparent:true,opacity:0.45}));const R=L.clone();R.material=toon('#4fb6ff',{transparent:true,opacity:0.45});s.add(L,R);
  const sug=solutes(12,[3.4,8.6,-5.6,-1],null);sug.forEach(o=>s.add(o.sp));
  const ws=[];for(let i=0;i<10;i++){const w=waterMol({s:0.4});s.add(w);ws.push({w,ph:i/10,y:rr(-5.4,-1.4)});}
  const beakers=[['ISOTONIC','#2fa36b',4],['HYPERTONIC','#ff6fae',9],['HYPOTONIC','#2f8fff',1]].map(([n,c,k],i)=>{const g=new THREE.Group();g.position.set(-14+i*8+28,-1,0);
    const b=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,4,32,1,true),toon('#ffffff',{transparent:true,opacity:0.3,side:THREE.DoubleSide,depthWrite:false}));g.add(b);
    const w=new THREE.Mesh(new THREE.CylinderGeometry(2.3,2.3,3.2,32),toon('#7cc8ff',{transparent:true,opacity:0.5}));w.position.y=-0.3;g.add(w);
    const c2=rbc();c2.scale.setScalar(0.8);g.add(c2);for(let j=0;j<k;j++){const sp=sugarSprite(0.4);sp.position.set(rr(-1.8,1.8),rr(-1.6,1),rr(-1,1.2));g.add(sp);}
    const l=textSprite(n,c,'#fff',0.55);l.position.y=2.8;g.add(l);s.add(g);return g;});
  [[0.4,'boing'],[6.2,'pop'],[12.2,'buzz'],[18.2,'whoosh'],[29,'pop'],[34.2,'ding'],[40.2,'pop'],[40.6,'pop'],[41,'pop'],[46.2,'bling']].forEach(([a,b])=>evG(a,b));
  S.labels=[['OSMOSIS 💧',V3(3,4.4,0),6.2,28,'#2f8fff','huge'],['sugar can\'t cross',V3(6,-6.4,1.6),12.2,18,'#e08a00','big'],['water → MORE solute',V3(3,2.4,1.6),18.2,28,'#2f8fff','big hot'],['selectively permeable membrane',V3(3,-6.8,1.6),6.6,12,'#c79a00','big'],
    ['TONICITY',V3(22,4.6,0),28.8,54,'#8a4dff','huge'],['nonpenetrating solutes decide!',V3(22,-4.4,1.6),34.2,46,'#e08a00','big']];
  const cam=[K(0,[-1.4,0.5,20],[-1.4,-1,0]),K(28,[-0.6,0.5,19],[-0.6,-1,0]),K(29.6,[22,1,22],[22,-0.6,0]),K(54,[22,1,21],[22,-0.6,0])];
  S.update=(t,rt)=>{
    const sh=sm(seg(t,18.4,26));const hl=lerp(6,4.6,sh),hr=lerp(6,7.4,sh);L.scale.set(5.8,hl,2.8);L.position.set(0,-6+hl/2,0);R.scale.set(5.8,hr,2.8);R.position.set(6,-6+hr/2,0);
    sug.forEach(o=>{o.sp.position.copy(o.p).add(V3(Math.sin(rt+o.ph)*0.3,Math.cos(rt*0.8+o.ph)*0.3+sh*0.6,0));});
    ws.forEach(o=>{o.w.visible=t>12;const k=(rt*0.25+o.ph)%1;o.w.position.set(lerp(-2.4,8.4,k),o.y,0.4);o.w.rotation.set(rt+o.ph,rt,0);});
    beakers.forEach((g,i)=>{popVis(g,t,40.2+i*0.4,1e9);g.children[2].rotation.set(0.5,rt*0.5,0);});
    setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: CELLS IN SOLUTIONS (54–132)
   ============================================================ */
function buildTonic(){
  const S=mkScene('#eaf6ff','#fff6f0',0xeef2f6,'#c8d0e0');const s=S.scene;const O=54;labFloor(s,'#eaf2ff','#d0dcf0');
  const tank=new THREE.Mesh(G.box,toon('#7cc8ff',{transparent:true,opacity:0.22,depthWrite:false}));tank.scale.set(18,9,4);tank.position.set(0,0,-0.6);s.add(tank);
  const A=rbc();A.position.set(-4.4,0.4,0);s.add(A);const P=plantCellT();P.position.set(4.4,0.4,0);s.add(P);
  const sIn=[];for(let i=0;i<5;i++){const sp=sugarSprite(0.45);s.add(sp);sIn.push(sp);}
  const sOut=[];for(let i=0;i<22;i++){const sp=sugarSprite(0.5);s.add(sp);sOut.push({sp,p:V3(rr(-8.6,8.6),rr(-4,4.4),rr(-1.6,1.4)),ph:rr(0,6)});}
  const arrows=[];for(let i=0;i<8;i++){const a=arrow3(V3(0,0,0),V3(1.2,0,0),0.08,'#2f8fff');s.add(a);arrows.push(a);}
  const burst=[];for(let i=0;i<14;i++){const b=ball(0.15,'#e0303f');s.add(b);burst.push({b,d:V3(rr(-1,1),rr(-1,1),rr(-0.4,0.6)).normalize()});}
  const tags=[['ISOTONIC','#2fa36b'],['HYPERTONIC','#ff6fae'],['HYPOTONIC','#2f8fff']].map(([n,c])=>{const g=textSprite(n,c,'#fff',0.7);g.position.set(0,5.2,0);s.add(g);return g;});
  [[55,'pop'],[60.2,'blip'],[79,'pop'],[84.2,'whoosh'],[90.2,'wrong'],[97.2,'rewind'],[107,'pop'],[112.2,'whoosh'],[118.4,'boing'],[121.6,'zap'],[124.2,'bling']].forEach(([a,b])=>evG(a,b));
  S.labels=[['ANIMAL CELL (red blood cell)',V3(-4.4,-3.4,1.6),55,132,'#e0303f','big'],['PLANT CELL',V3(4.4,-3.4,1.6),55.4,132,'#3d9a3d','big'],
    ['no net movement',V3(0,-5,1.6),60.2,78,'#2fa36b','big hot'],['SHRIVELS',V3(-4.4,2.6,1.6),90.2,106,'#ff6fae','big hot'],['PLASMOLYSIS',V3(4.4,3.6,1.6),97.2,106,'#ff6fae','big hot'],['membrane pulls from the wall',V3(4.4,-5,1.6),98,106,'#e0a000','big'],
    ['SWELLS → LYSES 💥',V3(-4.4,2.8,1.6),118.4,132,'#2f8fff','big hot'],['TURGID: turgor pressure 💪',V3(4.4,3.6,1.6),124.2,132,'#2fa36b','big hot']];
  const cam=[K(54,[0,1,18],[0,0.4,0]),K(132,[0,1,17],[0,0.4,0])];
  S.update=(t,rt)=>{
    const mode=t<78.4?0:t<106.4?1:2;tags.forEach((g,i)=>{g.visible=i===mode;});
    const outN=[8,22,2][mode];sOut.forEach((o,i)=>{o.sp.visible=i<outN;o.sp.position.copy(o.p).add(V3(Math.sin(rt+o.ph)*0.3,Math.cos(rt*0.7+o.ph)*0.3,0));});
    const kH=sm(seg(t,84.4,96)),kP=sm(seg(t,97.2,103)),kO=sm(seg(t,112.2,118.4)),pop=t>121.6&&t<132;
    let as=1;if(mode===1)as=lerp(1,0.62,kH);if(mode===2)as=lerp(1,1.5,kO);A.visible=!pop;A.scale.set(as,as,mode===1?lerp(1,0.6,kH):as);A.rotation.set(0.6,rt*0.4,0);setGlow(A.userData.mat,mode===2&&t>119?0.3+0.3*Math.sin(rt*12):0,[1,1,1]);
    burst.forEach(o=>{o.b.visible=pop;const k=Math.min(1,(t-121.6)*0.8);o.b.position.copy(A.position).addScaledVector(o.d,1+k*5);});
    let pk=0.8;if(mode===1)pk=lerp(0.8,0.3,kP);if(mode===2)pk=lerp(0.8,1,sm(seg(t,112.4,120)));P.userData.set(pk);
    sIn.forEach((sp,i)=>{sp.position.set(-4.4+Math.cos(i*1.3+rt*0.5)*0.6*as,0.4+Math.sin(i*1.3+rt*0.5)*0.4*as,1.2);});
    arrows.forEach((a,i)=>{const show=mode>0&&t>(mode===1?84.2:112.2);a.visible=show;const cx=i<4?-4.4:4.4;const an=(i%4)/4*Math.PI*2+0.4;const out=mode===1;const r0=out?1.8:3.6,r1=out?3.6:1.8;
      const k=((rt*0.6+i*0.13)%1);const r=lerp(r0,r1,k);a.position.set(cx+Math.cos(an)*r,0.4+Math.sin(an)*r,1);a.rotation.z=an+(out?0:Math.PI);});
    setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: WATER POTENTIAL (132–218)
   ============================================================ */
function buildPsi(){
  const S=mkScene('#efe6ff','#e6f6ff',0xece8ff,'#c8c0e8');const s=S.scene;const O=132;floorDisc(s,'#e6dcff',-7,200,30);
  // waterfall: two tanks at different heights
  const hi=new THREE.Mesh(G.box,toon('#4fb6ff',{transparent:true,opacity:0.7}));hi.scale.set(5,3,3);hi.position.set(-5,3,0);s.add(hi);const lo=hi.clone();lo.material=toon('#2f6fd0',{transparent:true,opacity:0.7});lo.position.set(5,-3.4,0);s.add(lo);
  const ramp=new THREE.Mesh(G.box,toon('#b8c8e8'));ramp.scale.set(8,0.3,3);ramp.position.set(0,0,0);ramp.rotation.z=-0.65;s.add(ramp);
  const drops=[];for(let i=0;i<14;i++){const w=waterMol({s:0.42});s.add(w);drops.push({w,ph:i/14});}
  const hiL=textSprite('HIGH Ψ','#2f8fff','#fff',0.6);hiL.position.set(-5,5.2,0);s.add(hiL);const loL=textSprite('LOW Ψ','#2f6fd0','#fff',0.6);loL.position.set(5,-1,0);s.add(loL);
  // formula blocks
  const FX=30;const blocks=[['Ψ','#8a4dff'],['=','#6b7c93'],['Ψs','#e08a00'],['+','#6b7c93'],['Ψp','#16a58c']].map(([tx,c],i)=>{const b=textSprite(tx,c,'#fff',1.3);b.position.set(FX-6+i*3,3.6,0);s.add(b);return b;});
  const beaker=new THREE.Group();beaker.position.set(FX-0.6,-0.9,0);s.add(beaker);beaker.add(new THREE.Mesh(new THREE.CylinderGeometry(2,2,3.6,32,1,true),toon('#ffffff',{transparent:true,opacity:0.35,side:THREE.DoubleSide,depthWrite:false})));
  const bw=new THREE.Mesh(new THREE.CylinderGeometry(1.9,1.9,2.8,32),toon('#7cc8ff',{transparent:true,opacity:0.5}));bw.position.y=-0.3;beaker.add(bw);
  const sh=[];for(let i=0;i<5;i++){const g=new THREE.Group();g.add(sugarSprite(0.6));for(let k=0;k<4;k++){const w=waterMol({s:0.25});const a=k/4*Math.PI*2;w.position.set(Math.cos(a)*0.55,Math.sin(a)*0.55,0.1);w.rotation.z=a+Math.PI/2;g.add(w);}beaker.add(g);sh.push(g);}
  const piston=new THREE.Group();piston.position.set(FX+6.4,-0.9,0);s.add(piston);const pc=new THREE.Mesh(new THREE.CylinderGeometry(1.6,1.6,3.6,32,1,true),toon('#ffffff',{transparent:true,opacity:0.35,side:THREE.DoubleSide,depthWrite:false}));piston.add(pc);
  const pw=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,2,32),toon('#7cc8ff',{transparent:true,opacity:0.55}));pw.position.y=-0.6;piston.add(pw);const plunger=new THREE.Mesh(new THREE.CylinderGeometry(1.55,1.55,0.3,32),toon('#16a58c'));piston.add(plunger);const rod=new THREE.Mesh(G.cyl,toon('#16a58c'));rod.scale.set(0.15,2,0.15);piston.add(rod);
  // -iCRT
  const IX=60;const terms=[['Ψs','#e08a00'],['= −','#6b7c93'],['i','#8a4dff'],['C','#2f8fff'],['R','#16a58c'],['T','#ff6fae']].map(([tx,c],i)=>{const b=textSprite(tx,c,'#fff',1.3);b.position.set(IX-7+i*2.8,4,0);s.add(b);return b;});
  const suc=sugarSprite(1.2);suc.position.set(IX-2.4,0.8,0);s.add(suc);const na=ionBall('Na','⁺',0.5),cl=ionBall('Cl','⁻',0.65);s.add(na,cl);
  const thermoK=textSprite('K = °C + 273','#ff6fae','#fff',0.6);thermoK.position.set(IX+3,-2.6,0);s.add(thermoK);const rK=textSprite('R = 0.0831 L·bar/mol·K','#16a58c','#fff',0.5);rK.position.set(IX+3,-1.4,0);s.add(rK);
  [[133,'pop'],[138.2,'ding'],[144.2,'whoosh'],[150.2,'ding'],[161,'pop'],[166.2,'blip'],[172.2,'ding'],[178.2,'boop'],[184.2,'bling'],[191,'pop'],[196.2,'zap'],[202.2,'ding'],[208.2,'ding']].forEach(([a,b])=>evG(a,b));
  S.labels=[['WATER POTENTIAL',V3(0,7,0),132.8,160,'#8a4dff','huge'],['high Ψ → low Ψ ⛰️',V3(0,1.6,1.6),144.2,160,'#2f8fff','big hot'],['low solute → high solute',V3(0,-5.2,1.6),150.2,160,'#e08a00','big'],['high pressure → low pressure',V3(0,-6.4,1.6),151,160,'#16a58c','big'],
    ['MPa or bars · 1 MPa = 10 bars',V3(FX,6,0),161,166,'#8a4dff','big'],['solutes bind free water → Ψ ↓',V3(FX-0.6,2,1.6),166.2,178,'#e08a00','big hot'],['pure water: Ψ = 0',V3(FX-0.6,-3.4,1.6),172.2,178,'#2f8fff','big'],
    ['pressure: + or −',V3(FX+6.4,2,1.6),178.2,184,'#16a58c','big hot'],['open air: Ψp = 0',V3(FX+6.4,-3.4,1.6),184.2,190,'#16a58c','big hot'],
    ['sucrose: i = 1',V3(IX-2.4,-0.6,1),196.2,208,'#8a4dff','big hot'],['NaCl → 2 ions: i = 2',V3(IX+3.2,-0.6,1),197,208,'#8a4dff','big hot']];
  const cam=[K(132,[0,1,22],[0,0,0]),K(160,[0,1,21],[0,0,0]),K(161.4,[FX+1.4,0.6,20],[FX+1.4,0.4,0]),K(190,[FX+1.4,0.6,19],[FX+1.4,0.4,0]),K(191.4,[IX+0.6,0.6,19],[IX+0.6,0.6,0]),K(218,[IX+0.6,0.6,18],[IX+0.6,0.6,0])];
  S.stats=lt=>{const t=lt+O;const ii=t<202?1:2,C=0.2,T=293;const v=-(ii*C*0.0831*T);return `<b>Try it:</b> ${ii===1?'sucrose':'NaCl'}, C = ${C} M, T = 20 °C = ${T} K<br>Ψs = −(${ii})(${C})(0.0831)(${T}) = <b>${v.toFixed(2)} bars</b> = ${(v/10).toFixed(3)} MPa`;};
  S.update=(t,rt)=>{
    drops.forEach(o=>{o.w.visible=t>144;const k=(rt*0.3+o.ph)%1;o.w.position.set(lerp(-3,3.6,k),lerp(3.4,-2.6,k)+0.6,0.6);o.w.rotation.set(rt*2+o.ph,rt,0);});
    blocks.forEach((b,i)=>{const k=popScale(t,160.8+i*0.3,1e9,0.35,0.3);b.visible=k>0.01;const a=b.material.userData.aspect;b.scale.set(1.3*a*Math.max(k,0.001),1.3*Math.max(k,0.001),1);});
    sh.forEach((g,i)=>{g.position.set(Math.cos(i*1.25+rt*0.3)*1.1,-0.4+Math.sin(i*1.9)*0.6,0.4);g.visible=t>166;});
    const press=t>178&&t<190?0.3+0.3*Math.sin(rt*2):0;plunger.position.y=1.1-press;rod.position.y=2.2-press;pw.scale.y=1;
    terms.forEach((b,i)=>{const k=popScale(t,190.8+i*0.3,1e9,0.35,0.3);b.visible=k>0.01;const a=b.material.userData.aspect;b.scale.set(1.3*a*Math.max(k,0.001),1.3*Math.max(k,0.001),1);});
    suc.visible=t>196;const sp=sm(seg(t,197,199));na.visible=cl.visible=t>196.6;na.position.set(IX+2.6-sp*0.9,0.8,0);cl.position.set(IX+3.8+sp*0.9,0.8,0);
    thermoK.visible=t>208;rK.visible=t>202;
    setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: PRACTICE (218–316)
   ============================================================ */
function buildPractice(){
  const S=mkScene('#fff8d6','#eef6ff',0xf6f6e6,'#d8d0a0');const s=S.scene;const O=218;labFloor(s,'#fff2c8','#ecd8a0');
  const mkBeaker=(x,n,col)=>{const g=new THREE.Group();g.position.set(x,-1.6,0);s.add(g);g.add(new THREE.Mesh(new THREE.CylinderGeometry(3,3,5,40,1,true),toon('#ffffff',{transparent:true,opacity:0.3,side:THREE.DoubleSide,depthWrite:false})));
    const w=new THREE.Mesh(new THREE.CylinderGeometry(2.9,2.9,4,40),toon(col||'#7cc8ff',{transparent:true,opacity:0.45}));w.position.y=-0.4;g.add(w);const sl=[];for(let i=0;i<n;i++){const sp=sugarSprite(0.45);sp.position.set(rr(-2.3,2.3),rr(-2,1.4),rr(-1.6,2.2));g.add(sp);sl.push(sp);}g.userData.sl=sl;return g;};
  const b1=mkBeaker(0,18);const pc=plantCellT();pc.scale.setScalar(0.55);pc.position.set(0,-1.4,1.4);s.add(pc);const cIn=[];for(let i=0;i<5;i++){const sp=sugarSprite(0.32);s.add(sp);cIn.push(sp);}
  const arr=[0,1,2,3].map(()=>{const a=arrow3(V3(0,0,0),V3(1,0,0),0.08,'#2f8fff');s.add(a);return a;});
  const b2=mkBeaker(26,9);const b3=new THREE.Group();b3.position.set(46,0,0);s.add(b3);const nb=mkBeaker(46,0);for(let i=0;i<8;i++){const a=ionBall('Na','⁺',0.28),c=ionBall('Cl','⁻',0.36);a.position.set(46+rr(-2,2),rr(-3.4,0),rr(-1.4,2));c.position.copy(a.position).add(V3(0.7,0.2,0));s.add(a,c);}
  const b4=mkBeaker(68,6);const root=new THREE.Group();root.position.set(68,-1.4,1);s.add(root);for(let i=0;i<5;i++){const r=new THREE.Mesh(capsuleGeo(0.35,3),toon('#d8b37a'));r.rotation.z=0.3*(i-2);r.position.x=(i-2)*0.4;root.add(r);}
  const rArr=[0,1,2].map(()=>{const a=arrow3(V3(0,0,0),V3(1,0,0),0.08,'#2f8fff');s.add(a);return a;});
  [[219,'pop'],[224.2,'ding'],[232.2,'whoosh'],[241,'pop'],[246.2,'blip'],[252.2,'ding'],[258.2,'bling'],[269,'pop'],[274.2,'zap'],[280.2,'ding'],[291,'pop'],[296.2,'ding'],[302.2,'ding'],[309.2,'whoosh']].forEach(([a,b])=>evG(a,b));
  S.labels=[['#1',V3(0,2.4,0),219,240,'#ff6fae','huge'],['cell: 0.15 M NaCl',V3(-3.4,-4.8,2.4),219.4,240,'#3d9a3d','big'],['solution: 0.3 M NaCl',V3(3.6,1.4,2.4),219.8,240,'#e08a00','big'],['water LEAVES the cell 💨',V3(0,-5.6,2.6),232.2,240,'#2f8fff','big hot'],
    ['#2',V3(26,2.4,0),241,268,'#ff6fae','huge'],['0.3 M sugar · 27 °C · open',V3(26,-5.4,2.6),241.4,268,'#e08a00','big'],
    ['#3',V3(46,2.4,0),269,290,'#ff6fae','huge'],['0.2 M NaCl · 30 °C · i = 2',V3(46,-5.4,2.6),269.4,290,'#e08a00','big'],
    ['#4',V3(68,2.4,0),291,316,'#ff6fae','huge'],['root Ψ = −4.6 bars',V3(65,-5,2.6),291.4,316,'#c87a3a','big'],['solution Ψ = −4.87 bars',V3(71.4,1.2,2.6),302.2,316,'#e08a00','big hot'],['water: root → solution',V3(68,-6.2,2.6),309.2,316,'#2f8fff','big hot']];
  const cam=[K(218,[0,1,17],[0,-0.6,0]),K(240,[0,1,16],[0,-0.6,0]),K(241.4,[26,1,17],[26,-0.6,0]),K(268,[26,1,16],[26,-0.6,0]),K(269.4,[46,1,17],[46,-0.6,0]),K(290,[46,1,16],[46,-0.6,0]),K(291.4,[68,1,17],[68,-0.6,0]),K(316,[68,1,16],[68,-0.6,0])];
  S.stats=lt=>{const t=lt+O;
    if(t<268){const st=t<246?0:t<252?1:t<258?2:3;return `<b>Ψs = −iCRT</b><br>i = 1 · C = 0.3 · R = 0.0831 · T = 27 + 273 = 300 K<br>${st>=2?'Ψs = −(1)(0.3)(0.0831)(300) = <b>−7.48 bars</b>':'Ψs = …'}<br>${st>=3?'Ψ = Ψs + Ψp = −7.48 + 0 = <b>−7.48 bars</b>':''}`;}
    if(t<290)return `i = 2 · C = 0.2 · R = 0.0831 · T = 30 + 273 = 303 K<br>${t>280?'Ψs = −(2)(0.2)(0.0831)(303) = <b>−10.07 bars</b>':'Ψs = …'}`;
    return `Solution: Ψs = −(1)(0.2)(0.0831)(293) = <b>−4.87 bars</b>; Ψp = 0 → Ψ = <b>−4.87</b><br>Root: Ψ = <b>−4.6</b><br>${t>302?'−4.6 > −4.87 → water flows <b>out of the root</b>':''}`;};
  S.update=(t,rt)=>{
    pc.userData.set(t>232?lerp(0.8,0.35,sm(seg(t,232.4,238))):0.8);pc.rotation.y=Math.sin(rt*0.4)*0.3;cIn.forEach((sp,i)=>{sp.position.set(Math.cos(i*1.3+rt*0.5)*0.5,-1.4+Math.sin(i*1.3+rt*0.5)*0.5,2.2);});
    arr.forEach((a,i)=>{a.visible=t>232&&t<240;const an=i/4*Math.PI*2+0.4;const k=((rt*0.6+i*0.2)%1);a.position.set(Math.cos(an)*(1+k*1.4),-1.4+Math.sin(an)*(1+k*1.4),2.4);a.rotation.z=an;});
    root.rotation.y=Math.sin(rt*0.4)*0.3;rArr.forEach((a,i)=>{a.visible=t>309;const k=((rt*0.6+i/3)%1);a.position.set(68+0.4+k*1.6,-1.6+(i-1)*0.9,2.2);});
    setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: TOGETHER (316–338) + FINALE
   ============================================================ */
function buildTogether(fin){
  const S=mkScene(fin?'#ffd9ec':'#fff6dc',fin?'#dcecff':'#e8fbff',0xf0eef6,'#c8d8c8');const s=S.scene;const O=fin?338:316;
  const cells=[0,1,2].map(i=>{const g=new THREE.Group();g.position.set(-7+i*7,1.6,0);const a=rbc();a.scale.setScalar(0.9);g.add(a);const p=plantCellT();p.scale.setScalar(0.5);p.position.y=-3.6;p.userData.set([0.8,0.3,1][i]);g.add(p);
    const l=textSprite(['ISOTONIC','HYPERTONIC','HYPOTONIC'][i],['#2fa36b','#ff6fae','#2f8fff'][i],'#fff',0.55);l.position.y=2.6;g.add(l);a.scale.set([0.9,0.55,1.2][i],[0.9,0.55,1.2][i],[0.9,0.5,1.2][i]);s.add(g);return {g,a};});
  const formula=textSprite('Ψ = Ψs + Ψp','#8a4dff','#fff',0.9);formula.position.set(0,6,0);s.add(formula);const f2=textSprite('Ψs = −iCRT','#e08a00','#fff',0.75);f2.position.set(0,-7.2,0);s.add(f2);
  const conf=fin?confettiIn(s):null;if(!fin)[[317,'pop'],[322.2,'ding'],[328.2,'fanfare']].forEach(([a,b])=>evG(a,b));
  S.labels=[];
  S.update=(t,rt)=>{cells.forEach((c,i)=>{c.a.rotation.set(0.6,rt*0.4+i,0);if(fin)c.g.position.y=1.6+Math.abs(Math.sin(rt*3+i))*0.6;});if(conf)conf(t-O,rt);
    const cx=fin?-5:0;camera.position.set(cx+Math.sin(rt*0.2)*2,0.6,fin?25:22);camera.lookAt(cx,-0.6,0);};
  return globalTime(S,O);
}
//@@SCHED
const SCHED=[[0,'osmo'],[54,'tonic'],[132,'psi'],[218,'practice'],[316,'together'],[338,'finale']];
const CUTS=[[54,'CELLS IN SOLUTIONS!'],[132,'WATER POTENTIAL!'],[218,'MATH TIME!'],[316,'ALL TOGETHER!'],[338,'TA-DA!']];
//@@PIP
const FIN0=338;
const PIP_JUMPS=[53,105,131,159,217,239,267,289,315,336];
const PIP_SWEAT=[],PIP_SHIVER=[[90.2,97]];
const PIP_OUTFIT=on=>({goggles:on(28,132),chef:false,band:on(132,218),explorer:on(218,316),shades:on(316,FIN0)});
//@@QUIZ
const ANS={1:'Isotonic',2:'Hypertonic',3:'Hypotonic',4:'Shriveled',5:'Normal',6:'Lysed',7:'Plasmolysis',8:'Turgid',9:'Cell wall',10:'Central vacuole',11:'Water potential (Ψ)',12:'Solute potential (Ψs)',13:'Pressure potential (Ψp)',14:'Ionization constant (i)',15:'Molar concentration (C)',16:'Pressure constant (R)',17:'Temperature in Kelvin (T)'};
const BANK=Object.values(ANS).slice().sort((a,b)=>a.localeCompare(b));
const NBL=Object.keys(ANS).length;
const DIAG_NOTE='Top: animal and plant cells in three solutions (the dots are solutes that cannot cross the membrane). Bottom: the water potential formulas.';
const DIAG=(()=>{
  const F='font-family="Nunito,sans-serif"';
  const col=(x,n)=>{let d='';for(let i=0;i<n;i++)d+=`<circle cx="${x-80+((i*53)%160)}" cy="${50+((i*37)%240)}" r="4" fill="#e08a00"/>`;return d;};
  const rbcS=(x,y,sx,sy)=>`<ellipse cx="${x}" cy="${y}" rx="${36*sx}" ry="${36*sy}" fill="#e0303f" stroke="#a01020" stroke-width="3"/><ellipse cx="${x}" cy="${y}" rx="${14*sx}" ry="${14*sy}" fill="#c0202f"/>`;
  const plantS=(x,y,k)=>{const w=96,h=96,m=lerp(0.55,0.94,k);return `<rect x="${x-w/2-6}" y="${y-h/2-6}" width="${w+12}" height="${h+12}" fill="#3d9a3d" rx="4"/><rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" fill="#eafbe0"/><rect x="${x-w*m/2}" y="${y-h*m/2}" width="${w*m}" height="${h*m}" fill="#c8f5a8" stroke="#e0a000" stroke-width="2.5" rx="6"/><ellipse cx="${x}" cy="${y}" rx="${w*m*0.36}" ry="${h*m*0.36}" fill="#7cc8ff"/>`;};
  const burst=(x,y)=>[0,1,2,3,4,5,6].map(i=>{const a=i/7*Math.PI*2;return `<path d="M${(x+Math.cos(a)*14).toFixed(0)},${(y+Math.sin(a)*14).toFixed(0)} L${(x+Math.cos(a)*38).toFixed(0)},${(y+Math.sin(a)*38).toFixed(0)}" stroke="#e0303f" stroke-width="5" stroke-linecap="round"/>`;}).join('');
  const eq=(x,y,parts)=>{let cx=x;return parts.map(([tx,c])=>{const w=tx.length*15+14;const out=`<rect x="${cx}" y="${y-22}" width="${w}" height="40" rx="10" fill="${c}"/><text x="${cx+w/2}" y="${y+6}" text-anchor="middle" font-size="22" font-weight="900" fill="#fff" ${F}>${tx}</text>`;parts.pos=(parts.pos||[]).concat([[cx+w/2]]);cx+=w+8;return out;}).join('');};
  const p1=[['Ψ','#8a4dff'],['=','#6b7c93'],['Ψs','#e08a00'],['+','#6b7c93'],['Ψp','#16a58c']];const p2=[['Ψs','#e08a00'],['= −','#6b7c93'],['i','#8a4dff'],['C','#2f8fff'],['R','#16a58c'],['T','#ff6fae']];
  const e1=eq(70,430,p1),e2=eq(470,430,p2);const P1=p1.pos.map(a=>a[0]),P2=p2.pos.map(a=>a[0]);
  const marks=[[1,146,26],[2,430,26],[3,714,26],[4,520,138],[5,236,138],[6,800,138],[7,520,334],[8,800,334],[9,206,236],[10,236,334],[11,P1[0],484],[12,P1[2],484],[13,P1[4],484],[14,P2[2],484],[15,P2[3],484],[16,P2[4],484],[17,P2[5],484]];
  const ptr=[[520,138,470,118],[236,138,180,118],[800,138,760,118],[520,334,476,290],[800,334,760,300],[206,236,158,236],[236,334,166,282]];
  return `<svg viewBox="0 0 860 540" role="img" aria-label="Diagram: cells in three solutions and the water potential formulas, with 17 numbered blanks">
<rect x="14" y="44" width="264" height="330" rx="16" fill="#e6f8ee" stroke="#2fa36b" stroke-width="3"/><rect x="298" y="44" width="264" height="330" rx="16" fill="#ffeef5" stroke="#ff6fae" stroke-width="3"/><rect x="582" y="44" width="264" height="330" rx="16" fill="#e8f2ff" stroke="#2f8fff" stroke-width="3"/>
${col(146,8)}${col(430,26)}${col(714,2)}
${rbcS(146,118,1,1)}${rbcS(430,118,0.62,0.55)}${burst(714,118)}${plantS(146,280,0.8)}${plantS(430,280,0.3)}${plantS(714,280,1)}
${e1}${e2}
${ptr.map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#16351f" stroke-width="2.5"/>`).join('')}
${marks.map(([n,x,y])=>`<g class="mk" data-n="${n}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="15" fill="#1d6b2c" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" ${F}>${n}</text></g>`).join('')}
</svg>`;})();
const MCQ=[
 ['Osmosis is…',['The diffusion of water across a selectively permeable membrane','The pumping of salt','The movement of solute against its gradient','Cell eating'],'Water moves; blocked solutes stay put.',0],
 ['Tonicity is…',['The ability of an extracellular solution to cause a cell to gain or lose water','The temperature of a solution','The number of membrane proteins','The pressure inside a nucleus'],'It depends on solutes that cannot cross the membrane.',1],
 ['Tonicity depends on the concentration of…',['Solutes that cannot pass through the membrane','Solutes that pass freely','Water only','ATP'],'Nonpenetrating solutes create the imbalance.',1],
 ['In an isotonic solution…',['There is no net movement of water','Water rushes in','Water rushes out','The cell bursts'],'Water moves in and out at the same rate.',2],
 ['A cell is placed in a hypertonic solution. What happens?',['The cell loses water','The cell gains water','Nothing','The cell makes more solute instantly'],'More nonpenetrating solute outside pulls water out.',3],
 ['Plasmolysis is when…',['A plant cell\'s vacuole shrinks and the membrane pulls away from the wall','An animal cell bursts','A plant cell becomes turgid','A cell divides'],'It happens in a hypertonic solution.',3],
 ['What happens to an animal cell in a hypotonic solution?',['It swells and can lyse','It shrivels','Nothing','It undergoes plasmolysis'],'Water enters; there is no wall to push back.',4],
 ['Plant cells work best in a ___ solution, where they stay turgid.',['hypotonic','hypertonic','isotonic','saturated'],'Water enters and the wall maintains turgor pressure.',4],
 ['A plant cell (0.15 M NaCl inside) is placed in 0.3 M NaCl. Water will…',['Leave the cell','Enter the cell','Not move','Turn into NaCl'],'Water moves from low solute to high solute.',8],
 ['Water flows from…',['High water potential to low water potential','Low water potential to high water potential','Low pressure to high pressure','High solute to low solute'],'Like water flowing downhill.',5],
 ['Water also moves from…',['Low solute concentration to high solute concentration','High solute to low solute','Low pressure to high pressure','Negative to more positive Ψ'],'Solutes lower water potential.',5],
 ['Ψ = ?',['Ψs + Ψp','Ψs − Ψp','−iCRT + T','Ψs × Ψp'],'Water potential = solute potential + pressure potential.',6],
 ['What is the water potential of pure water in an open container?',['0 MPa','−1 MPa','+10 bars','Depends on volume'],'No solutes and no extra pressure.',6],
 ['Adding solute to water makes its solute potential…',['More negative, lowering water potential','More positive','Zero','Unchanged'],'Solutes bind free water.',6],
 ['Pressure potential in an open beaker is…',['0','Always negative','Always positive','Equal to Ψs'],'"Open air" means Ψp = 0.',6],
 ['1 MPa equals…',['10 bars','100 bars','0.1 bars','1 bar'],'Units of water potential.',6],
 ['In Ψs = −iCRT, "i" is…',['The ionization constant (number of particles formed)','The temperature','The pressure constant','The molarity'],'Sucrose i = 1; NaCl i = 2.',7],
 ['What is i for NaCl?',['2','1','3','0'],'NaCl → Na⁺ + Cl⁻.',7],
 ['What is i for sucrose?',['1','2','6','12'],'Sucrose doesn\'t ionize.',7],
 ['Convert 27 °C to kelvin.',['300 K','273 K','246 K','327 K'],'K = 273 + °C.',7],
 ['R (pressure constant) in bars is…',['0.0831 L·bar/mol·K','0.00831 L·bar/mol·K','8.31 L·bar/mol·K','273 L·bar/mol·K'],'0.00831 is for MPa.',7],
 ['Solute potential of 0.3 M sugar at 27 °C (in bars)?',['−7.48 bars','−3.74 bars','+7.48 bars','−14.96 bars'],'−(1)(0.3)(0.0831)(300).',9],
 ['Water potential of that 0.3 M sugar solution in an open beaker?',['−7.48 bars','0 bars','+7.48 bars','−3.74 bars'],'Ψp = 0, so Ψ = Ψs.',9],
 ['Solute potential of 0.2 M NaCl at 30 °C (in bars)?',['−10.07 bars','−5.04 bars','−4.98 bars','+10.07 bars'],'−(2)(0.2)(0.0831)(303).',10],
 ['Root tissue (Ψ = −4.6 bars) is placed in a solution with Ψ = −4.87 bars. Water will move…',['Out of the root into the solution','Into the root','Not at all','Only if pressure is added'],'From higher Ψ (−4.6) to lower Ψ (−4.87).',11],
 ['Which solution has the LOWEST water potential (all open, same temperature)?',['0.4 M NaCl','0.4 M sucrose','0.1 M NaCl','Pure water'],'NaCl: i = 2, and higher C → most negative.',11]
];
const FRQS=[
 {title:'Practice FRQ #1: Potato cores',prompt:'A student places potato cores in beakers of sucrose solution at 22 °C. Cores in 0.0 M and 0.2 M gain mass; cores in 0.4 M and 0.6 M lose mass. The core mass does not change at about 0.3 M.',
  parts:[['a','Explain why the cores in 0.6 M sucrose lose mass.','0.6 M sucrose is <b>hypertonic</b> to the potato cells: it has a <b>lower water potential</b> (more negative Ψs). Water moves by <b>osmosis</b> from <b>high Ψ</b> (potato) to <b>low Ψ</b> (solution), so the cores lose water and mass.'],
   ['b','Calculate the solute potential of the 0.3 M solution (i = 1, R = 0.0831 L·bar/mol·K).','T = 22 + 273 = 295 K. Ψs = −(1)(0.3)(0.0831)(295) = <b>−7.35 bars</b>.'],
   ['c','Estimate the water potential of the potato cells and justify.','About <b>−7.35 bars</b>. At ~0.3 M there is <b>no net change</b> in mass, so the solution is <b>isotonic</b> to the cells: their water potentials are equal (open beaker, Ψp = 0).']]},
 {title:'Practice FRQ #2: Red blood cells vs plant cells',prompt:'A red blood cell and a plant cell are both placed in distilled water.',
  parts:[['a','Identify the tonicity of distilled water relative to each cell.','Distilled water is <b>hypotonic</b> to both cells: it has <b>fewer solutes</b> (higher water potential) than the cytoplasm.'],
   ['b','Predict what happens to each cell and explain the difference.','Water enters both cells by osmosis. The <b>red blood cell swells and lyses</b> because it has no cell wall. The <b>plant cell becomes turgid</b>: its <b>cell wall</b> pushes back, building <b>turgor pressure</b> (Ψp increases) that stops further net water entry. This is optimal for plants.']]}
];
//@@INIT
  build('osmo',buildOsmo);build('tonic',buildTonic);build('psi',buildPsi);build('practice',buildPractice);build('together',()=>buildTogether(false));build('finale',()=>buildTogether(true));
