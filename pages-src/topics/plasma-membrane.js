//@@TITLE
Pip's Plasma Membrane Deep Dive
//@@CSS
.c-head{background:#4f8cff}.c-tail{background:#e0b000;color:#3a2400}.c-chol{background:#ff9f1c;color:#3a2400}.c-int{background:#8a4dff}.c-per{background:#2fa36b}.c-gly{background:#ff6fae}.c-wall{background:#3d9a3d}
//@@FINAL
    <div class="col lr"><h3>① Phospholipids</h3><p class="where">📍 Topic 2.3</p><p><b>Amphipathic:</b> hydrophilic head (phosphate + glycerol), hydrophobic tails. They form a <b>bilayer</b>.</p></div>
    <div class="col cc"><h3>② Selective permeability</h3><p class="where">📍 the membrane's job</p><p>Heads face the water inside and outside; tails hide in the middle. The membrane controls what enters and exits.</p></div>
    <div class="col ox"><h3>③ Fluid mosaic model</h3><p class="where">📍 Topic 2.4</p><p><b>Fluid:</b> weak hydrophobic interactions; unsaturated tails & cholesterol help. <b>Mosaic:</b> integral & peripheral proteins, glycoproteins, glycolipids.</p></div>
    <div class="col fe"><h3>④ Plant cell wall</h3><p class="where">📍 outside the membrane</p><p>Cellulose; shape, protection, water regulation; thicker than membranes; plasmodesmata connect cells.</p></div>
//@@H1
PIP'S <span>PLASMA MEMBRANE</span> DEEP DIVE
//@@INTRO
Everything from Unit 2, Topics 2.3 &amp; 2.4: phospholipids, selective permeability, the fluid mosaic model, cholesterol, membrane proteins and carbohydrates, and the plant cell wall!
//@@HINT
about 4½ min · 🔊 sound on · Space = play/pause · N/P = next/prev chapter · ←/→ = skip 5s · C = chapters · I = notes · Q = quiz
//@@CONTENT
const TOTAL=276;
const PARTS={1:['Part 1 · Phospholipids','#bfe9ff'],2:['Part 2 · Fluid mosaic model','#fff3a8'],3:['Part 3 · Mosaic & cell wall','#ffd0e6'],4:['Wrap-up','#bff0d8']};
const CHAPTERS=[
  {t:0,  p:1,name:'Phospholipid review'},
  {t:30, p:1,name:'The plasma membrane'},
  {t:56, p:1,name:'Selective permeability'},
  {t:80, p:2,name:'Fluid: the membrane moves'},
  {t:104,p:2,name:'Unsaturated tails & fluidity'},
  {t:126,p:2,name:'Cholesterol'},
  {t:150,p:3,name:'Mosaic: membrane proteins'},
  {t:178,p:3,name:'Membrane carbohydrates'},
  {t:202,p:3,name:'The plant cell wall'},
  {t:228,p:4,name:'Putting it all together'},
  {t:250,p:4,name:'Recap'}
];
const CAPS=[
  [0.5,6,"Hiya, it's Pip! 🌱 Today: Topics 2.3 and 2.4, the PLASMA MEMBRANE!"],
  [6,12,"First, a Unit 1 review: here's a PHOSPHOLIPID. Can you name parts A, B, C and D?"],
  [12,18,"A: the PHOSPHATE GROUP. B: GLYCEROL."],
  [18,24,"C: the HYDROPHILIC HEAD (water-loving). D: the HYDROPHOBIC TAILS (water-fearing)."],
  [24,30,"Remember that combo. It's the secret to how every membrane works!"],
  [30.8,36,"The PLASMA MEMBRANE separates the cell's internal environment from the external environment."],
  [36,42,"It's made primarily of PHOSPHOLIPIDS, which are AMPHIPATHIC: a hydrophilic head and hydrophobic tails."],
  [42,48,"So in water they arrange themselves into a BILAYER. 🫧"],
  [48,56,"Two layers, tail to tail, all the way around the cell!"],
  [56.8,62,"SELECTIVE PERMEABILITY: membranes regulate the substances that enter and exit."],
  [62,68,"The hydrophilic heads point TOWARD the watery environments, inside and outside the cell. 💧"],
  [68,74,"The hydrophobic tails face INWARD, away from the water."],
  [74,80,"That oily middle is what makes the membrane picky about what gets through!"],
  [80.8,86,"Scientists describe membranes with the FLUID MOSAIC MODEL."],
  [86,92,"FLUID: the membrane is held together by WEAK hydrophobic interactions, so it can MOVE and SHIFT."],
  [92,98,"Phospholipids drift sideways and wiggle constantly. It's more like olive oil than a wall!"],
  [98,104,"And TEMPERATURE affects fluidity. 🌡️"],
  [104.8,110,"When it's COLD, membranes can pack too tightly and stiffen up. 🥶"],
  [110,116,"UNSATURATED hydrocarbon tails help maintain fluidity at LOW temperatures."],
  [116,126,"Their KINKS prevent the phospholipids from packing tightly together!"],
  [126.8,132,"CHOLESTEROL helps maintain fluidity at BOTH high and low temperatures."],
  [132,138,"At HIGH temperatures, it REDUCES MOVEMENT, so the membrane doesn't get too runny. 🔥"],
  [138,144,"At LOW temperatures, it REDUCES TIGHT PACKING of phospholipids, so the membrane doesn't freeze up. ❄️"],
  [144,150,"A fluidity buffer!"],
  [150.8,156,"MOSAIC: the membrane is made of MANY different macromolecules, like tiles in a mosaic. 🧩"],
  [156,162,"Two major categories of membrane proteins. INTEGRAL proteins are embedded into the lipid bilayer…"],
  [162,168,"…also called TRANSMEMBRANE proteins. They're AMPHIPATHIC too: hydrophobic in the middle, hydrophilic at the ends."],
  [168,178,"PERIPHERAL proteins are NOT embedded. They're loosely bonded to the surface."],
  [178.8,184,"MEMBRANE CARBOHYDRATES are important for CELL-TO-CELL RECOGNITION. 🤝"],
  [184,190,"GLYCOLIPIDS: carbohydrates bonded to lipids."],
  [190,196,"GLYCOPROTEINS: carbohydrates bonded to proteins. These are the MOST ABUNDANT."],
  [196,202,"They act like name tags, so cells can recognize each other!"],
  [202.8,208,"PLANT CELLS have a CELL WALL covering their plasma membranes. It's extracellular (not in animal cells)."],
  [208,214,"It provides SHAPE and STRUCTURE, PROTECTION, and REGULATION of water intake."],
  [214,220,"It's made of CELLULOSE, and it's THICKER than the plasma membrane."],
  [220,228,"PLASMODESMATA are hole-like structures in the wall, filled with cytosol, that connect neighboring cells."],
  [228.8,234,"Let's put it ALL together! A phospholipid BILAYER with heads out and tails in…"],
  [234,240,"…that stays FLUID thanks to unsaturated tails and cholesterol…"],
  [240,250,"…a MOSAIC of integral and peripheral proteins, glycoproteins and glycolipids. Selective, flexible, smart! 🧠"],
  [250.8,256.5,"You did it! 🎉 Amphipathic phospholipids form a selectively permeable bilayer."],
  [256.5,263,"Fluid mosaic model: fluid lipids + a mosaic of proteins and carbs. Plants add a cellulose wall!"],
  [263,274,"Now hit REVIEW QUIZ! Label the diagram, try practice questions, and tackle the practice FRQs. 📝"]
];
const ch=(c,txt,sub)=>`<span class="chip ${c}">${txt}${sub?`<i>${sub}</i>`:''}</span>`;
const op=x=>`<span class="op">${x}</span>`;
const fluTable=`<table class="cmp sum"><tr><td></td><th style="background:#2f8fff">Low temperature ❄️</th><th style="background:#ff7a2f">High temperature 🔥</th></tr>
<tr><td>Problem</td><td>phospholipids pack tightly (too stiff)</td><td>phospholipids move too much (too fluid)</td></tr>
<tr><td>Unsaturated tails</td><td>kinks prevent tight packing</td><td>n/a</td></tr>
<tr><td>Cholesterol</td><td>reduces tight packing</td><td>reduces movement</td></tr></table>`;
const protTable=`<table class="cmp sum"><tr><td></td><th style="background:#8a4dff">Integral (transmembrane)</th><th style="background:#2fa36b">Peripheral</th></tr>
<tr><td>Where</td><td>embedded in the lipid bilayer</td><td>loosely bonded to the surface</td></tr><tr><td>Note</td><td>amphipathic</td><td>not embedded</td></tr></table>`;
const INFO=[
 `<h2>Phospholipid review</h2><div class="where">📍 Unit 1 → Topic 2.3</div><ul>
  <li><b>A:</b> phosphate group</li><li><b>B:</b> glycerol</li><li><b>C:</b> hydrophilic head</li><li><b>D:</b> hydrophobic tails</li></ul>`,
 `<h2>The plasma membrane</h2><div class="where">📍 Topic 2.3</div><ul>
  <li>Separates the <b>internal</b> cell environment from the <b>external</b> environment.</li>
  <li>Made primarily of <b>phospholipids</b>.</li>
  <li>Phospholipids are <b>amphipathic</b>: hydrophilic head, hydrophobic tails.</li>
  <li>They form a <b>bilayer</b>.</li></ul>`,
 `<h2>Selective permeability</h2><div class="where">📍 regulating what enters & exits</div><ul>
  <li><b>Selective permeability:</b> the ability of membranes to regulate the substances that enter and exit.</li>
  <li>Hydrophilic heads oriented <b>toward</b> aqueous environments.</li>
  <li>Hydrophobic tails face <b>inward, away</b> from aqueous environments.</li></ul>`,
 `<h2>Fluid mosaic model: fluid</h2><div class="where">📍 Topic 2.4</div><ul>
  <li>A model to describe the structure of cell membranes.</li>
  <li><b>Fluid:</b> held together by <b>weak hydrophobic interactions</b>, so the membrane can <b>move and shift</b>.</li>
  <li><b>Temperature</b> affects fluidity.</li></ul>`,
 `<h2>Unsaturated tails & fluidity</h2><div class="where">📍 low temperatures</div><ul>
  <li><b>Unsaturated</b> hydrocarbon tails help maintain fluidity at <b>low temps</b>.</li>
  <li><b>Kinked tails</b> prevent tight packing of phospholipids.</li></ul>`,
 `<h2>Cholesterol</h2><div class="where">📍 fluidity buffer</div><ul>
  <li>Helps maintain fluidity at <b>high and low</b> temperatures.</li>
  <li><b>High temp:</b> reduces movement.</li>
  <li><b>Low temp:</b> reduces tight packing of phospholipids.</li></ul>${fluTable}`,
 `<h2>Mosaic: membrane proteins</h2><div class="where">📍 many macromolecules</div><ul>
  <li><b>Mosaic:</b> comprised of many macromolecules.</li>
  <li><b>Integral proteins:</b> embedded into the lipid bilayer; aka <b>transmembrane</b> proteins; <b>amphipathic</b>.</li>
  <li><b>Peripheral proteins:</b> not embedded; loosely bonded to the surface.</li></ul>${protTable}`,
 `<h2>Membrane carbohydrates</h2><div class="where">📍 cell-to-cell recognition</div><ul>
  <li>Important for <b>cell-to-cell recognition</b>.</li>
  <li><b>Glycolipids:</b> carbohydrates bonded to lipids.</li>
  <li><b>Glycoproteins:</b> carbohydrates bonded to proteins (<b>most abundant</b>).</li></ul>`,
 `<h2>The plant cell wall</h2><div class="where">📍 extracellular structure</div><ul>
  <li>Plants have a cell wall covering their plasma membranes (not found in animal cells).</li>
  <li>Provides <b>shape/structure</b>, <b>protection</b>, <b>regulation of water intake</b>.</li>
  <li>Made of <b>cellulose</b>; <b>thicker</b> than plasma membranes.</li>
  <li>Contains <b>plasmodesmata</b>: hole-like structures filled with cytosol that connect adjacent cells.</li></ul>`,
 `<h2>Putting it all together</h2><div class="where">📍 Topics 2.3–2.4</div><ul>
  <li>Phospholipid bilayer: heads out, tails in → <b>selectively permeable</b>.</li>
  <li><b>Fluid</b> (unsaturated tails, cholesterol) <b>mosaic</b> (integral & peripheral proteins, glycoproteins, glycolipids).</li></ul>${fluTable}`,
 `<h2>Recap</h2><ul><li>Phospholipids: amphipathic → bilayer</li><li>Heads toward water, tails inward → selective permeability</li><li>Fluid: weak hydrophobic interactions; unsaturated tails & cholesterol</li><li>Mosaic: integral/peripheral proteins; glycolipids & glycoproteins</li><li>Plant cell wall: cellulose, plasmodesmata</li></ul>
  <div class="quiz"><b>Next:</b> press 📝 to label the diagram, try practice questions, and practice the FRQs!</div>`
];
const CARDS=[
  {a:24.4,b:30,html:`<div class="pixhead">PHOSPHOLIPID</div><div class="row">${ch('c-chol','A · phosphate group')}${ch('c-tail','B · glycerol')}${ch('c-head','C · hydrophilic head')}${ch('c-tail','D · hydrophobic tails')}</div>`},
  {a:74.4,b:80,html:`<div class="pixhead">SELECTIVELY PERMEABLE</div><div class="oil"><div class="r"><big>HEADS</big>face the water (inside & outside)</div><div class="o"><big>TAILS</big>face inward, away from water</div></div>`},
  {a:144.4,b:150,html:`<div class="pixhead">KEEPING THE MEMBRANE FLUID</div>${fluTable}`},
  {a:170.4,b:178,html:`<div class="pixhead">MEMBRANE PROTEINS</div>${protTable}`},
  {a:196.4,b:202,html:`<div class="pixhead">NAME TAGS</div><div class="row">${ch('c-gly','glycolipid','carb + lipid')}${ch('c-gly','glycoprotein','carb + protein · most abundant')}${op('→')}${ch('c-per','cell-to-cell recognition')}</div>`}
];
//@@SCENES
/* ---------- topic models ---------- */
const HEADG=new THREE.SphereGeometry(0.33,12,9);
function lipidMini(o={}){const g=new THREE.Group();const h=new THREE.Mesh(HEADG,toon(o.head||'#5aa0ff'));h.position.y=0.95;g.add(h);
  const t1=new THREE.Mesh(G.cyl,toon(o.tail||'#ffd23f'));t1.scale.set(0.07,1.1,0.07);t1.position.set(-0.12,0.15,0);g.add(t1);
  const t2=new THREE.Group();t2.position.set(0.12,0.7,0);const a=new THREE.Mesh(G.cyl,toon(o.tail||'#ffd23f'));a.scale.set(0.07,0.55,0.07);a.position.y=-0.27;t2.add(a);
  const b=new THREE.Mesh(G.cyl,toon(o.tail||'#ffd23f'));b.scale.set(0.07,0.6,0.07);b.position.y=-0.55;b.rotation.z=o.kink?0.55:0;b.position.x=o.kink?0.16:0;b.position.y=o.kink?-0.78:-0.83;t2.add(b);g.add(t2);
  g.userData={head:h};return g;}
function membranePatch(nx,nz,sp,o={}){const g=new THREE.Group();const L=[];
  for(let i=0;i<nx;i++)for(let k=0;k<nz;k++)[1,-1].forEach(sd=>{if(o.skip&&o.skip(i,k))return;const kink=o.kinkAll?true:o.noKink?false:((i*3+k*5+(sd>0?1:0))%4===0);const l=lipidMini({kink,head:(i+k)%5===0?'#ff9f1c':'#5aa0ff'});
    const home=V3((i-(nx-1)/2)*sp,sd*0.5,(k-(nz-1)/2)*sp);l.position.copy(home);if(sd<0)l.rotation.z=Math.PI;g.add(l);L.push({l,home,sd,i,k,ph:rr(0,6)});});
  g.userData.L=L;return g;}
function cholesterolMol(s=1){const g=new THREE.Group();const st=steroidMini();st.scale.setScalar(0.32*s);g.add(st);const oh=atom('O',0.14*s,{label:false});oh.position.set(-0.25*s,0.55*s,0);g.add(oh);
  const tail=new THREE.Mesh(G.cyl,toon('#e0a000'));tail.scale.set(0.05*s,0.5*s,0.05*s);tail.position.set(0.15*s,-0.65*s,0);g.add(tail);return g;}
function steroidMini(){const g=new THREE.Group();const cols=['#ff5a2a','#ff7a3a','#ff9a4a','#ffb35a'];[[0,1.8],[0,0.6],[0.9,-0.4],[0.9,-1.5]].forEach(([x,y],i)=>{const m=new THREE.Mesh(i===3?G.pentP:G.hexP,toon(cols[i]));m.scale.setScalar(4.2);m.rotation.x=Math.PI/2;m.position.set(x,y,0);g.add(m);});return g;}
function integralProt(col='#8a4dff',o={}){const g=new THREE.Group();const n=o.n||5;const mat=flashMat(col);for(let i=0;i<n;i++){const a=i/n*Math.PI*2;const c=new THREE.Mesh(capsuleGeo(0.32,2.6),mat);c.position.set(Math.cos(a)*0.55,0,Math.sin(a)*0.55);g.add(c);}
  if(o.channel){const hole=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,3.4,16,1,true),toon('#2a1a5a',{side:THREE.DoubleSide}));g.add(hole);}
  const band=new THREE.Mesh(new THREE.CylinderGeometry(1.0,1.0,1.6,24,1,true),toon('#ffd23f',{transparent:true,opacity:0.35,side:THREE.DoubleSide,depthWrite:false}));g.add(band);g.userData={mat,band};return g;}
function peripheralProt(col='#2fa36b'){const g=new THREE.Group();const m=flashMat(col);g.add(lobe(0,0,0,0.9,0.5,0.7,null,m));g.add(lobe(0.6,0.2,0,0.45,0.35,0.45,null,m));g.userData.mat=m;return g;}
function sugarTree(n=5,col='#ff6fae'){const g=new THREE.Group();let prev=V3(0,0,0);const pts=[];for(let i=0;i<n;i++){const p=V3((i%2?0.25:-0.25)+(i>2?0.4:0),0.45+i*0.42,0);const b=new THREE.Mesh(G.hexP,toon(col));b.scale.setScalar(1.7);b.rotation.x=Math.PI/2;b.position.copy(p);g.add(b);g.add(stick(prev,p,0.04,'#c0407a'));prev=p;pts.push(p);}
  const br=V3(-0.55,pts[2].y+0.25,0);const bb=new THREE.Mesh(G.hexP,toon(col));bb.scale.setScalar(1.7);bb.rotation.x=Math.PI/2;bb.position.copy(br);g.add(bb);g.add(stick(pts[2],br,0.04,'#c0407a'));return g;}
function waterLayer(n,y,w,d){const L=[];for(let i=0;i<n;i++){const m=waterMol({s:0.42});L.push({m,b:V3(rr(-w,w),y+rr(-0.8,0.8),rr(-d,d)),ph:rr(0,6)});}return L;}

/* ============================================================
   SCENE: PHOSPHOLIPID (0–56)
   ============================================================ */
function buildLipid(){
  const S=mkScene('#d6f0ff','#fff8e6',0xeef4f2,'#c8d8b8');const s=S.scene;const O=0;floorDisc(s,'#e6f4ff',-8);
  const P=phospholipid({s:2.4,kink:true});P.position.set(3.2,0.6,0);s.add(P);
  const letters=['A','B','C','D'].map((l,i)=>{const sp=textSprite(l,['#ff9f1c','#c79a00','#2f8fff','#e0a000'][i],'#fff',0.8);s.add(sp);return sp;});
  const tank=new THREE.Mesh(G.box,toon('#7cc8ff',{transparent:true,opacity:0.25,depthWrite:false}));tank.scale.set(26,10,6);tank.position.set(18,0,0);s.add(tank);
  const lips=[];for(let i=0;i<28;i++){const top=i<14;const l=lipidMini({kink:i%3===0});s.add(l);lips.push({l,top,home:V3(9+(i%14)*1.3,top?0.5:-0.5,0),from:V3(18+rr(-11,11),rr(-4,4),rr(-2,2)),r0:rr(0,6)});}
  const ws=waterLayer(20,0,12,2.5);ws.forEach(o=>{o.b.x+=18;o.b.y=(o.ph>3?3.6:-3.6)+rr(-0.6,0.6);s.add(o.m);});
  const inL=textSprite('INSIDE the cell','#d6336c','#fff',0.6),outL=textSprite('OUTSIDE the cell','#2f8fff','#fff',0.6);inL.position.set(18,-4.6,1);outL.position.set(18,4.6,1);s.add(inL,outL);
  [[0.4,'boing'],[6.2,'pop'],[12.2,'ding'],[15,'ding'],[18.2,'ding'],[21,'ding'],[31,'whoosh'],[42.2,'bling'],[48.2,'pop']].forEach(([a,b])=>evG(a,b));
  const wl=k=>()=>P.localToWorld(P.userData[k].clone());
  S.labels=[['phosphate group',()=>P.localToWorld(P.userData.phos.clone()).add(V3(2.6,0,0.6)),12.2,30,'#ff9f1c','big'],['glycerol',()=>P.localToWorld(P.userData.gly.clone()).add(V3(-2.4,0,0.6)),15,30,'#c79a00','big'],
    ['HYDROPHILIC head 💧',()=>P.localToWorld(P.userData.head.clone()).add(V3(0,1.2,0.6)),18.2,30,'#2f8fff','big hot'],['HYDROPHOBIC tails',()=>P.localToWorld(P.userData.tails.clone()).add(V3(2.8,0,0.6)),21,30,'#e0a000','big hot'],
    ['PLASMA MEMBRANE',V3(18,6.2,0),30.8,56,'#ff6fae','huge'],['AMPHIPATHIC',V3(12,-6,2),36.2,42,'#8a4dff','big hot'],['BILAYER 🫧',V3(24,-6,2),42.2,56,'#2f8fff','big hot']];
  const cam=[K(0,[-1,1,20],[-1,0.4,0]),K(12,[-0.8,0.6,21],[-0.8,0.2,0]),K(29.6,[-0.8,0.6,21],[-0.8,0.2,0]),K(31.6,[18,1,24],[18,0,0]),K(56,[18,1,22],[18,0,0])];
  S.update=(t,rt)=>{
    const kp=popScale(t,0.4,31.4,0.5,0.4);P.visible=kp>0.01;P.scale.setScalar(Math.max(0.001,kp));P.rotation.y=Math.sin(rt*0.5)*0.3;P.updateMatrixWorld(true);
    const lp=[[P.userData.phos,V3(-1.6,0,0.6)],[P.userData.gly,V3(1.6,0,0.6)],[P.userData.head,V3(-1.4,0.6,0.6)],[P.userData.tails,V3(-1.8,0,0.6)]];
    letters.forEach((sp,i)=>{const k=popScale(t,6.2+i*0.4,31,0.35,0.3);sp.visible=k>0.01;const a=sp.material.userData.aspect;sp.scale.set(0.8*a*Math.max(k,0.001),0.8*Math.max(k,0.001),1);sp.position.copy(P.localToWorld(lp[i][0].clone())).add(lp[i][1]);});
    const v=t>30.6;tank.visible=inL.visible=outL.visible=v;
    lips.forEach((o,i)=>{o.l.visible=v;const k=sm(seg(t,42.2+i*0.12,45+i*0.12));o.l.position.lerpVectors(o.from.clone().add(V3(Math.sin(rt+i)*0.4,Math.cos(rt*0.8+i)*0.4,0)),o.home,k);o.l.rotation.set(0,0,lerp(o.r0+rt*0.6,o.top?0:Math.PI,k));});
    ws.forEach(o=>{o.m.visible=v;o.m.position.set(o.b.x+Math.sin(rt+o.ph)*0.3,o.b.y+Math.cos(rt*0.9+o.ph)*0.2,o.b.z);o.m.rotation.set(rt+o.ph,rt*0.6,0);});
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: FLUID (56–150): selective permeability, fluidity, temperature, cholesterol
   ============================================================ */
function buildFluid(){
  const S=mkScene('#e6f6ff','#fff6e8',0xeef4f6,'#c8d8e0');const s=S.scene;const O=56;
  const mem=membranePatch(14,5,0.72);s.add(mem);const L=mem.userData.L;
  const wa=waterLayer(16,3.4,6,2),wb=waterLayer(16,-3.4,6,2);[...wa,...wb].forEach(o=>s.add(o.m));
  const o2=[0,1].map(()=>{const g=o2Model();s.add(g);return g;});const ion=ionBall('Na','⁺',0.42);s.add(ion);
  const thermo=new THREE.Group();thermo.position.set(7.2,0,2);s.add(thermo);const tg=new THREE.Mesh(capsuleGeo(0.3,4),toon('#ffffff',{transparent:true,opacity:0.6}));tg.position.y=2;thermo.add(tg);thermo.add(ball(0.5,'#ff3b3b'));const merc=new THREE.Mesh(G.cyl,toon('#ff3b3b'));thermo.add(merc);
  // cold packing comparison
  const CX=26;const sat=membranePatch(8,3,0.5,{noKink:true});sat.position.set(CX-4.6,0,0);s.add(sat);const uns=membranePatch(6,3,0.8,{kinkAll:true});uns.position.set(CX+4.4,0,0);s.add(uns);
  const snow=[];for(let i=0;i<30;i++){const b=ball(0.08,null,basic('#ffffff'));s.add(b);snow.push({b,x:rr(-10,10),ph:rr(0,10)});}
  // cholesterol membrane
  const HX=52;const cm=membranePatch(12,4,0.78);cm.position.set(HX,0,0);s.add(cm);const chol=[];for(let i=0;i<10;i++){const c=cholesterolMol(1.4);const top=i%2===0;c.position.set(HX-4+(i>>1)*1.6+0.39,top?0.4:-0.4,(i%3-1)*0.78+0.39);if(!top)c.rotation.z=Math.PI;s.add(c);chol.push(c);}
  const fire=[0,1,2].map(i=>{const h=heatSquiggle();h.scale.setScalar(2);s.add(h);return h;});
  [[56.8,'pop'],[62.2,'whoosh'],[66,'pew'],[68.4,'buzz'],[81,'pop'],[86.2,'blip'],[98.2,'ding'],[105,'rewind'],[110.2,'ding'],[116.2,'bling'],[127,'pop'],[132.2,'zap'],[138.2,'ding'],[144.2,'fanfare']].forEach(([a,b])=>evG(a,b));
  S.labels=[['SELECTIVE PERMEABILITY',V3(0,6.4,0),56.8,80,'#ff6fae','huge'],['heads → water 💧',V3(-3.6,1.8,2.6),62.2,80,'#2f8fff','big hot'],['tails → inward',V3(3.4,0,2.6),68.2,80,'#e0a000','big hot'],
    ['O₂ slips through',V3(-5.6,-2.8,2),64.6,74,'#ff3b3b','big'],['ion blocked ✋',V3(1.6,2.6,2),68.4,74,'#8a4dff','big'],
    ['FLUID 🌊',V3(0,6.4,0),80.8,104,'#2f8fff','huge'],['weak hydrophobic interactions',V3(0,-4.6,2.4),86.2,98,'#e0a000','big'],['temperature matters',V3(7.2,5,2),98.2,104,'#ff3b3b','big hot'],
    ['COLD ❄️',V3(CX,6,0),104.8,126,'#2f8fff','huge'],['saturated: packs tightly',V3(CX-4.6,-3.6,2),105.4,126,'#6b7c93','big'],['UNSATURATED: kinks keep it fluid',V3(CX+4.4,-3.6,2),110.2,126,'#e0a000','big hot'],
    ['CHOLESTEROL',V3(HX,6,0),126.8,150,'#ff9f1c','huge'],['HIGH temp: reduces movement 🔥',V3(HX,4.4,2),132.2,138,'#ff7a2f','big hot'],['LOW temp: reduces packing ❄️',V3(HX,4.4,2),138.2,144,'#2f8fff','big hot']];
  const cam=[K(56,[0,2,18],[0,0,0]),K(80,[0,1.4,16],[0,0,0]),K(81,[0,4,15],[0,0,0]),K(98,[0,4,15],[0,0,0]),K(99,[2,1.4,17],[2,0.6,0]),K(104,[2,1.4,17],[2,0.6,0]),K(105.4,[CX,2,20],[CX,0,0]),K(126,[CX,2,19],[CX,0,0]),K(127.4,[HX,2.4,17],[HX,0,0]),K(150,[HX,2.4,16],[HX,0,0])];
  S.update=(t,rt)=>{
    const fv=t<104.4;mem.visible=fv;const amp=t<86?0.04:t<98?0.22:0.12;
    L.forEach(o=>{o.l.position.set(o.home.x+Math.sin(rt*1.6+o.ph)*amp+(t>86&&t<98?Math.sin(rt*0.6+o.k)*0.35:0),o.home.y+Math.sin(rt*2.4+o.ph)*amp*0.4,o.home.z+Math.cos(rt*1.4+o.ph)*amp);o.l.rotation.x=Math.sin(rt*2+o.ph)*amp*0.6;});
    [...wa,...wb].forEach(o=>{o.m.visible=fv&&t<86;o.m.position.set(o.b.x+Math.sin(rt+o.ph)*0.3,o.b.y,o.b.z+Math.cos(rt*0.8+o.ph)*0.3);o.m.rotation.set(rt+o.ph,rt*0.7,0);});
    o2.forEach((g,i)=>{g.visible=t>62.4&&t<80;const k=((rt*0.3+i/2)%1);g.position.set(-5.6+i*1.4,lerp(4.4,-4.4,k),0.6);g.rotation.z=rt;});
    ion.visible=t>66&&t<80;ion.position.set(1.6,1.9+Math.abs(Math.sin(rt*3))*1.6,0.4);
    thermo.visible=t>98&&t<104.4;const T=0.5+0.35*Math.sin(rt*1.5);merc.scale.set(0.15,0.4+T*3.4,0.15);merc.position.y=(0.4+T*3.4)/2;
    const cv=t>104.6&&t<126.4;sat.visible=uns.visible=cv;
    [sat,uns].forEach((m,j)=>m.userData.L.forEach(o=>{o.l.position.set(o.home.x+Math.sin(rt*2+o.ph)*(j?0.08:0.015),o.home.y,o.home.z);}));
    snow.forEach(o=>{o.b.visible=cv;o.b.position.set(CX+o.x,7-((rt*0.8+o.ph)%14),rr(-0.01,0.01)+2);});
    const hv=t>126.6;cm.visible=hv;chol.forEach((c,i)=>{c.visible=hv&&t>127+i*0.15;});
    const hot=t>132&&t<138,cold=t>138&&t<144;cm.userData.L.forEach(o=>{const a=hot?0.08:cold?0.08:0.15;o.l.position.set(o.home.x+Math.sin(rt*2+o.ph)*a,o.home.y,o.home.z+Math.cos(rt*1.7+o.ph)*a);});
    fire.forEach((f,i)=>{f.visible=hot;f.position.set(HX-3+i*3,3+((rt*0.6+i/3)%1)*1.4,1);});
    snow.forEach(o=>{if(cold){o.b.visible=true;o.b.position.set(HX+o.x*0.7,6-((rt*0.8+o.ph)%10),2);}});
    setCam(cam,t);
  };
  return globalTime(S,O);
}

/* ============================================================
   SCENE: MOSAIC (150–228): proteins, carbohydrates, recognition, cell wall
   ============================================================ */
function buildMosaic(){
  const S=mkScene('#fff0f6','#eef6ff',0xf6eef4,'#d8c8e0');const s=S.scene;const O=150;
  const holes=[[3,1],[4,1],[3,2],[4,2],[9,2],[10,2],[9,1],[10,1]];
  const mem=membranePatch(14,4,0.75,{skip:(i,k)=>holes.some(([a,b])=>a===i&&b===k)});s.add(mem);
  const ip=integralProt('#8a4dff',{channel:true});ip.position.set(-2.65,0,0);s.add(ip);const ip2=integralProt('#b06bff');ip2.position.set(1.85,0,0);s.add(ip2);
  const pp=peripheralProt('#2fa36b');pp.position.set(-0.2,-1.9,1.2);s.add(pp);const pp2=peripheralProt('#3fd26b');pp2.position.set(4.2,1.9,0.8);s.add(pp2);
  const gp=sugarTree(5);gp.position.set(1.85,1.6,0.3);s.add(gp);const gl=sugarTree(4,'#ff9ec4');gl.position.set(-4.85,1.45,0);gl.scale.setScalar(0.85);s.add(gl);
  const chol=[0,1,2].map(i=>{const c=cholesterolMol(1.2);c.position.set(-1.2+i*2.2,0.4,-0.4);s.add(c);return c;});
  // recognition: two cells meet
  const RX=26;const cA=cellBlob('#ffb0cc',2.4,[]),cB=cellBlob('#9fd8ff',2.4,[]);s.add(cA,cB);const tagA=sugarTree(4),tagB=sugarTree(4,'#7fb8ff');tagA.rotation.z=-Math.PI/2;tagB.rotation.z=Math.PI/2;s.add(tagA,tagB);
  // cell wall
  const WX=52;const wall=new THREE.Group();wall.position.set(WX,0,0);s.add(wall);
  [-1,1].forEach(sd=>{const c=new THREE.Group();c.position.x=sd*4.6;wall.add(c);const memb=new THREE.Mesh(G.box,toon('#ffd23f'));memb.scale.set(0.25,7,4);memb.position.x=-sd*0.55;c.add(memb);
    const cyto=new THREE.Mesh(G.box,toon(sd<0?'#c8f5a8':'#d6f7b4',{transparent:true,opacity:0.7}));cyto.scale.set(3.4,7,4);cyto.position.x=sd*1.3;c.add(cyto);
    for(let k=0;k<3;k++){const cp=lobe(sd*1.6,-2+k*2,1.3,0.5,0.28,0.3,'#2fa84a');c.add(cp);}});
  const cellu=[];for(let j=0;j<8;j++)for(let k=0;k<2;k++){const f=new THREE.Mesh(G.cyl,toon(k?'#5fb84a':'#3d9a3d'));f.scale.set(0.12,7,0.12);f.position.set((k?0.3:-0.3)+(j%2?0.15:-0.15),0,-1.8+j*0.5);f.rotation.x=k?0.5:-0.5;wall.add(f);cellu.push(f);}
  const slab=new THREE.Mesh(G.box,toon('#8fd47a',{transparent:true,opacity:0.55}));slab.scale.set(1.5,7,4);wall.add(slab);
  const pd=[-1.8,1.6].map(y=>{const t=new THREE.Mesh(new THREE.CylinderGeometry(0.35,0.35,1.9,16,1,true),toon('#ffd23f',{side:THREE.DoubleSide}));t.rotation.z=Math.PI/2;t.position.set(0,y,1.6);wall.add(t);return t;});
  const flow=[];for(let i=0;i<4;i++){const p=glow('#8be86a',0.7,0.95);s.add(p);flow.push(p);}
  [[151,'pop'],[156.2,'ding'],[162.2,'bling'],[168.2,'boop'],[179,'pop'],[184.2,'ding'],[190.2,'ding'],[196.2,'fanfare'],[203,'pop'],[208.2,'ding'],[214.2,'ding'],[220.2,'bling']].forEach(([a,b])=>evG(a,b));
  S.labels=[['MOSAIC 🧩',V3(0,6.4,0),150.8,178,'#8a4dff','huge'],['INTEGRAL (transmembrane)',V3(-2.65,3.6,1.4),156.2,178,'#8a4dff','big hot'],['amphipathic: hydrophobic middle',V3(-2.65,-3.2,1.8),162.2,168,'#e0a000','big'],
    ['PERIPHERAL',V3(-0.2,-3.4,1.6),168.2,178,'#2fa36b','big hot'],['cholesterol',V3(3.2,-0.6,2.6),151.6,162,'#ff9f1c','big'],
    ['GLYCOPROTEIN (most abundant)',V3(1.85,4.6,0.6),190.2,202,'#ff6fae','big hot'],['GLYCOLIPID',V3(-4.85,4.2,0.6),184.2,202,'#ff6fae','big hot'],['CELL RECOGNITION 🤝',V3(RX,4.6,0),196.2,202,'#2fa36b','big hot'],
    ['PLANT CELL WALL',V3(WX,5.6,0),202.8,228,'#3d9a3d','huge'],['CELLULOSE',V3(WX,-4.4,2),214.2,228,'#3d9a3d','big hot'],['plasma membrane',V3(WX-3.2,-4.2,2.2),203.4,214,'#e0a000','big'],['thicker than the membrane',V3(WX,3.8,2.4),215,220,'#3d9a3d','big'],
    ['PLASMODESMATA',V3(WX,-1.4,2.6),220.2,228,'#c79a00','big hot']];
  const cam=[K(150,[0,2.4,16],[0,0.2,0]),K(177,[0,2,15],[0,0.2,0]),K(179,[-1.4,3,12],[-1.4,2,0]),K(195.6,[-1.4,3,12],[-1.4,2,0]),K(196.8,[RX,1,17],[RX,0.6,0]),K(202,[RX,1,17],[RX,0.6,0]),K(203.4,[WX,1.6,18],[WX,0,0]),K(228,[WX,1.6,17],[WX,0,0])];
  S.update=(t,rt)=>{
    mem.userData.L.forEach(o=>{o.l.position.set(o.home.x+Math.sin(rt*1.6+o.ph)*0.06,o.home.y,o.home.z+Math.cos(rt*1.4+o.ph)*0.06);});
    [ip,ip2].forEach((p,i)=>{p.rotation.y=rt*0.2+i;setGlow(p.userData.mat,t>156.2&&t<168?0.3:0,[0.7,0.5,1]);p.userData.band.visible=t>162&&t<168;});
    popVis(pp,t,168.2,1e9);popVis(pp2,t,168.6,1e9);[pp,pp2].forEach((p,i)=>{p.position.y=(i?1.9:-1.9)+Math.sin(rt*2+i)*0.08;setGlow(p.userData.mat,t>168&&t<178?0.3:0,[0.4,1,0.6]);});
    popVis(gp,t,190.2,1e9);popVis(gl,t,184.2,1e9,0.85);
    const rv=t>196.4&&t<202.4;cA.visible=cB.visible=tagA.visible=tagB.visible=rv;const meet=sm(seg(t,196.6,198.6));cA.position.set(RX-lerp(6,3.2,meet),0.6,0);cB.position.set(RX+lerp(6,3.2,meet),0.6,0);
    tagA.position.copy(cA.position).add(V3(2.2,0,0.8));tagB.position.copy(cB.position).add(V3(-2.2,0,0.8));setGlow(cA.userData.mat,meet>0.95?0.25+0.15*Math.sin(rt*6):0,[1,0.9,0.3]);setGlow(cB.userData.mat,meet>0.95?0.25+0.15*Math.sin(rt*6):0,[1,0.9,0.3]);
    popVis(wall,t,202.8,1e9);wall.rotation.y=Math.sin(rt*0.3)*0.35-0.25;cellu.forEach(f=>setGlow(f.material,0));
    flow.forEach((p,i)=>{p.visible=t>220;const k=((rt*0.4+i/4)%1);wall.updateMatrixWorld(true);p.position.copy(wall.localToWorld(V3(lerp(-1.6,1.6,k),i%2?1.6:-1.8,1.6)));});
    setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: TOGETHER (228–250) + FINALE
   ============================================================ */
function buildTogether(fin){
  const S=mkScene(fin?'#ffd9ec':'#fff6dc',fin?'#dcecff':'#e8fbff',0xf0eef6,'#c8d8c8');const s=S.scene;const O=fin?250:228;
  const holes=[[3,1],[4,1],[3,2],[4,2],[10,2],[11,2],[10,1],[11,1]];const mem=membranePatch(16,4,0.75,{skip:(i,k)=>holes.some(([a,b])=>a===i&&b===k)});s.add(mem);
  const ip=integralProt('#8a4dff',{channel:true});ip.position.set(-3.4,0,0);ip.userData.band.visible=false;s.add(ip);const ip2=integralProt('#b06bff');ip2.position.set(1.9,0,0);ip2.userData.band.visible=false;s.add(ip2);
  const gp=sugarTree(5);gp.position.set(1.9,1.6,0.3);s.add(gp);const pp=peripheralProt();pp.position.set(-0.6,-1.9,1);s.add(pp);
  const chol=[0,1,2,3].map(i=>{const c=cholesterolMol(1.2);c.position.set(-4.6+i*3,0.4,-0.4);s.add(c);return c;});
  const conf=fin?confettiIn(s):null;
  if(!fin)[[229,'pop'],[234.2,'ding'],[240.2,'fanfare']].forEach(([a,b])=>evG(a,b));
  S.labels=fin?[]:[['BILAYER',V3(-6.4,2.6,1.6),229,250,'#2f8fff','big'],['cholesterol',V3(4.6,-0.4,2.6),234.2,250,'#ff9f1c','big'],['integral',V3(-3.4,3.6,1.4),240.2,250,'#8a4dff','big'],['glycoprotein',V3(1.9,4.4,0.6),240.6,250,'#ff6fae','big'],['peripheral',V3(-0.6,-3.4,1.6),241,250,'#2fa36b','big']];
  S.update=(t,rt)=>{
    mem.userData.L.forEach(o=>{o.l.position.set(o.home.x+Math.sin(rt*1.6+o.ph)*0.08,o.home.y+(fin?Math.sin(rt*3+o.home.x)*0.25:0),o.home.z+Math.cos(rt*1.4+o.ph)*0.08);});
    ip.rotation.y=rt*0.2;ip2.rotation.y=-rt*0.2;if(conf)conf(t-O,rt);
    const cx=fin?-3:0;camera.position.set(cx+Math.sin(rt*0.25)*3,3.4+Math.sin(rt*0.3)*0.6,fin?20:17);camera.lookAt(cx,0.4,0);
  };
  return globalTime(S,O);
}
//@@SCHED
const SCHED=[[0,'lipid'],[56,'fluid'],[150,'mosaic'],[228,'together'],[250,'finale']];
const CUTS=[[56,'ZOOM IN!'],[150,'MOSAIC!'],[228,'ALL TOGETHER!'],[250,'TA-DA!']];
//@@PIP
const FIN0=250;
const PIP_JUMPS=[29,55,79,125,149,177,201,227,248];
const PIP_SWEAT=[[132.2,138]],PIP_SHIVER=[[104.8,110],[138.2,144]];
const PIP_OUTFIT=on=>({goggles:on(30,104)||on(144,202),shades:on(126,138),straw:on(202,228),band:on(228,FIN0)});
//@@QUIZ
const ANS={1:'Phosphate group',2:'Glycerol',3:'Hydrophilic head',4:'Hydrophobic tails',5:'Phospholipid bilayer',6:'Integral protein',7:'Peripheral protein',8:'Cholesterol',9:'Glycoprotein',10:'Glycolipid',11:'Unsaturated (kinked) tail',12:'Extracellular fluid',13:'Cytoplasm',14:'Cell wall',15:'Plasmodesma'};
const BANK=Object.values(ANS).slice().sort((a,b)=>a.localeCompare(b));
const NBL=Object.keys(ANS).length;
const DIAG_NOTE='Left: one phospholipid. Middle: the fluid mosaic model of the plasma membrane. Right: two plant cells joined through the cell wall.';
const DIAG=(()=>{
  const F='font-family="Nunito,sans-serif"';
  const lip=(x,y,flip,kink)=>{const s=flip?-1:1;return `<circle cx="${x}" cy="${y}" r="9" fill="#5aa0ff"/><path d="M${x-4},${y+s*8} L${x-4},${y+s*44}" stroke="#e0b000" stroke-width="4"/><path d="M${x+4},${y+s*8} L${x+4},${y+s*24} ${kink?`L${x+12},${y+s*44}`:`L${x+4},${y+s*44}`}" stroke="#e0b000" stroke-width="4" fill="none"/>`;};
  let mem='';for(let i=0;i<17;i++){const x=196+i*20;if((x>262&&x<318)||(x>402&&x<438))continue;mem+=lip(x,200,false,i===13)+lip(x,300,true,i===4);}
  const prot=`<rect x="266" y="176" width="48" height="148" rx="20" fill="#8a4dff" stroke="#5a2cc0" stroke-width="3"/><ellipse cx="370" cy="324" rx="34" ry="16" fill="#2fa36b" stroke="#1f7a4a" stroke-width="3"/>`;
  const chol=`<g transform="translate(420,216)"><polygon points="0,0 10,-6 20,0 20,12 10,18 0,12" fill="#ff9f1c"/><polygon points="20,12 30,6 40,12 40,24 30,30 20,24" fill="#ffb347"/><line x1="10" y1="18" x2="14" y2="50" stroke="#e0a000" stroke-width="4"/></g>`;
  const tree=(x,y,c)=>[0,1,2,3].map(i=>`<polygon points="${[0,1,2,3,4,5].map(k=>{const a=Math.PI/6+k*Math.PI/3;return `${(x+(i%2?6:-6)+Math.cos(a)*9).toFixed(1)},${(y-i*18+Math.sin(a)*9).toFixed(1)}`;}).join(' ')}" fill="${c}" stroke="#c0407a" stroke-width="1.5"/>`).join('')+`<line x1="${x}" y1="${y+8}" x2="${x}" y2="${y-54}" stroke="#c0407a" stroke-width="2"/>`;
  const big=`<circle cx="80" cy="120" r="30" fill="#4f8cff"/><circle cx="80" cy="180" r="20" fill="#ff9f1c"/><text x="80" y="186" text-anchor="middle" font-size="16" font-weight="900" fill="#3a1d00" ${F}>P</text><rect x="48" y="210" width="64" height="26" rx="8" fill="#f2c98a"/><path d="M66,236 L58,270 L70,300 L60,330 L72,360 L62,392" stroke="#e0b000" stroke-width="8" fill="none"/><path d="M94,236 L102,270 L92,300 L112,330 L120,360 L130,390" stroke="#e0b000" stroke-width="8" fill="none"/>`;
  const wall=`<rect x="696" y="60" width="44" height="420" fill="#8fd47a" stroke="#3d9a3d" stroke-width="4"/>`+[0,1,2,3,4,5,6,7,8].map(i=>`<line x1="696" y1="${80+i*46}" x2="740" y2="${104+i*46}" stroke="#3d9a3d" stroke-width="3"/>`).join('')+`<rect x="560" y="60" width="128" height="420" fill="#c8f5a8"/><rect x="748" y="60" width="96" height="420" fill="#d6f7b4"/><rect x="684" y="60" width="8" height="420" fill="#ffd23f"/><rect x="744" y="60" width="8" height="420" fill="#ffd23f"/><rect x="684" y="250" width="68" height="20" fill="#ffe680" stroke="#c79a00" stroke-width="2"/>`;
  const marks=[[1,152,170],[2,152,226],[3,152,116],[4,152,330],[5,196,374],[6,244,420],[7,370,388],[8,470,186],[9,300,60],[10,226,62],[11,516,250],[12,520,90],[13,520,420],[14,718,40],[15,800,236]];
  const ptr=[[152,170,100,180],[152,226,112,224],[152,116,110,120],[152,330,108,330],[196,374,206,346],[244,420,276,316],[370,388,370,340],[470,186,446,220],[300,60,290,118],[226,62,236,152],[516,250,468,252],[520,90,470,120],[520,420,470,390],[718,40,718,62],[800,236,752,258]];
  return `<svg viewBox="0 0 860 540" role="img" aria-label="Diagram: a phospholipid, the fluid mosaic membrane and a plant cell wall, with 15 numbered blanks">
<rect x="16" y="16" width="160" height="508" rx="18" fill="#eef6ff" stroke="#c8dcf0" stroke-width="3"/><rect x="186" y="16" width="358" height="508" rx="18" fill="#fff8ec" stroke="#f0dcc0" stroke-width="3"/><rect x="552" y="16" width="296" height="508" rx="18" fill="#f2fbea" stroke="#c8e8b8" stroke-width="3"/>
<rect x="190" y="20" width="350" height="160" fill="#dff1ff" opacity=".7"/><rect x="190" y="342" width="350" height="178" fill="#ffe6f0" opacity=".7"/>
${big}${mem}${prot}${chol}${tree(290,170,'#ff6fae')}${tree(236,190,'#ff9ec4')}${wall}
${ptr.map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#16351f" stroke-width="2.5"/>`).join('')}
${marks.map(([n,x,y])=>`<g class="mk" data-n="${n}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="15" fill="#1d6b2c" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" ${F}>${n}</text></g>`).join('')}
</svg>`;})();
const MCQ=[
 ['In a phospholipid, which parts make up the hydrophilic head?',['The phosphate group (and glycerol)','The fatty acid tails','Cholesterol','The carbohydrate chain'],'The tails are hydrophobic.',0],
 ['Phospholipids are amphipathic, which means they…',['Have both a hydrophilic region and a hydrophobic region','Are completely hydrophobic','Are completely hydrophilic','Are made of amino acids'],'Hydrophilic head + hydrophobic tails.',1],
 ['What is the main function of the plasma membrane?',['Separating the internal cell environment from the external environment','Making proteins','Storing DNA','Making ATP'],'It is made primarily of phospholipids.',1],
 ['Why do phospholipids form a bilayer in water?',['Heads are attracted to water while tails avoid it, so tails face each other in the middle','Tails are attracted to water','They are held by covalent bonds to water','They are ionic compounds'],'This arrangement is energetically favorable.',1],
 ['Selective permeability is…',['The ability of a membrane to regulate the substances that enter and exit','Letting everything through','Blocking everything','The movement of the membrane'],'The hydrophobic core is picky.',2],
 ['In the bilayer, where do the hydrophobic tails point?',['Inward, away from the watery environments','Outward, toward the cytoplasm','Outward, toward the extracellular fluid','Randomly'],'Heads face the water on both sides.',2],
 ['In the fluid mosaic model, "fluid" means…',['The membrane is held together by weak hydrophobic interactions and can move and shift','The membrane is a liquid that mixes with water','Proteins never move','The membrane is rigid'],'Temperature affects fluidity.',3],
 ['How do unsaturated fatty acid tails affect the membrane at low temperatures?',['Their kinks prevent tight packing, helping maintain fluidity','They make the membrane freeze','They remove cholesterol','They make it more rigid'],'Kinks keep phospholipids from packing tightly.',4],
 ['At HIGH temperatures, cholesterol…',['Reduces the movement of phospholipids','Increases movement','Breaks the membrane','Turns into a protein'],'It keeps the membrane from getting too fluid.',5],
 ['At LOW temperatures, cholesterol…',['Reduces tight packing of phospholipids','Increases tight packing','Makes tails saturated','Has no effect'],'It helps maintain fluidity at both extremes.',5],
 ['"Mosaic" in the fluid mosaic model refers to…',['The membrane being made of many different macromolecules','The membrane being one solid color','DNA in the membrane','Only phospholipids'],'Proteins, carbohydrates, cholesterol and lipids.',6],
 ['Integral proteins are…',['Embedded in the lipid bilayer (transmembrane) and amphipathic','Loosely bonded to the surface','Found only in the cytoplasm','Made of carbohydrates'],'They span the membrane.',6],
 ['Peripheral proteins are…',['Not embedded in the bilayer; loosely bonded to the surface','Transmembrane','Made of cholesterol','Found inside the nucleus'],'They sit on the membrane surface.',6],
 ['Why is an integral (transmembrane) protein amphipathic?',['Its middle region sits in the hydrophobic core, and its ends contact water','It is entirely hydrophobic','It is entirely hydrophilic','It is a lipid'],'Each region matches its environment.',6],
 ['Membrane carbohydrates are important for…',['Cell-to-cell recognition','Making ATP','Storing water','DNA replication'],'They act like name tags.',7],
 ['A glycoprotein is a…',['Carbohydrate bonded to a protein','Carbohydrate bonded to a lipid','Lipid bonded to a protein','Steroid'],'Glycoproteins are the most abundant.',7],
 ['A glycolipid is a…',['Carbohydrate bonded to a lipid','Protein bonded to a lipid','Carbohydrate bonded to a protein','Nucleic acid'],'Both help with cell recognition.',7],
 ['Which are the most abundant membrane carbohydrates?',['Glycoproteins','Glycolipids','Free glucose','Cellulose'],'From your notes.',7],
 ['The plant cell wall is made of…',['Cellulose','Phospholipids','Chitin','Glycogen'],'It is thicker than the plasma membrane.',8],
 ['Which is NOT a function of the plant cell wall?',['Making proteins','Shape/structure','Protection','Regulating water intake'],'Ribosomes make proteins.',8],
 ['Plasmodesmata are…',['Hole-like structures in the cell wall, filled with cytosol, that connect adjacent cells','Proteins in the membrane','Carbohydrate name tags','Part of the nucleus'],'They let plant cells share materials.',8],
 ['A cell is moved to a very cold environment. Which change would best help its membrane stay fluid?',['More unsaturated (kinked) fatty acid tails','More saturated fatty acid tails','Fewer phospholipids','Removing all proteins'],'Kinks prevent tight packing.',9]
];
const FRQS=[
 {title:'Practice FRQ #1: Membranes and temperature',prompt:'Fish that live in very cold arctic water have cell membranes with a higher percentage of unsaturated fatty acids than fish living in warm tropical water.',
  parts:[['a','Describe the structure of an unsaturated fatty acid tail.','An unsaturated tail has <b>one or more C=C double bonds</b>, which create <b>kinks</b> in the hydrocarbon chain.'],
   ['b','Explain how the higher percentage of unsaturated tails helps the arctic fish.','The <b>kinks prevent phospholipids from packing tightly</b>, so the membrane <b>stays fluid</b> at <b>low temperatures</b> instead of becoming stiff. A fluid membrane lets proteins move and keeps the membrane working (selective permeability).'],
   ['c','Identify one other membrane component that helps maintain fluidity, and describe how it works at low AND high temperatures.','<b>Cholesterol.</b> At low temperatures it <b>reduces tight packing</b> of phospholipids; at high temperatures it <b>reduces movement</b> of phospholipids.']]},
 {title:'Practice FRQ #2: The fluid mosaic model',prompt:'A scientist builds a model membrane that contains phospholipids, integral proteins, peripheral proteins and glycoproteins.',
  parts:[['a','Explain why the phospholipids arrange into a bilayer when placed in water.','Phospholipids are <b>amphipathic</b>: the <b>hydrophilic heads</b> are attracted to water and face the watery environment on both sides, while the <b>hydrophobic tails</b> face inward, away from water, forming a bilayer.'],
   ['b','Compare where integral and peripheral proteins are found.','<b>Integral (transmembrane)</b> proteins are <b>embedded</b> in the bilayer and are amphipathic. <b>Peripheral</b> proteins are <b>not embedded</b>; they are loosely bonded to the membrane surface.'],
   ['c','Predict what would happen if the glycoproteins were removed from a cell\'s membrane. Justify.','The cell would have trouble with <b>cell-to-cell recognition</b>, because membrane carbohydrates such as glycoproteins act as identification "tags" that other cells recognize.']]}
];
//@@INIT
  build('lipid',buildLipid);build('fluid',buildFluid);build('mosaic',buildMosaic);build('together',()=>buildTogether(false));build('finale',()=>buildTogether(true));
