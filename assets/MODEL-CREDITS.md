# Biology Master — 3D 模型來源與授權

本頁的解剖網格由第三方人體解剖圖譜提供，網站不將示意幾何體冒充真實器官模型。

## 1. 心臟與心臟血管（Human heart & cardiac vasculature）
- 資料集：NIH Human Reference Atlas（HRA），Visible Human Male v1.2。
- 圖譜入口：[NIH 3D Human Reference Atlas](https://3d.nih.gov/collections/hra)。
- 心臟模型：[VH_M_Heart.glb](https://github.com/hubmapconsortium/ccf-3d-reference-object-library/blob/main/VH_Male/v1.2/VH_M_Heart.glb)。
- 心臟血管模型：[VH_M_Blood_Vasculature_Heart.glb](https://github.com/hubmapconsortium/ccf-3d-reference-object-library/blob/main/VH_Male/v1.2/VH_M_Blood_Vasculature_Heart.glb)。
- 授權：CC BY 4.0。再散布或改作時，應依原始資料集要求標示來源及授權。
- 心臟網格包含分件的左右心房、左右心室、四個心臟瓣膜、心室中膈與乳突肌；血管網格補充冠狀血管及心臟周邊血管結構。網格名稱保留英文原名，介面提供中英對照。

## 2. 人類大腦皮質錐體神經元（Human cortical pyramidal neuron）
- 原始資料：H01 人類大腦皮質體積電子顯微鏡重建資料，Shapson-Coe et al., *Science* 384 (2024)，Lichtman Lab at Harvard 與 Connectomics at Google。
- 論文：[A petavoxel fragment of human cerebral cortex reconstructed at nanoscale resolution](https://doi.org/10.1126/science.adk4858)。
- 網站採用衍生模型：[pyramidal-neuron.glb](https://github.com/jessicaNono/anatomia/blob/main/public/assets/anatomy/cells/pyramidal-neuron.glb)。此版本合併 LOD 1 網格片段、將 nm 轉為 µm、置中、簡化並轉為 GLB；不是完整單一神經元全長重建。
- 授權：CC BY 4.0。

## 3. 人體消化系統（Digestive system）
- 原始圖譜：Z-Anatomy — The libre 3D atlas of anatomy。
- 原始專案：[Z-Anatomy / Models-of-human-anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy)。
- 網站採用檔案：[24-dec-human-anatomy-3D / digestive.glb](https://github.com/sheevu/24-dec-human-anatomy-3D/blob/main/public/assets/models/systems/digestive.glb)。
- 衍生模型採 CC BY-SA 4.0；BodyParts3D 基礎資料採 CC BY-SA 2.1 Japan。

## 技術與使用範圍
- 3D 檢視器：Three.js，MIT License。
- Draco 解碼器：Google Draco，Apache License 2.0。
- Meshopt 解碼器：meshoptimizer，MIT License。
- 模型從來源專案公開 GLB URL 載入，不複製進本網站儲存庫。
- 這些模型適合教育與解剖結構探索，不是醫療影像個案重建，不可用於臨床診斷。解剖模型不會自動呈現真實心肌收縮；生理週期說明與 3D 靜態解剖網格是不同層次的教學內容。
