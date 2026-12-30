import * as THREE from 'https://esm.sh/three@0.170.0';
import { GLTFLoader } from 'https://esm.sh/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'https://esm.sh/three@0.170.0/examples/jsm/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'https://esm.sh/three@0.170.0/examples/jsm/libs/meshopt_decoder.module.js';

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
      url: 'https://raw.githubusercontent.com/hubmapconsortium/ccf-3d-reference-object-library/main/VH_Male/v1.2/VH_M_Heart.glb',
      credit: 'NIH Human Reference Atlas（HRA）Visible Human Male 心臟解剖參考模型，採用 CC BY 4.0。這個檢視器先顯示心臟本體，避免額外血管網格的巨大範圍把心臟擠出畫面。',
      source: 'https://3d.nih.gov/collections/hra',
      note: '高解析度人體心臟解剖網格，可選取模型中的心臟構造；此為解剖參考模型，不會假裝呈現心肌真實收縮變形。'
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
  // No camera-orbit/pan controls: rotate the model group around its own fixed origin.
  let cameraDistance = 6;
  let fitDistance = 6;
  let fitRadius = 2;
  let minCameraDistance = 2;
  let maxCameraDistance = 24;
  let autoRotate = false;
  let dragState = null;
  let lastPinchDistance = null;
  renderer.domElement.style.touchAction = 'none';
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
  loader.setMeshoptDecoder(MeshoptDecoder);

  let current = null, currentKey = '', meshItems = [], selectedMesh = null;
  let wireframe = false, modelOpacity = 1, last = 0;

  const cleanMeshName = raw => {
    const value = String(raw || '').replace(/^VH_M_/i, '').replace(/[_-]+/g, ' ').replace(/[\u0000-\u001f\u007f-\u009f]/g, ' ').replace(/\s+/g, ' ').trim();
    return value && /[a-z0-9]/i.test(value) && !/[�]/.test(value) && !/[ÃÂæåäçèéï¿½]/.test(value) ? value : '';
  };
  const chineseName = (raw, index = -1) => {
    const s = (raw || '').toLowerCase().replace(/[_-]+/g, ' ');
    const map = [
      [/right cardiac atrium|right atrium|atrium dextrum/, '右心房 Right atrium'], [/left cardiac atrium|left atrium|atrium sinistrum/, '左心房 Left atrium'],
      [/right ventricle|ventriculus dexter/, '右心室 Right ventricle'], [/left ventricle|ventriculus sinister/, '左心室 Left ventricle'],
      [/tricuspid valve/, '三尖瓣 Tricuspid valve'], [/mitral valve|bicuspid valve/, '二尖瓣 Mitral valve'],
      [/pulmonary valve/, '肺動脈瓣 Pulmonary valve'], [/aortic valve/, '主動脈瓣 Aortic valve'],
      [/chordae tendineae/, '腱索 Chordae tendineae'], [/papillary muscle/, '乳突肌 Papillary muscle'],
      [/trabeculae carneae|trabecula/, '肉柱 Trabeculae carneae'], [/pectinate muscle/, '梳狀肌 Pectinate muscles'],
      [/myocardium|myocardial/, '心肌層 Myocardium'], [/endocardium|endocardial/, '心內膜 Endocardium'],
      [/epicardium|epicardial/, '心外膜 Epicardium'], [/interatrial septum/, '心房中膈 Interatrial septum'],
      [/interventricular septum/, '心室中膈 Interventricular septum'], [/papillary muscle.*anterior/, '前乳突肌 Anterior papillary muscle'],
      [/papillary muscle.*anterolateral/, '前外側乳突肌 Anterolateral papillary muscle'], [/papillary muscle.*posteromedial/, '後內側乳突肌 Posteromedial papillary muscle'],
      [/papillary muscle.*posterior/, '後乳突肌 Posterior papillary muscle'], [/papillary muscle.*medial/, '中隔乳突肌 Septal papillary muscle'],
      [/ascending aorta/, '升主動脈 Ascending aorta'], [/aortic arch/, '主動脈弓 Aortic arch'], [/pulmonary trunk/, '肺動脈幹 Pulmonary trunk'],
      [/pulmonary artery/, '肺動脈 Pulmonary artery'], [/pulmonary vein/, '肺靜脈 Pulmonary vein'],
      [/superior vena cava/, '上腔靜脈 Superior vena cava'], [/inferior vena cava/, '下腔靜脈 Inferior vena cava'],
      [/coronary artery|left anterior descending|right marginal artery/, '冠狀動脈 Coronary artery'],
      [/coronary sinus|cardiac vein/, '冠狀靜脈 Coronary vein'], [/aorta|aortic/, '主動脈 Aorta'], [/vena cava|caval vein/, '腔靜脈 Vena cava'],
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
    const readable = cleanMeshName(raw);
    if (found) return found[1];
    if (!readable) return index >= 0 ? '未命名解剖網格 Anatomical mesh ' + (index + 1) : '未命名解剖網格 Anatomical mesh';
    return readable.replace(/\b\w/g, ch => ch.toUpperCase()) + '（解剖網格 / anatomical mesh）';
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
  function updateCameraFit() {
    const aspect = Math.max(0.35, camera.aspect || 1);
    const verticalFov = THREE.MathUtils.degToRad(camera.fov);
    const horizontalFov = 2 * Math.atan(Math.tan(verticalFov / 2) * aspect);
    const limitingHalfFov = Math.min(verticalFov, horizontalFov) / 2;
    fitDistance = (fitRadius / Math.sin(limitingHalfFov)) * 1.28;
    minCameraDistance = Math.max(fitRadius * 1.12, fitDistance * 0.78);
    maxCameraDistance = Math.max(fitDistance * 2.8, minCameraDistance + 2);
    cameraDistance = THREE.MathUtils.clamp(cameraDistance, minCameraDistance, maxCameraDistance);
    camera.position.set(0, 0, cameraDistance);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }
  function fitModel(object) {
    // Reset every transform before measuring, then apply a mathematically correct
    // center offset AFTER scale so the model's bounding-box center is exactly (0,0,0).
    object.position.set(0, 0, 0);
    object.scale.set(1, 1, 1);
    object.rotation.set(0, 0, 0);
    object.quaternion.identity();
    object.updateMatrixWorld(true);
    // Center the anatomical organ itself, not the combined bounds of every
    // attached vessel/connector mesh. In this source GLB, long vessel meshes can
    // extend far from the heart and pull a whole-scene bounding-box center away
    // from the myocardium. Use the largest mesh bounds as the organ anchor.
    let anchorBox = null;
    let anchorScore = -1;
    object.updateMatrixWorld(true);
    object.traverse(child => {
      if (!child.isMesh || !child.geometry) return;
      if (!child.geometry.boundingBox) child.geometry.computeBoundingBox();
      if (!child.geometry.boundingBox) return;
      const meshBox = new THREE.Box3().setFromObject(child);
      if (meshBox.isEmpty()) return;
      const meshSize = meshBox.getSize(new THREE.Vector3());
      const score = meshSize.x * meshSize.y * meshSize.z;
      if (Number.isFinite(score) && score > anchorScore) {
        anchorScore = score;
        anchorBox = meshBox.clone();
      }
    });
    // Fall back to the complete model bounds for sources without usable mesh bounds.
    if (!anchorBox) anchorBox = new THREE.Box3().setFromObject(object);
    const anchorSize = anchorBox.getSize(new THREE.Vector3());
    const anchorCenter = anchorBox.getCenter(new THREE.Vector3());
    const maxDim = Math.max(anchorSize.x, anchorSize.y, anchorSize.z) || 1;
    const scale = 3.6 / maxDim;
    object.scale.setScalar(scale);
    object.position.copy(anchorCenter).multiplyScalar(-scale);
    object.updateMatrixWorld(true);
    // Frame the anchor organ, not remote vessel tips, so the heart body starts
    // centered and large enough to see on a portrait phone viewport.
    fitRadius = Math.max(0.1, anchorSize.length() * scale * 0.5);
    cameraDistance = Math.max(4.5, fitRadius * 3.4);
    updateCameraFit();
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
    root.querySelector('#bm6-hide-selected').textContent = mesh && !mesh.visible ? '顯示選取構造' : '隱藏選取構造';
    if (!mesh) {
      selected.textContent = '尚未選取構造';
      description.textContent = '點選 3D 模型或下方構造清單，查看來源模型中的網格名稱。';
      return;
    }
    const raw = mesh.name || 'Unnamed mesh';
    const meshLabel = chineseName(raw, meshItems.indexOf(mesh));
    selected.textContent = meshLabel;
    const originalLabel = cleanMeshName(raw);
    description.textContent = '解剖構造：' + meshLabel + (originalLabel ? '。來源網格名稱：' + originalLabel + '。' : '。') + '名稱對照僅用於教學辨識，請以原始圖譜資料為準。';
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
      b.textContent = chineseName(mesh.name || '', index);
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
    const urls = item.urls || [item.url];
    Promise.allSettled(urls.map(url => loader.loadAsync(url))).then(results => {
      if (currentKey !== key) return;
      const gltfs = results.filter(result => result.status === 'fulfilled').map(result => result.value);
      const failed = results.length - gltfs.length;
      if (!gltfs.length) throw new Error('All source meshes failed to load');
      current = new THREE.Group();
      gltfs.forEach(gltf => current.add(gltf.scene));
      scene.add(current); meshItems = [];
      current.traverse(o => { if (o.isMesh) { o.frustumCulled = true; meshItems.push(o); } });
      if (!meshItems.length) throw new Error('Loaded model contains no renderable meshes');
      fitModel(current); applyOpacity(); renderPartList(search.value);
      status.textContent = (failed ? '部分載入完成（' + failed + ' 個來源暫時無法連線）：' : '已載入真實解剖網格：') + item.title;
      progress.style.width = '100%';
      count.textContent = meshItems.length + ' 個可選取網格';
      selected.textContent = '模型已載入';
      description.textContent = item.note + ' 點選模型或清單中的構造以查看名稱。' + (failed ? ' 部分附加網格未載入；已顯示成功載入的真實模型。' : '');
    }).catch(error => {
      if (currentKey !== key) return;
      console.error('Anatomy model load failed:', error);
      status.textContent = '模型載入失敗。請確認網路連線，或稍後重試。';
      progress.style.width = '0%'; count.textContent = '載入失敗';
      selected.textContent = '無法載入模型';
      description.textContent = '真實解剖模型來源暫時無法連線；此處不會以幾何圖形或卡通模型替代。';
    });
  }
  const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
  let down = null;
  const canvas = renderer.domElement;
  const pinchDistance = (touches) => Math.hypot(touches[0].clientX - touches[1].clientX, touches[0].clientY - touches[1].clientY);
  function zoomBy(delta) {
    cameraDistance = THREE.MathUtils.clamp(cameraDistance * Math.exp(delta * 0.001), minCameraDistance, maxCameraDistance);
    camera.position.set(0, 0, cameraDistance);
    camera.lookAt(0, 0, 0);
  }
  canvas.addEventListener('pointerdown', e => {
    down = { x: e.clientX, y: e.clientY, moved: false, pointerId: e.pointerId };
    dragState = { x: e.clientX, y: e.clientY };
    if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    if (!dragState || !current || (e.pointerType === 'touch' && lastPinchDistance !== null)) return;
    const dx = e.clientX - dragState.x, dy = e.clientY - dragState.y;
    if (Math.abs(dx) + Math.abs(dy) > 1) {
      if (down) down.moved = true;
      current.rotation.y += dx * 0.008;
      current.rotation.x = THREE.MathUtils.clamp(current.rotation.x + dy * 0.008, -Math.PI * 0.48, Math.PI * 0.48);
    }
    dragState.x = e.clientX; dragState.y = e.clientY;
  });
  canvas.addEventListener('pointerup', e => {
    if (down && !down.moved && current) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(current, true).filter(h => h.object.isMesh);
      if (hits.length) showSelected(hits[0].object);
    }
    down = null; dragState = null;
    if (canvas.releasePointerCapture && canvas.hasPointerCapture?.(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointercancel', () => { down = null; dragState = null; lastPinchDistance = null; });
  canvas.addEventListener('wheel', e => { e.preventDefault(); zoomBy(e.deltaY); }, { passive: false });
  canvas.addEventListener('touchstart', e => {
    if (e.touches.length === 2) { lastPinchDistance = pinchDistance(e.touches); dragState = null; }
  }, { passive: true });
  canvas.addEventListener('touchmove', e => {
    if (e.touches.length === 2 && lastPinchDistance !== null) {
      const next = pinchDistance(e.touches);
      zoomBy((lastPinchDistance - next) * 2);
      lastPinchDistance = next;
      e.preventDefault();
    }
  }, { passive: false });
  canvas.addEventListener('touchend', e => { if (e.touches.length < 2) lastPinchDistance = null; });
  root.querySelectorAll('[data-real-model]').forEach(b => b.addEventListener('click', () => loadModel(b.dataset.realModel)));
  root.querySelector('#bm6-reset').addEventListener('click', () => { if (current) fitModel(current); });
  root.querySelector('#bm6-rotate').addEventListener('click', e => {
    autoRotate = !autoRotate;
    e.currentTarget.classList.toggle('active', autoRotate);
    e.currentTarget.textContent = autoRotate ? '⟳ 自動旋轉：開啟' : '⟳ 自動旋轉：關閉';
  });
  root.querySelector('#bm6-wire').addEventListener('click', e => {
    wireframe = !wireframe; e.currentTarget.classList.toggle('active', wireframe); applyOpacity();
  });
  root.querySelector('#bm6-showall').addEventListener('click', () => {
    if (!current) return;
    current.traverse(o => { if (o.isMesh) o.visible = true; }); showSelected(null);
    root.querySelector('#bm6-hide-selected').textContent = '隱藏選取構造';
  });
  root.querySelector('#bm6-hide-selected').addEventListener('click', () => {
    if (!selectedMesh) { description.textContent = '請先點選模型中的構造，或從下方清單選取。'; return; }
    selectedMesh.visible = !selectedMesh.visible;
    root.querySelector('#bm6-hide-selected').textContent = selectedMesh.visible ? '隱藏選取構造' : '顯示選取構造';
  });
  opacity.addEventListener('input', () => { modelOpacity = Number(opacity.value) / 100; applyOpacity(); });
  search.addEventListener('input', () => renderPartList(search.value));
  function resize() {
    const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (current) updateCameraFit();
  }
  new ResizeObserver(resize).observe(host); resize();
  function animate(now) {
    requestAnimationFrame(animate);
    const delta = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    if (autoRotate && current) current.rotation.y += delta * 0.45;
    // Camera never moves laterally: the model itself spins around the screen center.
    camera.position.set(0, 0, cameraDistance);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);
  loadModel('heart');
}
