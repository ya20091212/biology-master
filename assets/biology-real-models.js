import * as THREE from 'https://esm.sh/three@0.170.0';
import { OrbitControls } from 'https://esm.sh/three@0.170.0/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'https://esm.sh/three@0.170.0/examples/jsm/loaders/DRACOLoader.js';

const root = document.querySelector('#bm5-3d');
if (root) {
  const host = root.querySelector('.bm6-view');
  const status = root.querySelector('#bm6-status');
  const progress = root.querySelector('#bm6-progress');
  const selected = root.querySelector('#bm6-selected');
  const description = root.querySelector('#bm6-description');
  const count = root.querySelector('#bm6-count');
  const list = root.querySelector('#bm6-part-list');
  const search = root.querySelector('#bm6-search');
  const opacity = root.querySelector('#bm6-opacity');
  const opacityValue = root.querySelector('#bm6-opacity-value');
  const sources = {
    heart: {
      title: '人體心臟 · Human heart',
      url: 'https://raw.githubusercontent.com/ChouariZaineb/Inside-Human-VR/main/src/assets/models/heart.glb',
      credit: '模型：「Human Heart 3d Model」，Sourav Pan，參考 Biology Notes Online；NIH 3D 條目 3DPX-022787。來源專案標示 CC0 1.0，但其紀錄亦註明 NIH 條目頁面的授權文字未能獨立確認。模型檔由 Inside-Human-VR 專案重新置中與調整方向。',
      source: 'https://3d.nih.gov/entries/3DPX-022787',
      note: '真實心臟表面網格。這份模型適合觀察心臟外形與大血管；內部瓣膜／腔室是否可獨立拆件，取決於來源網格本身。'
    },
    neuron: {
      title: '多極神經元 · Multipolar neuron',
      url: 'https://raw.githubusercontent.com/ChouariZaineb/Inside-Human-VR/main/src/assets/models/neuron.glb',
      credit: '模型：「Multipolar neuron」，Alain Sorazu，Sketchfab；由 Inside-Human-VR 專案簡化及壓縮。Creative Commons Attribution-ShareAlike 4.0 International（CC BY-SA 4.0）。',
      source: 'https://sketchfab.com/3d-models/multipolar-neuron-6834b20a2bc6473d85737587a20ff84f',
      note: '真實多極神經元形態模型，可觀察胞體、樹突與軸突的整體形態；它不是顯示離子通道或動作電位的分子級模型。'
    },
    digest: {
      title: '人體消化系統 · Digestive system',
      url: 'https://raw.githubusercontent.com/sheevu/24-dec-human-anatomy-3D/main/public/assets/models/systems/digestive.glb',
      credit: '模型：Z-Anatomy 人體解剖圖譜的 WebGL 系統匯出，經 DrMuratAltun/anatomi-simulatoru 優化；其上游解剖幾何源自 BodyParts3D。Z-Anatomy 衍生模型採 CC BY-SA 4.0；BodyParts3D 基礎資料採 CC BY-SA 2.1 Japan。',
      source: 'https://github.com/Z-Anatomy/Models-of-human-anatomy',
      note: '人體消化系統解剖網格，來源版本列有 46 個構造。可依來源網格分件程度選取器官；不是動態消化模擬，也不是 CT 個案重建。'
    }
  };

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x101d24);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.01, 1000);
  camera.position.set(0, 0, 6);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.minDistance = 0.05;
  controls.maxDistance = 80;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.75;
  scene.add(new THREE.HemisphereLight(0xdceeff, 0x25302c, 2.0));
  const key = new THREE.DirectionalLight(0xffffff, 2.8);
  key.position.set(4, 6, 8); scene.add(key);
  const fill = new THREE.DirectionalLight(0xb6d8ff, 1.5);
  fill.position.set(-5, 1, -5); scene.add(fill);
  const rim = new THREE.PointLight(0xffc49c, 16, 30);
  rim.position.set(0, -5, 5); scene.add(rim);
  const draco = new DRACOLoader();
  draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
  const loader = new GLTFLoader();
  loader.setDRACOLoader(draco);

  let current = null, currentKey = '', meshItems = [], selectedMesh = null;
  let wireframe = false, modelOpacity = 1, last = 0;

  const chineseName = raw => {
    const s = (raw || '').toLowerCase();
    const map = [
      [/right atrium|atrium dextrum/, '右心房 Right atrium'], [/left atrium|atrium sinistrum/, '左心房 Left atrium'],
      [/right ventricle|ventriculus dexter/, '右心室 Right ventricle'], [/left ventricle|ventriculus sinister/, '左心室 Left ventricle'],
      [/aorta|aortic/, '主動脈 Aorta'], [/vena cava|caval vein/, '腔靜脈 Vena cava'],
      [/pulmonary artery/, '肺動脈 Pulmonary artery'], [/pulmonary vein/, '肺靜脈 Pulmonary vein'],
      [/heart|cor/, '心臟 Heart'], [/dendrit/, '樹突 Dendrite'], [/soma|cell body/, '細胞體 Soma'],
      [/axon terminal|terminal/, '軸突末梢 Axon terminal'], [/axon/, '軸突 Axon'], [/myelin/, '髓鞘 Myelin sheath'],
      [/synap/, '突觸 Synapse'], [/neuron/, '神經元 Neuron'], [/oesoph|esoph/, '食道 Esophagus'],
      [/stomach|gaster/, '胃 Stomach'], [/liver|hepar/, '肝臟 Liver'], [/gallbladder|vesica biliar/, '膽囊 Gallbladder'],
      [/pancreas/, '胰臟 Pancreas'], [/duodenum/, '十二指腸 Duodenum'], [/jejunum/, '空腸 Jejunum'],
      [/ileum/, '迴腸 Ileum'], [/small intestine|intestinum tenue/, '小腸 Small intestine'],
      [/large intestine|colon/, '大腸 Large intestine'], [/rectum/, '直腸 Rectum'], [/appendix/, '闌尾 Appendix'],
      [/pharynx/, '咽 Pharynx'], [/oral cavity|mouth/, '口腔 Oral cavity']
    ];
    const found = map.find(([re]) => re.test(s));
    return found ? found[1] : raw || '未命名構造 Unnamed mesh';
  };

  function clearModel() {
    if (!current) return;
    scene.remove(current);
    current.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        const materials = Array.isArray(o.material) ? o.material : [o.material];
        materials.forEach(m => { if (m.map) m.map.dispose(); });
      }
    });
    current = null; meshItems = []; selectedMesh = null; list.innerHTML = '';
  }
  function fitModel(object) {
    const box = new THREE.Box3().setFromObject(object);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    object.position.sub(center);
    object.scale.setScalar(4.2 / maxDim);
    object.updateMatrixWorld(true);
    const fitted = new THREE.Box3().setFromObject(object);
    const sphere = fitted.getBoundingSphere(new THREE.Sphere());
    controls.target.set(0, 0, 0);
    const distance = Math.max(3.8, sphere.radius / Math.sin(THREE.MathUtils.degToRad(camera.fov * 0.5)) * 1.15);
    camera.position.set(distance * 0.12, distance * 0.1, distance);
    camera.near = Math.max(0.001, distance / 2000);
    camera.far = distance * 100;
    camera.updateProjectionMatrix();
    controls.minDistance = Math.max(0.03, distance * 0.12);
    controls.maxDistance = distance * 8;
    controls.update();
  }
  function showSelected(mesh) {
    if (selectedMesh?.userData?.originalEmissive) {
      const prev = Array.isArray(selectedMesh.material) ? selectedMesh.material : [selectedMesh.material];
      prev.forEach((m, i) => {
        const original = selectedMesh.userData.originalEmissive[i];
        if (m.emissive && original) m.emissive.copy(original);
      });
    }
    selectedMesh = mesh || null;
    if (!mesh) {
      selected.textContent = '尚未選取構造';
      description.textContent = '點選 3D 模型或下方構造清單，查看來源模型中的網格名稱。';
      return;
    }
    const raw = mesh.name || 'Unnamed mesh';
    selected.textContent = chineseName(raw);
    description.textContent = '來源網格名稱：' + raw + '。中文名稱為依解剖名詞對照的輔助翻譯，請以英文／拉丁原名為準。';
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    mesh.userData.originalEmissive = mats.map(m => m.emissive ? m.emissive.clone() : null);
    mats.forEach(m => { if (m.emissive) m.emissive.set(0x2c9c83); });
    list.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.meshIndex === String(meshItems.indexOf(mesh))));
  }
  function renderPartList(query = '') {
    list.innerHTML = '';
    const q = query.trim().toLowerCase();
    const filtered = meshItems.filter(m => {
      const raw = (m.name || '').toLowerCase();
      return !q || raw.includes(q) || chineseName(raw).toLowerCase().includes(q);
    });
    root.querySelector('#bm6-part-total').textContent = '(' + filtered.length + ' / ' + meshItems.length + ')';
    filtered.slice(0, 160).forEach(mesh => {
      const index = meshItems.indexOf(mesh), b = document.createElement('button');
      b.type = 'button'; b.dataset.meshIndex = String(index);
      b.textContent = chineseName(mesh.name || 'Unnamed mesh');
      b.title = mesh.name || 'Unnamed mesh';
      b.addEventListener('click', () => showSelected(mesh));
      list.appendChild(b);
    });
    if (!filtered.length) {
      const p = document.createElement('p'); p.textContent = '沒有符合的構造名稱。'; list.appendChild(p);
    } else if (filtered.length > 160) {
      const p = document.createElement('p'); p.textContent = '目前顯示前 160 個結果，請用搜尋縮小範圍。'; list.appendChild(p);
    }
  }
  function applyOpacity() {
    if (!current) return;
    current.traverse(o => {
      if (!o.isMesh) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach(m => {
        m.transparent = modelOpacity < 0.999; m.opacity = modelOpacity;
        m.depthWrite = modelOpacity > 0.98; m.wireframe = wireframe; m.needsUpdate = true;
      });
    });
    opacityValue.textContent = Math.round(modelOpacity * 100) + '%';
  }
  function loadModel(key) {
    if (key === currentKey && current) return;
    currentKey = key;
    const item = sources[key];
    root.querySelectorAll('[data-real-model]').forEach(b => b.classList.toggle('active', b.dataset.realModel === key));
    clearModel();
    status.textContent = '正在載入：' + item.title; progress.style.width = '0%';
    selected.textContent = '載入中…'; description.textContent = item.note; count.textContent = '下載中';
    const credit = root.querySelector('#bm6-credit'); credit.textContent = '';
    const p = document.createElement('span'); p.textContent = item.credit + ' ';
    const a = document.createElement('a'); a.href = item.source; a.target = '_blank'; a.rel = 'noopener'; a.textContent = '原始來源';
    credit.append(p, a);
    loader.load(item.url, gltf => {
      if (currentKey !== key) return;
      current = gltf.scene; scene.add(current); meshItems = [];
      current.traverse(o => { if (o.isMesh) { o.frustumCulled = true; meshItems.push(o); } });
      fitModel(current); applyOpacity(); renderPartList(search.value);
      status.textContent = '已載入真實 3D 網格：' + item.title; progress.style.width = '100%';
      count.textContent = meshItems.length + ' 個可選取網格';
      selected.textContent = '模型已載入'; description.textContent = item.note + ' 點選模型或清單中的構造以查看名稱。';
    }, event => {
      if (currentKey !== key) return;
      if (event.total) {
        const pct = Math.round(event.loaded / event.total * 100);
        progress.style.width = pct + '%'; status.textContent = '載入 ' + item.title + ' · ' + pct + '%';
      } else status.textContent = '載入 ' + item.title + ' · ' + (event.loaded / 1048576).toFixed(1) + ' MB';
    }, error => {
      if (currentKey !== key) return;
      console.error('Anatomy model load failed:', error);
      status.textContent = '模型載入失敗。請確認網路連線，或稍後重試。';
      progress.style.width = '0%'; count.textContent = '載入失敗';
      selected.textContent = '無法載入模型';
      description.textContent = '此模型由外部來源提供，若來源暫時無法連線，3D 畫面不會以假模型替代。';
    });
  }
  const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
  let down = null;
  renderer.domElement.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; });
  renderer.domElement.addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5 || !current) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObject(current, true).filter(h => h.object.isMesh);
    if (hits.length) showSelected(hits[0].object);
  });
  root.querySelectorAll('[data-real-model]').forEach(b => b.addEventListener('click', () => loadModel(b.dataset.realModel)));
  root.querySelector('#bm6-reset').addEventListener('click', () => { if (current) fitModel(current); });
  root.querySelector('#bm6-rotate').addEventListener('click', e => {
    controls.autoRotate = !controls.autoRotate; e.currentTarget.classList.toggle('active', controls.autoRotate);
  });
  root.querySelector('#bm6-wire').addEventListener('click', e => {
    wireframe = !wireframe; e.currentTarget.classList.toggle('active', wireframe); applyOpacity();
  });
  root.querySelector('#bm6-showall').addEventListener('click', () => {
    if (!current) return;
    current.traverse(o => { if (o.isMesh) o.visible = true; }); showSelected(null);
  });
  opacity.addEventListener('input', () => { modelOpacity = Number(opacity.value) / 100; applyOpacity(); });
  search.addEventListener('input', () => renderPartList(search.value));
  function resize() {
    const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight);
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(host); resize();
  function animate(now) {
    requestAnimationFrame(animate); last = now; controls.update(); renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);
  loadModel('heart');
}
