import * as THREE from 'https://esm.sh/three@0.170.0';
import { OrbitControls } from 'https://esm.sh/three@0.170.0/examples/jsm/controls/OrbitControls.js';

const root = document.querySelector('#bm5-3d');
if (root && root.querySelector('.bm5-view')) {
  const canvasHost = root.querySelector('.bm5-view');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias:true, alpha:true });
  } catch (error) {
    canvasHost.textContent = '目前的瀏覽器或裝置無法啟用 WebGL 3D 顯示。請更新瀏覽器、檢查圖形加速設定，或改用支援 WebGL 的裝置。';
    canvasHost.setAttribute('role', 'status');
    canvasHost.setAttribute('aria-live', 'polite');
    console.warn('Biology Master 3D renderer initialization failed:', error);
  }
  if (renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  canvasHost.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 2.1, 8.8);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  // All 3D scenes stay anchored to the viewport center: rotation only, never pan.
  controls.enablePan = false;
  controls.screenSpacePanning = false;
  controls.minDistance = 4;
  controls.maxDistance = 15;
  controls.autoRotate = false;
  controls.autoRotateSpeed = 0.8;

  scene.add(new THREE.HemisphereLight(0xc9efff, 0x15222a, 2.0));
  const key = new THREE.DirectionalLight(0xffffff, 3.0); key.position.set(4,6,7); scene.add(key);
  const rim = new THREE.PointLight(0x4fc9bd, 28, 18); rim.position.set(-4,2,-3); scene.add(rim);
  const fill = new THREE.PointLight(0xff826e, 12, 14); fill.position.set(3,-3,4); scene.add(fill);

  const mats = {
    red:new THREE.MeshPhysicalMaterial({color:0xd94b55,roughness:.36,metalness:.03,clearcoat:.25}),
    red2:new THREE.MeshPhysicalMaterial({color:0xa92f45,roughness:.4}),
    blue:new THREE.MeshPhysicalMaterial({color:0x397fb9,roughness:.35,metalness:.02}),
    pale:new THREE.MeshPhysicalMaterial({color:0xe5b9a8,roughness:.45}),
    gold:new THREE.MeshStandardMaterial({color:0xf3c96a,roughness:.35,metalness:.18}),
    cyan:new THREE.MeshStandardMaterial({color:0x4ce0d1,emissive:0x087e79,emissiveIntensity:1.4}),
    dark:new THREE.MeshStandardMaterial({color:0x233c48,roughness:.5}),
    purple:new THREE.MeshPhysicalMaterial({color:0x9b79cf,roughness:.4}),
    green:new THREE.MeshStandardMaterial({color:0x7cbf91,roughness:.5}),
    food:new THREE.MeshStandardMaterial({color:0xf7b94e,emissive:0x75400a,emissiveIntensity:.35})
  };
  const mat = (color, roughness=.42, emissive=0) => new THREE.MeshStandardMaterial({color,roughness,emissive,emissiveIntensity:emissive?0.5:0});
  const sphere = (parent, position, scale, material, segments=32) => {
    const m=new THREE.Mesh(new THREE.SphereGeometry(1,segments,Math.max(16,segments/2)),material);
    m.position.set(...position);m.scale.set(...scale);parent.add(m);return m;
  };
  const tube = (parent, points, radius, material, tubular=80) => {
    const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
    const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,tubular,radius,12,false),material);parent.add(mesh);return {mesh,curve};
  };
  const group = new THREE.Group(); scene.add(group);
  let active='heart', progress=0, playing=true, last=0, elapsed=0;
  let updateScene=()=>{}, cleanups=[];
  const sharedMaterials = new Set(Object.values(mats));
  const clear=()=>{
    for (const object of [...group.children]) {
      object.traverse?.(item => {
        item.geometry?.dispose?.();
        const materials = Array.isArray(item.material) ? item.material : [item.material];
        for (const material of materials) {
          if (!material || sharedMaterials.has(material)) continue;
          material.map?.dispose?.();
          material.dispose?.();
        }
      });
      group.remove(object);
    }
    cleanups.forEach(dispose => { try { dispose(); } catch (error) { console.warn('3D cleanup failed:', error); } });
    cleanups=[];
  };
  const addLabel=(text,pos,color='#eaf8f4')=>{
    const c=document.createElement('canvas');c.width=512;c.height=128;const x=c.getContext('2d');
    x.font='bold 42px Arial';x.fillStyle=color;x.textAlign='center';x.fillText(text,256,78);
    const t=new THREE.CanvasTexture(c);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));
    s.position.set(...pos);s.scale.set(2.1,.52,1);group.add(s);return s;
  };

  function buildHeart(){
    clear();
    const shellMat=new THREE.MeshPhysicalMaterial({color:0xc94b59,roughness:.34,transparent:true,opacity:.24,depthWrite:false,side:THREE.DoubleSide});
    const shell=sphere(group,[0,0,0],[1.35,1.75,.72],shellMat,48);shell.rotation.z=-.12;
    sphere(group,[-.62,.82,.04],[.61,.52,.58],mats.blue);
    sphere(group,[.62,.82,.04],[.61,.52,.58],mats.red2);
    const lv=sphere(group,[-.58,-.65,.06],[.62,.9,.58],mats.red);
    const rv=sphere(group,[.58,-.65,.06],[.62,.9,.58],mats.blue);
    lv.rotation.z=-.1;rv.rotation.z=.1;
    // Great vessels and venae cavae
    tube(group,[[-.62,1.0,0],[-.82,1.8,0],[-.8,2.4,0],[-.3,2.6,0]],.19,mats.blue);
    tube(group,[[.62,1.0,0],[.8,1.7,0],[.85,2.3,0],[.35,2.65,0]],.2,mats.red);
    tube(group,[[.48,-1.25,0],[.55,-1.8,0],[.55,-2.3,0]],.16,mats.blue);
    tube(group,[[-.55,-1.2,0],[-.55,-1.8,0],[-.5,-2.25,0]],.16,mats.red);
    // Septum and valves: two leaflets per valve; rotate on cycle
    const sept=sphere(group,[0,-.05,.1],[.12,1.3,.14],mats.pale);
    const valveMats=[mats.gold,mats.gold,mats.gold,mats.gold];
    const valves=[];
    for(let y of [.12,-.62]) for(let side of [-1,1]){
      const leaf=new THREE.Mesh(new THREE.BoxGeometry(.55,.075,.13),valveMats[valves.length]);
      leaf.position.set(side*.34,y,.62);group.add(leaf);valves.push(leaf);
    }
    addLabel('RIGHT HEART',[-.75,2.95,.1],'#8fc9f5');
    addLabel('LEFT HEART',[.8,2.95,.1],'#ffaaa6');
    addLabel('AV / SEMILUNAR VALVES',[0,-2.75,.1]);
    const particles=[];
    for(let i=0;i<18;i++){const p=sphere(group,[-.65,1.3,.35],[.055,.055,.055],mats.cyan,12);particles.push(p)}
    updateScene=(p,t)=>{
      const phase=p*5;
      const contraction=Math.max(0,Math.sin(phase*Math.PI*2));
      shell.scale.set(1.35*(1+.025*contraction),1.75*(1-.018*contraction),.72);
      const avOpen=p<.2||p>=.8, slOpen=p>=.4&&p<.62;
      valves.forEach((v,i)=>{const open=i<2?avOpen:slOpen;v.rotation.z=open?(i%2?-.55:.55):(i%2?.05:-.05)});
      particles.forEach((b,i)=>{const q=(t*.28+i/particles.length)%1;const path=p<.35?[-.62,1.3-q*2.2,.4]:[.5,-.9+q*2.2,.4];b.position.set(path[0]+Math.sin(q*6.28)*.1,path[1],path[2])});
    };
    camera.position.set(0,.35,8.7);controls.target.set(0,0,0);
  }

  function buildNeuron(){
    clear();
    sphere(group,[-2.35,0,0],[.82,.78,.65],mats.purple,48);
    sphere(group,[-2.45,.08,.57],[.28,.28,.1],mats.gold,24);
    // dendrites
    for(let i=0;i<9;i++){const a=i*Math.PI*2/9;const end=[-2.35+Math.cos(a)*1.55,Math.sin(a)*1.35,0];tube(group,[[-2.35,0,0],[-2.35+Math.cos(a)*.7,Math.sin(a)*.65,.02],end],.075,mats.purple,24)}
    tube(group,[[-1.65,0,0],[-.8,0,0],[0,0,0],[1.1,0,0],[2.3,0,0]],.17,mats.pale,80);
    const myelin=[];
    for(let i=0;i<6;i++){const x=-.7+i*.48;const m=sphere(group,[x,0,0],[.28,.24,.23],mats.green);myelin.push(m)}
    // terminal arbor
    for(let i=0;i<5;i++){const y=(i-2)*.28;tube(group,[[2.2,0,0],[2.75,y*.5,0],[3.25,y,0]],.055,mats.purple,20)}
    addLabel('DENDRITES',[-2.6,1.65,0]);addLabel('MYELIN SHEATH',[.1,.7,0]);addLabel('AXON TERMINALS',[2.7,1.15,0]);
    const pulse=sphere(group,[-1.55,0,.35],[.16,.16,.16],mats.cyan,20);
    const glow=sphere(group,[-1.55,0,.2],[.32,.32,.2],new THREE.MeshBasicMaterial({color:0x4ce0d1,transparent:true,opacity:.18}),20);
    const graphPts=[];for(let i=0;i<=80;i++){const x=-3.2+i*.08;const y=-2.2+1.2*Math.exp(-Math.pow((x+1.4)/.22,2))+2.1*Math.exp(-Math.pow((x-.0)/.48,2))-.55*Math.exp(-Math.pow((x-1.05)/.45,2));graphPts.push(new THREE.Vector3(x,y,-.9))}
    const graph=new THREE.Line(new THREE.BufferGeometry().setFromPoints(graphPts),new THREE.LineBasicMaterial({color:0x69d6c9}));group.add(graph);
    const marker=sphere(group,[-3.2,-2.2,-.85],[.09,.09,.09],mats.gold,16);
    addLabel('ACTION POTENTIAL',[-.1,-.55,-.85]);
    updateScene=(p,t)=>{const x=-1.55+p*4.3;pulse.position.x=x;glow.position.x=x;glow.material.opacity=.12+.18*(.5+.5*Math.sin(t*8));const gx=-3.2+p*6.4;const gy=-2.2+1.2*Math.exp(-Math.pow((gx+1.4)/.22,2))+2.1*Math.exp(-Math.pow((gx)/.48,2))-.55*Math.exp(-Math.pow((gx-1.05)/.45,2));marker.position.set(gx,gy,-.82)};
    camera.position.set(0,.25,9.3);controls.target.set(0,0,0);
  }

  function buildDigest(){
    clear();
    // oesophagus, stomach, liver, pancreas, intestines: schematic anatomical layout
    tube(group,[[0,2.8,0],[0,2.2,0],[.05,1.65,0],[.15,1.15,0]],.16,mats.pale,40);
    const stomach=sphere(group,[.75,.65,0],[.78,.95,.48],mats.red,48);stomach.rotation.z=-.45;
    sphere(group,[-.9,1.05,-.15],[.95,.43,.36],new THREE.MeshPhysicalMaterial({color:0x8eaf69,roughness:.5}),40).rotation.z=-.12;
    sphere(group,[.55,-.55,-.12],[.78,.22,.28],mats.gold,32).rotation.z=.2;
    const smallPts=[[-.2,-1.0,0],[.5,-1.2,0],[1.05,-.9,0],[.95,-.45,0],[.2,-.38,0],[-.15,-.65,0],[-.1,-1.15,0],[.55,-1.55,0],[1.15,-1.35,0],[1.25,-.9,0]];
    tube(group,smallPts,.12,new THREE.MeshStandardMaterial({color:0xe6a65c,roughness:.45}),150);
    const largePts=[[-1.15,-1.8,0],[-1.35,-.85,0],[-1.35,.05,0],[-1.25,.35,0],[-.7,.48,0],[.05,.42,0],[1.0,.35,0],[1.45,.15,0],[1.48,-.8,0],[1.4,-1.75,0],[.8,-2.0,0]];
    tube(group,largePts,.2,new THREE.MeshStandardMaterial({color:0x8cba7b,roughness:.5}),180);
    tube(group,[[0,-1.9,0],[0,-2.45,0]],.15,mats.pale,24);
    addLabel('OESOPHAGUS',[0,3.25,0]);addLabel('STOMACH',[1.1,1.65,0]);addLabel('LIVER',[-1.1,1.75,0]);addLabel('SMALL INTESTINE',[.15,-2.35,.1]);addLabel('LARGE INTESTINE',[-.1,-2.85,.1]);
    const food=sphere(group,[0,2.7,.25],[.12,.12,.12],mats.food,18);
    const path=new THREE.CatmullRomCurve3([[0,2.7,.25],[.05,2,.25],[.25,1.2,.25],[.65,.6,.25],[.55,-.2,.25],[.3,-.75,.25],[.6,-1.2,.25],[1.05,-.95,.25],[.2,-.45,.25],[-.1,-1.1,.25],[.6,-1.6,.25],[0,-2.4,.25]].map(v=>new THREE.Vector3(...v)));
    const trail=[];
    updateScene=(p,t)=>{const pt=path.getPoint(Math.min(.999,p));food.position.copy(pt);food.scale.setScalar(.1+.04*(.5+.5*Math.sin(t*5)));};
    camera.position.set(0,.15,9.8);controls.target.set(0,.1,0);
  }

  const configs={
    heart:{title:'心臟與血液循環',sub:'Cardiac cycle · 四腔室、瓣膜與血流',stages:['心房收縮','等容收縮','心室射血','等容舒張','心室充填'],desc:['心房將血液推入心室；房室瓣開啟。','心室壓力上升，房室瓣關閉；兩組瓣膜皆關閉。','半月瓣開啟，血液進入主動脈與肺動脈。','心室放鬆、壓力下降，半月瓣關閉。','房室瓣開啟，血液再次流入心室。']},
    neuron:{title:'神經元與動作電位',sub:'Neuron · 髓鞘、軸突與訊號傳遞',stages:['靜止電位','達到閾值','去極化','再極化','過極化與恢復'],desc:['膜電位約 −70 mV，維持離子梯度。','刺激達閾值後觸發全有全無的動作電位。','電壓閘控 Na⁺ 通道開啟，Na⁺ 內流。','Na⁺ 通道失活，K⁺ 外流使膜電位下降。','K⁺ 通道關閉，膜電位回到靜止狀態。']},
    digest:{title:'消化系統與食物移動',sub:'Digestive tract · 器官位置與消化路徑',stages:['口腔','食道','胃','十二指腸','小腸','大腸'],desc:['咀嚼並由唾液澱粉酶開始澱粉消化。','蠕動將食團推向胃。','胃酸與胃蛋白酶參與蛋白質消化。','膽汁乳化脂肪，胰液提供多種消化酵素。','完成消化並吸收大部分養分。','回收水分與電解質，形成糞便。']}
  };
  const title=root.querySelector('#bm5-title'),sub=root.querySelector('#bm5-sub'),stage=root.querySelector('#bm5-stage'),desc=root.querySelector('#bm5-desc'),range=root.querySelector('#bm5-range'),playBtn=root.querySelector('#bm5-play');
  function show(p){progress=p;range.value=Math.round(p*100);const c=configs[active],idx=Math.min(c.stages.length-1,Math.floor(p*c.stages.length));stage.textContent=c.stages[idx];desc.textContent=c.desc[idx];updateScene(p,elapsed)}
  function select(name){active=name;root.querySelectorAll('[data-bm5-scene]').forEach(b=>b.classList.toggle('active',b.dataset.bm5Scene===name));title.textContent=configs[name].title;sub.textContent=configs[name].sub;({heart:buildHeart,neuron:buildNeuron,digest:buildDigest}[name])();show(0);const detailTab=document.querySelector('.bm4-tab[data-bm4="'+name+'"]');if(detailTab&&detailTab.getAttribute('aria-selected')!=='true')detailTab.click()}
  root.querySelectorAll('[data-bm5-scene]').forEach(b=>b.addEventListener('click',()=>select(b.dataset.bm5Scene)));
  document.querySelectorAll('.bm4-tab[data-bm4]').forEach(b=>b.addEventListener('click',()=>{if(active!==b.dataset.bm4)select(b.dataset.bm4)}));
  range.addEventListener('input',()=>{playing=false;playBtn.textContent='▶ 播放';show(Number(range.value)/100)});
  playBtn.addEventListener('click',()=>{playing=!playing;playBtn.textContent=playing?'Ⅱ 暫停':'▶ 播放'});
  root.querySelector('#bm5-reset').addEventListener('click',()=>{playing=false;playBtn.textContent='▶ 播放';show(0)});
  root.querySelector('#bm5-rotate').addEventListener('click',e=>{controls.autoRotate=!controls.autoRotate;e.currentTarget.classList.toggle('active',controls.autoRotate)});
  function resize(){const w=canvasHost.clientWidth,h=canvasHost.clientHeight;if(w<=0||h<=0)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
  new ResizeObserver(resize).observe(canvasHost);resize();select('heart');
  function animate(now){requestAnimationFrame(animate);const dt=Math.min(.05,(now-last)/1000||0);last=now;elapsed+=dt;if(playing){progress=(progress+dt*.075)%1;show(progress)}else updateScene(progress,elapsed);controls.update();renderer.render(scene,camera)}
  requestAnimationFrame(animate);
  }
}
