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
      urls: ['https://raw.githubusercontent.com/hubmapconsortium/ccf-3d-reference-object-library/main/VH_Male/v1.2/VH_M_Heart.glb', 'https://raw.githubusercontent.com/hubmapconsortium/ccf-3d-reference-object-library/main/VH_Male/v1.2/VH_M_Blood_Vasculature_Heart.glb'],
      credit: 'NIH Human Reference Atlas（HRA）Visible Human Male 心臟與心臟血管解剖參考模型，採用 CC BY 4.0。以心臟本體作旋轉中心，並完整顯示相連血管。',
      source: 'https://3d.nih.gov/collections/hra',
      note: 'NIH Visible Human Male 分件解剖網格：包含左右心房、左右心室、心室中膈、瓣膜及乳突肌，另接合心臟血管網格。這是分割後的解剖參考模型，不是完整外表面心臟攝影重建；部分網格呈現腔室／切面結構，且不模擬心肌收縮。'
    },
    neuron: {
      title: '多極神經元 · Multipolar neuron',
      url: 'https://raw.githubusercontent.com/jessicaNono/anatomia/main/public/assets/anatomy/cells/pyramidal-neuron.glb',
      credit: '模型：人類大腦皮質錐體神經元（pyramidal neuron），源自 H01 人腦皮質體積電子顯微鏡重建資料；Shapson-Coe et al., Science 384 (2024)，Lichtman Lab at Harvard 與 Connectomics at Google。此 GLB 為 LOD 1 片段合併、單位轉換、簡化及格式轉換衍生模型，CC BY 4.0。',
      source: 'https://doi.org/10.1126/science.adk4858',
      note: '人類大腦皮質錐體神經元的電子顯微鏡重建衍生網格，保留真實神經突起的三維形態；來源是皮質體積中的重建片段，並非完整單一神經元全長，也不是離子通道或動作電位的分子級模型。'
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
  renderer.localClippingEnabled = true;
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

  let current = null, currentContent = null, currentKey = '', meshItems = [], selectedMesh = null, currentHeartAnchor = null;
  let wireframe = false, modelOpacity = 1, last = 0;

  // Source GLB node labels should be readable ASCII anatomy names. Reject
  // malformed UTF-8/mojibake instead of allowing it into labels, tooltips,
  // search results, or selected-structure descriptions.
  const cleanMeshName = raw => {
    const value = String(raw || '')
      .replace(/^VH_M_/i, '')
      .replace(/[\\u0000-\\u001f\\u007f-\\u009f]/g, ' ')
      .replace(/[_-]+/g, ' ')
      .replace(/\\s+/g, ' ')
      .trim();
    if (!value || !/[a-z0-9]/i.test(value)) return '';
    if (/[^\\x20-\\x7E]/.test(value)) return '';
    if (/(?:Ã.|Â.|â€|ðŸ|ï¿½|�)/i.test(value)) return '';
    return value;
  };
  const chineseName = (raw, index = -1) => {
    const s = (raw || '').toLowerCase().replace(/[_-]+/g, ' ');
    const map = [
      // Digestive-system terminology: use explicit Traditional Chinese labels
      // before broader matches so every source structure has a useful name.
      [/accessory pancreatic duct/, '副胰管 Accessory pancreatic duct'],
      [/pancreatic duct/, '胰管 Pancreatic duct'],
      [/bile duct|ductus choledochus/, '膽總管 Common bile duct'],
      [/mucosa of stomach|gastric mucosa/, '胃黏膜 Gastric mucosa'],
      [/vermiform appendix|appendix/, '闌尾 Vermiform appendix'],
      [/ascending colon/, '升結腸 Ascending colon'],
      [/transverse colon/, '橫結腸 Transverse colon'],
      [/descending colon/, '降結腸 Descending colon'],
      [/sigmoid colon/, '乙狀結腸 Sigmoid colon'],
      [/free taenia/, '結腸游離帶 Free taenia'],
      [/mesocolic taenia/, '結腸系膜帶 Mesocolic taenia'],
      [/omental taenia/, '結腸網膜帶 Omental taenia'],
      [/greater omentum/, '大網膜 Greater omentum'],
      [/lesser omentum/, '小網膜 Lesser omentum'],
      [/meso.?appendix/, '闌尾系膜 Meso-appendix'],
      [/mesocolon/, '結腸系膜 Mesocolon'],
      [/submandibular duct/, '下頜下腺管 Submandibular duct'],
      [/submandibular gland/, '下頜下腺 Submandibular gland'],
      [/parotid duct/, '腮腺管 Parotid duct'],
      [/parotid gland/, '腮腺 Parotid gland'],
      [/sublingual gland/, '舌下腺 Sublingual gland'],
      [/gallbladder|vesica biliar/, '膽囊 Gallbladder'],
      [/pancreas/, '胰臟 Pancreas'],
      [/liver|hepar/, '肝臟 Liver'],
      [/duodenum/, '十二指腸 Duodenum'],
      [/jejunum/, '空腸 Jejunum'],
      [/ileum/, '迴腸 Ileum'],
      [/small intestine|intestinum tenue/, '小腸 Small intestine'],
      [/large intestine|colon/, '大腸 Large intestine'],
      [/rectum/, '直腸 Rectum'],
      [/anal canal/, '肛管 Anal canal'],
      [/anus/, '肛門 Anus'],
      [/stomach|gaster/, '胃 Stomach'],
      [/oesoph|esoph/, '食道 Esophagus'],
      [/nasopharynx/, '鼻咽 Nasopharynx'],
      [/oropharynx/, '口咽 Oropharynx'],
      [/laryngopharynx/, '喉咽 Laryngopharynx'],
      [/pharynx/, '咽 Pharynx'],
      [/soft palate/, '軟顎 Soft palate'],
      [/uvula of palate|uvula/, '懸壅垂 Uvula'],
      [/gingiva/, '牙齦 Gingiva'],
      [/tongue/, '舌 Tongue'],
      [/oral cavity|mouth/, '口腔 Oral cavity'],
      [/right cardiac atrium|right atrium|atrium dextrum/, '右心房 Right atrium'], [/left cardiac atrium|left atrium|atrium sinistrum/, '左心房 Left atrium'],
      [/right ventricle|ventriculus dexter/, '右心室 Right ventricle'], [/left ventricle|ventriculus sinister/, '左心室 Left ventricle'],
      [/tricuspid valve/, '三尖瓣 Tricuspid valve'], [/mitral valve|bicuspid valve/, '二尖瓣 Mitral valve'],
      [/pulmonary valve/, '肺動脈瓣 Pulmonary valve'], [/aortic valve/, '主動脈瓣 Aortic valve'],
      [/chordae tendineae/, '腱索 Chordae tendineae'],
[/papillary muscle.*anterior/, '前乳突肌 Anterior papillary muscle'], 
      [/papillary muscle/, '乳突肌 Papillary muscle'],
      [/trabeculae carneae|trabecula/, '肉柱 Trabeculae carneae'], [/pectinate muscle/, '梳狀肌 Pectinate muscles'],
      [/myocardium|myocardial/, '心肌層 Myocardium'], [/endocardium|endocardial/, '心內膜 Endocardium'],
      [/epicardium|epicardial/, '心外膜 Epicardium'], [/interatrial septum/, '心房中膈 Interatrial septum'],
      [/interventricular septum/, '心室中膈 Interventricular septum'],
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

  function digestiveOrganColor(mesh) {
    const label = String(mesh.name || '').toLowerCase().replace(/[_-]+/g, ' ');
    const palette = [
      [/oral cavity|mouth|tongue|gingiva|soft palate|uvula|pharynx|咽|口腔|舌/, 0xd98b78],
      [/oesoph|esoph|食道/, 0xc97868],
      [/liver|hepatic|hepar|肝/, 0x963f36],
      [/gall.?bladder|vesica biliar|膽囊/, 0x39834b],
      [/bile duct|ductus choledochus|膽管/, 0x4f9a63],
      [/stomach|gaster|gastric|胃/, 0xd77e83],
      [/pancreatic duct|胰管/, 0xb68b45],
      [/pancreas|胰/, 0xe5bd62],
      [/duodenum|jejunum|ileum|small intestine|intestinum tenue|十二指腸|空腸|迴腸|小腸/, 0xd98f91],
      [/ascending colon|descending colon|transverse colon|sigmoid colon|large intestine|colon|caecum|cecum|appendix|大腸|結腸|盲腸|闌尾/, 0xc87843],
      [/rectum|anal canal|anus|直腸|肛門/, 0xa94e50],
      [/parotid duct|submandibular duct|salivary duct/, 0x8c73b0],
      [/parotid|submandibular|sublingual|salivary gland|唾液腺/, 0xb78bca],
      [/omentum|mesocolon|meso.?appendix|taenia/, 0xd2b78c]
    ];
    for (const [pattern, color] of palette) if (pattern.test(label)) return color;
    return 0xb9a994;
  }
  function styleDigestiveModel() {
    if (!current || currentKey !== 'digest') return;
    current.traverse(o => {
      if (!o.isMesh) return;
      const color = digestiveOrganColor(o);
      const oldMaterials = Array.isArray(o.material) ? o.material : [o.material];
      const makeMaterial = () => new THREE.MeshStandardMaterial({
        color,
        roughness: 0.82,
        metalness: 0,
        side: THREE.DoubleSide,
        vertexColors: false,
        transparent: false,
        opacity: 1
      });
      const nextMaterials = oldMaterials.map(() => makeMaterial());
      oldMaterials.forEach(m => m?.dispose?.());
      o.material = Array.isArray(o.material) ? nextMaterials : nextMaterials[0];
      o.userData.digestiveColor = '#' + color.toString(16).padStart(6, '0');
      o.frustumCulled = false;
    });
    root.classList.add('bm6-digest-active');
  }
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
    current = null; currentContent = null; currentHeartAnchor = null; meshItems = []; selectedMesh = null; list.innerHTML = ''; root.classList.remove('bm6-digest-active');
  }
  function updateCameraFit() {
    const aspect = Math.max(0.35, camera.aspect || 1);
    const verticalFov = THREE.MathUtils.degToRad(camera.fov);
    const horizontalFov = 2 * Math.atan(Math.tan(verticalFov / 2) * aspect);
    const limitingHalfFov = Math.min(verticalFov, horizontalFov) / 2;
    fitDistance = (fitRadius / Math.sin(limitingHalfFov)) * 1.28;
    // Permit close inspection: the previous lower bound was almost the
    // fitted distance, so pinch zoom had very little usable range.
    minCameraDistance = Math.max(fitRadius * 0.28, fitDistance * 0.16);
    maxCameraDistance = Math.max(fitDistance * 5.5, minCameraDistance + 2);
    cameraDistance = THREE.MathUtils.clamp(cameraDistance, minCameraDistance, maxCameraDistance);
    camera.position.set(0, 0, cameraDistance);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }
  function fitModel(pivot, content, heartScene = content) {
    // Keep rotation and centering in separate transforms:
    // pivot stays at the viewport origin; content alone is scaled and offset.
    pivot.position.set(0, 0, 0);
    pivot.scale.set(1, 1, 1);
    pivot.rotation.set(0, 0, 0);
    pivot.quaternion.identity();
    content.position.set(0, 0, 0);
    content.scale.set(1, 1, 1);
    content.rotation.set(0, 0, 0);
    content.quaternion.identity();
    pivot.updateMatrixWorld(true);
    const heartBox = new THREE.Box3().setFromObject(heartScene);
    if (heartBox.isEmpty()) throw new Error('Heart mesh has empty bounds');
    const heartSize = heartBox.getSize(new THREE.Vector3());
    const heartCenter = heartBox.getCenter(new THREE.Vector3());
    const scale = 3.6 / (Math.max(heartSize.x, heartSize.y, heartSize.z) || 1);
    content.scale.setScalar(scale);
    content.position.copy(heartCenter).multiplyScalar(-scale);
    pivot.updateMatrixWorld(true);
    // Frame the visible anatomy, not the untrimmed abdominal continuation
    // of the IVC (the GPU clipping plane does not alter geometry bounds).
    const fullBox = new THREE.Box3();
    pivot.traverse(o => {
      if (o.isMesh && o.visible) fullBox.expandByObject(o);
    });
    const fullSphere = fullBox.getBoundingSphere(new THREE.Sphere());
    fitRadius = Math.max(0.1, fullSphere.radius);
    cameraDistance = Math.max(4.5, fitRadius * 3.4);
    updateCameraFit();
  }
  function clearSelectionOverlay() {
    if (!selectedMesh) return;
    const overlay = selectedMesh.userData.selectionOverlay;
    if (overlay) {
      selectedMesh.remove(overlay);
      overlay.geometry = null; // The source geometry is shared; do not dispose it.
      overlay.material?.dispose();
      selectedMesh.userData.selectionOverlay = null;
    }
  }
  function showSelected(mesh) {
    clearSelectionOverlay();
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
    // Highlight with a dedicated child overlay, never by mutating the
    // source mesh material. This guarantees that only the exact selected
    // anatomical mesh is highlighted, even when the GLB shares one material.
    const overlay = new THREE.Mesh(
      mesh.geometry,
      new THREE.MeshBasicMaterial({
        color: 0x36e0bd,
        transparent: true,
        opacity: 0.48,
        depthTest: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
      })
    );
    overlay.name = '__selection_highlight_overlay__';
    overlay.userData.isSelectionOverlay = true;
    overlay.renderOrder = 20;
    mesh.add(overlay);
    mesh.userData.selectionOverlay = overlay;
    list.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.meshIndex === String(meshItems.indexOf(mesh))));
  }
  function renderPartList(query = '') {
    list.innerHTML = '';
    const q = query.trim().toLowerCase();
    const filtered = meshItems.filter(m => {
      const raw = cleanMeshName(m.name).toLowerCase();
      const label = chineseName(m.name || '').toLowerCase();
      return !q || raw.includes(q) || label.includes(q);
    });
    root.querySelector('#bm6-part-total').textContent = '(' + filtered.length + ' / ' + meshItems.length + ')';
    filtered.slice(0, 160).forEach(mesh => {
      const index = meshItems.indexOf(mesh), b = document.createElement('button');
      b.type = 'button'; b.dataset.meshIndex = String(index);
      b.textContent = chineseName(mesh.name || '', index);
      b.title = cleanMeshName(mesh.name) || ('Anatomical mesh ' + (index + 1));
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
      if (key === 'heart' && results[0]?.status !== 'fulfilled') throw new Error('Heart body mesh failed to load');
      current = new THREE.Group();
      currentContent = new THREE.Group();
      current.add(currentContent);
      currentHeartAnchor = key === 'heart' ? results[0].value.scene : gltfs[0].scene;
      gltfs.forEach((gltf, index) => {
        gltf.scene.userData.modelSource = index === 1 && key === 'heart' ? 'heart-vessels' : key;
        currentContent.add(gltf.scene);
      });
      // Keep only the vessels that directly belong to the heart. The source
      // atlas also contains long systemic branches which otherwise dominate
      // the framing and make the heart itself appear tiny.
      if (key === 'heart' && gltfs[1]) {
        const vesselScene = gltfs[1].scene;
        const heartBoundsForVessels = new THREE.Box3().setFromObject(currentHeartAnchor);
        const heartCenterForVessels = heartBoundsForVessels.getCenter(new THREE.Vector3());
        const keepVessel = /ascending_aorta|aortic_arch|(^|_)aorta$|pulmonary|coronary|cardiac_(artery|vein)|superior_vena_cava|inferior_vena_cava/i;
        const discard = [];
        const nodeLabel = o => {
          // Some atlas GLBs store the anatomical label on a parent node
          // rather than on the renderable mesh itself.
          let node = o;
          while (node && node !== vesselScene) {
            const name = String(node.name || '').trim();
            if (name) return name;
            node = node.parent;
          }
          return '';
        };
        vesselScene.traverse(o => {
          if (!o.isMesh) return;
          const label = nodeLabel(o);
          if (!keepVessel.test(label)) { discard.push(o); return; }
          o.visible = true;
          o.frustumCulled = false;
          const hadMaterialArray = Array.isArray(o.material);
          const sourceMaterials = hadMaterialArray ? o.material : [o.material];
          const isVein = /vein|vena_cava|coronary_sinus/i.test(label);
          // Give every anatomical mesh its own material instance. Several source
          // meshes may share one GLTF material; mutating a shared material made
          // selecting one chamber illuminate the entire heart.
          const styledMaterials = sourceMaterials.map(source => {
            const m = source.clone();
            m.color?.set(isVein ? 0x398bd1 : 0xd94a55);
            // Some NIH chamber meshes carry COLOR_0 vertex attributes.
            // Disable them so the intended arterial/venous material colors
            // are not multiplied by stale vertex colors from the source.
            m.vertexColors = false;
            if (m.emissive) m.emissive.set(isVein ? 0x071c35 : 0x35070b);
            m.transparent = false;
            m.opacity = 1;
            m.depthWrite = true;
            m.side = THREE.DoubleSide;
            m.needsUpdate = true;
            return m;
          });
          o.material = hadMaterialArray ? styledMaterials : styledMaterials[0];
          o.renderOrder = 2;
          // The atlas splits the IVC into two meshes: proximal segment "a"
          // and long inferior continuation "b". Keep the proximal anatomical
          // segment and omit the distant continuation from this heart view.
          // Do not geometrically cut the source mesh: that produced an
          // artificial stump and angle-dependent proportions.
          if (/inferior_vena_cava_b/i.test(label)) {
            o.visible = false;
            o.userData.omittedSystemicContinuation = true;
          }
        });
        discard.forEach(o => o.parent?.remove(o));
      }
      scene.add(current); meshItems = [];
      // GLTFLoader may reuse one material instance across many anatomical
      // meshes. Clone materials for EVERY mesh (including the heart body,
      // not only the separately loaded vessel model) so emissive selection
      // never leaks to other chambers or valves.
      current.traverse(o => {
        if (!o.isMesh) return;
        o.frustumCulled = false;
        o.visible = !o.userData.ivcTrimFailed && !o.userData.omittedSystemicContinuation;
        if (key === 'digest' && /^(greater omentum|lesser omentum|mesocolon|meso-appendix|free taenia|mesocolic taenia|omental taenia|mucosa of stomach)$/i.test(o.name || '')) {
          // These are genuine source meshes, but the peritoneal folds and
          // taeniae obscure the organ overview. Gastric mucosa is an inner
          // lining mesh and is hidden beside the external stomach shell to
          // avoid a doubled/cutaway-looking stomach in the default view.
          o.visible = false;
          o.userData.hiddenForDigestiveOverview = true;
        }
        const sourceMaterials = Array.isArray(o.material) ? o.material : [o.material];
        const isolatedMaterials = sourceMaterials.map(m => m ? m.clone() : m);
        o.material = Array.isArray(o.material) ? isolatedMaterials : isolatedMaterials[0];
        meshItems.push(o);
      });
      if (key === 'digest') styleDigestiveModel();
      else root.classList.remove('bm6-digest-active');
      if (!meshItems.length) throw new Error('Loaded model contains no renderable meshes');
      fitModel(current, currentContent, currentHeartAnchor); applyOpacity(); renderPartList(search.value);
      status.textContent = (failed ? '部分載入完成（' + failed + ' 個來源暫時無法連線，請確認血管模型是否完整）：' : '已載入真實解剖網格：') + item.title;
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
  const pointers = new Map();
  let pinchStart = null;
  const canvas = renderer.domElement;
  function zoomBy(delta) {
    cameraDistance = THREE.MathUtils.clamp(cameraDistance * Math.exp(delta * 0.001), minCameraDistance, maxCameraDistance);
    camera.position.set(0, 0, cameraDistance);
    camera.lookAt(0, 0, 0);
  }
  function pointerGap() {
    const pts = [...pointers.values()];
    return pts.length < 2 ? 0 : Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  }
  canvas.addEventListener('pointerdown', e => {
    e.preventDefault();
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId);
    if (pointers.size === 1) {
      down = { x: e.clientX, y: e.clientY, moved: false, pointerId: e.pointerId };
      dragState = { x: e.clientX, y: e.clientY, pointerId: e.pointerId };
    } else if (pointers.size === 2) {
      down = null;
      dragState = null;
      pinchStart = pointerGap();
    }
  }, { passive: false });
  canvas.addEventListener('pointermove', e => {
    if (!pointers.has(e.pointerId)) return;
    e.preventDefault();
    const previous = pointers.get(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const gap = pointerGap();
      if (pinchStart && gap) zoomBy((pinchStart - gap) * 2);
      pinchStart = gap;
      return;
    }
    if (pointers.size !== 1 || !dragState || dragState.pointerId !== e.pointerId || !current) return;
    const dx = e.clientX - previous.x, dy = e.clientY - previous.y;
    if (Math.abs(dx) + Math.abs(dy) > 0.5) {
      if (down) down.moved = true;
      // Stable virtual-trackball rotation. Build ONE normalized axis-angle
      // delta per pointer event in screen space; this avoids mixed world/local
      // yaw-pitch multiplication and prevents apparent stops near steep angles.
      const distance = Math.hypot(dx, dy);
      if (distance > 0) {
        const axis = new THREE.Vector3(dy / distance, dx / distance, 0).normalize();
        const deltaRotation = new THREE.Quaternion().setFromAxisAngle(axis, distance * 0.008);
        current.quaternion.premultiply(deltaRotation).normalize();
      }
    }
    dragState.x = e.clientX; dragState.y = e.clientY;
  }, { passive: false });
  function finishPointer(e) {
    if (down && !down.moved && pointers.size === 1 && current) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(current, true).filter(h => h.object.isMesh && !h.object.userData.isSelectionOverlay);
      if (hits.length) showSelected(hits[0].object);
    }
    pointers.delete(e.pointerId);
    down = null;
    dragState = null;
    pinchStart = pointers.size === 2 ? pointerGap() : null;
    if (pointers.size === 1) {
      const [id, point] = [...pointers.entries()][0];
      dragState = { x: point.x, y: point.y, pointerId: id };
    }
    if (canvas.releasePointerCapture && canvas.hasPointerCapture?.(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
  }
  canvas.addEventListener('pointerup', finishPointer, { passive: false });
  canvas.addEventListener('pointercancel', e => {
    pointers.delete(e.pointerId);
    down = null;
    dragState = null;
    pinchStart = pointers.size === 2 ? pointerGap() : null;
    if (pointers.size === 1) {
      const [id, point] = [...pointers.entries()][0];
      dragState = { x: point.x, y: point.y, pointerId: id };
    }
  }, { passive: false });
  canvas.addEventListener('lostpointercapture', e => {
    pointers.delete(e.pointerId);
    down = null;
    dragState = null;
    pinchStart = pointers.size === 2 ? pointerGap() : null;
  });
  canvas.addEventListener('wheel', e => { e.preventDefault(); zoomBy(e.deltaY); }, { passive: false });
  root.querySelectorAll('[data-real-model]').forEach(b => b.addEventListener('click', () => loadModel(b.dataset.realModel)));
  root.querySelector('#bm6-reset').addEventListener('click', () => { if (current && currentContent) fitModel(current, currentContent, currentHeartAnchor || currentContent); });
  root.querySelector('#bm6-rotate').disabled = true;
  root.querySelector('#bm6-rotate').textContent = '⟳ 自動旋轉：已停用';
  root.querySelector('#bm6-rotate').addEventListener('click', e => {
    autoRotate = false;
    e.currentTarget.classList.remove('active');
    e.currentTarget.textContent = '⟳ 自動旋轉：已停用';
  });
  root.querySelector('#bm6-wire').addEventListener('click', e => {
    wireframe = !wireframe; e.currentTarget.classList.toggle('active', wireframe); applyOpacity();
  });
  root.querySelector('#bm6-showall').addEventListener('click', () => {
    if (!current) return;
    current.traverse(o => {
      if (!o.isMesh) return;
      // "Show all" reveals anatomical parts but never restores known source
      // artefacts or the long systemic IVC continuation excluded from this view.
      o.visible = !o.userData.omittedSystemicContinuation;
      if (currentKey === 'digest' && o.userData.hiddenForDigestiveOverview) o.visible = true;
    });
    showSelected(null);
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
    // Hard-lock the model pivot and camera target to the viewport center.
    // Drag input may change rotation only; no translation or auto-motion.
    if (current) current.position.set(0, 0, 0);
    autoRotate = false;
    camera.position.set(0, 0, cameraDistance);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);
  loadModel('heart');
}
