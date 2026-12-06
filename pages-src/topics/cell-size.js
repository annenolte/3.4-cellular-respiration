//@@TITLE
Pip's Cell Size Deep Dive
//@@CSS
.c-sa{background:#ff6fae}.c-v{background:#2f8fff}.c-r{background:#2fa36b}.c-in{background:#2fa36b}.c-out{background:#c87a3a}.c-heat{background:#ff7a2a}
.calc{margin-top:9px;background:#eef8ff;border-radius:9px;padding:7px 10px;font-size:12.5px;line-height:1.5;font-variant-numeric:tabular-nums}
.calc b{color:#1d4f9a}
//@@FINAL
    <div class="col lr"><h3>① Why size matters</h3><p class="where">📍 Topic 2.2</p><p>Nutrients must get in, waste must get out, and heat must leave, all through the <b>plasma membrane</b>.</p></div>
    <div class="col cc"><h3>② SA : V</h3><p class="where">📍 surface area ÷ volume</p><p>Cube: SA = h × w × 6 × boxes, V = h × w × l × boxes. Sphere: 4πr² and ⁴⁄₃πr³.</p></div>
    <div class="col ox"><h3>③ Practice</h3><p class="where">📍 bigger ratio = better exchange</p><p>1 big cube: 54/27 = 2. 27 small cubes: 162/27 = 6. Sphere r = 5: 0.6; r = 8: 0.37.</p></div>
    <div class="col fe"><h3>④ So cells are small</h3><p class="where">📍 high SA:V</p><p>As size ↑, SA:V ↓: less efficient exchange, demand ↑, heat exchange ↓.</p></div>
//@@H1
PIP'S <span>CELL SIZE</span> DEEP DIVE
//@@INTRO
Everything from Unit 2, Topic 2.2: why cells stay small, how to calculate surface area, volume and the SA:V ratio for cubes and spheres, and what it all means for a cell!
//@@HINT
about 4½ min · 🔊 sound on · Space = play/pause · N/P = next/prev chapter · ←/→ = skip 5s · C = chapters · I = notes · Q = quiz
//@@CONTENT
const TOTAL=258;
const PARTS={1:['Part 1 · Why size matters','#bfe9ff'],2:['Part 2 · Surface area & volume','#ffd0e6'],3:['Part 3 · Practice','#fff3a8'],4:['Wrap-up','#bff0d8']};
const CHAPTERS=[
  {t:0,  p:1,name:'Size matters'},
  {t:30, p:1,name:'Too big to manage'},
  {t:52, p:2,name:'Surface area & volume'},
  {t:76, p:2,name:'Formulas: cubes'},
  {t:102,p:2,name:'Formulas: spheres'},
  {t:128,p:3,name:'Practice: cubes'},
  {t:158,p:3,name:'Try it: spheres'},
  {t:184,p:4,name:'What this means for a cell'},
  {t:210,p:4,name:'Putting it all together'},
  {t:232,p:4,name:'Recap'}
];
const CAPS=[
  [0.5,6,"Hiya, it's Pip! 🌱 Today: Topic 2.2, CELL SIZE. Why are cells so tiny?"],
  [6,12,"A cell's METABOLISM depends on its size."],
  [12,18,"Nutrients and other resources have to come IN through the plasma membrane… 🍎"],
  [18,24,"…cellular WASTE has to get OUT… 🗑️"],
  [24,30,"…and the cell has to get rid of THERMAL ENERGY (heat). 🔥 All through the membrane!"],
  [30.8,36,"Now watch what happens if the cell keeps GROWING…"],
  [36,42,"At a certain size, it gets too difficult to regulate what comes in and goes out of the plasma membrane."],
  [42,52,"Stuff can't reach the middle fast enough. The center starves! 😵"],
  [52.8,58,"The fix: SURFACE AREA vs VOLUME. The size of a cell dictates its function."],
  [58,64,"SURFACE AREA is the outside: the membrane where exchange happens. 🟥"],
  [64,70,"VOLUME is the inside: all the stuff that needs supplies. 🟦"],
  [70,76,"Cells need a HIGH SA:V RATIO to optimize the exchange of materials through the plasma membrane."],
  [76.8,82,"Formulas for CUBOIDAL cells! Don't worry: all formulas are given to you on the AP exam. 📋"],
  [82,89,"SURFACE AREA = height × width × number of sides × number of boxes. A cube has 6 sides!"],
  [89,96,"VOLUME = height × width × length × number of boxes."],
  [96,102,"And the SA:V RATIO = SA ÷ V."],
  [102.8,108,"Formulas for SPHERICAL cells!"],
  [108,114,"SA = 4πr². That's the skin of the ball."],
  [114,120,"V = ⁴⁄₃πr³. That's everything inside."],
  [120,128,"Divide them and you get SA:V = 3/r. As r INCREASES, the ratio DECREASES!"],
  [128.8,134,"PRACTICE! Cell #1 is one big 3 × 3 × 3 cube."],
  [134,140,"SA = 3 × 3 × 6 × 1 = 54. V = 3 × 3 × 3 × 1 = 27. SA:V = 54 ÷ 27 = 2."],
  [140,146,"Cell #2: the same space split into 27 little 1 × 1 × 1 cubes! 💥"],
  [146,152,"SA = 1 × 1 × 6 × 27 = 162. V = 1 × 1 × 1 × 27 = 27. SA:V = 162 ÷ 27 = 6!"],
  [152,158,"Same volume, but #2 has 3× the ratio. #2 has the best exchange through the membrane!"],
  [158.8,164,"Try it with SPHERES! Cell #1 has r = 5. Cell #2 has r = 8."],
  [164,170,"#1: SA = 4 × π × 5² = 314. V = ⁴⁄₃ × π × 5³ = 523.3. SA:V = 0.6."],
  [170,177,"#2: SA = 4 × π × 8² = 803.8. V = ⁴⁄₃ × π × 8³ = 2143.6. SA:V = 0.37."],
  [177,184,"The SMALLER sphere, #1, has the higher ratio, so it has the best exchange! 🏆"],
  [184.8,190,"So what does this mean for a cell? Cells tend to be SMALL!"],
  [190,196,"Small cells have a HIGH SA:V ratio, which optimizes exchange at the plasma membrane."],
  [196,203,"Larger cells have a LOWER SA:V ratio. They lose efficiency exchanging materials…"],
  [203,210,"…their demand for resources goes UP, and their rate of heat exchange goes DOWN. 🥵"],
  [210.8,216,"Let's put it ALL together! Everything a cell needs passes through its SURFACE."],
  [216,222,"But everything that NEEDS it is in the VOLUME. Volume grows faster than surface area as a cell gets bigger."],
  [222,232,"So small cells, with a high SA:V ratio, win at exchanging materials! 📏"],
  [232.8,238.5,"You did it! 🎉 SA:V = surface area ÷ volume. Higher ratio = better exchange."],
  [238.5,245,"Cubes: h × w × 6 × boxes. Spheres: 4πr² and ⁴⁄₃πr³. As r goes up, SA:V goes down."],
  [245,256,"Now hit REVIEW QUIZ! Label the diagram, try practice questions, and tackle the practice FRQs. 📝"]
];
const ch=(c,txt,sub)=>`<span class="chip ${c}">${txt}${sub?`<i>${sub}</i>`:''}</span>`;
const op=x=>`<span class="op">${x}</span>`;
const cubeTable=`<table class="cmp sum"><tr><td></td><th style="background:#ff6fae">Cell #1: 3×3×3</th><th style="background:#2f8fff">Cell #2: 27 × (1×1×1)</th></tr>
<tr><td>SA</td><td>3×3×6×1 = 54 units²</td><td>1×1×6×27 = 162 units²</td></tr><tr><td>V</td><td>3×3×3×1 = 27 units³</td><td>1×1×1×27 = 27 units³</td></tr><tr><td>SA:V</td><td>54/27 = <b>2</b></td><td>162/27 = <b>6</b> 🏆</td></tr></table>`;
const sphTable=`<table class="cmp sum"><tr><td></td><th style="background:#2fa36b">Cell #1: r = 5</th><th style="background:#8a4dff">Cell #2: r = 8</th></tr>
<tr><td>SA = 4πr²</td><td>314 units²</td><td>803.8 units²</td></tr><tr><td>V = ⁴⁄₃πr³</td><td>523.3 units³</td><td>2143.6 units³</td></tr><tr><td>SA:V</td><td><b>0.6</b> 🏆</td><td><b>0.37</b></td></tr></table>`;
const INFO=[
 `<h2>Size matters</h2><div class="where">📍 Topic 2.2</div><ul>
  <li><b>Cellular metabolism depends on cell size.</b></li>
  <li>Cellular <b>waste</b> must leave; <b>nutrients</b> and other resources must enter.</li>
  <li>The cell must <b>dissipate thermal energy</b>.</li>
  <li>All of this crosses the <b>plasma membrane</b>.</li></ul>`,
 `<h2>Too big to manage</h2><div class="where">📍 limits on cell growth</div><ul>
  <li>At a certain size, it becomes <b>too difficult</b> for a cell to regulate what comes in and what goes out of the plasma membrane.</li></ul>
  <div class="term"><b>Picture it:</b> the middle of a huge cell is far from the membrane, so supplies arrive too slowly.</div>`,
 `<h2>Surface area & volume</h2><div class="where">📍 SA:V</div><ul>
  <li>The <b>size</b> of a cell dictates its function.</li>
  <li><b>Surface area:</b> the membrane, where exchange happens.</li>
  <li><b>Volume:</b> the inside, which needs the supplies.</li>
  <li>Cells need a <b>high SA:V ratio</b> to optimize exchange through the plasma membrane.</li></ul>`,
 `<h2>Formulas: cuboidal cells</h2><div class="where">📍 given on the AP exam</div><ul>
  <li><b>Total SA</b> = height × width × number of sides × number of boxes</li>
  <li><b>Total V</b> = height × width × length × number of boxes</li>
  <li><b>SA:V</b> = SA ÷ V</li></ul><div class="calc" id="stats"></div>`,
 `<h2>Formulas: spherical cells</h2><div class="where">📍 given on the AP exam</div><ul>
  <li><b>SA</b> = 4πr²</li><li><b>V</b> = ⁴⁄₃πr³</li><li><b>SA:V</b> = SA ÷ V = <b>3/r</b></li>
  <li>As <b>r increases</b>, the ratio of SA:V <b>decreases</b>.</li></ul><div class="calc" id="stats"></div>`,
 `<h2>Practice: cuboidal cells</h2><div class="where">📍 which exchanges best?</div>${cubeTable}
  <div class="quiz"><b>Answer:</b> option #2: its SA:V ratio is higher. (Cuboidal cells are found in plants and some epithelial tissue.)</div><div class="calc" id="stats"></div>`,
 `<h2>Try it: spherical cells</h2><div class="where">📍 which exchanges best?</div>${sphTable}
  <div class="quiz"><b>Answer:</b> option #1: its SA:V ratio is higher.</div><div class="calc" id="stats"></div>`,
 `<h2>What this means for a cell</h2><div class="where">📍 why cells are small</div><ul>
  <li>Cells tend to be <b>small</b>.</li>
  <li>Small cells have a <b>high SA:V ratio</b> → optimizes exchange at the plasma membrane.</li>
  <li>Larger cells have a <b>lower SA:V ratio</b> → lose efficiency exchanging materials.</li>
  <li>As cells get larger, <b>demand for resources increases</b> and the <b>rate of heat exchange decreases</b>.</li></ul>`,
 `<h2>Putting it all together</h2><div class="where">📍 Topic 2.2</div><ul>
  <li>Everything enters and leaves through the <b>surface</b>; everything that needs it is in the <b>volume</b>.</li>
  <li>Volume grows faster than surface area as size increases (r³ vs r²).</li>
  <li>So <b>small cells</b> (high SA:V) exchange materials best.</li></ul>${cubeTable}`,
 `<h2>Recap</h2><ul><li>SA:V = surface area ÷ volume</li><li>Cube: SA = h × w × 6 × boxes · V = h × w × l × boxes</li><li>Sphere: SA = 4πr² · V = ⁴⁄₃πr³ · SA:V = 3/r</li><li>Higher SA:V = better exchange → cells are small</li></ul>
  <div class="quiz"><b>Next:</b> press 📝 to label the diagram, try practice questions, and practice the FRQs!</div>`
];
const CARDS=[
  {a:24.4,b:30,html:`<div class="pixhead">THROUGH THE MEMBRANE</div><div class="row">${ch('c-in','nutrients IN')}${ch('c-out','waste OUT')}${ch('c-heat','heat OUT')}</div>`},
  {a:96.4,b:102,html:`<div class="pixhead">CUBOIDAL CELLS</div><div class="row">${ch('c-sa','SA','h × w × sides × boxes')}${ch('c-v','V','h × w × l × boxes')}${ch('c-r','SA : V','SA ÷ V')}</div>`},
  {a:120.4,b:128,html:`<div class="pixhead">SPHERICAL CELLS</div><div class="row">${ch('c-sa','SA = 4πr²')}${ch('c-v','V = ⁴⁄₃πr³')}${op('→')}${ch('c-r','SA : V = 3/r','r ↑ → ratio ↓')}</div>`},
  {a:152.4,b:158,html:`<div class="pixhead">PRACTICE: CUBES</div>${cubeTable}`},
  {a:177.4,b:184,html:`<div class="pixhead">TRY IT: SPHERES</div>${sphTable}`},
  {a:203.4,b:210,html:`<div class="pixhead">BIG VS SMALL CELLS</div><div class="oil"><div class="r"><big>SMALL</big>high SA:V · efficient exchange</div><div class="o"><big>LARGE</big>low SA:V · demand up · heat exchange down</div></div>`}
];
//@@SCENES
const eyeZ=[];
function cubeGrid(n,unit,col){const g=new THREE.Group();const geo=new THREE.BoxGeometry(unit*0.96,unit*0.96,unit*0.96);const mats=[];
  for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++){const m=flashMat(col);mats.push(m);const b=new THREE.Mesh(geo,m);b.position.set((i-(n-1)/2)*unit,(j-(n-1)/2)*unit,(k-(n-1)/2)*unit);b.userData.home=b.position.clone();g.add(b);}
  const ed=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(unit*n,unit*n,unit*n)),new THREE.LineBasicMaterial({color:'#16351f'}));g.add(ed);g.userData={mats,edges:ed};return g;}
function faceQuad(w,h,col){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),basic(col,{transparent:true,opacity:0.75,side:THREE.DoubleSide}));return m;}
/* ============================================================
   SCENE: SIZE (0–52) exchange through the membrane, then growing too big
   ============================================================ */
function buildSize(){
  const S=mkScene('#d6f0ff','#fff6e6',0xeef4f2,'#c8d8b8');const s=S.scene;const O=0;floorDisc(s,'#e6f4dc',-7.4);
  const cell=new THREE.Group();cell.position.set(3,0.2,0);s.add(cell);const cm=flashMat('#ffb0cc');const body=new THREE.Mesh(G.sphere,cm);body.scale.setScalar(2.6);cell.add(body);
  const memb=new THREE.Mesh(new THREE.SphereGeometry(1,40,24),toon('#ff6fae',{transparent:true,opacity:0.35,side:THREE.BackSide}));memb.scale.setScalar(2.75);cell.add(memb);
  addEyes(cell,V3(0,0.7,2.3),0.36,0.62,eyeZ);cheeks(cell,V3(0,-0.1,2.3),1.2,0.24);const nucl=ball(0.8,'#9b6bff');nucl.position.set(0,0,-0.6);cell.add(nucl);
  const core=glow('#ff3b3b',3,0.0);core.position.set(0,0,0.5);cell.add(core);
  const nut=[],waste=[],heat=[];for(let i=0;i<14;i++){const b=ball(0.2,'#3fd26b');s.add(b);nut.push({b,a:i/14*Math.PI*2,ph:rr(0,1)});}
  for(let i=0;i<10;i++){const b=new THREE.Mesh(G.box,toon('#a8743a'));b.scale.setScalar(0.3);s.add(b);waste.push({b,a:i/10*Math.PI*2+0.3,ph:rr(0,1)});}
  for(let i=0;i<5;i++){const h=heatSquiggle();h.scale.setScalar(1.6);s.add(h);heat.push({h,a:i/5*Math.PI*2+0.6});}
  [[0.4,'boing'],[12.2,'pop'],[18.2,'pop'],[24.2,'zap'],[31,'boing'],[36.2,'buzz'],[42.2,'wrong']].forEach(([a,b])=>evG(a,b));
  S.labels=[['nutrients IN 🍎',V3(-2.2,3.2,1),12.2,30,'#2fa34a','big hot'],['waste OUT 🗑️',V3(8.6,-3,1),18.2,30,'#a8743a','big hot'],['heat OUT 🔥',V3(7,4.6,1),24.2,30,'#ff7a2a','big hot'],
    ['plasma membrane',V3(3,-3.4,2),6.4,18,'#ff6fae','big'],['center too far from the membrane!',V3(3,7.2,1),42.2,52,'#ff3b3b','big hot']];
  const cam=[K(0,[-1.5,1,20],[-1.5,0,0]),K(30,[-0.5,1,18],[-0.5,0,0]),K(36,[1,2,30],[1,1,0]),K(52,[1,2,32],[1,1,0])];
  S.update=(t,rt)=>{
    const grow=sm(seg(t,31,40));const R=lerp(2.6,6.4,grow);body.scale.setScalar(R);memb.scale.setScalar(R*1.06);cell.children.forEach(c=>{if(c.userData.pupils)c.position.set(0,R*0.27,R*0.88);});nucl.scale.setScalar(lerp(0.8,2,grow));
    cell.position.y=0.2+grow*1.2+Math.sin(rt*1.5)*0.1;
    const starve=sm(seg(t,42,45));core.material.opacity=starve*(0.5+0.25*Math.sin(rt*4));core.scale.setScalar(R*1.3);setGlow(cm,starve*0.25,[1,0.2,0.2]);
    const reach=lerp(1,0.45,grow);
    nut.forEach(o=>{o.b.visible=t>12;const k=(rt*0.25+o.ph)%1;const r=lerp(R+3,R*(1-reach*0.95),k);o.b.position.set(cell.position.x+Math.cos(o.a)*r,cell.position.y+Math.sin(o.a)*r,0.8);});
    waste.forEach(o=>{o.b.visible=t>18;const k=(rt*0.22+o.ph)%1;const r=lerp(R*0.4,R+3,k);o.b.position.set(cell.position.x+Math.cos(o.a)*r,cell.position.y+Math.sin(o.a)*r,0.6);o.b.rotation.set(rt,rt,0);});
    heat.forEach(o=>{o.h.visible=t>24;const k=(rt*0.3+o.a)%1;const r=R+0.4+k*2.4;o.h.position.set(cell.position.x+Math.cos(o.a)*r,cell.position.y+Math.sin(o.a)*r,0.4);o.h.rotation.z=o.a-Math.PI/2;});
    animEyes(eyeZ,rt);setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: SA & V (52–128): faces, filling volume, cube + sphere formulas
   ============================================================ */
function buildSAV(){
  const S=mkScene('#fff0f6','#eef6ff',0xf6eef4,'#d8c8e0');const s=S.scene;const O=52;floorDisc(s,'#ffe6f0',-6,200,20);
  const box=new THREE.Group();box.position.set(0,0.4,0);s.add(box);const shell=new THREE.Mesh(G.box,toon('#ffffff',{transparent:true,opacity:0.18,depthWrite:false}));shell.scale.setScalar(4);box.add(shell);
  box.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(4,4,4)),new THREE.LineBasicMaterial({color:'#16351f'})));
  const faces=[[V3(0,0,2),0,0],[V3(0,0,-2),0,Math.PI],[V3(2,0,0),0,Math.PI/2],[V3(-2,0,0),0,-Math.PI/2],[V3(0,2,0),-Math.PI/2,0],[V3(0,-2,0),Math.PI/2,0]].map(([p,rx,ry])=>{const f=faceQuad(3.96,3.96,'#ff6fae');f.position.copy(p);f.rotation.set(rx,ry,0);box.add(f);return f;});
  const fill=new THREE.Mesh(G.box,toon('#2f8fff',{transparent:true,opacity:0.6}));box.add(fill);
  const vox=[];for(let i=0;i<64;i++){const b=new THREE.Mesh(G.box,toon('#7cc8ff'));b.scale.setScalar(0.92);b.position.set((i%4)-1.5,Math.floor(i/16)-1.5,(Math.floor(i/4)%4)-1.5);box.add(b);vox.push(b);}
  const dims=[['h',V3(-2.6,0,2.2),'#ff6fae'],['w',V3(0,-2.6,2.2),'#2fa36b'],['l',V3(2.6,-2.4,0),'#2f8fff']].map(([tx,p,c])=>{const l=textSprite(tx,c,'#fff',0.6);l.position.copy(p);box.add(l);return l;});
  // sphere
  const SX=20;const sph=new THREE.Group();sph.position.set(SX,0.6,0);s.add(sph);const skin=new THREE.Mesh(new THREE.SphereGeometry(2.6,40,28),toon('#ff6fae',{transparent:true,opacity:0.45,depthWrite:false}));sph.add(skin);
  const insideB=new THREE.Mesh(new THREE.SphereGeometry(2.5,40,28),toon('#2f8fff',{transparent:true,opacity:0.5}));sph.add(insideB);
  const rad=arrow3(V3(0,0,0),V3(2.6,0,0),0.08,'#2fa36b');sph.add(rad);const rl=textSprite('r','#2fa36b','#fff',0.6);rl.position.set(1.3,0.5,0.2);sph.add(rl);
  const graph=plot3(x=>0.15/Math.max(x,0.15),{w:9,h:4.6,col:'#2fa36b'});graph.g.position.set(SX+6,-3.4,0);s.add(graph.g);
  const gx=textSprite('r →','#3a4a3f','#fff',0.45);gx.position.set(SX+15.6,-3.6,0);s.add(gx);const gy=textSprite('SA:V','#3a4a3f','#fff',0.45);gy.position.set(SX+6,1.8,0);s.add(gy);
  [[52.8,'pop'],[58.2,'bling'],[64.2,'blip'],[70.2,'ding'],[77,'pop'],[82.4,'ding'],[89.2,'ding'],[96.2,'bling'],[103,'pop'],[108.2,'ding'],[114.2,'ding'],[120.2,'boing']].forEach(([a,b])=>evG(a,b));
  S.labels=[['SURFACE AREA: the outside',V3(0,3.6,0),58.2,64,'#ff6fae','big hot'],['VOLUME: the inside',V3(0,3.6,0),64.2,70,'#2f8fff','big hot'],['HIGH SA:V = better exchange',V3(0,-3.4,2),70.2,76,'#2fa36b','big hot'],
    ['6 sides!',V3(2.6,2.6,2),84,89,'#ff6fae','big'],['SPHERE',V3(SX,3.8,0),103,128,'#8a4dff','huge'],['SA = 4πr²',V3(SX-3.4,-3.2,1.4),108.2,128,'#ff6fae','big hot'],['V = ⁴⁄₃πr³',V3(SX+3.4,-3.2,1.4),114.2,128,'#2f8fff','big hot'],
    ['SA:V = 3/r ↓',V3(SX+10.5,2.6,0),120.2,128,'#2fa36b','big hot']];
  const cam=[K(52,[0,2.5,16],[0,0.4,0]),K(76,[0,2.5,15],[0,0.4,0]),K(82,[2.4,3,13],[0,0.4,0]),K(102,[-2.4,3,13],[0,0.4,0]),K(103.6,[SX,1.2,13],[SX,0.4,0]),K(119.6,[SX,1.2,12],[SX,0.4,0]),K(121,[SX+5,0.6,19],[SX+5,0,0]),K(128,[SX+5,0.6,19],[SX+5,0,0])];
  S.stats=lt=>{const t=lt+O;if(t<102){const n=clamp(Math.floor((t-82.4)/1),0,6);const v=clamp(Math.floor((t-89.2)*12),0,64);
      return `<b>Example: a 4 × 4 × 4 cube</b><br>SA = 4 × 4 × <b>${n}</b> sides × 1 = <b>${16*n}</b> units²<br>V = 4 × 4 × 4 × 1 = <b>${v}</b> units³<br>SA:V = ${t>96?'96 ÷ 64 = <b>1.5</b>':'…'}`;}
    const r=t<120?2.6:lerp(1,4.5,(Math.sin((t-120)*0.6)+1)/2);const sa=4*Math.PI*r*r,v=4/3*Math.PI*r*r*r;return `<b>Sphere, r = ${r.toFixed(1)}</b><br>SA = 4πr² = <b>${sa.toFixed(1)}</b><br>V = ⁴⁄₃πr³ = <b>${v.toFixed(1)}</b><br>SA:V = <b>${(sa/v).toFixed(2)}</b> (= 3/r)`;};
  S.update=(t,rt)=>{
    box.rotation.y=Math.sin(rt*0.35)*0.5-0.4;box.rotation.x=0.25;
    faces.forEach((f,i)=>{const on=(t>58.2&&t<64)||(t>82.4+i*1.0&&t<96);f.visible=on;f.material.opacity=0.55+0.2*Math.sin(rt*5+i);});
    const vk=t>64.2&&t<70?sm(seg(t,64.4,68)):(t>89.2&&t<96?1:0);fill.visible=t>64.2&&t<70;fill.scale.set(3.9,3.9*Math.max(0.001,vk),3.9);fill.position.y=-1.95+1.95*vk;
    vox.forEach((b,i)=>{b.visible=t>89.2&&t<102&&i<(t-89.2)*12;});dims.forEach((d,i)=>{d.visible=t>82&&t<102&&(i<2||t>89);});
    popVis(sph,t,102.8,1e9);sph.rotation.y=rt*0.3;skin.material.opacity=t>108&&t<114?0.75:0.35;insideB.visible=t>114&&t<120||t>120;
    if(t>120){const r=lerp(1,4.5,(Math.sin((t-120)*0.6)+1)/2);sph.scale.setScalar(r/2.6);}else sph.scale.setScalar(Math.max(0.001,popScale(t,102.8,1e9,0.4,0.3)));
    graph.g.visible=t>120.2;graph.draw(sm(seg(t,120.2,123)));gx.visible=gy.visible=t>120.2;
    setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: PRACTICE (128–184): 3x3x3 vs 27 cubes, spheres r=5 vs r=8
   ============================================================ */
function buildPractice(){
  const S=mkScene('#fff8d6','#e8f6ff',0xf6f6e6,'#d8d0a0');const s=S.scene;const O=128;floorDisc(s,'#fff2c0',-6,200,20);
  const big=cubeGrid(3,1.2,'#ff9ec4');big.position.set(-6,0.6,0);s.add(big);
  const small=cubeGrid(3,1.2,'#7fb8ff');small.position.set(6,0.6,0);s.add(small);
  const t1=textSprite('#1','#ff6fae','#fff',0.8);t1.position.set(-6,3.6,0);s.add(t1);const t2=textSprite('#2','#2f8fff','#fff',0.8);t2.position.set(6,4.4,0);s.add(t2);
  const crown=new THREE.Group();crown.add(new THREE.Mesh(new THREE.CylinderGeometry(0.8,0.6,0.7,5,1,true),toon('#ffd23f',{side:THREE.DoubleSide})));for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.5,4),toon('#ffd23f'));c.position.set(Math.cos(i/5*Math.PI*2)*0.75,0.55,Math.sin(i/5*Math.PI*2)*0.75);crown.add(c);}s.add(crown);
  const SX=34;const s5=new THREE.Mesh(new THREE.SphereGeometry(1,40,28),toon('#2fa36b',{transparent:true,opacity:0.8}));s5.scale.setScalar(5*0.42);s5.position.set(SX-5,1.4,0);s.add(s5);
  const s8=new THREE.Mesh(new THREE.SphereGeometry(1,40,28),toon('#9b6bff',{transparent:true,opacity:0.8}));s8.scale.setScalar(8*0.42);s8.position.set(SX+5,2.4,0);s.add(s8);
  const r5=arrow3(V3(0,0,0),V3(5*0.42,0,0),0.08,'#16351f');r5.position.copy(s5.position).add(V3(0,0,0.2));s.add(r5);const r8=arrow3(V3(0,0,0),V3(8*0.42,0,0),0.08,'#16351f');r8.position.copy(s8.position).add(V3(0,0,0.2));s.add(r8);
  [[128.8,'pop'],[134.2,'ding'],[140.2,'zap'],[146.2,'ding'],[152.2,'fanfare'],[159,'pop'],[164.2,'ding'],[170.2,'ding'],[177.2,'fanfare']].forEach(([a,b])=>evG(a,b));
  S.labels=[['3 × 3 × 3',V3(-6,-2.8,2),129,158,'#ff6fae','big'],['SA:V = 2',V3(-6,-4.2,2),139,158,'#ff6fae','big hot'],['27 × (1 × 1 × 1)',V3(6,-3.2,2),141,158,'#2f8fff','big'],['SA:V = 6 🏆',V3(6,-4.6,2),151,158,'#2f8fff','big hot'],
    ['r = 5',V3(SX-4,-2.6,2.4),159,184,'#2fa36b','big'],['r = 8',V3(SX+6.4,-2.4,3.6),159.4,184,'#8a4dff','big'],['SA:V = 0.6 🏆',V3(SX-5,4.6,2.4),169,184,'#2fa36b','big hot'],['SA:V = 0.37',V3(SX+5,6.6,1),176,184,'#8a4dff','big hot']];
  const cam=[K(128,[0,2.5,22],[0,0.6,0]),K(139.6,[-3.4,2,16],[-4,0.6,0]),K(141,[2.6,2.5,21],[2,0.6,0]),K(158,[0,2.5,22],[0,0.6,0]),K(159.4,[SX,2.6,25],[SX,1.4,0]),K(184,[SX,2.6,24],[SX,1.4,0])];
  S.stats=lt=>{const t=lt+O;if(t<158)return `<b>#1</b> SA = 3×3×6×1 = 54 · V = 27 · SA:V = <b>2</b><br><b>#2</b> SA = 1×1×6×27 = ${t>146?162:'?'} · V = 27 · SA:V = <b>${t>146?6:'?'}</b>`;
    return `<b>#1 (r=5)</b> SA = 314 · V = 523.3 · SA:V = <b>0.6</b><br><b>#2 (r=8)</b> SA = ${t>170?'803.8':'?'} · V = ${t>170?'2143.6':'?'} · SA:V = <b>${t>170?'0.37':'?'}</b>`;};
  S.update=(t,rt)=>{
    const pv=t<158.4;big.visible=small.visible=t1.visible=t2.visible=pv;big.rotation.y=small.rotation.y=Math.sin(rt*0.4)*0.4-0.3;big.rotation.x=small.rotation.x=0.25;
    const ex=sm(seg(t,140.4,142.6));small.children.forEach(b=>{if(b.userData.home)b.position.copy(b.userData.home).multiplyScalar(1+ex*0.75);});small.userData.edges.visible=ex<0.05;
    big.userData.mats.forEach(m=>setGlow(m,t>134&&t<140?0.25:0,[1,0.5,0.7]));small.userData.mats.forEach(m=>setGlow(m,t>146&&t<152?0.25+0.15*Math.sin(rt*6):0,[0.4,0.7,1]));
    crown.visible=(t>152.2&&t<158.4)||(t>177.2);if(t<158.4)crown.position.set(6,5.6+Math.sin(rt*3)*0.2,0);else crown.position.set(SX-5,4.4+Math.sin(rt*3)*0.2,0);crown.rotation.y=rt;
    const sv=t>158.6;s5.visible=s8.visible=r5.visible=r8.visible=sv;s5.rotation.y=s8.rotation.y=rt*0.3;
    setCam(cam,t);
  };
  return globalTime(S,O);
}
/* ============================================================
   SCENE: MEANING (184–232): small cells vs big cell race, + FINALE
   ============================================================ */
function buildMeaning(fin){
  const S=mkScene(fin?'#ffd9ec':'#e6fff2',fin?'#dcecff':'#eef4ff',0xeef8f2,'#b8d8c8');const s=S.scene;const O=fin?232:184;if(!fin)floorDisc(s,'#ddf6e8',-7,200,0);
  const smalls=[];for(let i=0;i<8;i++){const c=cellBlob(['#9fd8ff','#9fe8c0','#ffcf8a','#b9a6ff'][i%4],1.0,eyeZ);c.position.set(-9+(i%4)*2.4,(i<4?3.8:1.4),0);s.add(c);smalls.push(c);}
  const bigC=cellBlob('#ff9ec4',3.6,eyeZ);bigC.position.set(6,1.2,0);s.add(bigC);const core=glow('#ff3b3b',6,0);core.position.set(6,1.2,1);s.add(core);
  const dots=[];for(let i=0;i<40;i++){const d=ball(0.14,'#3fd26b');s.add(d);dots.push({d,i,ph:rr(0,1)});}
  const hs=[];for(let i=0;i<4;i++){const h=heatSquiggle();h.scale.setScalar(1.4);s.add(h);hs.push(h);}
  const conf=fin?confettiIn(s):null;
  if(!fin)[[185,'pop'],[190.2,'bling'],[196.2,'buzz'],[203.2,'zap'],[211,'pop'],[216.2,'ding'],[222.2,'fanfare']].forEach(([a,b])=>evG(a,b));
  S.labels=fin?[]:[['SMALL CELLS: high SA:V ⚡',V3(-5.4,5,0),190.2,232,'#2fa36b','big hot'],['BIG CELL: low SA:V 🐢',V3(6,5.6,0),196.2,232,'#d6336c','big hot'],['demand ↑ · heat exchange ↓',V3(6,-3.6,2),203.2,210,'#ff7a2a','big']];
  S.update=(t,rt)=>{
    smalls.forEach((c,i)=>{c.position.y=(i<4?3.8:1.4)+Math.sin(rt*2+i)*0.12+(fin?Math.abs(Math.sin(rt*3.4+i))*0.6:0);setGlow(c.userData.mat,!fin&&t>190?0.18+0.1*Math.sin(rt*4+i):0,[0.4,1,0.6]);});
    bigC.position.y=1.2+Math.sin(rt*1.2)*0.1;const st=!fin&&t>196?0.45+0.2*Math.sin(rt*3):0;core.material.opacity=st;setGlow(bigC.userData.mat,st*0.4,[1,0.3,0.3]);
    dots.forEach(o=>{const k=(rt*0.35+o.ph)%1;if(o.i<24){const c=smalls[o.i%8];const a=o.i*2.4;const r=lerp(2.2,0.2,k);o.d.position.set(c.position.x+Math.cos(a)*r,c.position.y+Math.sin(a)*r,0.9);}
      else{const a=o.i*2.4;const r=lerp(6,2.4,k);o.d.position.set(6+Math.cos(a)*r,1.2+Math.sin(a)*r,1);}o.d.visible=fin||t>190;});
    hs.forEach((h,i)=>{h.visible=!fin&&t>203;const k=(rt*0.2+i/4)%1;h.position.set(6+Math.cos(i*1.6)*(3.4+k*0.6),1.2+Math.sin(i*1.6)*(3.4+k*0.6),0.6);h.material.opacity=0.4;});
    animEyes(eyeZ,rt);if(conf)conf(t-O,rt);
    const cx=fin?-6:-1;camera.position.set(cx+Math.sin(rt*0.2)*1.6,2,fin?24:22);camera.lookAt(cx,1.6,0);
  };
  return globalTime(S,O);
}
//@@SCHED
const SCHED=[[0,'size'],[52,'sav'],[128,'practice'],[184,'meaning'],[232,'finale']];
const CUTS=[[52,'MEASURE IT!'],[128,'PRACTICE TIME!'],[184,'SO WHAT?'],[232,'TA-DA!']];
//@@PIP
const FIN0=232;
const PIP_JUMPS=[75,101,127,157,183,209,230];
const PIP_SWEAT=[[203,210]],PIP_SHIVER=[];
const PIP_OUTFIT=on=>({goggles:on(52,128),chef:false,band:on(128,184),explorer:on(184,FIN0)});
//@@QUIZ
const ANS={1:'Surface area',2:'Volume',3:'Radius',4:'Height',5:'Width',6:'Length',7:'Plasma membrane',8:'Nutrients in',9:'Waste out',10:'Higher SA:V ratio',11:'Lower SA:V ratio'};
const BANK=Object.values(ANS).slice().sort((a,b)=>a.localeCompare(b));
const NBL=Object.keys(ANS).length;
const DIAG_NOTE='Left: a cuboidal cell and a spherical cell. Right: exchange at the membrane, and a small vs a large cell.';
const DIAG=(()=>{
  const F='font-family="Nunito,sans-serif"';
  const cube=`<g transform="translate(60,90)"><polygon points="0,60 120,60 120,180 0,180" fill="#ffc8dc" stroke="#16351f" stroke-width="3"/><polygon points="0,60 50,20 170,20 120,60" fill="#ffe0ec" stroke="#16351f" stroke-width="3"/><polygon points="120,60 170,20 170,140 120,180" fill="#ffb0cc" stroke="#16351f" stroke-width="3"/>
   <line x1="-14" y1="60" x2="-14" y2="180" stroke="#ff6fae" stroke-width="4"/><line x1="0" y1="196" x2="120" y2="196" stroke="#2fa36b" stroke-width="4"/><line x1="132" y1="196" x2="182" y2="156" stroke="#2f8fff" stroke-width="4"/></g>`;
  const sph=`<circle cx="130" cy="400" r="80" fill="#c8e8ff" stroke="#2f8fff" stroke-width="4"/><ellipse cx="130" cy="400" rx="80" ry="22" fill="none" stroke="#2f8fff" stroke-width="2" stroke-dasharray="5 5"/><line x1="130" y1="400" x2="210" y2="400" stroke="#2fa36b" stroke-width="4"/><circle cx="130" cy="400" r="5" fill="#16351f"/>`;
  const cell=`<circle cx="560" cy="150" r="80" fill="#ffd8e6" stroke="#ff6fae" stroke-width="6"/>`+[0,1,2,3,4].map(i=>{const a=-2.4+i*0.35;return `<circle cx="${(560+120*Math.cos(a)).toFixed(0)}" cy="${(150+120*Math.sin(a)).toFixed(0)}" r="7" fill="#3fd26b"/><line x1="${(560+105*Math.cos(a)).toFixed(0)}" y1="${(150+105*Math.sin(a)).toFixed(0)}" x2="${(560+88*Math.cos(a)).toFixed(0)}" y2="${(150+88*Math.sin(a)).toFixed(0)}" stroke="#2fa36b" stroke-width="3" marker-end="url(#ag2)"/>`;}).join('')+
    [0,1,2].map(i=>{const a=0.3+i*0.4;return `<rect x="${(560+92*Math.cos(a)-6).toFixed(0)}" y="${(150+92*Math.sin(a)-6).toFixed(0)}" width="12" height="12" fill="#a8743a"/><line x1="${(560+100*Math.cos(a)).toFixed(0)}" y1="${(150+100*Math.sin(a)).toFixed(0)}" x2="${(560+125*Math.cos(a)).toFixed(0)}" y2="${(150+125*Math.sin(a)).toFixed(0)}" stroke="#a8743a" stroke-width="3" marker-end="url(#ab2)"/>`;}).join('');
  const smallC=[0,1,2,3].map(i=>`<circle cx="${510+(i%2)*44}" cy="${380+Math.floor(i/2)*44}" r="18" fill="#9fe8c0" stroke="#2fa36b" stroke-width="3"/>`).join('');
  const bigC=`<circle cx="720" cy="400" r="74" fill="#ffc8dc" stroke="#d6336c" stroke-width="3"/>`;
  const marks=[[1,262,70],[2,104,150],[3,236,452],[4,30,210],[5,120,320],[6,268,268],[7,690,70],[8,420,64],[9,700,250],[10,470,480],[11,820,480]];
  const ptr=[[262,70,226,108],[104,150,110,190],[236,452,200,404],[30,210,46,210],[120,320,120,290],[268,268,236,264],[690,70,636,100],[420,64,452,72],[700,250,668,222],[470,480,500,448],[820,480,780,440]];
  return `<svg viewBox="0 0 860 540" role="img" aria-label="Diagram: cube, sphere, a cell exchanging materials, and small vs large cells, with 11 numbered blanks">
<defs><marker id="ag2" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#2fa36b"/></marker><marker id="ab2" markerWidth="8" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#a8743a"/></marker></defs>
<rect x="16" y="16" width="400" height="508" rx="18" fill="#fff6fa" stroke="#f0c8d8" stroke-width="3"/><rect x="430" y="16" width="414" height="508" rx="18" fill="#f2fbf5" stroke="#c8e8d4" stroke-width="3"/>
${cube}${sph}${cell}${smallC}${bigC}
<text x="215" y="44" text-anchor="middle" font-size="15" font-weight="900" fill="#16351f" ${F}>cuboidal cell</text><text x="130" y="510" text-anchor="middle" font-size="15" font-weight="900" fill="#16351f" ${F}>spherical cell</text>
<text x="532" y="340" text-anchor="middle" font-size="14" font-weight="900" fill="#2fa36b" ${F}>small cells</text><text x="720" y="310" text-anchor="middle" font-size="14" font-weight="900" fill="#d6336c" ${F}>one large cell</text>
${ptr.map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#16351f" stroke-width="2.5"/>`).join('')}
${marks.map(([n,x,y])=>`<g class="mk" data-n="${n}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="16" fill="#1d6b2c" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" ${F}>${n}</text></g>`).join('')}
</svg>`;})();
const MCQ=[
 ['Why does cellular metabolism depend on cell size?',['Nutrients must enter, waste must leave and heat must be lost, all through the plasma membrane','Bigger cells always make more ATP','Small cells have no membrane','Size has no effect on metabolism'],'Everything crosses the membrane.',0],
 ['What happens when a cell gets too large?',['It becomes too difficult to regulate what comes in and goes out of the plasma membrane','It exchanges materials faster','Its SA:V ratio increases','It stops needing nutrients'],'The center is too far from the membrane.',1],
 ['To optimize the exchange of materials, a cell needs…',['A high surface area-to-volume ratio','A low surface area-to-volume ratio','No surface area','The largest possible volume'],'More membrane per unit of inside = better exchange.',2],
 ['What is the formula for the total surface area of cuboidal cells?',['height × width × number of sides × number of boxes','height × width × length × number of boxes','4πr²','SA ÷ V'],'A cube has 6 sides.',3],
 ['What is the formula for the total volume of cuboidal cells?',['height × width × length × number of boxes','height × width × 6','4πr²','⁴⁄₃πr³'],'Volume is the inside.',3],
 ['Will the SA and V formulas be given to you on the AP exam?',['Yes, all formulas are given','No, you must memorize them','Only the sphere formulas','Only the cube formulas'],'Practice using them, though!',3],
 ['A cube is 3 × 3 × 3. What is its surface area?',['54 units²','27 units²','18 units²','162 units²'],'3 × 3 × 6 sides × 1 box = 54.',5],
 ['A cube is 3 × 3 × 3. What is its SA:V ratio?',['2','6','0.5','54'],'54 ÷ 27 = 2.',5],
 ['27 cubes, each 1 × 1 × 1. What is the total surface area?',['162 units²','27 units²','54 units²','6 units²'],'1 × 1 × 6 × 27 = 162.',5],
 ['Which has better exchange of materials: one 3×3×3 cube or 27 separate 1×1×1 cubes?',['The 27 small cubes (SA:V = 6)','The single big cube (SA:V = 2)','They are the same, since the volume is equal','Neither can exchange materials'],'Same volume, three times the ratio.',5],
 ['What is the surface area formula for a sphere?',['4πr²','⁴⁄₃πr³','h × w × 6','3/r'],'V = ⁴⁄₃πr³.',4],
 ['For a sphere, SA:V simplifies to…',['3/r','r/3','4πr','r³'],'(4πr²) ÷ (⁴⁄₃πr³) = 3/r.',4],
 ['As the radius of a spherical cell increases, its SA:V ratio…',['Decreases','Increases','Stays the same','Doubles every time'],'Volume (r³) grows faster than surface area (r²).',4],
 ['A spherical cell has r = 5. What is its SA (to the nearest whole number)?',['314','523','100','79'],'4 × π × 5² ≈ 314.',6],
 ['A spherical cell has r = 5. What is its SA:V ratio?',['0.6','0.37','2','6'],'314 ÷ 523.3 ≈ 0.6 (also = 3/5).',6],
 ['Which spherical cell exchanges materials best?',['r = 5 (SA:V = 0.6)','r = 8 (SA:V = 0.37)','They are the same','The one with more volume'],'The higher ratio wins.',6],
 ['Why do cells tend to be small?',['Small cells have a high SA:V ratio, which optimizes exchange at the membrane','Small cells have more volume','Large cells exchange materials faster','The nucleus limits cell size only'],'Efficient exchange keeps metabolism running.',7],
 ['As a cell gets larger, which statement is TRUE?',['Demand for resources increases and the rate of heat exchange decreases','The SA:V ratio increases','It exchanges materials more efficiently','It needs fewer nutrients'],'Larger cells lose efficiency.',7],
 ['A cell doubles its radius. Its volume increases ___ times, but its surface area increases only ___ times.',['8; 4','4; 8','2; 2','6; 3'],'Volume ∝ r³ (2³ = 8); SA ∝ r² (2² = 4).',8],
 ['Which cell is MOST efficient at exchanging materials?',['A cube 1 × 1 × 1 (SA:V = 6)','A cube 2 × 2 × 2 (SA:V = 3)','A cube 3 × 3 × 3 (SA:V = 2)','A cube 4 × 4 × 4 (SA:V = 1.5)'],'Smallest cube, highest ratio.',8]
];
const FRQS=[
 {title:'Practice FRQ #1: Cube cells',prompt:'Two model "cells" are made of agar. Model A is one cube measuring 4 cm × 4 cm × 4 cm. Model B is the same amount of agar cut into eight cubes, each 2 cm × 2 cm × 2 cm.',
  parts:[['a','Calculate the surface area, volume and SA:V ratio of each model.','<b>A:</b> SA = 4 × 4 × 6 × 1 = <b>96 cm²</b>; V = 4 × 4 × 4 × 1 = <b>64 cm³</b>; SA:V = <b>1.5</b>. <b>B:</b> SA = 2 × 2 × 6 × 8 = <b>192 cm²</b>; V = 2 × 2 × 2 × 8 = <b>64 cm³</b>; SA:V = <b>3</b>.'],
   ['b','Both models are placed in dye. Predict which model will be completely colored first. Justify your prediction.','<b>Model B.</b> It has the same volume but <b>twice the SA:V ratio</b>, so more surface is available for the dye to diffuse in, and each cube is smaller, so the dye has a shorter distance to reach the center.']]},
 {title:'Practice FRQ #2: Why are cells small?',prompt:'A student claims: "A cell should grow as large as possible so it can hold more materials."',
  parts:[['a','Using the formulas for a spherical cell, describe what happens to SA:V as the radius increases.','SA = 4πr² and V = ⁴⁄₃πr³, so SA:V = <b>3/r</b>. As r <b>increases</b>, the ratio <b>decreases</b>: volume grows faster (r³) than surface area (r²).'],
   ['b','Explain why the student\'s claim is incorrect.','A larger cell has a <b>lower SA:V ratio</b>, so it <b>loses efficiency</b> exchanging materials through the plasma membrane. Its <b>demand for resources increases</b> while its <b>heat exchange rate decreases</b>, and at a certain size it can no longer regulate what enters and leaves. Small cells with a <b>high SA:V</b> optimize exchange.']]}
];
//@@INIT
  build('size',buildSize);build('sav',buildSAV);build('practice',buildPractice);build('meaning',()=>buildMeaning(false));build('finale',()=>buildMeaning(true));
