
(function(){
 const $=id=>document.getElementById(id);
 const units=["生命科學與生物化學","細胞學與胞器","細胞膜與物質運輸","酵素、細胞呼吸與發酵","光合作用與植物能量轉換","細胞週期、分裂與生殖","遺傳學與孟德爾定律","分子生物學：DNA、RNA 與蛋白質","植物的生殖、發育與世代交替","基因表現調控與表觀遺傳","生物科技與基因工程","消化與營養吸收","呼吸與氣體交換","循環系統與血液","內分泌與體內恆定","排泄與滲透調節","神經系統與感覺","免疫系統與疾病防禦","生殖、發育與生命史","植物構造與運輸","植物生理與反應","演化與族群遺傳","生物多樣性與分類","生態學與環境","實驗設計與科學探究"];
 const unitMap=oldIndex=>oldIndex;
 const migrateIndexed=source=>{const result={};for(const [key,value] of Object.entries(source||{})){const n=Number(key);if(!Number.isInteger(n)||String(n)!==key){result[key]=value;continue;}const target=String(unitMap(n));if(result[target]===undefined)result[target]=value;else if(typeof value==="number")result[target]=Math.max(Number(result[target])||0,value);else if(value&&typeof value==="object")result[target]={correct:(Number(result[target].correct)||0)+(Number(value.correct)||0),attempts:(Number(result[target].attempts)||0)+(Number(value.attempts)||0),streak:Math.max(Number(result[target].streak)||0,Number(value.streak)||0)};}return result;};
 const cards=[
 ["Cell membrane","細胞膜","A selectively permeable boundary that regulates exchange between a cell and its environment."],
 ["Mitochondrion","粒線體","An organelle where most aerobic cellular respiration takes place."],
 ["Ribosome","核糖體","The cellular structure where proteins are synthesized."],
 ["Diffusion","擴散作用","The net movement of particles from higher to lower concentration."],
 ["Osmosis","滲透作用","The net movement of water across a selectively permeable membrane."],
 ["Enzyme","酵素","A biological catalyst that lowers activation energy."],
 ["ATP","腺苷三磷酸","The major energy-carrying molecule in cells."],
 ["Glycolysis","糖解作用","The pathway that splits glucose into pyruvate in the cytosol."],
 ["Photosynthesis","光合作用","The conversion of light energy into chemical energy stored in organic molecules."],
 ["Chloroplast","葉綠體","The organelle where photosynthesis occurs in plants and algae."],
 ["Meiosis","減數分裂","A cell division process that produces haploid cells."],
 ["Allele","等位基因","One of two or more alternative forms of a gene."],
 ["Genotype","基因型","The genetic makeup of an organism."],
 ["Phenotype","表現型","Observable characteristics produced by genotype and environment."],
 ["Transcription","轉錄","The synthesis of RNA using DNA as a template."],
 ["Translation","轉譯","The synthesis of a polypeptide based on an mRNA sequence."],
 ["Homeostasis","體內恆定","The maintenance of relatively stable internal conditions."],
 ["Antigen","抗原","A molecule recognized by components of the immune system."],
 ["Natural selection","天擇","Differential survival and reproduction associated with heritable variation."],
 ["Ecosystem","生態系","A community of organisms interacting with its physical environment."]

 ];
 // Expand spaced-repetition cards from the complete bilingual glossary.
 // Existing card indices remain unchanged, preserving every learner's saved review schedule.
 const knownCardTerms = new Set(cards.map(card => String(card[0] || "").trim().toLowerCase()));
 if (typeof glossary !== "undefined" && glossary && typeof glossary === "object") {
  for (const entries of Object.values(glossary)) {
   if (!Array.isArray(entries)) continue;
   for (const entry of entries) {
    if (!Array.isArray(entry) || entry.length < 3) continue;
    const key = String(entry[0] || "").trim().toLowerCase();
    if (!key || knownCardTerms.has(key)) continue;
    cards.push([String(entry[0]),String(entry[1] || ""),String(entry[2] || "")]);
    knownCardTerms.add(key);
   }
  }
 }
 const questions=[
 {unit:2,q:"A plant cell is placed in a hypertonic solution. What is the expected net movement of water?",opts:["Into the cell by osmosis","Out of the cell by osmosis","No net movement of water","Water moves only by active transport"],a:1,why:"高張溶液的溶質濃度較高，水的淨移動方向是由細胞內流向外界；植物細胞可能發生質壁分離。"},
 {unit:3,q:"What is the primary effect of an enzyme on a chemical reaction?",opts:["It increases the reaction's ΔG","It changes the equilibrium constant","It lowers the activation energy","It is consumed as a reactant"],a:2,why:"酵素提供活化能較低的反應途徑，不改變反應的 ΔG，也不改變平衡常數。"},
 {unit:4,q:"During the Calvin cycle, carbon dioxide is directly incorporated into which molecule?",opts:["RuBP","Oxygen","Glucose","ATP"],a:0,why:"Rubisco 催化 CO₂ 與 RuBP 結合，形成不穩定的六碳中間物，接著產生 3-PGA。"},
 {unit:5,q:"Crossing over normally occurs during which stage of meiosis?",opts:["Prophase I","Metaphase II","Anaphase II","Telophase I"],a:0,why:"減數分裂前期 I，同源染色體聯會形成四分體，非姐妹染色分體可發生互換。"},
 {unit:6,q:"In a test cross, an individual showing a dominant phenotype is crossed with which genotype?",opts:["Homozygous dominant","Heterozygous","Homozygous recessive","Any genotype"],a:2,why:"測交使用隱性純合個體；子代表現型比例可協助判斷待測個體的基因型。"},
 {unit:7,q:"Which enzyme synthesizes RNA during transcription?",opts:["DNA ligase","RNA polymerase","DNA helicase","Ribosome"],a:1,why:"RNA 聚合酶讀取 DNA 模板股，依互補配對原則合成 RNA。"},
 {unit:21,q:"Which statement best describes natural selection?",opts:["Individuals evolve because they need to","Acquired traits are always inherited","Heritable variants differ in reproductive success","All members of a population mutate in the same way"],a:2,why:"天擇作用於個體差異，但族群的遺傳組成會隨世代改變；具有可遺傳差異的個體，其繁殖成功率不同。"},
 {unit:8,q:"In flowering plants, which process produces haploid microspores?",opts:["Mitosis in the pollen grain","Meiosis in microspore mother cells","Fertilization in the ovule","Pollination on the stigma"],a:1,why:"小孢子母細胞（2n）經減數分裂形成單套小孢子（n）；小孢子再經有絲分裂形成花粉粒。"},
 {unit:9,q:"In the lac operon, what does allolactose do when lactose is available?",opts:["It strengthens repressor binding to the operator","It binds the repressor and reduces its ability to bind the operator","It destroys RNA polymerase","It stops translation of every gene"],a:1,why:"異乳糖與抑制蛋白結合，使抑制蛋白不易結合操縱區，乳糖操縱組的轉錄因此可以增加。"},
 {unit:24,q:"A student changes light intensity while measuring the rate of photosynthesis. What is light intensity in this experiment?",opts:["Dependent variable","Independent variable","Controlled result","Random error"],a:1,why:"研究者主動操縱的因素是自變因；測量到的光合作用速率則是應變因。"},
 {unit:10,q:"Which epigenetic change is commonly associated with reduced transcription at a gene promoter?",opts:["Increased DNA methylation","Removal of all histones","A change in the genetic code","Increased ribosome number"],a:0,why:"啟動子附近 DNA 甲基化常與轉錄抑制相關；表觀遺傳調控不必改變 DNA 核苷酸序列。"},
 {unit:11,q:"Which technique is commonly used to amplify a selected DNA region in vitro?",opts:["Gel electrophoresis","PCR","Western blotting","Cell fractionation"],a:1,why:"PCR 透過變性、引子黏合與延伸等循環，選擇性擴增目標 DNA 片段。"},
 {unit:12,q:"Which transporter helps absorb glucose together with sodium across the apical membrane of an intestinal epithelial cell?",opts:["GLUT5","SGLT1","Aquaporin","Na+/K+ channel"],a:1,why:"SGLT1 利用鈉離子電化學梯度共同運送葡萄糖或半乳糖，屬次級主動運輸。"},
 {unit:12,q:"Most long-chain dietary lipids leave intestinal epithelial cells packaged in which structure?",opts:["Glycogen granules","Chylomicrons","Hemoglobin","Starch vesicles"],a:1,why:"長鏈脂質在腸上皮細胞內重新組裝並包裝成乳糜微粒，主要進入絨毛乳糜管。"},
 {unit:13,q:"What drives oxygen diffusion from an alveolus into pulmonary capillary blood?",opts:["An oxygen partial-pressure gradient","Active transport by red blood cells","A sodium concentration gradient","Muscle contraction inside the alveolus"],a:0,why:"氧氣沿分壓梯度由肺泡擴散進入肺微血管血液，之後大多與血紅素結合。"},
 {unit:14,q:"Which chamber of the human heart pumps blood into the pulmonary artery?",opts:["Left atrium","Left ventricle","Right atrium","Right ventricle"],a:3,why:"右心室將缺氧血送入肺動脈，進入肺循環；肺動脈是以離開心臟來定義的動脈。"},
 {unit:15,q:"Which hormone lowers blood glucose by promoting cellular glucose uptake and storage?",opts:["Glucagon","Insulin","Adrenaline","Thyroxine"],a:1,why:"胰島素由胰臟 β 細胞分泌，促進特定組織攝取葡萄糖並促進肝醣合成等作用。"},
 {unit:16,q:"Where does blood filtration begin in a nephron?",opts:["Collecting duct","Glomerulus","Loop of Henle","Distal tubule"],a:1,why:"腎小球毛細血管將水與小分子濾入鮑氏囊，形成腎小球濾液。"},
 {unit:17,q:"During a typical neuronal action potential, rapid depolarization is primarily caused by which event?",opts:["K+ entering the cell","Na+ entering the cell","Cl− leaving the cell","Ca2+ leaving the cell"],a:1,why:"電壓閘控鈉離子通道開啟，Na⁺快速內流，使膜電位迅速去極化。"},
 {unit:18,q:"Which cells can differentiate into antibody-secreting plasma cells?",opts:["B lymphocytes","Red blood cells","Platelets","Neutrophils"],a:0,why:"活化的 B 淋巴球可分化為漿細胞，分泌具有抗原專一性的抗體。"},
 {unit:19,q:"In human fertilization, which event restores the diploid chromosome number?",opts:["Meiosis in the ovary","Fusion of haploid gamete nuclei","DNA replication in a sperm cell","Mitosis of the endometrium"],a:1,why:"精子與卵細胞的單套細胞核融合，形成二倍體合子，恢復雙套染色體數。"},
 {unit:20,q:"Which plant tissue primarily transports water and dissolved mineral ions from roots toward the shoot?",opts:["Phloem","Xylem","Epidermis","Cork"],a:1,why:"木質部主要運輸水與無機鹽，韌皮部則主要運輸蔗糖等有機養分。"},
 {unit:21,q:"Which process can change allele frequencies in a population through random sampling?",opts:["Genetic drift","Photosynthesis","Translation","Osmosis"],a:0,why:"基因漂變是等位基因頻率因隨機抽樣而改變，在小族群中特別明顯。"},
 {unit:22,q:"What is the main purpose of a phylogenetic tree?",opts:["To show evolutionary relationships among organisms","To measure energy transfer in food chains","To show the movement of water in plants","To compare blood pressure"],a:0,why:"系統發生樹以共同祖先與分支關係呈現生物的演化親緣，不是生態能量流或生理運輸圖。"},
 {unit:23,q:"Which ecological pyramid is always upright because energy is lost between trophic levels?",opts:["Pyramid of numbers","Pyramid of biomass","Pyramid of energy","All three in every ecosystem"],a:2,why:"能量在營養階層間傳遞時會以熱等形式散失，因此能量金字塔必定呈正立。"}
 ];
 // Unit 11 is Digestion & Nutrient Absorption in the course index.
 questions.forEach(q=>{if(q.unit===12)q.unit=11;else if(q.unit===11&&q.q.includes("PCR"))q.unit=10;});
 // Balanced high-school core practice: three additional, explanation-backed questions for every non-digestion unit.
 const coreExtensionQuestions=[
 {unit:0,q:"Which property of carbon makes it especially suitable as the backbone of biological molecules?",opts:["It forms four covalent bonds and can build diverse stable structures","It dissolves every substance in water","It always carries a full positive charge","It cannot form bonds with hydrogen"],a:0,why:"碳具有四價，可形成穩定的單鍵、雙鍵及環狀或長鏈骨架，是有機分子多樣性的基礎。"},
 {unit:0,q:"A reaction joins two monosaccharides and releases a water molecule. Which process is occurring?",opts:["Hydrolysis","Dehydration synthesis","Oxidative phosphorylation","Fermentation"],a:1,why:"脫水合成（縮合反應）移除水並形成共價鍵；水解則加入水使鍵斷裂。"},
 {unit:0,q:"A hypothesis is scientifically useful when it is:",opts:["Impossible to test","Supported by authority alone","Testable and capable of being falsified","Guaranteed to be correct"],a:2,why:"科學假說必須能由觀察或實驗檢驗，也必須存在可能推翻它的證據。"},
 {unit:1,q:"Which structure is present in both prokaryotic and eukaryotic cells?",opts:["A membrane-bound nucleus","Mitochondria","Ribosomes","A Golgi apparatus"],a:2,why:"原核與真核細胞都有核糖體；原核細胞沒有膜包圍的細胞核及典型膜性胞器。"},
 {unit:1,q:"A cell that synthesizes and exports large amounts of protein is expected to have abundant:",opts:["Rough endoplasmic reticulum and Golgi apparatus","Central vacuoles only","Cell walls and chloroplasts only","Peroxisomes but no ribosomes"],a:0,why:"粗糙內質網上的核糖體合成分泌或膜蛋白，高基氏體負責修飾、分類與包裝。"},
 {unit:1,q:"Which observation most strongly supports the endosymbiotic origin of mitochondria?",opts:["They contain circular DNA and bacterial-like ribosomes","They are surrounded by a single membrane","They are made only of cellulose","They form by spontaneous generation"],a:0,why:"粒線體具有環狀 DNA、類細菌核糖體及分裂方式等特徵，支持其源自古代內共生細菌。"},
 {unit:2,q:"In the fluid mosaic model, membrane fluidity is influenced by:",opts:["Temperature and lipid composition","The number of chromosomes","The cell's genetic code only","The amount of cellulose in the wall"],a:0,why:"溫度、脂肪酸飽和程度及膽固醇含量會影響磷脂雙層的流動性。"},
 {unit:2,q:"A red blood cell placed in an isotonic solution will generally:",opts:["Gain water continuously and burst","Lose all its water","Maintain approximately the same volume","Use ATP to pump water inward"],a:2,why:"等張環境中水分仍雙向移動，但淨移動量約為零，因此細胞體積大致維持。"},
 {unit:2,q:"The Na⁺/K⁺ ATPase directly moves:",opts:["Three Na⁺ out and two K⁺ in per ATP","Two Na⁺ out and three K⁺ in per ATP","Only water across the membrane","Glucose against its gradient without coupling"],a:0,why:"鈉鉀幫浦每水解一個 ATP，通常將 3 個 Na⁺送出、2 個 K⁺送入，屬初級主動運輸。"},
 {unit:3,q:"An enzyme speeds up a reaction mainly by:",opts:["Increasing the reaction's free-energy change","Lowering the activation-energy barrier","Changing the final equilibrium","Being permanently consumed"],a:1,why:"酵素降低活化能，使反應較快達到平衡；不改變反應 ΔG 或平衡常數。"},
 {unit:3,q:"In eukaryotic cells, glycolysis takes place in the:",opts:["Mitochondrial matrix","Cytosol","Inner mitochondrial membrane","Nucleus"],a:1,why:"糖解作用發生於細胞質基質；丙酮酸氧化與檸檬酸循環主要在粒線體基質進行。"},
 {unit:3,q:"In aerobic respiration, most ATP is produced by:",opts:["Glycolysis alone","Oxidative phosphorylation","Lactic acid fermentation","The Calvin cycle"],a:1,why:"電子傳遞鏈建立質子電化學梯度，ATP 合成酶利用此梯度進行氧化磷酸化。"},
 {unit:4,q:"During the light reactions of photosynthesis, the oxygen released originates from:",opts:["Carbon dioxide","Glucose","Water","Chlorophyll"],a:2,why:"光系統 II 的水分解複合體氧化水，釋放電子、質子與氧氣。"},
 {unit:4,q:"The Calvin cycle occurs primarily in the chloroplast:",opts:["Thylakoid lumen","Stroma","Outer membrane","Intermembrane space"],a:1,why:"碳反應（Calvin cycle）在葉綠體基質進行，利用 ATP 與 NADPH 固定 CO₂。"},
 {unit:4,q:"A major advantage of C₄ photosynthesis in hot, bright environments is that it:",opts:["Concentrates CO₂ near Rubisco and reduces photorespiration","Eliminates the need for ATP","Uses no water in any process","Takes place only at night"],a:0,why:"C₄ 植物先以 PEP carboxylase 固定 CO₂，再集中於維管束鞘細胞，降低光呼吸。"},
 {unit:5,q:"DNA replication occurs during which stage of the eukaryotic cell cycle?",opts:["G₁ phase","S phase","G₂ phase","M phase only"],a:1,why:"S 期進行 DNA 複製；複製後每條染色體由兩條姐妹染色分體構成。"},
 {unit:5,q:"During meiosis I, homologous chromosomes separate during:",opts:["Prophase I","Metaphase II","Anaphase I","Anaphase II"],a:2,why:"減數分裂第一次分裂的後期 I，同源染色體分離；姐妹染色分體通常在後期 II 分離。"},
 {unit:5,q:"Which pair of processes contributes directly to genetic variation among sexually produced offspring?",opts:["Crossing over and independent assortment","DNA replication and cytokinesis only","Mitosis and binary fission","Protein folding and transcription"],a:0,why:"互換與同源染色體的獨立分配會產生不同的染色體組合；受精也增加組合多樣性。"},
 {unit:6,q:"For a monohybrid cross Aa × Aa with complete dominance, the expected phenotype ratio is:",opts:["1:1","3:1","1:2:1","9:3:3:1"],a:1,why:"基因型比例為 1 AA：2 Aa：1 aa；完全顯性下表現型比例為 3 顯性：1 隱性。"},
 {unit:6,q:"In incomplete dominance, crossing two heterozygotes typically produces which phenotype ratio?",opts:["3:1","1:2:1","9:3:3:1","All dominant"],a:1,why:"不完全顯性下異型合子表現中間型，因此基因型與表現型比例皆為 1：2：1。"},
 {unit:6,q:"Two genes located close together on the same chromosome tend to:",opts:["Assort independently in every meiosis","Be inherited together more often than distant genes","Never undergo mutation","Always produce a 9:3:3:1 ratio"],a:1,why:"連鎖基因較常一起遺傳；兩基因距離越近，互換將其分開的機率通常越低。"},
 {unit:7,q:"The two strands of a DNA double helix are described as antiparallel because they:",opts:["Run in opposite 5′ to 3′ directions","Have identical sequences","Contain different kinds of sugars","Are both synthesized 3′ to 5′"],a:0,why:"DNA 雙股方向相反，一股為 5′→3′，另一股為 3′→5′。"},
 {unit:7,q:"A three-nucleotide sequence on mRNA that specifies an amino acid or stop signal is called a:",opts:["Promoter","Codon","Centromere","Anticodon on DNA"],a:1,why:"mRNA 上的三個核苷酸構成密碼子（codon），由核糖體讀取以決定胺基酸或終止。"},
 {unit:7,q:"Which event is part of eukaryotic pre-mRNA processing?",opts:["Addition of a 5′ cap and poly-A tail","Removal of all exons","Translation inside the nucleus","Conversion of uracil into thymine"],a:0,why:"真核 pre-mRNA 通常經 5′ 加帽、3′ 加 poly-A tail 及剪接移除內含子。"},
 {unit:8,q:"In flowering plants, a microspore develops into a:",opts:["Pollen grain","Seed coat","Embryo sac directly","Diploid sporophyte"],a:0,why:"小孢子經有絲分裂發育成花粉粒，形成雄配子體。"},
 {unit:8,q:"Double fertilization in angiosperms produces:",opts:["Two diploid embryos","A diploid zygote and usually triploid endosperm","A haploid seed coat and pollen","Two endosperms"],a:1,why:"一個精細胞與卵結合形成二倍體合子；另一個與中央細胞的兩個極核結合，通常形成三倍體胚乳。"},
 {unit:8,q:"The nutritive tissue that commonly supports a developing angiosperm embryo is the:",opts:["Endosperm","Xylem","Pollen wall","Stigma"],a:0,why:"被子植物胚乳通常由雙重受精中的第二次融合形成，為發育中的胚提供營養。"},
 {unit:9,q:"In the lac operon, lactose-derived allolactose increases transcription by:",opts:["Binding to the repressor and reducing its operator binding","Binding directly to DNA polymerase","Destroying the structural genes","Preventing RNA polymerase from binding"],a:0,why:"異乳糖作為誘導物與抑制蛋白結合，使其降低對操縱區的結合能力。"},
 {unit:9,q:"Histone acetylation is commonly associated with:",opts:["More accessible chromatin and increased transcriptional potential","Permanent deletion of genes","DNA base substitution","Immediate chromosome separation"],a:0,why:"組蛋白乙醯化通常減弱組蛋白與 DNA 的作用，使染色質較開放，較有利轉錄。"},
 {unit:9,q:"MicroRNAs commonly regulate gene expression by:",opts:["Binding target mRNA and reducing translation or promoting its degradation","Serving as DNA replication primers in all cells","Building the cell wall","Directly forming peptide bonds"],a:0,why:"miRNA 可透過 RISC 複合體辨識目標 mRNA，抑制翻譯或促進 mRNA 降解。"},
 {unit:10,q:"In PCR, the primers are needed because they:",opts:["Provide a starting 3′ end for DNA polymerase","Digest the DNA template","Translate DNA into protein","Separate DNA by size"],a:0,why:"DNA 聚合酶需要既有的 3′-OH 端延伸；引子決定目標片段的擴增邊界。"},
 {unit:10,q:"During standard agarose gel electrophoresis, DNA fragments move toward the positive electrode because DNA is:",opts:["Negatively charged due to its phosphate backbone","Positively charged due to its bases","Electrically neutral","Pulled by ATP synthase"],a:0,why:"DNA 磷酸骨架帶負電，在電場中朝正極移動；較短片段通常移動較快、較遠。"},
 {unit:10,q:"CRISPR-Cas9 genome editing uses guide RNA primarily to:",opts:["Direct Cas9 to a complementary target DNA sequence","Supply amino acids to ribosomes","Join Okazaki fragments","Create ATP from light"],a:0,why:"guide RNA 透過互補配對導引 Cas9 至目標 DNA，Cas9 在適當 PAM 條件下切割 DNA。"},
 {unit:12,q:"The net diffusion of oxygen from an alveolus into pulmonary blood is driven mainly by:",opts:["An oxygen partial-pressure gradient","A glucose concentration gradient","Active pumping by alveolar cells","A sodium-potassium pump"],a:0,why:"肺泡氧分壓通常高於流入肺毛細血管的血液，因此氧沿分壓梯度擴散入血。"},
 {unit:12,q:"The Bohr effect describes how increased CO₂ or H⁺ generally:",opts:["Decreases hemoglobin's affinity for oxygen","Increases hemoglobin's affinity for oxygen in all tissues","Destroys hemoglobin","Stops carbon dioxide transport"],a:0,why:"CO₂ 增加、pH 降低會使血紅素氧解離曲線右移，有利於活動組織釋氧。"},
 {unit:12,q:"Most carbon dioxide in human blood is transported as:",opts:["Bicarbonate ions in plasma","Gas bubbles in red cells","Carbon monoxide","Glucose-bound CO₂"],a:0,why:"多數 CO₂ 在紅血球內經碳酸酐酶轉成碳酸氫根，之後以 HCO₃⁻ 形式在血漿運輸。"},
 {unit:13,q:"Which statement correctly defines an artery?",opts:["A vessel that carries blood away from the heart","A vessel that always carries oxygenated blood","A vessel with valves at every branch","A vessel that carries blood toward the heart"],a:0,why:"動脈依血流方向定義為離開心臟的血管；肺動脈就是攜帶缺氧血的例子。"},
 {unit:13,q:"The atrioventricular node is important because it:",opts:["Delays conduction before ventricular activation","Produces red blood cells","Closes the aortic valve directly","Oxygenates blood in the atrium"],a:0,why:"房室結造成短暫傳導延遲，使心房先完成收縮，再由心室收縮。"},
 {unit:13,q:"Capillaries are especially suited for exchange because they:",opts:["Have thin walls and a large total surface area","Have the thickest smooth-muscle layer","Contain valves that prevent all backflow","Carry blood at the highest pressure"],a:0,why:"微血管壁薄、總表面積大且血流較慢，有利氣體、養分與代謝物交換。"},
 {unit:14,q:"A steroid hormone typically affects a target cell by:",opts:["Binding an intracellular receptor that can regulate gene expression","Binding only to ribosomes outside the cell","Passing through the kidney without interaction","Directly digesting membrane phospholipids"],a:0,why:"類固醇具脂溶性，常穿越細胞膜並與細胞內受器結合，調節基因轉錄。"},
 {unit:14,q:"Negative feedback in endocrine regulation generally:",opts:["Opposes the initial change and helps restore a regulated variable","Amplifies a change without limit","Prevents all hormone secretion","Works only during embryonic development"],a:0,why:"負回饋使調節結果降低原始刺激，例如血糖升高促進胰島素分泌，血糖下降後刺激減弱。"},
 {unit:14,q:"When blood glucose falls, which hormonal response helps raise it?",opts:["Increased glucagon secretion","Increased insulin secretion only","Reduced hepatic glucose output","Increased calcitonin secretion"],a:0,why:"低血糖促進胰臟 α 細胞分泌升糖素，促進肝醣分解及糖質新生。"},
 {unit:15,q:"Blood filtration in a nephron begins across the:",opts:["Glomerular filtration barrier","Collecting duct epithelium","Loop of Henle descending limb only","Ureter wall"],a:0,why:"腎小球濾過屏障讓水與小分子進入鮑氏囊，血球及大部分血漿蛋白留在血液中。"},
 {unit:15,q:"Antidiuretic hormone (ADH) increases water reabsorption mainly by:",opts:["Increasing aquaporin insertion in collecting-duct cells","Blocking all sodium transport in the proximal tubule","Breaking down urea in the bladder","Stopping glomerular filtration completely"],a:0,why:"ADH 作用於集合管主細胞，促進 aquaporin-2 水通道插入頂端膜，增加水再吸收。"},
 {unit:15,q:"The countercurrent multiplier in the loop of Henle helps establish:",opts:["A hyperosmotic medullary gradient","A high oxygen gradient in alveoli","A glucose gradient in the stomach","A calcium gradient in bones"],a:0,why:"亨利氏環逆流倍增機制建立腎髓質高滲透壓梯度，利於集合管在 ADH 作用下回收水。"},
 {unit:16,q:"The resting membrane potential of a typical neuron is influenced strongly by:",opts:["Selective ion permeability, especially K⁺ leak conductance","Equal permeability to every ion","The absence of ion gradients","DNA replication in the axon"],a:0,why:"靜止膜對 K⁺ 通透性通常較高，K⁺ 漏出及細胞內外離子梯度共同形成膜電位。"},
 {unit:16,q:"An action potential is initiated when membrane depolarization reaches:",opts:["Threshold, opening voltage-gated Na⁺ channels","The equilibrium potential of glucose","A point where all channels close permanently","The end of DNA replication"],a:0,why:"達到閾值後大量電壓閘控 Na⁺ 通道開啟，正回饋造成快速去極化。"},
 {unit:16,q:"At a typical chemical synapse, neurotransmitter is released from the presynaptic terminal when:",opts:["Voltage-gated Ca²⁺ channels open and Ca²⁺ enters","DNA polymerase binds the synapse","Potassium is removed from the nucleus","The postsynaptic cell divides"],a:0,why:"動作電位抵達突觸前端使電壓閘控 Ca²⁺ 通道開啟，Ca²⁺ 促進突觸小泡胞吐。"},
 {unit:17,q:"Which feature distinguishes adaptive immunity from innate immunity?",opts:["Antigen-specific receptors and immunological memory","Immediate identical response to every pathogen","Absence of lymphocytes","No interaction with antigens"],a:0,why:"後天免疫具有抗原專一性及記憶；先天免疫反應較快速且辨識模式較廣泛。"},
 {unit:17,q:"MHC class I molecules typically present peptides to:",opts:["CD8⁺ cytotoxic T cells","Red blood cells","Platelets","Mature erythrocytes only"],a:0,why:"MHC I 常呈現細胞內來源胜肽，供 CD8⁺ T 細胞辨識。"},
 {unit:17,q:"Plasma cells are differentiated B cells specialized for:",opts:["Secreting antibodies","Engulfing every pathogen by phagocytosis","Producing hemoglobin","Forming epithelial tight junctions"],a:0,why:"活化的 B 細胞可分化為漿細胞，大量分泌特異性抗體。"},
 {unit:18,q:"Fertilization in humans normally occurs in the:",opts:["Oviduct, commonly the ampulla","Uterine cervix","Vagina","Endometrium after implantation"],a:0,why:"人類受精通常發生於輸卵管壺腹部附近；受精卵之後向子宮移動。"},
 {unit:18,q:"Early embryonic cleavage is characterized by:",opts:["Rapid mitotic divisions without substantial overall growth","Meiosis that halves chromosome number at each division","Formation of adult organs immediately","A large increase in embryo size after every division"],a:0,why:"卵裂是合子連續有絲分裂，細胞數增加而胚胎總體積變化不大，單個細胞逐漸變小。"},
 {unit:18,q:"Gastrulation is important because it:",opts:["Establishes the primary germ layers","Produces mature gametes","Completes all organ function","Forms the placenta before fertilization"],a:0,why:"原腸胚形成建立外、中、內胚層，為後續器官發生提供不同細胞來源。"},
 {unit:19,q:"Water and dissolved mineral ions are transported mainly through:",opts:["Xylem","Phloem","Cork","Sieve plates only"],a:0,why:"木質部主要負責水與無機鹽向上運輸；韌皮部主要運送蔗糖等有機物。"},
 {unit:19,q:"The Casparian strip in the root endodermis helps:",opts:["Control apoplastic movement into the stele","Produce pollen grains","Transport sugars through sieve tubes","Open stomata in leaves"],a:0,why:"內皮層凱氏帶含疏水性物質，阻斷細胞壁間隙途徑，迫使水與溶質通過細胞膜選擇性進入中柱。"},
 {unit:19,q:"Guard cells regulate stomatal aperture primarily by changing their:",opts:["Turgor pressure","Chromosome number","Cell-wall lignin content only","Mitochondrial DNA sequence"],a:0,why:"保衛細胞吸收或釋放離子與水分，膨壓改變使氣孔開閉。"},
 {unit:20,q:"Auxin commonly promotes cell elongation in shoots by:",opts:["Stimulating wall loosening and expansion","Breaking down all cellulose","Preventing proton transport","Converting xylem into phloem"],a:0,why:"生長素可促進質子幫浦活性，使細胞壁酸化並活化擴張相關蛋白，促進細胞伸長。"},
 {unit:20,q:"Phytochrome is a plant photoreceptor that is especially important in detecting:",opts:["Red and far-red light","Sound waves","Soil nitrate only","Gravity without light"],a:0,why:"光敏素有 Pr 與 Pfr 兩種可互轉型態，吸收紅光與遠紅光，參與萌芽及光週期反應。"},
 {unit:20,q:"A short-day plant generally flowers when it experiences:",opts:["A sufficiently long, uninterrupted night","A long day regardless of night length","No dark period","Only blue light at noon"],a:0,why:"短日植物通常是長夜植物，連續黑暗期長度達到臨界值才容易誘導開花。"},
 {unit:21,q:"Under Hardy–Weinberg equilibrium, the genotype frequencies for two alleles are represented by:",opts:["p² + 2pq + q² = 1","p + q = 2","p² + q² = 2pq","2p + 2q = 0"],a:0,why:"雙等位基因族群在符合假設時，基因型頻率為 p²、2pq、q²，且 p+q=1。"},
 {unit:21,q:"Genetic drift is expected to have the strongest effect in:",opts:["Small populations","Infinitely large populations","Populations with no reproduction","Every population equally"],a:0,why:"小族群的隨機抽樣誤差較大，因此基因漂變更容易造成等位基因頻率大幅改變。"},
 {unit:21,q:"Natural selection changes a population over generations when:",opts:["Heritable variation is associated with differences in reproductive success","Individuals change their genes because they need to","All mutations are beneficial","Acquired traits are always inherited"],a:0,why:"天擇需要可遺傳變異與繁殖成功差異，族群的等位基因頻率才可能隨世代改變。"},
 {unit:22,q:"A shared derived character used to infer a clade is called a:",opts:["Synapomorphy","Analogous trait","Vestigial organ only","Random mutation rate"],a:0,why:"共有衍徵（synapomorphy）是某演化支成員共享、源自共同祖先的衍生特徵。"},
 {unit:22,q:"Fungi obtain nutrients primarily by:",opts:["External digestion followed by absorption","Photosynthesis using chlorophyll a","Ingesting food into a stomach","Fixing nitrogen in every species"],a:0,why:"真菌分泌胞外酵素分解有機物，再吸收小分子養分；多數真菌不行光合作用。"},
 {unit:22,q:"The three-domain system recognizes:",opts:["Bacteria, Archaea, and Eukarya","Plants, animals, and fungi","Producers, consumers, and decomposers","Prokaryotes, viruses, and prions"],a:0,why:"三域系統依分子與細胞特徵區分細菌域、古菌域與真核生物域。"},
 {unit:23,q:"Gross primary productivity (GPP) is:",opts:["The total rate at which producers fix energy or carbon","The energy remaining after all consumer respiration","The rate of decomposition only","The biomass of top predators"],a:0,why:"總初級生產量是生產者透過光合作用固定的總能量或碳；扣除自養呼吸後為淨初級生產量。"},
 {unit:23,q:"The ecological carrying capacity of an environment refers to:",opts:["The population size it can sustain over time under given conditions","The maximum body size of a predator","The number of species on Earth","The total energy in sunlight"],a:0,why:"環境容納量 K 是在特定資源與條件下，環境長期可支持的族群規模。"},
 {unit:23,q:"Why is the 10% energy-transfer rule only an approximate guideline?",opts:["Transfer efficiency varies among ecosystems and trophic levels","Exactly 10% always transfers in every food chain","Energy is created by consumers","All organisms have identical metabolism"],a:0,why:"營養階層間能量傳遞效率受食物品質、同化率及呼吸耗能等影響，10% 只是粗略概念。"},
 {unit:24,q:"In an experiment testing how light intensity affects photosynthesis, which variable should be measured as the response?",opts:["Rate of photosynthesis","Light intensity selected by the researcher","Plant species if held constant","The room number"],a:0,why:"光強度是自變因；光合作用速率是依變因；植物種類、溫度與 CO₂ 等應盡量控制。"},
 {unit:24,q:"Why are biological experiments commonly repeated with multiple independent samples?",opts:["To estimate variability and improve confidence in the pattern","To guarantee the hypothesis is correct","To remove the need for a control group","To make every result identical"],a:0,why:"重複與足夠樣本可估計自然變異、降低偶然誤差並提升推論可靠度，但不保證假說成立。"},
 {unit:24,q:"A strong correlation between two variables is sufficient to prove that one causes the other.",opts:["True in every observational study","False; confounding variables and reverse causation are possible","True only when the sample is small","False because correlation can never be measured"],a:1,why:"相關不等於因果；可能存在混雜變因、反向因果或共同原因，需適當研究設計支持因果推論。"},
 {unit:0,q:"Why does water resist rapid temperature change?",opts:["Hydrogen bonds absorb or release substantial heat as they change","Water has no intermolecular attractions","Water is nonpolar","Water cannot evaporate"],a:0,why:"水分子間氫鍵使水具有高比熱，吸收或釋放較多熱量時溫度才會明顯改變。"},
 {unit:1,q:"Which organelle modifies, sorts, and packages many proteins for secretion?",opts:["Golgi apparatus","Nucleolus","Centrosome","Peroxisome"],a:0,why:"高基氏體接收內質網運來的蛋白質，進行修飾、分類與包裝，送往不同目的地。"},
 {unit:12,q:"During quiet inspiration in humans, the diaphragm:",opts:["Contracts and moves downward, increasing thoracic volume","Relaxes and moves upward, decreasing thoracic volume","Closes the trachea","Directly pumps oxygen into blood"],a:0,why:"吸氣時橫膈收縮下降，胸腔容積增加、肺內壓下降，空氣因此流入肺部。"}
 ];
 if(coreExtensionQuestions.length!==75||coreExtensionQuestions.some(q=>!Number.isInteger(q.unit)||q.unit<0||q.unit>24||q.opts.length!==4||q.a<0||q.a>3||!q.why))throw new Error("High-school core question bank validation failed");
 questions.push(...coreExtensionQuestions);
 const digestionBank=[["口腔中開始分解澱粉的酵素是哪一種？",["胃蛋白酶","唾液澱粉酶","胰脂肪酶","乳糖酶"],1,"唾液澱粉酶水解澱粉中的部分 α-1,4 糖苷鍵。"],["胃蛋白酶主要分解哪一類有機物？",["蛋白質","三酸甘油酯","核酸","纖維素"],0,"胃蛋白酶是蛋白酶，切割蛋白質中的胜肽鍵。"],["胃酸的主要功能不包括何者？",["提供胃蛋白酶適合的酸性環境","協助蛋白質變性","直接將蛋白質完全分解成胺基酸","抑制部分微生物"],2,"胃酸不會單獨將蛋白質完全水解成胺基酸。"],["胃蛋白酶原主要由哪種細胞分泌？",["壁細胞","主細胞","G 細胞","杯狀細胞"],1,"胃主細胞分泌 pepsinogen，胃酸促進其活化。"],["胃壁細胞主要分泌什麼？",["胃蛋白酶與黏液","鹽酸與內在因子","膽汁與碳酸氫根","胰澱粉酶"],1,"壁細胞分泌 HCl 與 intrinsic factor。"],["胃黏液與碳酸氫根的主要作用為何？",["促進澱粉分解","保護胃黏膜","乳化脂肪","吸收葡萄糖"],1,"黏液與 HCO3− 形成胃黏膜保護屏障。"],["胃的主要機械性消化方式為何？",["蠕動與攪拌","絨毛擺動","肺泡擴張","腎小球過濾"],0,"胃肌層收縮攪拌食物與胃液形成食糜。"],["胃排空進入小腸的出口由何者調節？",["賁門括約肌","幽門括約肌","肛門括約肌","Oddi 括約肌"],1,"幽門括約肌調節胃內容物進入十二指腸。"],["酸性食糜進入十二指腸後主要由何者中和？",["胰液中的碳酸氫根","胃蛋白酶","膽固醇","血紅素"],0,"胰管細胞分泌 HCO3− 中和胃酸。"],["胰臟消化酵素主要由哪類細胞製造？",["胰島 α 細胞","胰島 β 細胞","腺泡細胞","紅血球"],2,"胰腺腺泡細胞製造多種消化酵素。"],["胰澱粉酶主要作用於何處？",["胃腔","十二指腸與小腸腔","食道","大腸"],1,"胰液進入十二指腸，胰澱粉酶在小腸腔作用。"],["胰脂肪酶主要水解何者？",["DNA","三酸甘油酯","肝醣","乳糖"],1,"胰脂肪酶主要產生 2-單酸甘油酯與游離脂肪酸。"],["胰蛋白酶原通常在哪裡被活化？",["胃腔","小腸刷狀緣附近及腸腔","肝細胞內","口腔"],1,"Enteropeptidase 啟動 trypsinogen 活化。"],["腸激酶的功能為何？",["活化胰蛋白酶原","分解乳糖","製造膽汁","吸收脂肪酸"],0,"Enteropeptidase 啟動 trypsinogen，trypsin 再活化其他胰酶原。"],["胰臟以酶原分泌蛋白酶的好處為何？",["增加胃酸","降低胰臟自我消化風險","阻止蛋白質消化","促進葡萄糖吸收"],1,"未活化酶原可降低胰臟內提前消化的風險。"],["膽汁由何器官製造？",["膽囊","肝臟","胰臟","胃"],1,"肝細胞製造膽汁，膽囊儲存及濃縮。"],["膽囊的主要功能為何？",["製造膽鹽","儲存並濃縮膽汁","分泌胃蛋白酶","吸收胺基酸"],1,"膽囊儲存、濃縮肝臟製造的膽汁。"],["膽鹽在脂肪消化中的主要角色為何？",["催化胜肽鍵水解","乳化脂肪並協助形成微膠粒","把脂肪變葡萄糖","分解纖維素"],1,"膽鹽不是酵素，協助脂滴分散及微膠粒形成。"],["膽汁是否含有主要水解三酸甘油酯的脂肪酶？",["有，膽汁是脂肪酶來源","沒有，脂肪酶主要由胰臟分泌","有，來自胃壁細胞","有，來自紅血球"],1,"胰脂肪酶催化三酸甘油酯水解，膽鹽負責乳化。"],["膽鹽大部分在哪裡回收？",["十二指腸","末端迴腸","胃","食道"],1,"膽鹽主要在 terminal ileum 回收，經肝門循環回肝。"],["小腸環狀皺襞、絨毛與微絨毛主要增加什麼？",["食物酸度","吸收表面積","腸腔壓力","胃排空速度"],1,"這些構造大幅增加小腸吸收表面積。"],["小腸絨毛內具有哪兩類重要運輸構造？",["肺泡與支氣管","微血管與乳糜管","腎小管與腎盂","神經節與肌腱"],1,"微血管吸收水溶性養分；乳糜管吸收乳糜微粒。"],["葡萄糖進入小腸上皮細胞頂端膜主要依賴何者？",["GLUT5","SGLT1","Na+/K+ channel","Aquaporin"],1,"SGLT1 利用鈉離子梯度共同運送葡萄糖或半乳糖。"],["果糖主要透過哪個蛋白進入小腸上皮？",["GLUT5","SGLT1","PepT1","CFTR"],0,"果糖主要經 GLUT5 進入腸上皮細胞。"],["葡萄糖離開腸上皮細胞進入組織液常涉及何者？",["GLUT2","GLUT5","Pepsin","Trypsin"],0,"GLUT2 常參與單醣由基底外側輸出。"],["SGLT1 對葡萄糖吸收的能量來源為何？",["直接水解葡萄糖","鈉離子電化學梯度","脂肪酸氧化","光能"],1,"SGLT1 是次級主動運輸，利用 Na+ 梯度。"],["Na+/K+ ATPase 在葡萄糖吸收時扮演何種角色？",["直接運送葡萄糖","維持低細胞內鈉濃度以驅動 SGLT1","分解澱粉","合成膽鹽"],1,"鈉鉀幫浦維持鈉離子梯度，間接驅動葡萄糖共同運輸。"],["葡萄糖與半乳糖在小腸頂端膜常使用何種方式吸收？",["與 Na+ 共運輸","單純擴散","吞噬作用","經乳糜管"],0,"葡萄糖與半乳糖主要由 SGLT1 與 Na+ 共運輸。"],["胺基酸主要經何種方式進入小腸上皮？",["多種載體媒介運輸","只靠簡單擴散","由乳糜管吸收","由胃壁細胞吞噬"],0,"不同胺基酸使用不同載體系統，部分與 Na+ 共運輸。"],["二胜肽與三胜肽透過何種蛋白進入腸上皮？",["GLUT2","PepT1","SGLT1","CFTR"],1,"PepT1 是 H+ 依賴型胜肽轉運蛋白。"],["進入腸上皮的二胜肽與三胜肽通常如何處理？",["直接進乳糜管","在細胞內被肽酶分解","轉成膽鹽","排回腸腔"],1,"細胞內肽酶將多數小胜肽水解成胺基酸。"],["長鏈脂肪酸與單酸甘油酯進入腸上皮前由何者協助運送至刷狀緣？",["混合微膠粒","血紅素","胃蛋白酶原","肝醣顆粒"],0,"膽鹽形成的微膠粒攜帶脂質消化產物接近刷狀緣。"],["長鏈脂質進入腸上皮後主要在哪裡重新合成三酸甘油酯？",["平滑內質網相關區域","細胞核","溶體腔","腸腔"],0,"長鏈脂肪酸與單酸甘油酯在腸上皮內重新酯化。"],["乳糜微粒主要由哪些成分組成？",["三酸甘油酯、膽固醇酯、磷脂與載脂蛋白","只有葡萄糖","只有胺基酸","DNA 與核糖體"],0,"乳糜微粒是運送膳食脂質的脂蛋白顆粒。"],["乳糜微粒離開小腸絨毛後通常先進入何處？",["微血管","乳糜管","肝門靜脈","胃腔"],1,"乳糜微粒主要進入絨毛中央乳糜管。"],["乳糜微粒經淋巴回流後通常透過何者進入血液？",["胸導管與左靜脈角附近","肝門靜脈直接入肝","肺泡","腎小球"],0,"腸淋巴經胸導管匯入左側靜脈角附近。"],["短鏈脂肪酸較常直接進入何處？",["門脈血液","乳糜管形成乳糜微粒","膽囊","胃腔"],0,"短鏈及部分中鏈脂肪酸較容易進入絨毛微血管。"],["水溶性維生素吸收後多數先進入何處？",["絨毛微血管與門脈","乳糜管","膽囊","胃腔"],0,"多數水溶性維生素進入微血管與門脈。"],["脂溶性維生素 A、D、E、K 的吸收通常依賴什麼？",["膽鹽與脂質吸收途徑","胃蛋白酶","血紅素","腎小球"],0,"脂溶性維生素通常隨脂質形成微膠粒並包裝進乳糜微粒。"],["維生素 B12 的吸收需要哪種胃分泌物？",["內在因子","胃蛋白酶","膽鹽","胰高血糖素"],0,"B12 與內在因子結合後主要在末端迴腸吸收。"],["B12－內在因子複合物主要在哪裡吸收？",["十二指腸","末端迴腸","胃底","結腸"],1,"B12 與 intrinsic factor 在 terminal ileum 受體介導吸收。"],["缺乏內在因子最直接影響何種營養素吸收？",["維生素 B12","維生素 C","葡萄糖","鈣"],0,"內在因子不足會造成 B12 吸收障礙。"],["乳糖酶的作用為何？",["乳糖分解成葡萄糖與半乳糖","澱粉分解成麥芽糖","蛋白質分解成胜肽","乳化脂肪"],0,"乳糖酶水解乳糖，產生葡萄糖與半乳糖。"],["蔗糖酶水解蔗糖後產生什麼？",["葡萄糖與果糖","葡萄糖與半乳糖","兩個葡萄糖","甘油與脂肪酸"],0,"蔗糖由葡萄糖與果糖組成。"],["麥芽糖酶的主要產物為何？",["兩個葡萄糖","葡萄糖與果糖","葡萄糖與半乳糖","胺基酸"],0,"麥芽糖由兩個葡萄糖構成。"],["澱粉消化最後形成可直接吸收的主要單醣為何？",["葡萄糖","澱粉","肝醣","纖維素"],0,"澱粉經澱粉酶與刷狀緣酵素分解為葡萄糖。"],["人體缺乏纖維素酶時，膳食纖維仍有何效益？",["促進腸道蠕動並支持菌相","完全分解成葡萄糖","合成胰島素","提高胃酸"],0,"纖維可增加糞便體積並被部分腸菌發酵。"],["人體小腸主要吸收營養素的部位為何？",["小腸","食道","胃","直腸"],0,"小腸是大多數消化產物吸收的主要場所。"],["大腸最重要的吸收功能之一為何？",["吸收水與電解質","吸收大部分胺基酸","分泌胰澱粉酶","製造膽汁"],0,"大腸回收水分與電解質。"],["大腸菌群發酵纖維可產生什麼？",["短鏈脂肪酸","胃蛋白酶","膽鹽","血紅素"],0,"腸菌可產生 acetate、propionate、butyrate 等短鏈脂肪酸。"],["小腸上皮細胞表面的微絨毛集合形成何種構造？",["刷狀緣","肺泡膜","腎小球","胃皺襞"],0,"微絨毛增加頂端膜面積，形成刷狀緣。"],["小腸絨毛內微血管主要吸收哪類物質？",["單醣與胺基酸等水溶性養分","完整乳糜微粒","未消化澱粉","整個脂滴"],0,"單醣與胺基酸進入絨毛微血管。"],["乳糜管是何種構造？",["淋巴微管","動脈","腺體","消化酵素"],0,"乳糜管位於絨毛中央，是淋巴微血管。"],["肝門靜脈主要將小腸吸收的何類物質送往肝臟？",["單醣與胺基酸等水溶性養分","大部分乳糜微粒","氧氣","膽汁"],0,"門脈血液將腸道吸收的水溶性養分先送往肝臟。"],["肝臟在營養吸收後的重要功能為何？",["代謝、儲存及調節養分","製造胃蛋白酶","吸收乳糜微粒於胃","分泌唾液"],0,"肝臟調節血糖、處理胺基酸並合成血漿蛋白。"],["進食後膽囊收縮主要受哪種荷爾蒙促進？",["CCK","Secretin","Gastrin","Melatonin"],0,"CCK 促進膽囊收縮及胰臟腺泡細胞分泌酵素。"],["酸性食糜進入十二指腸促進哪種荷爾蒙分泌？",["Secretin","CCK","Insulin","Thyroxine"],0,"S 細胞受酸刺激後分泌 secretin。"],["CCK 主要由小腸哪種細胞分泌？",["I cells","S cells","G cells","Chief cells"],0,"I 細胞位於十二指腸與空腸。"],["Secretin 主要由哪種細胞分泌？",["S cells","I cells","G cells","Parietal cells"],0,"S 細胞主要位於十二指腸。"],["Gastrin 主要由哪種細胞分泌？",["胃竇 G cells","十二指腸 S cells","小腸 I cells","胰島 β cells"],0,"G 細胞主要位於胃竇。"],["胃泌素的主要效果之一為何？",["促進胃酸分泌","促進胰液 HCO3− 為主","促進膽囊排空","吸收葡萄糖"],0,"Gastrin 促進胃酸分泌與胃活動。"],["Secretin 的主要作用為何？",["促進胰液與膽管液的 HCO3− 分泌","促進胃酸大量分泌","水解蛋白質","形成乳糜微粒"],0,"Secretin 促進碳酸氫根分泌以中和酸。"],["CCK 對胃排空通常有何影響？",["減慢胃排空","停止所有活動","大幅加速胃排空","完全不影響"],0,"CCK 協調小腸處理能力並減慢胃排空。"],["GIP 與 GLP-1 的共同作用之一為何？",["葡萄糖依賴性促進胰島素分泌","分解澱粉","製造膽汁","抑制所有吸收"],0,"GIP 與 GLP-1 是腸泌素，可增強進食後胰島素反應。"],["食物蛋白質在胃內變性主要與何者有關？",["胃酸","膽鹽","胰島素","維生素 K"],0,"胃酸使蛋白質構形改變，利於蛋白酶作用。"],["胃黏膜不被胃酸立即破壞的原因為何？",["黏液、碳酸氫根與緊密連結等保護","胃壁沒有細胞","胃酸不接觸胃壁","胃內沒有蛋白質"],0,"胃黏膜屏障含黏液、HCO3−、緊密連結及良好血流。"],["胃酸的主要離子為何？",["H+ 與 Cl−","Na+ 與 K+","Ca2+ 與 PO43−","Fe2+ 與 I−"],0,"壁細胞分泌氫離子與氯離子形成鹽酸。"],["食道將食物推向胃的運動為何？",["蠕動","擴散","滲透","過濾"],0,"食道肌肉協調收縮形成蠕動波。"],["吞嚥時防止食物進入氣管的重要構造為何？",["會厭","幽門","絨毛","膽囊"],0,"會厭協助遮蓋喉入口，降低食物進入呼吸道風險。"],["食團與食糜的差異為何？",["食團為咀嚼後食物；食糜為胃攪拌後半流體","兩者相同","食糜只在口腔","食團由小腸吸收後形成"],0,"食團經吞嚥進胃，與胃液混合後形成食糜。"],["機械性消化與化學性消化的差異為何？",["前者改變大小與混合；後者水解化學鍵","前者只靠酵素","兩者只在胃","機械性消化直接產生葡萄糖"],0,"咀嚼、攪拌屬機械性；酵素水解屬化學性消化。"],["小腸分節運動的主要作用為何？",["混合食糜並增加與黏膜接觸","快速排出體外","製造膽汁","送氧入血"],0,"分節運動混合腸內容物，增加接觸吸收表面。"],["小腸蠕動的主要作用為何？",["推進腸內容物","乳化脂肪","分泌胰島素","合成 B12"],0,"蠕動使腸內容物向遠端移動。"],["膽汁排入小腸的部位為何？",["十二指腸","空腸末端","結腸","食道"],0,"膽汁經膽管系統排入十二指腸。"],["胰液中碳酸氫根的主要功能為何？",["中和胃酸","分解脂肪","分解 DNA","促進攜氧"],0,"HCO3− 提升十二指腸 pH，保護黏膜並利於酵素作用。"],["胰液中核酸酶的作用對象為何？",["DNA 與 RNA","三酸甘油酯","乳糖","膠原蛋白"],0,"DNase 與 RNase 分解食物中的核酸。"],["核酸消化後可形成哪些成分？",["含氮鹼基、戊糖與磷酸等","甘油與脂肪酸","葡萄糖與果糖","胜肽與胺基酸"],0,"核酸經酵素處理形成核苷酸及更小可吸收成分。"],["胃內脂肪消化相較小腸通常如何？",["較有限，小腸胰脂肪酶更重要","胃是唯一場所","胃完全沒有任何脂肪酵素","胃將脂肪變澱粉"],0,"胃脂肪酶參與部分消化，但主要膳食脂肪消化在小腸。"],["乳化作用對脂肪消化的幫助為何？",["增加脂肪與脂肪酶接觸面積","直接切斷所有酯鍵","把脂肪變胺基酸","降低腸道表面積"],0,"膽鹽使大脂滴分散成小脂滴，增加酵素作用界面。"],["膽鹽與微膠粒的關係何者正確？",["膽鹽參與形成微膠粒以攜帶脂質產物","微膠粒是蛋白酵素","微膠粒只吸收葡萄糖","膽鹽是胰臟酵素"],0,"混合微膠粒由膽鹽與脂質消化產物等組成。"],["胰脂肪酶作用後主要產物為何？",["2-單酸甘油酯與游離脂肪酸","葡萄糖與果糖","胺基酸與氨","核苷酸與磷酸"],0,"胰脂肪酶主要水解三酸甘油酯 sn-1 與 sn-3 位置。"],["長鏈脂質在腸上皮包裝後主要以何種形式輸出？",["乳糜微粒","游離澱粉","血紅素","胃蛋白酶"],0,"長鏈脂質重新合成三酸甘油酯並包裝成乳糜微粒。"],["小腸吸收的葡萄糖通常先經哪個系統到肝臟？",["肝門靜脈系統","肺動脈","冠狀動脈","腎門靜脈"],0,"葡萄糖由絨毛微血管進入門脈，先運往肝臟。"],["長鏈脂質為何不主要先經肝門靜脈？",["多先包裝成乳糜微粒進入淋巴","脂肪不能離開腸細胞","脂肪全變葡萄糖","門脈沒有血液"],0,"乳糜微粒體積較大，先進入乳糜管與淋巴系統。"],["肝臟製造的膽汁主要儲存在何處？",["膽囊","胰臟","胃","脾臟"],0,"膽囊儲存並濃縮肝臟製造的膽汁。"],["膽汁排放到十二指腸主要受到何種刺激調節？",["CCK","血氧下降","腎臟排尿","視網膜受光"],0,"CCK 促進膽囊收縮並協調胰酵素分泌。"],["小腸刷狀緣酵素的主要任務為何？",["完成寡糖與小胜肽末端分解","製造紅血球","交換氣體","形成胃酸"],0,"刷狀緣酵素完成雙醣及小胜肽等末端消化。"],["乳糖不耐症最直接原因通常為何？",["小腸乳糖酶活性不足","胃酸缺乏","胰臟無法製造膽汁","缺少血紅素"],0,"乳糖未充分水解會增加滲透壓並被腸菌發酵。"],["乳糖未消化進入大腸可能造成腹瀉的機制為何？",["增加腸腔滲透壓，使水分滯留","降低滲透壓","破壞腎小球","中和胃酸"],0,"未吸收乳糖是滲透性溶質，可將水留在腸腔。"],["小腸黏膜受損最直接影響何種功能？",["營養素吸收效率","肺泡交換","心瓣膜開閉","尿液濃縮"],0,"絨毛受損會減少吸收面積並影響刷狀緣酵素。"],["乳糜瀉主要與何者相關？",["麩質相關免疫反應損傷小腸絨毛","胃酸過多","胰島素過多","膽結石必然形成"],0,"乳糜瀉可造成小腸絨毛受損與吸收不良。"],["小腸絨毛萎縮最可能導致何種結果？",["吸收不良","肺活量增加","血壓必然升高","胃蛋白酶增加"],0,"絨毛表面積減少會降低營養素吸收。"],["胃黏膜嚴重受損可能影響 B12 吸收，原因為何？",["內在因子不足","膽鹽不足","乳糖酶過多","GLUT5 消失"],0,"壁細胞製造內在因子，缺乏時 B12 無法有效吸收。"],["脂肪吸收不良最可能增加哪類維生素缺乏風險？",["A、D、E、K","B、C","只有 B12","只有葉酸"],0,"脂溶性維生素與脂質吸收途徑相關。"],["膽管阻塞最直接影響何種過程？",["脂肪乳化與脂質吸收","澱粉口腔消化","食道蠕動","胃蛋白酶原分泌"],0,"膽汁無法進小腸會降低膽鹽供應，影響脂質吸收。"],["胰管阻塞最可能明顯影響何種功能？",["小腸內胰酵素與碳酸氫根供應","胃咀嚼","肝臟製造膽汁","食道吞嚥"],0,"胰液無法進十二指腸會影響多種營養素消化與中和胃酸。"],["小腸 pH 過低最可能影響何者？",["多種胰酵素活性與黏膜環境","口腔咀嚼","膽汁製造","食道收縮"],0,"胰酵素多適合近中性至微鹼性環境。"],["SGLT1 功能受損最直接影響何種吸收？",["葡萄糖與半乳糖頂端膜吸收","果糖經 GLUT5","乳糜微粒進乳糜管","B12 結合內在因子"],0,"SGLT1 負責葡萄糖與半乳糖和 Na+ 共運輸。"],["GLUT5 功能受損最直接影響何種吸收？",["果糖","葡萄糖與半乳糖主要共運輸","胺基酸","長鏈脂肪酸"],0,"GLUT5 是果糖進入腸上皮的重要轉運蛋白。"],["膽鹽回收受損可能造成何種影響？",["膽鹽庫存下降並影響脂質吸收","胃蛋白酶無法活化","唾液澱粉酶停止分泌","葡萄糖不能經 SGLT1"],0,"末端迴腸回收膽鹽是維持膽鹽循環的重要步驟。"],["大量酸性食糜進入十二指腸會促進何種反應？",["Secretin 分泌與碳酸氫根分泌","Gastrin 必然增加","唾液澱粉酶停止","膽汁製造停止"],0,"酸刺激 S 細胞分泌 secretin，促進胰液 HCO3−。"],["大量脂肪進入十二指腸較可能促進何種反應？",["CCK 分泌與膽囊收縮","Secretin 完全停止","胃排空加速","胃蛋白酶在小腸活化"],0,"脂肪消化產物刺激 CCK，促進胰酵素與膽汁排放。"],["消化與吸收的差異何者正確？",["消化分解大分子；吸收使小分子進入體內循環","消化只在血液；吸收只在胃","兩者相同","吸收把單醣合成澱粉"],0,"消化分解食物，吸收使養分跨越腸上皮進入血液或淋巴。"],["澱粉、蛋白質與三酸甘油酯主要消化產物依序為何？",["單醣、胺基酸／小胜肽、脂肪酸與單酸甘油酯","胺基酸、葡萄糖、核苷酸","脂肪酸、澱粉、胜肽","膽鹽、血紅素、葡萄糖"],0,"三大營養素經水解形成各自可吸收的小分子。"],["哪組酵素與作用物配對正確？",["Pepsin－蛋白質","Amylase－三酸甘油酯","Lipase－DNA","Lactase－蛋白質"],0,"Pepsin 是蛋白酶；amylase 作用澱粉；lipase 作用脂質；lactase 作用乳糖。"],["哪組器官與功能配對正確？",["肝臟－製造膽汁","膽囊－製造胰液","胃－製造膽鹽","胰臟－製造唾液"],0,"肝臟製造膽汁，膽囊儲存濃縮；胰臟製造胰液。"],["哪組荷爾蒙與刺激配對正確？",["Secretin－十二指腸酸性食糜","CCK－血氧降低","Gastrin－腎臟缺水","Insulin－胃腔酸度"],0,"Secretin 主要回應十二指腸酸性內容物。"],["人體蛋白質化學消化最早開始於何處？",["胃","口腔","大腸","食道"],0,"蛋白質主要從胃開始由 pepsin 消化。"],["人體澱粉化學消化最早開始於何處？",["口腔","胃","迴腸","大腸"],0,"唾液澱粉酶在口腔開始水解澱粉。"],["脂肪主要化學消化場所為何？",["小腸","食道","口腔","大腸"],0,"胰脂肪酶與膽鹽在小腸完成大部分脂肪消化。"],["哪一項不是消化道管腔器官？",["胰臟","食道","胃","小腸"],0,"胰臟是附屬消化腺，分泌胰液至十二指腸。"],["哪一項屬於附屬消化器官？",["肝臟","空腸","迴腸","結腸"],0,"肝臟、膽囊、胰臟及唾液腺是附屬消化器官。"],["食物由口腔進入胃的正確順序為何？",["口腔→咽→食道→胃","口腔→氣管→胃","口腔→小腸→胃","口腔→肝臟→胃"],0,"食物經咽與食道進入胃。"],["小腸由近端到遠端的正確順序為何？",["十二指腸→空腸→迴腸","迴腸→空腸→十二指腸","空腸→十二指腸→迴腸","十二指腸→迴腸→空腸"],0,"小腸依序為 duodenum、jejunum、ileum。"],["大腸的主要功能為何？",["回收水與電解質並形成糞便","吸收全部脂質","製造胰液","分泌胃蛋白酶"],0,"大腸回收水與電解質並協助形成糞便。"],["消化道壁肌肉層主要功能為何？",["推進與混合內容物","製造紅血球","過濾血液","傳遞視覺"],0,"平滑肌協調收縮形成蠕動與分節運動。"],["腸道吸收水分的主要物理機制之一為何？",["滲透作用","光合作用","蛋白質合成","神經衝動"],0,"溶質吸收建立滲透梯度，帶動水分移動。"],["小腸上皮細胞緊密連結主要有何作用？",["調節旁細胞通透性並維持屏障","製造膽汁","分泌胃酸","水解澱粉"],0,"Tight junctions 控制細胞間通透性並維持屏障。"],["腸上皮更新速度快的主要意義為何？",["修復持續受摩擦與化學刺激的黏膜","使胃酸停止","讓絨毛不再吸收","把脂肪轉成 DNA"],0,"腸上皮持續更新以維持屏障及吸收功能。"],["消化酵素大多屬於哪類生物分子？",["蛋白質","多醣","核酸","三酸甘油酯"],0,"人體消化酵素大多是蛋白質。"]];
 questions.push(...digestionBank.map(([q,opts,a,why],i)=>{const shift=i%opts.length,rotated=opts.map((_,j)=>opts[(j+shift)%opts.length]);return {unit:11,q,opts:rotated,a:(a-shift+opts.length)%opts.length,why};}));
 window.BMLearningQuestions=questions;
 const unitFilter=$("bmLcUnitFilter"),questionCount=$("bmLcQuestionCount");
 units.forEach((name,index)=>{const option=document.createElement("option");option.value=String(index);option.textContent=name;unitFilter.appendChild(option);});
 unitFilter.value="all";
 const updateQuestionCount=()=>{const selected=unitFilter.value;const counts=units.map((_,i)=>questions.filter(q=>q.unit===i).length);unitFilter.options[0].textContent="全部單元混合 · "+questions.length+" 題";counts.forEach((count,i)=>{unitFilter.options[i+1].textContent=units[i]+" · "+count+" 題";});const count=selected==="all"?questions.length:counts[Number(selected)]||0;questionCount.textContent=selected==="all"?"全題庫："+count+" 題（25 個單元）":"本單元目前已建置："+count+" 題";};
 unitFilter.addEventListener("change",updateQuestionCount);updateQuestionCount();
 const KEY="bm-learning-center-v5";
 const remapUnitIndexes=source=>Object.fromEntries(Object.entries(source||{}).map(([key,value])=>{const n=Number(key),numeric=Number.isInteger(n)&&String(n)===key;return [numeric?(n<8?n:n+2):key,value]}));
 let data={mastery:{},review:{},quizHistory:[],unitStats:{},wrongQuestions:[],conceptStats:{}},index=0,flipped=false,quiz=null;
 const levels=["未開始","學習中","熟悉","熟練","精通"];
 try{
  const raw=localStorage.getItem(KEY);
  if(raw){const p=JSON.parse(raw);if(p&&p.mastery&&p.review&&Array.isArray(p.quizHistory))data=p;}
  else{
   const oldV4=JSON.parse(localStorage.getItem("bm-learning-center-v4")||"null");
   if(oldV4&&oldV4.mastery&&oldV4.review&&Array.isArray(oldV4.quizHistory)){
    data={mastery:migrateIndexed(remapUnitIndexes(oldV4.mastery)),review:oldV4.review,quizHistory:oldV4.quizHistory.slice(0,30),unitStats:migrateIndexed(remapUnitIndexes(oldV4.unitStats||{})),wrongQuestions:Array.isArray(oldV4.wrongQuestions)?oldV4.wrongQuestions:[]};
    localStorage.setItem(KEY,JSON.stringify(data));
   }else{
   const oldV3=JSON.parse(localStorage.getItem("bm-learning-center-v3")||"null");
   if(oldV3&&oldV3.mastery&&oldV3.review&&Array.isArray(oldV3.quizHistory)){
    data={mastery:migrateIndexed(remapUnitIndexes(oldV3.mastery)),review:oldV3.review,quizHistory:oldV3.quizHistory.slice(0,30),unitStats:migrateIndexed(remapUnitIndexes(oldV3.unitStats||{})),wrongQuestions:Array.isArray(oldV3.wrongQuestions)?oldV3.wrongQuestions:[]};
    localStorage.setItem(KEY,JSON.stringify(data));
   }else{
   const oldV2=JSON.parse(localStorage.getItem("bm-learning-center-v2")||"null");
   if(oldV2&&oldV2.mastery&&oldV2.review&&Array.isArray(oldV2.quizHistory)){
    data={mastery:migrateIndexed(remapUnitIndexes(oldV2.mastery)),review:oldV2.review,quizHistory:oldV2.quizHistory.slice(0,30),unitStats:migrateIndexed(remapUnitIndexes(oldV2.unitStats||{})),wrongQuestions:[]};
    localStorage.setItem(KEY,JSON.stringify(data));
   }else{
    const oldV1=JSON.parse(localStorage.getItem("bm-learning-center-v1")||"null");
    if(oldV1&&oldV1.review)data.review=oldV1.review;
   }
   }
   }
  }
 }catch(e){}
 data.mastery=migrateIndexed(data.mastery);data.unitStats=migrateIndexed(data.unitStats);
 if(!data.unitStats)data.unitStats={};
 if(!Array.isArray(data.wrongQuestions))data.wrongQuestions=[];if(!data.conceptStats||typeof data.conceptStats!=="object")data.conceptStats={};
 function save(){try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){$("bmLcBackupStatus").textContent="瀏覽器儲存空間不足或不可用，請立即匯出備份。"}}
 function dueIndices(){const now=Date.now();return cards.map((c,i)=>i).filter(i=>!data.review[i]||Number(data.review[i].due||0)<=now)}
 function drawCard(){
  const due=dueIndices();const now=Date.now();
  if(due.length){if(!due.includes(index))index=due[0];$("bmLcDue").textContent="今日待複習 "+due.length+" 張"}
  else{const future=cards.map((c,i)=>({i,d:Number(data.review[i]?.due||0)})).sort((a,b)=>a.d-b.d)[0];if(future){index=future.i;const mins=Math.max(1,Math.ceil((future.d-now)/60000));$("bmLcDue").textContent="今日複習已完成 · 下一張約 "+mins+" 分鐘後"}}
  const c=cards[index];$("bmLcTerm").textContent=flipped?c[1]:c[0];$("bmLcMeaning").textContent=flipped?c[0]:"先在心中回想中文意思";$("bmLcDefinition").textContent=flipped?c[2]:"翻開卡片，核對定義與關鍵概念。";$("bmLcCardPosition").textContent=String(index+1).padStart(2,"0")+" / "+cards.length;$("bmLcDueCount").textContent=due.length;
 }
 function flip(){flipped=!flipped;drawCard()}
 function grade(kind){
  const intervals={again:10*60000,hard:86400000,good:3*86400000,easy:7*86400000};
  const labels={again:"10 分鐘後再次出現",hard:"已安排 1 天後複習",good:"已安排 3 天後複習",easy:"已安排 7 天後複習"};
  data.review[index]={due:Date.now()+intervals[kind],last:Date.now(),rating:kind};
  save();$("bmLcCardStatus").textContent=labels[kind];index=(index+1)%cards.length;flipped=false;drawCard();drawOverview();
 }
 const concepts=[
 {id:"cell-structure",name:"細胞構造與胞器",en:"Cell structure & organelles",units:[1],pre:[]},
 {id:"membrane-transport",name:"細胞膜與物質運輸",en:"Membrane transport",units:[2],pre:["cell-structure"]},
 {id:"enzymes-metabolism",name:"酵素與代謝",en:"Enzymes & metabolism",units:[3],pre:["cell-structure"]},
 {id:"cellular-respiration",name:"細胞呼吸與 ATP",en:"Cellular respiration & ATP",units:[3],pre:["enzymes-metabolism","membrane-transport"]},
 {id:"photosynthesis",name:"光合作用與碳固定",en:"Photosynthesis & carbon fixation",units:[4,19],pre:["cell-structure","enzymes-metabolism"]},
 {id:"cell-division",name:"細胞分裂與染色體",en:"Cell division & chromosomes",units:[5],pre:["cell-structure"]},
 {id:"inheritance",name:"孟德爾遺傳與基因型",en:"Mendelian inheritance & genotype",units:[6],pre:["cell-division"]},
 {id:"molecular-genetics",name:"DNA、RNA 與基因表現",en:"DNA, RNA & gene expression",units:[7,10],pre:["cell-structure","inheritance"]},
 {id:"plant-reproduction",name:"植物生殖與世代交替",en:"Plant reproduction & alternation of generations",units:[8],pre:["cell-division","photosynthesis"]},
 {id:"gene-regulation",name:"基因表現調控與表觀遺傳",en:"Gene regulation & epigenetics",units:[9],pre:["molecular-genetics"]},
 {id:"homeostasis",name:"體內恆定與回饋調節",en:"Homeostasis & feedback",units:[14,15,16],pre:["membrane-transport"]},
 {id:"organism-transport",name:"物質運輸與器官系統",en:"Transport & organ systems",units:[11,12,13,15,19],pre:["cellular-respiration","membrane-transport"]},
 {id:"evolution",name:"演化與族群遺傳",en:"Evolution & population genetics",units:[21,22],pre:["inheritance","molecular-genetics"]},
 {id:"ecology",name:"生態系與能量流",en:"Ecosystems & energy flow",units:[23],pre:["photosynthesis","cellular-respiration","evolution"]},
 {id:"scientific-inquiry",name:"實驗設計與證據推理",en:"Experimental design & evidence",units:[24],pre:[]},

 {id:"life-biomolecules",name:"生命化學與生物分子",en:"Life chemistry & biological macromolecules",units:[0],pre:[]},
 {id:"immune-defense",name:"免疫系統與疾病防禦",en:"Immune system & host defense",units:[17],pre:["cell-structure","molecular-genetics"]},
 {id:"reproduction-development",name:"生殖與個體發育",en:"Reproduction & organismal development",units:[18],pre:["cell-division"]},
 {id:"plant-physiology",name:"植物生理與環境反應",en:"Plant physiology & environmental responses",units:[20],pre:["photosynthesis","plant-reproduction"]}

 ];
 function drawConceptMap(){const host=$("bmLcConceptMap");if(!host)return;host.innerHTML="";const byId=new Map(concepts.map(c=>[c.id,c]));concepts.forEach(concept=>{const card=document.createElement("div");card.className="bm-lc-unit";card.style.gridTemplateColumns="minmax(0,1fr) auto";const info=document.createElement("div");info.className="name";const title=document.createElement("strong");title.textContent=concept.name;info.append(title);const en=document.createElement("div");en.className="bm-lc-muted";en.textContent=concept.en;info.append(en);const prereq=document.createElement("div");prereq.className="bm-lc-muted";prereq.textContent=concept.pre.length?"先備："+concept.pre.map(id=>byId.get(id)?.name||id).join("、"):"先備：基礎概念";info.append(prereq);const action=document.createElement("button");action.type="button";action.className="alt";action.textContent="開啟課程";action.addEventListener("click",()=>{location.href="?unit="+(concept.units[0]+1)+"#course";});card.append(info,action);host.append(card);});}
 function conceptReadiness(concept){
  const stats=concept.units.map(unit=>data.unitStats[unit]||{correct:0,attempts:0});
  const attempts=stats.reduce((sum,item)=>sum+(Number(item.attempts)||0),0);
  const correct=stats.reduce((sum,item)=>sum+(Number(item.correct)||0),0);
  const manual=concept.units.map(unit=>Number(data.mastery[unit]||0)).filter(value=>value>0);
  if(manual.length)return {level:manual.reduce((sum,value)=>sum+value,0)/manual.length,attempts,correct,source:"mastery"};
  if(attempts)return {level:correct/attempts>=.85?3:correct/attempts>=.7?2:correct/attempts>=.5?1:0,attempts,correct,source:"quiz"};
  return {level:0,attempts:0,correct:0,source:"none"};
 }
 function renderLearningPath(){
  const host=$("bmLcPathRecommendations");if(!host)return;host.innerHTML="";
  const byId=new Map(concepts.map(concept=>[concept.id,concept]));
  const totalAttempts=Object.values(data.unitStats||{}).reduce((sum,stat)=>sum+(Number(stat.attempts)||0),0);
  let recommendations=[];
  if(!totalAttempts&&!Object.values(data.mastery||{}).some(value=>Number(value)>0)){
   recommendations=concepts.filter(concept=>["cell-structure","membrane-transport","enzymes-metabolism"].includes(concept.id)).map(concept=>({concept,reason:"尚未有足夠的診斷紀錄，先建立核心基礎。",priority:1}));
  }else{
   const candidates=concepts.map(concept=>({concept,readiness:conceptReadiness(concept)}));
   candidates.forEach(item=>{
    const prerequisiteGaps=item.concept.pre.map(id=>({concept:byId.get(id),readiness:conceptReadiness(byId.get(id))})).filter(entry=>entry.concept&&entry.readiness.level<2);
    if(prerequisiteGaps.length){
     const gap=prerequisiteGaps.sort((a,b)=>a.readiness.level-b.readiness.level)[0];
     recommendations.push({concept:gap.concept,reason:"先補足「"+item.concept.name+"」的先備概念，再進入後續主題。",priority:0.5+gap.readiness.level});
    }else if(item.readiness.level<2){
     const reason=item.readiness.attempts?"目前診斷正確率約 "+Math.round(item.readiness.correct/item.readiness.attempts*100)+"%，建議重新整理核心觀念。":"此單元尚未建立掌握度紀錄，可安排一次複習。";
     recommendations.push({concept:item.concept,reason,priority:1+item.readiness.level});
    }
   });
   const unique=new Map();recommendations.sort((a,b)=>a.priority-b.priority).forEach(item=>{if(!unique.has(item.concept.id))unique.set(item.concept.id,item);});
   recommendations=[...unique.values()].slice(0,3);
  }
  if(!recommendations.length){
   const complete=document.createElement("p");complete.className="bm-lc-path-empty";complete.textContent="目前沒有明顯的先備缺口。可挑選尚未複習的概念，或進入進階單元深化理解。";host.append(complete);return;
  }
  recommendations.slice(0,3).forEach((item,index)=>{
   const card=document.createElement("div");card.className="bm-lc-path-item";
   const label=document.createElement("span");label.className="bm-lc-path-step";label.textContent="NEXT "+String(index+1).padStart(2,"0");
   const title=document.createElement("strong");title.textContent=item.concept.name;
   const en=document.createElement("span");en.className="bm-lc-path-en";en.textContent=item.concept.en;
   const reason=document.createElement("p");reason.textContent=item.reason;
   const action=document.createElement("button");action.type="button";action.className="alt";action.textContent="開始學習";
   action.addEventListener("click",()=>{location.href="?unit="+(item.concept.units[0]+1)+"#course";});
   card.append(label,title,en,reason,action);host.append(card);
  });
 }
 function drawUnits(){
  const host=$("bmLcUnits");host.innerHTML="";
  units.forEach((name,i)=>{
   const row=document.createElement("div");row.className="bm-lc-unit";
   const num=document.createElement("span");num.className="num";num.textContent=String(i+1).padStart(2,"0");
   const label=document.createElement("a");label.className="name bm-lc-unit-title-link";label.href="?unit="+(i+1)+"#course";label.textContent=name;label.setAttribute("aria-label","開啟第 "+(i+1)+" 單元："+name);
   const select=document.createElement("select");select.setAttribute("aria-label",name+"掌握程度");
   levels.forEach((v,n)=>{const op=document.createElement("option");op.value=String(n);op.textContent=v;select.append(op)});
   select.value=String(Math.max(0,Math.min(4,Number(data.mastery[i]||0))));
   select.addEventListener("change",()=>{data.mastery[i]=Number(select.value);save();drawOverview();renderLearningPath()});
   const open=document.createElement("a");open.className="bm-lc-open-unit";open.href="?unit="+(i+1)+"#course";open.textContent="進入課程 ↗";open.setAttribute("aria-label","直接開啟第 "+(i+1)+" 單元："+name);
   row.append(num,label,select,open);host.append(row);
  });
 }
 function renderTodayPlan(){
  const host=$("bmLcTodayTasks");if(!host)return;host.innerHTML="";
  const due=dueIndices();
  const wrong=(data.wrongQuestions||[]).filter(entry=>Number.isInteger(Number(entry.questionIndex))&&questions[Number(entry.questionIndex)]);
  let weakest=null;
  units.forEach((name,unit)=>{
   const stat=data.unitStats[unit]||{correct:0,attempts:0};
   const attempts=Number(stat.attempts)||0,correct=Number(stat.correct)||0;
   if(attempts>=3&&(!weakest||correct/attempts<weakest.accuracy))weakest={unit,name,attempts,correct,accuracy:correct/attempts};
  });
  const firstAvailable=units.findIndex((name,unit)=>questions.some(q=>unitMap(q.unit)===unit));
  const target=weakest||{unit:firstAvailable>=0?firstAvailable:0,name:units[firstAvailable>=0?firstAvailable:0],attempts:0,correct:0,accuracy:0};
  const targetAccuracy=weakest?Math.round(weakest.accuracy*100):null;
  const tasks=[
   {step:"01 / RECALL",title:"間隔複習",description:due.length?"有 "+due.length+" 張單字卡已到複習時間。先主動回想，再翻面核對。":"目前沒有到期卡片。可用 5 張卡片快速檢查長期記憶。",meta:Math.min(Math.max(due.length,5),8)+" 張 · 約 5 分鐘",button:"開始複習",run:()=>{$("bmLcFlash").scrollIntoView({behavior:"smooth",block:"center"});$("bmLcFlip").focus({preventScroll:true});}},
   {step:"02 / REPAIR",title:wrong.length?"修復錯題":"單元快篩",description:wrong.length?"目前有 "+wrong.length+" 題待重新確認。重新答對後會從錯題本移除。":"目前沒有待複習錯題。先用短測驗檢查一個單元，找出需要補強的概念。",meta:(wrong.length?Math.min(wrong.length,10):10)+" 題 · 約 8 分鐘",button:wrong.length?"重新練習錯題":"開始 10 題快篩",run:()=>{if(wrong.length){startWrongQuiz();}else{$("bmLcUnitFilter").value=String(target.unit);$("bmLcQuestionLimit").value="10";startQuiz();}$("bmLcQuizArea").scrollIntoView({behavior:"smooth",block:"center"});}},
   {step:"03 / BUILD",title:weakest?"補強目前弱點":"建立第一筆診斷",description:weakest?"「"+target.name+"」目前累積 "+target.attempts+" 次作答，正確率約 "+targetAccuracy+"%。建議先回教材釐清概念，再重新測驗。":"尚未有足夠作答紀錄判斷弱點。先從「"+target.name+"」開始，建立第一筆可追蹤的學習紀錄。",meta:"教材閱讀 · 約 7 分鐘",button:"開啟推薦單元",run:()=>{location.href="?unit="+(target.unit+1)+"#course";}}
  ];
  tasks.forEach(task=>{
   const card=document.createElement("article");card.className="bm-lc-task";
   const step=document.createElement("span");step.className="step";step.textContent=task.step;
   const title=document.createElement("strong");title.textContent=task.title;
   const desc=document.createElement("p");desc.textContent=task.description;
   const meta=document.createElement("small");meta.textContent=task.meta;
   const action=document.createElement("button");action.type="button";action.textContent=task.button;action.addEventListener("click",task.run);
   card.append(step,title,desc,meta,action);host.append(card);
  });
  $("bmLcTodayStatus").textContent=due.length+" 張待複習 · "+wrong.length+" 題待修復";
 }
 function renderLearningReport(){
  const history=(Array.isArray(data.quizHistory)?data.quizHistory:[]).map(item=>({...item,time:Date.parse(item.date||"")})).filter(item=>Number.isFinite(item.time));
  const now=Date.now(),week=history.filter(item=>item.time>=now-7*86400000);
  const recent=history.slice(0,30);
  const correct=recent.reduce((sum,item)=>sum+(Number(item.correct)||0),0);
  const total=recent.reduce((sum,item)=>sum+(Number(item.total)||0),0);
  $("bmLc7dSessions").textContent=String(week.length);
  $("bmLc30RoundAccuracy").textContent=total?Math.round(correct/total*100)+"%":"—";
  const dayStart=value=>{const date=new Date(value);return new Date(date.getFullYear(),date.getMonth(),date.getDate()).getTime();};
  const today=dayStart(now),days=[...new Set(history.map(item=>dayStart(item.time)))].sort((a,b)=>b-a);
  let streak=0;
  if(days.length&&days[0]>=today-86400000){let expected=days[0];for(const day of days){if(day!==expected)break;streak++;expected-=86400000;}}
  $("bmLcStudyStreak").textContent=String(streak);
  const ranked=units.map((name,unit)=>{const stat=data.unitStats[unit]||{correct:0,attempts:0};const attempts=Number(stat.attempts)||0,answers=Number(stat.correct)||0;return{name,unit,attempts,accuracy:attempts?answers/attempts:null};}).filter(item=>item.attempts>=3).sort((a,b)=>a.accuracy-b.accuracy);
  $("bmLcWeakUnit").textContent=ranked.length?ranked[0].name:"尚待診斷";
  const host=$("bmLcUnitInsights");if(!host)return;host.innerHTML="";
  if(!ranked.length){const empty=document.createElement("div");empty.className="bm-lc-report-empty";empty.textContent="目前每個單元的作答紀錄仍不足 3 題。完成幾回合單元診斷後，這裡才會顯示可靠的強弱分析。";host.append(empty);return;}
  ranked.slice(0,5).forEach(item=>{
   const row=document.createElement("div");row.className="bm-lc-insight";
   const name=document.createElement("span");name.className="bm-lc-insight-name";name.textContent=item.name;
   const track=document.createElement("div");track.className="bm-lc-insight-track";const fill=document.createElement("span");fill.style.width=Math.round(item.accuracy*100)+"%";track.append(fill);
   const meta=document.createElement("span");meta.className="bm-lc-insight-meta";meta.textContent=Math.round(item.accuracy*100)+"% · "+item.attempts+"題";
   row.append(name,track,meta);host.append(row);
  });
 }
 function drawOverview(){
  const vals=units.map((u,i)=>Math.max(0,Math.min(4,Number(data.mastery[i]||0))));
  const sum=vals.reduce((a,b)=>a+b,0),pct=Math.round(sum/(units.length*4)*100),pro=vals.filter(v=>v>=3).length,done=vals.filter(v=>v>0).length;
  $("bmLcMastery").textContent=pct+"%";$("bmLcProficient").textContent=pro+" / "+units.length;$("bmLcCount").textContent=done+" / "+units.length+" 個單元已開始";$("bmLcPercent").textContent=pct+"%";$("bmLcBar").style.width=pct+"%";
  $("bmLcCorrect").textContent=data.quizHistory.reduce((n,x)=>n+(Number(x.correct)||0),0);
  renderTodayPlan();renderLearningReport();
 }
 function renderWrongQuestions(){
  const host=$("bmLcWrongList");if(!host)return;
  host.innerHTML="";
  const entries=Array.isArray(data.wrongQuestions)?data.wrongQuestions:[];
  $("bmLcWrongCount").textContent=entries.length+" 題待複習";
  $("bmLcWrongRetry").disabled=entries.length===0;
  $("bmLcWrongClear").disabled=entries.length===0;
  if(!entries.length){const empty=document.createElement("div");empty.className="bm-lc-empty";empty.textContent="目前沒有待複習錯題。測驗答錯的題目會自動收錄在這裡。";host.append(empty);return;}
  entries.forEach(entry=>{
   const q=questions[entry.questionIndex];if(!q)return;
   const card=document.createElement("div");card.className="bm-lc-wrong-item";
   const title=document.createElement("strong");title.textContent=units[unitMap(q.unit)]+" · "+q.q;card.append(title);
   const picked=document.createElement("p");picked.textContent="你的答案："+(q.opts[entry.chosen]||"未記錄");card.append(picked);
   const correct=document.createElement("p");correct.textContent="正確答案："+q.opts[q.a];card.append(correct);
   const why=document.createElement("p");why.textContent=q.why;card.append(why);
   host.append(card);
  });
 }
 function startWrongQuiz(){
  const order=[...new Set((data.wrongQuestions||[]).map(x=>Number(x.questionIndex)).filter(i=>Number.isInteger(i)&&i>=0&&i<questions.length))];
  if(!order.length){$("bmLcQuizStatus").textContent="目前沒有待複習錯題。";return;}
  quiz={order:order.sort(()=>Math.random()-.5),pos:0,correct:0,answered:false,finished:false,streak:{}};
  $("bmLcQuizStatus").textContent="錯題再練習：答對的題目會自動從錯題本移除。";renderQuestion();
 }
 function renderQuestion(){
  const area=$("bmLcQuizArea");
  if(!quiz||quiz.finished)return;
  const q=questions[quiz.order[quiz.pos]];
  $("bmLcQuizLabel").textContent="第 "+(quiz.pos+1)+" / "+quiz.order.length+" 題 · "+units[unitMap(q.unit)];
  $("bmLcQuizScore").textContent="目前答對 "+quiz.correct+" 題";
  $("bmLcQuizBar").style.width=(quiz.pos/quiz.order.length*100)+"%";
  area.innerHTML="";
  const prompt=document.createElement("div");prompt.className="bm-lc-quiz-question";prompt.textContent=q.q;area.append(prompt);
  q.opts.forEach((option,i)=>{
   const btn=document.createElement("button");btn.type="button";btn.className="bm-lc-choice";btn.textContent=String.fromCharCode(65+i)+". "+option;
   btn.addEventListener("click",()=>answer(i));area.append(btn);
  });
 }
 const diagnosticRules={
 0:[[/carbon|covalent|碳|四價/,"碳骨架與有機分子"],[/water|hydrogen bond|水|氫鍵/,"水的性質與氫鍵"],[/hypothesis|experiment|假說|實驗/,"科學方法與實驗推論"]],
 1:[[/mitochond|chloroplast|粒線體|葉綠體/,"能量胞器與內共生"],[/golgi|endoplasmic|ribosom|高基氏|內質網|核糖體/,"蛋白質合成與分泌路徑"],[/prokary|eukary|原核|真核/,"細胞型態與構造"]],
 2:[[/osmosis|hypertonic|isotonic|hypotonic|滲透|高張|等張/,"滲透作用與水勢"],[/sodium|potassium|atpase|鈉|鉀|幫浦/,"膜蛋白與主動運輸"],[/fluid mosaic|cholesterol|流動鑲嵌|膽固醇/,"細胞膜結構與流動性"]],
 3:[[/activation energy|活化能|enzyme|酵素/,"酵素作用與反應速率"],[/glycolysis|糖解|fermentation|發酵/,"糖解作用與發酵"],[/oxidative phosphorylation|電子傳遞|atp synthase|氧化磷酸化/,"細胞呼吸與 ATP 合成"]],
 4:[[/calvin|rubisco|carbon fixation|卡爾文|碳固定/,"碳反應與碳固定"],[/photosystem|light reaction|光系統|光反應/,"光反應與光能轉換"],[/c4|photorespiration|光呼吸|c₄/,"C₃、C₄ 與光呼吸"]],
 5:[[/meiosis|crossing over|減數|互換/,"減數分裂與遺傳變異"],[/cell cycle|mitosis|細胞週期|有絲分裂/,"細胞週期與有絲分裂"],[/homologous|sister chromatid|同源染色體|姐妹染色分體/,"染色體行為與分離"]],
 6:[[/test cross|測交|monohybrid|單因子/,"孟德爾定律與測交"],[/incomplete dominance|codominance|不完全顯性|共顯性/,"非典型顯性與表現型"],[/linkage|連鎖|recombination|重組率/,"連鎖與基因重組"]],
 7:[[/replication|複製|antiparallel|反向平行/,"DNA 結構與複製"],[/transcription|轉錄|rna polymerase|聚合酶/,"轉錄與 RNA 合成"],[/translation|codon|翻譯|密碼子/,"遺傳密碼與轉譯"]],
 8:[[/microspore|pollen|小孢子|花粉/,"小孢子與雄配子體"],[/double fertilization|雙重受精|endosperm|胚乳/,"雙重受精與胚乳"],[/embryo sac|胚囊|ovule|胚珠/,"胚珠與雌配子體"]],
 9:[[/lac operon|allolactose|乳糖操縱組|異乳糖/,"原核基因調控"],[/histone|acetylation|組蛋白|乙醯化/,"染色質與表觀遺傳"],[/microrna|mirna|小分子核糖核酸/,"非編碼 RNA 調控"]],
 10:[[/pcr|primer|引子|聚合酶連鎖/,"PCR 與核酸擴增"],[/electrophoresis|電泳|gel/,"凝膠電泳與片段分析"],[/western|blot|抗體|基因工程/,"生物技術與分子檢測"]],
 11:[[/sglt|glut|glucose|葡萄糖|半乳糖/,"醣類消化與吸收"],[/chylomicron|lipid|脂質|乳糜微粒/,"脂質消化與運輸"],[/enzyme|bile|膽汁|胰液|消化酵素/,"消化液與酵素作用"]],
 12:[[/partial pressure|分壓|alveol|肺泡/,"氣體交換與分壓梯度"],[/hemoglobin|血紅素|oxygen|氧氣運輸/,"氧氣運輸與血紅素"],[/diaphragm|橫膈|ventilation|通氣/,"呼吸運動與通氣"]],
 13:[[/pulmonary|肺循環|systemic|體循環/,"雙循環與血流路徑"],[/ventricle|atrium|心室|心房|valve|瓣膜/,"心臟構造與瓣膜"],[/hemoglobin|platelet|血小板|凝血/,"血液成分與功能"]],
 14:[[/insulin|glucagon|胰島素|升糖素/,"血糖恆定與胰島素"],[/thyroid|thyroxine|甲狀腺|甲狀腺素/,"甲狀腺與代謝調節"],[/feedback|負回饋|hormone|荷爾蒙/,"內分泌與回饋調節"]],
 15:[[/glomerulus|腎小球|filtration|濾過/,"腎小球濾過"],[/loop of henle|亨利氏環|countercurrent|逆流/,"腎髓質梯度與逆流機制"],[/adh|aldosterone|抗利尿|醛固酮/,"腎小管調節與水鹽平衡"]],
 16:[[/action potential|動作電位|threshold|閾值/,"動作電位與離子通道"],[/synapse|突觸|neurotransmitter|神經傳遞物/,"突觸傳遞"],[/resting membrane|靜止膜電位|potassium leak|鉀漏通道/,"靜止膜電位"]],
 17:[[/m h c|mhc|抗原呈現|cd8|cd4/,"抗原呈現與 T 細胞"],[/antibody|plasma cell|抗體|漿細胞/,"體液性免疫與抗體"],[/innate|adaptive|先天免疫|後天免疫/,"先天與後天免疫"]],
 18:[[/fertilization|受精|oviduct|輸卵管/,"受精與生殖構造"],[/cleavage|卵裂|gastrulation|原腸胚/,"胚胎發育與胚層"],[/placenta|胎盤|implantation|著床/,"著床與胎盤功能"]],
 19:[[/xylem|phloem|木質部|韌皮部/,"維管束與物質運輸"],[/casparian|凱氏帶|endodermis|內皮層/,"根部內皮層與選擇性運輸"],[/stomata|guard cell|氣孔|保衛細胞/,"氣孔與蒸散作用"]],
 20:[[/auxin|生長素|gibberellin|吉貝素/,"植物激素與生長"],[/phytochrome|光敏素|red light|遠紅光/,"光敏素與光形態發生"],[/photoperiod|光週期|短日|長日/,"光週期與開花調節"]],
 21:[[/hardy|哈溫|allele frequency|等位基因頻率/,"哈溫平衡與族群遺傳"],[/genetic drift|基因漂變|bottleneck|瓶頸效應/,"基因漂變與族群效應"],[/natural selection|天擇|fitness|適存度/,"天擇與適存度"]],
 22:[[/synapomorphy|共有衍徵|phylogenetic|系統發生/,"親緣關係與系統發生樹"],[/three-domain|三域|archaea|古菌/,"生物分類與三域系統"],[/fungi|真菌|external digestion|胞外消化/,"真菌的構造與營養"]],
 23:[[/gpp|npp|初級生產|總初級|淨初級/,"初級生產量與能量固定"],[/carrying capacity|容納量|logistic|羅吉斯蒂/,"族群成長與環境容納量"],[/energy transfer|能量傳遞|trophic|營養階層/,"生態系能量流"]],
 24:[[/independent variable|自變因|dependent variable|依變因/,"變因辨識與實驗設計"],[/correlation|causation|相關|因果/,"相關與因果推論"],[/sample|replicate|重複|樣本/,"取樣、重複與證據品質"]]
 };
 function classifyConcept(q,unit){
  const source=String(q.q||"")+" "+String(q.why||"");
  const rules=diagnosticRules[unit]||[];
  for(const [pattern,label] of rules)if(pattern.test(source))return label;
  return units[unit]+"｜單元整合";
 }
 function renderDiagnosticInsights(){
  const host=document.getElementById("bmLcDiagnosticInsights");if(!host)return;
  const entries=Object.entries(data.conceptStats||{}).map(([key,v])=>({key,...v,attempts:Number(v.attempts)||0,correct:Number(v.correct)||0})).filter(v=>v.attempts>0);
  host.innerHTML="";
  if(!entries.length){const p=document.createElement("p");p.className="bm-lc-muted";p.textContent="完成診斷題後，這裡會依實際作答整理概念弱點、正確率與下次複習時間。";host.append(p);return;}
  const ranked=entries.sort((a,b)=>{const ar=a.correct/a.attempts,br=b.correct/b.attempts;return ar-br||b.attempts-a.attempts;});
  const summary=document.createElement("p");summary.className="bm-lc-muted";summary.textContent="已分析 "+entries.reduce((n,x)=>n+x.attempts,0)+" 次概念作答，涵蓋 "+entries.length+" 個概念。至少作答 2 次才列入弱點排序。";host.append(summary);
  const weak=ranked.filter(x=>x.attempts>=2).slice(0,6);
  if(!weak.length){const p=document.createElement("p");p.textContent="目前每個概念的作答次數仍不足 2 次，繼續完成診斷即可建立可靠分析。";host.append(p);}
  weak.forEach(item=>{const row=document.createElement("div");row.className="bm-v14-concept-row";const head=document.createElement("div");head.className="bm-v14-concept-head";const name=document.createElement("strong");name.textContent=item.concept;const pct=document.createElement("span");pct.textContent=Math.round(item.correct/item.attempts*100)+"%";head.append(name,pct);const track=document.createElement("div");track.className="bm-v14-track";const fill=document.createElement("span");fill.style.width=Math.round(item.correct/item.attempts*100)+"%";track.append(fill);const meta=document.createElement("small");meta.textContent=item.unitName+" · "+item.correct+"/"+item.attempts+" 題正確 · "+(item.due>Date.now()?"下次複習："+new Date(item.due).toLocaleDateString("zh-TW"):"建議現在複習");const link=document.createElement("a");link.href="?unit="+(item.unit+1)+"#course";link.textContent="回到課程補強";row.append(head,track,meta,link);host.append(row);});
  const dueNow=ranked.filter(x=>!x.due||x.due<=Date.now()).sort((a,b)=>(a.correct/a.attempts)-(b.correct/b.attempts)).slice(0,5);
  if(dueNow.length){
   const dueBox=document.createElement("section");dueBox.className="bm-v14-due-list";
   const dueTitle=document.createElement("h4");dueTitle.textContent="到期複習｜Due for Review";
   const dueNote=document.createElement("p");dueNote.textContent="以下概念已到建議複習時間，先處理正確率較低的項目。";
   dueBox.append(dueTitle,dueNote);
   dueNow.forEach(item=>{const line=document.createElement("div");line.className="bm-v14-due-item";const a=document.createElement("a");a.href="?unit="+(item.unit+1)+"#course";a.textContent=item.concept;const meta=document.createElement("span");meta.textContent=item.unitName+" · "+item.correct+"/"+item.attempts+" 正確";line.append(a,meta);dueBox.append(line);});
   host.append(dueBox);
  }
  const next=ranked.filter(x=>x.due>Date.now()).sort((a,b)=>a.due-b.due)[0];
  if(next){const p=document.createElement("p");p.className="bm-v14-next-review";p.textContent="最近一次排定複習："+next.concept+" · "+new Date(next.due).toLocaleString("zh-TW");host.append(p);}
 }
 window.addEventListener("bm:diagnostic-update",renderDiagnosticInsights);
 function answer(choice){
  if(!quiz||quiz.answered)return;
  const q=questions[quiz.order[quiz.pos]],correct=choice===q.a;quiz.answered=true;
  const questionIndex=quiz.order[quiz.pos];
  const mappedUnit=unitMap(q.unit),concept=classifyConcept(q,mappedUnit),conceptKey=String(mappedUnit)+"::"+concept;
  if(correct){quiz.correct++;data.wrongQuestions=(data.wrongQuestions||[]).filter(x=>x.questionIndex!==questionIndex);}
  else{data.wrongQuestions=(data.wrongQuestions||[]).filter(x=>x.questionIndex!==questionIndex);data.wrongQuestions.unshift({questionIndex,unit:mappedUnit,concept,chosen:choice,date:new Date().toISOString()});data.wrongQuestions=data.wrongQuestions.slice(0,100);}const conceptStat=data.conceptStats[conceptKey]||{concept,unit:mappedUnit,unitName:units[mappedUnit],correct:0,attempts:0,streak:0,due:0};conceptStat.attempts++;if(correct){conceptStat.correct++;conceptStat.streak++;conceptStat.due=Date.now()+(conceptStat.streak>=3?7:conceptStat.streak===2?3:1)*86400000;}else{conceptStat.streak=0;conceptStat.due=Date.now()+86400000;}data.conceptStats[conceptKey]=conceptStat;const old=Math.max(0,Math.min(4,Number(data.mastery[mappedUnit]||0)));
  const stat=data.unitStats[mappedUnit]||{correct:0,attempts:0,streak:0};stat.attempts++;
  if(correct){stat.correct++;stat.streak++;const accuracy=stat.correct/stat.attempts;data.mastery[mappedUnit]=Math.max(old,stat.correct>=5&&accuracy>=.9?4:stat.correct>=3&&accuracy>=.8?3:2);}
  else{stat.streak=0;data.mastery[mappedUnit]=Math.max(1,Math.min(old,2));}
  data.unitStats[mappedUnit]=stat;
  const area=$("bmLcQuizArea"),buttons=area.querySelectorAll("button");
  buttons.forEach((b,i)=>{b.disabled=true;if(i===q.a)b.classList.add("correct");if(i===choice&&!correct)b.classList.add("wrong")});
  const feedback=document.createElement("div");feedback.className="bm-lc-quiz-feedback";feedback.textContent=(correct?"答對了。":"再釐清一次。")+" "+q.why;area.append(feedback);
  const next=document.createElement("div");next.className="bm-lc-actions";const btn=document.createElement("button");btn.type="button";btn.textContent=quiz.pos===quiz.order.length-1?"查看本回合結果":"下一題";btn.addEventListener("click",nextQuestion);next.append(btn);area.append(next);
  save();drawOverview();renderLearningPath();drawUnits();renderWrongQuestions();renderDiagnosticInsights();window.dispatchEvent(new Event("bm:diagnostic-update"));
 }
 function nextQuestion(){
  quiz.pos++;quiz.answered=false;
  if(quiz.pos>=quiz.order.length){
   quiz.finished=true;const score=quiz.correct;const pct=Math.round(score/quiz.order.length*100);
   data.quizHistory.unshift({date:new Date().toISOString(),correct:score,total:quiz.order.length});data.quizHistory=data.quizHistory.slice(0,30);save();drawOverview();
   $("bmLcQuizLabel").textContent="本回合完成";$("bmLcQuizScore").textContent=score+" / "+quiz.order.length+"（"+pct+"%）";$("bmLcQuizBar").style.width="100%";
   $("bmLcQuizArea").innerHTML="";
   const result=document.createElement("div");result.className="bm-lc-quiz-feedback";result.textContent="本回合答對 "+score+" 題，正確率 "+pct+"%。答錯的主題已標記為「學習中」；答對的主題已更新熟悉程度。建議回到對應課程閱讀，再做一次挑戰。";$("bmLcQuizArea").append(result);
   const actions=document.createElement("div");actions.className="bm-lc-actions";const again=document.createElement("button");again.textContent="再挑戰一次";again.addEventListener("click",startQuiz);actions.append(again);$("bmLcQuizArea").append(actions);
  }else renderQuestion();
 }
 function balancedQuestionSample(indices,limit){
  const groups=new Map();
  indices.forEach(index=>{const unit=questions[index].unit;if(!groups.has(unit))groups.set(unit,[]);groups.get(unit).push(index);});
  const shuffle=items=>{for(let i=items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]];}return items;};
  for(const group of groups.values())shuffle(group);
  const unitsInRound=shuffle([...groups.keys()]),selected=[];
  while(selected.length<limit){
   let added=false;
   for(const unit of unitsInRound){
    const group=groups.get(unit);
    if(group.length){selected.push(group.pop());added=true;}
    if(selected.length>=limit)break;
   }
   if(!added)break;
  }
  return selected;
 }
 function startQuiz(){
  const selected=$("bmLcUnitFilter").value;
  const pool=questions.map((q,i)=>({q,i})).filter(x=>selected==="all"||x.q.unit===Number(selected)).map(x=>x.i);
  if(!pool.length){$("bmLcQuizStatus").textContent="這個單元目前沒有題目。";return;}
  const limit=$("bmLcQuestionLimit").value==="all"?pool.length:Number($("bmLcQuestionLimit").value);const selectedPool=selected==="all"?balancedQuestionSample(pool,Math.min(limit,pool.length)):pool.sort(()=>Math.random()-.5).slice(0,Math.min(limit,pool.length));quiz={order:selectedPool,pos:0,correct:0,answered:false,finished:false,streak:{}};
  $("bmLcQuizStatus").textContent="每題作答後會立即顯示解釋。";renderQuestion();
 }
 $("bmLcFlash").addEventListener("click",flip);$("bmLcFlash").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();flip()}});
 $("bmLcFlip").addEventListener("click",flip);$("bmLcAgain").addEventListener("click",()=>grade("again"));$("bmLcHard").addEventListener("click",()=>grade("hard"));$("bmLcGood").addEventListener("click",()=>grade("good"));$("bmLcEasy").addEventListener("click",()=>grade("easy"));$("bmLcQuizStart").addEventListener("click",startQuiz);
 $("bmLcExport").addEventListener("click",()=>{const blob=new Blob([JSON.stringify({product:"Biology Master",version:6,exportedAt:new Date().toISOString(),data},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="biology-master-learning-backup.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$("bmLcBackupStatus").textContent="備份檔已建立。"});
 $("bmLcImportBtn").addEventListener("click",()=>$("bmLcImport").click());
 $("bmLcImport").addEventListener("change",async e=>{
  const file=e.target.files&&e.target.files[0];if(!file)return;
  try{const parsed=JSON.parse(await file.text()),incoming=parsed.data;if(parsed.product!=="Biology Master"||!incoming||!incoming.mastery||!incoming.review||!Array.isArray(incoming.quizHistory))throw new Error("format");
   const version=Number(parsed.version||2),legacy=version<3,needsUnitMigration=version<5;data={mastery:needsUnitMigration?migrateIndexed(remapUnitIndexes(incoming.mastery)):incoming.mastery,review:incoming.review,quizHistory:incoming.quizHistory.slice(0,30),unitStats:needsUnitMigration?migrateIndexed(remapUnitIndexes(incoming.unitStats||{})):(incoming.unitStats||{}),wrongQuestions:Array.isArray(incoming.wrongQuestions)?incoming.wrongQuestions:[],conceptStats:incoming.conceptStats&&typeof incoming.conceptStats==="object"?incoming.conceptStats:{}};save();drawUnits();drawCard();drawOverview();renderLearningPath();renderWrongQuestions();renderDiagnosticInsights();$("bmLcBackupStatus").textContent="備份還原完成。";
  }catch(err){$("bmLcBackupStatus").textContent="匯入失敗：請選擇 Biology Master 匯出的有效 JSON 備份。"}finally{e.target.value=""}
 });
 drawConceptMap();renderLearningPath();drawUnits();drawCard();drawOverview();renderWrongQuestions();renderDiagnosticInsights();
 $("bmLcWrongRetry").addEventListener("click",startWrongQuiz);
 $("bmLcWrongClear").addEventListener("click",()=>{data.wrongQuestions=[];save();renderWrongQuestions();$("bmLcQuizStatus").textContent="錯題本已清空。"});
})();
