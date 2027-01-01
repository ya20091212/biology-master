
const chapters = [
  {title:"生命科學與生物化學",en:"Life Science & Biochemistry",desc:"生命特徵、科學方法、水與生物分子",sections:[
["生命的共同特徵","生命具有細胞性、代謝、生長與發育、感應與反應、恆定性、繁殖及演化等特徵。這些特徵需整體判斷，不能只用「會動」或「會繁殖」定義生命。病毒含有核酸並能演化，但需利用宿主細胞複製，缺乏獨立代謝系統，因此其生命地位具爭議。生物層級由小到大可整理為分子、胞器、細胞、組織、器官、器官系統、個體、族群、群集、生態系與生物圈。","層級組織是生物學的重要架構：細胞是生命基本單位；族群是同種生物在同一時間、地點的集合；群集包含不同物種族群。"],
["水與生命","水分子具極性，氧端部分帶負電、氫端部分帶正電，分子間可形成氫鍵。氫鍵造成水的凝聚性、附著性、高比熱、高汽化熱與良好溶劑能力。高比熱使水溫不易劇烈變化；汽化時帶走大量熱，有助蒸散散熱；凝聚性有助木質部水柱連續。冰的密度小於液態水，因此浮冰可隔絕下方水體。","水是極性溶劑，但非所有物質都能溶於水；非極性分子通常疏水。"],
["生物大分子","醣類由單醣組成，可提供能量或形成結構；脂質包含三酸甘油酯、磷脂與類固醇；蛋白質由胺基酸以胜肽鍵連結；核酸由核苷酸組成。縮合反應通常移除水並形成共價鍵，水解則加入水使鍵斷裂。蛋白質功能取決於胺基酸序列及其摺疊形成的立體構形。","澱粉與肝醣是儲能多醣；纖維素是植物細胞壁主要成分；磷脂具親水頭與疏水尾，形成膜的基礎。"]
],diagram:["生物組織層級","分子","胞器","細胞","組織","器官","器官系統","個體"],table:[["分子","基本單位／鍵結","主要功能"],["醣類","單醣；糖苷鍵","能量、儲存、結構"],["蛋白質","胺基酸；胜肽鍵","酵素、運輸、訊息、結構"],["脂質","脂肪酸與甘油等","長期儲能、膜、訊息"],["核酸","核苷酸；磷酸二酯鍵","遺傳資訊儲存與表現"]],terms:["Biology","Metabolism","Homeostasis","Polarity","Hydrogen bond","Macromolecule","Monomer","Polymer","Dehydration synthesis","Hydrolysis","Carbohydrate","Lipid","Protein","Nucleic acid"]},
  {title:"細胞學與胞器",en:"Cell Biology & Organelles",desc:"細胞學說、原核與真核、胞器功能",sections:[
["細胞學說與細胞觀察","細胞學說指出：所有生物由細胞構成；細胞是生命結構與功能的基本單位；新細胞來自既有細胞。光學顯微鏡適合觀察細胞整體與較大的構造，電子顯微鏡解析度更高，可觀察超微結構。放大倍率是目鏡與物鏡倍率的乘積；解析度是分辨兩個相近點的能力，兩者不同。","製作玻片時需注意切片厚度、染色與光線；顯微鏡影像通常上下左右相反。"],
["原核與真核細胞","原核細胞沒有由核膜包圍的細胞核，DNA 位於擬核區，通常沒有膜狀胞器；細菌與古菌屬原核生物。真核細胞具有細胞核及多種膜狀胞器，包括內質網、高基氏體、粒線體等。兩者皆有細胞膜、細胞質、DNA 與核糖體。","細菌細胞壁常含肽聚醣；植物細胞壁主要含纖維素；真菌細胞壁主要含幾丁質。"],
["主要胞器","細胞核儲存大部分遺傳資訊；核糖體進行蛋白質合成；粗糙內質網參與分泌蛋白與膜蛋白製造；平滑內質網參與脂質合成與解毒；高基氏體修飾、分類與包裝；溶體含水解酵素；粒線體進行有氧呼吸；葉綠體進行光合作用。","胞器不是彼此獨立的工廠，而是透過囊泡運輸與代謝網絡合作。"]
],diagram:["分泌蛋白的製造與運輸","細胞核 DNA","核糖體／粗糙內質網","運輸囊泡","高基氏體修飾包裝","分泌囊泡","細胞膜胞吐"],table:[["構造","是否有膜","主要功能"],["核糖體","無","轉譯、合成多肽"],["粒線體","雙層膜","有氧呼吸、ATP 生成"],["葉綠體","雙層膜","光合作用、碳固定"],["高基氏體","單層膜囊","修飾與分類蛋白質"],["溶體","單層膜","胞內消化與回收"]],terms:["Cell theory","Prokaryote","Eukaryote","Nucleus","Nucleolus","Ribosome","Rough endoplasmic reticulum","Smooth endoplasmic reticulum","Golgi apparatus","Lysosome","Mitochondrion","Chloroplast","Cytoskeleton","Vesicle","Cilia","Flagellum"]},
  {title:"細胞膜與物質運輸",en:"Cell Membranes & Transport",desc:"流動鑲嵌模型、擴散、滲透與主動運輸",sections:[
["流動鑲嵌模型","細胞膜主要由磷脂雙層、膜蛋白、膽固醇與醣類構成。磷脂親水頭朝向水相，疏水尾朝向膜內部。膜具有選擇性通透性：小型非極性分子較容易直接通過，離子與大型極性分子通常需要膜蛋白。膜蛋白可作為通道、載體、受器、酵素或細胞辨識標記。","膽固醇可調節動物細胞膜流動性；膜不是靜態牆壁，脂質與部分蛋白可在膜平面移動。"],
["被動運輸","被動運輸不直接消耗細胞 ATP，物質沿其電化學梯度移動。簡單擴散不需膜蛋白；促進性擴散需通道或載體；滲透作用是水跨選擇性通透膜的淨移動。水勢差可解釋水移動方向，溶質濃度與壓力皆會影響水勢。","高張溶液使動物細胞失水；低張溶液使水進入；等張環境中水分子仍持續雙向移動，但無淨移動。"],
["主動運輸與胞運輸","主動運輸可逆濃度或電化學梯度運送物質，需能量直接或間接支持。鈉鉀幫浦每次水解 ATP，通常將 3 個 Na⁺送出、2 個 K⁺送入。胞吞作用將物質包入囊泡；胞吐作用使囊泡與細胞膜融合並釋放內容物。","次級主動運輸利用另一種離子梯度儲存的能量，例如鈉離子梯度驅動葡萄糖共同運輸。"]
],diagram:["跨膜運輸方式","簡單擴散：高濃度 → 低濃度","促進性擴散：經通道／載體，順梯度","主動運輸：逆梯度，需能量","胞吞：膜內陷形成囊泡","胞吐：囊泡融合釋放"],table:[["運輸方式","方向","膜蛋白／能量"],["簡單擴散","順梯度","不需蛋白、不直接耗 ATP"],["促進性擴散","順梯度","需要通道或載體"],["主動運輸","可逆梯度","需要能量與運輸蛋白"],["滲透作用","水沿水勢梯度","需選擇性通透膜"]],terms:["Fluid mosaic model","Phospholipid bilayer","Selective permeability","Simple diffusion","Facilitated diffusion","Osmosis","Aquaporin","Active transport","Electrochemical gradient","Sodium-potassium pump","Endocytosis","Exocytosis","Hypertonic","Hypotonic","Isotonic"]},
  {title:"酵素、細胞呼吸與發酵",en:"Enzymes, Cellular Respiration & Fermentation",desc:"酵素作用、糖解、有氧呼吸與無氧代謝",sections:[
["酵素與反應速率","酵素是生物催化劑，通常為蛋白質，可降低活化能、加快反應速率，但不改變反應的自由能變化與平衡常數。受質與活性部位結合形成酵素—受質複合體。溫度、pH、受質濃度、酵素濃度、抑制劑與輔因子都會影響酵素活性。","競爭性抑制劑與受質競爭活性部位；非競爭性抑制可藉由結合其他位置改變酵素功能。"],
["細胞呼吸總覽","細胞呼吸將有機分子的化學能轉移至 ATP。糖解作用在細胞質進行，葡萄糖分解為兩個丙酮酸，淨得 2 ATP 與 2 NADH。真核細胞有氧呼吸後續主要在線粒體進行：丙酮酸氧化形成乙醯輔酶 A，檸檬酸循環產生 CO₂、NADH、FADH₂，電子傳遞鏈與化學滲透作用形成大量 ATP。","氧氣是電子傳遞鏈末端電子接受者，與電子及質子形成水；氧氣不是糖解作用的直接反應物。"],
["發酵與能量比較","缺氧或無粒線體的情況下，細胞可利用發酵再生 NAD⁺，使糖解作用持續。乳酸發酵將丙酮酸還原為乳酸；酒精發酵產生乙醇與 CO₂。發酵本身不額外產生 ATP，主要 ATP 仍來自糖解作用。","有氧呼吸每個葡萄糖的 ATP 產量依細胞與計算方式而異；考題應注意題目採用的估算前提。"]
],diagram:["有氧細胞呼吸流程","糖解作用：細胞質，葡萄糖 → 丙酮酸","丙酮酸氧化：乙醯輔酶 A","檸檬酸循環：產生 CO₂、NADH、FADH₂","電子傳遞鏈：內膜建立 H⁺梯度","ATP 合成酶：化學滲透產生 ATP"],table:[["階段","位置（真核）","主要產物"],["糖解作用","細胞質","丙酮酸、淨 2 ATP、NADH"],["丙酮酸氧化","粒線體基質","乙醯輔酶 A、CO₂、NADH"],["檸檬酸循環","粒線體基質","CO₂、NADH、FADH₂、少量 ATP"],["電子傳遞與化學滲透","粒線體內膜","大部分 ATP、水"]],terms:["Enzyme","Activation energy","Active site","Substrate","Competitive inhibitor","Allosteric regulation","Cellular respiration","Glycolysis","Pyruvate oxidation","Citric acid cycle","Krebs cycle","Electron transport chain","Oxidative phosphorylation","Chemiosmosis","ATP synthase","Fermentation","Lactic acid fermentation","Alcoholic fermentation"]},
  {title:"光合作用與植物能量轉換",en:"Photosynthesis",desc:"葉綠體、光反應、碳反應與環境因素",sections:[
["光合作用概念","光合作用將光能轉為化學能，利用 CO₂ 合成醣類。總反應的簡化表示為：6CO₂ + 6H₂O + 光能 → C₆H₁₂O₆ + 6O₂。釋出的氧氣來自水的光解，而非二氧化碳。葉綠體類囊體膜含光系統與電子傳遞鏈；基質是卡爾文循環進行處。","光合作用與細胞呼吸並非完全相反的單一反應；兩者的反應路徑、胞器位置與能量轉換方式不同。"],
["光反應","光系統 II 吸收光能，補充電子的來源是水分解，釋出氧氣、質子與電子。電子沿傳遞鏈移動，建立質子梯度，ATP 合成酶產生 ATP；光系統 I 再次激發電子，最終將 NADP⁺還原為 NADPH。","光反應主要提供 ATP 與 NADPH，供卡爾文循環使用。"],
["卡爾文循環與碳固定","卡爾文循環在葉綠體基質進行，可分為碳固定、還原與 RuBP 再生。Rubisco 催化 CO₂ 與 RuBP 結合，形成 3-PGA；ATP 與 NADPH 參與還原反應，產生 G3P。部分 G3P 可用於合成醣類，其餘用於再生 RuBP。","C₃植物直接進行卡爾文循環；C₄植物與景天酸代謝植物（CAM）具有減少光呼吸或節水的適應策略。"]
],diagram:["光合作用能量與物質流","光能 + H₂O","光反應（類囊體膜）","ATP + NADPH + O₂","CO₂","卡爾文循環（基質）","G3P → 醣類"],table:[["比較","光反應","卡爾文循環"],["位置","類囊體膜","葉綠體基質"],["主要輸入","光、水、ADP、NADP⁺","CO₂、ATP、NADPH"],["主要輸出","O₂、ATP、NADPH","G3P、ADP、NADP⁺"],["功能","轉換光能並產生還原力","固定碳並形成有機物"]],terms:["Photosynthesis","Chlorophyll","Chloroplast","Thylakoid","Stroma","Photosystem II","Photosystem I","Photolysis","Calvin cycle","Carbon fixation","Rubisco","RuBP","3-PGA","G3P","Photorespiration","C4 pathway","CAM pathway"]},
  {title:"細胞週期、分裂與生殖",en:"Cell Cycle, Division & Reproduction",desc:"有絲分裂、減數分裂、配子與受精",sections:[
["細胞週期","細胞週期包含間期與分裂期。間期由 G₁、S、G₂組成；S 期進行 DNA 複製。分裂期包括核分裂與細胞質分裂。檢查點可監控 DNA 是否完整複製、染色體是否正確連接紡錘絲等。失去細胞週期調控可能造成細胞不正常增殖。","DNA 複製後染色體數目不因此加倍；每條染色體由兩條姊妹染色分體構成。"],
["有絲分裂","有絲分裂使一個母細胞形成兩個遺傳資訊大致相同的子細胞。前期染色體凝縮、紡錘體形成；中期染色體排列赤道板；後期姊妹染色分體分離；末期核膜重建，接著細胞質分裂。","有絲分裂用於生長、組織修補及部分生物的無性生殖。"],
["減數分裂與遺傳變異","減數分裂包含連續兩次分裂，DNA 只在第一次分裂前複製一次。減數第一次分裂分離同源染色體；前期 I 可發生互換；中期 I 同源染色體排列方向隨機，造成獨立分配。第二次分裂分離姊妹染色分體，形成單套細胞。","減數分裂的變異來源包含互換、獨立分配及隨機受精。"]
],diagram:["減數分裂的染色體套數變化","二倍體生殖母細胞（2n）","DNA 複製","減數分裂 I：同源染色體分離","兩個單套細胞（n；染色體仍複製）","減數分裂 II：姊妹染色分體分離","四個單套細胞（n）"],table:[["特徵","有絲分裂","減數分裂"],["分裂次數","1 次","2 次"],["子細胞數","通常 2 個","通常 4 個"],["染色體套數","通常維持","減半"],["同源染色體配對","不會","前期 I 會"],["主要功能","生長、修補","形成配子／孢子、增加變異"]],terms:["Cell cycle","Interphase","Mitosis","Meiosis","Chromosome","Sister chromatid","Homologous chromosomes","Synapsis","Crossing over","Independent assortment","Spindle fiber","Checkpoint","Gamete","Fertilization"]},
  {title:"遺傳學與孟德爾定律",en:"Genetics & Mendelian Inheritance",desc:"基因、等位基因、分離律、獨立分配與系譜",sections:[
["基本遺傳概念","基因是遺傳資訊的功能單位；等位基因是同一基因座的不同版本。基因型描述等位基因組合，表現型是可觀察特徵，受到基因型與環境交互影響。純合子具有相同等位基因，雜合子具有不同等位基因。顯性不代表常見、較強或較有利。","完全顯性下，雜合子表現顯性表型；不完全顯性呈現中間表型；共顯性則兩種等位基因產物都可表現。"],
["孟德爾定律","分離律：形成配子時，一對等位基因分離，每個配子只獲得其中一個。獨立分配律：不同基因對在形成配子時獨立分配，但若基因位於同一染色體且距離近，可能呈現連鎖。單因子雜交在完全顯性且基因型符合條件時，F₂表型常見 3:1；雙因子雜交常見 9:3:3:1。","比例必須建立在親代基因型、顯隱性關係、基因是否連鎖等假設上，不能無條件套用。"],
["性聯遺傳與系譜","X 聯遺傳基因位於 X 染色體，男性通常只有一份 X 染色體上的等位基因，因此隱性性狀較容易表現。系譜圖可藉由性別分布、代代出現與親子關係推測遺傳模式。粒線體遺傳通常由母系傳遞。","基因連鎖與互換頻率可用來估算基因間距；重組率越高通常表示基因距離越遠，但最高約為 50%。"]
],diagram:["單因子雜交示意","親代：Aa × Aa","配子：A、a × A、a","子代：AA、Aa、Aa、aa","基因型比例 1:2:1","完全顯性表型比例 3:1"],table:[["遺傳模式","雜合子表現","例示"],["完全顯性","只呈現顯性表型","豌豆高莖／矮莖經典模型"],["不完全顯性","中間型","紅花 × 白花形成粉紅花"],["共顯性","兩種特徵同時表現","ABO 血型中的 IA 與 IB"],["多等位基因","族群中同一基因有多種等位基因","ABO 血型"],["多基因遺傳","多個基因共同影響性狀","身高等連續變異性狀"]],terms:["Gene","Allele","Locus","Genotype","Phenotype","Homozygous","Heterozygous","Dominant","Recessive","Segregation","Independent assortment","Incomplete dominance","Codominance","Sex-linked inheritance","Pedigree","Linkage","Recombination frequency"]},
  {title:"分子生物學：DNA、RNA 與蛋白質",en:"Molecular Biology",desc:"DNA 複製、轉錄、RNA 加工、轉譯與突變修復",sections:[
["DNA 結構與複製","DNA 是由核苷酸構成的雙股反向平行螺旋。A 與 T 配對，G 與 C 配對。半保留複製代表每條新 DNA 分子含一股親代股與一股新合成股。解旋酶分開雙股，DNA 聚合酶依模板添加核苷酸，連接酶連接岡崎片段。","DNA 聚合酶通常只能沿新股 5′→3′方向合成，因此複製具有前導股與落後股。"],
["轉錄與 RNA 加工","轉錄由 RNA 聚合酶以 DNA 模板股合成 RNA。真核生物初級轉錄本通常需經 5′端加帽、3′端加 poly-A 尾及剪接，移除內含子並連接外顯子，形成成熟 mRNA。","不同剪接方式可使同一基因產生不同 mRNA，增加蛋白質多樣性。"],
["轉譯與基因表現","核糖體讀取 mRNA 密碼子，tRNA 以反密碼子配對並攜帶胺基酸。起始密碼子通常為 AUG；終止密碼子包括 UAA、UAG、UGA。胺基酸依序形成多肽，之後摺疊與修飾形成具功能的蛋白質。","突變可能是沉默、錯義、無義或移碼突變；其影響取決於位置、序列及蛋白質功能。"]
,["DNA 複製的分子機制與校對","複製起點形成複製泡與複製叉；拓樸異構酶減少 DNA 解旋造成的扭轉張力，單股結合蛋白穩定分開的模板股。引子酶先合成 RNA 引子，DNA 聚合酶再延長新股。前導股連續合成，落後股以岡崎片段不連續合成，之後移除引子、補上 DNA 並由連接酶封口。許多 DNA 聚合酶具有校對功能，可降低複製錯誤率。","DNA 聚合酶延長方向為 5′→3′；模板股讀取方向為 3′→5′。複製叉兩側的合成方式不同，是常見圖表題考點。"],["基因、基因組與染色質","基因是可產生功能性 RNA 或蛋白質產物的 DNA 序列；基因組是細胞或個體所含的整套遺傳物質。真核 DNA 與組蛋白形成核小體，再進一步組成染色質。染色質較鬆散的區域通常較容易被轉錄機器接近；高度凝縮區域通常較不活躍，但仍須視細胞類型與調控狀態而定。","並非所有基因都會在所有細胞中表現；不同細胞具有大致相同基因組，卻因基因表現模式不同而形成不同功能。"],["RNA 的多樣性與功能","mRNA 將蛋白質編碼資訊帶到核糖體；tRNA 攜帶胺基酸並以反密碼子辨識密碼子；rRNA 是核糖體的重要結構與催化成分。另有 miRNA、siRNA 等非編碼 RNA，可參與轉錄後調控，影響特定 mRNA 的穩定性或翻譯。","RNA 不只是 DNA 到蛋白質之間的中間產物；不同 RNA 在基因表現、催化與調控中扮演多種角色。"],["基因突變、DNA 修復與遺傳變異","突變可發生於生殖系細胞或體細胞；只有能進入下一代的生殖系變異，才會直接成為族群遺傳變異來源。點突變可能造成同義、錯義或無義變化；插入與缺失若非三的倍數，可能造成閱讀框移動。細胞具有錯配修復、鹼基切除修復與核苷酸切除修復等機制，以維持基因組穩定。","突變不必然有害，也可能中性或在特定環境下有利；效果取決於位置、細胞種類、蛋白質功能及環境。"]],diagram:["中心法則（典型資訊流）","DNA","複製 → DNA","轉錄 → RNA","轉譯 → 多肽","蛋白質功能與表現型"],table:[["過程","模板","產物","主要機制"],["DNA 複製","DNA","DNA","DNA polymerase"],["轉錄","DNA","RNA","RNA polymerase"],["轉譯","mRNA","多肽","核糖體與 tRNA"],["複製相關酵素","解旋酶、引子酶、DNA 聚合酶、連接酶","分開模板、起始合成、延長 DNA、連接片段"],["RNA 類型","mRNA、tRNA、rRNA、miRNA","編碼資訊、攜帶胺基酸、構成核糖體、調控基因表現"],["突變類型","同義、錯義、無義、移碼","依核苷酸改變及其對閱讀框／胺基酸序列的影響分類"],["DNA 修復","錯配修復、鹼基切除、核苷酸切除","辨識並修正複製或環境造成的 DNA 損傷"]],terms:["DNA","RNA","Nucleotide","Semiconservative replication","Helicase","DNA polymerase","Ligase","Leading strand","Lagging strand","Okazaki fragment","Transcription","RNA polymerase","Intron","Exon","RNA splicing","Translation","Codon","Anticodon","Start codon","Stop codon","Mutation","Frameshift","Topoisomerase","Single-strand binding protein","Primase","RNA primer","Replication fork","Replication bubble","Proofreading","Genome","Chromatin","Histone","Nucleosome","Messenger RNA (mRNA)","Transfer RNA (tRNA)","Ribosomal RNA (rRNA)","MicroRNA (miRNA)","Small interfering RNA (siRNA)","Synonymous mutation","Missense mutation","Nonsense mutation","Frameshift mutation","Mismatch repair","Base excision repair","Nucleotide excision repair"]},
  {"title":"植物的生殖、發育與世代交替","en":"Plant Reproduction, Development & Alternation of Generations","desc":"花的構造、配子形成、雙重受精、種子果實與世代交替","sections":[["植物生活史與世代交替（Plant Life Cycles）","陸生植物具有世代交替（alternation of generations）：單套配子體（gametophyte, n）經有絲分裂產生配子；受精形成雙套合子（zygote, 2n），發育成孢子體（sporophyte, 2n）；孢子體中的孢子母細胞經減數分裂形成單套孢子（spore, n），孢子再經有絲分裂發育成配子體。被子植物的孢子體是主要可見世代，配子體高度縮小。","孢子由減數分裂形成，配子通常由配子體經有絲分裂形成；不要把孢子與配子混為一談。"],["花的構造與功能（Flower Structure and Function）","典型花由萼片（sepals）、花瓣（petals）、雄蕊（stamens）與雌蕊／心皮（pistil/carpel）構成。雄蕊包含花絲與花藥，花藥內有小孢子囊；雌蕊包含柱頭、花柱與子房，子房內有胚珠（ovule）。花的構造與授粉方式、胚珠保護及種子形成密切相關。","花粉落在同種植物相容的柱頭上稱為授粉（pollination）；授粉不是受精。"],["花粉與胚囊形成（Pollen and Embryo Sac Formation）","花藥中的小孢子母細胞（microspore mother cells, 2n）經減數分裂形成四個單套小孢子（microspores, n）；小孢子經有絲分裂形成花粉粒，通常含營養細胞與生殖細胞，生殖細胞再分裂形成兩個精細胞。胚珠中的大孢子母細胞（megaspore mother cell, 2n）經減數分裂形成大孢子，其中通常一個存活並經有絲分裂形成胚囊（embryo sac）。","花粉粒是雄配子體，不是精細胞本身；胚囊是雌配子體，內含卵細胞與中央細胞。"],["授粉、花粉管與雙重受精（Pollination and Double Fertilization）","花粉粒萌發後形成花粉管，沿花柱向胚珠生長並運送兩個精細胞。被子植物的雙重受精（double fertilization）包含：一個精細胞與卵細胞結合形成二倍體合子（2n）；另一個精細胞與中央細胞中的兩個極核結合，通常形成三倍體胚乳（endosperm, 3n）。","合子發育成胚（embryo），胚乳主要提供發育中的胚養分；兩次融合的對象與倍數不同。"],["種子、果實與萌發（Seeds, Fruits and Germination）","受精後胚珠發育成種子，子房通常發育成果實。種子包含胚、種皮與常見的儲藏組織；胚具有胚根、胚芽與子葉。種子萌發需要適當水分、氧氣與溫度，部分植物還需要光照或低溫處理解除休眠。果實可協助種子保護與散播。","種子來自胚珠，果實主要由子房發育；果實不等同於種子。"],["植物生殖策略與環境（Reproductive Strategies and Environment）","植物可透過自花授粉、異花授粉、無性繁殖與營養繁殖等方式繁殖。風媒花常具有較輕且量多的花粉，蟲媒花常以顏色、氣味與花蜜吸引傳粉者。無性繁殖可快速保留親代基因型，但有性生殖透過減數分裂與受精增加基因組合多樣性。","授粉媒介與花部特徵常呈現適應關係，但不能只依單一外觀特徵推斷唯一授粉方式。"]],"terms":["Alternation of generations","Sporophyte","Gametophyte","Microspore","Megaspore","Pollen grain","Embryo sac","Ovule","Double fertilization","Endosperm","Zygote","Pollination","Pollen tube","Seed coat","Cotyledon","Fruit"],"diagram":["被子植物世代交替與雙重受精","孢子體 2n｜花藥與胚珠","減數分裂｜形成小孢子與大孢子 n","有絲分裂｜形成花粉粒與胚囊","授粉與花粉管生長｜兩個精細胞","雙重受精｜合子 2n ＋ 胚乳 3n","胚珠形成種子｜子房形成果實"],"table":[["構造／細胞 Structure","染色體套數 Ploidy","主要功能 Function"],["小孢子母細胞 Microspore mother cell","2n","減數分裂形成小孢子｜Produces microspores by meiosis"],["小孢子 Microspore","n","發育為雄配子體｜Develops into the male gametophyte"],["胚囊 Embryo sac","n（細胞核依階段而異）","雌配子體，含卵細胞｜Female gametophyte containing the egg"],["合子 Zygote","2n","發育成胚｜Develops into the embryo"],["胚乳 Endosperm","通常 3n","提供胚發育所需養分｜Nourishes the developing embryo"]]},
  {"title":"基因表現調控與表觀遺傳","en":"Gene Expression Regulation & Epigenetics","desc":"原核與真核基因調控、轉錄因子、染色質、非編碼 RNA 與表觀遺傳","sections":[["基因表現與調控層級（Gene Expression and Regulatory Levels）","基因表現（gene expression）是遺傳資訊產生功能性 RNA 或蛋白質的過程。細胞可在染色質可近性、轉錄起始、RNA 加工與穩定性、轉譯效率及蛋白質修飾等層級調節表現量。不同細胞雖多具有相同基因組，仍能因調控網路不同而形成不同細胞型態與功能。","基因存在不代表基因一定正在表現；細胞分化多由選擇性基因表現造成，而非每種細胞擁有完全不同的 DNA。"],["原核生物操縱組（Prokaryotic Operons）","原核生物常以操縱組（operon）協調功能相關基因的轉錄。乳糖操縱組（lac operon）在乳糖存在時，異乳糖與抑制蛋白結合，使其離開操縱區；當葡萄糖低時，cAMP-CAP 複合體可增強轉錄。色胺酸操縱組（trp operon）則屬可抑制型系統，色胺酸充足時可作為輔阻遏物促進抑制蛋白結合 DNA。","lac operon 同時受乳糖與葡萄糖狀態影響；trp operon 主要依細胞內色胺酸供應調節。"],["真核轉錄調控（Eukaryotic Transcription Regulation）","真核基因的轉錄起始需啟動子（promoter）、一般轉錄因子（general transcription factors）及 RNA 聚合酶協同作用。增強子（enhancer）可與特定轉錄因子結合，透過 DNA 彎曲與媒介體複合體影響轉錄起始；沉默子（silencer）則可招募抑制性調控蛋白。不同細胞表現不同轉錄因子組合，形成細胞特異性的基因表現。","增強子不一定緊鄰基因；其作用可透過染色質三維結構影響遠端啟動子。"],["染色質重塑與組蛋白修飾（Chromatin Remodeling and Histone Modification）","DNA 與組蛋白形成核小體（nucleosome）。染色質較鬆散時，轉錄因子較容易接近 DNA；染色質緊密時，基因通常較不易轉錄。組蛋白乙醯化常與染色質開放及轉錄活化相關；特定組蛋白甲基化則可能促進或抑制轉錄，需依修飾位置判斷。染色質重塑複合體可移動或重新排列核小體。","不能把所有組蛋白甲基化都視為抑制；效果取決於被修飾的胺基酸位置與細胞情境。"],["DNA 甲基化與表觀遺傳（DNA Methylation and Epigenetics）","表觀遺傳（epigenetics）指不改變 DNA 核苷酸序列，卻能穩定影響基因表現並在細胞分裂中維持的調控狀態。脊椎動物啟動子附近 CpG 位點的 DNA 甲基化常與轉錄抑制相關。DNA 甲基化、組蛋白修飾與非編碼 RNA 可共同調節染色質狀態；部分表觀遺傳標記可在細胞分裂後被複製維持。","表觀遺傳不是 DNA 序列突變；環境可能影響表觀遺傳狀態，但不能簡化為所有後天變化都會遺傳給後代。"],["RNA 層級調控與基因沉默（RNA-Level Regulation and Gene Silencing）","真核細胞可透過選擇性剪接（alternative splicing）產生不同 mRNA 轉錄本；microRNA（miRNA）與小干擾 RNA（siRNA）可導引 RNA 誘導沉默複合體辨識目標 mRNA，促進其降解或抑制轉譯。mRNA 的加帽、加尾、輸出、定位與穩定性也會影響最終蛋白質產量。","同一基因可透過選擇性剪接產生多種蛋白質異構型；RNA 調控不一定改變 DNA 序列。"],["細胞訊息與基因調控（Cell Signaling and Gene Regulation）","細胞外訊號分子與受器結合後，可透過訊息傳遞路徑調節轉錄因子活性。例如類固醇激素可與細胞內受器結合，形成的複合體直接影響特定基因轉錄；其他訊號則可透過磷酸化級聯改變轉錄因子進入細胞核或結合 DNA 的能力。","訊號傳遞與基因調控彼此連結；同一訊號在不同細胞可能因受器與轉錄因子不同而產生不同反應。"],["基因調控實驗與資料判讀（Experimental Analysis of Gene Regulation）","基因表現可透過 RT-qPCR 測量特定 RNA 相對量、RNA sequencing 比較轉錄體、Western blot 檢測蛋白質量，或 reporter assay 評估調控序列活性。實驗需設置適當內參與陰性／陽性對照，並區分 RNA 增加是否真的導致蛋白質增加。","mRNA 量與蛋白質量不一定呈線性關係；轉譯效率、蛋白質降解與修飾都會影響最終表現。"]],"terms":["Gene expression","Operon","Promoter","Operator","Enhancer","Silencer","Transcription factor","Chromatin","Nucleosome","Histone acetylation","Histone methylation","DNA methylation","Epigenetics","Alternative splicing","microRNA","siRNA","RNA-induced silencing complex","Reporter assay","RT-qPCR","Transcriptome"],"diagram":["真核基因表現調控層級","染色質可近性｜DNA 甲基化與組蛋白修飾","轉錄起始｜啟動子、增強子與轉錄因子","RNA 加工｜選擇性剪接與非編碼 RNA","mRNA 穩定性與轉譯效率","蛋白質修飾、定位與降解","細胞表型與功能輸出"],"table":[["調控層級 Regulatory level","代表機制 Example","可能結果 Outcome"],["染色質 Chromatin","DNA 甲基化、組蛋白修飾｜DNA methylation, histone marks","改變 DNA 可近性｜Changes DNA accessibility"],["轉錄 Transcription","轉錄因子、增強子｜Transcription factors, enhancers","改變 RNA 合成速率｜Changes RNA synthesis"],["RNA 加工 RNA processing","選擇性剪接｜Alternative splicing","產生不同轉錄本｜Produces transcript variants"],["RNA 穩定性 RNA stability","miRNA、RNA 降解｜miRNA, RNA decay","改變 mRNA 可用量｜Changes mRNA availability"],["轉譯 Translation","起始因子與核糖體調控｜Initiation factors, ribosomes","改變蛋白質合成量｜Changes protein synthesis"],["蛋白質 Protein","磷酸化、泛素化｜Phosphorylation, ubiquitination","改變活性、定位或壽命｜Changes activity, location or lifetime"]]},
  {title:"生物科技與基因工程",en:"Biotechnology & Genetic Engineering",desc:"PCR、電泳、限制酶、重組 DNA 與基因編輯",sections:[
["DNA 分析技術","PCR 利用引子、耐熱 DNA 聚合酶與核苷酸，經變性、引子黏合、延伸反覆擴增目標 DNA。凝膠電泳依核酸大小與電荷特性分離片段；DNA 帶負電，在電場中朝正極移動，小片段通常移動較快。","電泳判讀需比較 DNA ladder；條帶位置反映片段大小，亮度可粗略反映 DNA 量。"],
["重組 DNA 與基因表現","限制酶可辨識特定 DNA 序列並切割，DNA 連接酶可連接片段。將目標基因放入載體（如質體），可形成重組 DNA，再導入宿主細胞進行複製或表現。表現載體需考慮啟動子、選殖標記及宿主相容性。","基因轉殖不等於基因編輯；前者引入或表現外來基因，後者可針對基因組特定位置進行改變。"],
["基因編輯與倫理","CRISPR-Cas 系統利用導引 RNA 將 Cas 蛋白帶到目標序列，造成 DNA 切割，再由細胞修復機制產生改變。應用包括研究基因功能、作物改良及潛在醫療用途；同時須評估脫靶效應、生態風險、公平性與生殖系細胞編輯倫理。","科學判讀需區分技術可行性、臨床有效性與倫理可接受性。"]
],diagram:["PCR 三個循環步驟","變性：雙股 DNA 分開","引子黏合：primer 配對模板","延伸：DNA polymerase 合成新股","重複循環 → 目標片段大量增加"],table:[["技術","核心原理","常見用途"],["PCR","體外擴增特定 DNA","病原檢測、基因分析"],["凝膠電泳","依片段大小分離 DNA","比較 DNA 片段"],["限制酶","辨識特定序列並切割","製備 DNA 片段"],["DNA 連接酶","連接 DNA 片段","製造重組 DNA"],["CRISPR-Cas","導引序列定位並編輯 DNA","基因功能研究與編輯"]],terms:["Biotechnology","PCR","Primer","Denaturation","Annealing","Extension","Gel electrophoresis","DNA ladder","Restriction enzyme","DNA ligase","Plasmid vector","Recombinant DNA","Transformation","Selectable marker","CRISPR-Cas9","Guide RNA","Off-target effect"]},
  {title:"消化與營養吸收",en:"Digestion & Nutrient Absorption",desc:"消化道、消化酵素、小腸吸收與肝胰功能",sections:[
["消化系統總覽","消化是將食物分解成可吸收的小分子；吸收則是小分子穿過消化道上皮進入血液或淋巴。消化道依序為口腔、咽、食道、胃、小腸、大腸、直腸與肛門。附屬器官包括唾液腺、肝臟、膽囊與胰臟。食物沿消化道移動主要靠蠕動。","機械性消化改變食物大小與表面積；化學性消化透過酵素水解大分子。膽汁不是酵素，主要乳化脂肪。"],
["各部位的消化作用","口腔以咀嚼進行機械性消化，唾液澱粉酶開始分解澱粉。胃以攪拌與胃酸提供酸性環境，胃蛋白酶開始蛋白質消化。小腸是大部分化學消化與吸收的主要場所；胰液含澱粉酶、脂肪酶、蛋白酶及碳酸氫根。膽汁由肝臟製造、膽囊儲存與濃縮，協助脂肪乳化。","胃酸可殺菌並使蛋白質變性；胃黏膜以黏液與碳酸氫根等機制保護自身。"],
["小腸吸收與大腸功能","小腸具有環狀皺襞、絨毛與微絨毛，增加吸收表面積。葡萄糖與胺基酸主要進入絨毛微血管，再經肝門靜脈送往肝臟；脂肪消化產物在腸上皮細胞重新組成三酸甘油酯，包裝成乳糜微粒進入乳糜管，經淋巴回流入血。大腸主要吸收水分與電解質，並含有腸道微生物。","脂溶性營養物質多與脂質吸收路徑相關；水溶性單醣與胺基酸多進入血液微血管。"]
,
["消化管壁的組織層次（Layers of the Alimentary Canal）","典型消化管壁由內向外分為黏膜層（mucosa）、黏膜下層（submucosa）、肌肉層（muscularis externa）與漿膜／外膜（serosa / adventitia）。黏膜含上皮、固有層與黏膜肌；黏膜下層含血管、淋巴管與神經叢；肌肉層通常由內環肌、外縱肌構成，胃另有斜肌。肌間神經叢（myenteric plexus）主要調控運動，黏膜下神經叢（submucosal plexus）參與分泌與局部血流調節。","不要把絨毛、微絨毛與環狀皺襞混為一談：環狀皺襞是黏膜與黏膜下層形成的皺褶；絨毛是黏膜突起；微絨毛是上皮細胞頂端細胞膜的微小突起。"],
["消化運動：蠕動與分節（Peristalsis and Segmentation）","蠕動（peristalsis）是沿消化道方向推進內容物的協調收縮，通常由食團後方環肌收縮、前方相對舒張形成推進。分節運動（segmentation）主要在小腸發生，以局部交替收縮混合食糜、增加食糜與消化液及黏膜的接觸，不以長距離推進為主要目的。胃也會攪拌並逐步控制食糜經幽門進入十二指腸。","蠕動偏向推進；分節偏向混合。兩者不是同一種運動，也不是所有腸段都以相同方式運作。"],
["醣類、蛋白質與脂質的吸收機制（Molecular Absorption）","葡萄糖與半乳糖由腸腔側 SGLT1 與 Na⁺共同運輸進入腸上皮，細胞基底側 Na⁺/K⁺-ATPase 維持低 Na⁺梯度；果糖由 GLUT5 易化擴散進入，三種單醣可經 GLUT2 離開上皮進入絨毛微血管。胺基酸多利用 Na⁺依賴型載體；二胜肽、三胜肽可經 H⁺依賴型 PepT1 進入細胞，再由細胞內肽酶分解。長鏈脂肪酸與單酸甘油酯形成混合微膠粒抵達刷狀緣，進入上皮後重新合成三酸甘油酯並包裝成乳糜微粒，經胞吐進入乳糜管；短鏈及部分中鏈脂肪酸則較容易直接進入門脈血液。","SGLT1 是次級主動運輸，不是直接水解 ATP；真正維持 Na⁺梯度的是基底側 Na⁺/K⁺-ATPase。乳糜微粒走淋巴路徑，並非直接進入絨毛微血管。"],
["消化液分泌的神經與激素調節（Neural and Hormonal Regulation）","唾液分泌主要受自主神經反射調節，味覺、咀嚼及食物相關線索可啟動延腦唾液核；副交感刺激通常增加大量水樣唾液。胃泌素（gastrin）促進胃酸分泌及胃活動；十二指腸受到酸刺激後釋放分泌素（secretin），促進胰液與膽管分泌富含 HCO₃⁻ 的液體；脂肪與胺基酸刺激膽囊收縮素（CCK），促進胰酵素分泌、膽囊收縮及膽汁進入十二指腸。腸道訊號也會抑制胃排空，協調消化速度。","分泌素主要回應酸；CCK 主要回應脂肪與蛋白質消化產物。膽汁由肝臟持續製造，膽囊負責儲存與濃縮，進食後由 CCK 促進釋放。"],
["消化系統疾病與生理失衡（Digestive Disorders）","胃食道逆流（GERD）與下食道括約肌屏障功能不足有關；消化性潰瘍常與幽門螺旋桿菌（Helicobacter pylori）感染或 NSAIDs 使用相關；膽結石可與膽汁成分失衡及膽囊排空等因素相關；乳糖不耐症通常源於小腸刷狀緣乳糖酶不足，未消化乳糖進入大腸後被細菌發酵並造成滲透性水分滯留。末端迴腸受損可能影響維生素 B₁₂ 與膽鹽再吸收；大腸病變則可能影響水分回收及排便。","把症狀、受影響的器官、缺失的酵素或運輸機制連結起來，是判讀消化系統疾病題的核心。"]],diagram:["食物消化與吸收路徑","口腔：咀嚼、澱粉初步分解","胃：胃酸、胃蛋白酶","小腸：胰液＋膽汁＋腸液","醣／胺基酸 → 微血管 → 肝門靜脈","脂質 → 乳糜微粒 → 乳糜管 → 淋巴","大腸：水與電解質吸收"],table:[["器官／分泌物","主要成分或作用","主要消化／吸收功能"],["唾液","唾液澱粉酶","開始澱粉消化"],["胃液","鹽酸、胃蛋白酶","蛋白質初步消化"],["膽汁","膽鹽","乳化脂肪，不是酵素"],["胰液","澱粉酶、脂肪酶、蛋白酶、HCO₃⁻","小腸內重要化學消化"],["小腸","絨毛、微絨毛","大部分營養吸收"],["大腸","腸道菌相","水與電解質吸收"]],terms:["Digestion","Absorption","Peristalsis","Mechanical digestion","Chemical digestion","Salivary amylase","Pepsin","Hydrochloric acid","Bile","Emulsification","Pancreas","Pancreatic juice","Small intestine","Villus","Microvillus","Hepatic portal vein","Lacteal","Chylomicron","Large intestine","Gut microbiota"]},
  {title:"呼吸與氣體交換",en:"Respiration & Gas Exchange",desc:"呼吸道、肺泡、氣體分壓、血紅素與細胞呼吸區別",sections:[
["呼吸系統構造與通氣","空氣經鼻腔、咽、喉、氣管、支氣管、細支氣管到肺泡。肺泡壁薄、表面積大、周圍密布微血管，適合氣體交換。吸氣時橫膈收縮下降、胸腔容積增加、肺內壓降低，空氣流入；平靜呼氣時橫膈放鬆，胸腔容積減少，肺內壓上升，空氣流出。","呼吸（ventilation）是空氣進出肺；氣體交換是 O₂與 CO₂跨膜擴散；細胞呼吸則是細胞利用有機物產生 ATP，三者不可混為一談。"],
["氣體交換與運輸","氣體沿分壓梯度擴散。肺泡氧分壓高於肺微血管血液，氧進入血液並大多與血紅素結合；組織氧分壓較低，氧釋放至細胞。二氧化碳多以碳酸氫根形式在血漿運輸，部分溶於血漿或與血紅素結合。","血液 CO₂增加通常使 pH 下降，促進血紅素釋氧（波耳效應）；活躍組織常有較高 CO₂、較低 pH 與較高溫度。"],
["呼吸調節與健康","延腦與橋腦的呼吸中樞參與調節呼吸節律；血液 CO₂及其造成的 pH 變化是重要調控訊號。肺泡表面活性劑可降低表面張力，避免肺泡塌陷。吸菸與空氣污染會損害呼吸道與肺泡，影響氣體交換效率。","呼吸速率與深度會因運動、代謝需求及血液氣體變化調整。"]
],diagram:["吸氣與呼氣的壓力變化","吸氣：橫膈收縮下降","胸腔容積增加","肺內壓低於大氣壓","空氣流入肺泡","呼氣：橫膈放鬆上升","胸腔容積減少、肺內壓上升，空氣流出"],table:[["比較","吸氣","平靜呼氣"],["橫膈","收縮、下降","放鬆、上升"],["胸腔容積","增加","減少"],["肺內壓","下降","上升"],["空氣流向","流入肺","流出肺"]],terms:["Respiratory system","Ventilation","Trachea","Bronchus","Bronchiole","Alveolus","Gas exchange","Partial pressure","Diffusion","Hemoglobin","Oxyhemoglobin","Bicarbonate ion","Bohr effect","Diaphragm","Surfactant","Medulla oblongata"]},
  {title:"循環系統與血液",en:"Circulatory System & Blood",desc:"心臟構造、雙循環、血管、血液成分與凝血",sections:[
["心臟與血液循環","人體為封閉式雙循環。肺循環：右心室將缺氧血送至肺，肺部氣體交換後回到左心房；體循環：左心室將含氧血送往全身，再回到右心房。心臟瓣膜防止血液逆流。動脈是離開心臟的血管，靜脈是回到心臟的血管，與含氧量不是絕對等同。","肺動脈運送缺氧血、肺靜脈運送含氧血，是判斷動靜脈定義的重要例外。"],
["血管與血壓","動脈壁較厚且具彈性，承受較高壓力；小動脈可藉平滑肌調節血流阻力；微血管壁薄，利於物質交換；靜脈壓較低，常有瓣膜協助回流。血壓受心輸出量、周邊阻力、血容量與血管彈性影響。","微血管端的液體交換受靜水壓與膠體滲透壓影響；淋巴系統回收部分組織液。"],
["血液成分","血漿運送營養、激素、代謝物與熱；紅血球含血紅素運氧；白血球參與免疫防禦；血小板參與止血。凝血過程涉及血小板栓塞及凝血因子形成纖維蛋白網。","血球由紅骨髓造血；血型抗原與抗體反應需注意 ABO 與 Rh 系統。"]
],diagram:["人體雙循環","右心室","肺動脈","肺部：排 CO₂、吸 O₂","肺靜脈","左心房 → 左心室","主動脈 → 全身組織","上下腔靜脈 → 右心房"],table:[["血管","血流方向","結構特色"],["動脈","離開心臟","管壁厚、壓力高"],["靜脈","回到心臟","壓力低，常有瓣膜"],["微血管","連接小動脈與小靜脈","單層內皮，利於交換"]],terms:["Circulatory system","Pulmonary circulation","Systemic circulation","Atrium","Ventricle","Valve","Artery","Vein","Capillary","Blood pressure","Cardiac output","Plasma","Erythrocyte","Leukocyte","Platelet","Hemoglobin","Coagulation","Fibrin"]},
  {title:"內分泌與體內恆定",en:"Endocrine System & Homeostasis",desc:"激素、受器、負回饋、血糖與體溫調節",sections:[
["內分泌訊息傳遞","內分泌腺將激素分泌至血液，作用於具有相應受器的標的細胞。胜肽類激素通常與細胞膜受器結合，透過第二訊息傳遞；類固醇激素可穿過細胞膜並影響基因表現。激素作用取決於受器分布，而非只取決於血中濃度。","神經訊號通常較快速且定位精確；內分泌訊號常透過血液傳遞、作用較廣且時間較長。"],
["負回饋與恆定","體內恆定是維持內在環境在適當範圍。負回饋會使偏離設定範圍的變化受到抵銷，例如體溫升高促進散熱，血糖升高促進胰島素分泌。正回饋則放大原始變化，如分娩時催產素促進子宮收縮。","負回饋不是完全固定不變，而是使變數在一定範圍內波動。"],
["血糖與體溫調節","血糖升高時，胰臟 β 細胞分泌胰島素，促進細胞攝取葡萄糖及肝、肌肉合成肝醣；血糖降低時，α 細胞分泌升糖素，促進肝醣分解與糖質新生。體溫升高可藉出汗與皮膚血管擴張散熱；體溫降低則可藉顫抖與血管收縮保熱。","糖尿病涉及胰島素分泌不足、作用不良或兩者；血糖恆定是負回饋的經典例子。"]
],diagram:["血糖負回饋調節","血糖上升","胰臟 β 細胞分泌胰島素","細胞攝糖、肝肌合成肝醣","血糖下降回到正常範圍","血糖下降時：升糖素促進肝醣分解"],table:[["激素","來源","主要作用"],["胰島素","胰臟 β 細胞","降低血糖"],["升糖素","胰臟 α 細胞","升高血糖"],["ADH","下視丘合成、腦下垂體後葉釋放","增加腎臟水再吸收"],["甲狀腺素","甲狀腺","提高代謝活動"],["腎上腺素","腎上腺髓質","短期動員能量與應急反應"]],terms:["Endocrine system","Hormone","Target cell","Receptor","Negative feedback","Positive feedback","Insulin","Glucagon","Thyroxine","Adrenaline","Antidiuretic hormone","Homeostasis","Thermoregulation","Blood glucose"]},
  {title:"排泄與滲透調節",en:"Excretion & Osmoregulation",desc:"腎臟、腎元、尿液形成與水鹽平衡",sections:[
["泌尿系統與腎元","泌尿系統包含腎臟、輸尿管、膀胱與尿道。腎元是腎臟功能單位，由腎小體（腎絲球與鮑氏囊）及腎小管構成。腎絲球過濾血漿中的水與小分子；血球與大部分血漿蛋白通常留在血液中。","尿液形成可概括為過濾、再吸收與分泌；尿液不是單純由血液直接過濾而成。"],
["尿液形成","腎小管將葡萄糖、胺基酸、部分離子與水再吸收回血液；某些離子、藥物或代謝物可由血液分泌至腎小管。亨利氏環與腎髓質滲透梯度有助濃縮尿液。集合管對水的通透性受抗利尿激素調節。","健康狀況下，葡萄糖通常會被近曲小管幾乎完全再吸收；尿糖可能提示血糖過高或腎小管再吸收異常。"],
["荷爾蒙與水鹽平衡","抗利尿激素（ADH）增加集合管水通透性，使更多水回到血液、尿量減少。腎素—血管張力素—醛固酮系統參與血壓與鈉離子調節；醛固酮促進鈉再吸收並影響鉀離子排出。","腎臟亦參與酸鹼平衡、紅血球生成調節與維生素 D 活化。"]
],diagram:["腎元中的尿液形成","腎絲球過濾 → 鮑氏囊","近曲小管：大量再吸收","亨利氏環：建立滲透梯度","遠曲小管：離子調節","集合管：ADH 調節水再吸收","尿液 → 腎盂 → 輸尿管 → 膀胱"],table:[["過程","方向","例子"],["過濾","血液 → 腎小囊","水、離子、葡萄糖等小分子"],["再吸收","腎小管 → 血液","葡萄糖、胺基酸、水與離子"],["分泌","血液 → 腎小管","H⁺、K⁺、部分藥物與代謝物"]],terms:["Excretion","Kidney","Nephron","Glomerulus","Bowman's capsule","Filtration","Reabsorption","Secretion","Loop of Henle","Collecting duct","Antidiuretic hormone","Aldosterone","Renin-angiotensin-aldosterone system","Osmoregulation"]},
  {title:"神經系統與感覺",en:"Nervous System & Sensory Biology",desc:"神經元、動作電位、突觸、反射與感覺受器",sections:[
["神經系統組成","中樞神經系統包含腦與脊髓；周邊神經系統包含腦神經與脊神經。感覺神經元將訊息傳入中樞，運動神經元將訊息傳至效應器。自主神經系統調節內臟活動，可分為交感與副交感系統。","交感系統常與警覺及動員能量有關；副交感系統常與休息、消化及能量保存有關，但兩者不是簡單的完全相反開關。"],
["神經衝動與突觸","靜止膜電位由離子濃度梯度與膜通透性共同形成。達到閾值後，電壓閘控 Na⁺通道開啟造成去極化，接著 K⁺通道開啟使膜電位復極。動作電位具全有全無特性，訊號強度常以頻率編碼。化學突觸透過神經傳遞物質跨越突觸間隙傳遞訊號。","髓鞘可使動作電位在郎飛結間跳躍式傳導，提高傳導速度。"],
["反射與感覺","反射弧通常包含受器、感覺神經元、中樞整合、運動神經元與效應器。眼睛視網膜含桿狀細胞與錐狀細胞；耳蝸毛細胞將振動轉為神經訊號。不同感覺受器對特定刺激具有選擇性。","反射可在不需先經大腦意識判斷下快速完成，但大腦仍可接收並感知相關訊息。"]
],diagram:["反射弧訊息路徑","刺激","感覺受器","感覺神經元","脊髓／中樞整合","運動神經元","效應器產生反應"],table:[["結構","主要功能"],["樹突","接收訊號"],["細胞體","整合代謝與訊息"],["軸突","傳導動作電位"],["髓鞘","增加傳導速度"],["突觸","細胞間訊息傳遞"]],terms:["Nervous system","Central nervous system","Peripheral nervous system","Neuron","Dendrite","Axon","Myelin sheath","Resting potential","Action potential","Depolarization","Repolarization","Synapse","Neurotransmitter","Reflex arc","Photoreceptor","Rod cell","Cone cell"]},
  {title:"免疫系統與疾病防禦",en:"Immune System",desc:"先天免疫、後天免疫、抗體、T 細胞與疫苗",sections:[
["先天免疫（非專一性防禦）","先天免疫是快速的第一線與內部防禦，包括皮膚、黏膜、胃酸、溶菌酶、吞噬細胞、自然殺手細胞、補體與發炎反應。吞噬細胞可辨識並吞入病原體；發炎反應促進血流與免疫細胞移入受感染組織。","先天免疫不依賴特定抗原的長期記憶，但能辨識常見病原相關分子模式。"],
["後天免疫與淋巴球","後天免疫具有專一性與免疫記憶。B 細胞可分化為漿細胞，分泌抗體，屬體液性免疫；輔助型 T 細胞協調免疫反應；細胞毒殺型 T 細胞可辨識並殺死受感染或異常細胞，屬細胞媒介性免疫。","抗原是可被免疫系統辨識的分子或結構；抗體是 B 細胞分化後產生、可特異性結合抗原的蛋白質。"],
["抗體、疫苗與免疫記憶","抗體可中和毒素或病毒、促進凝集與調理作用。初級免疫反應較慢；再次遇到相同抗原時，記憶 B、T 細胞可引發較快且強的次級反應。疫苗透過安全方式呈現抗原或其資訊，促進免疫記憶形成。被動免疫是直接獲得抗體，通常效果快速但維持時間較短。","疫苗不等於抗生素；抗生素針對細菌等特定病原機制，不能治療病毒感染。疫苗效果與病原變異、免疫狀態及接種策略有關。"]
],diagram:["免疫防禦層級","第一線：皮膚、黏膜、分泌物","先天免疫：吞噬細胞、發炎、補體","抗原呈現與 T 細胞活化","B 細胞 → 漿細胞 → 抗體","細胞毒殺 T 細胞清除感染細胞","記憶 B／T 細胞：再次感染反應更快"],table:[["比較","先天免疫","後天免疫"],["反應速度","快速","初次較慢，再次更快"],["專一性","辨識共同特徵","針對特定抗原"],["主要成分","屏障、吞噬細胞、補體、NK 細胞","B 細胞、T 細胞、抗體"],["免疫記憶","典型上不具抗原專一記憶","具有免疫記憶"]],terms:["Immune system","Innate immunity","Adaptive immunity","Antigen","Antibody","B cell","Plasma cell","Memory cell","Helper T cell","Cytotoxic T cell","Phagocyte","Macrophage","Dendritic cell","Natural killer cell","Inflammation","Complement system","Antigen presentation","Vaccine","Active immunity","Passive immunity","Humoral immunity","Cell-mediated immunity"]},
  {title:"生殖、發育與生命史",en:"Reproduction & Development",desc:"生殖方式、受精、胚胎發育與生殖策略",sections:[
["有性與無性生殖","無性生殖通常只需一個親代，後代遺傳組成高度相似，繁殖快速但遺傳變異來源較少。有性生殖透過減數分裂形成配子與受精結合，產生新的等位基因組合。","有性生殖增加基因組合多樣性，但需投入配子形成、尋偶或照顧等成本。"],
["人類生殖系統","男性生殖系統中，睪丸產生精子與睪固酮；精子在副睪成熟，經輸精管運送。女性卵巢產生卵母細胞並分泌雌激素與黃體素；輸卵管常是受精位置，胚胎著床於子宮內膜。月經週期受下視丘、腦下垂體與卵巢激素調節。","排卵通常發生於週期中段附近，但週期長短與排卵時間會因個體而異。"],
["胚胎發育","受精形成合子，經卵裂形成桑椹胚與囊胚，之後著床並進行原腸胚形成，建立外、中、內三胚層。細胞分化與形態發生使不同組織與器官形成。胎盤參與母體與胚胎間氣體、養分與代謝物交換。","胚胎發育由基因調控網絡、細胞間訊息與環境共同影響。"]
],diagram:["胚胎早期發育順序","受精：合子","卵裂：細胞數增加、整體大小變化有限","桑椹胚","囊胚／著床","原腸胚形成：三胚層","器官形成與分化"],table:[["胚層","主要衍生構造（概略）"],["外胚層","表皮、神經系統等"],["中胚層","肌肉、骨骼、循環與部分泌尿生殖構造"],["內胚層","消化道與呼吸道部分上皮及相關器官"]],terms:["Asexual reproduction","Sexual reproduction","Gamete","Fertilization","Zygote","Cleavage","Morula","Blastula","Gastrulation","Germ layer","Ectoderm","Mesoderm","Endoderm","Implantation","Placenta","Ovulation","Menstrual cycle"]},
  {title:"植物構造與運輸",en:"Plant Structure & Transport",desc:"植物組織、木質部、韌皮部、蒸散與氣孔",sections:[
["植物組織與器官","植物主要器官為根、莖、葉、花、果實與種子。分生組織細胞持續分裂；表皮組織提供保護；基本組織可進行光合作用、儲存與支撐；維管組織包括木質部與韌皮部。","根毛增加吸收表面積；葉片的柵狀葉肉通常富含葉綠體，海綿葉肉具有較多細胞間隙。"],
["木質部與蒸散拉力","木質部主要運輸水與無機鹽。根部吸水後，水沿木質部向上移動；蒸散使葉片水勢降低，透過水分子凝聚性與木質部管壁附著性，形成蒸散拉力。氣孔開閉會調節 CO₂進入與水分散失。","蒸散作用也有助植物散熱，但水分供應不足時可能造成萎凋。"],
["韌皮部與源匯關係","韌皮部運輸光合產物等有機溶質。源（source）是輸出糖的部位，如成熟葉；匯（sink）是輸入或儲存糖的部位，如生長中的根、果實與幼葉。壓力流假說以源端裝載糖、吸水增壓、匯端卸載形成壓力差解釋運輸。","韌皮部運輸方向依源與匯的關係而定，不一定永遠由上往下。"]
,["根部構造、吸水與礦物質吸收","根尖由根冠、分生區、伸長區與成熟區構成。根毛是表皮細胞的延伸，可增加與土壤接觸面積。水通常沿水勢梯度進入根部；可經細胞壁與細胞間隙移動的質外體途徑，也可經細胞質連絲與細胞質移動的共質體途徑。內皮層的凱氏帶可阻止水與溶質完全沿質外體通過，促使物質選擇性跨膜。","礦物離子常需膜運輸蛋白協助吸收；蒸散拉力、根壓與水勢差共同影響水分運輸，不宜將所有上升水流都歸因於根壓。"],["葉片構造與氣孔調節","典型葉片包含上、下表皮、柵狀葉肉、海綿葉肉及葉脈。氣孔由兩個保衛細胞圍成，調節 CO₂進入與水蒸氣散失。保衛細胞吸收 K⁺及其他溶質後水勢下降，水進入使細胞膨壓增加，氣孔傾向開啟；乾旱或離層酸訊號可促使離子外流與氣孔關閉。","氣孔開閉受光照、二氧化碳濃度、植物水分狀態及激素等共同調節；不同植物的氣孔分布也可能不同。"],["木質部水柱與蒸散拉力的證據","蒸散使葉肉細胞表面水分蒸發，降低葉片水勢，拉動木質部連續水柱。水分子間的凝聚力維持水柱連續，水與導管壁間的附著力協助抵抗重力。氣穴化會使水柱中斷，降低導水效率；植物可透過新生木質部或其他生理調節減輕影響。","蒸散速率常受光照、溫度、濕度、風速與土壤含水量影響。相對濕度降低通常增加水蒸氣擴散梯度。"],["韌皮部壓力流與源匯轉換","源端將蔗糖裝載進篩管，降低篩管水勢，水由木質部進入而提高膨壓；匯端卸載糖，使水勢與壓力改變，形成由源至匯的壓力梯度。不同器官可依發育階段轉換源匯角色，例如成熟葉通常為源，萌芽中的葉片與發育中果實通常為匯。","韌皮部運輸的是溶液中的有機溶質，並非只運送蔗糖；不同篩管區段也可能同時朝不同方向運輸。"]],diagram:["植物維管運輸","根吸收水與礦物質","木質部：蒸散拉力向上運輸","葉片光合作用產生蔗糖","韌皮部：源端裝載、壓力流","糖運往根、果實與生長點等匯"],table:[["組織","主要細胞／構造","功能"],["表皮組織","表皮細胞、氣孔、根毛","保護、氣體交換、吸收"],["基本組織","薄壁、厚角、厚壁細胞","光合、儲存、支撐"],["木質部","導管、管胞","水與無機鹽運輸"],["韌皮部","篩管、伴細胞","有機養分運輸"],["根部吸收路徑","質外體、共質體、凱氏帶","水與離子進入維管柱前受到選擇性控制"],["氣孔調節","保衛細胞膨壓、K⁺、離層酸","控制氣體交換與蒸散"],["水分運輸驅動","水勢梯度、凝聚力、附著力、蒸散拉力","維持木質部水柱向上運輸"],["韌皮部運輸","源端裝載、吸水增壓、匯端卸載","壓力差驅動有機物運輸"]],terms:["Plant tissue","Meristem","Epidermis","Ground tissue","Vascular tissue","Xylem","Phloem","Transpiration","Stomata","Guard cell","Root hair","Cohesion-tension theory","Source","Sink","Pressure-flow hypothesis","Root cap","Root apical meristem","Zone of elongation","Zone of maturation","Root hair","Casparian strip","Apoplast","Symplast","Endodermis","Mesophyll","Palisade mesophyll","Spongy mesophyll","Stoma","Guard cell","Turgor pressure","Transpiration pull","Cavitation","Water potential","Pressure-flow mechanism","Phloem loading","Phloem unloading","Sucrose"]},
  {title:"植物生理與反應",en:"Plant Physiology & Responses",desc:"植物激素、向性、光週期與開花",sections:[
["植物激素","生長素促進細胞伸長並參與向性；吉貝素促進莖伸長、種子萌發等；細胞分裂素促進細胞分裂並延緩部分衰老；離層素常參與逆境反應、氣孔關閉與種子休眠；乙烯促進果實成熟及部分衰老反應。","激素作用取決於濃度、組織、發育階段及其他激素交互作用。"],
["向性與環境反應","向光性是植物生長方向受光影響；莖常呈正向光性。向地性是生長方向受重力影響；根通常呈正向地性。植物也會對觸碰、水分、化學物質及日長變化產生反應。","向性是有方向性的生長反應；感應運動不一定由生長方向決定。"],
["光週期與開花","植物開花可受日長與夜長訊號調控。短日植物通常在夜長超過臨界值時開花；長日植物則常在夜長短於臨界值時開花。葉片可感受光週期訊號並產生開花訊號，傳至莖頂分生組織。","連續黑暗時間可能是判斷光週期反應的重要因素；短暫夜間光照可改變部分植物的開花反應。"]
,["植物礦物營養與缺乏症","植物需要氮、磷、鉀、鈣、鎂、硫等大量元素，以及鐵、錳、鋅、銅、硼、鉬、氯、鎳等微量元素。氮參與胺基酸、蛋白質與核酸；鎂是葉綠素中心原子；磷參與 ATP、核酸與磷脂；鉀參與滲透調節與酵素活化。缺乏症常先出現在老葉或幼葉，取決於元素在植物體內的移動性。","氮、磷、鉀缺乏常影響生長與葉片表現；判斷缺乏元素時須同時看症狀位置、土壤條件與其他可能原因。"],["C3、C4 與 CAM 植物的碳固定策略","C3 植物由 Rubisco 直接固定 CO₂，第一個穩定產物為三碳的 3-PGA；高溫、乾燥時氣孔關閉會提高葉內 O₂／CO₂比例，促進光呼吸。C4 植物先由 PEP 羧化酶在葉肉細胞固定 CO₂形成四碳有機酸，再送至維管束鞘細胞釋出 CO₂供卡爾文循環使用。CAM 植物多在夜間開氣孔固定 CO₂，白天關閉氣孔並釋出 CO₂進行碳反應，以節省水分。","C4 是空間分隔，CAM 是時間分隔；兩者可降低光呼吸，但需要額外能量，並非在所有環境都比 C3 有利。"],["種子休眠、萌發與幼苗建立","種子萌發通常需要適當水分、氧氣與溫度；部分物種另需光照或低溫層積等訊號。吸水後種子代謝恢復，胚根通常先突破種皮，接著胚芽與幼苗逐漸發育。吉貝素可促進某些種子萌發及儲藏物質動員；離層酸常與休眠維持有關。","種子萌發初期主要依賴種子內儲存養分；幼苗展開葉片並建立光合作用後，逐漸轉為自營營養。"],["植物對環境的訊息整合","植物透過光受器、重力感受、溫度與水分訊號整合環境資訊。向光性涉及光受器與生長素分布改變；根的向地性涉及重力感受與生長調節。晝夜節律使植物能預先調整氣孔、代謝與開花等生理活動。","向性是生長方向受刺激方向影響；感應運動則可能由膨壓變化造成，不一定伴隨定向生長。"]],diagram:["植物向光性概念","光從單側照射","生長素在莖中分布不均","背光側細胞伸長較多","莖向光源彎曲生長"],table:[["激素","典型功能"],["生長素 Auxin","細胞伸長、頂芽優勢、向性"],["吉貝素 Gibberellin","莖伸長、種子萌發"],["細胞分裂素 Cytokinin","細胞分裂、延緩衰老"],["離層素 Abscisic acid","氣孔關閉、休眠、逆境反應"],["乙烯 Ethylene","果實成熟、衰老與落葉"],["植物必需元素","大量元素與微量元素","構成蛋白質、核酸、葉綠素並調節代謝"],["C3／C4／CAM","三碳初產物、空間分隔、時間分隔","不同環境下平衡碳固定效率與水分利用"],["種子萌發","吸水、呼吸恢復、胚根突破種皮","環境條件與激素共同調節"],["環境訊號","光受器、重力、晝夜節律","調節生長方向與生理時序"]],terms:["Plant hormone","Auxin","Gibberellin","Cytokinin","Abscisic acid","Ethylene","Phototropism","Gravitropism","Photoperiodism","Short-day plant","Long-day plant","Florigen","Apical dominance","Macronutrient","Micronutrient","Nitrogen deficiency","Phosphorus deficiency","Potassium deficiency","Magnesium","Chlorosis","C3 plant","C4 plant","CAM plant","Photorespiration","PEP carboxylase","Bundle sheath cell","Mesophyll cell","Seed dormancy","Seed germination","Stratification","Radicle","Plumule","Circadian rhythm","Photoreceptor","Gravitropism"]},
  {title:"演化與族群遺傳",en:"Evolution & Population Genetics",desc:"天擇、突變、基因漂變、基因流與哈溫平衡",sections:[
["演化與天擇","演化是族群可遺傳特徵跨世代的改變。天擇作用於個體表現型，但族群的等位基因頻率因此改變。自然選擇需要可遺傳變異及不同繁殖成功率；適存度是相對繁殖貢獻，不等於體力或壽命。","個體不會因為需要而定向演化；突變提供新變異，天擇改變變異在族群中的比例。"],
["演化機制","突變可產生新等位基因；基因流使族群間等位基因移動；基因漂變是隨機抽樣造成頻率變動，在小族群影響較大；天擇則造成與繁殖成功相關的非隨機差異。創始者效應與瓶頸效應是基因漂變的例子。","天擇可能呈現穩定化、方向性或分裂選擇；性擇是與交配成功有關的選擇。"],
["哈溫平衡","在理想條件下，若族群夠大、隨機交配、無突變、無遷移且無天擇，等位基因與基因型頻率可維持平衡。雙等位基因頻率 p+q=1；基因型頻率 p²+2pq+q²=1。若觀察值偏離預期，可進一步檢查族群是否受到演化因素影響。","哈溫平衡是比較基準，不代表真實族群必然符合所有假設。"]
],diagram:["族群等位基因頻率的變動來源","突變：產生新等位基因","基因流：族群間移入／移出","基因漂變：隨機改變","天擇：差異繁殖成功","交配型態：改變基因型組成"],table:[["機制","主要特性","是否隨機"],["突變","產生新遺傳變異","相對於適應需求為隨機"],["基因流","族群間基因移動","取決於移動來源"],["基因漂變","抽樣造成頻率變動","是"],["天擇","繁殖成功差異造成頻率變動","非隨機"],["非隨機交配","改變基因型頻率","非隨機"]],terms:["Evolution","Natural selection","Fitness","Mutation","Gene flow","Genetic drift","Founder effect","Bottleneck effect","Sexual selection","Allele frequency","Hardy-Weinberg equilibrium","Random mating","Stabilizing selection","Directional selection","Disruptive selection"]},
  {title:"生物多樣性與分類",en:"Biodiversity & Classification",desc:"分類階層、系統發生、三域與植物動物演化",sections:[
["分類階層與命名","分類階層由大到小常為域、界、門、綱、目、科、屬、種。雙名法以屬名加種小名組成，屬名首字母大寫、種小名小寫，通常以斜體表示。現代分類重視共同祖先與演化關係。","相似不一定代表近親；需結合同源構造、分子證據與化石等資訊判斷親緣。"],
["三域系統與生命演化","生命可分為細菌域、古菌域與真核生物域。古菌與細菌皆為原核生物，但在膜脂、細胞壁與分子機制上有差異。真核生物包含原生生物、真菌、植物與動物等多樣類群。內共生學說認為粒線體與葉綠體源自被祖先細胞攝入的細菌。","粒線體與葉綠體具有雙層膜、環狀 DNA、類似細菌的核糖體，支持內共生起源。"],
["系統發生樹","系統發生樹以分枝表示演化分歧；節點代表共同祖先，末端代表現存或已滅絕類群。共享衍徵可用來界定單系群。樹枝左右位置或長短若未附尺度，不必然表示演化程度或時間。","單系群包含共同祖先及其所有後代；並系群缺少部分後代；多系群將不同支系組合在一起。"]
],diagram:["分類與親緣概念","共同祖先","分支 A","分支 B","分支 C"],table:[["分類群","主要特徵（概略）"],["細菌域","原核；細胞壁常含肽聚醣"],["古菌域","原核；膜脂與分子機制具特色"],["真核生物域","具細胞核與膜狀胞器"],["真菌","異營吸收；細胞壁含幾丁質"],["植物","多數行光合作用；細胞壁含纖維素"],["動物","多細胞異營攝食；無細胞壁"]],terms:["Taxonomy","Systematics","Domain","Kingdom","Phylum","Class","Order","Family","Genus","Species","Binomial nomenclature","Phylogeny","Clade","Monophyletic group","Homologous structure","Endosymbiotic theory","Bacteria","Archaea","Eukarya"]},
  {title:"生態學與環境",en:"Ecology & Environment",desc:"族群、群集、生態系、能量流與物質循環",sections:[
["生態層級與族群","生態學研究生物與環境的交互作用。族群具有密度、出生率、死亡率、遷入與遷出；指數成長常用於資源充足情境，邏輯斯成長則考慮環境容納量。密度制約因子會隨族群密度改變其影響。","環境容納量是環境長期可支持的族群規模，會隨資源與環境條件變動。"],
["群集交互作用","種間關係包括競爭、捕食、寄生、互利共生與片利共生。競爭可能造成資源分割或競爭排除；捕食與草食可影響族群動態；關鍵種對群集結構可能有不成比例的影響。","生態棲位包含物種利用資源與環境條件的整體方式，不等同於棲地。"],
["能量流與物質循環","能量由生產者固定，經消費者與分解者傳遞，過程中部分能量以熱散失，因此能量單向流動。碳、氮、磷與水等物質則透過生物與非生物環境循環。營養階層間可傳遞能量比例常以約 10% 作為粗略教學估計，實際值會變動。","生產量、食物網、營養階層與生物放大作用是常見圖表判讀重點。"],
["生物多樣性與環境變遷","生物多樣性包含遺傳、物種與生態系多樣性。棲地破碎化、外來種、污染、過度利用與氣候變遷皆可能威脅生物多樣性。保育策略包含棲地保護、復育、廊道建立與永續利用。","永續發展需同時考量生態、社會與經濟系統。"]
],diagram:["生態系能量流","太陽能","生產者","初級消費者","次級消費者","高級消費者","分解者作用於各營養階層","能量逐級以熱散失"],table:[["關係","物種 A","物種 B","說明"],["互利共生","+","+","雙方受益"],["片利共生","+","0","一方受益、另一方影響不明顯"],["寄生","+","−","寄生者受益、宿主受害"],["捕食","+","−","捕食者取得食物"],["競爭","−","−","雙方爭奪有限資源"]],terms:["Ecology","Population","Community","Ecosystem","Biome","Biosphere","Carrying capacity","Exponential growth","Logistic growth","Competition","Predation","Parasitism","Mutualism","Commensalism","Niche","Habitat","Food web","Trophic level","Primary productivity","Decomposer","Biogeochemical cycle","Biomagnification","Biodiversity","Habitat fragmentation"]},
  {title:"實驗設計與科學探究",en:"Experimental Design & Scientific Inquiry",desc:"變因、對照組、數據、統計與圖表判讀",sections:[
["科學方法與實驗設計","好的實驗問題需可檢驗。自變因是研究者操控的因素；依變因是測量結果；控制變因需盡可能維持一致。對照組提供比較基準，重複試驗可降低偶然誤差。樣本數、隨機分派與盲測可改善研究品質。","相關不等於因果；若有混淆變因，觀察到的關係不一定由自變因造成。"],
["數據與圖表","長條圖適合比較類別；折線圖呈現連續變化或時間趨勢；散布圖觀察兩變數關係。平均數易受極端值影響，中位數較穩健；標準差描述資料離散程度。誤差棒可能代表標準差、標準誤或信賴區間，需讀取圖例。","作圖時需標示座標軸、單位、樣本數與圖例；不能只憑圖形外觀判斷統計顯著性。"],
["推論與研究倫理","假說應能被證據支持或否證；理論是經大量證據支持的解釋架構，不是猜測。研究需誠實報告方法與資料，避免選擇性呈現、偽造或抄襲。涉及人類或動物的研究須遵守倫理規範。","結論應與數據相符，並指出限制、替代解釋及後續可驗證問題。"]
],diagram:["實驗研究流程","提出問題與背景研究","形成可檢驗假說","設計實驗：變因、對照、樣本","收集與分析資料","解釋結果、檢查限制","形成結論並重複驗證"],table:[["名詞","定義","例子"],["自變因","研究者操控的因素","光照強度"],["依變因","測量的結果","植物生長速率"],["控制變因","保持一致的因素","水量、土壤、溫度"],["對照組","比較基準","不施加處理的組別"],["重複試驗","增加可靠性","每組多個獨立樣本"]],terms:["Hypothesis","Independent variable","Dependent variable","Controlled variable","Control group","Experimental group","Replication","Randomization","Sample size","Confounding variable","Correlation","Causation","Mean","Median","Standard deviation","Error bar","Confidence interval","Peer review","Reproducibility"]}
];
;
// Reintegrate legacy advanced topics into their matching canonical units.
const bmGeneRegulationSupplement = {"title":"基因表現調控與表觀遺傳","en":"Gene Regulation & Epigenetics","desc":"原核操縱組、真核轉錄調控、染色質修飾與細胞分化","sections":[["原核生物的操縱組","操縱組由啟動子、操縱基因及結構基因等調控元件構成，可協調一組相關基因的表現。乳糖操縱組在缺乏乳糖時，抑制蛋白結合操縱區阻礙轉錄；乳糖衍生物異乳糖可與抑制蛋白結合，使其離開操縱區。色胺酸操縱組則屬可抑制型系統，色胺酸充足時促進抑制蛋白作用。","乳糖操縱組是誘導型例子；色胺酸操縱組是抑制型例子。題目須先判斷調控分子是誘導物或輔抑制物。"],["真核生物的轉錄調控","真核基因表現可受啟動子、增強子、沉默子與轉錄因子調節。轉錄因子與 RNA 聚合酶協同作用，決定特定細胞在特定時間是否轉錄某基因。增強子可位於距離啟動子較遠的位置，透過 DNA 迴圈與轉錄複合體互動。","細胞分化主要來自基因表現模式差異，而非每種細胞都具有完全不同的 DNA 序列。"],["表觀遺傳與染色質修飾","DNA 甲基化常與特定基因轉錄降低相關；組蛋白乙醯化通常使染色質較鬆散、較利於轉錄；組蛋白甲基化的效果則依修飾位置而異。這些不改變 DNA 鹼基序列的調控狀態可在細胞分裂後部分維持，也可能受環境與發育訊號影響。","表觀遺傳不是 DNA 序列突變；不同修飾的效果需看作用位置與細胞背景，不能一概而論。"],["轉錄後、轉譯與蛋白質層級調控","基因表現也可在 RNA 剪接、mRNA 輸出與穩定性、miRNA 調控、翻譯效率、蛋白質修飾及蛋白質降解等層級進行。替代性剪接可使一個基因產生不同 mRNA；蛋白質磷酸化等修飾則可快速改變蛋白質活性。","基因表現量不只由轉錄速率決定；若 mRNA 不穩定或蛋白質快速降解，最終產物仍可能很少。"],["基因表現分析與實驗判讀","基因表現可用 RT-PCR 或定量 PCR 分析 RNA 轉錄量；RNA-seq 可較全面比較轉錄體；報導基因可追蹤調控序列活性；免疫轉漬可檢測特定蛋白質。實驗比較須考慮內參照、樣本品質、生物重複與技術重複。","mRNA 量不一定與蛋白質量完全成正比；解讀實驗時要辨認測量的是 DNA、RNA 還是蛋白質。"]],"diagram":["基因表現調控層級","染色質可近性與表觀遺傳","轉錄起始與轉錄因子","RNA 加工與剪接","mRNA 穩定性與輸出","轉譯效率","蛋白質修飾與降解","細胞功能與表現型"],"table":[["調控層級","代表機制","可能影響"],["DNA／染色質","DNA 甲基化、組蛋白修飾","基因可近性與轉錄"],["轉錄","啟動子、增強子、轉錄因子","RNA 合成速率"],["轉錄後","剪接、RNA 編輯、miRNA","mRNA 型態與穩定性"],["轉譯","核糖體結合與翻譯效率","蛋白質合成量"],["蛋白質","磷酸化、泛素化、降解","活性、定位與壽命"]],"terms":["Gene regulation","Operon","Promoter","Operator","Structural gene","Repressor","Inducer","Corepressor","Lac operon","Trp operon","Transcription factor","Enhancer","Silencer","Epigenetics","DNA methylation","Histone acetylation","Histone methylation","Alternative splicing","Transcriptome","RT-PCR","Quantitative PCR (qPCR)","RNA sequencing (RNA-seq)","Reporter gene","Western blot","Ubiquitination"]};
const bmPlantReproductionSupplement = {"title":"植物的生殖、發育與世代交替","en":"Plant Reproduction, Development & Alternation of Generations","desc":"花的構造、授粉、雙重受精、種子果實形成與植物生活史","sections":[["花的構造與被子植物生殖","典型花由萼片、花瓣、雄蕊與雌蕊構成。雄蕊包含花絲與花藥，花藥內形成小孢子；雌蕊包含柱頭、花柱與子房，子房內有胚珠。花粉粒萌發形成花粉管，將精細胞送至胚珠。","花粉粒是雄配子體，不等同於精細胞；胚珠受精後發育成種子，子房通常發育成果實。"],["小孢子與雌、雄配子體形成","花藥中的小孢子母細胞經減數分裂形成單套小孢子，小孢子再經有絲分裂形成花粉粒（雄配子體）。胚珠中的大孢子母細胞經減數分裂形成大孢子，通常只有一個功能性大孢子再經有絲分裂形成胚囊（雌配子體）。","減數分裂產生孢子；配子體以有絲分裂產生配子。不要把小孢子、大孢子與精細胞、卵細胞混為一談。"],["雙重受精與種子形成","花粉管將兩個精細胞送入胚囊；一個精細胞與卵細胞融合形成二倍體合子，另一個與中央細胞中的兩個極核融合，通常形成三倍體胚乳。合子發育成胚，胚珠發育成種子，子房發育成果實。","被子植物的雙重受精同時形成胚與胚乳；胚乳通常為 3n，但不同植物可能有發育差異。"],["植物世代交替與生活史","植物生活史在單套配子體與二倍體孢子體間交替。孢子體經減數分裂產生孢子；孢子經有絲分裂發育成配子體；配子體產生配子，受精形成合子，再發育成孢子體。苔蘚植物配子體較顯著，蕨類與種子植物孢子體較顯著。","植物的孢子不是配子；孢子可直接發育成配子體，配子則需受精形成合子。"],["植物生殖方式與種子散播","植物可行有性生殖，也可透過匍匐莖、根莖、塊莖、球莖、鱗莖或扦插等方式進行營養繁殖。種子與果實可藉風、水、動物或自身機制散播，降低親代與幼苗競爭並拓展分布。","營養繁殖通常產生遺傳上相近的後代；有性生殖則透過減數分裂與受精產生遺傳組合變異。"]],"diagram":["被子植物生活史","孢子體（2n）","花藥／胚珠中的母細胞減數分裂","小孢子／大孢子（n）","有絲分裂形成雄／雌配子體","精細胞與卵細胞形成","雙重受精 → 合子（2n）＋胚乳（通常3n）","種子萌發形成新孢子體"],"table":[["構造／階段","染色體套數","主要結果"],["小孢子母細胞","2n","減數分裂形成小孢子"],["小孢子","n","有絲分裂形成花粉粒"],["大孢子母細胞","2n","減數分裂形成大孢子"],["胚囊","n（雌配子體）","含卵細胞與中央細胞"],["合子","2n","發育成胚"],["胚乳","通常 3n","提供胚發育所需養分"]],"terms":["Flower","Sepal","Petal","Stamen","Anther","Filament","Pistil","Stigma","Style","Ovary","Ovule","Pollen grain","Pollen tube","Microspore","Megaspore","Microspore mother cell","Megaspore mother cell","Embryo sac","Double fertilization","Zygote","Endosperm","Embryo","Seed","Fruit","Sporophyte","Gametophyte","Alternation of generations","Spore","Vegetative propagation","Rhizome","Stolon","Tuber","Bulb"]};
chapters[7].sections.push(...bmGeneRegulationSupplement.sections);
chapters[7].terms.push(...bmGeneRegulationSupplement.terms);
chapters[7].supplementalContent = [bmGeneRegulationSupplement];
chapters[16].sections.push(...bmPlantReproductionSupplement.sections);
chapters[16].terms.push(...bmPlantReproductionSupplement.terms);
chapters[16].supplementalContent = [bmPlantReproductionSupplement];

const glossary = {
"生命科學與生物化學":[["Biology","生物學","The scientific study of life."],["Metabolism","代謝","All chemical reactions occurring in an organism."],["Homeostasis","體內恆定","Regulation of internal conditions within functional ranges."],["Stimulus","刺激","A detectable change that can trigger a response."],["Polarity","極性","Unequal distribution of electrical charge in a molecule."],["Hydrogen bond","氫鍵","A weak attraction involving a partially positive hydrogen atom."],["Macromolecule","生物大分子","A large molecule, often built from smaller subunits."],["Monomer","單體","A small molecular unit that can join into a polymer."],["Polymer","聚合物","A molecule composed of repeating or linked subunits."],["Dehydration synthesis","脫水合成","A reaction that joins molecules while releasing water."],["Hydrolysis","水解","Bond cleavage through the addition of water."],["Carbohydrate","醣類","Sugars and their polymers, often used for energy or structure."],["Lipid","脂質","A diverse group of mostly hydrophobic biological molecules."],["Protein","蛋白質","A polymer of amino acids with diverse cellular functions."],["Nucleic acid","核酸","A nucleotide polymer that stores or transmits genetic information."]],
"細胞學與胞器":[["Cell theory","細胞學說","The principles that cells are basic units of life and arise from pre-existing cells."],["Prokaryote","原核生物","An organism whose cells lack a membrane-bound nucleus."],["Eukaryote","真核生物","An organism whose cells contain a membrane-bound nucleus."],["Nucleus","細胞核","The organelle that houses most eukaryotic DNA."],["Nucleolus","核仁","A nuclear region involved in ribosome subunit production."],["Ribosome","核糖體","The molecular complex that synthesizes polypeptides."],["Rough endoplasmic reticulum","粗糙內質網","Membrane network bearing ribosomes; processes secreted and membrane proteins."],["Smooth endoplasmic reticulum","平滑內質網","Membrane network involved in lipid synthesis and detoxification."],["Golgi apparatus","高基氏體","An organelle that modifies, sorts, and packages molecules."],["Lysosome","溶體","An organelle containing enzymes for intracellular digestion."],["Mitochondrion","粒線體","An organelle central to aerobic cellular respiration."],["Chloroplast","葉綠體","The organelle where photosynthesis occurs."],["Cytoskeleton","細胞骨架","A network supporting cell shape, movement, and intracellular transport."],["Vesicle","囊泡","A membrane-bound sac used for transport or storage."]],
"細胞膜與物質運輸":[["Fluid mosaic model","流動鑲嵌模型","The model describing membranes as dynamic lipid bilayers with embedded proteins."],["Phospholipid bilayer","磷脂雙層","The basic membrane structure formed by two layers of phospholipids."],["Selective permeability","選擇性通透性","The property of allowing some substances to cross more readily than others."],["Simple diffusion","簡單擴散","Net movement down a concentration gradient without a transport protein."],["Facilitated diffusion","促進性擴散","Passive transport through a channel or carrier protein."],["Osmosis","滲透作用","Net water movement across a selectively permeable membrane."],["Aquaporin","水通道蛋白","A membrane channel that facilitates water transport."],["Active transport","主動運輸","Movement against a gradient using energy."],["Electrochemical gradient","電化學梯度","A combined chemical and electrical driving force."],["Sodium-potassium pump","鈉鉀幫浦","An ATP-powered transporter that typically exports three Na+ and imports two K+."],["Endocytosis","胞吞作用","Uptake of material by forming membrane vesicles."],["Exocytosis","胞吐作用","Release of material when vesicles fuse with the plasma membrane."],["Hypertonic","高張","A solution with higher effective solute concentration than the reference."],["Hypotonic","低張","A solution with lower effective solute concentration than the reference."],["Isotonic","等張","A solution with equal effective osmotic concentration."]],
"酵素與細胞呼吸":[["Enzyme","酵素","A biological catalyst that lowers activation energy."],["Activation energy","活化能","The energy barrier that reactants must overcome."],["Active site","活性部位","The region of an enzyme where substrate binding and catalysis occur."],["Substrate","受質","The reactant upon which an enzyme acts."],["Competitive inhibitor","競爭性抑制劑","A molecule that competes with substrate for the active site."],["Cellular respiration","細胞呼吸","The process of extracting energy from organic molecules to make ATP."],["Glycolysis","糖解作用","The cytosolic pathway that converts glucose into pyruvate."],["Citric acid cycle","檸檬酸循環","A pathway that oxidizes acetyl groups and produces electron carriers."],["Electron transport chain","電子傳遞鏈","A series of carriers that transfer electrons and help establish a proton gradient."],["Oxidative phosphorylation","氧化磷酸化","ATP production driven by electron transport and chemiosmosis."],["ATP synthase","ATP 合成酶","A rotary enzyme that synthesizes ATP using a proton gradient."],["Fermentation","發酵作用","A pathway that regenerates NAD+ without an electron transport chain."],["Lactic acid fermentation","乳酸發酵","Reduction of pyruvate to lactate, regenerating NAD+."],["Alcoholic fermentation","酒精發酵","Conversion of pyruvate-derived intermediates to ethanol and carbon dioxide."]],
"光合作用":[["Photosynthesis","光合作用","Conversion of light energy into chemical energy with carbon fixation."],["Chlorophyll","葉綠素","A pigment that absorbs light energy for photosynthesis."],["Thylakoid","類囊體","A membrane compartment where the light reactions occur."],["Stroma","基質","The fluid-filled region of a chloroplast surrounding thylakoids."],["Photosystem II","光系統 II","A pigment-protein complex that initiates electron flow and splits water."],["Photosystem I","光系統 I","A photosystem that re-energizes electrons for NADPH production."],["Photolysis","光解作用","Light-driven splitting of water in photosynthesis."],["Calvin cycle","卡爾文循環","A pathway that incorporates CO2 into organic molecules."],["Carbon fixation","碳固定","Incorporation of inorganic carbon into organic compounds."],["Rubisco","RuBisCO","The enzyme that catalyzes CO2 fixation by RuBP."],["Photorespiration","光呼吸","A process initiated when Rubisco reacts with oxygen instead of carbon dioxide."]],
"細胞分裂與生殖":[["Cell cycle","細胞週期","The ordered sequence of cell growth and division."],["Mitosis","有絲分裂","Nuclear division that usually produces genetically similar nuclei."],["Meiosis","減數分裂","Two successive divisions that reduce chromosome sets."],["Chromosome","染色體","A DNA-protein structure carrying genetic information."],["Sister chromatid","姊妹染色分體","One of two replicated copies of a chromosome."],["Homologous chromosomes","同源染色體","A chromosome pair carrying the same genes at corresponding loci."],["Crossing over","互換","Exchange of DNA between non-sister chromatids of homologous chromosomes."],["Independent assortment","獨立分配","Random orientation of homologous pairs during meiosis I."],["Gamete","配子","A haploid reproductive cell."],["Fertilization","受精","Fusion of gametes to form a zygote."]],
"遺傳學":[["Gene","基因","A DNA sequence contributing to a functional product."],["Allele","等位基因","An alternative version of a gene at a locus."],["Locus","基因座","The position of a gene or DNA sequence on a chromosome."],["Genotype","基因型","The allele composition of an organism."],["Phenotype","表現型","Observable traits resulting from genotype and environment."],["Homozygous","純合子","Having identical alleles at a locus."],["Heterozygous","雜合子","Having different alleles at a locus."],["Dominant","顯性","An allele whose effect is expressed in a heterozygote under complete dominance."],["Recessive","隱性","An allele whose phenotype is masked by a dominant allele in a heterozygote."],["Incomplete dominance","不完全顯性","A pattern in which the heterozygote has an intermediate phenotype."],["Codominance","共顯性","A pattern in which both alleles are expressed in a heterozygote."],["Pedigree","系譜圖","A diagram showing inheritance of a trait through a family."],["Sex-linked inheritance","性聯遺傳","Inheritance of genes located on sex chromosomes."],["Linkage","基因連鎖","The tendency of nearby genes on a chromosome to be inherited together."]],
"分子生物學":[["DNA","去氧核糖核酸","The molecule that stores hereditary information in most organisms."],["RNA","核糖核酸","A nucleic acid involved in gene expression and regulation."],["Nucleotide","核苷酸","A nucleic acid monomer containing sugar, phosphate, and a nitrogenous base."],["Semiconservative replication","半保留複製","DNA replication in which each daughter molecule contains one parental strand."],["Helicase","解旋酶","An enzyme that separates DNA strands."],["DNA polymerase","DNA 聚合酶","An enzyme that synthesizes DNA using a template."],["Ligase","連接酶","An enzyme that joins DNA fragments."],["Transcription","轉錄","Synthesis of RNA from a DNA template."],["RNA polymerase","RNA 聚合酶","The enzyme that synthesizes RNA."],["Intron","內含子","A transcribed region removed during RNA processing."],["Exon","外顯子","A region retained in mature RNA after splicing."],["Translation","轉譯","Synthesis of a polypeptide using information in mRNA."],["Codon","密碼子","A three-nucleotide mRNA sequence specifying an amino acid or stop."],["Anticodon","反密碼子","A tRNA triplet complementary to an mRNA codon."],["Mutation","突變","A heritable change in genetic material."],["Topoisomerase","拓樸異構酶","An enzyme that relieves torsional strain in DNA."],["Primase","引子酶","An enzyme that synthesizes short RNA primers."],["Replication fork","複製叉","The Y-shaped region where DNA strands are copied."],["Chromatin","染色質","DNA and associated proteins that package eukaryotic genomes."],["Histone","組蛋白","Proteins around which eukaryotic DNA is wrapped."],["Nucleosome","核小體","A unit of chromatin consisting of DNA wrapped around histones."],["Messenger RNA (mRNA)","信使 RNA","RNA that carries coding information to ribosomes."],["Transfer RNA (tRNA)","轉運 RNA","RNA that delivers amino acids during translation."],["Ribosomal RNA (rRNA)","核糖體 RNA","RNA that forms structural and catalytic parts of ribosomes."],["MicroRNA (miRNA)","微小 RNA","A small regulatory RNA that can reduce expression of target genes."],["Frameshift mutation","移碼突變","An insertion or deletion that changes the reading frame."],["Mismatch repair","錯配修復","A pathway that corrects mismatched bases after DNA replication."]],
"植物的生殖、發育與世代交替":[["Alternation of generations","世代交替","A life cycle alternating between multicellular haploid and diploid stages."],["Sporophyte","孢子體","The diploid plant generation that produces spores by meiosis."],["Gametophyte","配子體","The haploid plant generation that produces gametes by mitosis."],["Microspore","小孢子","A haploid spore that develops into the male gametophyte."],["Megaspore","大孢子","A haploid spore that develops into the female gametophyte."],["Pollen grain","花粉粒","The male gametophyte of seed plants."],["Embryo sac","胚囊","The female gametophyte within an angiosperm ovule."],["Ovule","胚珠","The structure that develops into a seed after fertilization."],["Double fertilization","雙重受精","The two fertilization events characteristic of angiosperms."],["Endosperm","胚乳","A nutritive tissue that supports embryo development in flowering plants."],["Pollen tube","花粉管","A tube that transports sperm cells toward the ovule."],["Pollination","授粉","Transfer of pollen to a receptive stigma."]],
"基因表現調控與表觀遺傳":[["Gene expression","基因表現","The production of functional RNA or protein from genetic information."],["Operon","操縱組","A group of prokaryotic genes regulated and transcribed together."],["Promoter","啟動子","A DNA region where transcription machinery assembles."],["Enhancer","增強子","A regulatory DNA sequence that can increase transcription."],["Transcription factor","轉錄因子","A protein that binds DNA and regulates transcription."],["Chromatin","染色質","The DNA-protein complex that packages eukaryotic chromosomes."],["Nucleosome","核小體","A segment of DNA wrapped around a histone protein core."],["Histone acetylation","組蛋白乙醯化","A modification often associated with more accessible chromatin."],["DNA methylation","DNA 甲基化","Addition of methyl groups to DNA, often linked to gene silencing at promoters."],["Epigenetics","表觀遺傳學","Regulation of gene activity without changing the DNA sequence."],["Alternative splicing","選擇性剪接","Processing one pre-mRNA into different mature RNA transcripts."],["microRNA","微小 RNA","A small noncoding RNA that can reduce target gene expression."],["siRNA","小干擾 RNA","A small RNA that guides sequence-specific gene silencing."],["Reporter assay","報導基因分析","An assay using a reporter gene to measure regulatory activity."]],
"生物科技":[["PCR","聚合酶連鎖反應","A method for amplifying a selected DNA segment."],["Primer","引子","A short nucleic acid that provides a starting point for DNA synthesis."],["Gel electrophoresis","凝膠電泳","A method that separates molecules through a gel using an electric field."],["Restriction enzyme","限制酶","An enzyme that cuts DNA at specific recognition sequences."],["DNA ligase","DNA 連接酶","An enzyme that joins DNA fragments by forming phosphodiester bonds."],["Plasmid vector","質體載體","A small DNA molecule used to carry inserted genetic material."],["Recombinant DNA","重組 DNA","DNA formed by joining sequences from different sources."],["Transformation","轉形作用","Uptake of foreign DNA by a cell."],["CRISPR-Cas9","CRISPR-Cas9 基因編輯","A programmable system for targeting and editing DNA sequences."],["Off-target effect","脫靶效應","An unintended change at a genomic site other than the target."]],
"消化與吸收":[["Digestion","消化作用","Mechanical and chemical breakdown of food."],["Absorption","吸收作用","Movement of digested nutrients into blood or lymph."],["Peristalsis","蠕動","Wave-like smooth muscle contractions that move contents along the gut."],["Salivary amylase","唾液澱粉酶","An enzyme that begins starch digestion in the mouth."],["Pepsin","胃蛋白酶","A stomach protease active in acidic conditions."],["Hydrochloric acid","鹽酸","Stomach acid that creates a low-pH environment."],["Bile","膽汁","A liver-produced fluid that emulsifies dietary fats."],["Emulsification","乳化作用","Breaking large fat globules into smaller droplets."],["Pancreatic juice","胰液","A secretion containing digestive enzymes and bicarbonate."],["Villus","絨毛","A small-intestinal projection that increases absorptive surface area."],["Microvillus","微絨毛","A microscopic membrane projection that further increases surface area."],["Hepatic portal vein","肝門靜脈","A vessel carrying nutrient-rich blood from the gut to the liver."],["Lacteal","乳糜管","A lymphatic capillary in an intestinal villus that absorbs dietary lipids."],["Chylomicron","乳糜微粒","A lipoprotein particle transporting dietary lipids."]],
"呼吸與氣體交換":[["Ventilation","肺通氣","Movement of air into and out of the lungs."],["Trachea","氣管","The airway connecting the larynx to the bronchi."],["Bronchiole","細支氣管","A small airway leading toward the alveoli."],["Alveolus","肺泡","A tiny air sac where gas exchange occurs."],["Gas exchange","氣體交換","Diffusion of oxygen and carbon dioxide across a respiratory surface."],["Partial pressure","分壓","The pressure contributed by an individual gas in a mixture."],["Hemoglobin","血紅素","An oxygen-binding protein in red blood cells."],["Bicarbonate ion","碳酸氫根離子","The major form in which carbon dioxide is transported in blood."],["Bohr effect","波耳效應","The effect of increased CO2 or H+ on hemoglobin oxygen affinity."],["Diaphragm","橫膈","The main muscle driving quiet breathing."],["Surfactant","表面活性劑","A substance that reduces surface tension in alveoli."]],
"循環系統與血液":[["Pulmonary circulation","肺循環","Blood flow between the heart and lungs."],["Systemic circulation","體循環","Blood flow between the heart and the rest of the body."],["Atrium","心房","An upper heart chamber that receives blood."],["Ventricle","心室","A lower heart chamber that pumps blood out."],["Artery","動脈","A vessel that carries blood away from the heart."],["Vein","靜脈","A vessel that carries blood toward the heart."],["Capillary","微血管","A thin-walled vessel where exchange occurs."],["Cardiac output","心輸出量","The volume of blood pumped by a ventricle per minute."],["Plasma","血漿","The liquid component of blood."],["Erythrocyte","紅血球","A cell specialized for oxygen transport."],["Leukocyte","白血球","A blood cell involved in immune defense."],["Platelet","血小板","A cell fragment involved in hemostasis."],["Coagulation","凝血作用","The process that forms a stable blood clot."]],
"排泄與滲透調節":[["Excretion","排泄","Removal of metabolic waste from the body."],["Kidney","腎臟","An organ that filters blood and regulates water and solutes."],["Nephron","腎元","The functional unit of the kidney."],["Glomerulus","腎絲球","A capillary network where filtration begins."],["Bowman's capsule","鮑氏囊","The cup-like structure collecting filtrate from the glomerulus."],["Filtration","過濾","Movement of water and small solutes from blood into the nephron."],["Reabsorption","再吸收","Movement of useful substances from filtrate back into blood."],["Secretion","分泌","Movement of selected substances from blood into tubular fluid."],["Loop of Henle","亨利氏環","A nephron segment that helps establish an osmotic gradient."],["Antidiuretic hormone","抗利尿激素","A hormone that increases water reabsorption in the collecting ducts."],["Aldosterone","醛固酮","A hormone that promotes sodium reabsorption and potassium secretion."]],
"神經系統與感覺":[["Central nervous system","中樞神經系統","The brain and spinal cord."],["Peripheral nervous system","周邊神經系統","Nerves outside the brain and spinal cord."],["Neuron","神經元","An excitable cell that transmits information."],["Dendrite","樹突","A neuronal process that receives incoming signals."],["Axon","軸突","A neuronal process that conducts signals away from the cell body."],["Myelin sheath","髓鞘","An insulating layer that speeds action potential conduction."],["Action potential","動作電位","A rapid, transient change in membrane potential."],["Depolarization","去極化","A shift in membrane potential toward a less negative value."],["Synapse","突觸","A junction through which neurons communicate."],["Neurotransmitter","神經傳遞物質","A chemical messenger released at a synapse."],["Reflex arc","反射弧","The neural pathway mediating a reflex."],["Photoreceptor","感光受器","A cell that detects light."]],
"內分泌與恆定":[["Endocrine system","內分泌系統","Glands and cells that release hormones into circulation."],["Hormone","激素","A chemical messenger acting on target cells."],["Target cell","標的細胞","A cell that responds to a signal because it has the appropriate receptor."],["Negative feedback","負回饋","A control process that counteracts a change."],["Positive feedback","正回饋","A process that amplifies an initial change."],["Insulin","胰島素","A hormone that lowers blood glucose."],["Glucagon","升糖素","A hormone that raises blood glucose."],["Thyroxine","甲狀腺素","A thyroid hormone that regulates metabolic activity."],["Thermoregulation","體溫調節","Control of body temperature within a functional range."]],
"免疫系統":[["Innate immunity","先天免疫","Rapid defense mechanisms that recognize common features of pathogens."],["Adaptive immunity","後天免疫","Antigen-specific defense involving lymphocytes and memory."],["Antigen","抗原","A molecule or structure recognized by immune receptors."],["Antibody","抗體","An immunoglobulin that specifically binds an antigen."],["B cell","B 淋巴球","A lymphocyte that can differentiate into antibody-secreting plasma cells."],["Plasma cell","漿細胞","A differentiated B cell that secretes antibodies."],["Memory cell","記憶細胞","A long-lived lymphocyte enabling a faster secondary response."],["Helper T cell","輔助型 T 細胞","A T cell that coordinates immune responses."],["Cytotoxic T cell","細胞毒殺型 T 細胞","A T cell that kills infected or abnormal host cells."],["Phagocyte","吞噬細胞","An immune cell that engulfs particles or microbes."],["Macrophage","巨噬細胞","A phagocytic cell that also helps present antigens."],["Natural killer cell","自然殺手細胞","An innate lymphocyte that kills certain abnormal cells."],["Inflammation","發炎反應","A local response involving blood vessels and immune cells."],["Complement system","補體系統","Blood proteins that enhance immune defense."],["Vaccine","疫苗","A preparation that stimulates protective immune memory."],["Active immunity","主動免疫","Protection generated by one's own immune response."],["Passive immunity","被動免疫","Protection provided by antibodies from another source."],["Humoral immunity","體液性免疫","Adaptive immunity mediated by antibodies."],["Cell-mediated immunity","細胞媒介性免疫","Adaptive immunity mediated primarily by T cells."]],
"生殖與發育":[["Gamete","配子","A haploid reproductive cell."],["Zygote","合子","The diploid cell formed by fertilization."],["Cleavage","卵裂","Rapid early embryonic cell divisions."],["Morula","桑椹胚","A compact ball of cells formed during early development."],["Blastula","囊胚","An early embryo with a fluid-filled cavity in many animals."],["Gastrulation","原腸胚形成","The process establishing primary germ layers."],["Ectoderm","外胚層","The germ layer that forms the nervous system and epidermis, among other tissues."],["Mesoderm","中胚層","The germ layer that forms muscles, skeleton, and many internal tissues."],["Endoderm","內胚層","The germ layer that forms linings of digestive and respiratory systems."],["Placenta","胎盤","An organ mediating exchange between maternal and fetal circulations."]],
"植物學":[["Xylem","木質部","Vascular tissue that conducts water and minerals."],["Phloem","韌皮部","Vascular tissue that transports sugars and other organic solutes."],["Transpiration","蒸散作用","Water vapor loss from plant aerial parts, mainly through stomata."],["Stomata","氣孔","Adjustable pores that regulate gas exchange and water loss."],["Guard cell","保衛細胞","Cells that control stomatal opening."],["Cohesion-tension theory","凝聚張力說","The explanation of water ascent driven by transpiration pull."],["Auxin","生長素","A plant hormone involved in cell elongation and tropisms."],["Gibberellin","吉貝素","A plant hormone promoting stem elongation and seed germination."],["Cytokinin","細胞分裂素","A plant hormone promoting cell division."],["Abscisic acid","離層素","A plant hormone involved in stress responses and dormancy."],["Ethylene","乙烯","A gaseous plant hormone involved in fruit ripening."],["Xylem","木質部","Vascular tissue that conducts water and dissolved minerals."],["Phloem","韌皮部","Vascular tissue that transports sugars and other organic solutes."],["Casparian strip","凱氏帶","A waterproof barrier in the root endodermis that regulates apoplastic flow."],["Apoplast","質外體","The continuum of cell walls and extracellular spaces."],["Symplast","共質體","The connected cytoplasm of plant cells linked by plasmodesmata."],["Guard cell","保衛細胞","A specialized cell that controls the opening of a stoma."],["Transpiration pull","蒸散拉力","The tension generated by water evaporation that helps pull xylem water upward."],["Water potential","水勢","A measure of the potential energy of water that predicts its movement."],["C4 plant","C4 植物","A plant that initially fixes carbon into a four-carbon compound."],["CAM plant","景天酸代謝植物","A plant that commonly takes up CO2 at night to conserve water."],["Photorespiration","光呼吸","A process initiated when Rubisco reacts with oxygen rather than carbon dioxide."],["Double fertilization","雙重受精","The process in angiosperms that forms a zygote and usually triploid endosperm."],["Gametophyte","配子體","The haploid generation that produces gametes by mitosis."],["Sporophyte","孢子體","The diploid generation that produces spores by meiosis."],["Alternation of generations","世代交替","A life cycle alternating between multicellular gametophyte and sporophyte stages."],["Endosperm","胚乳","A nutritive tissue that supports embryo development in many flowering plants."]],
"演化與分類":[["Natural selection","天擇","Differential reproductive success associated with heritable variation."],["Fitness","適存度","The relative contribution of an individual's genes to future generations."],["Genetic drift","基因漂變","Random changes in allele frequencies due to sampling."],["Gene flow","基因流","Movement of alleles between populations."],["Hardy-Weinberg equilibrium","哈溫平衡","A model predicting stable allele and genotype frequencies under ideal conditions."],["Taxonomy","分類學","The science of naming and classifying organisms."],["Phylogeny","系統發生","The evolutionary history and relationships of organisms."],["Clade","演化支","A common ancestor and all of its descendants."],["Endosymbiotic theory","內共生學說","The hypothesis that some organelles originated from engulfed bacteria."]],
"生態學":[["Population","族群","Individuals of the same species living in the same area."],["Community","群集","All populations of different species in an area."],["Ecosystem","生態系","A community and its nonliving environment."],["Carrying capacity","環境容納量","The population size an environment can sustain over time."],["Competition","競爭","An interaction in which organisms use the same limited resource."],["Mutualism","互利共生","An interaction in which both species benefit."],["Parasitism","寄生","An interaction in which one organism benefits at the host's expense."],["Food web","食物網","A network of interconnected feeding relationships."],["Trophic level","營養階層","A feeding position in a food chain or web."],["Biomagnification","生物放大作用","Increasing concentration of certain substances at higher trophic levels."],["Biodiversity","生物多樣性","Variation at genetic, species, and ecosystem levels."]],
"實驗與科學探究":[["Hypothesis","假說","A testable proposed explanation."],["Independent variable","自變因","The factor deliberately changed by the investigator."],["Dependent variable","依變因","The measured outcome of an experiment."],["Control group","對照組","A comparison group that does not receive the experimental treatment."],["Confounding variable","混淆變因","An uncontrolled factor that may influence the outcome."],["Replication","重複試驗","Repeating measurements or experiments to assess reliability."],["Correlation","相關","A statistical association between variables."],["Causation","因果關係","A relationship in which one factor produces a change in another."],["Standard deviation","標準差","A measure of the spread of data around the mean."],["Reproducibility","可再現性","The ability to obtain consistent results using the same methods."]]
};
const glossaryExpansion = {
"生命科學與生物化學":[
["Emergent property","湧現性質","A system-level property that arises from interactions among simpler components."],
["Negative feedback","負回饋","A regulatory mechanism in which a response reduces the initial change."],
["Positive feedback","正回饋","A regulatory mechanism in which a response amplifies the initial change."],
["Control variable","控制變因","A factor kept constant so that the effect of the independent variable can be assessed."]
],
"細胞學與胞器":[
["Cytosol","細胞質基質","The aqueous component of the cytoplasm in which many metabolic reactions occur."],
["Cytoskeleton","細胞骨架","A network of protein filaments that supports cell shape, movement, and intracellular transport."],
["Golgi apparatus","高基氏體","An organelle that modifies, sorts, and packages proteins and lipids."],
["Lysosome","溶體","A membrane-bound organelle containing enzymes that digest macromolecules and cellular materials."]
],
"細胞膜與物質運輸":[
["Facilitated diffusion","促進性擴散","Passive movement down a concentration or electrochemical gradient through a membrane protein."],
["Active transport","主動運輸","Movement of substances against a gradient using energy directly or indirectly."],
["Electrochemical gradient","電化學梯度","The combined effect of a concentration difference and an electrical potential across a membrane."],
["Exocytosis","胞吐作用","The release of substances when intracellular vesicles fuse with the plasma membrane."]
],
"酵素與細胞呼吸":[
["Substrate-level phosphorylation","受質層級磷酸化","The direct transfer of a phosphate group from a metabolic intermediate to ADP."],
["Oxidative phosphorylation","氧化磷酸化","ATP production driven by electron transport and a proton gradient across a membrane."],
["Chemiosmosis","化學滲透作用","The movement of protons down an electrochemical gradient through ATP synthase."],
["Fermentation","發酵作用","An anaerobic pathway that regenerates NAD+ so glycolysis can continue."]
],
"光合作用":[
["Photosystem II","光系統 II","A pigment-protein complex that uses light energy to drive water oxidation and electron transfer."],
["Photosystem I","光系統 I","A pigment-protein complex that re-energizes electrons for the reduction of NADP+."],
["Photolysis","光解作用","The light-driven splitting of water during the light-dependent reactions of photosynthesis."],
["Photorespiration","光呼吸作用","A process initiated when Rubisco binds oxygen instead of carbon dioxide, reducing photosynthetic efficiency."]
],
"細胞分裂與生殖":[
["Chromatid","染色分體","One of two DNA-containing copies of a replicated chromosome."],
["Centromere","著絲點","The chromosome region where sister chromatids are joined and the kinetochore forms."],
["Spindle apparatus","紡錘體","A microtubule-based structure that moves chromosomes during cell division."],
["Cytokinesis","細胞質分裂","The division of the cytoplasm to form separate daughter cells."]
],
"遺傳學":[
["Test cross","測交","A cross with a homozygous recessive individual used to infer an unknown genotype."],
["Incomplete dominance","不完全顯性","An inheritance pattern in which the heterozygote has an intermediate phenotype."],
["Codominance","共顯性","An inheritance pattern in which both alleles are fully expressed in a heterozygote."],
["Genetic linkage","基因連鎖","The tendency of genes located close together on a chromosome to be inherited together."]
],
"分子生物學":[
["Codon","密碼子","A three-nucleotide sequence in mRNA that specifies an amino acid or a stop signal."],
["Anticodon","反密碼子","A three-nucleotide sequence in tRNA that pairs with a complementary mRNA codon."],
["Promoter","啟動子","A DNA sequence where transcription machinery assembles to initiate transcription."],
["Intron","內含子","A transcribed region of a eukaryotic gene removed from pre-mRNA during RNA processing."]
],
"植物的生殖、發育與世代交替":[
["Pollination","授粉","The transfer of pollen from an anther to a receptive stigma."],
["Double fertilization","雙重受精","The angiosperm process in which one sperm fertilizes the egg and another fuses with the central cell."],
["Endosperm","胚乳","A nutritive tissue in many angiosperm seeds that supports embryo development."],
["Alternation of generations","世代交替","A life cycle alternating between multicellular haploid gametophyte and diploid sporophyte stages."]
],
"基因表現調控與表觀遺傳":[
["Transcription factor","轉錄因子","A protein that binds specific DNA sequences and regulates transcription."],
["Enhancer","增強子","A regulatory DNA sequence that can increase transcription from a target gene."],
["Silencer","沉默子","A regulatory DNA sequence that can reduce transcription of a target gene."],
["DNA methylation","DNA 甲基化","The addition of methyl groups to DNA, often associated with altered gene expression."]
],
"生物科技":[
["Restriction enzyme","限制酶","An enzyme that recognizes specific DNA sequences and cleaves DNA at or near those sites."],
["Plasmid","質體","A small, independently replicating DNA molecule commonly used as a cloning vector."],
["Gel electrophoresis","凝膠電泳","A technique that separates DNA, RNA, or proteins according to size and other properties."],
["CRISPR-Cas9","CRISPR-Cas9 基因編輯系統","A programmable system that uses guide RNA and Cas9 to target a specific DNA sequence."]
],
"消化與吸收":[
["Peristalsis","蠕動","Coordinated waves of smooth-muscle contraction that propel contents through the digestive tract."],
["Gastric chief cell","胃主細胞","A stomach cell that secretes pepsinogen, the inactive precursor of pepsin."],
["Parietal cell","胃壁細胞","A stomach cell that secretes hydrochloric acid and intrinsic factor."],
["Pancreatic duct","胰管","A duct that carries pancreatic secretions toward the duodenum."]
],
"呼吸與氣體交換":[
["Alveolus","肺泡","A tiny air sac where oxygen and carbon dioxide diffuse between air and pulmonary capillary blood."],
["Surfactant","表面張力素","A substance that lowers surface tension in alveoli and helps prevent their collapse."],
["Tidal volume","潮氣容積","The volume of air inhaled or exhaled during a normal quiet breath."],
["Vital capacity","肺活量","The maximum volume of air that can be exhaled after a maximal inhalation."]
],
"循環系統與血液":[
["Hemoglobin","血紅素","An iron-containing protein in red blood cells that transports most oxygen in blood."],
["Platelet","血小板","A cell fragment that contributes to blood clot formation."],
["Cardiac output","心輸出量","The volume of blood pumped by one ventricle per minute."],
["Pulmonary circulation","肺循環","The blood-flow pathway between the heart and lungs for gas exchange."]
],
"排泄與滲透調節":[
["Nephron","腎元","The functional unit of the kidney where filtration and selective reabsorption occur."],
["Glomerular filtration","腎絲球過濾","The movement of water and small solutes from glomerular blood into Bowman's capsule."],
["Tubular reabsorption","腎小管再吸收","The return of selected substances from tubular fluid to the blood."],
["Antidiuretic hormone (ADH)","抗利尿激素","A hormone that increases water reabsorption in the kidney collecting ducts."]
],
"神經系統與感覺":[
["Action potential","動作電位","A rapid, transient change in membrane potential that propagates along an excitable cell."],
["Synapse","突觸","A junction where a neuron communicates with another cell."],
["Neurotransmitter","神經傳遞物質","A chemical messenger released by neurons to transmit signals across chemical synapses."],
["Refractory period","不反應期","A period after an action potential when a neuron cannot or is less able to fire another one."]
],
"內分泌與恆定":[
["Insulin","胰島素","A pancreatic hormone that promotes glucose uptake and storage, lowering blood glucose."],
["Glucagon","升糖素","A pancreatic hormone that raises blood glucose, partly by stimulating glycogen breakdown."],
["Thyroxine (T4)","甲狀腺素","A thyroid hormone that contributes to regulation of metabolic activity and development."],
["Cortisol","皮質醇","A steroid hormone involved in long-term stress responses and metabolic regulation."]
],
"免疫系統":[
["Phagocytosis","吞噬作用","The uptake and digestion of particles or microorganisms by a cell."],
["Clonal selection","克隆選擇","The activation and proliferation of lymphocytes whose receptors recognize a particular antigen."],
["Memory cell","記憶細胞","A long-lived lymphocyte that enables a faster response after re-exposure to an antigen."],
["Complement system","補體系統","A group of plasma proteins that enhance inflammation, opsonization, and pathogen elimination."]
],
"生殖與發育":[
["Implantation","著床","The attachment and embedding of an early embryo into the uterine lining."],
["Placenta","胎盤","A temporary organ that supports exchange between maternal and fetal circulations."],
["Spermatogenesis","精子生成","The process by which sperm cells develop from germ cells in the testes."],
["Oogenesis","卵子生成","The process by which female germ cells develop into mature ova."]
],
"植物學":[
["Xylem vessel","木質部導管","A water-conducting structure formed by vessel elements in many vascular plants."],
["Phloem sieve tube","韌皮部篩管","A conducting tissue that transports sugars and other organic substances in plants."],
["Transpiration","蒸散作用","The loss of water vapor from plant surfaces, especially through stomata."],
["Stoma","氣孔","A pore in the plant epidermis, regulated by guard cells, that permits gas exchange."]
],
"演化與分類":[
["Homologous structure","同源構造","A structure shared because of common ancestry, even if its current functions differ."],
["Analogous structure","同功構造","A structure with a similar function that evolved independently in different lineages."],
["Genetic drift","遺傳漂變","Random changes in allele frequencies, especially influential in small populations."],
["Founder effect","創始者效應","Genetic drift that occurs when a new population is established by a small sample of a source population."]
],
"生態學":[
["Carrying capacity","負荷量","The population size an environment can sustain over time under given conditions."],
["Ecological succession","生態演替","The change in community composition and structure over time."],
["Keystone species","關鍵種","A species with an ecological effect disproportionately large relative to its abundance."],
["Biomagnification","生物放大作用","The increase in concentration of certain persistent substances at higher trophic levels."]
],
"實驗與科學探究":[
["Independent variable","自變因","The factor deliberately changed by a researcher in an experiment."],
["Dependent variable","應變因","The measured outcome that may respond to changes in the independent variable."],
["Control group","對照組","A comparison group that does not receive the experimental treatment."],
["Sampling bias","抽樣偏差","A systematic error caused when a sample does not represent the population of interest."]
]
};
for (const [category, entries] of Object.entries(glossaryExpansion)) {
  const target = glossary[category] ||= [];
  const known = new Set(target.map(entry => String(entry[0] || "").trim().toLowerCase()));
  for (const entry of entries) {
    const key = String(entry[0]).trim().toLowerCase();
    if (!known.has(key)) { target.push(entry); known.add(key); }
  }
}

(glossary["植物的生殖、發育與世代交替"] ||= []).push(
["Anther","花藥","The pollen-producing part of the stamen."],
["Stigma","柱頭","The receptive surface where pollen grains land."],
["Style","花柱","The structure connecting the stigma to the ovary."],
["Ovule","胚珠","The structure that develops into a seed after fertilization."],
["Pollen grain","花粉粒","The male gametophyte of seed plants."],
["Pollen tube","花粉管","A tube that transports sperm cells toward the ovule."],
["Microspore","小孢子","A haploid spore that develops into the male gametophyte."],
["Megaspore","大孢子","A haploid spore that develops into the female gametophyte."],
["Double fertilization","雙重受精","The angiosperm process that forms a zygote and usually triploid endosperm."],
["Endosperm","胚乳","A nutritive tissue that supports embryo development in many seeds."],
["Alternation of generations","世代交替","A life cycle alternating between haploid gametophyte and diploid sporophyte."]
);
(glossary["基因表現調控與表觀遺傳"] ||= []).push(
["Gene regulation","基因調控","The control of when, where, and how much a gene is expressed."],
["Operon","操縱組","A group of genes controlled together by shared regulatory elements."],
["Promoter","啟動子","A DNA sequence where RNA polymerase and transcription factors assemble."],
["Operator","操縱基因區","A regulatory DNA site where a repressor can bind."],
["Repressor","抑制蛋白","A regulatory protein that reduces transcription."],
["Inducer","誘導物","A molecule that increases gene expression by affecting a regulatory protein."],
["Corepressor","輔抑制物","A molecule that helps a repressor inhibit transcription."],
["Lac operon","乳糖操縱組","An inducible bacterial gene system for lactose utilization."],
["Trp operon","色胺酸操縱組","A repressible bacterial gene system for tryptophan biosynthesis."],
["Transcription factor","轉錄因子","A protein that binds DNA or other proteins to regulate transcription."],
["Enhancer","增強子","A DNA regulatory sequence that can increase transcription."],
["Silencer","沉默子","A DNA regulatory sequence that can reduce transcription."],
["Epigenetics","表觀遺傳學","Heritable or persistent changes in gene activity without changing DNA sequence."],
["DNA methylation","DNA 甲基化","Addition of methyl groups to DNA, often associated with reduced transcription."],
["Histone acetylation","組蛋白乙醯化","A histone modification often associated with more accessible chromatin."],
["Alternative splicing","選擇性剪接","Processing one pre-mRNA in different ways to produce distinct mRNAs."],
["MicroRNA (miRNA)","微小 RNA","A small RNA that can reduce target mRNA stability or translation."],
["Transcriptome","轉錄體","The complete set of RNA transcripts in a cell or tissue under given conditions."],
["RNA sequencing (RNA-seq)","RNA 定序","A method for measuring and analyzing RNA transcripts."],
["Reporter gene","報導基因","A gene used to monitor the activity of a regulatory sequence."],
["Western blot","西方墨點法","A method for detecting a specific protein in a sample."]
);
(glossary["消化與營養吸收"] ||= []).push(["Brush border","刷狀緣","中文詳解：小腸上皮細胞頂端大量微絨毛形成的刷狀外觀，擴大吸收表面積；其膜上具有雙醣酶、胜肽酶及多種營養素轉運蛋白。English: The microvillus-covered apical surface of intestinal epithelial cells, specialized for final digestion and absorption."],["SGLT1","鈉－葡萄糖共同運輸蛋白","A sodium-dependent transporter for glucose and galactose."],["GLUT5","果糖運輸蛋白","A transporter that facilitates fructose entry into enterocytes."],["GLUT2","葡萄糖運輸蛋白 2","A transporter involved in monosaccharide exit from enterocytes."],["Pepsinogen","胃蛋白酶原","中文詳解：由胃主細胞分泌的無活性酶原，在胃酸提供的低 pH 環境下轉變為胃蛋白酶；以酶原形式分泌可避免細胞內蛋白質遭提前分解。English: The inactive gastric precursor that is activated to pepsin in an acidic environment."],["Trypsin","胰蛋白酶","中文詳解：由胰蛋白酶原活化而來的胰臟內切蛋白酶，可切割特定鹼性胺基酸附近的胜肽鍵，並活化其他胰臟酶原。English: A pancreatic endopeptidase that digests proteins and activates other pancreatic zymogens."],["Enteropeptidase","腸激酶","An intestinal enzyme that activates trypsinogen."],["Pancreatic lipase","胰脂肪酶","中文詳解：小腸脂質消化的主要酵素，水解三酸甘油酯特定酯鍵，主要產生 2-單酸甘油酯與游離脂肪酸；輔脂酶可協助其在脂滴界面作用。English: The major intestinal triglyceride-digesting enzyme, aided by colipase."],["Micelle","微膠粒","中文詳解：由膽鹽形成的微小聚集體，可攜帶脂肪酸、單酸甘油酯、膽固醇與脂溶性維生素穿過腸腔水相，抵達刷狀緣附近；不是乳糜微粒。English: A bile-salt aggregate that delivers lipid digestion products to the intestinal brush border."],["Chylomicron","乳糜微粒","中文詳解：由小腸上皮細胞組裝的脂蛋白顆粒，富含膳食三酸甘油酯並含 ApoB-48，經胞吐進入乳糜管與淋巴，最後匯入血液；不直接先進入肝門靜脈。English: An intestinal lipoprotein that transports dietary lipids through lymph before entering blood."],["Lacteal","乳糜管","中文詳解：位於小腸絨毛中央的淋巴微血管，負責接收乳糜微粒；與絨毛周圍接收單醣及胺基酸的血液微血管不同。English: The central lymphatic capillary in an intestinal villus that absorbs chylomicrons."],["Hepatic portal vein","肝門靜脈","A vessel carrying nutrient-rich blood from the digestive tract to the liver."],["Enterohepatic circulation","腸肝循環","The recycling of bile salts between intestine and liver."],["Gastrin","胃泌素","A hormone that stimulates gastric secretion and activity."],["Secretin","分泌素","A hormone that promotes bicarbonate-rich pancreatic secretion."],["Cholecystokinin","膽囊收縮素","A hormone that stimulates pancreatic enzyme secretion and gallbladder contraction."],["Enteric nervous system","腸神經系統","The neural network within the gastrointestinal tract."]);
glossary["內分泌與恆定"].push(["Receptor","受器","A sensor or molecule that detects a signal or change."],["Control center","控制中心","The component that integrates information and coordinates a response."],["Effector","效應器","A tissue or organ that carries out a regulatory response."],["Regulated variable","受調節變數","A physiological quantity maintained within a functional range."],["Hypothalamus","下視丘","A brain region that coordinates several homeostatic functions."],["Vasodilation","血管擴張","Widening of blood vessels, often increasing skin blood flow."],["Vasoconstriction","血管收縮","Narrowing of blood vessels, often reducing heat loss."],["Shivering","顫抖","Involuntary muscle activity that increases heat production."],["Osmoreceptor","滲透受器","A sensory cell that detects changes in osmolarity."],["Aquaporin","水通道蛋白","A membrane channel that facilitates water movement."],["Renin","腎素","An enzyme that initiates the renin-angiotensin system."],["Angiotensin II","血管張力素 II","A peptide that promotes vasoconstriction and aldosterone release."],["Aldosterone","醛固酮","A hormone that increases renal sodium reabsorption and potassium secretion."],["Parathyroid hormone","副甲狀腺素","A hormone that raises blood calcium concentration."],["Calcitonin","降鈣素","A hormone that can reduce bone resorption."],["Bicarbonate buffer system","碳酸氫根緩衝系統","A major extracellular buffer involving carbon dioxide and bicarbonate."]);

// Remove older short-form duplicates now covered by the expanded, fully defined entries.
glossary["消化與營養吸收"] = glossary["消化與營養吸收"].filter(t => !["SGLT1","GLUT5","GLUT2","Enteropeptidase","Hepatic portal vein","Enterohepatic circulation","Gastrin","Secretin","Cholecystokinin","Enteric nervous system"].includes(t[0]));

/* Chapter 12 deep glossary expansion: anatomy, histology, motility, secretion,
   enzymology, absorption, transport, regulation, microbiota and disorders. */
glossary["消化與營養吸收"].push(
["Alimentary canal (Gastrointestinal tract, GI tract)","消化管；胃腸道","中文詳解：由口腔延伸至肛門的連續管道，依序包含口腔、咽、食道、胃、小腸與大腸。食物在管腔內被推進、分解，未吸收殘渣最後排出。English: The continuous digestive tube from mouth to anus."],
["Accessory digestive organs","消化附屬器官","中文詳解：協助消化但食物通常不會通過其內部的器官，包括唾液腺、肝臟、膽囊與胰臟。它們提供唾液、膽汁或胰液。English: Organs that aid digestion by secreting substances into the digestive tract."],
["Ingestion","攝食；攝入","中文詳解：食物進入口腔的過程，是消化的起點；不同於吸收（absorption），攝食尚未代表養分進入血液或淋巴。English: The taking of food into the mouth."],
["Oral cavity","口腔","中文詳解：消化道起始部位，具有牙齒、舌與唾液；在此進行咀嚼、食物混合及澱粉的初步化學消化。English: The mouth cavity where food is ingested and mechanically processed."],
["Pharynx","咽","中文詳解：連接口腔、鼻腔、喉與食道的肌肉性通道；吞嚥時協助將食團導向食道，並需協調呼吸道保護機制。English: A muscular passage involved in swallowing."],
["Esophagus","食道","中文詳解：連接口咽與胃的肌肉管道，主要藉蠕動將食團送往胃；本身不是主要消化與吸收場所。English: A muscular tube that transports the bolus to the stomach."],
["Upper esophageal sphincter (UES)","上食道括約肌","中文詳解：位於咽與食道交界的環狀肌，平時維持關閉以減少空氣進入食道，吞嚥時短暫放鬆。English: A sphincter that regulates entry from the pharynx into the esophagus."],
["Lower esophageal sphincter (LES)","下食道括約肌","中文詳解：位於食道與胃交界的高壓區，協助阻止胃內容物逆流；其屏障功能不足與胃食道逆流有關。English: A high-pressure region that helps prevent reflux of gastric contents."],
["Gastroesophageal junction","胃食道交界","中文詳解：食道接入胃的區域，與下食道括約肌及橫膈腳共同形成抗逆流屏障。English: The anatomical junction between the esophagus and stomach."],
["Stomach","胃","中文詳解：可暫存、攪拌食物並分泌胃液的中空肌肉器官；胃酸使蛋白質變性並提供胃蛋白酶作用環境，胃也能吸收少量物質。English: A muscular organ that stores and mixes food and begins substantial protein digestion."],
["Cardia","賁門部","中文詳解：胃接近食道入口的區域，位於胃食道交界附近；不要與幽門（pylorus）混淆。English: The region of the stomach adjacent to the esophageal opening."],
["Fundus of stomach","胃底","中文詳解：胃上方膨大的穹隆區，常可容納吞入的空氣與部分食物；不是胃的出口。English: The dome-shaped superior region of the stomach."],
["Body of stomach","胃體","中文詳解：胃的主要中央區域，具有胃腺，參與胃液分泌與食物攪拌。English: The central and largest region of the stomach."],
["Pylorus","幽門部","中文詳解：胃接近十二指腸的遠端區域，包含幽門竇與幽門管，參與胃內容物排空調節。English: The distal region of the stomach leading to the duodenum."],
["Pyloric sphincter","幽門括約肌","中文詳解：位於胃與十二指腸交界的平滑肌括約肌，控制食糜分批進入小腸。English: A smooth-muscle sphincter controlling gastric emptying into the duodenum."],
["Rugae","胃皺襞","中文詳解：胃空虛時黏膜與黏膜下層形成的皺褶，胃擴張時可部分展平，增加胃的容納能力。English: Folds of the stomach lining that flatten as the stomach expands."],
["Small intestine","小腸","中文詳解：包含十二指腸、空腸與迴腸，是大部分化學消化與營養吸收發生的場所；其內表面具有多層次擴大表面積的構造。English: The main site of enzymatic digestion and nutrient absorption."],
["Duodenum","十二指腸","中文詳解：小腸第一段，接收胃排出的酸性食糜、膽汁與胰液；胰液中的碳酸氫根可中和酸性內容物。English: The first segment of the small intestine, receiving chyme, bile and pancreatic juice."],
["Jejunum","空腸","中文詳解：小腸中段，具有發達的環狀皺襞與絨毛，是多種營養素吸收的重要區域。English: The middle segment of the small intestine and a major site of nutrient absorption."],
["Ileum","迴腸","中文詳解：小腸末段，與膽鹽再吸收及維生素 B12－內在因子複合物吸收尤其相關。English: The final segment of the small intestine, important for bile-acid and vitamin B12 absorption."],
["Ileocecal valve","迴盲瓣","中文詳解：位於迴腸與盲腸交界，協助調節小腸內容物進入大腸並減少大腸內容物逆流。English: A valve-like structure regulating passage from ileum to cecum."],
["Large intestine","大腸","中文詳解：包含盲腸、結腸、直腸與肛管，主要回收水分與電解質、利用腸道菌代謝部分未消化物，並形成糞便。English: The gut region responsible mainly for water and electrolyte recovery and feces formation."],
["Cecum","盲腸","中文詳解：大腸起始的盲端囊狀構造，接收迴腸內容物，並連接闌尾。English: The pouch-like first part of the large intestine."],
["Appendix","闌尾","中文詳解：連接盲腸的細長盲端構造，含有豐富淋巴組織，並非人體主要消化器官。English: A narrow blind-ended tube attached to the cecum."],
["Colon","結腸","中文詳解：大腸主要部分，分為升結腸、橫結腸、降結腸與乙狀結腸，負責水分與電解質回收及糞便推進。English: The major portion of the large intestine."],
["Rectum","直腸","中文詳解：大腸末端的暫存區，糞便進入後可引發排便反射。English: The terminal storage region of the large intestine before the anal canal."],
["Anal canal","肛管","中文詳解：直腸通往肛門的短通道，具有內、外肛門括約肌協調排便。English: The short terminal passage leading to the anus."],
["Salivary gland","唾液腺","中文詳解：分泌唾液的外分泌腺，主要包括腮腺、顎下腺與舌下腺；唾液潤滑食物並開始澱粉消化。English: An exocrine gland that produces saliva."],
["Parotid gland","腮腺","中文詳解：三對主要唾液腺中最大者，分泌較偏漿液性的唾液，含有唾液澱粉酶。English: The largest major salivary gland, producing predominantly serous saliva."],
["Submandibular gland","顎下腺","中文詳解：位於下顎下方的主要唾液腺，混合分泌漿液與黏液，是靜止狀態下唾液的重要來源。English: A major mixed salivary gland beneath the mandible."],
["Sublingual gland","舌下腺","中文詳解：位於舌下的主要唾液腺，分泌物較偏黏液性，有助於潤滑口腔。English: A major salivary gland beneath the tongue that produces mucus-rich saliva."],
["Liver","肝臟","中文詳解：人體重要代謝器官，製造膽汁、處理門脈送來的養分、調節血糖、合成血漿蛋白並進行解毒與生物轉化。English: A major metabolic organ that produces bile and processes absorbed nutrients."],
["Hepatocyte","肝細胞","中文詳解：肝臟主要實質細胞，負責膽汁生成、醣類與脂質代謝、血漿蛋白合成及多種物質的生物轉化。English: The principal functional cell of the liver."],
["Gallbladder","膽囊","中文詳解：儲存並濃縮肝臟製造的膽汁；進食脂肪後，膽囊收縮將膽汁排入十二指腸。膽囊本身不製造膽汁。English: A sac that stores and concentrates bile made by the liver."],
["Pancreas","胰臟","中文詳解：兼具外分泌與內分泌功能。外分泌部將消化酵素與碳酸氫根送入十二指腸；胰島則分泌胰島素、升糖素等激素。English: A mixed gland with digestive exocrine and hormone-secreting endocrine functions."],
["Pancreatic acinar cell","胰臟腺泡細胞","中文詳解：胰臟外分泌部的腺泡細胞，合成並分泌多種消化酵素或其酶原，尤其包括蛋白質消化酵素原。English: An exocrine pancreatic cell that secretes digestive enzymes and zymogens."],
["Pancreatic duct cell","胰管細胞","中文詳解：胰管上皮細胞，分泌富含碳酸氫根的水溶液，協助中和由胃進入十二指腸的酸性食糜。English: A ductal cell that contributes bicarbonate-rich pancreatic fluid."],
["Mucosa","黏膜層","中文詳解：消化管壁最內層，通常由上皮、固有層與黏膜肌組成，負責分泌、吸收與屏障保護。English: The innermost gastrointestinal wall layer, involved in secretion, absorption and protection."],
["Epithelium","上皮組織","中文詳解：覆蓋消化管腔面並形成腺體的細胞層；其型態依部位功能而異，例如食道多層扁平上皮、小腸單層柱狀上皮。English: The cell layer lining the lumen and forming digestive glands."],
["Lamina propria","固有層","中文詳解：黏膜上皮下方的疏鬆結締組織，含微血管、淋巴管、免疫細胞與神經，支援上皮並參與吸收後運輸。English: The connective-tissue layer beneath the mucosal epithelium."],
["Muscularis mucosae","黏膜肌層","中文詳解：黏膜內薄層平滑肌，可造成局部黏膜運動，協助腺體排出分泌物並改變黏膜與腔內容物的接觸。English: A thin smooth-muscle layer producing local movements of the mucosa."],
["Submucosa","黏膜下層","中文詳解：位於黏膜外側的結締組織層，含較大的血管、淋巴管與黏膜下神經叢；十二指腸可見布氏腺。English: A connective-tissue layer containing vessels, lymphatics and the submucosal plexus."],
["Submucosal plexus (Meissner's plexus)","黏膜下神經叢；梅斯納神經叢","中文詳解：腸神經系統的一部分，位於黏膜下層，主要調節局部腺體分泌、黏膜活動與局部血流。English: An enteric nerve plexus that regulates secretion and local mucosal functions."],
["Muscularis externa","外肌層；肌肉層","中文詳解：消化管壁主要推進肌層，通常由內環肌與外縱肌構成；胃另有斜肌層，可加強攪拌。English: The main smooth-muscle layer responsible for gastrointestinal mixing and propulsion."],
["Circular muscle","環形肌；環肌","中文詳解：肌纖維環繞消化管排列，收縮時使管腔變窄，常與縱肌協調形成蠕動或分節運動。English: A muscle layer arranged circumferentially around the gut."],
["Longitudinal muscle","縱走肌；縱肌","中文詳解：肌纖維沿消化管長軸排列，收縮時使該段縮短，與環肌協調推進內容物。English: A muscle layer aligned along the length of the gut."],
["Oblique muscle","斜肌","中文詳解：胃特有的額外肌層之一，與環肌、縱肌共同產生強力攪拌，使食物與胃液混合。English: An additional oblique muscle layer in the stomach that enhances mixing."],
["Myenteric plexus (Auerbach's plexus)","肌間神經叢；奧爾巴赫神經叢","中文詳解：位於外肌層環肌與縱肌之間，屬腸神經系統，主要協調消化道平滑肌張力、蠕動與運動模式。English: An enteric plexus between muscle layers that primarily regulates gut motility."],
["Serosa","漿膜","中文詳解：消化管具有腹膜覆蓋部位的最外層，表面有間皮，可減少器官間摩擦。English: The outer serous covering of intraperitoneal digestive organs."],
["Adventitia","外膜","中文詳解：部分消化管段（如多數食道）外側的結締組織層，將器官固定於周圍組織；與可滑動的漿膜不同。English: An outer connective-tissue layer anchoring an organ to surrounding structures."],
["Plicae circulares","環狀皺襞；克氏皺襞","中文詳解：小腸黏膜與黏膜下層形成的永久性環狀皺褶，增加表面積並減慢食糜前進；不同於絨毛與微絨毛。English: Permanent folds of mucosa and submucosa in the small intestine."],
["Villus (plural: villi)","腸絨毛","中文詳解：小腸黏膜向腸腔突出的指狀構造，內含微血管與乳糜管，增加吸收面積並將養分導入循環。English: A finger-like mucosal projection containing capillaries and a lacteal."],
["Microvillus (plural: microvilli)","微絨毛","中文詳解：腸上皮細胞頂端細胞膜形成的微小突起，內有肌動蛋白骨架；大量微絨毛構成刷狀緣，擴大膜表面積。English: A microscopic apical membrane projection that increases absorptive surface area."],
["Enterocyte","腸上皮吸收細胞","中文詳解：小腸主要吸收細胞，具有頂端刷狀緣與基底外側膜，負責單醣、胺基酸、脂質消化產物及其他營養素的跨上皮運輸。English: An intestinal epithelial cell specialized for nutrient absorption."],
["Goblet cell","杯狀細胞","中文詳解：分布於腸上皮的單細胞黏液腺，分泌黏蛋白形成黏液，潤滑腸腔並協助保護上皮。English: A mucus-secreting epithelial cell in the intestinal lining."],
["Crypt of Lieberkühn","腸腺；利伯昆氏隱窩","中文詳解：位於腸絨毛之間向黏膜深處延伸的腺窩，含幹細胞與分泌細胞，參與上皮更新及腸液分泌。English: An intestinal gland between villi that supports epithelial renewal and secretion."],
["Brunner's glands","布氏腺；十二指腸腺","中文詳解：位於十二指腸黏膜下層的黏液腺，分泌偏鹼性黏液，協助保護十二指腸並中和酸性內容物。English: Submucosal glands of the duodenum that secrete alkaline mucus."],
["Peyer's patches","派氏斑；集合淋巴小結","中文詳解：迴腸黏膜與黏膜下層中的大型淋巴組織集合，監測腸腔抗原並參與腸道黏膜免疫。English: Aggregated lymphoid nodules in the ileum involved in mucosal immunity."],
["Mastication","咀嚼","中文詳解：牙齒、顎與舌將食物切碎、磨細並與唾液混合的機械性消化過程，可增加酵素作用表面積。English: Mechanical breakdown of food by chewing."],
["Deglutition","吞嚥","中文詳解：將食團由口腔經咽與食道送往胃的協調過程，包含口腔期、咽期與食道期。English: The coordinated process of moving a bolus from the mouth to the stomach."],
["Bolus","食團","中文詳解：食物經咀嚼並與唾液混合後形成、可被吞嚥的團塊；進入胃後與胃液混合形成食糜。English: A soft mass of chewed food ready to be swallowed."],
["Chyme","食糜","中文詳解：食物在胃內與胃液混合並經攪拌形成的半流體內容物，之後經幽門分批進入十二指腸。English: The semifluid mixture of partially digested food and gastric juice."],
["Peristalsis","蠕動","中文詳解：消化管平滑肌依序協調收縮與舒張，使內容物沿管道推進；常見機制為食團後方收縮、前方舒張。English: Coordinated waves of contraction that propel contents along the digestive tract."],
["Segmentation","分節運動","中文詳解：小腸局部環肌交替收縮，使食糜反覆混合並增加與消化液、黏膜接觸；主要功能是混合而非長距離推進。English: Local alternating contractions that mix intestinal contents."],
["Gastric emptying","胃排空","中文詳解：胃內容物經幽門進入十二指腸的過程，受食物顆粒大小、能量密度、脂肪、酸度及腸道激素調節。English: The regulated delivery of stomach contents into the duodenum."],
["Defecation","排便","中文詳解：直腸擴張引發排便反射，內肛門括約肌受自主神經調控、外肛門括約肌受意識控制，兩者協調完成排便。English: The elimination of feces through coordinated rectal and sphincter activity."],
["Mechanical digestion","機械性消化","中文詳解：透過咀嚼、胃攪拌與腸道混合改變食物大小與形態，不直接切斷化學鍵，但增加酵素可作用的表面積。English: Physical breakdown and mixing of food without chemical bond hydrolysis."],
["Chemical digestion","化學性消化","中文詳解：主要由酵素催化水解反應，將醣類、蛋白質與脂質等大分子轉成可吸收的小分子。English: Enzyme-mediated breakdown of food molecules into absorbable units."],
["Hydrolysis","水解","中文詳解：利用水分子切斷化學鍵的反應；消化酵素常以水解方式切斷醣苷鍵、胜肽鍵或酯鍵。English: Cleavage of a chemical bond by the addition of water."],
["Digestive secretion","消化液分泌","中文詳解：消化道腺體或器官將水、離子、黏液、酸、膽汁或酵素釋放至腸腔的過程。English: Release of fluids and molecules into the digestive lumen."],
["Gastric juice","胃液","中文詳解：由胃腺分泌，主要包含鹽酸、胃蛋白酶原、黏液、碳酸氫根與內在因子等成分；組成依細胞種類而異。English: The secretion of the stomach containing acid, enzymes or zymogens, mucus and intrinsic factor."],
["Parietal cell","壁細胞；泌酸細胞","中文詳解：胃腺細胞，分泌鹽酸與內在因子；鹽酸提供低 pH 並促進胃蛋白酶原活化，內在因子協助維生素 B12 吸收。English: A gastric gland cell that secretes hydrochloric acid and intrinsic factor."],
["Chief cell","主細胞；酶原細胞","中文詳解：胃腺細胞，主要分泌胃蛋白酶原；胃內酸性環境促進其轉變為活性胃蛋白酶。English: A gastric gland cell that secretes pepsinogen."],
["Mucous neck cell","黏液頸細胞","中文詳解：位於胃腺頸部，分泌黏液，與表面黏液細胞共同參與胃黏膜保護。English: A gastric gland cell that secretes mucus."],
["G cell","G 細胞","中文詳解：胃竇及部分十二指腸的內分泌細胞，分泌胃泌素，受胜肽、胺基酸、胃擴張及神經訊號調節。English: An enteroendocrine cell that releases gastrin."],
["ECL cell (Enterochromaffin-like cell)","腸嗜鉻樣細胞","中文詳解：胃體與胃底的內分泌樣細胞，受胃泌素等訊號刺激釋放組織胺，進一步促進壁細胞分泌胃酸。English: A gastric cell that releases histamine to stimulate acid secretion."],
["Hydrochloric acid (HCl)","鹽酸","中文詳解：由胃壁細胞分泌，使胃腔維持強酸環境，可使蛋白質變性、促進胃蛋白酶原活化並抑制部分微生物；本身不是蛋白酶。English: Gastric acid that denatures proteins and supports pepsin activation."],
["Intrinsic factor (IF)","內在因子","中文詳解：由胃壁細胞分泌的醣蛋白，與維生素 B12 結合後，使其能在末端迴腸經受體介導吸收。English: A gastric glycoprotein required for efficient vitamin B12 absorption in the terminal ileum."],
["Mucus-bicarbonate barrier","黏液－碳酸氫根屏障","中文詳解：胃表面黏液層內含碳酸氫根，形成靠近上皮的較高 pH 微環境，減少胃酸與胃蛋白酶對黏膜的傷害。English: A protective gastric surface layer that limits acid and pepsin injury."],
["Pepsin","胃蛋白酶","中文詳解：胃內活性蛋白酶，由胃蛋白酶原在酸性環境中活化，偏好切割蛋白質內部的胜肽鍵，產生較短胜肽。English: An acidic gastric protease that begins protein digestion."],
["Salivary amylase (Ptyalin)","唾液澱粉酶；唾液澱粉水解酶","中文詳解：由唾液腺分泌，水解澱粉中的部分 α-1,4 糖苷鍵，產生較短多醣與麥芽糖相關產物；進入胃後會受酸性環境抑制。English: An enzyme in saliva that begins starch hydrolysis."],
["Mucin","黏蛋白","中文詳解：高度醣基化的蛋白質，吸水後形成黏液凝膠，提供潤滑與上皮保護。English: A heavily glycosylated protein that forms mucus."],
["Lysozyme","溶菌酶","中文詳解：存在於唾液等分泌物中的抗菌酵素，可水解部分細菌細胞壁肽聚醣中的鍵結。English: An antimicrobial enzyme that attacks bacterial peptidoglycan."],
["Pancreatic juice","胰液","中文詳解：胰臟外分泌液，含碳酸氫根與澱粉酶、脂肪酶、核酸酶及多種蛋白酶原，經胰管進入十二指腸。English: Pancreatic secretion containing bicarbonate and digestive enzymes or zymogens."],
["Pancreatic amylase","胰澱粉酶","中文詳解：由胰臟分泌，在小腸腔內水解澱粉的 α-1,4 糖苷鍵，產生麥芽糖、麥芽三糖與糊精等產物。English: An enzyme that hydrolyzes starch in the small intestine."],
["Pancreatic protease","胰蛋白酶類；胰蛋白水解酶","中文詳解：胰臟分泌的一群蛋白質消化酵素，包括胰蛋白酶、胰凝乳蛋白酶、羧胜肽酶與彈性蛋白酶等。English: A group of pancreatic enzymes that digest proteins and peptides."],
["Trypsinogen","胰蛋白酶原","中文詳解：胰臟腺泡細胞分泌的無活性酶原，進入小腸後由腸激酶／腸肽酶切割活化為胰蛋白酶。English: The inactive precursor of trypsin."],
["Chymotrypsinogen","胰凝乳蛋白酶原","中文詳解：胰臟分泌的無活性蛋白酶原，由胰蛋白酶活化為胰凝乳蛋白酶，偏好切割芳香族胺基酸附近的胜肽鍵。English: The inactive precursor of chymotrypsin."],
["Procarboxypeptidase","羧胜肽酶原","中文詳解：胰臟分泌的酶原，經胰蛋白酶活化為羧胜肽酶，從胜肽鏈羧基端逐一切下胺基酸。English: The inactive precursor of a carboxypeptidase."],
["Elastase","彈性蛋白酶","中文詳解：胰臟蛋白酶之一，可水解彈性蛋白及其他蛋白質中小型中性胺基酸附近的胜肽鍵。English: A pancreatic protease that digests elastin and other proteins."],
["Colipase","輔脂酶","中文詳解：胰臟分泌的輔助蛋白，協助胰脂肪酶在膽鹽覆蓋的脂滴表面作用，提升脂肪水解效率。English: A pancreatic cofactor that helps pancreatic lipase act at the lipid-water interface."],
["Pancreatic nuclease","胰核酸酶","中文詳解：包含核糖核酸酶與去氧核糖核酸酶，可分解 RNA 與 DNA 的磷酸二酯鍵，產生較短核酸片段或核苷酸。English: Pancreatic enzymes that digest RNA and DNA."],
["Enteropeptidase (Enterokinase)","腸肽酶；腸激酶","中文詳解：位於十二指腸刷狀緣的蛋白酶，切割胰蛋白酶原使其成為胰蛋白酶；胰蛋白酶再活化其他胰酶原。English: A brush-border protease that activates trypsinogen."],
["Brush-border enzyme","刷狀緣酵素","中文詳解：定位於小腸上皮細胞微絨毛膜表面的酵素，包含雙醣酶與胜肽酶，負責完成部分末端消化。English: An enzyme associated with the intestinal microvillus membrane."],
["Maltase","麥芽糖酶","中文詳解：刷狀緣酵素，水解麥芽糖的糖苷鍵，產生兩個葡萄糖分子。English: An enzyme that hydrolyzes maltose into glucose."],
["Sucrase","蔗糖酶","中文詳解：刷狀緣酵素，水解蔗糖，產生葡萄糖與果糖；常與異麥芽糖酶共同存在於 sucrase-isomaltase 複合體。English: An enzyme that hydrolyzes sucrose into glucose and fructose."],
["Lactase","乳糖酶","中文詳解：刷狀緣酵素，水解乳糖形成葡萄糖與半乳糖；活性不足會使乳糖進入大腸並被菌群發酵。English: An enzyme that hydrolyzes lactose into glucose and galactose."],
["Sucrase-isomaltase complex","蔗糖酶－異麥芽糖酶複合體","中文詳解：小腸刷狀緣的雙功能酵素複合體，參與蔗糖及部分 α-限制糊精、異麥芽糖的分解。English: A brush-border enzyme complex involved in sucrose and branched-starch product digestion."],
["Aminopeptidase","胺基胜肽酶","中文詳解：多位於小腸刷狀緣，從胜肽鏈胺基端逐步切除胺基酸，完成蛋白質消化的末端步驟之一。English: A peptidase that removes amino acids from the amino terminus of peptides."],
["Dipeptidase","二胜肽酶","中文詳解：水解二胜肽中的胜肽鍵，產生游離胺基酸；部分位於刷狀緣，部分位於腸上皮細胞內。English: An enzyme that hydrolyzes dipeptides into amino acids."],
["Nucleotidase","核苷酸酶","中文詳解：可將核苷酸去磷酸化，產生核苷與無機磷酸，參與核酸消化產物的後續處理。English: An enzyme that removes phosphate groups from nucleotides."],
["Bile","膽汁","中文詳解：由肝細胞製造、膽囊儲存濃縮的消化液，含膽鹽、磷脂、膽固醇、膽色素與電解質；不含負責水解三酸甘油酯的主要脂肪酶。English: A liver-produced secretion that aids lipid emulsification and absorption."],
["Bile acid","膽酸；膽汁酸","中文詳解：由膽固醇衍生的兩親性分子，可與胺基酸結合形成膽鹽，協助脂質乳化、微膠粒形成及脂溶性維生素吸收。English: An amphipathic molecule derived from cholesterol that aids lipid digestion and absorption."],
["Bile salt","膽鹽","中文詳解：膽汁酸與甘胺酸或牛磺酸結合後形成的鹽類，具有親水與疏水區域，能穩定脂滴並促進混合微膠粒形成。English: Conjugated bile acids that emulsify lipids and help form mixed micelles."],
["Emulsification","乳化作用","中文詳解：將大脂肪滴分散成較小脂滴，增加脂肪與水相的界面面積；膽鹽協助此物理過程，但不直接催化脂肪水解。English: The physical dispersion of large fat droplets into smaller droplets."],
["Mixed micelle","混合微膠粒","中文詳解：由膽鹽、磷脂及脂質消化產物形成的微小聚集體，可將脂肪酸、單酸甘油酯、膽固醇與脂溶性維生素送至小腸刷狀緣附近。English: A bile-salt-containing aggregate that delivers lipid digestion products to the intestinal surface."],
["Triglyceride (Triacylglycerol)","三酸甘油酯；三酸甘油脂","中文詳解：由一個甘油與三個脂肪酸以酯鍵連接形成，是膳食脂肪與乳糜微粒的重要成分；胰脂肪酶主要水解其特定酯鍵。English: A lipid consisting of glycerol esterified to three fatty acids."],
["Monoglyceride (Monoacylglycerol)","單酸甘油酯","中文詳解：甘油僅連接一個脂肪酸的分子，是三酸甘油酯消化後常見產物之一，可與長鏈脂肪酸進入腸上皮細胞。English: A glycerol molecule esterified to one fatty acid."],
["Free fatty acid","游離脂肪酸","中文詳解：未以酯鍵連接在甘油骨架上的脂肪酸；可依碳鏈長度與溶解性走不同吸收運輸路徑。English: A fatty acid not esterified to a glycerol backbone."],
["Short-chain fatty acid (SCFA)","短鏈脂肪酸","中文詳解：通常指碳數較少的脂肪酸，腸道菌發酵膳食纖維可產生乙酸、丙酸與丁酸；可被結腸細胞利用並影響腸道環境。English: Short fatty acids, often produced by microbial fermentation of dietary fiber."],
["Medium-chain fatty acid (MCFA)","中鏈脂肪酸","中文詳解：碳鏈長度介於短鏈與長鏈之間，吸收後較容易以游離脂肪酸形式進入門脈血液，對乳糜微粒形成的依賴較低。English: Fatty acids of intermediate chain length that are more readily transported through portal blood."],
["Long-chain fatty acid (LCFA)","長鏈脂肪酸","中文詳解：碳鏈較長的脂肪酸，進入腸上皮後通常重新酯化為三酸甘油酯，再包裝進乳糜微粒經淋巴運輸。English: Long fatty acids commonly re-esterified and exported in chylomicrons."],
["Re-esterification","重新酯化","中文詳解：長鏈脂肪酸與單酸甘油酯進入腸上皮後，在細胞內重新合成三酸甘油酯的過程，主要與平滑內質網相關。English: Resynthesis of triglycerides from absorbed lipid components."],
["Lipoprotein","脂蛋白","中文詳解：由中性脂質、磷脂、膽固醇與載脂蛋白組成的顆粒，讓疏水性脂質能在血液或淋巴等水相環境中運輸。English: A particle that transports hydrophobic lipids in aqueous body fluids."],
["Apolipoprotein","載脂蛋白","中文詳解：脂蛋白表面的蛋白質成分，參與顆粒結構穩定、受體辨識與酵素調節；不同載脂蛋白具有不同功能。English: A protein component of lipoproteins involved in structure and metabolism."],
["Apolipoprotein B-48 (ApoB-48)","載脂蛋白 B-48","中文詳解：由腸上皮細胞合成，是乳糜微粒組裝所需的結構性載脂蛋白，協助將膳食脂質包裝成可運輸顆粒。English: The structural apolipoprotein required for intestinal chylomicron assembly."],
["Microsomal triglyceride transfer protein (MTP)","微粒體三酸甘油酯轉運蛋白","中文詳解：參與將脂質轉移至 ApoB-48，協助腸上皮細胞組裝乳糜微粒；屬較深入的分子生理名詞。English: A protein that transfers lipids during the assembly of ApoB-containing lipoproteins."],
["Chylomicron assembly","乳糜微粒組裝","中文詳解：腸上皮細胞將重新合成的三酸甘油酯、膽固醇酯、磷脂與 ApoB-48 等組成乳糜微粒的過程。English: The packaging of dietary lipids into chylomicrons in enterocytes."],
["Exocytosis","胞吐作用","中文詳解：囊泡與細胞膜融合並釋放內容物的過程；新形成的乳糜微粒可經此方式離開腸上皮細胞，進入乳糜管周圍組織液。English: Vesicle fusion with the plasma membrane to release cellular contents."],
["Capillary","微血管","中文詳解：由單層內皮細胞構成的微小血管網絡，位於絨毛內，主要接收單醣、胺基酸與多數水溶性營養素。English: A tiny blood vessel that receives many water-soluble absorbed nutrients."],
["Lymphatic capillary","淋巴微血管","中文詳解：盲端起始、通透性較高的淋巴管，負責回收組織液及吸收由乳糜管進入的乳糜微粒。English: A small lymphatic vessel that collects interstitial fluid and absorbed lipids."],
["Lymph","淋巴液","中文詳解：由組織液進入淋巴管後形成的液體；小腸吸收的乳糜微粒使腸淋巴呈乳白色，稱乳糜。English: Fluid carried by lymphatic vessels, including lipid-rich intestinal chyle."],
["Chyle","乳糜","中文詳解：含大量乳糜微粒、外觀乳白的腸道淋巴液，主要在脂質吸收後由小腸乳糜管形成。English: Milky lymph from the intestine rich in chylomicrons."],
["Thoracic duct","胸導管","中文詳解：人體最大的淋巴導管，接收大部分身體淋巴及腸道乳糜，最後匯入左靜脈角附近的靜脈循環。English: The major lymphatic duct that returns most lymph, including intestinal chyle, to venous blood."],
["Portal circulation","門脈循環","中文詳解：消化道吸收的許多水溶性養分先經肝門靜脈送至肝臟，再進入全身循環；脂質乳糜微粒則主要先走淋巴。English: The route by which nutrient-rich blood from the gut passes through the liver before systemic circulation."],
["Hepatic first-pass metabolism","肝臟首渡代謝","中文詳解：腸道吸收物經門脈先到肝臟，在進入全身循環前可能被肝細胞攝取、轉化、儲存或分解的現象。English: Metabolism of absorbed substances by the liver before they reach systemic circulation."],
["Sodium-glucose cotransporter 1 (SGLT1)","鈉－葡萄糖共同運輸蛋白 1","中文詳解：位於小腸上皮頂端膜，利用 Na⁺電化學梯度共同運送葡萄糖或半乳糖進入細胞，屬次級主動運輸；不直接水解 ATP。English: An apical sodium-coupled transporter for glucose and galactose."],
["Glucose transporter 5 (GLUT5)","葡萄糖運輸蛋白 5；果糖轉運蛋白","中文詳解：位於小腸上皮頂端膜，主要以促進性擴散方式讓果糖進入腸上皮細胞；名稱雖含 glucose transporter，重要底物是 fructose。English: An apical facilitative transporter specialized for fructose uptake."],
["Glucose transporter 2 (GLUT2)","葡萄糖運輸蛋白 2","中文詳解：小腸上皮基底外側膜的重要單醣輸出途徑，可讓葡萄糖、半乳糖與果糖離開細胞進入組織液與微血管。English: A basolateral transporter that allows monosaccharides to exit enterocytes."],
["Sodium-potassium ATPase (Na⁺/K⁺-ATPase)","鈉鉀幫浦；鈉鉀 ATP 酶","中文詳解：位於腸上皮基底外側膜，每水解一個 ATP 通常將 3 個 Na⁺送出細胞、2 個 K⁺送入細胞，維持低細胞內 Na⁺，間接驅動 SGLT1。English: An ATP-driven pump that maintains the sodium gradient used by secondary transporters."],
["Secondary active transport","次級主動運輸","中文詳解：運輸蛋白不直接水解 ATP，而是利用另一種離子沿電化學梯度移動所釋放的能量，帶動其他溶質逆梯度運輸；SGLT1 是典型例子。English: Transport driven indirectly by an ion gradient established using energy elsewhere."],
["Facilitated diffusion","促進性擴散","中文詳解：物質沿濃度或電化學梯度，透過通道或載體蛋白跨膜移動，不直接消耗 ATP；GLUT5 運送果糖即屬此類。English: Passive movement down a gradient through a membrane transport protein."],
["PepT1 (Peptide transporter 1)","胜肽轉運蛋白 1","中文詳解：小腸上皮頂端膜的 H⁺依賴型共同運輸蛋白，吸收二胜肽與三胜肽；進入細胞後多由細胞內肽酶分解成胺基酸。English: A proton-coupled transporter for dipeptides and tripeptides."],
["Amino acid transporter","胺基酸轉運蛋白","中文詳解：一群具有不同底物專一性的膜蛋白，負責胺基酸進出腸上皮細胞；部分系統與 Na⁺共同運輸。English: Membrane proteins that transport amino acids across intestinal epithelial cells."],
["Electrochemical gradient","電化學梯度","中文詳解：離子跨膜移動的驅動力，由濃度差與電位差共同決定；Na⁺梯度是小腸多種次級主動吸收的重要能量來源。English: The combined chemical and electrical driving force across a membrane."],
["Apical membrane","頂端膜；腔側膜","中文詳解：腸上皮細胞面向腸腔的一側細胞膜，具有 SGLT1、GLUT5、PepT1 等吸收蛋白及刷狀緣酵素。English: The epithelial membrane facing the intestinal lumen."],
["Basolateral membrane","基底外側膜","中文詳解：腸上皮細胞面向固有層與血液的一側膜，具有 Na⁺/K⁺-ATPase、GLUT2 等蛋白，負責維持梯度與輸出養分。English: The membrane facing the interstitial fluid and underlying tissues."],
["Tight junction","緊密連結","中文詳解：相鄰上皮細胞頂端附近的細胞間連結，控制旁細胞通透性並維持上皮屏障與細胞膜極性。English: A cell junction that seals the space between adjacent epithelial cells."],
["Paracellular transport","旁細胞運輸","中文詳解：物質經相鄰細胞之間的細胞間隙通過上皮，而非穿越細胞本身；其程度受緊密連結調節。English: Movement of substances between adjacent epithelial cells."],
["Transcellular transport","跨細胞運輸","中文詳解：物質先跨越上皮細胞頂端膜，再穿過細胞內部並由基底外側膜離開的運輸路徑。English: Transport through an epithelial cell from one membrane surface to the other."],
["Fat-soluble vitamin","脂溶性維生素","中文詳解：維生素 A、D、E、K，吸收通常依賴膽鹽與脂質消化吸收流程，常隨乳糜微粒進入淋巴。English: Vitamins A, D, E and K, whose absorption is linked to dietary lipid absorption."],
["Water-soluble vitamin","水溶性維生素","中文詳解：包括維生素 B 群與 C；多數進入腸絨毛微血管與門脈，但 B12 具有內在因子與末端迴腸等特殊吸收需求。English: Vitamins that generally enter portal blood after intestinal absorption."],
["Vitamin B12 (Cobalamin)","維生素 B12；鈷胺素","中文詳解：參與 DNA 合成與神經系統正常功能；需與胃壁細胞分泌的內在因子結合，主要在末端迴腸受體介導吸收。English: A vitamin requiring intrinsic factor for efficient ileal absorption."],
["Folate (Vitamin B9)","葉酸；維生素 B9","中文詳解：參與一碳單位轉移與核酸合成，主要在小腸近端吸收；與 B12 一樣和細胞增殖及紅血球形成有關，但吸收機制不同。English: A water-soluble vitamin involved in one-carbon metabolism and nucleotide synthesis."],
["Iron absorption","鐵吸收","中文詳解：主要在十二指腸與近端空腸進行；非血基質鐵（non-heme iron）通常需先還原成 Fe²⁺再經 DMT1 等途徑進入腸上皮，之後可儲存或經 ferroportin 輸出。English: Intestinal uptake and regulated export of dietary iron, mainly in the duodenum."],
["Calcium absorption","鈣吸收","中文詳解：可經細胞旁路徑或維生素 D 調節的跨細胞路徑吸收；維生素 D 會影響相關運輸蛋白與細胞內鈣結合蛋白表現。English: Intestinal calcium uptake through regulated transcellular and paracellular pathways."],
["Bile acid reabsorption","膽汁酸再吸收","中文詳解：大部分膽汁酸在末端迴腸經主動運輸回收，經門脈返回肝臟再利用，形成腸肝循環。English: Recovery of bile acids, mainly in the terminal ileum, for return to the liver."],
["Apical sodium-dependent bile acid transporter (ASBT)","頂端鈉依賴型膽汁酸轉運蛋白","中文詳解：位於末端迴腸上皮頂端膜，利用 Na⁺梯度吸收膽汁酸，是膽汁酸腸肝循環的重要步驟。English: An ileal transporter responsible for sodium-coupled bile acid uptake."],
["Enterohepatic circulation","腸肝循環","中文詳解：膽汁酸由肝臟分泌進入腸道、在腸道尤其末端迴腸被回收，再經門脈回肝的循環；可節省膽汁酸合成成本。English: Recycling of bile acids between the liver and intestine."],
["Gastrin","胃泌素","中文詳解：由 G 細胞分泌，受到胃擴張、胜肽與胺基酸及迷走神經相關訊號刺激，促進胃酸分泌與胃活動。English: A hormone that stimulates gastric acid secretion and gastric activity."],
["Secretin","分泌素","中文詳解：十二指腸 S 細胞受到酸性食糜刺激後釋放，促進胰管與膽管分泌富含 HCO₃⁻ 的液體，以中和酸。English: A hormone released in response to duodenal acid that stimulates bicarbonate secretion."],
["Cholecystokinin (CCK)","膽囊收縮素","中文詳解：由小腸 I 細胞分泌，受脂肪酸與胺基酸刺激；促進胰臟腺泡分泌消化酵素、膽囊收縮，並減慢胃排空。English: A hormone that stimulates pancreatic enzyme secretion and gallbladder contraction."],
["Gastric inhibitory peptide (GIP; Glucose-dependent insulinotropic polypeptide)","葡萄糖依賴型胰島素促泌多肽","中文詳解：由小腸 K 細胞分泌，屬腸泌素之一；口服營養素進入腸道後可促進葡萄糖依賴性的胰島素分泌。English: An incretin hormone released by K cells that enhances glucose-dependent insulin secretion."],
["Glucagon-like peptide-1 (GLP-1)","類升糖素胜肽－1","中文詳解：由腸道 L 細胞分泌的腸泌素，可促進葡萄糖依賴性胰島素分泌、抑制升糖素並延緩胃排空。English: An incretin that enhances glucose-dependent insulin secretion and slows gastric emptying."],
["Motilin","胃動素","中文詳解：由小腸分泌的胜肽激素，與兩餐之間的移行性運動複合波（MMC）及消化道運動調節有關。English: A peptide hormone associated with fasting gastrointestinal motility."],
["Somatostatin","體抑素","中文詳解：由胃腸道 D 細胞等分泌，廣泛抑制多種胃腸激素、胃酸與胰液分泌，具有局部調節作用。English: An inhibitory hormone that suppresses multiple gastrointestinal secretions."],
["Ghrelin","飢餓素","中文詳解：主要由胃分泌，與飢餓訊號及食慾調節相關；其濃度常在進食前上升。English: A stomach-derived hormone involved in hunger and appetite signaling."],
["Peptide YY (PYY)","胜肽 YY","中文詳解：主要由迴腸與結腸 L 細胞在進食後分泌，可降低食慾並減慢胃排空與腸道運動。English: A gut hormone that contributes to satiety and slows gastrointestinal transit."],
["Vasoactive intestinal peptide (VIP)","血管活性腸胜肽","中文詳解：由腸神經系統神經元釋放，可促進腸道水與電解質分泌、平滑肌舒張及局部血流調節。English: A neuropeptide that promotes intestinal secretion and smooth-muscle relaxation."],
["Enteroendocrine cell","腸內分泌細胞","中文詳解：散布於胃腸道上皮的感受與分泌細胞，能偵測腸腔營養素、酸度等訊號並釋放胃腸激素。English: An epithelial cell that senses luminal contents and releases gut hormones."],
["Enteric nervous system (ENS)","腸神經系統","中文詳解：分布於消化道壁內的神經網絡，包含肌間與黏膜下神經叢，可在一定程度上自主協調腸道運動、分泌與血流。English: The intrinsic neural network of the gastrointestinal tract."],
["Migrating motor complex (MMC)","移行性運動複合波","中文詳解：空腹期間週期性出現、由胃或小腸向遠端傳播的運動模式，有助於清除殘留物；進食後通常被餐後運動模式取代。English: A cyclical fasting motility pattern that moves through the stomach and small intestine."],
["Cephalic phase","頭期","中文詳解：食物尚未進入胃前，由視覺、嗅覺、味覺、思考及咀嚼等訊號啟動的消化反應，透過神經調節唾液與胃分泌。English: The anticipatory phase of digestion triggered by sensory cues before food enters the stomach."],
["Gastric phase","胃期","中文詳解：食物進入胃後，胃擴張與蛋白質分解產物等刺激神經與胃泌素訊號，增加胃液分泌及胃運動。English: The phase of digestion initiated by food in the stomach."],
["Intestinal phase","腸期","中文詳解：食糜進入小腸後，腸道透過神經與激素訊號調節胰液、膽汁分泌及胃排空；酸與脂肪等訊號可抑制胃活動。English: The phase in which the intestine regulates pancreatic secretion and gastric emptying."],
["Gastrocolic reflex","胃結腸反射","中文詳解：胃部擴張及進食可促進結腸運動，增加排便需求；屬神經與腸胃反射調節。English: A reflex in which stomach activity stimulates colonic motility."],
["Gut microbiota","腸道微生物群","中文詳解：居住於消化道、以細菌為主也包含古菌、真菌與病毒等的微生物群落；參與膳食纖維發酵、代謝物生成與免疫調節。English: The community of microorganisms inhabiting the gastrointestinal tract."],
["Microbiome","微生物體；微生物群基因組","中文詳解：可指特定環境中的微生物群落及其基因總體，使用時需留意是否指微生物本身或其基因與功能集合。English: The collective microorganisms and/or their genetic material in a defined habitat."],
["Dietary fiber","膳食纖維","中文詳解：人體小腸消化酵素不易分解的碳水化合物與相關成分，可增加糞便體積、影響腸道運動，部分可被腸菌發酵。English: Indigestible carbohydrate components that influence bowel function and microbial fermentation."],
["Short-chain fatty acid (SCFA) fermentation","短鏈脂肪酸發酵","中文詳解：腸道菌利用部分膳食纖維等底物產生乙酸、丙酸與丁酸等代謝物；丁酸可作為結腸上皮細胞的重要能量來源。English: Microbial fermentation that generates acetate, propionate and butyrate."],
["Lactose intolerance","乳糖不耐症","中文詳解：小腸乳糖酶活性不足，使乳糖未充分消化而進入大腸，被微生物發酵並增加腸腔滲透負荷；與牛奶蛋白過敏不同。English: Symptoms caused by inadequate lactose digestion, often due to low lactase activity."],
["Gastroesophageal reflux disease (GERD)","胃食道逆流疾病","中文詳解：胃內容物反覆逆流造成困擾症狀或併發症的疾病，常與下食道括約肌屏障、食道清除能力及胃排空等因素有關。English: A disorder involving troublesome reflux of gastric contents into the esophagus."],
["Peptic ulcer disease (PUD)","消化性潰瘍","中文詳解：胃或十二指腸黏膜受到酸與胃蛋白酶作用而形成潰瘍，常見相關因素包括幽門螺旋桿菌感染與非類固醇消炎藥使用。English: Ulceration of the stomach or duodenal mucosa, commonly associated with H. pylori or NSAIDs."],
["Helicobacter pylori (H. pylori)","幽門螺旋桿菌","中文詳解：可在胃黏液層中生存的螺旋狀細菌，與慢性胃炎及部分消化性潰瘍相關，也增加某些胃部疾病風險。English: A bacterium associated with chronic gastritis and peptic ulcer disease."],
["Nonsteroidal anti-inflammatory drug (NSAID)","非類固醇消炎止痛藥","中文詳解：一類抑制環氧化酶、降低前列腺素生成的藥物；可能削弱胃黏膜保護機制並增加潰瘍風險。English: A drug class that can reduce prostaglandin-mediated gastric mucosal protection."],
["Celiac disease","乳糜瀉；麩質敏感性腸病","中文詳解：對麩質引發免疫反應的自體免疫疾病，可造成小腸絨毛受損與吸收不良；不是一般所稱的乳糖不耐症。English: An immune-mediated disorder in which gluten exposure damages the small-intestinal mucosa."],
["Crohn's disease","克隆氏症","中文詳解：發炎性腸道疾病之一，可影響消化道不同部位且常呈跳躍式病灶，可能累及腸壁全層並造成狹窄或瘻管。English: An inflammatory bowel disease that can affect any part of the gastrointestinal tract."],
["Ulcerative colitis","潰瘍性結腸炎","中文詳解：發炎性腸道疾病，主要影響結腸黏膜與黏膜下層，病變通常由直腸向近端連續延伸。English: An inflammatory bowel disease limited to the colon, typically involving continuous mucosal inflammation."],
["Inflammatory bowel disease (IBD)","發炎性腸道疾病","中文詳解：主要包括克隆氏症與潰瘍性結腸炎，是慢性免疫相關腸道發炎疾病；與腸躁症（IBS）不同。English: A group of chronic inflammatory disorders including Crohn's disease and ulcerative colitis."],
["Irritable bowel syndrome (IBS)","腸躁症；腸易激綜合症","中文詳解：腸腦互動障礙之一，可能出現腹痛與排便習慣改變，但不等同於可見腸道組織發炎或潰瘍。English: A disorder of gut-brain interaction characterized by abdominal pain and altered bowel habits."],
["Gallstone","膽結石","中文詳解：膽囊或膽道內形成的結石，常與膽固醇或膽色素成分有關；若阻塞膽道，可能影響膽汁流動。English: A solid deposit formed in the gallbladder or biliary tract."],
["Pancreatitis","胰臟炎","中文詳解：胰臟發炎，可能與膽結石、酒精及其他因素相關；嚴重時會影響胰臟外分泌與全身生理。English: Inflammation of the pancreas."],
["Steatorrhea","脂肪便","中文詳解：糞便中脂肪含量增加，可能呈油亮、量多或較難沖淨，常提示脂肪消化或吸收異常。English: Excess fat in feces, often indicating impaired fat digestion or absorption."],
["Malabsorption","吸收不良","中文詳解：腸道無法有效吸收一種或多種營養素的狀態，可由黏膜受損、酵素不足、膽汁問題或運輸機制異常造成。English: Impaired intestinal uptake of one or more nutrients."],
["Osmotic diarrhea","滲透性腹瀉","中文詳解：未被吸收的溶質留在腸腔，增加滲透壓並使水分滯留於腸腔；乳糖吸收不良是典型例子之一。English: Diarrhea caused by poorly absorbed solutes retaining water in the intestinal lumen."],
["Constipation","便祕","中文詳解：排便次數減少、糞便偏硬或排便困難的狀態，可能與腸道運動、水分回收、飲食與生活因素有關。English: Difficult or infrequent passage of hard stools."],
["Diarrhea","腹瀉","中文詳解：排便次數增加且糞便較稀的狀態，機制可包括分泌增加、吸收下降、滲透作用或腸道運動改變。English: Frequent passage of loose or watery stools."],
["Bloating","腹脹","中文詳解：腹部脹滿感，可能與腸腔氣體、內容物、腸道敏感性或運動改變相關；是症狀而非單一疾病名稱。English: A sensation of abdominal fullness or distension."],
["Gastrointestinal barrier","腸胃道屏障","中文詳解：由黏液、上皮細胞、緊密連結、抗菌物質與黏膜免疫共同形成，限制病原體與有害物質穿越腸壁。English: The integrated physical, chemical and immune barrier of the gut."],
["Mucosal immunity","黏膜免疫","中文詳解：發生於腸道等黏膜表面的免疫防禦，包括分泌型 IgA、淋巴組織、免疫細胞與上皮屏障。English: Immune protection operating at mucosal surfaces."],
["Secretory immunoglobulin A (sIgA)","分泌型免疫球蛋白 A","中文詳解：腸道黏膜常見抗體，可與腔內抗原或微生物結合，限制其附著與穿越上皮，通常不以強烈發炎為主要方式。English: An antibody that helps protect mucosal surfaces by neutralizing and excluding antigens."],
["Gastrointestinal motility","胃腸道運動","中文詳解：消化道平滑肌產生的推進、混合與排空活動，包括蠕動、分節及胃排空等。English: The muscular movements that mix and propel gastrointestinal contents."],
["Sphincter","括約肌","中文詳解：環狀排列的肌肉，可控制管腔開閉與內容物通過；消化系統常見下食道、幽門、Oddi 與肛門括約肌。English: A circular muscle that regulates passage through a tubular opening."],
["Sphincter of Oddi","Oddi 括約肌；膽胰壺腹括約肌","中文詳解：控制總膽管與主胰管內容物進入十二指腸的平滑肌括約結構，受 CCK 等訊號調節。English: A sphincter regulating the flow of bile and pancreatic juice into the duodenum."],
["Hepatopancreatic ampulla (Ampulla of Vater)","肝胰壺腹；法特壺腹","中文詳解：總膽管與主胰管常匯合後形成的擴大部位，開口於十二指腸大乳頭，與 Oddi 括約肌共同調控分泌液流入。English: The dilated junction where the common bile and main pancreatic ducts typically meet."],
["Major duodenal papilla","十二指腸大乳頭","中文詳解：十二指腸降部內側壁的黏膜突起，通常是膽汁與胰液進入腸腔的開口位置。English: The duodenal opening for the hepatopancreatic ampulla."],
["Common bile duct","總膽管","中文詳解：由肝管系統與膽囊管匯合形成，將膽汁輸送至十二指腸；其末端通常受 Oddi 括約肌調節。English: The duct that carries bile toward the duodenum."],
["Pancreatic duct","胰管","中文詳解：將胰臟外分泌液輸送至十二指腸的導管，通常包含主胰管，部分人另有副胰管。English: A duct that carries pancreatic secretions to the duodenum."],
["Cystic duct","膽囊管","中文詳解：連接膽囊與肝總管／總膽管系統的管道，使膽汁能進入膽囊儲存或由膽囊排出。English: The duct connecting the gallbladder to the biliary tree."],
["Common hepatic duct","肝總管","中文詳解：左右肝管匯合後形成的管道，將肝臟製造的膽汁導向膽囊管與總膽管系統。English: The duct formed by the union of the right and left hepatic ducts."],
["Bile canaliculus","膽小管","中文詳解：相鄰肝細胞之間形成的微小管道，收集肝細胞分泌的膽汁並導向較大的膽管。English: A tiny channel between hepatocytes that collects bile."],
["Hepatic lobule","肝小葉","中文詳解：肝臟的典型組織學結構單位，中央有中央靜脈，周邊可見門管區，肝細胞板與肝竇呈放射狀排列。English: A classical structural unit of the liver organized around a central vein."],
["Portal triad","門管三聯體","中文詳解：肝小葉周邊門管區的典型組合，包括肝門靜脈分支、肝動脈分支與膽管分支。English: A portal tract containing branches of the portal vein, hepatic artery and bile duct."],
["Hepatic sinusoid","肝竇","中文詳解：肝細胞板之間的特殊微血管，接收門脈與肝動脈血液，讓血漿成分與肝細胞進行交換。English: Specialized liver capillaries where blood exchanges substances with hepatocytes."],
["Kupffer cell","庫普弗細胞；肝巨噬細胞","中文詳解：位於肝竇內的巨噬細胞，可吞噬血液中的微生物、細胞碎片與老化成分，參與肝臟免疫防禦。English: A resident macrophage of the liver sinusoids."],
["Bilirubin","膽紅素","中文詳解：血紅素分解產物之一，經肝臟攝取、結合並隨膽汁排入腸道；其代謝產物參與糞便與尿液顏色形成。English: A heme-breakdown pigment processed by the liver and excreted in bile."],
["Bilirubin conjugation","膽紅素結合反應","中文詳解：肝細胞利用葡萄醣醛酸轉移酶將膽紅素結合成較易溶於水的形式，利於經膽汁排泄。English: Hepatic glucuronidation that increases bilirubin water solubility for excretion."],
["Glycogenesis","肝醣合成","中文詳解：將葡萄糖轉換成肝醣儲存的代謝過程，肝臟與骨骼肌皆可進行；胰島素可促進此作用。English: The synthesis of glycogen from glucose."],
["Glycogenolysis","肝醣分解","中文詳解：將肝醣分解以釋出葡萄糖相關產物；肝臟可協助維持血糖，骨骼肌主要供自身使用。English: The breakdown of glycogen."],
["Gluconeogenesis","糖質新生","中文詳解：由乳酸、甘油與部分胺基酸等非醣類前驅物合成葡萄糖，主要在肝臟進行，也可在腎臟發生。English: The synthesis of glucose from non-carbohydrate precursors."],
["Deamination","脫胺作用","中文詳解：移除胺基酸的胺基，產生含氮廢物相關產物與碳骨架；肝臟在胺基酸代謝與尿素形成中扮演重要角色。English: Removal of an amino group from an amino acid or related molecule."],
["Urea cycle","尿素循環","中文詳解：主要在肝細胞進行，將有毒的氨轉換成尿素，尿素再經血液送至腎臟排出；屬肝臟代謝功能的延伸概念。English: The hepatic pathway that converts ammonia into urea."],
["First-pass effect","首渡效應","中文詳解：口服物質經腸道吸收後先經肝臟代謝，使進入全身循環的原型物質比例下降；概念也適用於部分營養素與藥物。English: Presystemic metabolism that occurs before a substance reaches systemic circulation."],
["Brush-border membrane","刷狀緣膜","中文詳解：小腸上皮細胞頂端膜及其微絨毛表面，承載末端消化酵素與多種營養素轉運蛋白。English: The microvillus-rich apical membrane of intestinal epithelial cells."],
["Absorptive surface area","吸收表面積","中文詳解：可進行物質跨上皮吸收的有效面積；環狀皺襞、絨毛與微絨毛依序擴大小腸表面積。English: The effective epithelial area available for nutrient uptake."],
["Nutrient","營養素","中文詳解：人體維持能量供應、生長、修復與生理功能所需的物質，包括醣類、脂質、蛋白質、維生素、礦物質與水。English: A substance required for energy, growth, maintenance or physiological function."],
["Monosaccharide","單醣","中文詳解：不能再以一般消化水解分解成更小醣類的基本醣單位；葡萄糖、半乳糖與果糖可被小腸直接吸收。English: A single sugar unit that can be absorbed without further carbohydrate digestion."],
["Disaccharide","雙醣","中文詳解：由兩個單醣以糖苷鍵連接形成，如麥芽糖、蔗糖與乳糖；需經刷狀緣雙醣酶水解後才能吸收。English: A carbohydrate composed of two monosaccharides."],
["Polysaccharide","多醣","中文詳解：由大量單醣聚合形成的碳水化合物，如澱粉、肝醣與纖維素；人體消化能力依其鍵結型態而異。English: A carbohydrate polymer made of many monosaccharide units."],
["Peptide bond","胜肽鍵","中文詳解：胺基酸之間由羧基與胺基形成的共價鍵，蛋白酶透過水解胜肽鍵將蛋白質分解為較短胜肽與胺基酸。English: The covalent bond linking amino acids in peptides and proteins."],
["Glycosidic bond","糖苷鍵","中文詳解：連接單醣單位的共價鍵；澱粉與雙醣的消化需由相應酵素辨識並水解特定糖苷鍵。English: A covalent linkage between sugar units."],
["Ester bond","酯鍵","中文詳解：脂肪酸與甘油形成三酸甘油酯時的鍵結，脂肪酶可水解特定酯鍵以釋出脂質消化產物。English: A linkage between an acid and an alcohol, including fatty acids and glycerol."],
["Protein denaturation","蛋白質變性","中文詳解：蛋白質天然立體結構遭破壞而改變，但不一定切斷胜肽鍵；胃酸可使食物蛋白質變性，讓蛋白酶較容易作用。English: Disruption of a protein's native structure without necessarily breaking its peptide bonds."],
["Zymogen (Proenzyme)","酶原；酵素原","中文詳解：以無活性或低活性形式分泌的酵素前驅物，經特定切割後活化；胰臟蛋白酶多以酶原分泌可降低自我消化風險。English: An inactive enzyme precursor activated by specific processing."],
["Enzyme specificity","酵素專一性","中文詳解：酵素活性部位與底物的化學結構及立體形狀相配，使其偏好催化特定反應；不同消化酵素作用於不同鍵結。English: The preference of an enzyme for particular substrates and reactions."],
["Substrate","受質；底物","中文詳解：被酵素辨識並轉換的反應物，例如澱粉酶的受質是澱粉，乳糖酶的受質是乳糖。English: The molecule on which an enzyme acts."],
["Active site","活性部位","中文詳解：酵素上與受質結合並進行催化的區域；活性部位的形狀與化學性質影響酵素專一性。English: The region of an enzyme where substrate binding and catalysis occur."],
["Optimum pH","最適酸鹼值","中文詳解：酵素活性最高時的 pH；胃蛋白酶適合酸性環境，許多胰酵素則在接近中性至弱鹼性的小腸環境作用。English: The pH at which an enzyme exhibits its highest activity."],
["Bicarbonate ion (HCO₃⁻)","碳酸氫根離子","中文詳解：胰液與膽管分泌液的重要鹼性成分，可中和胃酸並使十二指腸 pH 適合胰酵素作用。English: A buffer ion that neutralizes gastric acid in the duodenum."],
["Gastric acid secretion","胃酸分泌","中文詳解：壁細胞經 H⁺/K⁺-ATPase 等機制將氫離子分泌至胃腔，受到乙醯膽鹼、胃泌素與組織胺促進，也受抑制訊號調節。English: The regulated secretion of hydrochloric acid by gastric parietal cells."],
["Proton pump (H⁺/K⁺-ATPase)","質子幫浦；氫鉀 ATP 酶","中文詳解：胃壁細胞頂端膜的 ATP 酶，利用 ATP 將 H⁺送入胃腔並交換 K⁺，是胃酸分泌的最終共同步驟。English: The gastric pump that secretes hydrogen ions in exchange for potassium."],
["Histamine","組織胺","中文詳解：由胃 ECL 細胞釋放，可與壁細胞 H₂ 受器結合，促進胃酸分泌；也是免疫與發炎反應中的訊號分子。English: A signaling molecule that stimulates gastric acid secretion through H₂ receptors."],
["Acetylcholine (ACh)","乙醯膽鹼","中文詳解：副交感神經與腸神經系統常用的神經傳遞物質，可促進唾液、胃酸及消化道運動等反應。English: A neurotransmitter involved in parasympathetic and enteric regulation of digestion."],
["Vagus nerve","迷走神經","中文詳解：第十對腦神經，提供重要副交感神經支配，參與頭期消化、胃腸運動與分泌調節。English: The cranial nerve providing major parasympathetic input to the digestive tract."],
["Gastric pit","胃小凹","中文詳解：胃表面上皮向黏膜內凹形成的開口，通往胃腺；胃液成分由不同胃腺細胞分泌。English: An invagination of the gastric surface epithelium leading to gastric glands."],
["Gastric gland","胃腺","中文詳解：位於胃黏膜內的管狀腺體，含壁細胞、主細胞、黏液細胞與內分泌細胞，分泌胃液與調節訊號。English: A gland in the stomach mucosa containing several specialized secretory cell types."],
["Intestinal juice (Succus entericus)","腸液","中文詳解：腸黏膜分泌的液體，含水、電解質與黏液等，協助溶解腸腔內容物並維持消化吸收環境；許多末端消化酵素位於刷狀緣膜。English: Fluid secreted by the intestinal mucosa that supports digestion and absorption."],
["Gastric lipase","胃脂肪酶","中文詳解：由胃主細胞等分泌的脂肪酶，可在胃內開始部分三酸甘油酯水解；成人脂肪消化主要仍依賴胰脂肪酶。English: A gastric enzyme that contributes to the early digestion of triglycerides."],
["Lingual lipase","舌脂肪酶","中文詳解：由舌部腺體分泌的脂肪酶，吞入胃後仍可在酸性環境作用，對嬰幼兒脂肪消化較具意義。English: A lipase secreted in the oral region that remains active in the stomach."],
["Nucleic acid digestion","核酸消化","中文詳解：DNA 與 RNA 經胰核酸酶分解成較短核酸片段，再由腸道酵素轉為核苷酸、核苷與含氮鹼基等可吸收產物。English: Enzymatic breakdown of dietary DNA and RNA into absorbable components."],
["Lymphoid follicle","淋巴濾泡","中文詳解：由 B 淋巴球等免疫細胞聚集形成的結構，腸道黏膜與派氏斑中可見，參與對腸腔抗原的免疫監測。English: An organized aggregate of lymphocytes involved in immune surveillance."],
["M cell (Microfold cell)","M 細胞；微皺褶細胞","中文詳解：覆蓋派氏斑等腸道淋巴組織的特殊上皮細胞，可將腸腔抗原轉運至下方免疫細胞，促進黏膜免疫啟動。English: An epithelial cell that transports luminal antigens to underlying immune tissue."],
["Secretory pathway","分泌途徑","中文詳解：分泌蛋白通常經粗糙內質網合成、Golgi apparatus 修飾與包裝，再由分泌囊泡釋放；消化腺細胞大量使用此途徑。English: The cellular route used to synthesize, process and release secreted proteins."],
["Rough endoplasmic reticulum (RER)","粗糙內質網","中文詳解：表面附著核糖體的膜性胞器，負責合成進入分泌途徑的蛋白質；胰臟腺泡細胞因大量製造消化酵素而發達。English: A ribosome-studded organelle that synthesizes secreted proteins."],
["Golgi apparatus","高基氏體","中文詳解：修飾、分類與包裝由內質網送來的蛋白質，形成分泌囊泡；消化腺細胞利用它將酵素送往分泌位置。English: An organelle that modifies, sorts and packages secretory proteins."],
["Zonula occludens","閉鎖小帶","中文詳解：緊密連結的另一名稱，位於上皮細胞頂端側，限制細胞間隙通透並維持頂端與基底外側膜的區隔。English: Another term for the tight-junction belt near the apical region of epithelial cells."],
["Brush-border membrane enzyme","刷狀緣膜酵素","中文詳解：嵌於微絨毛膜或與其表面結合的消化酵素，直接在吸收細胞表面完成雙醣與小胜肽的末端水解。English: A digestive enzyme located at the microvillus membrane."],
["Lacteal capillary","乳糜微管；乳糜管微血管","中文詳解：腸絨毛中央的淋巴微血管，吸收由腸上皮輸出的乳糜微粒；與絨毛周圍接收水溶性養分的血液微血管不同。English: The lymphatic capillary at the core of an intestinal villus."],
["Chylomicron remnant","乳糜微粒殘粒","中文詳解：乳糜微粒在血液中經脂蛋白脂肪酶移除大量三酸甘油酯後形成，富含膽固醇，之後可由肝臟攝取。English: The cholesterol-rich remnant remaining after triglyceride removal from chylomicrons."],
["Lipoprotein lipase (LPL)","脂蛋白脂肪酶","中文詳解：位於微血管內皮表面，可水解乳糜微粒與 VLDL 中的三酸甘油酯，使脂肪酸供組織利用或儲存。English: An endothelial-associated enzyme that hydrolyzes triglycerides in circulating lipoproteins."],
["Very-low-density lipoprotein (VLDL)","極低密度脂蛋白","中文詳解：主要由肝臟分泌，將內生性三酸甘油酯運送至周邊組織；與腸道運送膳食脂質的乳糜微粒來源不同。English: A liver-derived lipoprotein that transports endogenous triglycerides."],
["Low-density lipoprotein (LDL)","低密度脂蛋白","中文詳解：主要負責將膽固醇送往周邊細胞，屬血漿脂蛋白代謝的一環；不是小腸直接吸收脂肪時形成的第一個顆粒。English: A lipoprotein that delivers cholesterol to peripheral tissues."],
["High-density lipoprotein (HDL)","高密度脂蛋白","中文詳解：參與膽固醇逆向運輸，將周邊組織膽固醇帶回肝臟或其他代謝路徑；與乳糜微粒的膳食脂質運輸功能不同。English: A lipoprotein involved in reverse cholesterol transport."],
["Bile pigment","膽色素","中文詳解：血紅素分解後產生的色素類物質，包含膽紅素等，經肝臟處理後隨膽汁排入腸道。English: Pigments derived from heme breakdown and excreted in bile."],
["Feces","糞便","中文詳解：大腸內容物經水分回收後形成的排泄物，包含未消化殘渣、細菌、脫落上皮細胞、水分與代謝產物。English: The solid or semisolid waste eliminated from the large intestine."],
["Gastrointestinal lumen","胃腸道管腔","中文詳解：消化管內部空間；食物與消化液在管腔內混合，只有跨越上皮屏障後才算進入體內環境。English: The internal space of the gastrointestinal tract."],
["Lumen-to-blood transport","腸腔至血液運輸","中文詳解：水溶性營養素由腸腔穿越頂端膜、腸上皮細胞與基底外側膜後，進入固有層微血管並經門脈送往肝臟。English: The route by which absorbed nutrients pass from the intestinal lumen into portal blood."],
["Lumen-to-lymph transport","腸腔至淋巴運輸","中文詳解：長鏈脂質消化產物進入腸上皮、重新合成並包裝成乳糜微粒後，經胞吐進入乳糜管與淋巴循環。English: The route by which chylomicrons enter intestinal lymphatic vessels."],
["Brush-border digestion","刷狀緣消化","中文詳解：發生在小腸上皮微絨毛表面的末端消化，包括雙醣分解與小胜肽水解，使產物可由轉運蛋白吸收。English: Final digestion of carbohydrates and peptides at the intestinal microvillus surface."],
["Nutrient assimilation","營養同化","中文詳解：吸收後的營養素被細胞攝取並用於合成、儲存或能量代謝的過程；與吸收（absorption）不同，吸收是跨上皮進入體內。English: The incorporation or use of absorbed nutrients by body cells."],
["Digesta","消化內容物","中文詳解：消化道內正在被處理的食物與其分解產物的統稱；在胃中常稱食糜，尚未吸收前仍位於管腔。English: Material undergoing digestion within the gastrointestinal lumen."],
["Gastrointestinal transit time","胃腸道通過時間","中文詳解：食物或標記物由消化道某起點移動至終點所需時間，受飲食、腸道運動、神經激素與個體差異影響。English: The time required for material to pass through the gastrointestinal tract."],
["Enteric glial cell","腸神經膠細胞","中文詳解：腸神經系統中的支持細胞，協助維持神經元微環境、屏障功能與腸道神經訊號調節。English: Support cells of the enteric nervous system."],
["Intestinal stem cell","腸道幹細胞","中文詳解：位於腸腺隱窩底部等區域，可自我更新並分化成吸收細胞、杯狀細胞及其他腸上皮細胞，維持上皮快速更新。English: Stem cells that continually renew the intestinal epithelium."],
["Enterocyte turnover","腸上皮細胞更新","中文詳解：腸道幹細胞產生的新細胞逐漸分化並沿絨毛移動，最後脫落，維持腸道屏障與吸收功能。English: The continual replacement of intestinal epithelial cells."],
["Hepatic portal vein (Portal vein)","肝門靜脈","中文詳解：將胃腸道、脾臟與胰臟等器官的富含養分血液送往肝臟的靜脈；不可與肝靜脈混淆。English: The vein carrying nutrient-rich blood from digestive organs to the liver."],
["Hepatic vein","肝靜脈","中文詳解：將經肝臟處理後的血液由肝臟送入下腔靜脈；與把血液送進肝臟的肝門靜脈方向相反。English: Veins that drain blood from the liver into the inferior vena cava."],
["Bile duct","膽管","中文詳解：輸送肝臟所製造膽汁的管道系統，包含肝內與肝外膽管，最終將膽汁導向十二指腸。English: The duct system that transports bile from the liver to the intestine."],
["Pancreatic bicarbonate secretion","胰臟碳酸氫根分泌","中文詳解：胰管細胞將 HCO₃⁻與水分泌入胰液，主要受分泌素刺激，用以中和胃酸並保護十二指腸。English: Bicarbonate-rich fluid secretion by pancreatic duct cells in response to secretin."],
["Gastric mucosal protection","胃黏膜保護","中文詳解：胃上皮透過黏液－碳酸氫根屏障、緊密連結、良好血流與快速修復，避免胃酸及胃蛋白酶傷害自身。English: Mechanisms that protect the stomach lining from acid and pepsin."],
["Bile acid pool","膽汁酸池","中文詳解：體內可循環利用的膽汁酸總量；腸肝循環使大部分膽汁酸被回收，肝臟只需補充流失部分。English: The total body pool of bile acids that cycles between liver and intestine."],
["Bile acid synthesis","膽汁酸合成","中文詳解：肝細胞以膽固醇為原料合成初級膽汁酸，是膽固醇代謝與膽汁形成的重要途徑。English: Hepatic conversion of cholesterol into primary bile acids."],
["Primary bile acid","初級膽汁酸","中文詳解：由肝臟直接合成的膽汁酸，主要包括膽酸與鵝去氧膽酸，之後可與胺基酸結合並進入膽汁。English: Bile acids synthesized directly by the liver."],
["Secondary bile acid","次級膽汁酸","中文詳解：腸道微生物改變初級膽汁酸結構後形成，例如去氧膽酸與石膽酸；部分可被重新吸收。English: Bile acids produced by intestinal microbial modification of primary bile acids."],
["Enteric reflex","腸反射","中文詳解：由腸壁感受器、腸神經迴路與效應細胞構成的局部反射，可調節蠕動、分泌與血流。English: A local neural reflex organized within the gastrointestinal tract."],
["Gastrointestinal hormone","胃腸激素","中文詳解：由胃腸道內分泌細胞釋放、經血液或局部作用調節消化分泌、運動、食慾與胰島功能的訊號分子。English: A hormone released by the gut to regulate digestion and metabolism."],
["Incretin effect","腸泌素效應","中文詳解：相同血糖刺激下，口服葡萄糖比靜脈注射葡萄糖引起更強胰島素分泌，主要與 GIP、GLP-1 等腸泌素有關。English: Greater insulin secretion after oral than intravenous glucose due to gut-derived incretins."],
["Gastric accommodation","胃容受性舒張","中文詳解：吞嚥與進食時近端胃反射性放鬆，使胃能在壓力不大幅上升下容納食物；由迷走神經與腸神經機制協調。English: Reflex relaxation of the proximal stomach to accommodate a meal."],
["Gastric mucosal barrier","胃黏膜屏障","中文詳解：由黏液、碳酸氫根、上皮細胞、緊密連結與黏膜血流等組成，避免胃腔內酸與蛋白酶侵害組織。English: The integrated defenses that protect gastric tissue from luminal contents."],
["Digestive enzyme","消化酵素","中文詳解：催化食物大分子水解的生物催化劑，依受質可分為澱粉酶、蛋白酶、脂肪酶與核酸酶等。English: An enzyme that catalyzes the breakdown of food molecules."],
["Amylase","澱粉酶","中文詳解：水解澱粉中 α-1,4 糖苷鍵的酵素，包含唾液澱粉酶與胰澱粉酶；不能直接水解所有分支點的 α-1,6 鍵。English: An enzyme that hydrolyzes alpha-1,4 linkages in starch."],
["Protease (Peptidase)","蛋白酶；肽酶","中文詳解：水解蛋白質或胜肽中胜肽鍵的酵素總稱，可依切割位置分為內切酶與外切酶。English: An enzyme that hydrolyzes peptide bonds."],
["Endopeptidase","內切蛋白酶","中文詳解：切割蛋白質或胜肽鏈內部胜肽鍵，例如胃蛋白酶、胰蛋白酶與胰凝乳蛋白酶。English: A protease that cleaves internal peptide bonds."],
["Exopeptidase","外切蛋白酶","中文詳解：從胜肽鏈末端逐步切除胺基酸，例如胺基胜肽酶與羧胜肽酶。English: A protease that removes amino acids from peptide termini."],
["Lipase","脂肪酶","中文詳解：催化脂質中酯鍵水解的酵素；人體消化相關來源包含舌脂肪酶、胃脂肪酶與胰脂肪酶。English: An enzyme that hydrolyzes ester bonds in lipids."],
["Nuclease","核酸酶","中文詳解：水解核酸骨架磷酸二酯鍵的酵素，包括 DNA 酶與 RNA 酶。English: An enzyme that hydrolyzes phosphodiester bonds in nucleic acids."],
["Disaccharidase","雙醣酶","中文詳解：水解雙醣的刷狀緣酵素類別，包括乳糖酶、蔗糖酶與麥芽糖酶等。English: A brush-border enzyme that hydrolyzes disaccharides."],
["Glycocalyx","醣萼","中文詳解：細胞膜外側由醣蛋白與醣脂等形成的醣類豐富表面層；腸上皮刷狀緣的酵素與分子辨識可與此區域相關。English: The carbohydrate-rich coating on the external surface of cells."],
["Brush border membrane vesicle (BBMV)","刷狀緣膜囊泡","中文詳解：實驗上由小腸刷狀緣膜分離形成的囊泡，可用來研究 SGLT1 等轉運蛋白與膜運輸機制。English: Vesicles prepared from intestinal brush-border membranes for transport studies."],
["Glucose-galactose malabsorption","葡萄糖－半乳糖吸收不良","中文詳解：少見的遺傳性吸收障礙，常與 SGLT1 編碼基因 SLC5A1 功能異常有關，使葡萄糖與半乳糖吸收受損。English: A rare inherited disorder caused by defective intestinal glucose and galactose transport."],
["Fructose malabsorption","果糖吸收不良","中文詳解：果糖吸收能力有限或轉運不匹配時，部分果糖留在腸腔並被發酵，可能造成腹脹等腸胃症狀。English: Incomplete intestinal absorption of fructose."],
["Lactase persistence","乳糖酶持續表現","中文詳解：部分族群在成年後仍維持較高乳糖酶表現的遺傳性狀，與乳糖酶表現調控區域的遺傳變異有關。English: The genetically regulated maintenance of lactase expression into adulthood."],
["Brush-border lactase deficiency","刷狀緣乳糖酶缺乏","中文詳解：小腸刷狀緣乳糖酶活性下降，使乳糖分解不足；可造成乳糖不耐症，但症狀程度因攝取量與菌相而異。English: Reduced lactase activity at the intestinal brush border."],
["Intestinal permeability","腸道通透性","中文詳解：腸上皮允許水、離子與分子通過的程度，受緊密連結、上皮完整性、發炎與局部調節影響。English: The degree to which substances cross the intestinal epithelial barrier."],
["Mucosal surface","黏膜表面","中文詳解：直接面向消化管腔的上皮及其表面結構，是分泌、消化、吸收與免疫屏障的主要界面。English: The epithelial surface facing the gastrointestinal lumen."],
["Intestinal villus capillary network","絨毛微血管網","中文詳解：絨毛固有層內的微血管網，接收葡萄糖、胺基酸與多數水溶性養分，並將其送入肝門靜脈循環。English: The capillary network within villi that collects water-soluble nutrients."],
["Central lacteal","中央乳糜管","中文詳解：腸絨毛中央的淋巴微血管，負責接收乳糜微粒；與周圍血液微血管共同構成兩條不同的營養運輸路徑。English: The central lymphatic capillary of an intestinal villus."],
["Chylomicron-rich lymph","富含乳糜微粒的淋巴","中文詳解：進食脂質後由腸乳糜管運出的淋巴，含大量乳糜微粒，經淋巴導管進入靜脈血液。English: Intestinal lymph carrying newly assembled chylomicrons."],
["Enterocyte polarity","腸上皮細胞極性","中文詳解：腸上皮細胞具有功能不同的頂端膜與基底外側膜，讓養分能按方向跨上皮運輸，而非無方向混合。English: The functional distinction between apical and basolateral surfaces of enterocytes."],
["Nutrient transporter","營養素轉運蛋白","中文詳解：位於腸上皮膜上的通道或載體，依底物與能量機制運輸單醣、胺基酸、胜肽、離子或維生素。English: A membrane protein that mediates uptake or export of nutrients."],
["Transport maximum","運輸最大速率","中文詳解：載體或轉運蛋白數量有限，當其全部接近飽和時，運輸速率不再隨底物濃度等比例增加的上限概念。English: The maximal rate of transport when available carriers are saturated."],
["Saturation kinetics","飽和動力學","中文詳解：載體媒介運輸常呈現飽和現象，因可用轉運蛋白數量有限；不同於簡單擴散在一般條件下的線性關係。English: The plateauing behavior of carrier-mediated transport as transporters become occupied."],
["Osmotic gradient","滲透梯度","中文詳解：由溶質濃度差造成的水移動驅動力；小腸吸收溶質時常伴隨水分移動，但水的實際路徑受上皮通透性與溶質運輸影響。English: A difference in osmotic concentration that drives water movement."],
["Electrolyte absorption","電解質吸收","中文詳解：小腸與大腸吸收 Na⁺、Cl⁻、K⁺及其他離子的過程，對維持體液容量、滲透壓與酸鹼平衡十分重要。English: Uptake of ions across the intestinal epithelium."],
["Water absorption","水分吸收","中文詳解：水主要隨溶質吸收所建立的滲透梯度移動，可經細胞間路徑或跨細胞路徑；大腸也負責回收剩餘水分。English: Net movement of water from the gut lumen into the body."],
["Colonocyte","結腸上皮細胞","中文詳解：大腸主要上皮細胞，參與水與電解質吸收、屏障維持及短鏈脂肪酸利用。English: An epithelial cell of the colon involved in absorption and barrier function."],
["Haustrum (plural: haustra)","結腸袋","中文詳解：結腸外觀呈現的囊狀分節，與結腸帶及局部肌肉張力有關，協助內容物緩慢移動與混合。English: A pouch-like segment of the colon."],
["Taeniae coli","結腸帶","中文詳解：結腸外縱肌集中形成的三條縱向肌帶，其張力使結腸壁形成結腸袋。English: Three longitudinal bands of smooth muscle in the colon."],
["Mass movement","集團運動；大規模推進運動","中文詳解：結腸較強且較長距離的推進性收縮，可將糞便推向直腸，常在進食後增加。English: A powerful colonic contraction that propels fecal material over a long distance."],
["Defecation reflex","排便反射","中文詳解：直腸被糞便撐開後，透過脊髓與腸神經迴路促進直腸收縮及內肛門括約肌放鬆；外括約肌可受意識控制。English: A reflex triggered by rectal distension that coordinates defecation."],
["Internal anal sphincter","內肛門括約肌","中文詳解：由平滑肌構成，主要受自主神經調控，平時維持收縮以保持肛門閉合。English: An involuntary smooth-muscle sphincter of the anal canal."],
["External anal sphincter","外肛門括約肌","中文詳解：由骨骼肌構成，可受意識控制，讓人能在適當時機延後排便。English: A voluntary skeletal-muscle sphincter that controls defecation."],
["Gastric mucous cell","胃黏液細胞","中文詳解：胃表面與胃腺中的黏液分泌細胞，提供黏液層並協助保護胃上皮免受酸與酵素影響。English: A gastric epithelial cell that secretes protective mucus."],
["Acid-secreting cell","泌酸細胞","中文詳解：胃壁細胞的另一稱呼，負責分泌鹽酸；勿與分泌胃蛋白酶原的主細胞混淆。English: Another name for the gastric parietal cell."],
["Chief-cell pepsinogen secretion","主細胞胃蛋白酶原分泌","中文詳解：胃主細胞釋放 pepsinogen，進入酸性胃腔後部分轉為 pepsin，活化的 pepsin 又可促進更多 pepsinogen 活化。English: Release and acid-dependent activation of pepsinogen from chief cells."],
["Bile-mediated lipid absorption","膽汁促進脂質吸收","中文詳解：膽鹽協助乳化與混合微膠粒形成，讓脂質消化產物及脂溶性維生素抵達腸上皮表面；膽鹽不是脂肪水解酵素。English: The role of bile salts in delivering lipid digestion products to enterocytes."],
["Fat emulsification","脂肪乳化","中文詳解：大脂滴被分散成較小脂滴的物理變化，增加脂肪酶作用界面；不等於三酸甘油酯已被水解。English: Physical dispersion of fat droplets that increases lipase-accessible surface area."],
["Lipid digestion product","脂質消化產物","中文詳解：三酸甘油酯經脂肪酶作用後產生的脂肪酸與單酸甘油酯等，與膽鹽形成微膠粒後可抵達腸上皮。English: Products such as fatty acids and monoacylglycerols generated during lipid digestion."],
["Protein digestion product","蛋白質消化產物","中文詳解：蛋白質經胃與胰蛋白酶及刷狀緣肽酶作用後形成的胺基酸、二胜肽與三胜肽，可由不同轉運蛋白吸收。English: Amino acids and small peptides produced by proteolysis."],
["Carbohydrate digestion product","醣類消化產物","中文詳解：澱粉與雙醣經澱粉酶、雙醣酶分解後形成葡萄糖、半乳糖與果糖等可吸收單醣。English: Absorbable monosaccharides generated by carbohydrate digestion."],
["Nutrient absorption pathway","營養吸收路徑","中文詳解：水溶性養分多進入絨毛微血管與肝門靜脈；長鏈脂質多形成乳糜微粒進入乳糜管與淋巴，兩條路徑是本章核心比較。English: The route by which different nutrients enter blood or lymph after absorption."],
["Digestive tract regional specialization","消化道區域功能分化","中文詳解：不同腸段具有不同細胞、腺體、酵素與轉運蛋白配置，例如胃偏向蛋白質初步消化、十二指腸接收胰液膽汁、迴腸回收膽鹽與 B12。English: Functional specialization of different regions of the digestive tract."],
["Nutrient bioavailability","營養素生物可利用率","中文詳解：攝入的營養素中，實際能被吸收並供身體利用的比例，受食物基質、消化、腸道運輸與代謝等因素影響。English: The fraction of an ingested nutrient that becomes available for physiological use."],
["Digestive physiology","消化生理學","中文詳解：研究消化道運動、分泌、消化、吸收、神經與激素調控及腸道屏障等功能的生理學分支。English: The study of gastrointestinal function, including motility, secretion, digestion and absorption."]
);


// Expanded bilingual glossary: core zoology, botany, physiology, genetics and lab methods.
Object.assign(glossary,{
"動物組織與解剖":[
["Epithelial tissue","上皮組織","Tissue that covers body surfaces, lines cavities, and forms glands."],["Connective tissue","結締組織","Tissue that supports, connects, and protects other tissues."],["Adipose tissue","脂肪組織","Connective tissue specialized for lipid storage, insulation, and signaling."],["Cartilage","軟骨","A flexible connective tissue with chondrocytes in an extracellular matrix."],["Bone tissue","骨組織","A mineralized connective tissue that supports and protects the body."],["Smooth muscle","平滑肌","Involuntary muscle found in walls of hollow organs and blood vessels."],["Skeletal muscle","骨骼肌","Striated voluntary muscle usually attached to the skeleton."],["Cardiac muscle","心肌","Involuntary striated muscle forming the myocardium."],["Neuron","神經元","An excitable cell that receives and transmits information."],["Glial cell","神經膠細胞","A supporting cell that maintains and protects nervous tissue."],["Extracellular matrix","細胞外基質","Material outside cells that provides structural and biochemical support."],["Basement membrane","基底膜","A specialized extracellular layer supporting epithelial cells."],["Lumen","腔","The inside space of a tubular structure or hollow organ."],["Serosa","漿膜","A membrane covering organs and lining certain body cavities."],["Mucosa","黏膜","The moist lining of passages that open to the exterior."]
],
"循環與心血管系統":[
["Open circulatory system","開放式循環系統","A system in which circulatory fluid leaves vessels and bathes organs directly."],["Closed circulatory system","閉鎖式循環系統","A system in which blood remains within vessels."],["Artery","動脈","A blood vessel that carries blood away from the heart."],["Arteriole","小動脈","A small artery that regulates flow into capillary beds."],["Capillary","微血管","A thin-walled vessel where exchange between blood and tissues occurs."],["Venule","小靜脈","A small vessel that collects blood from capillaries."],["Vein","靜脈","A blood vessel that carries blood toward the heart."],["Aorta","主動脈","The major artery leaving the left ventricle in mammals."],["Vena cava","腔靜脈","A major vein returning systemic blood to the right atrium."],["Pulmonary circulation","肺循環","Blood flow between the heart and lungs."],["Systemic circulation","體循環","Blood flow between the heart and the rest of the body."],["Coronary circulation","冠狀循環","Blood supply to the heart muscle."],["Atrium","心房","A heart chamber that receives blood."],["Ventricle","心室","A heart chamber that pumps blood out of the heart."],["Septum","中隔","A wall separating the right and left sides of the heart."],["Atrioventricular valve","房室瓣","A valve between an atrium and ventricle."],["Tricuspid valve","三尖瓣","The right atrioventricular valve."],["Mitral valve","二尖瓣","The left atrioventricular valve."],["Semilunar valve","半月瓣","A valve at the exit of a ventricle."],["Systole","收縮期","The phase when cardiac muscle contracts."],["Diastole","舒張期","The phase when cardiac muscle relaxes and chambers fill."],["Cardiac output","心輸出量","The volume of blood pumped by one ventricle per minute."],["Stroke volume","搏出量","The volume ejected by one ventricle per heartbeat."],["Heart rate","心率","The number of heartbeats per minute."],["Blood pressure","血壓","The pressure exerted by circulating blood on vessel walls."],["Plasma","血漿","The liquid component of blood."],["Erythrocyte","紅血球","A cell specialized for oxygen transport, usually containing hemoglobin."],["Leukocyte","白血球","A blood cell involved in immune defense."],["Platelet","血小板","A cell fragment that contributes to blood clotting."],["Hemoglobin","血紅素","An oxygen-binding protein in red blood cells."],["Hematocrit","血球比容","The fraction of blood volume occupied by red blood cells."],["Coagulation","凝血作用","The process that forms a fibrin clot to limit blood loss."],["Lymph","淋巴液","Interstitial fluid that enters lymphatic vessels."]
],
"呼吸與氣體交換":[
["Respiratory surface","呼吸表面","A thin, moist surface across which gases diffuse."],["Ventilation","通氣作用","Movement of air or water over a respiratory surface."],["Gas exchange","氣體交換","Diffusion of oxygen and carbon dioxide between an organism and its environment."],["Alveolus","肺泡","A tiny air sac in the lungs where gas exchange occurs."],["Alveolar duct","肺泡管","A passage leading to clusters of alveoli."],["Bronchiole","細支氣管","A small airway branching from a bronchus."],["Bronchus","支氣管","A major airway branching from the trachea."],["Trachea","氣管","The airway connecting the larynx to the bronchi."],["Diaphragm","橫膈膜","A skeletal muscle that changes thoracic volume during breathing."],["Tidal volume","潮氣容積","The volume of air inhaled or exhaled in a normal breath."],["Vital capacity","肺活量","The maximum volume exhaled after a maximal inhalation."],["Residual volume","餘氣量","Air remaining in the lungs after maximal exhalation."],["Partial pressure","分壓","The pressure contributed by an individual gas in a mixture."],["Oxygen-hemoglobin dissociation curve","氧合血紅素解離曲線","A graph relating oxygen partial pressure to hemoglobin saturation."],["Bohr effect","波耳效應","Reduced hemoglobin affinity for oxygen at higher CO2 or lower pH."],["Carbonic anhydrase","碳酸酐酶","An enzyme that rapidly catalyzes interconversion of CO2 and carbonic acid."],["Bicarbonate ion","碳酸氫根離子","A major form in which carbon dioxide is transported in blood."],["Countercurrent exchange","逆流交換","Exchange between fluids flowing in opposite directions, maintaining a gradient."],["Pulmocutaneous circulation","肺皮膚循環","A vertebrate circulation route supplying lungs and skin for gas exchange."]
],
"排泄與滲透調節":[
["Excretion","排泄","Removal of metabolic waste from the body."],["Osmoregulation","滲透調節","Control of water and solute balance in an organism."],["Nephron","腎元","The functional filtering unit of the vertebrate kidney."],["Glomerulus","腎絲球","A capillary network where blood filtration begins."],["Bowman's capsule","鮑氏囊","A cup-shaped structure surrounding the glomerulus."],["Proximal convoluted tubule","近曲小管","The nephron segment responsible for extensive reabsorption."],["Loop of Henle","亨利氏環","A nephron loop that helps establish the medullary osmotic gradient."],["Distal convoluted tubule","遠曲小管","A nephron segment involved in regulated ion and water balance."],["Collecting duct","集尿管","A duct that adjusts final urine concentration."],["Filtration","過濾作用","Movement of water and small solutes from blood into the nephron."],["Reabsorption","再吸收","Movement of substances from filtrate back into blood."],["Secretion","分泌作用","Movement of substances from blood into the nephron tubule."],["Glomerular filtration rate","腎絲球過濾率","The volume of filtrate formed by both kidneys per unit time."],["Antidiuretic hormone","抗利尿激素","A hormone that increases water reabsorption in the collecting ducts."],["Urea","尿素","A nitrogenous waste produced from amino acid metabolism."],["Uric acid","尿酸","A nitrogenous waste excreted by many reptiles, birds, and insects."],["Ammonia","氨","A highly toxic nitrogenous waste that requires substantial water for excretion."],["Countercurrent multiplier","逆流倍增機制","The loop of Henle process that builds an osmotic gradient in the kidney."]
],
"神經與感覺系統":[
["Resting potential","靜止膜電位","The electrical potential difference across a cell membrane at rest."],["Action potential","動作電位","A rapid, regenerative change in membrane potential."],["Depolarization","去極化","A shift in membrane potential toward a less negative value."],["Repolarization","再極化","Return of membrane potential toward its resting value."],["Hyperpolarization","過極化","A membrane potential becoming more negative than its resting level."],["Threshold potential","閾電位","The membrane potential at which an action potential is triggered."],["Voltage-gated channel","電壓閘控通道","A membrane channel whose opening depends on membrane voltage."],["Ligand-gated channel","配體閘控通道","A channel that opens when a specific chemical ligand binds."],["Synapse","突觸","A junction where a neuron communicates with another cell."],["Synaptic cleft","突觸間隙","The narrow gap between presynaptic and postsynaptic cells."],["Neurotransmitter","神經傳導物質","A chemical signal released by neurons."],["Acetylcholine","乙醯膽鹼","A neurotransmitter used at neuromuscular junctions and many synapses."],["Dopamine","多巴胺","A neurotransmitter involved in movement, motivation, and reward processing."],["Serotonin","血清素","A neurotransmitter involved in mood, sleep, and other functions."],["Myelin sheath","髓鞘","An insulating layer around some axons that speeds conduction."],["Node of Ranvier","郎飛結","A gap in myelin where action potentials are regenerated."],["Saltatory conduction","跳躍式傳導","Rapid action-potential propagation between nodes of Ranvier."],["Central nervous system","中樞神經系統","The brain and spinal cord."],["Peripheral nervous system","周邊神經系統","Nerves and ganglia outside the brain and spinal cord."],["Autonomic nervous system","自主神經系統","The system regulating involuntary visceral functions."],["Sympathetic division","交感神經部","The autonomic division associated with mobilizing body resources."],["Parasympathetic division","副交感神經部","The autonomic division supporting maintenance and digestion."],["Reflex arc","反射弧","The neural pathway mediating a reflex."],["Photoreceptor","感光受器","A sensory cell that detects light."],["Rod cell","桿細胞","A retinal photoreceptor specialized for dim-light vision."],["Cone cell","錐細胞","A retinal photoreceptor supporting color and high-acuity vision."],["Cochlea","耳蝸","The inner-ear structure involved in hearing."],["Vestibular system","前庭系統","The inner-ear system detecting balance and head movement."]
],
"免疫與淋巴系統":[
["Innate immunity","先天免疫","Rapid, broadly acting defense present before specific antigen exposure."],["Adaptive immunity","後天免疫","Antigen-specific defense involving lymphocytes and immunological memory."],["Antigen","抗原","A molecule or structure specifically recognized by immune receptors."],["Antibody","抗體","An immunoglobulin that binds a specific antigen."],["Immunoglobulin","免疫球蛋白","A class of proteins that includes antibodies."],["B cell","B 細胞","A lymphocyte responsible for antibody-mediated adaptive immunity."],["T cell","T 細胞","A lymphocyte involved in cell-mediated adaptive immunity."],["Helper T cell","輔助型 T 細胞","A T cell that coordinates immune responses through signaling."],["Cytotoxic T cell","細胞毒殺型 T 細胞","A T cell that kills infected or abnormal host cells."],["Plasma cell","漿細胞","A differentiated B cell that secretes antibodies."],["Memory cell","記憶細胞","A long-lived lymphocyte enabling a faster response upon re-exposure."],["Macrophage","巨噬細胞","A phagocyte that engulfs pathogens and can present antigens."],["Neutrophil","嗜中性球","An abundant phagocytic white blood cell involved in acute inflammation."],["Dendritic cell","樹突細胞","An antigen-presenting cell that activates naïve T cells."],["Phagocytosis","吞噬作用","Cellular engulfment and digestion of particles or microbes."],["Inflammation","發炎反應","A local response to tissue damage or infection."],["Complement system","補體系統","Plasma proteins that enhance pathogen elimination."],["Major histocompatibility complex","主要組織相容性複合體","Cell-surface proteins that present peptide antigens to T cells."],["Clonal selection","克隆選擇","Activation and proliferation of lymphocytes with matching antigen receptors."],["Vaccination","疫苗接種","Exposure to antigenic material to establish protective immune memory."],["Lymph node","淋巴結","A lymphoid organ where immune cells encounter antigens."],["Thymus","胸腺","The organ where T lymphocytes mature."]
],
"植物構造與維管組織":[
["Meristem","分生組織","Plant tissue containing cells that divide and generate new tissues."],["Apical meristem","頂端分生組織","A meristem at root or shoot tips responsible for primary growth."],["Lateral meristem","側生分生組織","A meristem responsible for secondary growth in thickness."],["Vascular cambium","維管形成層","A lateral meristem producing secondary xylem and phloem."],["Cork cambium","木栓形成層","A lateral meristem producing protective cork tissue."],["Epidermis","表皮","The outer protective cell layer of a young plant organ."],["Cortex","皮層","Ground tissue between the epidermis and vascular cylinder."],["Endodermis","內皮層","A root cell layer regulating entry into the vascular cylinder."],["Pericycle","周鞘","A cell layer inside the endodermis that can initiate lateral roots."],["Stele","中柱","The central vascular cylinder of a root or stem."],["Xylem","木質部","Vascular tissue conducting water and minerals, mainly upward."],["Phloem","韌皮部","Vascular tissue transporting sugars and other organic solutes."],["Tracheid","管胞","A water-conducting xylem cell with pits and tapered ends."],["Vessel element","導管分子","A xylem cell joined end-to-end to form vessels."],["Sieve-tube element","篩管分子","A living phloem cell conducting sugars."],["Companion cell","伴細胞","A phloem cell that supports sieve-tube elements metabolically."],["Parenchyma","薄壁組織","Living, relatively unspecialized plant cells with diverse functions."],["Collenchyma","厚角組織","Living support tissue with unevenly thickened primary walls."],["Sclerenchyma","厚壁組織","Support tissue with thick, often lignified secondary walls."],["Palisade mesophyll","柵狀葉肉","Leaf mesophyll specialized for light capture and photosynthesis."],["Spongy mesophyll","海綿葉肉","Leaf tissue with air spaces facilitating gas exchange."],["Stoma","氣孔","A pore in the epidermis regulated by guard cells."],["Guard cell","保衛細胞","A specialized cell controlling the opening of a stoma."],["Cuticle","角質層","A waxy protective layer that reduces water loss."],["Root hair","根毛","An epidermal extension increasing root absorptive surface area."],["Casparian strip","凱氏帶","A waterproof band in the root endodermis that controls apoplastic flow."],["Bark","樹皮","All tissues external to the vascular cambium in woody stems."],["Heartwood","心材","Older, nonconducting inner secondary xylem."],["Sapwood","邊材","Outer, functional secondary xylem conducting water."]
],
"植物生理與激素":[
["Auxin","生長素","A plant hormone involved in cell elongation, tropisms, and development."],["Gibberellin","吉貝素","A plant hormone promoting stem elongation, seed germination, and other growth processes."],["Cytokinin","細胞分裂素","A plant hormone promoting cell division and influencing shoot development."],["Abscisic acid","離層酸","A plant hormone involved in seed dormancy and drought responses."],["Ethylene","乙烯","A gaseous plant hormone involved in fruit ripening and stress responses."],["Phototropism","向光性","Directional plant growth in response to light."],["Gravitropism","向地性","Directional plant growth in response to gravity."],["Thigmotropism","向觸性","Directional growth in response to touch."],["Photoperiodism","光週期現象","A physiological response to the relative lengths of day and night."],["Phytochrome","光敏素","A photoreceptor that detects red and far-red light."],["Florigen","成花素","A mobile flowering signal produced in leaves under inductive conditions."],["Transpiration","蒸散作用","Loss of water vapor from aerial plant surfaces, mainly through stomata."],["Cohesion-tension theory","內聚張力說","The model explaining xylem water transport through cohesion and tension."],["Root pressure","根壓","Positive pressure generated in roots by solute accumulation and water entry."],["Source","源","A plant organ that exports sugars, such as a mature photosynthetic leaf."],["Sink","庫","A plant organ that imports or stores sugars, such as a root or developing fruit."],["Pressure-flow hypothesis","壓力流假說","The model explaining phloem translocation through pressure gradients."],["Vernalization","春化作用","Promotion of flowering by prolonged exposure to low temperature."],["Seed dormancy","種子休眠","A state in which a viable seed does not germinate under otherwise suitable conditions."],["Apical dominance","頂芽優勢","Suppression of lateral bud growth by signals from the shoot apex."]
],
"植物營養與土壤":[
["Mycorrhiza","菌根","A mutualistic association between fungi and plant roots."],["Rhizobium","根瘤菌","A genus of nitrogen-fixing bacteria associated with legume roots."],["Root nodule","根瘤","A specialized root structure housing nitrogen-fixing bacteria."],["Nitrogen fixation","固氮作用","Conversion of atmospheric nitrogen gas into biologically usable ammonia."],["Nitrification","硝化作用","Microbial oxidation of ammonia to nitrite and then nitrate."],["Denitrification","脫硝作用","Microbial reduction of nitrate to gaseous nitrogen compounds."],["Ammonification","氨化作用","Conversion of organic nitrogen into ammonia or ammonium."],["Essential element","必需元素","An element required for a plant to complete its life cycle."],["Macronutrient","大量營養元素","An essential nutrient required in relatively large amounts."],["Micronutrient","微量營養元素","An essential nutrient required in small amounts."],["Chlorosis","失綠","Yellowing of plant tissue due to reduced chlorophyll."],["Hydroponics","水耕栽培","Growing plants in nutrient solutions without soil."]
],
"動物生殖與胚胎發育":[
["Spermatogenesis","精子生成","The process by which sperm cells develop from germ cells."],["Oogenesis","卵子生成","The process by which female gametes develop."],["Spermatogonium","精原細胞","A diploid germ cell that gives rise to sperm through development."],["Primary oocyte","初級卵母細胞","A diploid oocyte that begins meiosis during oogenesis."],["Blastula","囊胚","An early embryo consisting of a hollow or partially hollow cell arrangement."],["Blastocyst","胚泡","The mammalian stage with an inner cell mass and trophoblast."],["Gastrulation","原腸胚形成","The developmental process establishing primary germ layers."],["Gastrula","原腸胚","An embryo containing primary germ layers."],["Ectoderm","外胚層","The germ layer that forms epidermis and much of the nervous system."],["Mesoderm","中胚層","The germ layer that forms muscles, connective tissues, and many internal organs."],["Endoderm","內胚層","The germ layer that forms the lining of the digestive and respiratory tracts."],["Neurulation","神經胚形成","The process by which the neural tube develops from ectoderm."],["Neural tube","神經管","The embryonic structure that develops into the central nervous system."],["Induction","誘導作用","Signaling by one group of cells that influences the developmental fate of another."],["Stem cell","幹細胞","A cell capable of self-renewal and differentiation."],["Differentiation","分化","The process by which cells acquire specialized structures and functions."]
],
"分子遺傳與生物技術":[
["Transcription","轉錄","Synthesis of RNA using a DNA template."],["Translation","轉譯","Synthesis of a polypeptide using the information in mRNA."],["Codon","密碼子","A three-nucleotide mRNA sequence specifying an amino acid or stop signal."],["Anticodon","反密碼子","A three-nucleotide tRNA sequence complementary to an mRNA codon."],["Promoter","啟動子","A DNA region where transcription machinery assembles."],["Exon","外顯子","A sequence retained in mature RNA after splicing."],["Intron","內含子","A transcribed sequence removed from pre-mRNA during splicing."],["Spliceosome","剪接體","A ribonucleoprotein complex that removes introns from pre-mRNA."],["Mutation","突變","A heritable change in genetic material."],["Point mutation","點突變","A change affecting a single nucleotide position."],["Frameshift mutation","移碼突變","An insertion or deletion that changes the reading frame."],["Missense mutation","錯義突變","A nucleotide change that alters an encoded amino acid."],["Nonsense mutation","無義突變","A mutation that creates a premature stop codon."],["Polymerase chain reaction","聚合酶連鎖反應","A method for amplifying a selected DNA region."],["Gel electrophoresis","凝膠電泳","A method that separates nucleic acids or proteins by movement through a gel."],["Restriction enzyme","限制酶","An enzyme that cuts DNA at specific recognition sequences."],["Plasmid","質體","A small, independently replicating DNA molecule commonly used as a cloning vector."],["Cloning vector","選殖載體","A DNA molecule used to carry a sequence into a host cell."],["CRISPR-Cas9","CRISPR-Cas9 基因編輯系統","A programmable system for targeting and editing DNA."],["Genetically modified organism","基因改造生物","An organism whose genetic material has been altered using biotechnology."],["DNA sequencing","DNA 定序","Determination of the nucleotide order in a DNA molecule."],["Sanger sequencing","桑格定序法","A DNA sequencing method based on chain-terminating nucleotides."],["Single nucleotide polymorphism","單核苷酸多型性","A common variation at a single nucleotide position in a population."],["Quantitative PCR","定量聚合酶連鎖反應","A PCR method that monitors amplification in real time."]
],
"生態交互作用與族群動態":[
["Abiotic factor","非生物因子","A nonliving component of the environment."],["Biotic factor","生物因子","A living component or biological influence in an ecosystem."],["Niche","生態棲位","The ecological role and resource use of a species."],["Habitat","棲地","The physical place where an organism lives."],["Fundamental niche","基礎棲位","The potential ecological niche in the absence of limiting biotic interactions."],["Realized niche","實現棲位","The portion of a species' niche actually occupied under natural conditions."],["Predation","捕食","An interaction in which one organism kills and consumes another."],["Herbivory","植食","Consumption of plant or algal material by animals."],["Commensalism","片利共生","An interaction in which one species benefits and the other is not significantly affected."],["Amensalism","偏害共生","An interaction in which one species is harmed and the other is unaffected."],["Keystone species","關鍵種","A species with a disproportionately large effect on its community."],["Primary succession","初級演替","Community development on newly exposed surfaces without developed soil."],["Secondary succession","次級演替","Community recovery where soil remains after disturbance."],["Primary productivity","初級生產力","The rate at which producers generate organic matter."],["Gross primary productivity","總初級生產力","The total rate of energy capture by primary producers."],["Net primary productivity","淨初級生產力","Gross primary productivity minus producers' respiration."],["Ecological pyramid","生態金字塔","A diagram representing energy, biomass, or numbers across trophic levels."],["Biogeochemical cycle","生物地球化學循環","The movement of elements through organisms and the physical environment."],["Carbon cycle","碳循環","The movement of carbon among atmosphere, organisms, oceans, and geological reservoirs."],["Nitrogen cycle","氮循環","The movement and transformation of nitrogen among ecosystems."],["Population density","族群密度","The number of individuals per unit area or volume."],["Exponential growth","指數成長","Population growth at a rate proportional to population size under ideal conditions."],["Logistic growth","邏輯斯成長","Population growth that slows as population size approaches carrying capacity."],["Density-dependent factor","密度制約因子","A factor whose effect changes with population density."],["Survivorship curve","存活曲線","A graph showing survival probability across age classes."],["Age structure","年齡結構","The distribution of individuals among age classes in a population."]
],
"演化與族群遺傳":[
["Allele frequency","等位基因頻率","The proportion of copies of an allele among all alleles at a locus."],["Genotype frequency","基因型頻率","The proportion of individuals with a particular genotype."],["Mutation pressure","突變壓力","Changes in allele frequencies caused by recurrent mutation."],["Founder effect","創始者效應","Genetic drift arising when a new population is founded by few individuals."],["Bottleneck effect","瓶頸效應","Genetic drift following a sharp reduction in population size."],["Directional selection","定向天擇","Selection favoring one extreme of a phenotypic distribution."],["Stabilizing selection","穩定化天擇","Selection favoring intermediate phenotypes."],["Disruptive selection","分裂式天擇","Selection favoring both extremes over intermediate phenotypes."],["Sexual selection","性擇","Selection arising from differences in mating success."],["Gene pool","基因庫","All alleles present in a population."],["Reproductive isolation","生殖隔離","Barriers that prevent populations from exchanging genes through reproduction."],["Allopatric speciation","異域種化","Speciation following geographic separation."],["Sympatric speciation","同域種化","Speciation without geographic separation."],["Homologous structure","同源構造","A structure inherited from a common ancestor, possibly with different functions."],["Analogous structure","同功構造","A structure with similar function but independent evolutionary origin."],["Vestigial structure","退化構造","A reduced remnant of a structure that was more functional in ancestors."],["Molecular clock","分子時鐘","An approach estimating divergence time from molecular differences."],["Convergent evolution","趨同演化","Independent evolution of similar traits in different lineages."],["Adaptive radiation","適應輻射","Diversification of one lineage into multiple ecological forms."],["Horizontal gene transfer","水平基因轉移","Transfer of genetic material between organisms other than parent-to-offspring inheritance."]
]
});
glossary["生命科學與生物化學"].push(["Phosphodiester bond","磷酸二酯鍵","中文詳解：連接核苷酸的糖與相鄰核苷酸磷酸基，形成 DNA 與 RNA 的糖—磷酸骨架。English: The covalent linkage connecting nucleotides in the sugar-phosphate backbone of DNA and RNA."],["Polar molecule","極性分子","中文詳解：分子內電荷分布不均，具有部分正電與部分負電區域；水是典型例子。English: A molecule with an uneven distribution of electrical charge."],["Denaturation","變性","中文詳解：蛋白質天然立體構形遭改變，通常不代表胜肽鍵全部斷裂。English: A change or loss of a molecule’s native three-dimensional structure."],["Hydrolysis","水解","中文詳解：水參與共價鍵斷裂的反應，常用於分解生物大分子。English: Bond cleavage through the addition of water."]);
const zhEn = new Map();
Object.values(glossary).flat().forEach(([en,zh])=>{if(zh&&!zhEn.has(zh))zhEn.set(zh,en)});
const ambiguousChineseTerms = new Set(["相關","基質","受質","酯鍵"]);
const zhEnEntries=[...zhEn.entries()].filter(([zh])=>!ambiguousChineseTerms.has(zh)).sort((a,b)=>b[0].length-a[0].length);
const bilingual = value => {
  const source=String(value);let out="";
  for(let i=0;i<source.length;){
    const match=zhEnEntries.find(([zh])=>source.startsWith(zh,i));
    if(!match){out+=source[i++];continue;}
    const [zh,en]=match,tail=source.slice(i+zh.length),term=String(en).trim();
    let rest=tail,consumed=0,found=false;
    while(true){
      const ws=(rest.match(/^\\s*/)||[""])[0].length;
      const candidate=rest.slice(ws);
      if(candidate.startsWith("(")||candidate.startsWith("（")){
        const close=candidate.startsWith("(")?")":"）",end=candidate.indexOf(close);
        if(end>0&&candidate.slice(1,end).trim().toLowerCase()===term.toLowerCase()){consumed+=ws+end+1;rest=candidate.slice(end+1);found=true;continue;}
      }else if(candidate.slice(0,term.length).toLowerCase()===term.toLowerCase()){consumed+=ws+term.length;rest=candidate.slice(term.length);found=true;continue;}
      break;
    }
    if(found){out+=zh+"（"+term+"）";i+=zh.length+consumed;continue;}
    const trimmedTail=tail.trimStart();
    if(trimmedTail.startsWith("（")||trimmedTail.startsWith("(")||trimmedTail.toLowerCase().startsWith(String(term).trim().toLowerCase()))out+=zh;else out+=zh+"（"+term+"）";
    i+=zh.length;
  }
  return out;
};
chapters[0].sections.push(...[["科學探究：假說、變因與證據（Scientific Inquiry）","科學探究以可檢驗的問題為起點，提出能被觀察或實驗否證的假說（hypothesis），再推導預測（prediction）。自變因（independent variable）是研究者操弄的因素；依變因（dependent variable）是測量結果；控制變因（controlled variables）需盡量維持一致。對照組（control group）提供比較基準，重複試驗與足夠樣本數可降低偶然誤差。","假說不是猜測的同義詞，而是可檢驗的解釋；實驗結果支持假說，不等於永久證明假說正確。相關性也不能單獨證明因果。"],["生物分子結構與功能（Structure and Function of Biomolecules）","單醣以糖苷鍵形成雙醣與多醣；胺基酸以胜肽鍵形成多肽；核苷酸以磷酸二酯鍵連成核酸。脂質並非典型的重複單體聚合物，三酸甘油酯由甘油與脂肪酸形成酯鍵（Ester bond），磷脂則具有親水頭部與疏水尾部。蛋白質的胺基酸序列決定其摺疊與功能，溫度、pH 或鹽度改變可能使蛋白質變性。","比較生物大分子時，應同時掌握基本單位、鍵結、結構特徵與功能；不要把脂質誤稱為由單一重複單體構成的聚合物。"]]);
chapters[1].sections.push(...[["內膜系統與蛋白質運輸（Endomembrane System）","粗糙內質網上的核糖體合成分泌蛋白、膜蛋白及部分胞器蛋白；新生多肽進入內質網後可進行摺疊與初步修飾，再由運輸囊泡送往高基氏體加工、分類與包裝，最後送至細胞膜、溶體或細胞外。平滑內質網參與脂質合成、解毒與鈣離子儲存。","核糖體本身不是膜狀胞器；蛋白質的去向常由訊號序列及運輸辨識機制決定。"],["內共生學說與胞器起源（Endosymbiotic Theory）","粒線體與葉綠體具有雙層膜、環狀 DNA、類似細菌的核糖體，並能以分裂方式增殖，支持它們源自古代被祖先真核細胞攝入、但未被消化的細菌。粒線體可能源自好氧細菌，葉綠體則可能源自光合藍綠菌。","內共生學說解釋特定胞器的演化起源，不代表所有真核胞器都由內共生形成。"]]);
chapters[2].sections.push(...[["滲透、張力與水勢（Osmosis, Tonicity and Water Potential）","水會沿水勢（water potential, Ψ）較高處移向水勢較低處。對動物細胞而言，低張溶液可能使水進入並造成細胞膨脹；高張溶液使水外流；等張溶液中沒有淨水分移動。植物細胞因細胞壁限制體積變化，吸水後膨壓（turgor pressure）上升；高張環境則可能發生質壁分離（plasmolysis）。","滲透方向由水勢差決定；溶質濃度比較要考慮有效不能自由穿膜的溶質，不能只看溶液標示的總濃度。"],["膜運輸蛋白與電化學梯度（Transport Proteins and Electrochemical Gradients）","通道蛋白提供特定離子或水分通過膜的親水路徑；載體蛋白透過構形改變運送底物。主動運輸可直接利用 ATP（primary active transport），也可利用另一種物質的電化學梯度（secondary active transport）。鈉鉀幫浦每水解一個 ATP，通常將 3 個 Na⁺送出、2 個 K⁺送入，維持膜兩側離子梯度。","促進性擴散仍沿濃度或電化學梯度進行，不直接消耗 ATP；次級主動運輸所需能量來自既有梯度。"]]);
chapters[3].sections.push(...[["細胞呼吸的階段與能量轉換（Stages of Cellular Respiration）","糖解作用在細胞質進行，每分子葡萄糖產生 2 個丙酮酸、淨得 2 ATP 與 2 NADH。真核細胞有氧呼吸中，丙酮酸進入粒線體轉為乙醯輔酶 A，接著進入檸檬酸循環；產生的 NADH 與 FADH₂將電子送入內膜電子傳遞鏈，建立質子電化學梯度，再由 ATP 合成酶進行氧化磷酸化。","氧氣是電子傳遞鏈的最終電子接受者；ATP 主要由氧化磷酸化產生，而不是直接由氧氣與 ADP 結合產生。"],["發酵、乳酸代謝與能量產量（Fermentation and Anaerobic Metabolism）","當電子傳遞鏈無法有效運作時，細胞可透過發酵將 NADH 氧化回 NAD⁺，使糖解作用得以持續。乳酸發酵將丙酮酸還原為乳酸；酒精發酵則先釋放 CO₂形成乙醛，再還原為乙醇。發酵本身不額外產生 ATP，葡萄糖的淨 ATP 主要來自糖解作用。","發酵的核心目的在再生 NAD⁺；不要把乳酸發酵誤認為完全不需要糖解作用。"]]);
chapters[4].sections.push(...[["光反應：電子流與 ATP 形成（Light Reactions）","光系統 II（PSII）吸收光能後使電子進入電子傳遞鏈，水分解補充電子並釋放 O₂、H⁺。電子傳遞促使類囊體腔累積質子，形成跨膜電化學梯度；光系統 I（PSI）再激發電子，最終可將 NADP⁺還原為 NADPH。ATP 合成酶利用質子回流合成 ATP。","光合作用釋放的氧來自水的光解，不是二氧化碳；光反應產生 ATP 與 NADPH，供碳反應使用。"],["C3、C4 與 CAM 植物的碳固定策略（C3, C4 and CAM Plants）","C3 植物以 Rubisco 將 CO₂固定至 RuBP，最初穩定產物為三碳化合物。C4 植物先由 PEP carboxylase 固定 CO₂形成四碳酸，再於維管束鞘細胞釋放 CO₂，降低光呼吸；CAM 植物則夜間開氣孔固定 CO₂並儲存有機酸，白天關閉氣孔以減少失水。","C4 主要採空間分隔，CAM 主要採時間分隔；兩者可降低高溫、乾燥條件下的光呼吸或水分損失。"]]);
chapters[5].sections.push(...[["細胞週期與檢查點（Cell Cycle and Checkpoints）","細胞週期包含 G₁、S、G₂與 M 期。S 期進行 DNA 複製；G₁/S 檢查點評估細胞大小、營養與 DNA 狀態；G₂/M 檢查點確認複製是否完成及損傷是否修復；紡錘體檢查點則確認染色體是否正確連接紡錘絲。Cyclin 與 cyclin-dependent kinase（CDK）協調週期推進。","DNA 複製發生於 S 期，染色體數目不會因 DNA 複製而立即加倍；每條染色體此時由兩條姐妹染色分體構成。"],["減數分裂如何產生遺傳多樣性（Sources of Genetic Variation）","減數分裂前期 I 的同源染色體聯會與非姐妹染色分體互換，產生重組染色體；中期 I 同源染色體對隨機排列，形成獨立分配。受精時不同配子隨機結合，進一步增加後代基因組合。","互換發生於同源染色體的非姐妹染色分體之間；獨立分配的基礎是不同同源染色體對的排列方向彼此獨立。"]]);
chapters[6].sections.push(...[["遺傳機率與系譜判讀（Genetic Probability and Pedigree Analysis）","單基因遺傳題可先列出親代基因型，再建立配子種類與受精組合。乘法原理適用於彼此獨立事件同時發生；加法原理適用於互斥途徑。系譜判讀需比較不同世代、性別與親子關係，並考慮常染色體顯性、常染色體隱性及性聯遺傳的可能性。","表現型相同不代表基因型相同；在隱性遺傳中，未表現性狀的個體仍可能是帶因者。"],["連鎖、互換與重組率（Linkage and Recombination）","位於同一染色體且距離較近的基因較常一起遺傳，稱為連鎖（linkage）。互換可形成重組型配子；重組率可由重組子數除以總子代數估算，在適當條件下可用百分比近似遺傳圖距（centimorgan）。重組率最高約為 50%，因為獨立分配也會產生約一半重組型。","重組率不是任意兩基因的物理距離直讀值；多次互換可能使實際圖距被低估。"]]);
chapters[10].sections.push(...[["基因工程工具與實驗流程（Tools in Genetic Engineering）","限制酶可辨識特定 DNA 序列並切割，DNA 連接酶可形成磷酸二酯鍵以連接片段。質體常含複製起點、選殖標記與多重選殖位點；將目標片段插入載體後，可導入宿主細胞並篩選含重組載體的細胞。PCR、電泳與定序可分別用於擴增、分離及確認 DNA 片段。","抗生素抗性篩選只能顯示細胞帶有相應抗性標記，不必然證明插入片段方向、序列與功能正確。"],["分子技術的適用範圍與限制（Choosing Molecular Techniques）","PCR／qPCR 用於擴增或定量核酸；RT-PCR 先將 RNA 反轉錄成 cDNA 再擴增；凝膠電泳依片段大小及構形等因素分離核酸；Western blot 偵測特定蛋白質；DNA 定序直接讀取核苷酸排列。不同技術回答的問題不同，應依研究目的選擇。","RT-PCR 的 RT 指 reverse transcription；qPCR 的 q 指 quantitative。若要測量 RNA 表現，需考慮反轉錄與適當內參。"]]);
chapters[12].sections.push(...[["肺通氣與胸腔壓力變化（Pulmonary Ventilation）","吸氣時橫膈膜收縮下降、外肋間肌收縮使胸腔容積增加，胸膜腔壓力更負，肺泡壓短暫低於大氣壓，空氣流入。安靜呼氣多由呼吸肌放鬆及肺與胸壁彈性回縮完成；用力呼氣則可動用內肋間肌與腹肌。","空氣流動由壓力差驅動；胸腔容積增加使肺泡壓下降，並非肺主動把空氣吸進去。"],["血紅素、氧解離曲線與二氧化碳運輸（Hemoglobin and Gas Transport）","氧氣在血液中少部分溶於血漿，多數與血紅素可逆結合。氧解離曲線呈 S 形，反映血紅素的協同性結合；溫度、CO₂、H⁺與 2,3-BPG 增加通常使曲線右移，促進組織釋氧。二氧化碳主要以碳酸氫根形式運輸，部分與血紅素結合或溶於血漿。","Bohr effect 指 CO₂與 H⁺增加降低血紅素對氧的親和力；肺部與組織的氣體交換方向由各氣體分壓梯度決定。"]]);
chapters[13].sections.push(...[["心動週期與心音（Cardiac Cycle and Heart Sounds）","心動週期包含心房收縮、心室收縮與舒張充盈。心室收縮時房室瓣關閉，形成第一心音；心室舒張開始時半月瓣關閉，形成第二心音。瓣膜依兩側壓力差被動開閉，確保血液單向流動。","瓣膜不是由肌肉主動拉開；瓣膜開閉取決於壓力梯度，乳突肌與腱索主要防止房室瓣在收縮時翻入心房。"],["血管阻力、血壓與微循環（Vascular Resistance and Microcirculation）","動脈具有較厚且富彈性的壁，承受較高壓力；小動脈透過平滑肌調節管徑，是周邊阻力的重要來源；微血管壁薄，利於氣體、養分與代謝物交換；靜脈壓力較低，常以瓣膜與骨骼肌幫浦協助回流。血流量受壓力差與阻力共同決定。","血管半徑對阻力影響很大；不能只用血管壁厚薄推論局部血流量。"],["血液成分與止血（Blood Components and Hemostasis）","血漿含水、離子、營養物、荷爾蒙與血漿蛋白；紅血球以血紅素運氧；白血球參與免疫；血小板協助止血。血管受損後，血管收縮、血小板黏附與聚集，接著凝血級聯產生纖維蛋白網，穩定血塊。","血小板不是完整細胞核的白血球；凝血與血小板栓塞是相互協調但不同的止血階段。"]]);
chapters[14].sections.push(...[["負回饋與正回饋（Negative and Positive Feedback）","負回饋（negative feedback）使偏離設定範圍的變化被抵銷，例如體溫升高促進散熱、血糖升高促進胰島素分泌。正回饋（positive feedback）則放大原本的變化，常見於分娩時催產素促進子宮收縮，收縮再促進更多催產素釋放，直到事件結束。","負回饋不是「抑制所有反應」，而是降低偏差；正回饋需要終止條件，否則會持續放大。"],["激素調節與受器專一性（Hormone Specificity and Receptors）","激素只有在具有相應受器的標的細胞中才會產生直接反應。胜肽與兒茶酚胺類激素多與細胞膜受器結合，啟動第二訊使或磷酸化級聯；類固醇與甲狀腺激素可經細胞內受器調節基因表現。受器數量與敏感性也會改變細胞反應。","血液中存在某種激素，不代表所有細胞都會對它反應；需同時考慮受器、訊息路徑及細胞狀態。"]]);
chapters[15].sections.push(...[["腎元與尿液形成（Nephron and Urine Formation）","腎小球過濾形成濾液；近曲小管大量再吸收水、葡萄糖、胺基酸及離子；亨利氏環建立腎髓質滲透梯度；遠曲小管與集合管依激素訊號微調離子及水分再吸收。濾過、再吸收、分泌共同決定最終尿液組成。","尿液不是血液直接被濃縮而成；腎元會選擇性回收有用物質並分泌部分溶質。"],["ADH、醛固酮與水鹽平衡（ADH, Aldosterone and Osmoregulation）","血漿滲透壓上升或有效循環血量下降時，可促進抗利尿激素（ADH）釋放，使集合管水通道蛋白增加，提升水再吸收。醛固酮促進遠端腎元鈉離子再吸收及鉀離子分泌，水可隨鈉的保留而增加。","ADH 主要直接調節水通透性；醛固酮主要調節鈉鉀運輸，兩者作用不同但共同影響血容量與血壓。"]]);
chapters[16].sections.push(...[["動作電位與不應期（Action Potential and Refractory Period）","達到閾值後，電壓閘控 Na⁺通道大量開啟，Na⁺內流造成快速去極化；接著 Na⁺通道失活、K⁺通道開啟，K⁺外流使膜電位再極化，部分神經元會出現過極化。絕對不應期確保同一區域不能立即再產生動作電位，協助訊號單向傳播。","動作電位遵循全有全無原則；刺激強度通常以放電頻率或神經元募集程度編碼，而非單一動作電位振幅。"],["突觸傳遞與神經整合（Synaptic Transmission）","化學突觸中，動作電位抵達突觸前末端使電壓閘控 Ca²⁺通道開啟，Ca²⁺內流促進突觸小泡與膜融合並釋放神經傳遞物。傳遞物與突觸後受器結合，可產生興奮性或抑制性突觸後電位；多個訊號經時間與空間加成後，決定是否達到放電閾值。","神經傳遞物本身不一定永遠是興奮或抑制；作用方向取決於突觸後受器及離子通道反應。"]]);
chapters[17].sections.push(...[["先天免疫與發炎反應（Innate Immunity and Inflammation）","先天免疫可快速辨識病原相關分子模式（PAMPs），包含皮膚與黏膜屏障、吞噬細胞、自然殺手細胞、補體及發炎反應。吞噬細胞利用受器辨識病原後進行吞噬與溶體消化；細胞激素可招募更多免疫細胞至感染部位。","先天免疫反應速度快但辨識範圍較廣；發炎是防禦與修復過程，不等同於病原本身。"],["適應性免疫與免疫記憶（Adaptive Immunity and Immunological Memory）","B 細胞可分化成漿細胞分泌抗體，或形成記憶 B 細胞；輔助型 T 細胞協調免疫反應，細胞毒性 T 細胞可辨識並清除受感染或異常細胞。初次接觸抗原後需經活化與增殖，第二次接觸通常反應更快、更強。","抗體主要結合抗原並協助中和、凝集或促進吞噬；細胞毒性 T 細胞則以細胞媒介方式清除目標細胞。"]]);
chapters[18].sections.push(...[["配子形成與生殖內分泌（Gametogenesis and Reproductive Hormones）","精子生成由精原細胞經有絲分裂、減數分裂與分化形成單套精子；卵子生成則伴隨不均等細胞質分裂，形成大型卵細胞與極體。促性腺激素 FSH 與 LH 由腦下垂體前葉分泌，調節性腺功能；雌激素、黃體素與睪固酮參與生殖週期及第二性徵。","精子生成通常連續進行；人類卵子生成具有長時間停滯階段，排卵時釋出的通常仍是次級卵母細胞。"],["胚胎發育、胚層與細胞分化（Embryonic Development and Germ Layers）","受精卵經卵裂形成桑椹胚與囊胚；原腸胚形成建立外胚層、中胚層與內胚層。外胚層形成表皮與神經系統的重要部分；中胚層形成肌肉、骨骼、循環與泌尿生殖構造；內胚層形成消化與呼吸道上皮等。細胞分化依基因表現網路與細胞間訊號決定。","胚層是胚胎發育的來源分類；不同器官可能由多個胚層共同形成，不能將所有器官簡化為單一胚層來源。"]]);
chapters[21].sections.push(...[["哈溫平衡與族群遺傳（Hardy-Weinberg Equilibrium）","在理想條件下，若族群夠大、隨機交配，且沒有突變、遷移與天擇，等位基因頻率可維持世代穩定。雙等位基因頻率為 p 與 q，p+q=1；基因型頻率符合 p²+2pq+q²=1。偏離平衡可能提示非隨機交配、族群結構、選汰或基因流等因素。","哈溫平衡是比較基準，不是所有自然族群都必須符合的定律；計算前需確認題目假設與基因型頻率定義。"],["演化機制與族群變化（Mechanisms of Evolution）","突變提供新等位基因來源；基因流使族群間等位基因移動；基因漂變是有限族群中的隨機頻率變動；天擇使不同可遺傳表型的繁殖成功率不同；非隨機交配可改變基因型頻率。演化的族群層級表現為世代間等位基因頻率改變。","個體不會因需求而定向演化；天擇不創造突變，而是改變既有可遺傳變異在族群中的比例。"]]);
chapters[22].sections.push(...[["系統分類與親緣推論（Systematics and Phylogenetic Inference）","現代分類重視共同祖先與演化親緣，常以形態特徵、化石及分子序列建立系統發生樹。共享衍徵（shared derived character）可協助辨識支序群（clade）；單系群包含共同祖先及其全部後代。枝長只有在圖例明確表示時間或變化量時才可解讀為相應尺度。","系統樹旋轉分枝不改變親緣關係；兩物種親緣遠近應比較最近共同祖先，而非只看圖上左右位置。"],["三域系統與主要演化創新（Three-Domain System）","生命可分為細菌域（Bacteria）、古菌域（Archaea）與真核域（Eukarya）。細菌與古菌皆為原核生物，但在膜脂、細胞壁與分子機制上有差異；古菌在部分轉錄與轉譯機制上與真核生物較相似。真核生物具有細胞核與膜狀胞器，並包含多樣的單細胞與多細胞類群。","原核生物不等於細菌；古菌也是原核生物，但不屬於細菌域。"]]);
chapters[23].sections.push(...[["族群成長與環境承載量（Population Growth and Carrying Capacity）","在資源充足且限制少的理想條件下，族群可呈指數成長；資源有限時，密度制約因子使成長速率下降，族群可能呈邏輯斯成長並接近環境承載量 K。出生率、死亡率、遷入與遷出共同決定族群大小變化。","承載量會隨環境資源與條件改變，不是永遠固定的數字；族群可能在 K 附近波動。"],["能量流與物質循環（Energy Flow and Nutrient Cycling）","能量由生產者固定後，經消費者與分解者沿食物網傳遞；每個營養階層的能量只有部分轉移至下一層，其餘多用於代謝並以熱散失。碳、氮、磷等元素則在生物與非生物環境間循環。初級生產力可區分總初級生產力 GPP 與淨初級生產力 NPP，NPP=GPP−生產者呼吸作用。","能量在生態系中流動且逐級散失，物質則可循環再利用；能量金字塔必定正立。"]]);
chapters[24].sections.push(...[["實驗設計：對照、重複與隨機化（Experimental Design）","良好實驗需明確定義研究問題、自變因、依變因與控制變因，並設置適當對照組。重複試驗可估計變異並提升結果可靠性；隨機分派可降低組間系統性差異；盲法可減少觀察者或受試者期待造成的偏差。","生物個體差異常很大，單次測量不足以代表整體；對照組與實驗組應盡可能只在欲測試的因素上不同。"],["圖表、統計與證據解讀（Data Analysis and Interpretation）","作圖前需確認變數類型與單位：連續自變數常置於 x 軸，測量結果置於 y 軸；散布圖可檢視相關趨勢，誤差棒可呈現資料變異或估計不確定性，但需註明代表標準差、標準誤或信賴區間。平均數、中位數與變異量應依資料分布選擇。","統計顯著不必然代表生物效應很大或具有實際意義；相關係數也不代表因果關係。"]]);
chapters[1].advancedSections=[{"track":"超修延伸","title":"內共生後的基因轉移與胞器基因組","body":"粒線體與葉綠體的大部分祖先基因已轉移至細胞核，因此胞器仍依賴核基因編碼的蛋白質。胞器蛋白需在細胞質合成後，透過標的序列與轉運複合體送入胞器。這說明內共生並非單純「保留一個細菌」，而是長期共演化與基因組整合。","insight":"胞器 DNA 仍存在，但胞器的大部分蛋白質由核基因編碼。"},{"track":"生物奧林匹亞","title":"胞器遺傳與母系遺傳現象","body":"許多動植物的粒線體基因主要由母方傳遞，因卵細胞提供大量細胞質與胞器；葉綠體遺傳則依物種可能呈母系、父系或雙親遺傳。細胞器基因組可用於追蹤族群歷史，但需留意異質性（heteroplasmy）、瓶頸效應與重組等因素。","insight":"母系遺傳是常見模式，不是所有物種都絕對如此。"}];
chapters[2].advancedSections=[{"track":"超修延伸","title":"膜電位與能斯特方程概念","body":"離子跨膜移動同時受濃度梯度與電位差影響。能斯特電位（Nernst potential）描述單一離子達到電化學平衡時的膜電位；實際靜止膜電位則受多種離子的通透性共同影響，可用 Goldman-Hodgkin-Katz 概念理解。","insight":"濃度差不等於完整的電化學驅動力；帶電粒子還受到膜電位影響。"},{"track":"生物奧林匹亞","title":"離子通透性改變與膜電位預測","body":"若膜對 K⁺通透性增加，膜電位通常會朝 K⁺平衡電位移動；若 Na⁺通透性增加，膜電位則傾向去極化。題目常提供離子濃度、平衡電位或通道開啟條件，要求判斷離子淨流向與膜電位變化。","insight":"先比較膜電位與該離子的平衡電位，再判斷電化學驅動方向。"}];
chapters[3].advancedSections=[{"track":"超修延伸","title":"氧化磷酸化的化學滲透模型","body":"電子傳遞鏈複合體 I、III、IV 將質子由粒線體基質泵入膜間腔，建立質子動力勢（proton-motive force）。ATP 合成酶利用質子回流驅動旋轉催化機制，使 ADP 與無機磷酸形成 ATP。解偶聯蛋白可讓質子梯度以熱散失，降低 ATP 產率。","insight":"電子傳遞、質子梯度與 ATP 合成彼此耦聯；氧是電子鏈末端接受者。"},{"track":"生物奧林匹亞","title":"代謝抑制劑與氧耗量推論","body":"若抑制電子傳遞鏈，NADH 再氧化受阻，氧消耗通常下降；若抑制 ATP 合成酶，質子回流受限，質子梯度升高後也會反過來減慢電子傳遞。解偶聯則可能使氧消耗維持或上升，但 ATP 合成效率下降。","insight":"判斷代謝實驗時，要同時追蹤氧耗、ATP 產量、NADH 狀態與質子梯度。"}];
chapters[4].advancedSections=[{"track":"超修延伸","title":"光呼吸與 Rubisco 的雙重反應","body":"Rubisco 可催化 RuBP 羧化或加氧。高溫、乾旱造成氣孔關閉時，葉片內 CO₂下降、O₂相對提高，Rubisco 加氧反應增加，啟動光呼吸並消耗部分固定碳與能量。C4 與 CAM 的碳濃縮策略可降低此限制。","insight":"光呼吸不是粒線體有氧呼吸；它是與光合作用碳代謝相關的回收途徑。"},{"track":"生物奧林匹亞","title":"光合作用限制因子與補償點","body":"光補償點是光合作用固定 CO₂速率與呼吸釋放 CO₂速率相等時的光強度；超過此點，淨光合速率為正。光強、CO₂濃度與溫度可能依當下條件成為限制因子，光合作用曲線常呈現先上升後趨於飽和的型態。","insight":"圖表題要分辨總光合速率與淨光合速率，並辨識補償點與飽和點。"}];
chapters[6].advancedSections=[{"track":"超修延伸","title":"連鎖基因定位與三點測交","body":"三點測交可利用親代型、單互換型與雙互換型子代頻率，推定三個基因的排列順序及相鄰基因間距。雙互換類型通常最少；將其與親代型比較，可找出中間基因。基因圖距以重組子比例估算，需考慮雙重互換造成的低估。","insight":"先找最少的雙互換類型，再比較它與親代型只改變的中間基因。"},{"track":"生物奧林匹亞","title":"卡方檢定與遺傳比例","body":"當觀察到的子代數量與孟德爾預期比例不完全相同，可用卡方檢定評估偏差是否可能由抽樣誤差造成。χ²=Σ(O−E)²/E；自由度通常依類別數與估計參數數目決定。需先明確寫出虛無假說與預期比例。","insight":"卡方檢定不能證明某模型絕對正確，只能評估資料與預期模型的相容程度。"}];
chapters[7].advancedSections=[{"track":"超修延伸","title":"DNA 複製的校對與端粒問題","body":"DNA 聚合酶通常以 5′→3′方向延長新股，部分聚合酶具有 3′→5′外切酶校對功能。真核線性染色體末端存在複製問題，端粒酶可利用自身 RNA 模板延長端粒，降低重要序列在細胞分裂中逐步流失。","insight":"DNA 聚合酶合成方向固定為 5′→3′；校對方向則常為 3′→5′。"},{"track":"生物奧林匹亞","title":"基因表現資料與突變效應推論","body":"分析突變時需區分 DNA 序列、mRNA 量、蛋白質量與功能表型。啟動子突變可能改變轉錄量；剪接位點突變可能改變外顯子組合；錯義突變則可能改變蛋白質胺基酸與活性。單一層級的資料通常不足以直接推論最終表型。","insight":"建立「基因型→RNA→蛋白質→細胞功能→表型」的證據鏈。"}];
chapters[13].advancedSections=[{"track":"超修延伸","title":"心輸出量與 Frank–Starling 機制","body":"心輸出量等於心率乘以每搏輸出量。靜脈回流增加可提高心室舒張末期容積，使心肌纖維在生理範圍內伸展，進而增加收縮力量與每搏輸出量，稱為 Frank–Starling 機制。","insight":"心輸出量會同時受到心率、前負荷、後負荷與收縮力影響。"},{"track":"生物奧林匹亞","title":"血壓、阻力與血流量的定量關係","body":"血流量可概念化為壓力差除以阻力；血管半徑改變對阻力具有高度影響。若其他條件相近，半徑縮小會使阻力大幅增加。分析血壓資料時，應區分收縮壓、舒張壓、脈壓與平均動脈壓。","insight":"血流量與血壓不是同一概念；阻力與血管半徑會改變兩者關係。"}];
chapters[16].advancedSections=[{"track":"超修延伸","title":"神經訊號的時間與空間加成","body":"突觸後電位為級電位，可隨距離衰減。不同突觸同時輸入可形成空間加成；同一突觸快速連續輸入可形成時間加成。軸丘整合興奮性與抑制性訊號，若膜電位達到閾值便產生動作電位。","insight":"EPSP 與 IPSP 的總和決定是否達閾值，不是單一突觸訊號直接決定。"},{"track":"生物奧林匹亞","title":"神經毒素與突觸傳遞預測","body":"若某物質阻斷電壓閘控 Ca²⁺通道，突觸小泡胞吐通常下降；若抑制乙醯膽鹼酯酶，突觸間隙乙醯膽鹼停留時間延長；若阻斷受器，傳遞物即使存在也難以引發正常突觸後反應。","insight":"先定位干擾發生在合成、釋放、受器結合或清除哪個環節。"}];
chapters[17].advancedSections=[{"track":"超修延伸","title":"MHC 與抗原呈現","body":"主要組織相容性複合體（MHC）分子負責將抗原胜肽呈現給 T 細胞。MHC I 常呈現細胞內來源胜肽，供 CD8⁺細胞毒性 T 細胞辨識；MHC II 常由專業抗原呈現細胞呈現外源性抗原，供 CD4⁺輔助型 T 細胞辨識。","insight":"T 細胞受器辨識的是抗原胜肽與 MHC 形成的複合體，不是游離抗原本身。"},{"track":"生物奧林匹亞","title":"免疫反應實驗與細胞辨識","body":"流式細胞儀可利用標記抗體分析細胞表面標誌；ELISA 可檢測特定抗原或抗體；免疫印跡可偵測特定蛋白。解讀免疫實驗時，需判斷訊號代表細胞數量、抗體結合、蛋白表現或功能反應。","insight":"實驗訊號強弱不一定直接等於免疫保護力，需看測量指標與對照組。"}];
chapters[21].advancedSections=[{"track":"超修延伸","title":"選汰模式與族群基因頻率","body":"穩定化選汰偏好中間表型，降低極端表型頻率；方向性選汰使某一端表型較有利；分裂性選汰則可能同時偏好兩端表型。這些選汰模式會改變表型分布，並在具有遺傳基礎時影響等位基因頻率。","insight":"天擇作用於表型差異，但族群演化的遺傳結果需透過可遺傳變異累積。"},{"track":"生物奧林匹亞","title":"哈溫平衡的反推與族群比較","body":"若族群符合哈溫平衡且隱性表現型頻率為 q²，可先求 q，再由 p=1−q 得到顯性等位基因頻率，最後計算 p²、2pq 與 q²。比較兩族群時，需確認是否為同一基因座、相同表現型判定及可比較的抽樣條件。","insight":"只有在隱性表現型完全由隱性純合基因型造成等前提成立時，才能直接以表現型頻率當作 q²。"}];
chapters[23].advancedSections=[{"track":"超修延伸","title":"食物網穩定性與營養階層效應","body":"食物網由多條食物鏈交織而成，物種間的直接與間接作用可能影響群集結構。移除關鍵種可能造成營養階層連鎖效應（trophic cascade），使多個營養階層的族群密度發生連動變化。","insight":"生態系反應不一定只沿單一食物鏈傳遞，需考慮多重交互作用。"},{"track":"生物奧林匹亞","title":"生態資料與族群模型判讀","body":"族群時間序列可用來比較成長率、週期波動與環境承載量；標放再捕法可估計族群大小，但假設標記不影響存活、族群近似封閉且個體有相近再捕機率。若假設不成立，估計可能偏差。","insight":"使用模型前先檢查假設；模型結果是依假設得到的估計，不是直接觀察到的真實總數。"}];
chapters[0].advancedSections=[{"track":"生物奧林匹亞","title":"研究問題中的變因與因果推論","body":"觀察性研究通常無法完全控制混淆變因，因此可先建立因果圖或提出替代解釋，再以控制實驗、自然實驗或縱向資料提高推論可信度。生物資料常有個體差異，需區分生物重複與技術重複，避免把同一樣本的多次測量當成獨立個體。","insight":"樣本數不是只看測量次數；獨立生物樣本才是推論族群差異的重要基礎。"},{"track":"超修延伸","title":"生物分子的酸鹼性與緩衝系統","body":"蛋白質與核酸含有可接受或釋放質子的官能基，因此其電荷狀態會隨 pH 改變。緩衝液由弱酸／共軛鹼或弱鹼／共軛酸組成，可在有限範圍內抵抗 pH 變化。生物體液的緩衝能力與磷酸鹽、碳酸氫鹽及蛋白質系統有關。","insight":"緩衝液不是讓 pH 永遠不變，而是在加入少量酸或鹼時降低 pH 變化幅度。"}];
chapters[5].advancedSections=[{"track":"超修延伸","title":"減數分裂不分離與染色體數異常","body":"若同源染色體在減數分裂 I 未分離，或姐妹染色分體在減數分裂 II 未分離，會形成染色體數目異常的配子。受精後可能產生非整倍體（aneuploidy）。判讀時需分辨錯誤發生於第一次或第二次分裂，以及配子中染色體數目。","insight":"減數分裂 I 不分離會使該次分裂後兩個細胞都異常；減數分裂 II 不分離則通常產生兩個正常與兩個異常配子。"},{"track":"生物奧林匹亞","title":"連鎖分析與三點測交","body":"三點測交可利用三個連鎖基因的子代類別，推定基因排列順序與兩段重組率。數量最多的兩類通常是親代型，數量最少的兩類常是雙重互換型；比較親代型與雙重互換型可找出位於中間的基因。重組率需分段計算，並留意雙重互換可能被單一區段的重組率低估。","insight":"先找親代型與雙重互換型，再判斷中間基因；不要直接把所有重組子代都當成同一區段。"}];
chapters[8].advancedSections=[{"track":"生物奧林匹亞","title":"植物生殖的倍數體推理","body":"被子植物生活史涉及孢子體、孢子、配子體、配子、合子與胚乳等不同階段。若題目提供細胞核數目或染色體套數，可沿「減數分裂減半、有絲分裂維持、受精相加」逐步推導；中央細胞核的融合方式也會影響胚乳倍數。","insight":"先標記每一步的 n 值，再追蹤細胞核融合，避免把細胞數與染色體套數混淆。"},{"track":"超修延伸","title":"被子植物雙重受精與胚乳發育","body":"花粉管將兩個精細胞送入胚囊後，一個精細胞與卵細胞融合形成二倍體合子；另一個與中央細胞中的兩個極核融合，通常形成三倍體胚乳。胚珠發育為種子，子房發育為果實。胚乳的倍數與核融合方式有關，不應將胚乳誤認為雌配子體。","insight":"追蹤 n 值時要分開記錄卵、極核、精細胞與融合後的細胞核。"}];
chapters[9].advancedSections=[{"track":"超修延伸","title":"基因調控網路與細胞命運","body":"細胞命運常由轉錄因子組合、訊號傳遞與染色質狀態共同決定。轉錄因子可形成正回饋或互相抑制的調控網路，使細胞在不同發育條件下穩定維持特定基因表現狀態。","insight":"細胞分化不是單一基因開關，而是多層級調控網路的結果。"},{"track":"生物奧林匹亞","title":"基因組印記與 X 染色體失活","body":"基因組印記（genomic imprinting）使部分基因的表現依親本來源而異，常涉及 DNA 甲基化與染色質狀態；X 染色體失活則讓具兩條 X 染色體的雌性哺乳類細胞通常將其中一條大範圍沉默，形成鑲嵌式表現。這些現象顯示等位基因序列相同也可能因表觀遺傳標記而有不同表現。","insight":"基因組印記看親本來源；X 失活看細胞內哪一條 X 被沉默，兩者不是同一機制。"}];
chapters[10].advancedSections=[{"track":"生物奧林匹亞","title":"分子診斷與實驗對照設計","body":"分子診斷可使用 PCR、qPCR、定序或特定探針辨識目標序列。實驗需包含陽性對照、陰性對照與適當內參；若樣本含抑制物或核酸品質不佳，可能造成偽陰性。解讀結果時應區分「未偵測到訊號」與「目標確實不存在」。","insight":"陰性結果也可能來自技術失敗；對照組能協助判斷檢測流程是否有效。"},{"track":"超修延伸","title":"CRISPR 編輯結果的驗證與脫靶效應","body":"CRISPR-Cas 系統的 guide RNA 導引核酸酶辨識目標序列，但相似序列可能造成脫靶切割。基因編輯後需以定序確認目標位點的插入、缺失或替換，並評估可能的脫靶位點；若要確認功能影響，還需結合 RNA、蛋白質或表型分析。","insight":"看到目標 DNA 被切割，不等於已證明目標基因功能改變；序列與表型都需要驗證。"}];
chapters[11].advancedSections=[{"track":"超修延伸","title":"消化道吸收的膜運輸整合","body":"小腸上皮細胞利用頂端膜與基底外側膜不同的運輸蛋白，建立方向性吸收。SGLT1 依賴 Na⁺梯度攝取葡萄糖，Na⁺/K⁺-ATPase 維持梯度；單醣經 GLUT 輸出至組織液。脂質則透過微膠粒接近刷狀緣，長鏈脂質在細胞內重新酯化並包裝成乳糜微粒。","insight":"跨上皮運輸需要兩側膜蛋白分工，不是單一轉運蛋白完成整段吸收。"},{"track":"生物奧林匹亞","title":"腸道吸收的跨膜電化學整合","body":"腸上皮細胞的頂端膜與基底外側膜具有不同轉運蛋白，形成方向性吸收。葡萄糖與半乳糖可由 SGLT1 和 Na⁺共同進入細胞；Na⁺/K⁺-ATPase 維持低細胞內 Na⁺；葡萄糖再經 GLUT2 輸出。長鏈脂質則依賴微膠粒、細胞內再酯化與乳糜微粒形成。","insight":"要追蹤完整吸收路徑，必須分清頂端膜、基底外側膜、微血管與乳糜管。"}];
chapters[12].advancedSections=[{"track":"生物奧林匹亞","title":"氣體交換與分壓梯度資料題","body":"氣體交換效率受分壓差、交換面積、膜厚度與通氣／灌流匹配影響。若肺泡通氣增加但血流不足，或血流增加但通氣不足，交換效率都可能下降。比較不同情境時，需同時追蹤肺泡氣體分壓與血液氣體分壓。","insight":"擴散方向看分壓差；交換效率還需考慮面積、厚度與通氣灌流匹配。"},{"track":"超修延伸","title":"氧解離曲線與 Haldane 效應","body":"血紅素氧解離曲線呈 S 形，反映氧與血紅素的協同性結合。溫度、CO₂、H⁺及 2,3-BPG 增加通常使曲線右移，有利組織釋氧；Haldane 效應則描述血紅素氧合狀態會影響 CO₂ 與 H⁺的攜帶能力，去氧血紅素較能攜帶 CO₂。","insight":"Bohr effect 是 CO₂／H⁺對氧結合的影響；Haldane effect 是氧合狀態對 CO₂運輸的影響。"}];
chapters[14].advancedSections=[{"track":"超修延伸","title":"激素軸的階層調節與負回饋","body":"下視丘與腦下垂體可形成多層級內分泌軸。標的腺體分泌的末端激素常回饋抑制下視丘釋放激素與腦下垂體促激素；此負回饋可穩定末端激素濃度。若某一層級功能下降，需沿軸線判斷上游促激素可能升高或降低。","insight":"判讀內分泌疾病時，應比較促激素與末端激素的方向，而不是只看單一數值。"},{"track":"生物奧林匹亞","title":"內分泌軸的定位診斷","body":"下視丘—腦下垂體—標的腺體構成階層式調節軸。若標的腺體功能不足，末端激素下降，負回饋減弱通常使促激素上升；若問題位於腦下垂體，促激素與末端激素可能同時偏低。解題時應比較上游與下游激素的組合，而非單獨判讀某一數值。","insight":"末端激素低、促激素高常提示原發性標的腺體功能不足；兩者皆低則需考慮中樞原因。"}];
chapters[15].advancedSections=[{"track":"生物奧林匹亞","title":"腎臟濃縮尿液的逆流倍增","body":"亨利氏環降支對水通透性較高，升支主動或被動運送溶質但對水通透性低，形成髓質滲透梯度；直小血管以逆流交換協助維持梯度。ADH 增加集合管水通透性，使水沿梯度回收，尿液因而濃縮。","insight":"逆流倍增建立梯度，逆流交換維持梯度；兩者功能不同。"},{"track":"超修延伸","title":"腎小球濾過與腎血流自我調節","body":"腎小球濾過率受腎小球毛細血管靜水壓、鮑氏囊壓與血漿膠體滲透壓共同影響。入球小動脈與出球小動脈阻力變化可改變腎血流及腎小球壓力；肌源性反應與管球回饋協助在一定範圍內穩定腎血流與濾過率。","insight":"腎血流量與 GFR 相關但不完全相同；判斷時需同時考慮入球與出球小動脈阻力。"}];
chapters[18].advancedSections=[{"track":"超修延伸","title":"胚胎誘導與發育訊號","body":"胚胎細胞可透過旁分泌訊號、細胞接觸與形態素濃度梯度影響鄰近細胞命運。誘導作用使一群細胞改變另一群細胞的基因表現；細胞對訊號的反應取決於受器、發育時期與既有轉錄因子。","insight":"相同訊號在不同發育區域可能造成不同命運，因細胞狀態與訊號背景不同。"},{"track":"生物奧林匹亞","title":"胚胎誘導、形態素與胚層命運","body":"原腸胚形成後，外胚層、中胚層與內胚層在不同訊號環境下啟動不同基因表現。形態素（morphogen）濃度梯度可使細胞依所接收的訊號強度形成不同命運；胚胎誘導則由一群細胞透過訊號影響另一群細胞的分化方向。","insight":"胚層是胚胎細胞來源分類，不是成熟器官的空間排列；器官常由多個胚層共同形成。"}];
chapters[19].advancedSections=[{"track":"生物奧林匹亞","title":"蒸散拉力與木質部水柱","body":"葉片蒸散使葉肉細胞水勢下降，水分沿水勢梯度由木質部補充；水分子間的內聚力與對木質部壁的附著力維持連續水柱。若木質部發生氣穴化，導水效率會下降；植物可透過新生木質部或其他水路補償。","insight":"木質部水分上升主要依蒸散拉力與內聚張力，不是根壓單獨推升整棵樹。"},{"track":"超修延伸","title":"植物水勢與水分運輸推理","body":"水勢（water potential）可概念性拆分為溶質勢與壓力勢；水會沿水勢較高到較低的方向移動。蒸散使葉片水勢下降，形成木質部水柱張力；氣孔開閉同時調節 CO₂進入與水分散失。若土壤鹽度升高，根部吸水可能受阻，即使土壤仍含有水分。","insight":"判斷水分方向要比較水勢，不可只看水量或溶質濃度其中一項。"}];
chapters[20].advancedSections=[{"track":"超修延伸","title":"光敏素與開花訊號整合","body":"光敏素在 Pr 與 Pfr 兩型間轉換，參與紅光／遠紅光感知與晝夜訊號整合。葉片感知光週期後可誘導開花相關訊號，經韌皮部傳至莖頂分生組織；植物也會整合溫度、年齡與內源生理狀態。","insight":"短日植物常是長夜植物；判讀光週期實驗要特別留意暗期是否被光中斷。"},{"track":"生物奧林匹亞","title":"光敏素訊號與晝夜節律整合","body":"光敏素可在 Pr 與 Pfr 之間轉換，並與植物內部晝夜節律共同調控光週期反應。植物對夜長的感知可影響開花訊號，葉片形成的 florigen 訊號可經韌皮部傳至莖頂分生組織。不同物種對臨界日長與暗期中斷的反應不同。","insight":"光週期反應常取決於連續暗期；短暫紅光中斷暗期可能改變短日植物的開花反應。"}];
chapters[22].advancedSections=[{"track":"生物奧林匹亞","title":"分子系統樹與序列差異","body":"分子系統學可比較同源 DNA 或蛋白質序列，估計共同祖先關係。序列差異需考慮替換速率、同形性、基因重複與水平基因轉移；不同基因建立的樹可能不完全一致，因此常需多基因與多種證據整合。","insight":"序列相似度高通常支持親緣較近，但需確認比較的是同源序列而非功能相似的非同源序列。"},{"track":"超修延伸","title":"物種概念與生殖隔離","body":"生物學種概念以自然族群間能否互相交配並產生可育後代為核心，但對化石、無性生殖或頻繁雜交的生物不一定適用。生殖隔離可分為合子前隔離與合子後隔離；地理隔離可能促進族群分化，但並非所有物種形成都必須經歷地理隔離。","insight":"物種概念有適用範圍；生殖隔離是物種形成的重要機制，不等同於地理隔離。"}];
chapters[24].advancedSections=[{"track":"超修延伸","title":"實驗統計：信賴區間與效應量","body":"統計檢定的 p 值反映在虛無假說成立時，觀察到目前或更極端資料的機率，不是虛無假說為真的機率。信賴區間提供估計值的不確定性範圍；效應量描述差異或關聯的大小。大樣本可能使很小的差異達統計顯著，因此需同時報告效應量與生物意義。","insight":"p 值、信賴區間與效應量回答不同問題，不能互相取代。"},{"track":"生物奧林匹亞","title":"實驗資料的統計推論與效應量","body":"分析實驗資料時需先辨認實驗單位、樣本數、資料分布與變異來源。p 值是在虛無假說成立時觀察到目前或更極端資料的機率；信賴區間呈現估計的不確定性，效應量則描述差異大小。統計顯著不保證生物效應大，也不代表假說為真的機率。","insight":"先看研究設計與實驗單位，再看統計結果；不要只憑 p 值下生物學結論。"}];
chapters[0].sections.push(["酸鹼值、緩衝液與生物分子官能基（pH, Buffers and Functional Groups）","羧基可釋放 H⁺而呈酸性，胺基可接受 H⁺而呈鹼性；磷酸基常帶負電並參與能量轉移與核酸骨架。緩衝液由弱酸及其共軛鹼組成，可在有限範圍內吸收或釋放 H⁺，減少 pH 劇烈變化。細胞內酵素與蛋白質對 pH 敏感，因此體液與細胞環境需維持適當酸鹼值。","緩衝液不是讓 pH 完全不變，而是降低加入少量酸或鹼時的變化幅度。"]);
chapters[1].sections.push(["細胞骨架與細胞連結（Cytoskeleton and Cell Junctions）","微絲（actin filaments）參與細胞形狀、收縮與胞質分裂；微管（microtubules）構成紡錘體、纖毛與鞭毛骨架；中間絲提供機械強度。動物細胞可透過緊密連結形成屏障、橋粒抵抗拉力、間隙連結傳遞小分子與離子。","細胞骨架不是固定支架，而是可動態重組的蛋白質網絡。"]);
chapters[2].sections.push(["胞吞、胞吐與大分子運輸（Endocytosis and Exocytosis）","細胞可利用胞吞作用（endocytosis）將細胞外物質包入囊泡，包括吞噬作用、胞飲作用與受器媒介胞吞；胞吐作用（exocytosis）則使囊泡與細胞膜融合，將分泌物送至細胞外，也可補充膜蛋白與脂質。","胞吞與胞吐需要膜形變與細胞能量；它們不同於小分子經通道或載體的跨膜運輸。"]);
chapters[3].sections.push(["ATP、氧化還原與代謝耦聯（ATP, Redox and Metabolic Coupling）","ATP 水解可釋放自由能，藉由磷酸基轉移或構形改變驅動不利反應。細胞代謝常將放能反應與需能反應耦聯；NAD⁺／NADH 與 FAD／FADH₂則在氧化還原反應中攜帶高能電子。","ATP 不是長期儲能的主要形式，而是細胞即時能量轉換的重要媒介。"]);
chapters[4].sections.push(["光合色素、作用光譜與限制因子（Photosynthetic Pigments and Action Spectrum）","葉綠素 a 是反應中心的重要色素，葉綠素 b 與類胡蘿蔔素可擴大吸收光譜並提供光保護。作用光譜顯示不同波長對光合作用速率的影響；光強、CO₂濃度與溫度都可能成為限制因子，增加非限制因子不一定能持續提高速率。","吸收光譜描述色素吸收哪些波長；作用光譜描述不同波長對光合作用效果，兩者相關但不相同。"]);
chapters[5].sections.push(["有絲分裂與減數分裂的功能比較（Mitosis versus Meiosis）","有絲分裂通常維持染色體套數，產生遺傳組成相近的子細胞，參與生長、修補與無性生殖。減數分裂包含兩次核分裂但一次 DNA 複製，使染色體套數減半並透過互換與獨立分配增加遺傳變異。","減數分裂 I 分離同源染色體，減數分裂 II 分離姐妹染色分體；兩者不可混淆。"]);
chapters[6].sections.push(["非孟德爾遺傳與性聯性狀（Non-Mendelian and Sex-Linked Inheritance）","不完全顯性中，異型合子表現介於兩種純合型之間；共顯性中，兩種等位基因產物可同時表現，例如 ABO 血型的 IA 與 IB。X 聯隱性性狀在男性較容易表現，因男性通常只有一個 X 染色體上的該基因座。","顯性不代表常見或較有利；性聯遺傳的系譜需同時考慮性別與親代傳遞方向。"]);
chapters[10].sections.push(["重組 DNA 的確認與表現（Verification and Expression of Recombinant DNA）","取得疑似重組菌落後，可用菌落 PCR、限制酶切分析或 DNA 定序確認插入片段的存在、大小、方向與序列。若目標是表現蛋白質，還需考慮啟動子、閱讀框、宿主細胞翻譯系統與蛋白質摺疊。","「成功轉形」只表示 DNA 進入細胞，不代表目標基因已正確插入或成功表現。"]);
chapters[12].sections.push(["呼吸中樞與化學感受調節（Neural and Chemical Control of Breathing）","延腦與橋腦的神經網絡協調呼吸節律；中樞化學感受器主要感受腦脊髓液中因 CO₂擴散與水合形成的 H⁺變化，周邊化學感受器可感受動脈血 O₂、CO₂與 pH。血中 CO₂上升通常會提高通氣量。","正常情況下 CO₂／H⁺變化是呼吸調節的重要刺激；低氧刺激在特定條件下更顯著。"]);
chapters[13].sections.push(["ABO、Rh 血型與輸血相容性（ABO and Rh Blood Groups）","ABO 血型由紅血球表面抗原與血漿抗體決定：A 型有 A 抗原與抗 B 抗體；B 型相反；AB 型具有兩種抗原；O 型缺乏 A、B 抗原。Rh 系統則需考慮 D 抗原。輸血前需進行血型判定與交叉配血，避免抗原抗體反應造成凝集與溶血。","紅血球輸血相容性與血漿輸注相容性方向不同；臨床輸血不能只依簡化的萬用捐血者口訣。"]);
chapters[14].sections.push(["甲狀腺激素與鈣離子恆定（Thyroid Hormones and Calcium Homeostasis）","甲狀腺激素可提高多種組織代謝活性並參與生長發育；降鈣素由甲狀腺 C 細胞分泌，可在血鈣升高時抑制破骨細胞作用。副甲狀腺素（PTH）則在血鈣下降時促進骨骼、腎臟及維生素 D 活化相關反應，提高血鈣。","甲狀腺激素與降鈣素是不同激素；血鈣調節還涉及腎臟與腸道，不只靠骨骼。"]);
chapters[15].sections.push(["腎臟血流與濾過調節（Renal Blood Flow and Filtration）","腎小球濾過率（GFR）受腎小球毛細血管壓、血漿膠體滲透壓及鮑氏囊壓力影響。入球與出球小動脈管徑改變可調整腎小球壓力；腎臟也透過自動調節及腎素—血管張力素—醛固酮系統維持血流與濾過。","濾過率變化不等同於尿量等比例變化，因為後續再吸收與分泌也會改變最終尿液。"]);
chapters[16].sections.push(["感覺受器與訊號轉導（Sensory Receptors and Transduction）","感覺受器將光、聲音、壓力、溫度或化學刺激轉換成電訊號，稱為感覺轉導（sensory transduction）。受器電位通常是級電位，刺激強度可影響受器電位幅度與傳入神經放電頻率。不同受器具有不同適應速度與刺激專一性。","受器電位與動作電位不同；受器電位是級電位，動作電位則具有全有全無特性。"]);
chapters[17].sections.push(["疫苗、免疫記憶與群體保護（Vaccination and Immune Memory）","疫苗提供抗原或抗原資訊，使免疫系統在不必經歷相同疾病風險的情況下建立免疫記憶。再次接觸抗原時，記憶 B 與 T 細胞可加速反應。群體保護程度受疫苗效果、接種率、病原傳播力與族群接觸網絡影響。","疫苗可降低感染、重症或傳播風險，但效果依疫苗種類與病原特性而異，並非所有疫苗都能完全阻止感染。"]);
chapters[18].sections.push(["月經週期與荷爾蒙變化（Menstrual Cycle and Hormonal Regulation）","卵巢週期包含濾泡期、排卵與黃體期；FSH 促進濾泡發育，雌激素逐漸升高並在特定條件下引發 LH 高峰，促成排卵。排卵後黃體分泌黃體素與雌激素，使子宮內膜維持適合著床的狀態；若未懷孕，黃體退化使激素下降並引發月經。","LH 高峰是排卵的重要觸發訊號；雌激素在不同濃度與週期階段可產生不同回饋效果。"]);
chapters[21].sections.push(["物種形成與生殖隔離（Speciation and Reproductive Isolation）","物種形成常需基因流降低或中斷，使族群逐漸累積遺傳差異。合子前隔離包含棲地、時間、行為、機械與配子隔離；合子後隔離則可能造成雜交後代存活率或生殖力下降。異域物種形成常由地理隔離開始；同域物種形成則可能透過多倍體或生態分化發生。","地理隔離可促進分化，但不是物種形成的唯一途徑；生殖隔離是重要的判斷依據。"]);
chapters[22].sections.push(["同源構造、同功構造與演化證據（Homology, Analogy and Evidence）","同源構造源自共同祖先，可能因適應不同功能而呈現不同形態；同功構造則是不同演化來源形成相似功能，常與趨同演化有關。化石、胚胎發育、比較解剖、分子序列與生物地理分布可共同支持演化推論。","相似功能不一定代表親緣接近；判斷同源需比較發育來源與基本構造。"]);
chapters[24].sections.push(["研究結論與可重現性（Inference and Reproducibility）","可重現研究需清楚記錄樣本來源、操作流程、測量方式、排除標準與分析方法。研究結論應與資料支持程度相符，區分觀察結果、統計推論與機制假說。重複研究若得到相近結果，可增加結論可信度；若不一致，應檢查樣本、方法與環境差異。","不要把單次實驗的結果寫成普遍定律；結論需指出限制與可能的替代解釋。"]);
chapters[0].sections.push(...[["生命系統的組成與尺度（Levels of Biological Organization）","生物研究需在不同尺度間切換：分子與大分子決定細胞內反應，胞器將反應分區，細胞整合訊息與能量，組織與器官分工，個體再與族群及環境互動。由下而上的結構關係不代表高層次現象都能單靠單一分子解釋；例如恆定性、意識或生態穩定性都涉及多個組成部分的交互作用。分析題目時先辨認研究尺度，再確認變因與可觀察指標。","先確認題目討論的是分子、細胞、個體、族群還是生態系，避免把不同尺度的因果關係混在一起。"],["水、生物分子與結構功能（Water and Biological Macromolecules）","水的極性與氫鍵使其具有高比熱、溶解離子及極性分子的能力，並參與水解與縮合反應。醣類常用於快速供能與結構支持；脂質可儲能、構成膜並參與訊息傳遞；蛋白質的胺基酸序列影響摺疊與功能；核酸則儲存、傳遞或執行遺傳資訊。比較大分子時應連結單體、鍵結、三維結構與功能，而不是只背誦名稱。","結構決定功能是核心原則；蛋白質變性通常改變構形，不等於肽鍵必然全部斷裂。"],["科學證據、模型與實驗推論（Evidence and Experimental Reasoning）","科學模型是依據現有證據建立、可修正的解釋工具，不等同於真實系統本身。良好實驗需界定操作型定義、控制混淆變因、設置適當對照並進行足夠重複。觀察到相關性不能直接證明因果；若要支持因果推論，需排除替代解釋並考慮時間順序、操弄與機制證據。圖表判讀時應先讀座標、單位、樣本數與誤差，再評估結論是否超出資料支持範圍。","結論的強度不能超過證據的強度；區分觀察、推論、假說與已被多種證據支持的理論。"]]);
chapters[1].sections.push(...[["原核與真核細胞的組織比較（Prokaryotic and Eukaryotic Cells）","原核細胞通常沒有由核膜包圍的細胞核，DNA 位於擬核區，常見環狀染色體與質體；真核細胞具有細胞核及多種膜性胞器。兩者都具有細胞膜、細胞質、DNA 與核糖體。細菌細胞壁主要含肽聚糖，植物細胞壁主要含纖維素，真菌細胞壁主要含幾丁質。比較時要區分細胞壁材料、細胞核、有無膜性胞器及核糖體大小等特徵。","原核細胞不是沒有細胞內部組織，而是缺少典型膜性胞器與核膜包圍的細胞核。"],["胞器分工與內膜系統（Organelle Coordination）","分泌蛋白通常由粗糙內質網上的核糖體合成，進入內質網後摺疊及初步修飾，再由囊泡送至高基氏體進一步加工、分類與包裝，最後送往細胞膜、溶體或細胞外。粒線體主要參與有氧呼吸，葉綠體進行光合作用，溶體負責胞內消化，過氧化體參與特定氧化反應。胞器功能需放在物質流動與細胞整體需求中理解。","核糖體不是膜性胞器；蛋白質的去向常由訊號序列及囊泡運輸辨識決定。"],["顯微觀察與細胞證據（Microscopy and Cell Evidence）","光學顯微鏡可觀察細胞形態、細胞核及部分大型胞器；電子顯微鏡可解析更細微的超微構造，但樣本通常需固定及處理。放大倍率是目鏡與物鏡倍率的乘積，解析度則決定兩個相近點能否被分辨，兩者並不相同。觀察影像時要留意比例尺、切面方向、染色方式及樣本是否經過人工處理，避免將二維切片直接當成完整立體結構。","放大得更大不代表解析度更高；判讀顯微影像必須先確認比例尺與觀察方法。"]]);
chapters[2].sections.push(...[["跨膜運輸的能量與方向（Transport Energetics）","物質跨膜移動可依是否順著電化學梯度、是否需要能量及是否依賴膜蛋白分類。簡單擴散不需膜蛋白；促進性擴散使用通道或載體但仍順梯度；主動運輸則可逆梯度移動。初級主動運輸直接利用 ATP，次級主動運輸利用另一種離子梯度所儲存的能量。判斷運輸方向時，對離子必須同時考慮濃度差與膜電位。","有膜蛋白參與不代表一定是主動運輸；促進性擴散仍是被動運輸。"],["滲透、張力與水勢的定量概念（Tonicity and Water Potential）","水的淨移動由水勢差決定，水勢可概念性拆分為溶質勢與壓力勢。高溶質濃度通常使溶質勢降低；植物細胞吸水後膨壓增加，可抵銷部分水勢差。動物細胞缺乏細胞壁，在低張環境可能膨脹，在高張環境可能失水皺縮；植物細胞則可能形成膨壓或發生質壁分離。張力描述溶液對細胞體積的影響，不能只看總溶質濃度而忽略溶質能否穿膜。","等張是細胞體積大致穩定，不代表溶質完全停止移動；需區分淨移動與分子持續運動。"],["膜運輸實驗與曲線判讀（Transport Experiments）","若運輸速率隨濃度差近似線性增加，可能符合簡單擴散；若速率逐漸飽和，可能涉及有限數量的載體或通道。溫度、膜表面積、膜厚度、分子大小、脂溶性與抑制劑都可能改變通透速率。實驗需固定膜面積與溫度，並使用適當對照，才能判斷變化是否由特定運輸蛋白造成。","飽和曲線可提示載體參與，但單一曲線形狀通常不足以證明特定蛋白身分。"]]);
chapters[3].sections.push(...[["酵素動力學與反應條件（Enzyme Kinetics）","酵素與受質形成暫時性酵素—受質複合體，降低反應活化能。當受質濃度提高，反應速率通常先增加，之後因活性位逐漸被占據而接近最大速率。米氏常數 Km 可在特定模型下表示反應速率達 Vmax 一半時的受質濃度，但不能在所有情況下直接等同於結合親和力。溫度、pH、抑制劑及酵素濃度都會影響反應曲線。","酵素不改變反應平衡位置或整體自由能變化；高溫造成的活性下降可能與蛋白質構形改變有關。"],["細胞呼吸的物質與能量收支（Respiration Accounting）","糖解作用在細胞質將葡萄糖轉為丙酮酸，產生少量 ATP 與 NADH；真核細胞的丙酮酸氧化與檸檬酸循環主要在粒線體基質進行，產生 CO₂、NADH 與 FADH₂。電子傳遞鏈位於粒線體內膜，利用電子能量建立質子梯度，ATP 合成酶再利用質子回流合成 ATP。不同教材的 ATP 總量估算可能因穿梭系統及耦聯效率假設而不同。","不要把 ATP 全部歸因於糖解作用；有氧呼吸的大部分 ATP 來自氧化磷酸化。"],["發酵與有氧呼吸的比較（Fermentation versus Aerobic Respiration）","發酵在缺氧或特定代謝條件下再生 NAD⁺，使糖解作用得以持續。乳酸發酵將丙酮酸還原為乳酸；酒精發酵先釋放 CO₂形成乙醛，再將乙醛還原為乙醇。發酵本身不額外產生 ATP，葡萄糖的淨 ATP 主要來自糖解作用。有氧呼吸則透過電子傳遞鏈及氧作為最終電子接受者，大幅提高能量擷取效率。","發酵不是「沒有任何氧化還原反應」；其關鍵是再生 NAD⁺，不是直接製造大量 ATP。"]]);
chapters[4].sections.push(...[["光反應的電子流與能量耦聯（Light Reactions）","光系統 II 吸收光能後使電子進入電子傳遞鏈，水分解補充電子並釋出氧氣。電子傳遞促使類囊體腔累積質子，形成跨膜電化學梯度；光系統 I 再次激發電子，最終使 NADP⁺還原為 NADPH。ATP 合成酶利用質子回流合成 ATP。光反應的產物 ATP 與 NADPH 供碳反應使用，兩階段在功能上耦聯。","光合作用釋出的氧主要來自水的光解，不是二氧化碳；光反應需光，碳反應不代表只能在黑暗進行。"],["碳固定、糖生成與碳流（Carbon Fixation）","卡爾文循環可分為碳固定、還原及 RuBP 再生。Rubisco 催化 CO₂與 RuBP 結合形成不穩定中間物，隨後產生 3-PGA；ATP 與 NADPH 提供能量及還原力，形成 G3P。部分 G3P 可用於合成醣類及其他有機分子，其餘用於再生 RuBP。分析碳收支時需分清固定碳原子數、ATP 消耗與 NADPH 消耗。","卡爾文循環的直接淨產物是可供合成有機物的 G3P，不是直接產生一整個葡萄糖分子。"],["C3、C4、CAM 與環境限制（Carbon-Concentrating Strategies）","C3 植物直接由 Rubisco 固定 CO₂；高溫或乾旱導致氣孔關閉時，葉片內 CO₂下降，光呼吸可能增加。C4 植物先在葉肉細胞以 PEP carboxylase 固定碳，再於維管束鞘細胞釋放 CO₂，形成空間分隔；CAM 植物夜間開氣孔固定 CO₂，白天釋放 CO₂供碳反應使用，形成時間分隔。各策略在水分、溫度及能量成本間取得不同平衡。","C4 主要採空間分隔，CAM 主要採時間分隔；不能把兩者都簡化成「效率一定較高」。"]]);
chapters[5].sections.push(...[["染色體數目、DNA 含量與細胞週期（Chromosome Number and DNA Content）","細胞週期包含 G₁、S、G₂與 M 期。S 期 DNA 複製後，每條染色體由兩條姐妹染色分體構成，但著絲點尚未分離時染色體數目通常不因此加倍。減數分裂前 DNA 也先複製一次，接著連續進行兩次分裂，形成單套細胞。分析倍數題時，必須分別追蹤染色體數、染色分體數與 DNA 分子數。","DNA 含量加倍不等於染色體數立即加倍；作答前先說明採用哪一種計數方式。"],["有絲分裂與減數分裂的功能比較（Mitosis and Meiosis）","有絲分裂通常產生兩個遺傳組成相近、染色體套數維持的子細胞，支援生長、修補及部分生物的無性生殖。減數分裂包含同源染色體配對、互換及第一次分裂時的同源染色體分離，第二次分裂再分離姐妹染色分體，最終形成單套細胞。互換與獨立分配增加配子遺傳變異。","減數分裂 I 分離同源染色體，減數分裂 II 分離姐妹染色分體；兩者不可顛倒。"],["細胞週期檢查點與失控分裂（Cell-Cycle Regulation）","G₁/S 檢查點評估細胞是否適合複製 DNA；G₂/M 檢查點確認 DNA 複製與修復狀態；紡錘體檢查點確認染色體是否正確連接紡錘絲。Cyclin 與 CDK 調節週期推進，抑癌基因及 DNA 修復路徑可在損傷時暫停週期。若調控失常，細胞可能累積突變並增加異常增殖風險。","癌症不是單一「細胞分裂太快」造成；需理解細胞週期調控、DNA 損傷與細胞死亡等多層機制。"]]);
chapters[6].sections.push(...[["單因子與雙因子遺傳推理（Mendelian Crosses）","單因子雜交可用等位基因符號表示親代基因型，再列出配子及合子組合。雙因子雜交需先判斷基因是否位於不同染色體或可近似獨立分配；若符合獨立分配，雙雜合個體可形成四種機率相等的配子。機率法可將獨立事件的機率相乘，互斥事件則相加。解題時應先列出假設，再推導比例。","3:1 或 9:3:3:1 是特定遺傳假設下的預期比例，不是所有題目的固定答案。"],["非孟德爾遺傳與性聯性狀（Non-Mendelian Inheritance）","不完全顯性中，異型合子表現中間型；共顯性中，兩種等位基因產物都可表現。多等位基因表示族群中存在三種以上等位基因，但單一二倍體個體通常只帶兩個。性聯基因位於性染色體，表現比例會受性別與染色體組成影響；多基因性狀則由多個基因及環境共同影響。","顯性不代表常見、較有利或表現較強；顯性只描述異型合子中的表現關係。"],["連鎖、重組與系譜判讀（Linkage and Pedigree Analysis）","同一染色體上相近的基因較容易一起遺傳，稱為連鎖；減數分裂時同源染色體互換可形成重組配子。重組率可用重組子數除以總子代數估算，常用於推定基因相對距離，但短距離外的多次互換可能造成低估。系譜分析需逐代檢查性別分布、父子傳遞、跳代情形及親代基因型可能性。","重組率通常不超過 50%；系譜判讀應比較多種遺傳模式，不要只憑單一個體下結論。"]]);
chapters[7].sections.push(...[["DNA 複製的方向與校對（DNA Replication）","DNA 複製以既有股作為模板，DNA 聚合酶沿模板讀取並以 5′→3′方向延長新股。前導股可連續合成，落後股則形成岡崎片段，之後由 DNA 連接酶連接。解旋酶分開雙股，引子酶提供起始端，部分聚合酶具有校對功能以降低錯誤率。真核線性染色體末端的複製問題與端粒、端粒酶有關。","新 DNA 股的合成方向固定為 5′→3′；前導股與落後股差異來自模板方向。"],["轉錄、RNA 加工與轉譯（From Gene to Protein）","轉錄時 RNA 聚合酶依 DNA 模板股合成互補 RNA，RNA 序列與編碼股大致相同，但以 U 取代 T。真核前驅 mRNA 經 5′加帽、3′加尾及剪接後輸出細胞質；核糖體讀取 mRNA 密碼子，tRNA 以反密碼子配對並攜帶胺基酸，依序形成多肽。轉譯起始、延長與終止各有不同分子機制。","轉錄使用 DNA 模板股，轉譯讀取 mRNA；密碼子位於 mRNA，反密碼子位於 tRNA。"],["突變、修復與表現後果（Mutation and Consequences）","突變可分為替換、插入及缺失；若發生在編碼區，可能造成沉默、錯義、無義或移碼突變。突變是否改變表型取決於位置、密碼子、蛋白質功能區域、基因冗餘及環境。DNA 修復系統可辨識部分錯配、損傷或異常結構，但並非所有損傷都能被完全修復。分析突變題應沿 DNA、RNA、胺基酸序列及蛋白質功能逐層推論。","突變不一定有害，也不一定改變蛋白質；需追蹤序列變化是否影響功能。"]]);
chapters[8].sections.push(...[["被子植物生活史與倍數追蹤（Angiosperm Life Cycle）","被子植物的孢子體為主要可見世代，花藥中的小孢子母細胞與胚珠中的大孢子母細胞經減數分裂形成單套孢子。孢子經有絲分裂發育成高度縮小的雄、雌配子體；花粉粒屬雄配子體，胚囊屬雌配子體。追蹤生活史時應逐步標記細胞來源、分裂方式與染色體套數，並分清孢子、配子及合子。","減數分裂形成孢子；配子體再以有絲分裂形成配子，孢子與配子不是同一種細胞。"],["授粉、雙重受精與種子形成（Pollination and Seed Formation）","花粉落在相容柱頭後萌發形成花粉管，將兩個精細胞送入胚珠。一個精細胞與卵細胞融合形成二倍體合子，另一個通常與中央細胞的兩個極核融合形成三倍體胚乳。合子發育成胚，胚珠發育成種子，子房通常發育成果實。分析構造題時要把花粉、花粉管、胚囊、胚、胚乳及果實分開定位。","授粉是花粉到達柱頭；受精是配子核融合，兩者在時間與生物學意義上不同。"],["植物繁殖策略與傳粉生態（Plant Reproductive Strategies）","風媒植物常產生較多且容易飄散的花粉；動物傳粉植物可能以花色、氣味、花蜜及花部形態吸引傳粉者。自花授粉可提高在傳粉者不足時成功繁殖的機會，但可能降低遺傳多樣性；異花授粉促進不同個體間基因交流。營養繁殖可快速形成基因型相近的後代，但面對環境改變時族群反應可能較一致。","傳粉方式是多種性狀與環境交互作用的結果，不能僅依花色或花形推定。"]]);
chapters[9].sections.push(...[["原核操縱組的整合調控（Operon Logic）","乳糖操縱組同時整合乳糖與葡萄糖訊號：乳糖存在時，異乳糖降低抑制蛋白對操縱區的結合；葡萄糖低時，cAMP 上升並促進 CAP 結合，增強轉錄。色胺酸操縱組則在色胺酸充足時由色胺酸協助抑制蛋白結合 DNA，降低合成路徑基因的表現。判讀操縱組題目時應分別確認誘導物、抑制蛋白與正向調控因子狀態。","lac operon 與 trp operon 的調控邏輯不同；要分清誘導型與可抑制型系統。"],["真核染色質與表觀遺傳調控（Chromatin and Epigenetics）","核小體由 DNA 繞在組蛋白八聚體周圍形成，染色質重塑可改變核小體位置及 DNA 可近性。組蛋白乙醯化常與較開放的染色質及轉錄活化相關；組蛋白甲基化的效果則取決於修飾位置。DNA 甲基化常與特定基因沉默相關，但需考慮細胞類型與基因區域。表觀遺傳狀態可在細胞分裂中部分維持，也可能受發育訊號與環境影響。","表觀遺傳改變不等於 DNA 序列改變；不能把所有組蛋白甲基化都判定為抑制。"],["基因調控網路與實驗證據（Regulatory Networks and Evidence）","細胞命運通常由多個轉錄因子、訊號傳遞路徑及染色質狀態共同決定。正回饋可穩定某種表現狀態，互相抑制可協助形成不同細胞命運。RT-qPCR 可估計特定 RNA 相對量，RNA-seq 可比較整體轉錄體，Western blot 可檢測蛋白質，reporter assay 可評估調控序列活性。不同技術測量層級不同，不能把 RNA 變化直接等同蛋白質功能變化。","建立 DNA 調控序列、RNA、蛋白質與細胞表型的證據鏈，避免跨層級過度推論。"]]);
chapters[10].sections.push(...[["PCR、電泳與 DNA 片段判讀（PCR and Gel Electrophoresis）","PCR 透過變性、引子黏合及延伸反覆擴增特定 DNA 區段；引子決定目標區域，退火溫度及引子專一性會影響產物。凝膠電泳利用分子在電場中的移動差異分離片段，DNA 通常由負極往正極移動，較短片段在相同條件下移動較遠。判讀條帶需搭配 DNA ladder、陰性對照及陽性對照。","PCR 擴增的是引子界定的區段；單一條帶不代表樣本中只有一種 DNA 分子。"],["重組 DNA 與基因表現系統（Recombinant DNA）","限制酶可辨識特定 DNA 序列並切割，DNA 連接酶可形成磷酸二酯鍵，將插入片段與載體連接。質體載體通常含複製起點、選殖標記及多重選殖位點；轉形後需透過抗生素選殖、菌落 PCR、限制酶分析或定序確認插入片段。若要表現蛋白質，還需考慮啟動子、宿主細胞、密碼子使用及蛋白質摺疊。","成功取得抗藥性菌落不等於目標基因一定正確插入，更不等於蛋白質已成功表現。"],["基因編輯、診斷與生物倫理（Genome Editing and Bioethics）","CRISPR-Cas 系統利用導引 RNA 協助 Cas 蛋白辨識目標序列，切割後由細胞修復機制產生插入、缺失或在提供模板時進行特定序列改變。評估基因編輯需檢查目標位點、非目標效應、嵌合現象及表型結果。分子診斷也需評估靈敏度、專一性、偽陽性與偽陰性。生物科技的應用應同時考慮安全、公平、隱私及生態影響。","基因編輯的預期改變不保證每個細胞都一致；技術可行性與倫理正當性是不同層次的問題。"]]);
chapters[11].sections.push(...[["消化道各區段的功能分工（Digestive Tract Functions）","口腔進行機械性研磨並由唾液澱粉酶開始分解澱粉；胃以攪拌、酸性環境及胃蛋白酶參與蛋白質消化；小腸接受膽汁與胰液，是大部分化學性消化及吸收發生的場所；大腸主要回收水分與電解質並形成糞便。消化道各區段的上皮、腺體、肌層與黏膜結構，均與其功能相配合。","膽汁可乳化脂質，但不是消化酵素；主要化學分解由酵素完成。"],["消化酵素、酸鹼環境與吸收（Enzymes and Absorption）","澱粉酶分解澱粉，蛋白酶將蛋白質分解為較小胜肽及胺基酸，脂肪酶分解三酸甘油酯。胃酸可協助蛋白質變性並提供胃蛋白酶適合的酸性環境；胰液中的碳酸氫根有助中和進入十二指腸的酸性食糜。葡萄糖與胺基酸主要進入小腸絨毛微血管，長鏈脂肪酸組成乳糜微粒後多經乳糜管進入淋巴。","消化是大分子分解，吸收是物質穿過上皮進入體內循環；兩者不可混為一談。"],["肝臟、胰臟與消化調節（Liver, Pancreas and Regulation）","肝臟製造膽汁並參與營養代謝、解毒及血糖調節；膽囊儲存並濃縮膽汁。胰臟外分泌部釋放消化酵素及碳酸氫根，內分泌部則分泌胰島素與升糖素。胃泌素可促進胃分泌與活動，促胰液素促進胰液碳酸氫根分泌，膽囊收縮素促進胰酵素分泌及膽囊收縮。","胰臟同時具有外分泌與內分泌功能；膽汁由肝臟製造，不是由膽囊製造。"]]);
chapters[12].sections.push(...[["肺通氣與胸腔壓力（Ventilation Mechanics）","吸氣時橫膈收縮下降、外肋間肌協助抬升肋骨，胸腔容積增加使肺泡壓短暫低於大氣壓，空氣流入肺部；安靜呼氣多由彈性回縮完成。通氣量需區分潮氣容積、呼吸頻率、分鐘通氣量及肺泡通氣量；解剖死腔中的空氣不直接參與氣體交換。","空氣流動由壓力差驅動；胸腔容積變化會先改變肺泡壓，再造成氣流。"],["氣體交換與分壓梯度（Gas Exchange and Partial Pressure）","氧氣與二氧化碳依分壓梯度在肺泡、血液及組織間擴散。肺泡與微血管壁薄、表面積大且血流充足，有助維持交換效率。氧由肺泡進入血液，二氧化碳則由血液進入肺泡；組織端的方向相反。擴散效率會受到膜厚度、表面積、分壓差及血流或通氣匹配程度影響。","氣體交換是擴散，不是主動運輸；氧氣與二氧化碳的淨移動方向由各自分壓差決定。"],["血紅素、氧解離曲線與呼吸調節（Hemoglobin and Regulation）","血紅素可可逆結合氧氣，氧解離曲線呈 S 形，反映協同結合。溫度升高、二氧化碳增加、pH 下降及部分代謝條件會使曲線右移，促進組織卸氧；左移則代表血紅素對氧親和力提高。延腦呼吸中樞整合化學感受器等訊息，調整呼吸深度與頻率，二氧化碳及腦脊髓液 pH 是重要調節訊號。","血氧飽和度不等於血液總含氧量；解讀氧解離曲線需同時看分壓與血紅素結合狀態。"]]);
chapters[13].sections.push(...[["心臟傳導、心動週期與心音（Cardiac Cycle）","竇房結通常是正常心律起搏點，電訊號經心房傳導至房室結，再經房室束、左右束支及浦肯野纖維傳至心室。心動週期包含心房收縮、心室收縮與舒張；瓣膜開閉由兩側壓力差決定。第一心音主要與房室瓣關閉相關，第二心音主要與半月瓣關閉相關。心電圖記錄電活動，不直接等同心肌收縮力量。","瓣膜不是由神經直接拉開；壓力差決定瓣膜開閉，電活動則協調收縮時序。"],["血管阻力、血壓與血流（Vascular Resistance）","動脈將血液由心臟送出，微動脈是重要阻力調節部位，微血管負責物質交換，靜脈則將血液送回心臟並具有較大的容量功能。血流量取決於壓力差與血管阻力；血管半徑稍微改變即可大幅影響阻力。血壓測量需區分收縮壓、舒張壓及脈壓，並考慮心輸出量、血容量與周邊阻力。","血壓不是血流量；血管半徑、血液黏滯度及血管長度都會影響阻力。"],["血液成分、凝血與循環整合（Blood and Hemostasis）","紅血球以血紅素運送氧，白血球參與免疫防禦，血小板及凝血因子協助止血。血管受損後，血小板黏附與聚集形成初步栓塞，凝血級聯促使纖維蛋白形成網狀結構穩定血塊。血漿運送營養、代謝物、激素及蛋白質。分析循環題時，需將心臟泵送、血管阻力、血液攜氧與組織需求整合。","血小板栓塞與纖維蛋白凝塊是止血不同階段；紅血球不是主要的凝血細胞。"]]);
chapters[14].sections.push(...[["激素作用與訊息傳遞（Hormone Signaling）","內分泌細胞將激素釋放至血液，只有具有相應受器的標的細胞會產生特定反應。胜肽及兒茶酚胺類激素通常與細胞膜受器結合，透過第二訊息傳遞；類固醇及甲狀腺激素可影響細胞內受器與基因表現。激素作用取決於分泌量、受器數量、訊號路徑及負回饋，不只取決於血中濃度。","激素隨血液循環不代表所有細胞都會有相同反應；受器分布決定標的細胞。"],["血糖與鈣離子恆定（Glucose and Calcium Homeostasis）","血糖升高時，胰島素促進部分組織攝取葡萄糖並促進肝醣及脂質合成；血糖降低時，升糖素促進肝臟肝醣分解及糖質新生。血鈣下降可促使副甲狀腺素增加，促進骨、腎臟及腸道相關調節，使血鈣回升；降鈣素在部分脊椎動物中參與血鈣調節。這些機制都屬多器官協同的負回饋。","胰島素與升糖素不是彼此完全獨立的開關；肝臟是血糖恆定的重要調節器官。"],["體溫調節與回饋迴路（Thermoregulation and Feedback）","體溫調節中樞整合皮膚及核心溫度訊息，透過血管舒縮、出汗、顫抖及行為反應調節熱量交換。負回饋會使偏離設定範圍的變化受到抵銷；正回饋則放大初始變化，通常需由特定事件終止。分析恆定機制時應指出感受器、控制中心、效應器及反應結果，並區分調節目標與實際反應。","負回饋不是「負面」反應，而是降低偏差；正回饋也不是恆定性的主要維持方式。"]]);
chapters[15].sections.push(...[["腎元各區段與尿液形成（Nephron Function）","腎絲球過濾使水及小分子進入鮑氏囊，血球與大部分血漿蛋白通常留在血液中。近曲小管大量再吸收水、葡萄糖、胺基酸及離子；亨利氏環建立腎髓質滲透梯度；遠曲小管及集尿管依激素與身體狀態調整離子及水分。尿液形成由過濾、再吸收與分泌共同決定，不是單純把血液中的廢物濾出。","尿液中的物質不只來自過濾，也可能經腎小管分泌；再吸收則把有用物質送回血液。"],["ADH、醛固酮與水鹽平衡（Hormonal Osmoregulation）","血漿滲透壓升高或血容量下降時，抗利尿激素 ADH 可促使集尿管增加水通透性，使水再吸收增加、尿量減少。醛固酮主要促進遠端腎小管及集尿管鈉離子再吸收，並促進鉀離子分泌；水常隨鈉離子及滲透梯度調整。腎臟也透過腎素—血管張力素—醛固酮系統參與血壓及血容量調節。","ADH 主要調節水通透性；醛固酮主要調節鈉與鉀的運輸，兩者不可混為一談。"],["腎功能資料與清除率概念（Renal Physiology Data）","腎絲球過濾率反映單位時間內由腎絲球過濾進入腎小管的血漿量。若某物質可自由過濾且不被再吸收或分泌，其排出速率可用來估計過濾功能；實際臨床指標需考慮物質生成、代謝及測量限制。解讀尿液資料時，應比較尿量、滲透濃度、離子及代謝物，並連結水分攝取、激素及腎小管運輸。","尿中濃度改變不一定代表排出總量同方向改變；要同時考慮尿量與濃度。"]]);
chapters[16].sections.push(...[["動作電位與離子通道（Action Potential）","神經元靜止膜電位來自離子濃度梯度、膜對不同離子的通透性及鈉鉀幫浦維持的梯度。達到閾值後，電壓閘控鈉通道開啟造成去極化，隨後鈉通道失活、鉀通道開啟使膜電位再極化，部分情況出現過極化。動作電位具有全有全無特性，強刺激通常以放電頻率或神經元招募數量編碼。","動作電位振幅通常不隨刺激強度線性增加；刺激強度可反映在頻率與招募程度。"],["突觸傳遞與訊號整合（Synaptic Transmission）","化學突觸中，動作電位抵達突觸前端會促使電壓閘控鈣通道開啟，鈣離子流入後促進囊泡釋放神經傳遞物質。傳遞物質與突觸後受器結合，形成興奮性或抑制性突觸後電位。軸丘整合來自多個突觸的時間與空間加成，若達閾值便產生新的動作電位。","神經傳遞物質本身不一定是興奮性；作用方向取決於受器與離子通道反應。"],["感覺受器、反射與神經路徑（Sensory Systems and Reflexes）","感覺受器將光、壓力、溫度、化學物質或組織損傷等刺激轉換為電訊號。不同受器具有不同適刺激與適應特性；感覺訊息沿傳入神經進入中樞，經整合後由傳出神經控制效應器。反射弧可包含受器、感覺神經元、中樞整合、運動神經元及效應器，部分反射可在脊髓層級快速完成。","反射不等於完全沒有大腦參與；反射路徑可先快速產生反應，再由大腦進一步感知。"]]);
chapters[17].sections.push(...[["先天免疫的屏障與細胞反應（Innate Immunity）","先天免疫包含皮膚、黏膜、化學屏障、吞噬細胞、自然殺手細胞、補體及發炎反應。吞噬細胞可透過模式辨識受器辨認病原相關分子，吞入並分解病原體；發炎反應促進血流及免疫細胞移動。補體可協助調理作用、發炎及部分病原裂解。先天免疫反應較快速，但辨識方式不像適應性免疫那樣高度專一。","發炎是防禦反應，不等於感染本身；紅、腫、熱、痛來自多種局部反應共同作用。"],["B 細胞、T 細胞與抗體反應（Adaptive Immunity）","B 細胞可在適當活化訊號下分化為漿細胞，分泌能專一結合抗原的抗體；部分 B 細胞形成記憶細胞。輔助型 T 細胞協調免疫反應，細胞毒性 T 細胞可辨識並清除部分受感染或異常細胞。抗原呈現細胞將抗原片段與 MHC 分子呈現給 T 細胞，連結先天與適應性免疫。","抗體主要由漿細胞分泌；T 細胞受器與抗體的結構、位置及功能不同。"],["疫苗、免疫記憶與免疫資料判讀（Vaccination and Immune Memory）","疫苗透過安全方式呈現抗原或其遺傳資訊，使免疫系統建立特定反應與記憶細胞。再次接觸相同或相關抗原時，記憶細胞可使反應更快或更強。評估疫苗資料時需分辨相對風險降低、絕對風險降低、感染、重症及傳播等不同終點，也需考慮樣本數、追蹤時間與族群差異。","免疫記憶具有抗原特異性；疫苗效果應依研究終點及資料條件解讀，不能只看單一百分比。"]]);
chapters[18].sections.push(...[["生殖策略與遺傳變異（Reproductive Strategies）","無性生殖通常可快速產生遺傳組成相近的後代，適合環境穩定或需要快速擴增的情境；有性生殖透過減數分裂、互換、獨立分配及受精增加基因組合多樣性。繁殖策略會受到資源、死亡風險、親代照顧成本、交配機會及環境變動影響。比較不同策略時應評估短期繁殖成功與長期族群適應，而非簡單判定哪一種較優。","有性生殖增加基因組合變異，但不保證每個後代都更適應環境。"],["人類生殖週期與激素調節（Human Reproductive Regulation）","下視丘分泌 GnRH，促使腦下垂體前葉分泌 FSH 與 LH；卵巢濾泡發育及雌激素變化參與子宮內膜週期調節，LH 高峰通常與排卵相關。黃體形成後分泌黃體素及雌激素，支持子宮內膜；若未懷孕，激素濃度下降，子宮內膜週期進入下一輪。男性生殖系統則由 FSH、LH、睪固酮及支持細胞共同調節精子生成。","月經週期不是單一激素控制；需同時追蹤下視丘、腦下垂體、性腺與目標組織。"],["胚胎發育與細胞分化（Embryonic Development）","受精後合子經卵裂形成多細胞胚胎，接著經細胞移動與形態形成建立胚層及身體軸。細胞分化由基因選擇性表現、細胞間訊號與局部環境共同調控；不同細胞雖保有大致相同基因組，仍可形成不同結構與功能。發育過程中的訊號濃度、時間及細胞位置都可能影響命運決定。","細胞分化通常不是因為細胞逐漸失去大部分基因，而是基因表現組合不同。"]]);
chapters[19].sections.push(...[["植物組織、器官與初生生長（Plant Tissues）","植物分生組織提供持續分裂的細胞；表皮組織負責保護及控制氣體交換；基本組織參與光合作用、儲存與支撐；維管組織由木質部及韌皮部構成。根尖與莖頂分生組織促進初生生長，形成長度增加；部分植物的側生分生組織促進次生生長，使莖與根增粗。","木質部與韌皮部的功能不同；植物生長不只靠成熟細胞變大，也依賴分生組織細胞分裂與分化。"],["木質部水分運輸與蒸散拉力（Xylem Transport）","水分由土壤進入根毛後，可經質外體、共質體或跨膜路徑移動至木質部。葉片蒸散使木質部水柱產生張力，水分子間的內聚力及與導管壁的附著力協助維持連續水柱。氣孔開度影響蒸散速率，也會影響 CO₂進入葉片的程度。乾旱、氣穴及導管栓塞可能限制水分運輸。","蒸散拉力是水分上升的重要機制；根壓可能有貢獻，但通常不足以單獨解釋高大植物的水分運輸。"],["韌皮部源匯運輸與氣孔調節（Phloem and Stomata）","韌皮部以壓力流模型解釋有機養分由源端流向匯端：源端裝載蔗糖使滲透勢下降，水由木質部進入篩管並提高膨壓；匯端卸載糖分後，水勢及壓力改變，形成壓力梯度。氣孔由保衛細胞調節，光照、CO₂、ABA 及水分狀態都可能影響開閉。","韌皮部運輸方向由源與匯的關係決定，不是所有有機物都固定向下運輸。"]]);
chapters[20].sections.push(...[["植物激素與生長反應（Plant Hormones）","生長素可參與細胞伸長、頂芽優勢及向性；吉貝素促進莖伸長、種子萌發及部分開花反應；細胞分裂素促進細胞分裂並影響衰老；離層酸常參與乾旱反應及氣孔關閉；乙烯參與果實成熟、器官脫落及逆境反應。激素效果取決於濃度、組織、發育階段及其他訊號交互作用。","同一激素在不同組織或濃度下可能產生不同結果；不要把植物激素當成單一功能的開關。"],["向性、感應與訊號整合（Tropisms and Plant Responses）","向光性與向地性涉及刺激感受、訊號分布改變及生長差異。莖部生長素分布不均可造成背光側細胞伸長較多，使莖朝光源彎曲；根對生長素的反應與莖不同，較高濃度可能抑制伸長。植物也能透過氣孔、葉片角度、開花時間及防禦化學物質回應環境。","向性是生長方向與刺激方向有關，不等同植物主動移動整個身體。"],["光週期、春化與開花（Flowering Signals）","植物開花可受日照長短、夜間連續時間、溫度及發育成熟度共同調節。短日植物通常需要較長且連續的黑暗期，長日植物則在夜長低於特定臨界值時較容易開花；部分植物需經低溫春化後才具備開花能力。葉片可感受光週期訊號，並透過成花訊號傳遞至莖頂分生組織。","光週期反應常由夜長而非單純白天長度決定；短日植物不代表只在短暫白天才開花。"]]);
chapters[21].sections.push(...[["族群遺傳與哈溫平衡（Population Genetics）","哈溫平衡模型在隨機交配、族群極大、無突變、無遷移及無天擇等假設下，描述等位基因頻率與基因型頻率的關係。雙等位基因時 p+q=1，預期基因型頻率為 p²、2pq、q²。若觀察值偏離預期，可能與非隨機交配、族群結構、選擇、突變或遷移有關，也可能來自抽樣誤差。","哈溫平衡是比較族群資料的模型，不是所有自然族群都必須符合的定律。"],["天擇、漂變、基因流與突變（Evolutionary Mechanisms）","天擇使具有可遺傳差異的個體在繁殖成功上不同；遺傳漂變是有限族群中的隨機頻率變化，創始者效應及瓶頸效應都是例子。基因流由個體或配子遷移造成族群間等位基因交換；突變提供新的遺傳變異來源。不同機制可同時作用，演化結果取決於族群大小、環境及基因流程度。","個體不會因為需要而定向演化；演化描述族群跨世代的遺傳組成變化。"],["適應、物種形成與演化證據（Adaptation and Speciation）","適應是經世代累積、提高特定環境下繁殖成功的可遺傳特徵。地理隔離、行為差異、時間隔離及生殖構造差異可能降低族群間基因交流，促進物種形成。化石、同源構造、胚胎發育、分子序列及生物地理分布可提供不同層次的演化證據。解讀演化樹時，節點代表共同祖先，分支順序比圖面左右位置更重要。","演化樹不代表現存物種由彼此直接演變而來；共同祖先是分支關係的核心。"]]);
chapters[22].sections.push(...[["分類系統、命名與系統發生（Taxonomy and Phylogeny）","現代分類強調共同祖先與演化關係，分類階層常包含域、界、門、綱、目、科、屬、種。雙名法以屬名與種小名組成；學名需依規範書寫。系統發生樹依共同衍徵及多種證據推定分支關係，單系群包含共同祖先及其全部後代。分類可能隨新化石、分子資料及分析方法更新。","外觀相似不一定代表親緣最近；判讀系統發生應看共同衍徵與分支節點。"],["三域與主要生物類群（Three Domains and Major Groups）","生命可概分為細菌域、古菌域及真核生物域。細菌與古菌皆為原核生物，但在膜脂、細胞壁及分子機制上存在重要差異；真核生物包含多樣的原生生物、真菌、植物與動物等類群。真菌具有吸收式異營特徵及幾丁質細胞壁；植物多具有葉綠體及纖維素細胞壁；動物通常以攝食方式取得養分。","原核生物不等於細菌；古菌與細菌是不同的演化支系。"],["演化創新與生物多樣性（Evolutionary Innovations）","真核細胞、內共生、維管組織、種子、花、羊膜卵及不同型態的骨骼或附肢，都是理解生物多樣性的重要演化創新。比較類群時需辨認同源構造、同功構造及次生退化；相似功能可能由趨同演化形成。生物多樣性包含遺傳、物種及生態系多樣性，保育評估需同時考慮族群趨勢、棲地連結及生態功能。","同功構造可因相似選擇壓力獨立演化；功能相似不能單獨證明共同祖先。"]]);
chapters[23].sections.push(...[["族群成長與環境容納量（Population Growth）","族群數量變化由出生、死亡、遷入及遷出共同決定。資源充足且限制較少時可近似指數成長；資源有限時，族群成長可能逐漸受環境容納量限制，呈現邏輯斯成長。密度制約因子如競爭、疾病及捕食會隨密度改變；非密度制約因子如極端天氣可在不同密度下造成影響。","環境容納量不是永遠固定的數字；資源、氣候及棲地改變都可能使其變動。"],["群集交互作用與生態網（Community Interactions）","物種間交互作用包括競爭、捕食、寄生、互利共生及片利共生。競爭可能造成資源分化或競爭排除；捕食與植食可改變族群數量及群集結構；關鍵種的影響可能遠大於其數量比例。食物網比單一食物鏈更能呈現生態系中的多重能量路徑與間接效應。","同一物種間的關係會依環境及生命階段改變；不要把所有互動都簡化成固定正負關係。"],["能量流、物質循環與人為影響（Energy and Biogeochemical Cycles）","能量進入生態系主要來自光合作用或化學合成，沿營養階層傳遞時部分能量以熱散失，因此能量流具有方向性；碳、氮、磷及水等物質則在生物與非生物環境間循環。生產力可分為總初級生產力與淨初級生產力；營養階層能量轉移效率受攝食、同化及代謝損失影響。人為活動可能改變碳循環、優養化及生物多樣性。","能量不會像物質一樣循環回到生產者；能量流動與物質循環是不同概念。"]]);
chapters[24].sections.push(...[["實驗設計、變因與控制（Experimental Design）","研究問題需轉化為可操作及可測量的假說。自變因是研究者操弄的因素，依變因是測量結果，控制變因需盡可能維持一致；對照組提供比較基準。隨機分派可降低系統性分配偏差，盲法可降低觀察者或受試者期待造成的影響。重複試驗、足夠樣本數及預先規劃分析方式，有助提升推論可靠度。","重複測量同一樣本與增加獨立樣本不是完全相同；需辨認實驗單位及偽重複問題。"],["統計、誤差與圖表判讀（Statistics and Data Interpretation）","平均數容易受極端值影響，中位數較能代表偏態資料的中心；標準差描述資料分散程度，標準誤描述樣本平均數估計的不確定性。誤差棒可能代表標準差、標準誤或信賴區間，必須查看圖說。相關係數描述線性關聯，不足以證明因果；統計顯著也不必然代表生物效應大或具實際意義。","看到誤差棒重疊或不重疊不能直接代替正式統計檢定；先確認誤差棒定義與研究設計。"],["研究品質、可重現性與科學溝通（Reproducibility and Scientific Communication）","研究報告需清楚記錄樣本來源、操作流程、材料、測量方式、排除標準及分析方法，使其他研究者能評估並嘗試重現。結果應呈現支持與不支持假說的證據，避免只挑選符合預期的資料。研究限制需說明樣本代表性、測量誤差、混淆因子及外推範圍。圖表標題、座標單位、樣本數與統計方法應完整，讓讀者能獨立判讀。","可重現性不代表每次數值完全相同；重點是方法透明、結果在合理誤差範圍內可被再次檢驗。"]]);
chapters[0].sections.push(...[["實驗結果的變異與重複性（Variation and Replication）","生物資料常具有個體差異與測量誤差，因此單次觀察通常不足以支持普遍結論。技術重複可檢查測量流程穩定性，生物重複則反映不同個體或獨立樣本間的自然變異。樣本數增加通常能提高估計精確度，但不能修正系統性偏差；若樣本選取不具代表性，即使數量很大仍可能導致錯誤外推。","增加樣本數不等於自動消除偏差；先確認抽樣方式與實驗單位。"]]);
chapters[1].sections.push(...[["細胞骨架、連結與細胞運動（Cytoskeleton and Cell Junctions）","微絲、微管及中間絲共同構成細胞骨架，分別參與細胞形狀、收縮、胞器運輸、纖毛鞭毛運動及機械支撐。動物細胞可透過緊密連結、橋粒及間隙連結形成組織屏障、機械連結與細胞間通訊；植物細胞則可透過胞間連絲交換部分物質及訊息。","細胞骨架不是固定不動的支架；其組裝與拆解會隨細胞活動快速調整。"]]);
chapters[2].sections.push(...[["膜電位與離子通道的選擇性（Membrane Potential and Ion Channels）","帶電離子跨膜移動同時受到濃度梯度與電位差影響。離子通道具有選擇性，可依電壓、配體或機械刺激開啟；離子通透性改變會使膜電位朝該離子的平衡電位移動。鈉鉀幫浦維持長期離子梯度，但短時間膜電位變化主要由離子通道通透性改變造成。","鈉鉀幫浦維持離子梯度，離子通道則決定特定時刻的快速離子流。"]]);
chapters[3].sections.push(...[["氧化還原、電子載體與 ATP 產生（Redox and ATP Synthesis）","細胞呼吸將電子由有機分子轉移至 NAD⁺及 FAD，形成 NADH 與 FADH₂；電子再經電子傳遞鏈逐步傳遞，釋出的能量用來建立質子動力勢。ATP 合成酶利用質子電化學梯度促進 ADP 與無機磷酸結合。若電子傳遞受阻，NADH 再氧化會受限，可能連帶影響檸檬酸循環及糖解作用的代謝平衡。","氧化是失去電子、還原是得到電子；電子載體把分解反應與 ATP 合成耦聯。"]]);
chapters[4].sections.push(...[["光呼吸與光合作用限制因子（Photorespiration and Limiting Factors）","Rubisco 具有羧化與加氧活性。當葉片內 CO₂相對不足、O₂比例較高時，加氧反應增加並啟動光呼吸，造成部分已固定碳及能量損失。光合作用速率會受光強度、CO₂濃度、溫度、水分及營養狀態共同限制；改變單一因子時，其他因子可能成為新的限制因素。","分析光合作用曲線時，要區分限制因子、光補償點、光飽和點及淨光合速率。"]]);
chapters[5].sections.push(...[["染色體不分離與遺傳變異（Nondisjunction）","若同源染色體在減數分裂 I 未正常分離，或姐妹染色分體在減數分裂 II 未正常分離，可能形成染色體數目異常的配子。受精後可產生非整倍體個體。分析染色體圖或配子題時，應先判斷錯誤發生在哪一次分裂，再推導各配子的染色體組成；互換及獨立分配則是正常增加遺傳變異的機制。","減數分裂 I 不分離影響同源染色體分配；減數分裂 II 不分離影響姐妹染色分體分配。"]]);
chapters[6].sections.push(...[["遺傳比例的統計檢驗（Chi-Square Analysis）","卡方適合度檢定可比較觀察子代數與遺傳模型預期數量的差異。先依虛無假說計算各類別預期值，再計算各類別的觀察值與預期值差異平方除以預期值，最後加總。自由度通常與類別數及估計參數數目有關。檢定結果表示資料與模型的相容程度，不代表模型被絕對證明或否定。","卡方檢定要使用數量而非直接使用百分比；預期值太小時需注意方法假設。"]]);
chapters[8].sections.push(...[["花粉萌發、花粉管導引與不親和性（Pollen Tube Guidance）","花粉落在相容柱頭後吸水萌發，花粉管沿花柱組織生長，受到雌蕊組織訊號及胚珠附近化學訊號導引。花粉管將兩個精細胞送入胚囊完成雙重受精。部分植物具有自交不親和機制，可辨識並抑制自身花粉，促進異花授粉及維持遺傳多樣性。","花粉管是雄配子體延伸形成的構造；精細胞由花粉管運送，不是花粉管本身。"]]);
chapters[10].sections.push(...[["分子檢測的對照與結果確認（Molecular Assay Controls）","分子實驗需依目的設置陰性、陽性及內部控制。PCR 陰性對照可協助檢查污染，陽性對照可確認反應系統正常；內部控制可辨識樣本品質或抑制物問題。定序可確認核苷酸排列，蛋白質分析可檢查表現產物，但每種方法都有偵測極限及可能誤差。可靠結論通常需要不同方法交叉驗證。","沒有條帶可能代表目標不存在，也可能是反應失敗；必須先檢查對照組。"]]);
chapters[12].sections.push(...[["肺容量、死腔與通氣效率（Lung Volumes and Ventilation）","潮氣容積是平靜呼吸一次吸入或呼出的空氣量；分鐘通氣量等於潮氣容積乘以呼吸頻率。肺泡通氣量需扣除每次呼吸進入解剖死腔的空氣，因此即使分鐘通氣量相同，呼吸深度與頻率不同仍可能造成肺泡通氣效率差異。肺活量及殘氣量則反映不同的肺容量特徵。","快速淺呼吸可能使較大比例空氣留在死腔；不能只用分鐘通氣量推估氣體交換效率。"]]);
chapters[14].sections.push(...[["甲狀腺、腎上腺與多層回饋（Thyroid and Adrenal Regulation）","下視丘—腦下垂體—甲狀腺軸透過 TRH、TSH 及甲狀腺激素形成回饋調節，影響代謝與發育。腎上腺皮質分泌皮質醇及醛固酮等激素，腎上腺髓質則分泌兒茶酚胺。分析內分泌題時要區分激素來源、標的器官、作用時間及回饋方向，並注意多個軸線可能互相影響。","相同腺體可分泌不同類型激素；激素作用時間與受器位置有關。"]]);
chapters[15].sections.push(...[["腎髓質逆流倍增與濃縮尿液（Countercurrent Multiplication）","亨利氏環降支對水較通透，升支則主動或被動運輸鹽類但對水通透性較低，兩者共同建立腎髓質由外向內逐漸增加的滲透梯度。集尿管在 ADH 作用下提高水通透性，使水沿梯度回到間質及血液，形成較濃縮尿液。直小血管的逆流交換有助維持髓質梯度。","亨利氏環建立滲透梯度，集尿管利用梯度回收水分；兩者功能不同。"]]);
chapters[16].sections.push(...[["感覺轉導與受器適應（Sensory Transduction）","感覺轉導是受器將刺激能量轉換為膜電位變化的過程。光受器對光子產生反應，機械受器對形變或壓力反應，化學受器對特定分子或離子變化反應。部分受器會快速適應持續刺激，部分則較持久地回報刺激狀態。感覺系統以受器類型、神經路徑及中樞整合共同編碼刺激資訊。","受器電位通常是級電位，與沿軸突傳遞的動作電位性質不同。"]]);
chapters[17].sections.push(...[["補體、發炎與免疫辨識（Complement and Inflammation）","補體系統可經不同途徑活化，形成調理作用、發炎訊號及膜攻擊複合體等效果。吞噬細胞透過受器辨識病原相關分子或被補體標記的病原體；發炎介質改變局部血管通透性並吸引免疫細胞。先天免疫與適應性免疫互相協作，抗原呈現及細胞激素可促進後續專一性反應。","補體不是抗體本身；它是可由多種途徑活化的血漿蛋白防禦系統。"]]);
chapters[18].sections.push(...[["胚層、器官形成與發育訊號（Germ Layers and Organogenesis）","脊椎動物胚胎早期形成外胚層、中胚層及內胚層，三者在不同訊號及位置條件下分化為不同組織。器官形成涉及細胞增殖、遷移、黏附、形態改變及程式性細胞死亡。發育訊號具有濃度梯度與時間窗，細胞依受器、轉錄因子及既有狀態產生不同反應。","胚層是發育來源的分類，不是成熟器官的簡單分區；同一器官可能包含多個胚層來源的組織。"]]);
chapters[21].sections.push(...[["選擇模式與族群適應（Patterns of Selection）","穩定化選擇偏好中間表現型，可能降低極端性狀比例；方向性選擇使族群性狀分布往某一方向移動；分裂性選擇則可能增加兩端表現型的相對成功。性選擇是繁殖成功差異造成的選擇形式。判讀資料時應比較不同表現型的存活與繁殖成功，而不是把單一個體的需求或努力當成演化原因。","天擇依可遺傳差異與繁殖成功差異改變族群；環境改變時受選擇的性狀也可能改變。"]]);
chapters[22].sections.push(...[["演化樹的拓樸與性狀矩陣（Tree Reading）","演化樹的分支點表示推定共同祖先，分支長度是否代表時間或演化變化量需依圖例判斷。旋轉分支不會改變親緣關係；兩個類群若共享較近期共同祖先，通常比與其他類群的親緣更近。性狀矩陣可記錄共同衍徵，協助推定最簡約的分支模式，但仍需結合分子、化石及其他證據。","演化樹的左右排列不是親緣遠近；先找最近共同祖先再比較分支。"]]);
chapters[23].sections.push(...[["碳、氮與磷循環（Biogeochemical Cycles）","碳循環透過光合作用、呼吸、分解、海洋交換及燃燒在不同儲庫間移動；氮循環涉及固氮、硝化、同化、氨化及脫硝等微生物作用；磷循環則與岩石風化、土壤、水體及沉積物密切相關。人為施肥與廢水可能增加水體氮磷輸入，引發藻類大量繁殖及缺氧，形成優養化。","物質循環中的不同步驟由不同生物與地球化學過程完成；能量則不會循環。"]]);
chapters[24].sections.push(...[["抽樣、信賴區間與研究限制（Sampling and Uncertainty）","隨機抽樣有助降低選樣偏差，分層抽樣可確保重要子群體被適當代表。信賴區間呈現估計值的不確定性，其解讀依統計方法及抽樣假設而定。研究者應報告樣本數、遺漏資料、排除規則及可能混淆因子；若樣本來自便利取樣，結果外推至整體族群時需特別謹慎。","信賴區間不是每個個體值的範圍；樣本代表性與估計精確度是兩個不同問題。"]]);
const officialVideoIndexByUnit = {"0":{"title":"高一必修生物｜生命與生物分子","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/00"},"1":{"title":"高一必修生物｜細胞構造與功能","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/00"},"2":{"title":"高一必修生物＋選修銜接｜細胞膜與物質運輸","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/00"},"3":{"title":"高一必修生物＋選修銜接｜細胞代謝與能量","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/00"},"4":{"title":"高一必修生物＋選修生物（二）｜光合作用","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/02"},"5":{"title":"高一必修生物｜細胞週期與分裂","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/00"},"6":{"title":"高一必修生物｜生殖與遺傳","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/00"},"7":{"title":"高一必修生物｜遺傳物質與基因表現","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/00"},"8":{"title":"選修生物（二）｜植物生殖、生長與發育","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/02"},"9":{"title":"高一必修生物｜基因表現調控","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/00"},"10":{"title":"高一必修生物｜遺傳工程","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/00"},"11":{"title":"選修生物（三）｜消化與吸收","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%89%A9%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/03"},"12":{"title":"選修生物（三）｜呼吸系統","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%89%A9%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/03"},"13":{"title":"選修生物（三）｜循環系統","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%89%A9%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/03"},"14":{"title":"選修生物（三）｜內分泌與恆定","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%89%A9%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/03"},"15":{"title":"選修生物（三）｜排泄與滲透調節","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%89%A9%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/03"},"16":{"title":"選修生物（三）｜神經系統","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%89%A9%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/03"},"17":{"title":"選修生物（三）｜免疫系統","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%89%A9%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/03"},"18":{"title":"高一必修生物＋選修生物（三）｜配子形成與生殖內分泌","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/03","relatedTitle":"高一必修生物｜配子形成與細胞分裂","relatedUrl":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/00"},"19":{"title":"選修生物（二）｜植物構造與物質運輸","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/02"},"20":{"title":"選修生物（二）｜植物生長、發育與激素","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/02"},"21":{"title":"選修生物（四）｜演化與族群遺傳","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/04"},"22":{"title":"高一必修生物｜演化證據與生物分類","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/00"},"23":{"title":"選修生物（四）｜生態與環境","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/04"},"24":{"title":"生物探討活動｜實驗設計與科學探究","url":"https://sites.google.com/msa.hinet.net/captain0321/%E9%AB%98%E4%B8%AD%E7%94%9F%E7%89%A9%E8%AA%B2%E7%A8%8B%E9%81%B8%E5%96%AE/05"}};
const curatedVideoRecommendations = {"0":[["什麼是生命","B4plGhF_KGs","依細胞性、代謝、生長發育、感應反應、繁殖與恆定等特徵辨識生命。","核心"],["生命現象與新陳代謝","LWearavQWhY","建立物質與能量轉換是生命活動基礎的觀念。","核心"],["生長、發育與分化","CaFl40EXQbQ","區分個體大小增加、生命歷程變化與細胞功能特化。","核心"],["感應與反應","2RfmcLwbkGA","連結刺激、受器、訊息傳遞與反應。","核心"],["運動與繁殖","HtT66T3KGSo","比較生命活動中的運動形式與繁殖功能。","核心"],["恆定與適應","7pI_-pyUiAc","區分個體內部恆定與族群長期適應。","核心"],["細胞發現史：詹森、虎克與雷文霍克","G_WxkoM8uBQ","依顯微觀察史理解細胞學發展的證據來源。","核心"],["細胞學說：許旺、許來登與魏修","P-lmg4wjhi0","掌握細胞學說的主要內容與細胞來源觀念。","核心"],["光學與電子顯微鏡","pVHAvryNSu4","比較顯微鏡的解析度、觀察尺度與適用情境。","核心"],["細胞的形態","pXxSAVvQSd8","理解細胞形態與功能、組織位置的關聯。","核心"],["水","TNrDIujgaaQ","依水分子極性與氫鍵解釋水的特殊性質。","核心"],["醣類","lyidod43fuU","比較單醣、雙醣與多醣的組成及功能。","核心"],["蛋白質","TF50qJpKOQ8","連結胺基酸、胜肽鍵、立體構形與蛋白質功能。","核心"],["脂質","iFtLPo6_jyE","整理三酸甘油酯、磷脂與類固醇的結構差異。","核心"],["核酸","QPG32M9mjbQ","理解核苷酸組成及 DNA、RNA 的資訊功能。","核心"],["維生素與礦物質","Cm_7k-QDVQM","整理微量營養素在代謝與生理功能中的角色。","核心"],["七大分子的比較","L_Z5eaP3jRc","以組成、溶解性、鍵結與功能統整七大分子。","核心"]],"1":[["原核細胞的構造","DSuKTnCMLAU","辨識擬核區、細胞膜、細胞壁與核糖體。","核心"],["真核細胞的構造","6ulMREO2Btw","辨識細胞核與膜狀胞器的區室化分工。","核心"],["細胞核","zDyzHacYmCE","連結核膜、染色質、核仁與遺傳資訊管理。","核心"],["細胞壁","7e7g-_g78Qs","比較植物、真菌與細菌細胞壁的組成及功能。","核心"],["粒線體","YEPTAldmiAA","連結雙層膜構造、內膜摺疊與細胞呼吸。","核心"],["葉綠體","e5oL766FqCE","辨識類囊體、基質與光合作用的分工。","核心"],["溶體與液胞","noafgn2TgHg","比較胞內消化、物質儲存與膨壓維持。","核心"],["內質網","nGJMpyIR89o","比較粗糙與平滑內質網的構造及功能。","核心"],["高基氏體","zuwnaxmmRDg","理解蛋白質修飾、分類與包裝。","核心"],["核糖體","QUki6li31NU","連結核糖體位置、轉譯與多肽合成。","核心"],["內膜系統","pUBTjJbnIxc","追蹤內質網、囊泡、高基氏體與細胞膜間的運輸。","核心"],["中心粒","-vaMev_TLxs","理解中心粒與微管組織、細胞分裂的關係。","核心"],["原生質絲","pKScEhrSjjo","認識植物細胞間的連通與物質訊息交流。","核心"],["植物與動物細胞比較","9Hi07SIaZDs","整合細胞壁、液胞、葉綠體等構造差異。","核心"]],"2":[["細胞膜","mvJHPmmsjqQ","理解細胞膜的選擇性通透。","核心"],["物質運輸的方式與滲透","G6n6M4znkbk","比較擴散、促進性擴散、主動運輸與滲透。","核心"],["細胞的滲透作用","gcY8HdBM-iw","連結水分移動、張力與細胞體積。","核心"],["滲透作用探討活動","QmgHQ7m1c6A","以實驗觀察驗證滲透原理。","核心"]],"3":[["能量貨幣：ATP 的角色","vHybcXTCs8w","理解 ATP 水解與能量耦聯。","核心"],["呼吸作用","r9hron_m2ro","建立細胞呼吸整體架構。","核心"],["以圖形說明呼吸作用的過程","MVFHl3jzSd4","追蹤細胞呼吸各階段。","核心"],["NAD⁺與 FAD","03KnNooPIwI","理解電子載體在氧化還原中的角色。","核心"],["輔因子與輔酶","Igw5Wdb_fhg","理解酵素輔助因子的功能。","核心"],["光合作用與呼吸作用比較","IMyAWgF2MpU","比較兩種代謝路徑。","核心"]],"4":[["光合色素","sC_QUw7J6wg","理解光合色素吸收光能。","核心"],["光合作用的光反應","TwhCFIVIcvw","追蹤光能轉換與 ATP、NADPH 形成。","核心"],["光反應的總結","jpHOHCO_Pe8","整合光系統與電子傳遞。","核心"],["光合作用的碳反應：卡爾文循環","wnzZ1tOJZhY","理解碳固定、還原與 RuBP 再生。","核心"],["光反應與碳反應的比較","3l6kNOInvfc","比較反應位置、原料與產物。","核心"],["C3、C4 與 CAM 植物","-myrd43vg6Y","比較不同固碳途徑的環境適應。","核心"],["影響光合作用的因素","f_KnQVp6zc4","分析光照、二氧化碳與溫度的影響。","核心"]],"5":[["細胞週期","sTCrZXBNqFM","辨識 G1、S、G2 與分裂期的主要事件。","核心"],["細胞週期各期的介紹","x_H3ZBk2q3U","追蹤 DNA 複製、染色體凝縮及細胞分裂。","核心"],["有絲分裂的染色體變化","AUGJyJ_JsgM","依染色體與紡錘體變化判讀有絲分裂各期。","核心"],["有絲分裂的意義","qDWqw7Vt6FY","連結生長、修補與無性生殖的細胞學基礎。","核心"],["動植物細胞有絲分裂比較","EeetQtxCJr8","比較植物與動物細胞的細胞質分裂方式。","核心"],["減數分裂簡介","61v-AiKDju8","建立減數分裂與配子形成、染色體套數減半的關係。","核心"],["減數分裂的過程","FogwqwGnFA0","追蹤同源染色體與姐妹染色分體的分離。","核心"],["有絲分裂與減數分裂比較","76nxp56XIXE","比較分裂目的、分裂次數、染色體數目與遺傳變異。","核心"]],"6":[["性狀與表徵","gwH89q03Mh8","區分遺傳性狀與表徵。","核心"],["孟德爾的研究簡介","axozfyBaO0I","理解孟德爾實驗設計。","核心"],["單性雜交與分離律","Oxl3NlxyKoQ","推導分離律。","核心"],["雙性雜交與自由配合律","iZDpcgqIybo","理解自由配合律的條件。","核心"],["複對偶基因與非孟德爾遺傳","r3HWPhuoNi8","理解多種等位基因的遺傳表現。","核心"],["性聯遺傳","EdtcmUU_Enk","理解性染色體上的遺傳模式。","核心"],["性聯遺傳計算題","7OJN0dduJeM","練習性聯遺傳推論。","核心"]],"7":[["DNA 結構的發現","gxP8h5BViQQ","理解 DNA 雙股螺旋模型。","核心"],["核酸的結構","68lZZ7bsqlA","掌握核苷酸與核酸方向性。","核心"],["DNA 的複製","nHvyf18-7Cw","理解半保留複製。","核心"],["分子生物學的中心法則","3zo3L7Jnkdk","建立 DNA、RNA 與蛋白質間的資訊流。","核心"],["轉錄的過程與蛋白質類型","sHFcxJH5xA8","理解轉錄與 RNA 產物。","核心"],["影響基因表現的因子","8OC6nitvxOw","整理基因表現的調節因素。","核心"]],"8":[["植物的生活史","TPyH-xsmPuk","建立孢子體與配子體交替的架構。","核心"],["開花植物的生活史：孢子體與配子體","ko7Pf01Iq1Q","追蹤花器官中的世代交替。","核心"],["孢子母細胞到配子體","Y1L46bwVXGk","連結減數分裂與配子體形成。","核心"],["開花植物的雙重受精","ABVfQpvIOQQ","理解雙重受精的結果。","核心"],["世代交替的圖形整理","3SBo1EMSTU8","以流程圖追蹤倍數變化。","核心"],["種子與果實的組成與發育","lHfrMgvGqcY","連結受精後胚、胚乳與果實發育。","核心"]],"9":[["影響基因表現的因子","8OC6nitvxOw","以基因表現因素作為調控入口。","核心"],["分子生物學的中心法則","3zo3L7Jnkdk","回顧遺傳資訊傳遞。","核心"],["轉錄的過程與蛋白質類型","sHFcxJH5xA8","連結轉錄產物與基因表現。","核心"]],"10":[["基因重組","RcskULOM7bo","理解 DNA 片段重組。","核心"],["基因工程：DNA 重組與基因轉殖","Dr2Os_UWoFU","掌握基因轉殖流程。","核心"],["限制酶的特性","RuMm5VNoTH4","理解限制酶辨識與切割 DNA。","核心"],["轉形作用","TNLm6GmvRtI","理解外源 DNA 進入細菌的過程。","核心"],["細菌的質體","tSvASYc5Qpg","認識質體作為基因工程載體。","核心"],["利用基因工程生產胰島素","U4Ru50YRSVE","連結基因轉殖與重組蛋白質生產。","核心"],["基改生物與安全性","GTEIFuzg_NU","理解基改生物應用與風險評估。","核心"]],"11":[["消化作用的定義與分類","W0rvNgUI8FU","區分物理性消化與化學性消化。","核心"],["小腸的構造與功能","7Zqp-DlSS_E","連結絨毛、微絨毛與吸收效率。","核心"],["養分的吸收與運輸路徑","rczKvwcKyqk","比較單醣、胺基酸與脂質的運輸路徑。","核心"],["消化系統中的水解酶分布與功能","_AWWSZfmyNA","依器官整理醣類、蛋白質與脂質消化酵素的作用位置。","核心"],["胃的功能與調節","07fy6b3C3YY","理解胃酸、胃蛋白酶、胃腺細胞及胃部活動調控。","核心"],["小腸分泌的神經與激素控制","6UyNM9G6cKc","連結分泌素、膽囊收縮素與胰液分泌調節。","核心"]],"12":[["呼吸的基本觀念","nzw_xZ3skmE","區分通氣、氣體交換與細胞呼吸。","核心"],["氧的運輸","eXz1o44e8HM","理解血紅素與氧運輸。","核心"],["氧合血紅素曲線","Qw-KPZodews","練習曲線位移與氧親和力判讀。","核心"],["外呼吸與內呼吸（External and Internal Respiration）","7UDjMJH70J4","區分肺泡與血液間、血液與組織間的氣體交換。","核心"],["人體呼吸運動","26WAYEWt-0E","理解橫膈與肋間肌如何改變胸腔容積，形成吸氣與呼氣。","核心"],["呼吸運動的神經調節","3Cu_zmWcd2M","理解呼吸中樞如何依生理訊號調整通氣。","核心"]],"13":[["人體循環系統簡介","pWmPCYsan5M","掌握體循環、肺循環與血液流向。","核心"],["人體心臟與瓣膜構造","HBgC8xxgaow","辨識心房、心室與瓣膜功能。","核心"],["血管結構與血流關係","HwZ1I-zkIPM","比較動脈、靜脈、微血管與流速。","核心"],["心動週期、心音與心電圖","o3Noheosdsw","整合心房與心室收縮、瓣膜開閉及心音變化。","核心"],["血壓與影響血壓的因子","u1ekaICmnW8","連結心輸出量、血容量與周邊阻力。","核心"],["血液的組成與功能","IZRjmDyFz90","比較血漿、紅血球、白血球與血小板的功能。","核心"]],"14":[["協調系統簡介","iTqS2721NxI","比較神經與內分泌協調。","核心"],["神經與內分泌比較","HsW4eHRKywU","比較訊息形式、速度與持續時間。","核心"],["激素的作用機制","3T4LsNx6jxs","理解激素與受器結合後的細胞反應。","核心"],["下視丘與內分泌系統","IDLezkXWoXA","理解下視丘的整合角色。","核心"],["腦下垂體與下視丘的關係","wP-AfcWNwvI","理解下視丘對腦下垂體的調節。","核心"],["甲狀腺","VkdyzjrgYHs","認識甲狀腺激素與代謝調節。","核心"],["胰臟中的胰島","em1-lHyivZo","理解胰島素與升糖素的拮抗調節。","核心"],["內分泌的回饋機制","jtk7fVhH5x0","以負回饋理解激素軸調節。","核心"]],"15":[["排泄的目的","75oSZJ1n9so","理解排泄與內環境維持。","核心"],["含氮排泄物的比較","Zn2jOMDjmgI","比較氨、尿素與尿酸。","核心"],["人體泌尿系統簡介","w4CCT-roQ2Q","辨識泌尿系統器官。","核心"],["人體腎臟的解剖構造","LXUd1eiKjso","辨識腎皮質、腎髓質與腎盂。","核心"],["腎元的細微結構","ODwODCTVtjY","追蹤腎小體與腎小管。","核心"],["尿液形成：過濾、再吸收與分泌","LYcKqfxgqIE","理解尿液形成三步驟。","核心"],["尿液濃縮機制","kowInt8sP5I","理解逆流倍增與滲透梯度。","核心"],["腎臟與滲透壓恆定","k9W1IU3jfMg","連結腎臟與體液滲透壓調節。","核心"]],"16":[["神經系統簡介","HlMWLe0F-mM","建立中樞與周邊神經系統架構。","核心"],["神經元的構造","q66cRBAYCTg","辨識神經元主要構造。","核心"],["靜止膜電位與離子通道","ifXrpU7H2_Q","理解離子梯度與靜止膜電位。","核心"],["動作電位的產生過程","0STTuDy8dYA","追蹤去極化、再極化與不應期。","核心"],["無髓鞘神經的衝動傳遞","ML4iA6C6-hY","理解連續傳導。","核心"],["跳躍傳導","6fO7p8a65RI","理解髓鞘與傳導速度。","核心"],["突觸間的訊息傳遞","H7gyPnOBNYU","理解神經傳遞物質與突觸後反應。","核心"],["周邊神經系統與反射","3AyjVN_Pluk","連結感覺神經、運動神經與反射弧。","核心"]],"17":[["疾病、病原體與柯霍準則","XvvuNnNHItA","理解病原體與疾病因果關係的證據。","核心"],["病原體：病毒","hy9spQWT2oI","辨識病毒構造與宿主依賴性。","核心"],["人體防禦作用簡介","IQejrx786Cg","建立先天與後天免疫架構。","核心"],["第一道防線","-xxXXLecDX0","理解皮膚與黏膜的屏障作用。","核心"],["第二道防線：發炎反應","LQOzuGv0vYQ","理解發炎訊號與吞噬作用。","核心"],["白血球與吞噬作用","cH0IhW3NHHY","認識先天免疫細胞。","核心"],["第三道防禦：淋巴器官與淋巴球","yxRseq4CAPM","理解淋巴球在專一性免疫中的角色。","核心"],["主動免疫、被動免疫與疫苗","KblG1wGVbAI","比較免疫取得方式與免疫記憶。","核心"]],"18":[["男性生殖系統","_YgUl1zFBkI","辨識男性生殖器官與精子形成、輸送路徑。","核心"],["女性生殖系統","YwjCyjZToL4","辨識女性生殖器官與卵細胞輸送路徑。","核心"],["男女生殖構造比較","mHPECn1xjNk","比較男女生殖構造與功能。","核心"],["月經週期：卵巢週期","AthnEQ9n5PY","追蹤卵泡發育、排卵與黃體變化。","核心"],["月經週期：子宮週期","NnCw6n97DrA","連結子宮內膜變化與卵巢週期。","核心"],["月經週期中各激素與器官的變化","GLbg7ba_58k","整合 FSH、LH、雌激素與黃體素的動態變化。","核心"],["懷孕的各事件期程","oP1mZHc4b4g","依時間順序理解受精、著床與胚胎發育。","核心"],["胚外膜","FABYK8VboSI","理解羊膜、絨毛膜、尿囊與卵黃囊的功能。","核心"]],"19":[["植物體的組成層次與植物細胞","GeTApp1wOnY","建立植物細胞、組織與器官層級。","核心"],["植物組織簡介","VnIcErhoH-4","比較分生、保護、基本與輸導組織。","核心"],["分生組織","HqpR0YB-1BI","理解分生組織與植物生長。","核心"],["根的功能與外部形態","FTmesBh1YXM","辨識根的功能與外部構造。","核心"],["根的橫切面結構","EQM1KMaR2Vg","比較單、雙子葉植物根部構造。","核心"],["蒸散作用","MyWlUzncQ14","理解蒸散與木質部水分運輸。","核心"],["有機養分運輸：壓力流模型","Ll3Q1aSp_H8","理解韌皮部源端與庫端間的壓力流。","核心"],["篩管與細胞間的運輸方式","e8qRleGh7xM","理解韌皮部裝載與卸載。","核心"]],"20":[["植物的協調作用與植物激素","Ta6ZxWXHAcU","建立植物激素的訊息調節概念。","核心"],["生長素的生理功能","N-922b_GU9g","理解生長素與細胞伸長及向性。","核心"],["吉貝素的生理功能","fzkSR5GlaWw","理解吉貝素對莖伸長與萌發的影響。","核心"],["細胞分裂素的生理功能","Fat9EQ1ehrA","理解細胞分裂素與細胞分裂。","核心"],["離層素的生理功能","WXk9Dp_kzGU","理解離層酸與休眠、逆境反應。","核心"],["乙烯的生理功能","Tat8HKWzQf8","理解乙烯與果實成熟、器官脫落。","核心"],["五類植物激素的比較","IigNsxoD_cQ","統整五類植物激素的功能與交互作用。","核心"],["向性反應","xkXuqvzIKdI","理解植物依刺激方向產生定向生長。","核心"]],"21":[["演化的概念與重要性","flH7iXBBZ1Q","建立族群遺傳組成隨世代改變的概念。","核心"],["達爾文天擇說與孟德爾遺傳法則","_QljgKn_HzU","連結遺傳變異與自然選擇。","核心"],["演化機制：遺傳變異與過度繁殖","OllbctWdUqQ","理解變異與繁殖潛能如何提供天擇條件。","核心"],["演化機制：天擇與適應","SUO_5WHTCYo","理解天擇如何改變族群性狀。","核心"],["什麼是族群遺傳","RT2ymkiZ1Z8","建立族群基因庫與等位基因頻率概念。","核心"],["理想族群與哈溫定律","kMQEq5ljg18","理解哈溫平衡假設與計算。","核心"],["基因庫發生變異的原因","AqBsBNJF9q0","整理突變、基因流、遺傳漂變與天擇。","核心"],["物種形成與生殖隔離","kQ0epOUwACg","理解生殖隔離與新物種形成。","核心"]],"22":[["演化的證據","HyBWCmaKcrM","整合化石、解剖、胚胎與分子證據。","核心"],["化石證據","r6mGvloyNgI","理解化石記錄對演化歷程的支持。","核心"],["比較解剖學證據","HDiCCXJoRsk","比較同源構造與同功構造。","核心"],["胚胎學證據","dCk5Z1diUWY","理解胚胎發育相似性的證據價值。","核心"],["演化關係的重建","3o5Eviv0468","理解共享衍徵與親緣關係推論。","核心"],["生物分類與二界說","C9tED3q9vAU","理解分類系統的歷史與限制。","核心"],["六界說與三域說","xwv6FvDzWY4","比較不同分類系統與三域觀點。","核心"]],"23":[["什麼是生態學","6Jzk82hnZOE","建立生態學研究層級。","核心"],["族群的分布模式","k875aU4OmvM","辨識均勻、隨機與群聚分布。","核心"],["族群大小、密度與成長曲線","A5jw8S6J8pk","分析指數與邏輯斯成長。","核心"],["群集與生物間的互動關係","7lRE4cCqGJM","比較競爭、捕食、寄生與互利。","核心"],["生態系的能量流轉","mUnhYA6D6EE","理解能量沿食物鏈流動。","核心"],["物質循環：碳循環","jcbTdiOIAMY","追蹤生態系碳循環。","核心"],["物質循環：氮循環","r5ONh06rteM","追蹤生態系氮循環。","核心"]],"24":[["顯微測微器的操作原理與例題","i4poMJmxxTA","理解目鏡測微尺校正與尺度換算。","核心"],["染色體觀察探討活動","7ps4CO_y6BE","連結樣本製備、染色與顯微觀察。","核心"],["DNA 粗萃取探討活動","XveTMHU9LvA","理解利用細胞結構性質分離 DNA。","核心"],["細胞滲透作用探討活動","gcY8HdBM-iw","以實驗觀察驗證水分跨膜移動。","核心"],["等張溶液濃度的迴歸分析","0NiikMmz8j4","將實驗資料轉換為迴歸模型。","核心"],["質離比例與等張溶液判讀","zNDmbmcdRbg","理解質離比例與溶液張力判讀。","核心"]]};

const crossUnitComparisonData = {
0:{intro:"核心定義集中在本單元建立；後續章節應把概念用於新情境，而不是重複背誦相同段落。",tables:[{title:"儲能多醣與結構多醣",headers:["比較面向","澱粉 Starch","肝醣 Glycogen","纖維素 Cellulose"],rows:[["主要功能","植物儲能","動物與真菌儲能","植物細胞壁結構"],["主要鍵結","α-1,4；分支處 α-1,6","α-1,4；分支處 α-1,6","β-1,4"],["結構特徵","直鏈與支鏈型","分支較密集","直鏈纖維束"],["人體消化","可由澱粉酶分解","可由相關酵素分解","人體缺乏纖維素酶"]]}]},7:{intro:"同樣是蛋白質相關題目，先判斷改變的是立體構形，還是共價鍵本身。",tables:[{title:"變性與水解",headers:["比較面向","變性 Denaturation","水解 Hydrolysis"],rows:[["主要改變","天然立體構形改變","共價鍵被水參與切斷"],["胜肽鍵","通常不直接切斷","可由蛋白酶水解"],["常見條件","高溫、極端 pH、化學物質","水與適當催化條件"],["結果","可能失去生物活性","大分子分解成較小片段"]]}]},24:{intro:"研究設計要分清楚變項關係、因果證據與樣本層級；測量次數不等於獨立樣本數。",tables:[{title:"相關與因果",headers:["比較面向","相關 Correlation","因果 Causation"],rows:[["代表意義","兩個變項共同變動","改變某因素會造成結果改變"],["證據要求","可由觀察資料估計","需排除替代解釋並建立時間與機制證據"],["主要風險","混淆變因、反向因果","研究設計不足會誤判因果"]]},{title:"生物重複與技術重複",headers:["比較面向","生物重複 Biological replicate","技術重複 Technical replicate"],rows:[["樣本來源","不同個體或獨立生物樣本","同一樣本的多次測量"],["主要用途","估計生物個體間變異","評估儀器與操作的測量穩定性"],["能否互相取代","不能由技術重複取代","不能代表新增獨立生物樣本"]]}]}
};
const coreConceptBridges = {
6:["生命共同特徵與層級組織",1,"此處聚焦遺傳資訊如何在細胞、個體與族群層級傳遞。"],
10:["生物大分子與鍵結",1,"基因工程會用到核酸骨架與蛋白質功能；基礎分子定義集中於單元 01。"],
11:["生物大分子與鍵結",1,"消化單元聚焦酵素辨識與水解應用；大分子基本單位與鍵結回到單元 01。"],
12:["水與氫鍵",1,"本單元聚焦氣體交換與運輸；水分子的極性及氫鍵基礎集中於單元 01。"],
13:["生命層級與結構—功能",1,"本單元以器官系統為尺度，延伸細胞與分子層級的結構—功能原則。"],
15:["水與氫鍵",1,"腎臟的滲透調節是水的極性與溶質梯度在器官層級的應用。"],
17:["生物大分子與蛋白質構形",1,"抗體與受器的功能依賴蛋白質結構；基礎結構概念集中於單元 01。"],
18:["生命層級與生殖發育",1,"本單元從細胞與個體層級延伸到生殖及胚胎發育。"],
21:["生命共同特徵與族群層級",1,"演化討論的是族群中可遺傳特徵的世代變化，不是個體為了適應而主動改變。"],
24:["科學方法與因果推論",1,"本單元聚焦實驗設計、抽樣與資料推論；基礎科學探究概念先回看單元 01。"]
};
const englishToChinese = new Map();
Object.values(glossary).flat().forEach(([en,zh])=>{if(en&&!englishToChinese.has(en))englishToChinese.set(en,zh)});
const $=s=>document.querySelector(s);const requestedUnit=Number(new URLSearchParams(location.search).get('unit')||1);let current=Number.isInteger(requestedUnit)?Math.max(0,Math.min(chapters.length-1,requestedUnit-1)):0;
chapters[0].sections.push(...[["科學探究與實驗設計","科學探究（scientific inquiry）由觀察（observation）、問題、假說（hypothesis）、可檢驗預測（prediction）、資料蒐集與解釋構成。自變因（independent variable）是研究者操弄的因素；依變因（dependent variable）是測量結果；控制變因（controlled variables）應盡量一致；對照組（control group）提供比較基準。重複試驗（replication）、足夠樣本數、隨機分派（random assignment）與盲法（blinding）能降低偏差。","相關（correlation）不等於因果（causation）。混淆變因（confounding variable）可能同時影響兩個變項，讓觀察到的關係看似因果。"],["生物組織層級與湧現性","生物組織層級（levels of biological organization）由原子（atom）、分子（molecule）、胞器（organelle）、細胞（cell）、組織（tissue）、器官（organ）、器官系統（organ system）到個體（organism）。生態層級則包含族群（population）、群集（community）、生態系（ecosystem）與生物圈（biosphere）。湧現性質（emergent properties）是組成部分互相作用而產生、無法只由單一部分完整預測的整體特性。","族群是同一地區的同種個體；群集包含多個物種族群；生態系還包含光、水、溫度與礦物質等非生物因子。"],["水的極性、氫鍵與溫度緩衝","水（water, H₂O）是極性分子（polar molecule）。氧的電負度較高，使 O–H 極性共價鍵（polar covalent bond）的電子偏向氧端，形成部分負電（δ−）；氫端帶部分正電（δ+）。不同水分子之間可形成氫鍵（hydrogen bond）。大量氫鍵共同造成凝聚性（cohesion）、附著性（adhesion）、高比熱（high specific heat）與高汽化熱（high heat of vaporization），支持植物水柱連續、溫度緩衝與蒸發散熱。","水分子內部 O–H 是共價鍵；不同水分子之間才是氫鍵。冰的氫鍵晶格較開放，因此密度通常低於液態水。"],["碳骨架與官能基","碳（carbon）可形成四個共價鍵，構成直鏈、分枝或環狀碳骨架（carbon skeleton）。官能基（functional groups）會改變分子的極性、酸鹼性與反應性：羥基（hydroxyl group, –OH）、羰基（carbonyl group, >C=O）、羧基（carboxyl group, –COOH）、胺基（amino group, –NH₂）、磷酸基（phosphate group）與巰基（sulfhydryl group, –SH）都是重要例子。","羧基常可釋出質子而呈酸性；胺基可接受質子；巰基在特定條件下可形成二硫鍵（disulfide bond），穩定蛋白質構形。"],["生物大分子的形成與分解","脫水合成（dehydration synthesis）或縮合反應（condensation reaction）在形成共價鍵時移除水；水解（hydrolysis）則利用水使共價鍵斷裂。單體（monomer）可連接形成聚合物（polymer），例如胺基酸形成多肽、核苷酸形成核酸。不過脂質（lipids）雖是大型生物分子，通常不是由重複單體串接而成的真正聚合物。","細胞內聚合通常需要酵素、活化分子與能量耦合；並非只把兩個分子放在一起就會自發完成。"],["蛋白質結構與核酸方向性","蛋白質（protein）由胺基酸（amino acids）以胜肽鍵（peptide bond）連接。一級結構（primary structure）是胺基酸序列；二級結構（secondary structure）常見 α 螺旋與 β 摺板；三級結構（tertiary structure）是單一多肽整體摺疊；四級結構（quaternary structure）由多條多肽組合。核酸（nucleic acids）由核苷酸（nucleotides）以磷酸二酯鍵（phosphodiester linkage）連接，具有 5′端與 3′端。","變性（denaturation）通常破壞蛋白質高階構形，不等同於切斷一級結構的胜肽鍵。核苷（nucleoside）只有糖與鹼基；核苷酸另含磷酸基。"]]);
chapters[0].visual = "<div class=\"bio-figures\"><figure class=\"bio-figure\"><svg viewBox=\"0 0 720 125\" role=\"img\" aria-label=\"Biological organization levels\"><g font-family=\"Arial,sans-serif\" text-anchor=\"middle\"><g fill=\"#eaf1e5\" stroke=\"#8ca982\"><rect x=\"8\" y=\"18\" width=\"96\" height=\"52\" rx=\"8\"/><rect x=\"112\" y=\"18\" width=\"96\" height=\"52\" rx=\"8\"/><rect x=\"216\" y=\"18\" width=\"96\" height=\"52\" rx=\"8\"/><rect x=\"320\" y=\"18\" width=\"96\" height=\"52\" rx=\"8\"/><rect x=\"424\" y=\"18\" width=\"96\" height=\"52\" rx=\"8\"/><rect x=\"528\" y=\"18\" width=\"96\" height=\"52\" rx=\"8\"/><rect x=\"632\" y=\"18\" width=\"80\" height=\"52\" rx=\"8\"/></g><g fill=\"#28533d\" font-size=\"11\"><text x=\"56\" y=\"40\">Molecule</text><text x=\"160\" y=\"40\">Organelle</text><text x=\"264\" y=\"40\">Cell</text><text x=\"368\" y=\"40\">Tissue</text><text x=\"472\" y=\"40\">Organ</text><text x=\"576\" y=\"40\">Organ system</text><text x=\"672\" y=\"40\">Organism</text></g><g fill=\"#63766a\" font-size=\"10\"><text x=\"56\" y=\"57\">分子</text><text x=\"160\" y=\"57\">胞器</text><text x=\"264\" y=\"57\">細胞</text><text x=\"368\" y=\"57\">組織</text><text x=\"472\" y=\"57\">器官</text><text x=\"576\" y=\"57\">器官系統</text><text x=\"672\" y=\"57\">個體</text></g><text x=\"360\" y=\"105\" fill=\"#53675a\" font-size=\"12\">Population 族群 → Community 群集 → Ecosystem 生態系 → Biosphere 生物圈</text></g></svg><figcaption>圖 1｜生物組織層級（levels of biological organization）。</figcaption></figure><figure class=\"bio-figure\"><svg viewBox=\"0 0 720 120\" role=\"img\" aria-label=\"Four biological macromolecules\"><g font-family=\"Arial,sans-serif\" text-anchor=\"middle\"><g fill=\"#eaf1e5\" stroke=\"#9ab38e\"><rect x=\"8\" y=\"8\" width=\"168\" height=\"100\" rx=\"8\"/><rect x=\"188\" y=\"8\" width=\"168\" height=\"100\" rx=\"8\"/><rect x=\"368\" y=\"8\" width=\"168\" height=\"100\" rx=\"8\"/><rect x=\"548\" y=\"8\" width=\"164\" height=\"100\" rx=\"8\"/></g><g fill=\"#28533d\" font-size=\"13\"><text x=\"92\" y=\"34\">Carbohydrate 醣類</text><text x=\"272\" y=\"34\">Lipid 脂質</text><text x=\"452\" y=\"34\">Protein 蛋白質</text><text x=\"630\" y=\"34\">Nucleic acid 核酸</text></g><g fill=\"#63766a\" font-size=\"11\"><text x=\"92\" y=\"76\">糖苷鍵連接醣單位</text><text x=\"272\" y=\"76\">疏水／兩親性結構</text><text x=\"452\" y=\"76\">胺基酸形成多肽</text><text x=\"630\" y=\"76\">核苷酸形成核酸</text></g></g></svg><figcaption>圖 2｜四大類生物分子（biological macromolecules）。脂質通常不是由重複單體構成的真正聚合物。</figcaption></figure></div>";
const focusContent = [[11,[["醣類消化與吸收（Carbohydrate Digestion and Absorption）","澱粉（starch）在口腔先受唾液澱粉酶（salivary amylase）作用；進入胃後，酸性環境使其逐漸失活。小腸中的胰澱粉酶（pancreatic amylase）繼續分解澱粉，刷狀緣（brush border）的麥芽糖酶、蔗糖酶與乳糖酶再將雙醣分解為單醣。葡萄糖與半乳糖主要經 SGLT1 與鈉離子共同運輸進入腸上皮細胞；果糖主要經 GLUT5 易化擴散進入。單醣再經 GLUT2 等載體進入絨毛微血管，經肝門靜脈（hepatic portal vein）先送往肝臟。","吸收的主要形式是單醣，不是完整澱粉。SGLT1 利用鈉離子梯度，屬次級主動運輸（secondary active transport）；GLUT5 是促進性擴散。"],["蛋白質消化與吸收（Protein Digestion and Absorption）","胃主細胞分泌胃蛋白酶原（pepsinogen），在鹽酸（hydrochloric acid）環境下活化為胃蛋白酶（pepsin），將蛋白質切成較短多肽。胰臟分泌胰蛋白酶原等酵素原，進入小腸後由腸激酶（enteropeptidase）啟動胰蛋白酶（trypsin），再活化其他蛋白酶。腸刷狀緣的胜肽酶進一步產生胺基酸與小胜肽；它們經不同載體進入腸上皮細胞，最後多以胺基酸形式進入微血管。","蛋白酶以酵素原形式分泌可降低胰臟被自身消化的風險；胃蛋白酶在酸性環境作用，胰蛋白酶等則在小腸環境作用。"],["脂質消化、乳化與吸收（Lipid Digestion and Absorption）","肝臟製造的膽汁含膽鹽（bile salts），可將大脂肪滴乳化成小脂滴，增加脂肪酶作用表面積；乳化是物理性分散，不是水解。胰脂肪酶（pancreatic lipase）分解三酸甘油酯，產物與膽鹽形成微膠粒（micelles），將脂質帶到腸上皮表面。脂質進入細胞後重新合成三酸甘油酯，與蛋白質等包裝成乳糜微粒（chylomicrons），通常進入絨毛中央的乳糜管（lacteal），經淋巴回流至血液。","膽汁不是消化酵素。高中常見的長鏈脂肪吸收路徑是乳糜微粒進入淋巴；部分短、中鏈脂肪酸可較直接進入門脈血液。"],["絨毛構造與營養運輸路徑（Villi and Nutrient Transport）","小腸內壁的環狀皺襞（circular folds）、絨毛（villi）及微絨毛（microvilli）層層增加吸收表面積。絨毛內含微血管網與乳糜管。單醣、胺基酸、多數水溶性維生素及礦物質主要進入微血管，再經肝門靜脈送往肝臟；長鏈脂質形成的乳糜微粒主要進入淋巴。水可依滲透梯度移動，離子與營養物質則依載體、濃度梯度及電化學梯度運輸。","不是所有營養物質都先進入淋巴。單醣與胺基酸多走微血管／肝門靜脈；乳糜微粒走乳糜管／淋巴。"],["肝臟代謝與膽鹽循環（Liver Metabolism and Bile Recycling）","肝臟整合吸收後的營養代謝。餐後可進行肝醣合成（glycogenesis）與脂質合成；空腹時可進行肝醣分解（glycogenolysis）及糖質新生（gluconeogenesis），協助維持血糖。肝臟也參與胺基酸代謝、尿素形成、血漿蛋白合成、藥物代謝與膽汁製造。膽鹽多在迴腸再吸收，經門脈回到肝臟再利用，稱為腸肝循環（enterohepatic circulation）。","肝臟製造膽汁；膽囊只負責儲存與濃縮膽汁。"],["消化道的神經與激素調節（Neural and Hormonal Regulation）","腸神經系統（enteric nervous system）、自律神經與胃腸激素共同調節消化。胃泌素（gastrin）促進胃酸分泌；酸性食糜進入十二指腸時，分泌素（secretin）促進胰臟分泌富含碳酸氫根的液體以中和酸；膽囊收縮素（cholecystokinin, CCK）促進胰酵素分泌及膽囊收縮，使膽汁進入小腸。","分泌素主要促進胰液中的碳酸氫根；CCK 主要促進胰酵素分泌與膽囊收縮，是常見比較考點。"]]],[14,[["恆定控制系統的三個環節（Receptor, Control Center and Effector）","恆定控制系統（homeostatic control system）通常包含受器（receptor）、控制中心（control center）與效應器（effector）。受器偵測變數變化；控制中心比較目前狀態與調節目標並整合訊息；效應器執行反應。受調節變數（regulated variable）包括體溫、血糖、血液滲透壓、血鈣與血液 pH。負回饋（negative feedback）會減少最初偏差，使變數維持在適當範圍內。","負回饋的判斷重點是反應是否抵銷最初刺激造成的偏差，不是看反應本身的數值是否增加。"],["體溫恆定與散熱、保熱（Thermoregulation）","下視丘（hypothalamus）整合皮膚與核心溫度訊息。體溫偏高時，皮膚血管擴張（vasodilation）增加皮膚血流，汗液蒸發帶走熱能；體溫偏低時，皮膚血管收縮（vasoconstriction）減少散熱，骨骼肌顫抖（shivering）增加產熱，代謝調節也可提高產熱。增減衣物、尋找陰涼處等行為反應同樣重要。","環境濕度高時汗液較不易蒸發，散熱效率下降。血管擴張是增加散熱；血管收縮是減少熱散失。"],["水分與滲透壓恆定（Osmoregulation）","血液滲透壓升高通常代表體液相對缺水。下視丘的滲透受器（osmoreceptors）促使抗利尿激素（antidiuretic hormone, ADH）釋放增加；ADH 作用於腎臟集合管，使水通道蛋白（aquaporins）增加，提升水再吸收，尿量減少且尿液較濃。體液較稀時，ADH 分泌下降，集合管對水通透性降低，排出較多稀尿；口渴反應也會促進飲水。","ADH 主要調節水再吸收；鈉離子平衡還受到醛固酮等機制調控。"],["腎素—血管張力素—醛固酮系統（RAAS）","腎臟感受到灌流壓或腎小管鈉氯訊號下降時可釋放腎素（renin），促使血管張力素原轉成血管張力素 I，再經血管張力素轉換酶（ACE）形成血管張力素 II。血管張力素 II 促進血管收縮、口渴及醛固酮（aldosterone）分泌。醛固酮作用於遠端腎元，增加鈉再吸收並促進鉀分泌；水常隨鈉滯留，使血容量與血壓上升。","ADH 主要增加水通透性；醛固酮主要調節鈉、鉀運輸。兩者都影響體液量，但直接作用機制不同。"],["血糖恆定：胰島素與升糖素（Blood Glucose Regulation）","餐後血糖升高時，胰島 β 細胞分泌胰島素（insulin），促進骨骼肌與脂肪細胞攝取葡萄糖，並促進肝臟、肌肉合成肝醣，整體降低血糖。空腹時血糖下降，胰島 α 細胞分泌升糖素（glucagon），主要作用於肝臟，促進肝醣分解與糖質新生，使葡萄糖釋入血液。兩種激素作用方向相反，共同維持血糖。","肌肉肝醣主要供肌肉自身使用；肝臟則能將葡萄糖釋入血液以協助維持全身血糖。"],["血鈣恆定（Calcium Homeostasis）","血鈣偏低時，甲狀旁腺（parathyroid glands）分泌副甲狀腺素（parathyroid hormone, PTH），促進骨骼釋鈣、腎臟增加鈣再吸收，並促進活性維生素 D 形成，使腸道吸收鈣增加。血鈣偏高時，降鈣素（calcitonin）在部分情況下可抑制破骨細胞作用。","PTH 使血鈣上升；不要把 PTH 與降鈣素的作用方向混淆。"],["血液酸鹼恆定（Acid–Base Homeostasis）","碳酸氫根緩衝系統（bicarbonate buffer system）透過 CO₂、水、碳酸與碳酸氫根之間的可逆反應緩衝 pH 變化。肺臟藉調整通氣改變 CO₂ 排出量，是較快速的呼吸性調節；腎臟可調整 H⁺ 分泌、碳酸氫根再吸收與新生，是較慢但持續的調節。","通氣增加通常使血中 CO₂ 下降、pH 上升；腎臟則能長期調整酸與鹼的排出及保留。"]]]];focusContent.forEach(([i,a])=>chapters[i].sections.push(...a));
const advancedFocus = [
[11,[
["小腸壁組織與吸收表面（Small Intestinal Histology）","小腸壁由黏膜層（mucosa）、黏膜下層（submucosa）、肌肉層（muscularis externa）與漿膜（serosa）構成。黏膜表面有環狀皺襞、絨毛（villi），吸收細胞頂端再具有微絨毛（microvilli），形成刷狀緣（brush border），逐層增加吸收面積。絨毛上皮主要為單層柱狀上皮，含吸收細胞與分泌黏液的杯狀細胞（goblet cells）；絨毛內有微血管網及乳糜管（lacteal）。","絨毛是黏膜組織突起；微絨毛是單一細胞頂端的細胞膜突起，兩者尺度不同。"],
["胃腺細胞與胃液功能（Gastric Glands and Secretions）","胃腺的壁細胞（parietal cells）分泌鹽酸（HCl）與內在因子（intrinsic factor）；主細胞（chief cells）分泌胃蛋白酶原（pepsinogen）；黏液細胞分泌黏液與碳酸氫根，形成保護屏障。胃酸使蛋白質變性、提供胃蛋白酶適合的酸性環境，並降低部分微生物存活率。內在因子與維生素 B12 在迴腸吸收有關。","胃酸本身不是蛋白質水解酵素；切割胜肽鍵的是胃蛋白酶。胃黏膜屏障能避免胃壁受到酸與蛋白酶傷害。"],
["消化酵素的最適條件與飽和（Enzyme Optima and Saturation）","消化酵素具有底物專一性（substrate specificity），活性受溫度、pH、酵素濃度與底物濃度影響。唾液澱粉酶適合接近中性的口腔環境；胃蛋白酶適合強酸環境；胰臟酵素則在小腸較中性的環境作用。底物濃度提高時，反應速率通常先增加，直到酵素活性位點接近飽和（saturation）。極端溫度或 pH 可能改變酵素構形並降低活性。","酵素降低活化能，不改變反應的整體自由能差或平衡常數；最適 pH 不代表酵素只在該 pH 才能作用。"],
["胰臟酵素原活化級聯（Pancreatic Zymogen Activation）","胰臟將多種蛋白酶以無活性的酵素原（zymogen）形式分泌，例如胰蛋白酶原（trypsinogen）及糜蛋白酶原（chymotrypsinogen）。十二指腸刷狀緣的腸激酶／腸肽酶（enteropeptidase）先活化胰蛋白酶原，形成胰蛋白酶；胰蛋白酶再活化其他蛋白酶原。胰液亦含澱粉酶、脂肪酶、核酸酶及碳酸氫根，可分解養分並中和胃酸。","酵素原活化可避免胰臟內部過早發生蛋白質水解；腸激酶是啟動胰蛋白酶活化的重要起點。"],
["腸上皮細胞的跨膜運輸（Transport Across Enterocytes）","葡萄糖與半乳糖經頂端膜 SGLT1 與 Na⁺共同運輸進入腸上皮細胞，屬次級主動運輸（secondary active transport）。基底外側膜的 Na⁺/K⁺-ATPase 消耗 ATP，維持細胞內低 Na⁺濃度，間接提供 SGLT1 所需的鈉離子梯度。果糖經 GLUT5 易化擴散進入；單醣再經 GLUT2 等載體離開細胞進入組織液及微血管。","SGLT1 不直接水解 ATP，但依賴 Na⁺/K⁺-ATPase 建立的離子梯度；GLUT5 與 GLUT2 屬促進性擴散載體。"],
["大腸的水分、電解質與菌群（Colon, Water and Microbiota）","小腸吸收大部分水分與養分；未被吸收的水分進入大腸後仍可回收。水的淨移動通常跟隨溶質吸收形成的滲透梯度（osmotic gradient）。大腸也吸收鈉、氯等電解質；腸道菌群（gut microbiota）可發酵部分未消化碳水化合物，產生短鏈脂肪酸（short-chain fatty acids），供結腸細胞利用或吸收。","大腸不是主要消化器官，其重要功能包括回收水與電解質、處理殘渣，以及與腸道菌群互動。"],
["吸收障礙的機制判讀（Mechanisms of Malabsorption）","若胰臟外分泌功能不足，多類養分的消化都可能受影響；膽汁流入小腸受阻會妨礙脂質乳化與脂溶性維生素吸收；絨毛受損會降低吸收表面積；乳糖酶不足則使乳糖未充分分解，增加腸腔滲透壓並被菌群發酵。判讀題目時應先定位問題發生在酵素分解、乳化、上皮運輸、絨毛表面積，或血液／淋巴運輸。","不同病因影響的步驟不同；不能把所有吸收不良都歸因於小腸蠕動或胃酸。"],
["消化酵素實驗設計（Experimental Design for Digestive Enzymes）","研究酵素活性時，可將 pH、溫度、底物濃度或酵素濃度設為自變因（independent variable），以單位時間產物生成量或底物消耗量作為依變因（dependent variable）。控制變因需包含反應時間、總體積、酵素來源與測量方法；可設置不含酵素或經煮沸處理的酵素作為對照。重複試驗能降低偶然誤差，並以平均值與變異程度判讀結果。","比較不同 pH 時必須保持溫度、底物濃度與酵素量一致，才能把活性差異合理歸因於 pH。"]
]],
[15,[
["腎元構造與尿液形成（Nephron and Urine Formation）","腎元（nephron）是腎臟的功能單位，由腎小體（renal corpuscle）與腎小管（renal tubule）組成。腎小體包含腎絲球（glomerulus）與鮑氏囊（Bowman's capsule）。尿液形成分為腎絲球過濾（filtration）、腎小管再吸收（reabsorption）及腎小管分泌（secretion）。濾液依序經近曲小管、亨利氏環、遠曲小管與集合管，最後流向腎盂。","過濾是水與小分子由血液進入鮑氏囊；再吸收是物質由腎小管液回到血液；分泌則是物質由血液進入腎小管液。"],
["腎絲球過濾屏障與 GFR（Glomerular Filtration）","腎絲球微血管的血壓促使水與小分子溶質通過過濾屏障進入鮑氏囊；血球與大多數血漿蛋白通常留在血液中。過濾屏障包含有窗孔的內皮、基底膜與足細胞裂隙膜。腎絲球過濾率（glomerular filtration rate, GFR）受到有效過濾壓、腎血流及過濾面積影響。","大量蛋白質或血球出現在尿液可能代表過濾屏障受損；葡萄糖尿則需考慮血糖過高或腎小管再吸收能力問題。"],
["腎小管各區段的功能（Tubular Processing）","近曲小管（proximal tubule）大量再吸收水、Na⁺、葡萄糖、胺基酸與碳酸氫根。亨利氏環（loop of Henle）建立腎髓質滲透壓梯度：下降支對水通透性較高，上升支運輸鹽類但對水通透性低。遠曲小管（distal tubule）與集合管（collecting duct）受激素調節，微調鈉、鉀、酸鹼與水分排出。","上升支排出溶質但不易讓水通過；下降支水離開較多。兩支的通透性差異是建立髓質梯度的關鍵。"],
["逆流倍增與逆流交換（Countercurrent Multiplication and Exchange）","亨利氏環兩支管液流動方向相反，形成逆流系統（countercurrent system）。上升支將 NaCl 移出髓質間質，下降支因水通透性較高而失水，逐步建立由皮質至內髓質增加的滲透壓梯度。直小血管（vasa recta）的逆流交換有助維持此梯度，避免溶質被血流大量帶走。集合管在 ADH 作用下提高水通透性，使水沿梯度離開管腔，尿液因而濃縮。","逆流倍增主要建立髓質滲透梯度；逆流交換主要維持梯度，兩者不可混為一談。"],
["ADH 的受器與水通道調節（ADH and Aquaporins）","血漿滲透壓升高或有效循環血量下降時，ADH（vasopressin）釋放增加。ADH 與集合管主細胞的 V2 受器結合，經細胞內訊息傳遞，使含水通道蛋白 AQP2 的囊泡插入管腔側膜，增加水通透性。水沿腎髓質高滲透壓梯度離開集合管，再由直小血管帶走。ADH 減少時，集合管水通透性下降，排出較多稀尿。","ADH 改變集合管對水的通透性；水仍依滲透梯度移動，不是被 ADH 主動抽走。"],
["醛固酮與鈉鉀平衡（Aldosterone and Na⁺/K⁺ Balance）","醛固酮（aldosterone）由腎上腺皮質分泌，作用於遠端腎小管後段與集合管主細胞，增加上皮鈉通道（ENaC）及 Na⁺/K⁺-ATPase 的表現或活性，使 Na⁺再吸收增加並促進 K⁺分泌。水可隨鈉滯留而增加體液量。醛固酮受血管張力素 II 與血鉀濃度等因素調節。","ADH 主要調節水通透性；醛固酮主要調節 Na⁺再吸收與 K⁺分泌。若題目問血鉀變化，需考慮醛固酮。"],
["胰島素與升糖素的器官分工（Insulin and Glucagon Signaling）","胰島素與細胞膜受器結合後啟動訊息傳遞，促使骨骼肌與脂肪細胞增加 GLUT4 轉位至細胞膜，提高葡萄糖攝取；並促進肝醣合成。升糖素主要作用於肝細胞，經 cAMP 等第二訊息傳遞促進肝醣分解與糖質新生。肝臟可將葡萄糖釋入血液；骨骼肌肝醣主要供肌肉自身活動使用。","肝臟與骨骼肌肝醣功能不同：肝臟協助維持血糖，骨骼肌肝醣主要供自身使用。"],
["負回饋、正回饋與前饋（Negative, Positive and Feedforward Control）","負回饋（negative feedback）使變數偏差縮小，例如體溫升高後增加散熱。正回饋（positive feedback）放大原始變化，直到特定事件完成，例如分娩時催產素促進子宮收縮，收縮又促進更多催產素釋放。前饋調節（feedforward regulation）則在變數明顯改變前，依預期情境先啟動反應，例如運動開始前的生理準備。","恆定不代表所有反應都必然是負回饋；判斷正負回饋要看反應對最初變化的影響方向。"],
["呼吸與腎臟的酸鹼補償（Respiratory and Renal Compensation）","通氣下降會使 CO₂ 滯留，反應平衡朝形成較多 H⁺方向移動，血液 pH 下降；通氣增加通常使 CO₂ 下降、pH 上升。腎臟可增加 H⁺分泌、回收或新生 HCO₃⁻，以較慢速度調整酸鹼狀態。呼吸調節較快，腎臟調節較慢但可持續。","判讀酸鹼題需同時觀察 pH、CO₂ 與 HCO₃⁻，再判斷主要問題來自呼吸或代謝，不能只背 pH 高低。"]
]]
];
advancedFocus.forEach(([i,a])=>{
 if(i===15){
  const endocrineTitles=new Set(["胰島素與升糖素的器官分工（Insulin and Glucagon Signaling）","負回饋、正回饋與前饋（Negative, Positive and Feedforward Control）","呼吸與腎臟的酸鹼補償（Respiratory and Renal Compensation）"]);
  chapters[14].sections.push(...a.filter(section=>endocrineTitles.has(section[0])));
  chapters[15].sections.push(...a.filter(section=>!endocrineTitles.has(section[0])));
 }else chapters[i].sections.push(...a);
});

chapters[11].terms.push("Brush border","SGLT1","GLUT5","GLUT2","Pepsinogen","Trypsin","Enteropeptidase","Pancreatic lipase","Micelle","Chylomicron","Lacteal","Hepatic portal vein","Enterohepatic circulation","Gastrin","Secretin","Cholecystokinin","Enteric nervous system");chapters[14].terms.push("Receptor","Control center","Effector","Regulated variable","Hypothalamus","Vasodilation","Vasoconstriction","Shivering","Osmoreceptor","Aquaporin","Renin","Angiotensin II","Aldosterone","Parathyroid hormone","Calcitonin","Bicarbonate buffer system");
chapters[15].terms.push("Glomerular filtration rate (GFR)","Filtration barrier","Podocyte","Proximal tubule","Distal tubule","Vasa recta","Countercurrent multiplication","Countercurrent exchange","AQP2","ENaC","Vasopressin","Renal medulla","Tubular secretion");

// Unit-by-unit content completion: strengthen every previously thin core unit to a
// consistent concept → mechanism → evidence / application progression.
chapters[0].sections.push(
["生命科學的研究方法與證據（Scientific Method and Evidence）","生物學研究常由觀察形成問題，再提出可檢驗的假說（hypothesis），設計研究蒐集資料，最後依證據修正解釋。假說必須能被觀察或實驗結果支持或反駁；理論（theory）則是經大量證據支持、能整合多種現象的解釋架構。相關性（correlation）不必然代表因果關係，研究者需排除混淆變因並考慮替代解釋。","科學理論不是尚未證實的猜測；單一實驗也通常不足以建立普遍因果結論。"],
["生物分子結構與功能的關係（Structure–Function Relationships）","生物分子的功能與其形狀、電荷分布及化學鍵結有關。蛋白質的胺基酸序列影響摺疊與活性部位；磷脂的兩親性使其能在水中形成雙層；核酸的互補鹼基配對使遺傳資訊可被複製與讀取。結構改變可能影響功能，但實際結果仍取決於分子所在環境與交互作用。","理解結構—功能關係時，要同時考慮分子尺度、化學性質與細胞環境。"],
["蛋白質摺疊與變性（Protein Folding and Denaturation）","蛋白質一級結構是胺基酸序列；二級結構包含 α 螺旋與 β 摺板；三級結構描述單一多肽的整體三維形狀；多個多肽組合可形成四級結構。氫鍵、離子作用、疏水作用與雙硫鍵共同穩定構形。高溫、極端 pH 或化學物質可能破壞構形，使蛋白質變性並失去功能。","變性通常改變高階構形，不一定切斷胺基酸之間的胜肽鍵。"]
);
chapters[0].terms.push("Scientific method","Hypothesis","Theory","Correlation","Causation","Confounding variable","Protein folding","Denaturation","Primary structure","Secondary structure","Tertiary structure","Quaternary structure");
chapters[1].sections.push(
["細胞骨架與細胞運動（Cytoskeleton and Cell Movement）","細胞骨架包含微絲（microfilaments）、中間絲（intermediate filaments）與微管（microtubules）。微絲參與細胞形狀改變、肌肉收縮與胞質分裂；中間絲提供機械強度；微管形成紡錘體、纖毛與鞭毛的主要骨架，也作為囊泡運輸軌道。馬達蛋白可沿細胞骨架移動並消耗 ATP。","微管由 tubulin 組成；微絲主要由 actin 組成。紡錘絲屬微管，不是微絲。"],
["內膜系統與囊泡運輸（Endomembrane System）","內膜系統由核膜、內質網、高基氏體、溶體、囊泡及細胞膜等構成。粗糙內質網合成並初步摺疊分泌蛋白與膜蛋白；運輸囊泡將蛋白送至高基氏體進行修飾、分類與包裝，再送往細胞膜、溶體或其他位置。囊泡與目標膜融合具有辨識機制。","粒線體與葉綠體通常不列入典型內膜系統；它們具有自己的基因組與雙層膜。"],
["粒線體、葉綠體與內共生學說（Endosymbiotic Theory）","內共生學說認為粒線體與葉綠體源自被祖先真核細胞吞入、後來形成穩定共生關係的細菌。支持證據包括雙層膜、環狀 DNA、類似細菌的核糖體，以及能以類似二分裂方式增殖。這些胞器仍依賴細胞核提供許多蛋白質，因此並非完全獨立。","內共生學說是多項結構與分子證據共同支持的演化模型，不是單靠雙層膜推論。"]
);
chapters[1].terms.push("Cytoskeleton","Microfilament","Intermediate filament","Microtubule","Actin","Tubulin","Motor protein","Endomembrane system","Vesicular transport","Endosymbiotic theory","Cristae","Stroma");
chapters[2].sections.push(
["膜蛋白與運輸動力學（Membrane Proteins and Transport Kinetics）","通道蛋白形成親水性通路，載體蛋白則透過構形改變搬運特定分子。載體運輸具有專一性與飽和現象；當所有載體接近占滿，增加溶質濃度不一定能持續提高運輸速率。離子通道可受電壓、配體或機械刺激控制，參與神經訊號與細胞調節。","促進性擴散雖需要膜蛋白，但物質仍沿電化學梯度移動，不直接消耗 ATP。"],
["滲透壓、水勢與植物細胞（Osmotic Pressure and Water Potential）","水勢（water potential, Ψ）可用來預測水的淨移動方向，水通常由較高水勢移向較低水勢。溶質增加會降低溶質勢，使水勢下降；壓力增加則可提高壓力勢。植物細胞吸水後液泡膨大並產生膨壓（turgor pressure），有助支撐草本植物；細胞失水可能造成質壁分離。","水勢概念比單純比較溶質濃度更完整，因為細胞壁與外界壓力也會影響水移動。"],
["膜運輸與細胞訊號（Transport and Cell Signaling）","受器蛋白可辨認特定配體（ligand），引發細胞內訊息傳遞；部分受器本身是離子通道，配體結合後改變通道開關。細胞膜上的糖蛋白與糖脂也參與細胞辨識及免疫辨識。膜的流動性、蛋白質分布與細胞骨架連結會共同影響訊號傳遞效率。","受器辨認訊號不等於物質一定穿過膜；訊號傳遞與跨膜運輸是相關但不同的過程。"]
);
chapters[2].terms.push("Carrier protein","Channel protein","Transport maximum","Water potential","Solute potential","Pressure potential","Turgor pressure","Plasmolysis","Ligand","Receptor-mediated transport");
chapters[3].sections.push(
["ATP、氧化還原與能量耦合（ATP and Energy Coupling）","細胞代謝透過氧化還原反應轉移電子。NAD⁺與 FAD 可接受電子形成 NADH 與 FADH₂，再將高能電子送往電子傳遞鏈。ATP 水解可與吸能反應耦合，藉由磷酸基轉移或構形改變推動細胞工作。能量轉換並非完全有效率，部分能量以熱散失。","ATP 不是能量的來源，而是能量轉移媒介；電子載體與 ATP 在代謝中扮演不同角色。"],
["電子傳遞鏈與化學滲透（Electron Transport and Chemiosmosis）","真核細胞的電子傳遞鏈位於粒線體內膜。電子由 NADH 或 FADH₂進入傳遞鏈，能量用來將質子泵入膜間腔，建立電化學梯度。質子經 ATP 合成酶回流至基質時，驅動 ADP 與無機磷酸形成 ATP，此過程稱氧化磷酸化（oxidative phosphorylation）。","氧氣是有氧呼吸電子傳遞鏈的末端電子接受者；阻斷電子傳遞會使氧化磷酸化大幅下降。"],
["代謝調節與呼吸速率（Metabolic Regulation）","細胞會依 ATP、ADP、AMP、NADH 與代謝中間物濃度調整代謝路徑。能量充足時，部分分解代謝酵素受到抑制；能量需求提高時，AMP 或 ADP 增加可促進能量生成路徑。粒線體數量、氧氣供應、底物可用性與細胞類型也會影響呼吸速率。","呼吸速率不只由氧氣決定；底物供應、ADP 需求與粒線體功能同樣重要。"]
);
chapters[3].terms.push("Redox reaction","NADH","FADH2","Oxidative phosphorylation","Proton motive force","ATP synthase","Allosteric regulation","AMP","ADP","Metabolic pathway");
chapters[4].sections.push(
["光合色素與作用光譜（Photosynthetic Pigments and Action Spectrum）","葉綠素 a 是反應中心的重要色素；葉綠素 b 與類胡蘿蔔素可擴大吸收光譜並將能量傳遞至反應中心。吸收光譜（absorption spectrum）描述色素吸收不同波長光的程度；作用光譜（action spectrum）則呈現不同波長對光合作用速率的影響。兩者可互相比較以推測參與光合作用的色素。","綠光被葉綠素吸收較少，常較容易反射或穿透葉片；作用光譜不等同於單一色素的吸收光譜。"],
["光系統與非循環、循環電子流（Photosystems and Electron Flow）","非循環電子流由水提供電子，電子依序經光系統 II、電子傳遞鏈與光系統 I，最終還原 NADP⁺形成 NADPH，同時建立質子梯度產生 ATP。循環電子流主要由光系統 I 的電子返回傳遞鏈，可增加 ATP 產量而不產生 NADPH，也不釋放氧氣。","若卡爾文循環需要較多 ATP，循環電子流可調整 ATP 與 NADPH 的供應比例。"],
["光合作用限制因子與光呼吸（Limiting Factors and Photorespiration）","光合作用速率會受光強度、CO₂濃度、溫度、水分與葉片生理狀態影響。當某因子不足時，提高其他因子未必能持續增加速率，這是限制因子概念。高溫或乾旱使氣孔關閉、葉內 CO₂下降時，Rubisco 更可能與 O₂反應而發生光呼吸，消耗能量並降低碳固定效率。","Rubisco 具有羧化酶與加氧酶活性；光呼吸與細胞呼吸不同，不能把兩者視為同一過程。"]
);
chapters[4].terms.push("Chlorophyll a","Chlorophyll b","Carotenoid","Absorption spectrum","Action spectrum","Photosystem","Linear electron flow","Cyclic electron flow","Photorespiration","Limiting factor","Stomatal conductance");
chapters[5].sections.push(
["染色體數目、DNA 含量與倍數性（Chromosome Number and DNA Content）","染色體數目以著絲點為計數依據；DNA 複製後，每條染色體含兩條姊妹染色分體，但染色體數目不因複製而加倍，DNA 含量則增加一倍。減數第一次分裂分離同源染色體，第二次分裂分離姊妹染色分體。分析細胞週期圖時，必須分清染色體數、染色分體數與 DNA 含量。","S 期後 DNA 含量增加，但染色體套數仍維持原狀；這是常見圖表題陷阱。"],
["細胞週期檢查點與癌化（Cell-Cycle Checkpoints and Cancer）","G₁/S 檢查點評估細胞是否適合複製 DNA；G₂/M 檢查點檢查 DNA 複製是否完成及是否有明顯損傷；紡錘體檢查點確認染色體正確連接紡錘絲。腫瘤抑制基因與原癌基因參與細胞週期控制，調控失常可能使細胞逃避正常檢查並持續增殖。","癌症通常涉及多個基因與細胞調控路徑的累積變化，不是單一突變必然造成。"],
["減數分裂與遺傳多樣性（Meiosis and Genetic Diversity）","減數分裂透過同源染色體互換、染色體獨立分配及隨機受精增加遺傳組合。互換發生於減數第一次分裂前期 I 的同源染色體非姊妹染色分體之間；獨立分配則取決於同源染色體在中期 I 的排列方向。這些機制使同一親代產生的配子具有不同等位基因組合。","互換不是姊妹染色分體彼此交換；獨立分配的基本單位是同源染色體對。"]
);
chapters[5].terms.push("Chromatid","Centromere","DNA content","G1 checkpoint","G2 checkpoint","Spindle assembly checkpoint","Tumor suppressor gene","Proto-oncogene","Oncogene","Synapsis","Chiasma");
chapters[6].sections.push(
["機率、測交與多因子遺傳（Probability and Testcross）","遺傳題可用乘法原理處理互相獨立事件同時發生的機率，用加法原理處理互斥事件的總機率。測交（testcross）是將未知顯性表型個體與純合隱性個體交配，依子代比例推測未知基因型。多因子遺傳則涉及多個基因座與環境共同影響表型。","使用 9:3:3:1 等比例前，先確認基因獨立分配、完全顯性與親代基因型等假設。"],
["連鎖、互換與基因定位（Linkage and Gene Mapping）","同一染色體上的基因可能連鎖遺傳。減數分裂時若同源染色體發生互換，可形成重組配子。重組率可用重組子數除以總子代數估算，1% 重組率約對應 1 map unit 或 1 cM；但當基因距離較遠，多次互換會使觀察到的重組率低估實際距離。","重組率最高接近 50%；50% 的重組率代表在遺傳上呈現獨立分配，不一定表示基因位於不同染色體。"],
["遺傳變異、環境與表現型（Genotype, Environment and Phenotype）","表現型可由基因型、環境及基因型與環境交互作用共同決定。外顯率（penetrance）描述具有特定基因型者中表現相關表型的比例；表現度（expressivity）描述表型表現程度。多基因性狀常呈連續分布，不能用單一顯性或隱性基因模型完整解釋。","家族中沒有表現某性狀，不一定代表相關等位基因不存在；需考慮外顯率、年齡與環境。"]
);
chapters[6].terms.push("Testcross","Punnett square","Product rule","Sum rule","Linkage","Recombination frequency","Centimorgan","Gene mapping","Penetrance","Expressivity","Polygenic inheritance","Gene-environment interaction");
chapters[10].sections.push(
["聚合酶連鎖反應與引子設計（PCR and Primer Design）","聚合酶連鎖反應（PCR）利用反覆的變性、引子黏合與延伸步驟，選擇性擴增特定 DNA 片段。引子需與目標序列兩側互補，並考慮長度、GC 含量、熔解溫度及避免互補二聚體。耐熱 DNA 聚合酶可在高溫循環中維持活性。","PCR 產物的理論增幅取決於循環效率；污染、引子非專一性與模板品質都可能造成錯誤結果。"],
["凝膠電泳與分子標記（Gel Electrophoresis and Molecular Markers）","DNA 帶負電，在電場中通常朝正極移動；凝膠基質依片段大小產生阻力，小片段通常移動較快、距離較遠。DNA ladder 作為片段大小參照。分子標記可用於比較樣本、辨識特定序列或研究遺傳差異，但需有適當陽性、陰性對照及重複驗證。","電泳條帶亮度可受 DNA 量與染色影響；條帶位置主要用來估算片段大小，不直接代表基因功能。"],
["基因工程的應用與風險評估（Applications and Risk Assessment）","基因工程可用於重組蛋白質生產、疾病診斷、作物性狀改良與基因功能研究。評估應用時需考慮目標生物、基因表現穩定性、非預期效應、生態影響、倫理與公平性。基因編輯、轉殖與傳統育種的技術原理不同，風險評估應依實際性狀與使用情境，而非只看技術名稱。","技術能做到不等於已證明安全或有效；評估必須依證據、用途及管理情境進行。"]
);
chapters[10].terms.push("Polymerase chain reaction (PCR)","Primer","Annealing temperature","Thermostable DNA polymerase","Gel electrophoresis","DNA ladder","Molecular marker","Positive control","Negative control","Recombinant protein","Off-target effect","Risk assessment");
chapters[12].sections.push(
["呼吸道防禦與黏液纖毛清除（Airway Defense and Mucociliary Clearance）","鼻腔可過濾、加溫與濕潤吸入空氣；呼吸道上皮的黏液可捕捉灰塵與微生物，纖毛將黏液向咽部移動，稱黏液纖毛清除（mucociliary clearance）。咳嗽與打噴嚏反射可協助排出刺激物。肺泡表面液中的表面活性劑（surfactant）可降低表面張力，減少肺泡塌陷。","肺泡第二型細胞分泌表面活性劑；第一型肺泡細胞則主要負責氣體交換表面。"],
["肺順應性、胸膜壓與通氣（Lung Compliance and Ventilation）","吸氣時橫膈收縮下降、外肋間肌協助抬升肋骨，使胸腔容積增加；肺泡壓短暫低於大氣壓，空氣流入。胸膜腔內壓通常低於肺泡壓，有助肺保持擴張。肺順應性（compliance）描述肺在壓力變化下擴張的容易程度；彈性回縮則促進呼氣。","安靜呼氣多為被動過程；胸膜腔壓力與肺泡壓力不可混為一談。"],
["血紅素解離曲線與氣體運輸（Hemoglobin Dissociation Curve）","血紅素（hemoglobin）與氧結合呈 S 形解離曲線，反映協同性。二氧化碳增加、pH 下降、溫度上升或 2,3-BPG 增加，通常使曲線右移，降低血紅素對氧的親和力，有利於組織釋氧；肺部條件則有利於氧結合。二氧化碳可溶於血漿、與血紅素結合，或主要轉為碳酸氫根運輸。","右移代表在相同氧分壓下血紅素飽和度較低、較容易釋氧；Bohr effect 與 Haldane effect 是不同概念。"]
);
chapters[12].terms.push("Mucociliary clearance","Goblet cell","Ciliated epithelium","Surfactant","Type I pneumocyte","Type II pneumocyte","Compliance","Elastic recoil","Pleural pressure","Hemoglobin dissociation curve","Bohr effect","2,3-BPG","Bicarbonate transport");
chapters[14].sections.push(
["下視丘—腦下垂體—標的腺軸（Hypothalamic-Pituitary-Target Gland Axes）","下視丘可整合神經訊號與體內狀態，透過釋放激素調節腦下垂體前葉；前葉再分泌促激素，控制甲狀腺、腎上腺皮質與性腺。甲狀腺激素可提高多種組織代謝活性；皮質醇參與長期壓力與能量代謝；性激素則參與生殖與第二性徵。","下視丘—腦下垂體軸常以負回饋維持激素濃度；促激素與末端腺體激素要分清楚。"],
["激素受器、訊息放大與作用時間（Hormone Receptors and Signal Amplification）","水溶性激素通常與細胞膜受器結合，啟動 G 蛋白、第二訊使或磷酸化級聯反應；脂溶性激素可穿過細胞膜，與細胞內受器結合並調節基因轉錄。單一激素分子可透過訊息放大引發大量細胞反應。","激素是否能進入細胞，與其溶解性及受器位置有關；不能只依激素名稱判斷。"],
["血糖恆定與胰島調節（Glucose Homeostasis and Pancreatic Islets）","血糖升高時，胰臟 β 細胞分泌胰島素，促進骨骼肌與脂肪細胞攝取葡萄糖，並促進肝醣合成；血糖下降時，α 細胞分泌升糖素，促進肝臟肝醣分解與糖質新生。兩種激素透過負回饋協同維持血糖穩定。","胰島素與升糖素主要作用方向相反，但其效果會受到進食、運動、壓力及其他激素共同調節。"]
);
chapters[14].terms.push("Hypothalamus","Pituitary gland","Tropic hormone","Thyroid-stimulating hormone","Adrenocorticotropic hormone","Cortisol","Second messenger","G protein","Signal amplification","Pancreatic islet","Beta cell","Alpha cell","Insulin","Glucagon","Gluconeogenesis");
chapters[19].sections.push(
["根系吸收與根壓（Root Absorption and Root Pressure）","根毛增加根表面積，促進水與礦物離子吸收。離子可經質外體途徑（apoplastic pathway）沿細胞壁移動，或經共質體途徑（symplastic pathway）穿越細胞膜後沿胞質連絲移動。內皮層的凱氏帶可阻止水與溶質不經選擇地進入維管柱。根壓是根部離子累積造成水勢改變、促使水進入木質部所形成的壓力。","蒸散拉力通常是高大植物木質部水分上升的主要動力；根壓並非所有植物、所有時段都足以解釋水分上升。"],
["木質部水分運輸與內聚張力學說（Cohesion-Tension Theory）","葉片蒸散使葉肉細胞水勢下降，水由木質部補充；水分子間的內聚力與水分子對木質部壁的附著力，使連續水柱能承受張力並向上移動。氣孔開度、葉面積、溫度、濕度與風速都會影響蒸散速率。","木質部水柱在負壓下運作；氣穴化（cavitation）可能造成水柱中斷並降低導水效率。"],
["韌皮部壓力流與源—庫關係（Phloem Pressure-Flow and Source-Sink）","源（source）是輸出蔗糖的器官，例如成熟葉；庫（sink）是輸入或消耗蔗糖的器官，例如生長中的根、果實與幼葉。源端裝載蔗糖使韌皮部水勢下降，水由木質部進入並提高膨壓；庫端卸載蔗糖後水勢與壓力改變，形成壓力差推動有機物運輸。","韌皮部運輸方向依源與庫的關係決定；同一根篩管在不同時期可能有不同的淨運輸方向。"]
);
chapters[19].terms.push("Root hair","Apoplastic pathway","Symplastic pathway","Casparian strip","Root pressure","Cohesion-tension theory","Adhesion","Cohesion","Cavitation","Source","Sink","Phloem loading","Phloem unloading","Pressure-flow hypothesis");
chapters[20].sections.push(
["植物激素訊號傳遞與交互作用（Plant Hormone Signaling and Crosstalk）","植物激素包含生長素、吉貝素、細胞分裂素、離層酸、乙烯、油菜素內酯、茉莉酸與水楊酸等。激素作用取決於濃度、組織敏感性、發育階段與其他激素訊號。相同激素在不同組織可能產生不同反應，激素之間也可能呈協同或拮抗關係。","植物激素不是單一激素對應單一功能；理解時要納入組織、濃度與環境條件。"],
["光週期、光敏素與開花調控（Photoperiodism, Phytochrome and Flowering）","植物可利用連續黑暗長度感知季節。光敏素（phytochrome）具有 Pr 與 Pfr 兩種可互相轉換的型態，吸收紅光與遠紅光後改變比例，參與種子萌發、避陰反應與開花訊號。葉片感知光週期後可產生開花訊號，經韌皮部傳送至莖頂分生組織。","長日植物與短日植物的判斷重點通常是夜長，而非只看白天長短；夜間短暫光照可能改變開花反應。"],
["逆境生理、氣孔與植物防禦（Stress Physiology and Plant Defense）","乾旱時離層酸（ABA）訊號促使保衛細胞離子外流、水分流出及氣孔關閉，以降低蒸散；但 CO₂進入減少也會限制光合作用。病原或昆蟲侵襲可誘發水楊酸、茉莉酸與乙烯相關防禦路徑，植物亦能透過細胞壁加厚、抗菌物質與系統性訊號提升防禦。","氣孔關閉有助節水但可能降低碳固定；植物的逆境反應常涉及生長與防禦之間的資源分配。"]
);
chapters[20].terms.push("Auxin","Gibberellin","Cytokinin","Abscisic acid (ABA)","Ethylene","Brassinosteroid","Jasmonic acid","Salicylic acid","Phytochrome","Pr form","Pfr form","Photoperiodism","Florigen","Guard cell","Systemic acquired resistance");

chapters[13].sections.push(
["心臟傳導系統與心電圖（Cardiac Conduction and ECG）","竇房結（SA node）通常是正常心律的起搏點，電訊號經心房傳播至房室結（AV node），短暫延遲後經房室束、左右束支與浦肯野纖維傳至心室。心電圖（ECG）P 波代表心房去極化，QRS 波群代表心室去極化，T 波代表心室再極化。","心電圖記錄的是心臟電活動，不是直接測量每次收縮力量或血液流量。"],
["心動週期、瓣膜與心音（Cardiac Cycle and Valves）","心動週期包括心房收縮、心室收縮與舒張階段。房室瓣在心室收縮時關閉，避免血液逆流至心房；半月瓣在心室舒張時關閉，避免動脈血回流至心室。第一心音主要與房室瓣關閉有關，第二心音主要與半月瓣關閉有關。","瓣膜由壓力差被動開關，不是靠瓣膜主動收縮；瓣膜關閉方向取決於兩側壓力。"],
["血壓調節與微循環（Blood Pressure and Microcirculation）","動脈血壓受到心輸出量與周邊血管阻力共同影響。小動脈平滑肌收縮會提高阻力；舒張則降低阻力。毛細血管是物質交換主要場所，液體進出受到靜水壓、膠體滲透壓與淋巴回流影響。靜脈具有較高順應性，骨骼肌幫浦與呼吸幫浦可協助靜脈回流。","血壓不等同於血流量；血流也取決於壓力差與血管阻力。"]
);
chapters[13].terms.push("Sinoatrial node","Atrioventricular node","Bundle of His","Purkinje fibers","Electrocardiogram (ECG)","Depolarization","Repolarization","Cardiac cycle","Atrioventricular valve","Semilunar valve","Cardiac output","Peripheral resistance","Capillary exchange","Lymphatic return");
chapters[14].sections.push(
["激素受器與訊息傳遞（Hormone Receptors and Signal Transduction）","水溶性激素（如胜肽激素與兒茶酚胺）通常無法直接穿過脂雙層，會與細胞膜受器結合，啟動 G 蛋白、第二訊息分子（second messenger）或蛋白激酶級聯反應。脂溶性激素（如類固醇激素）則可穿過細胞膜，與細胞質或細胞核內受器結合，調整特定基因的轉錄。","同一激素可能在不同細胞產生不同反應，因為標的細胞的受器種類、訊息蛋白與基因表現不同。"],
["負回饋、正回饋與內分泌軸（Feedback Regulation）","負回饋（negative feedback）會讓生理變化朝設定範圍回復，例如甲狀腺激素抑制 TRH 與 TSH 分泌。正回饋（positive feedback）則放大原始反應，通常在特定事件結束後停止，例如分娩時催產素促進子宮收縮。下視丘與腦下垂體可整合神經與內分泌訊號，控制多個周邊腺體。","負回饋不等於抑制所有分泌；它是讓系統輸出抵消偏離的變化。"],
["血糖恆定與胰島調節（Blood Glucose Homeostasis）","血糖升高時，胰臟 β 細胞分泌胰島素，促進骨骼肌與脂肪細胞攝取葡萄糖、肝臟合成肝醣並抑制肝糖輸出。血糖降低時，α 細胞分泌升糖素，促進肝醣分解與糖質新生。腎上腺素與皮質醇也能在壓力或禁食狀態協助提高血糖。","胰島素與升糖素主要由胰島不同細胞分泌，作用方向大致相反，但兩者並非唯一的血糖調控因子。"],
["鈣離子與礦物質恆定（Calcium and Mineral Homeostasis）","副甲狀腺素（PTH）在血鈣降低時分泌，促進骨骼釋放鈣、腎臟增加鈣再吸收，並促進活性維生素 D 形成以增加腸道鈣吸收。降鈣素可抑制破骨細胞活性，但在成人日常血鈣恆定中的角色通常較 PTH 小。","血鈣調節同時涉及骨骼、腎臟與腸道，不能只用骨骼儲存鈣來解釋。"]
);
chapters[14].terms.push("Target cell","Membrane receptor","Intracellular receptor","Second messenger","G protein","Protein kinase cascade","Negative feedback","Positive feedback","Thyroid-stimulating hormone (TSH)","Insulin","Glucagon","Parathyroid hormone (PTH)","Calcitonin");
chapters[15].sections.push(
["腎元各區段的運輸功能（Segmental Transport in the Nephron）","近曲小管（proximal tubule）大量再吸收水、鈉、葡萄糖、胺基酸與碳酸氫根；亨利氏環降支對水較通透，升支則主動或被動運輸鹽類且對水通透性低；遠曲小管與集尿管依激素訊號調整離子與水的再吸收。不同區段的上皮轉運蛋白決定尿液最終組成。","腎小球濾過是血漿小分子進入腎小囊；再吸收是物質回到血液；分泌則是物質由血液進入腎小管液。"],
["腎髓質滲透梯度與逆流倍增（Medullary Osmotic Gradient）","亨利氏環與直血管共同維持腎髓質由外向內逐漸升高的滲透濃度。升支排出 NaCl、但水不易通過；降支水分外移，使管液逐漸濃縮。直血管以逆流交換減少梯度流失。集尿管在抗利尿激素作用下增加水通透性，使水沿滲透梯度回到組織與血液。","逆流倍增主要建立髓質梯度；逆流交換則有助維持梯度，兩者不可混為一談。"],
["抗利尿激素、醛固酮與腎臟調節（ADH, Aldosterone and Renal Regulation）","抗利尿激素（ADH/vasopressin）作用於集尿管主細胞，使 aquaporin-2 水通道插入頂端膜，提高水再吸收。醛固酮（aldosterone）促進遠端腎元鈉再吸收與鉀分泌，水可隨鈉保留而增加體液量。腎素—血管張力素—醛固酮系統（RAAS）會在腎灌流或有效循環血量下降時啟動。","ADH 主要調整水通透性；醛固酮主要調整鈉與鉀運輸，兩者作用位置與機制不同。"],
["腎功能指標與酸鹼平衡（Renal Function and Acid–Base Balance）","腎絲球過濾率（GFR）反映單位時間內腎小球濾過量，會受到腎血流、入球與出球小動脈阻力及濾過膜狀態影響。腎臟透過再吸收碳酸氫根、分泌氫離子及產生新碳酸氫根參與長期酸鹼平衡。肌酸酐（creatinine）常用於估算 GFR，但仍會受肌肉量等因素影響。","GFR 下降不一定能單靠單次肌酸酐數值判定原因；需結合時間變化、尿液與臨床資訊。"]
);
chapters[15].terms.push("Proximal tubule","Loop of Henle","Descending limb","Ascending limb","Collecting duct","Countercurrent multiplier","Countercurrent exchanger","Aquaporin-2","Aldosterone","Renin–angiotensin–aldosterone system (RAAS)","Glomerular filtration rate (GFR)","Creatinine","Acid–base balance");

chapters[16].sections.push(
["神經元結構與膠細胞（Neuron and Glial Cells）","典型神經元包含樹突、細胞體、軸突與突觸末端。樹突主要接收訊號，軸突將動作電位傳向末端。中樞神經系統的星狀膠細胞、少突膠細胞、小膠細胞與室管膜細胞，以及周邊神經系統的許旺細胞與衛星細胞，分別參與支持、髓鞘形成、免疫防禦與環境調節。","神經膠細胞不是單純填充物；它們會影響神經元代謝、訊號傳遞與修復。"],
["動作電位與不應期（Action Potential and Refractory Period）","當膜電位達到閾值，電壓閘控 Na⁺通道開啟，使 Na⁺內流並造成去極化；接著 Na⁺通道失活、K⁺通道開啟，K⁺外流使膜電位再極化。絕對不應期內難以再次產生動作電位；相對不應期則需要較強刺激。髓鞘與郎飛結使動作電位呈跳躍式傳導。","動作電位振幅遵循全有或全無原則；刺激強度通常以放電頻率等方式編碼。"],
["突觸整合與神經傳遞物質（Synaptic Integration and Neurotransmitters）","化學突觸中，動作電位抵達突觸前末端會開啟電壓閘控 Ca²⁺通道，促使突觸小泡釋放神經傳遞物質。傳遞物質與突觸後受器結合，可產生興奮性或抑制性突觸後電位。神經元會整合多個突觸輸入，若軸丘附近膜電位達閾值便可能產生動作電位。","興奮性突觸後電位不一定單獨引發動作電位；神經元會整合時間與空間上的多個訊號。"]
);
chapters[16].terms.push("Dendrite","Axon","Astrocyte","Oligodendrocyte","Microglia","Schwann cell","Myelin sheath","Node of Ranvier","Threshold","Absolute refractory period","Relative refractory period","Synaptic vesicle","Excitatory postsynaptic potential","Inhibitory postsynaptic potential");
chapters[17].sections.push(
["先天免疫的細胞與發炎反應（Innate Immune Cells and Inflammation）","先天免疫由皮膚、黏膜、吞噬細胞、自然殺手細胞、補體與發炎反應共同構成。巨噬細胞與嗜中性球可吞噬病原體；樹突細胞能攝取抗原並啟動後天免疫；自然殺手細胞可辨認部分受感染或異常細胞。發炎時血管通透性增加，免疫細胞更容易進入組織。","先天免疫反應較快速，辨認常見病原相關模式；不代表它完全沒有辨識專一性。"],
["抗原呈現與 MHC（Antigen Presentation and MHC）","抗原呈現細胞可將抗原片段與主要組織相容性複合體（MHC）呈現在細胞表面。MHC I 常呈現細胞內來源胜肽給 CD8⁺細胞毒性 T 細胞辨認；MHC II 常呈現吞噬或內吞來源抗原給 CD4⁺輔助型 T 細胞辨認。T 細胞受器辨識抗原胜肽—MHC 複合體後，仍需適當共刺激訊號才能完整活化。","MHC I 與 MHC II 的來源路徑及主要 T 細胞類型不同，是免疫學核心比較。"],
["體液免疫、細胞媒介免疫與免疫記憶（Humoral and Cell-mediated Immunity）","B 細胞在適當訊號下可分化為漿細胞並分泌抗體；抗體可中和毒素或病毒、促進調理作用與補體活化。CD8⁺ T 細胞可辨認並清除帶有特定抗原的感染細胞；記憶 B、T 細胞則使再次接觸相同抗原時反應更快。疫苗藉安全方式建立免疫記憶，但保護效果會受病原變異與時間影響。","抗體主要在細胞外液中辨識抗原；細胞媒介免疫對清除受感染細胞很重要。"]
);
chapters[17].terms.push("Neutrophil","Macrophage","Dendritic cell","Natural killer cell","Inflammation","Complement system","Antigen-presenting cell","MHC class I","MHC class II","CD4 T cell","CD8 T cell","Plasma cell","Opsonization","Co-stimulation");
chapters[18].sections.push(
["配子形成與生殖軸調控（Gamete Formation and Reproductive Axis）","人類生殖功能受到下視丘—腦下垂體—性腺軸（HPG axis）調控。下視丘分泌 GnRH，促使腦下垂體前葉分泌 FSH 與 LH；兩者作用於性腺，調節配子形成與性激素分泌。男性精子形成持續進行；女性卵母細胞發育具有週期性，排卵與黃體形成受到激素調節。","FSH、LH 的作用會因性別與生殖階段不同而異；不要將所有性激素調控簡化成單一路徑。"],
["月經週期與卵巢週期（Menstrual and Ovarian Cycles）","卵巢週期可分為濾泡期、排卵與黃體期；子宮內膜則經歷月經期、增生期與分泌期。濾泡發育時雌激素逐漸增加；持續高雌激素可造成正回饋，引發 LH 高峰與排卵。排卵後黃體分泌黃體素與雌激素，使子宮內膜維持適合著床的狀態。","排卵通常發生於 LH surge 之後；月經週期長短存在個體差異，不應把固定天數當成所有人的規律。"],
["受精、著床與胎盤功能（Fertilization, Implantation and Placenta）","受精通常發生於輸卵管，精子與卵細胞融合形成合子。早期胚胎經卵裂形成桑椹胚與囊胚；囊胚著床於子宮內膜後，滋養層參與胎盤形成。胎盤提供母體與胚胎間氧氣、養分及代謝廢物交換，也分泌維持妊娠的激素；母體與胎兒血液通常不直接大量混合。","胎盤是交換與內分泌器官，不是胎兒血液直接流入母體血液的開放混合空間。"]
);
chapters[18].terms.push("Hypothalamic-pituitary-gonadal axis","GnRH","FSH","LH","Follicular phase","Ovulation","Luteal phase","Endometrium","LH surge","Corpus luteum","Fertilization","Cleavage","Morula","Blastocyst","Implantation","Placenta");
chapters[21].sections.push(
["突變、基因流與遺傳漂變（Mutation, Gene Flow and Genetic Drift）","突變提供新的等位基因來源；基因流（gene flow）透過個體遷移或配子移動，使族群間等位基因交換；遺傳漂變（genetic drift）則是有限族群中等位基因頻率因隨機抽樣而改變。漂變在小族群中特別明顯，可造成瓶頸效應或創始者效應。","天擇具有與繁殖成功相關的非隨機差異；遺傳漂變則是等位基因頻率的隨機變動。"],
["天擇型態與適存度（Modes of Selection and Fitness）","穩定化天擇偏好中間表型；方向性天擇使表型分布往某一方向移動；分裂式天擇偏好兩端表型，可能增加族群分化。適存度（fitness）是個體對下一代基因庫的相對貢獻，不等同於體型、力量或壽命。","自然選擇作用於個體表型，但演化結果表現在族群等位基因頻率的世代變化。"],
["物種形成與生殖隔離（Speciation and Reproductive Isolation）","物種形成常涉及基因流減少及族群間遺傳差異累積。地理隔離可使族群分開演化；生殖隔離可分為合子前障礙，如時間、行為、機械或配子隔離，以及合子後障礙，如雜種存活率或生殖能力降低。物種形成不一定都需要明顯地理屏障。","生殖隔離是物種形成的重要判準之一；單純外觀不同不一定代表已形成不同物種。"]
);
chapters[21].terms.push("Mutation","Gene flow","Genetic drift","Bottleneck effect","Founder effect","Stabilizing selection","Directional selection","Disruptive selection","Fitness","Reproductive isolation","Prezygotic barrier","Postzygotic barrier","Speciation");
chapters[22].sections.push(
["分類學、演化支與共享衍徵（Taxonomy and Cladistics）","支序分類學（cladistics）依共享衍徵（shared derived characters）推測親緣關係，形成演化支（clade）。一個完整演化支包含共同祖先及其所有後代。相似特徵可能源自共同祖先，也可能因趨同演化獨立形成，因此需搭配多項形態與分子證據判斷。","相似不必然代表親緣最近；同源構造與同功構造要依演化來源區分。"],
["分子系統學與分子鐘（Molecular Phylogeny and Molecular Clock）","DNA、RNA 與蛋白質序列可用來比較物種間的演化關係。序列差異較少通常表示共同祖先較近，但需考慮突變速率、自然選擇、基因重組及族群歷史。分子鐘以特定分子變化速率估算分歧時間，必須透過化石或地質事件校準，且不同基因的速率可能不同。","分子鐘是估計模型，不是所有基因都以固定速率累積突變。"],
["三域系統與內共生證據（Three Domains and Endosymbiosis）","三域系統將生命分為細菌域（Bacteria）、古菌域（Archaea）與真核域（Eukarya）。古菌在分子與細胞機制上具有獨特性，不能簡單視為特殊細菌。粒線體與葉綠體的內共生起源，則提供真核細胞演化的重要線索。","細菌與古菌都屬原核生物，但兩者在膜脂、細胞壁與分子機制上存在差異。"]
);
chapters[22].terms.push("Cladistics","Clade","Shared derived character","Homology","Analogy","Convergent evolution","Molecular phylogeny","Molecular clock","Calibration","Bacteria","Archaea","Eukarya");
chapters[23].sections.push(
["族群成長模型與環境容納量（Population Growth and Carrying Capacity）","理想條件下，族群可呈指數成長（exponential growth）；資源有限時，成長逐漸受密度制約，常以邏輯斯成長（logistic growth）描述，環境容納量（carrying capacity, K）代表環境可長期支持的族群規模。出生率、死亡率、遷入與遷出共同決定族群數量變化。","K 不是永遠固定的數值；氣候、資源與棲地變化都可能使環境容納量改變。"],
["群集結構與交互作用網絡（Community Structure and Interaction Networks）","群集包含同一地區不同物種族群，物種豐富度（richness）與均勻度（evenness）可描述多樣性。捕食、競爭、寄生、互利與片利共生會影響族群分布。食物網比單一食物鏈更能呈現能量傳遞的多重路徑；關鍵物種的消失可能引發營養階層連鎖效應。","物種數量多不一定代表群集均勻度高；優勢種可能占據大部分個體數。"],
["生態系生產力與碳氮循環（Productivity and Biogeochemical Cycles）","初級生產者將無機碳固定為有機物。總初級生產力（GPP）扣除生產者自身呼吸消耗後，得到淨初級生產力（NPP），可供生長與其他營養階層利用。碳循環涉及光合作用、呼吸、分解與燃燒；氮循環包含固氮、硝化、同化與反硝化等微生物作用。","能量沿營養階層單向流動並逐步散失；物質則透過生物地球化學循環再利用。"],
["保育生物學與生態韌性（Conservation Biology and Resilience）","生物多樣性受到棲地破碎化、外來種、污染、過度利用與氣候變遷等威脅。保育策略可包含棲地保護與復育、生態廊道、入侵種管理及永續資源利用。生態韌性（resilience）描述系統受到干擾後維持或恢復主要功能的能力；物種多樣性與功能冗餘可能提高部分生態系的韌性。","保育決策需同時考慮生態證據、在地社群、長期監測與管理成本。"]
);
chapters[23].terms.push("Exponential growth","Logistic growth","Carrying capacity","Density-dependent factor","Species richness","Evenness","Food web","Trophic cascade","Gross primary productivity","Net primary productivity","Nitrogen fixation","Nitrification","Denitrification","Resilience","Habitat fragmentation");
chapters[24].sections.push(
["變因控制、對照與重複（Variables, Controls and Replication）","實驗設計需明確定義自變因（independent variable）、依變因（dependent variable）與控制變因（controlled variables）。對照組提供比較基準；隨機分派可降低系統性偏差；生物學重複（biological replicates）可評估個體間變異，技術重複（technical replicates）則檢查測量流程穩定性。","增加同一樣本的技術重複不能取代增加獨立生物樣本；樣本數需配合研究問題與變異程度規劃。"],
["抽樣、偏差與統計推論（Sampling, Bias and Statistical Inference）","隨機抽樣可降低選樣偏差；盲法可減少觀察者期待影響測量。平均數容易受極端值影響，中位數較能描述偏態資料；標準差與四分位距可描述資料散布。統計顯著性不等於生物學重要性，效果量與信賴區間有助理解差異大小與估計不確定性。","p 值不是虛無假設為真的機率，也不代表結果有多重要；需同時看研究設計與效果量。"],
["圖表判讀與資料視覺化（Graph Interpretation and Data Visualization）","作圖前需確認變數型態與測量尺度。連續變數常用散布圖或折線圖呈現關係與趨勢；類別比較可用適當長條圖；時間序列需保留時間順序。座標軸需標示單位，避免截斷座標造成誤導；誤差棒需說明代表標準差、標準誤或信賴區間。","看圖先確認 x、y 軸、單位、樣本數與誤差棒定義，再描述趨勢，不要先猜因果。"]
);
chapters[24].terms.push("Independent variable","Dependent variable","Controlled variable","Control group","Randomization","Biological replicate","Technical replicate","Sampling bias","Blinding","Standard deviation","Standard error","Confidence interval","Effect size","Statistical significance","Data visualization");


// Comprehensive high-school elective digestion curriculum
chapters[11].sections.push(
["消化道壁的組織構造與功能分工（Layers of the Alimentary Canal）","消化道從食道至大腸大致具有黏膜層（mucosa）、黏膜下層（submucosa）、肌肉層（muscularis externa）與漿膜或外膜（serosa / adventitia）。黏膜層包含上皮、固有層與黏膜肌層，負責分泌、保護與吸收；黏膜下層含血管、淋巴管及神經叢；肌肉層通常由內環肌與外縱肌組成，藉協調收縮推動內容物。不同區段會依功能調整上皮與腺體構造，例如胃有胃腺，小腸有絨毛，大腸則沒有典型絨毛。","消化道不是一條單純的肌肉管。黏膜負責與腔內物質交換，肌肉層負責推進與混合；小腸絨毛屬黏膜構造。"],
["吞嚥、食道運輸與蠕動（Swallowing and Peristalsis）","吞嚥分為口腔期、咽期與食道期。咽期中軟顎上抬以避免食物進入鼻腔，喉部上移且會厭協助保護呼吸道入口。食道以蠕動（peristalsis）將食團送往胃；蠕動是腸壁環狀肌與縱向肌協調收縮形成的推進波。胃與小腸也會出現混合性收縮，使食物與消化液充分接觸。","蠕動的重點是推進方向性的肌肉活動；分節運動（segmentation）主要用來混合小腸內容物，不等同於單向推進。"],
["胃的儲存、攪拌與胃排空（Gastric Motility and Emptying）","胃近端可舒張以暫存食物，胃體與胃竇的收縮將食物研磨並與胃液混合形成食糜（chyme）。幽門括約肌調節食糜進入十二指腸的速度。高脂肪或高能量食糜通常會延緩胃排空；十二指腸的酸度、脂質與滲透壓訊號可透過神經及腸道激素回饋調節胃運動。","胃排空不是胃單方面決定；小腸會依接收與消化能力回饋調節進入的速度。"],
["胃腺細胞與胃液分泌調控（Gastric Cells and Acid Secretion）","胃底腺與胃體腺含壁細胞（parietal cells）、主細胞（chief cells）、黏液頸細胞及腸內分泌細胞。壁細胞分泌 HCl 與內在因子（intrinsic factor）；主細胞分泌胃蛋白酶原；黏液細胞分泌黏液與碳酸氫根。胃酸分泌受到乙醯膽鹼（ACh）、胃泌素（gastrin）與組織胺（histamine）促進，生長抑素（somatostatin）等訊號可抑制。","內在因子協助維生素 B12 在迴腸吸收；胃酸可活化胃蛋白酶原並提供低 pH，但真正水解胜肽鍵的是胃蛋白酶。"],
["胃酸分泌的三階段（Cephalic, Gastric and Intestinal Phases）","胃液分泌可概分為頭期（cephalic phase）、胃期（gastric phase）與腸期（intestinal phase）。食物的視覺、氣味、味覺及思考可經迷走神經啟動頭期；食物進入胃後，胃擴張及胜肽等訊號促進胃泌素與胃酸分泌；食糜進入小腸後，腸道神經與激素會依內容物調節胃分泌及排空，通常具有抑制胃活動、保護小腸的作用。","胃期是胃酸分泌的重要階段；腸期並非只會促進分泌，也包含對胃排空的抑制性回饋。"],
["醣類消化：由多醣到單醣（Carbohydrate Digestion）","澱粉由直鏈澱粉（amylose）與支鏈澱粉（amylopectin）構成，唾液澱粉酶先水解部分 α-1,4 糖苷鍵，產生較短寡糖、麥芽糖與麥芽三糖。胃酸會使唾液澱粉酶逐漸失活；胰澱粉酶在小腸繼續分解。刷狀緣酵素包括麥芽糖酶－葡萄糖澱粉酶複合酵素（maltase–glucoamylase）、蔗糖酶－異麥芽糖酶複合酵素（sucrase–isomaltase）與乳糖酶，將雙醣及寡糖分解為可吸收單醣。纖維素因人體缺乏纖維素酶，不能由人體自身完全消化。","澱粉的最終可吸收產物以葡萄糖為主；蔗糖分解為葡萄糖與果糖，乳糖分解為葡萄糖與半乳糖。"],
["蛋白質消化：胃與小腸的蛋白酶（Protein Digestion）","胃酸使蛋白質變性並促進胃蛋白酶原活化。胃蛋白酶是內切酶（endopeptidase），可切斷多肽鏈內部的胜肽鍵。小腸中的胰蛋白酶、糜蛋白酶與彈性蛋白酶等內切酶，配合羧肽酶等外切酶（exopeptidase），將多肽分解成較短胜肽與胺基酸；刷狀緣及細胞內胜肽酶完成後續分解。","內切酶切斷多肽鏈內部；外切酶從末端逐步釋出胺基酸。蛋白質通常不是在胃中就完全分解成胺基酸。"],
["蛋白酶原活化與胰臟自我保護（Zymogen Activation）","胰臟腺泡細胞分泌多種蛋白酶原，包括 trypsinogen、chymotrypsinogen 與 procarboxypeptidase。十二指腸刷狀緣的 enteropeptidase 活化 trypsinogen 成 trypsin；trypsin 再活化其他酵素原，形成級聯反應。胰臟也具有胰蛋白酶抑制因子等保護機制，降低酵素在胰臟內過早活化的風險。","胰蛋白酶是活化多種胰蛋白酶原的重要樞紐；胰臟分泌酵素原可避免分泌細胞被蛋白酶消化。"],
["脂質消化：乳化、脂肪酶與微膠粒（Lipid Digestion）","膽鹽（bile salts）具有親水與疏水區域，可將大脂肪滴分散成較小脂滴，增加脂肪酶接觸面積。胰脂肪酶在輔脂酶（colipase）協助下，主要將三酸甘油酯分解成 2-單酸甘油酯與游離脂肪酸。這些產物與膽鹽形成混合微膠粒（mixed micelles），協助脂質抵達腸上皮細胞表面。","乳化是物理性分散，不是把脂肪水解成小分子；脂肪酶才負責水解酯鍵。微膠粒與乳糜微粒是不同構造。"],
["乳糜微粒形成與脂質運輸（Chylomicron Assembly）","長鏈脂肪酸與單酸甘油酯進入腸上皮細胞後，在滑面內質網重新合成三酸甘油酯，並與膽固醇、磷脂及載脂蛋白組裝成乳糜微粒（chylomicron）。乳糜微粒經胞吐進入絨毛中央乳糜管，再經淋巴管、胸管進入鎖骨下靜脈附近的血液循環。短鏈及部分中鏈脂肪酸較易直接進入門脈血液，與長鏈脂肪酸路徑不同。","微膠粒在腸腔中協助運送脂質至細胞表面；乳糜微粒是在腸上皮細胞內組裝、負責後續運輸的脂蛋白顆粒。"],
["核酸消化與核苷酸吸收（Nucleic Acid Digestion）","食物中的 DNA 與 RNA 可由胰臟核酸酶（ribonuclease、deoxyribonuclease）分解成較短核酸片段；小腸刷狀緣的核苷酸酶與核苷酶再將其分解為含氮鹼基、戊糖及磷酸等成分，經腸上皮吸收與再利用。核酸消化與醣類、蛋白質及脂質消化一樣，涉及水解反應。","胰液不只有澱粉酶、脂肪酶與蛋白酶，也含核酸酶；這是進階題目常補充的內容。"],
["胰液、膽汁與腸液的整合（Pancreatic Juice, Bile and Intestinal Juice）","胰液由胰臟外分泌部送入十二指腸，含消化酵素與碳酸氫根。碳酸氫根中和胃酸，使小腸環境較適合胰酵素作用。膽汁由肝臟製造，經膽管進入十二指腸或先儲存在膽囊；膽汁不含負責水解養分的消化酵素。腸液與刷狀緣酵素協助完成最後分解，腸腺也分泌水與電解質。","胰臟同時具有外分泌與內分泌功能：外分泌提供消化液，胰島內分泌細胞分泌胰島素、升糖素等激素。"],
["小腸吸收表面積與上皮細胞（Surface Area and Enterocytes）","小腸的環狀皺襞（plicae circulares）、絨毛（villi）與微絨毛（microvilli）逐層擴大吸收面積。吸收細胞（enterocytes）頂端的微絨毛形成刷狀緣，帶有多種末端消化酵素及運輸蛋白。杯狀細胞（goblet cells）分泌黏液；絨毛固有層含微血管、免疫細胞及乳糜管。小腸長度、皺襞及絨毛共同延長養分與上皮接觸的機會。","絨毛是組織層級的突起；微絨毛是細胞膜的微小突起。兩者不能互換使用。"],
["單醣吸收的膜運輸機制（Monosaccharide Transport）","葡萄糖與半乳糖從腸腔側經 SGLT1 與 Na⁺共同運輸進入腸上皮細胞；此為次級主動運輸，因其能量來自 Na⁺電化學梯度。基底外側膜的 Na⁺/K⁺-ATPase 消耗 ATP，將 Na⁺排出細胞以維持梯度。果糖經 GLUT5 促進性擴散進入細胞；三種單醣可經 GLUT2 等路徑離開細胞，進入組織液及微血管。","SGLT1 不直接使用 ATP；Na⁺/K⁺-ATPase 才直接水解 ATP。這是區分初級與次級主動運輸的經典考點。"],
["胺基酸與小胜肽吸收（Amino Acid and Peptide Transport）","不同胺基酸使用具有選擇性的載體進入腸上皮細胞，部分載體與 Na⁺共同運輸。二胜肽與三胜肽可經 PepT1 與 H⁺共同運輸進入細胞，再由細胞內胜肽酶分解成胺基酸。胺基酸最後經基底外側膜載體進入組織液與微血管，經肝門靜脈送往肝臟。","腸腔中的蛋白質需先經消化；小胜肽也能被吸收，不是所有蛋白質都必須在腸腔中先完全變成單一胺基酸。"],
["水、電解質與維生素吸收（Water, Electrolytes and Vitamins）","水主要依滲透梯度跨越腸上皮，溶質吸收可建立水分移動的梯度。鈉、氯等電解質透過通道、載體與細胞間路徑吸收。脂溶性維生素 A、D、E、K 通常與膳食脂質及微膠粒吸收有關；水溶性維生素多經特定載體吸收，維生素 B12 則需與胃壁細胞分泌的內在因子結合，主要在迴腸吸收。","維生素 B12 的吸收位置與內在因子是常考整合題；脂溶性維生素吸收可能受脂肪消化與膽汁供應影響。"],
["大腸、腸道菌群與短鏈脂肪酸（Colon and Gut Microbiota）","大腸吸收剩餘水分與電解質，並將內容物逐漸濃縮成糞便。腸道菌群可發酵部分膳食纖維及未消化碳水化合物，產生乙酸、丙酸與丁酸等短鏈脂肪酸（short-chain fatty acids, SCFAs）。短鏈脂肪酸可被結腸細胞利用，也會影響腸道環境及宿主代謝。腸道黏膜、黏液層及免疫組織共同形成腸道防禦。","膳食纖維不等於完全沒有生理作用；部分可被腸道菌發酵，產生可利用的短鏈脂肪酸。"],
["消化激素比較：Gastrin、Secretin 與 CCK（GI Hormones）","胃泌素（gastrin）由胃竇 G 細胞分泌，促進胃酸分泌與胃黏膜活動。分泌素（secretin）由十二指腸 S 細胞分泌，遇酸性食糜時促進胰臟分泌富含 HCO₃⁻的液體。膽囊收縮素（cholecystokinin, CCK）由小腸 I 細胞分泌，受到脂肪酸與胺基酸刺激，可促進胰酵素分泌、膽囊收縮，並延緩胃排空。","Secretin 著重中和酸的碳酸氫根；CCK 著重胰消化酵素與膽囊排膽汁。兩者常一起作用但功能不同。"],
["其他胃腸訊號與神經調節（Additional GI Regulation）","腸胃道受腸神經系統（enteric nervous system）、副交感與交感神經調節。乙醯膽鹼常促進胃腸運動與分泌；交感神經活化通常抑制消化道活動。胃抑制胜肽（GIP）與 GLP-1 等腸泌素可在營養進入小腸後促進葡萄糖依賴性胰島素分泌，並參與胃排空及食慾調節。","腸胃調節不是單一激素控制；局部神經反射、腸道激素及自律神經會共同整合。"],
["肝臟的代謝整合與解毒（Liver as a Metabolic Hub）","肝臟接收肝門靜脈帶來的吸收後養分，調節血糖並處理胺基酸、脂質與藥物等物質。餐後可合成肝醣與脂質；空腹時可進行肝醣分解及糖質新生。胺基酸脫胺作用產生的含氮廢物可經尿素循環轉成尿素。肝臟亦合成白蛋白及多種血漿蛋白，製造膽汁並參與膽紅素代謝。","肝臟不是只負責解毒；它是醣類、脂質、蛋白質代謝及血液成分調節的重要中心。"],
["膽鹽腸肝循環（Enterohepatic Circulation）","膽鹽由肝細胞製造並隨膽汁排入腸道，協助脂質消化。大部分膽鹽在迴腸末端再吸收，經門脈回到肝臟，由肝細胞攝取後再次分泌至膽汁，稱為腸肝循環（enterohepatic circulation）。這種回收機制可減少膽鹽流失，維持脂質消化所需的膽鹽庫存。","肝臟製造膽汁，膽囊儲存及濃縮；膽鹽主要在迴腸回收，不是由胃吸收。"],
["消化與吸收的整合比較（Integrated Nutrient Fate）","醣類消化成單醣，蛋白質消化成胺基酸及可吸收小胜肽，核酸分解成核苷酸相關成分；這些物質主要經小腸上皮進入微血管，再由肝門靜脈送往肝臟。多數長鏈脂質經腸上皮重新組裝成乳糜微粒，進入乳糜管與淋巴，再回到血液循環。水、離子及維生素則依各自載體與理化性質吸收。","先判斷養分的化學性質，再判斷其消化產物與運輸路徑；不要把所有營養物質都畫成先經肝門靜脈。"],
["消化生理的實驗設計與資料判讀（Experimental Design）","研究澱粉酶活性時，可操控 pH、溫度、底物濃度或酵素濃度，測量單位時間內澱粉減少或產物增加的速率。碘液可用於檢測澱粉是否仍存在；還原糖檢測可搭配適當試劑與加熱條件。實驗需設置不含酵素、煮沸酵素或適當 pH 對照，並控制反應時間、體積及酵素來源。","若要比較 pH 對酵素活性的影響，其他條件必須一致；單次顏色變化不能直接等同於精確反應速率。"],
["消化系統常見功能異常的機制（Physiological Disorders）","乳糖酶不足會使乳糖留在腸腔，增加滲透壓並被菌群發酵，可能造成腹脹與腹瀉。膽汁流入受阻可能影響脂質與脂溶性維生素吸收；胰臟外分泌不足會降低多類養分消化效率；小腸絨毛受損則會減少吸收表面積。理解機制時，應區分酵素缺乏、膽汁不足、上皮損傷與運輸蛋白異常。","吸收不良可能來自不同層級；解題時先定位受影響的步驟，再推論哪些養分最可能受到影響。"]
);
chapters[11].sections.push(
["小腸的三大區段：十二指腸、空腸與迴腸（Duodenum, Jejunum and Ileum）","小腸由十二指腸（duodenum）、空腸（jejunum）及迴腸（ileum）構成。十二指腸接收胃排出的酸性食糜、胰液與膽汁，是中和胃酸及進行大量化學消化的重要區段；其黏膜下層可見十二指腸腺（Brunner's glands），分泌含碳酸氫根的黏液以保護黏膜。空腸具有明顯環狀皺襞與絨毛，是多種營養素吸收的重要區域。迴腸負責吸收膽鹽與維生素 B12－內在因子複合體，並含有集合淋巴小結（Peyer's patches），參與腸道免疫。三區段之間沒有完全銳利的分界，而是連續過渡。","十二指腸偏重接收與中和、空腸偏重廣泛吸收、迴腸特別要記住膽鹽與 B12 回收；不要把這些功能誤解成只有單一區段才能吸收某種養分。"],
["十二指腸如何中和胃酸（Neutralization of Gastric Acid）","胃排出的食糜具有低 pH，若直接長時間接觸小腸上皮會造成損傷，也不利多數胰酵素作用。十二指腸 S 細胞感受到酸性內容物後分泌 secretin，促使胰管細胞分泌富含 HCO₃⁻ 的液體；膽管與十二指腸腺分泌物也可協助中和。碳酸氫根與氫離子反應形成碳酸，之後轉為 CO₂ 與水。小腸腔內 pH 因而上升至較適合胰酵素作用的範圍。","胰臟腺泡細胞主要分泌消化酵素；胰管細胞主要提供富含碳酸氫根的水溶液。這是外分泌胰臟的細胞分工。"],
["十二指腸的胰液輸入與膽汁輸入（Pancreatic and Biliary Delivery）","胰液經胰管送入十二指腸；膽汁由肝細胞形成，經肝內與肝外膽管運送，部分先進入膽囊儲存、濃縮，再經膽囊管與總膽管排出。總膽管與主胰管常在接近十二指腸處匯合，經肝胰壺腹及括約肌調節流入。進食脂肪與蛋白質後，CCK 促進膽囊收縮及胰臟酵素分泌；secretin 則促進碳酸氫根分泌。","膽汁不是由胰臟製造，胰液也不是由肝臟製造；記清楚來源、運送管道及激素調節。"],
["小腸黏膜的組織學：皺襞、絨毛與隱窩（Intestinal Histology）","小腸內表面具有環狀皺襞、絨毛及微絨毛三個層級的表面積擴增構造。絨毛表面由單層柱狀上皮覆蓋，主要吸收細胞為 enterocytes，細胞頂端形成微絨毛刷狀緣；杯狀細胞分泌黏液。絨毛中央的固有層含毛細血管網、乳糜管、免疫細胞與結締組織。絨毛之間向下凹入形成腸腺／隱窩（intestinal crypts / crypts of Lieberkühn），含幹細胞、潘氏細胞及分泌細胞。幹細胞持續更新上皮；潘氏細胞可分泌抗菌物質，參與維持腸道屏障。","絨毛是黏膜表面向腔內突出的構造；腸腺是向黏膜深處凹入的構造。隱窩不是絨毛的另一個名稱。"],
["小腸上皮更新與腸道屏障（Epithelial Renewal and Barrier）","小腸上皮細胞由腸腺底部的幹細胞增殖產生，向絨毛頂端遷移並逐漸分化，最後脫落更新。緊密連結（tight junctions）限制細胞間隙的非選擇性通透；黏液層、抗菌胜肽、分泌型 IgA、潘氏細胞及腸道相關淋巴組織共同維護屏障。屏障必須在兩個任務間取得平衡：允許養分受控吸收，同時限制病原體與有害物質穿越。","小腸上皮不是永久不變的細胞層；快速更新有助修補磨損，但也使幹細胞分裂與分化調控十分重要。"],
["刷狀緣消化：最後一步在哪裡發生？（Brush-border Digestion）","胰澱粉酶將澱粉分解成麥芽糖、麥芽三糖及含 α-1,6 分支的寡糖；刷狀緣的 maltase-glucoamylase 與 sucrase-isomaltase 等複合酵素進一步產生葡萄糖。乳糖酶將乳糖分解為葡萄糖與半乳糖；蔗糖酶將蔗糖分解為葡萄糖與果糖。蛋白質方面，膜結合胜肽酶可將寡胜肽繼續切短。刷狀緣消化使產物在吸收細胞表面附近形成，能與運輸蛋白緊密銜接。","胰澱粉酶不能直接把所有澱粉完全變成葡萄糖；雙醣與分支寡糖仍需刷狀緣酵素完成消化。"],
["葡萄糖與半乳糖吸收：SGLT1 的完整能量鏈（SGLT1 and Secondary Active Transport）","腸腔側膜上的 SGLT1 將葡萄糖或半乳糖與 Na⁺共同帶入腸上皮細胞，利用 Na⁺由腸腔側進入細胞的電化學梯度。基底外側膜上的 Na⁺/K⁺-ATPase 每水解一分子 ATP，通常將 3 個 Na⁺送出、2 個 K⁺送入，維持細胞內低 Na⁺。因此 SGLT1 本身不直接水解 ATP，卻依賴幫浦建立的梯度，屬次級主動運輸。葡萄糖再經基底外側 GLUT2 進入組織液與微血管。","把整條因果鏈寫完整：ATP → Na⁺/K⁺-ATPase → Na⁺梯度 → SGLT1 共運輸 → 葡萄糖跨基底外側膜離開。"],
["果糖吸收與單醣出口（Fructose Transport and Basolateral Efflux）","果糖主要透過腸腔側 GLUT5 以促進性擴散進入 enterocyte，不與 Na⁺共同運輸。葡萄糖、半乳糖與果糖進入細胞後，主要經基底外側 GLUT2 進入組織液，再進入絨毛微血管。載體運輸具有專一性與飽和特性；當運輸蛋白數量有限時，增加腔內濃度不會讓運輸速率無限制上升。","GLUT5 是果糖吸收的重要腸腔側載體；SGLT1 負責葡萄糖與半乳糖的 Na⁺共同運輸。"],
["胺基酸、二胜肽與三胜肽的吸收（Amino Acid and Peptide Uptake）","游離胺基酸透過多類具選擇性的載體進入腸上皮細胞，部分系統利用 Na⁺梯度。二胜肽與三胜肽可經 PepT1 與 H⁺共同運輸進入細胞；細胞內胜肽酶將大部分小胜肽水解成胺基酸，再由基底外側載體送入固有層與微血管。H⁺梯度可由 Na⁺/H⁺交換等機制維持，並與 Na⁺梯度及細胞代謝相互連結。","吸收型態不只游離胺基酸；二胜肽與三胜肽也可先進入上皮細胞，再於細胞內完成水解。"],
["脂質跨越腸上皮：微膠粒到乳糜微粒（Micelles to Chylomicrons）","膽鹽形成的混合微膠粒可攜帶脂肪酸、單酸甘油酯、膽固醇及脂溶性維生素接近刷狀緣。脂質成分離開微膠粒並進入腸上皮細胞；膽鹽多留在腸腔，之後在迴腸回收。長鏈脂肪酸與單酸甘油酯在平滑內質網重新酯化，形成三酸甘油酯，再與膽固醇酯、磷脂及 ApoB-48 等組裝成乳糜微粒，經高基氏體加工後胞吐進入乳糜管。","微膠粒不是整顆穿入腸細胞；乳糜微粒也不是在腸腔中形成。兩者形成位置與任務不同。"],
["短鏈與中鏈脂肪酸的吸收差異（Short- and Medium-chain Fatty Acids）","短鏈及部分中鏈脂肪酸較具水溶性，可較容易由腸上皮進入絨毛微血管，經肝門靜脈運送；長鏈脂肪酸則較常重新合成三酸甘油酯並包裝成乳糜微粒，進入淋巴。實際運輸會受脂肪酸鏈長、食物組成及生理狀態影響。","題目若問一般長鏈膳食脂質，優先想到乳糜微粒與淋巴；不要把所有脂肪酸一律視為相同路徑。"],
["乳糜管、淋巴回流與胸管（Lacteals and Lymphatic Return）","乳糜管是位於小腸絨毛中央的盲端淋巴微管，接收腸上皮輸出的乳糜微粒。淋巴液沿腸繫膜淋巴管與較大的淋巴幹回流，最後多經胸管進入左側鎖骨下靜脈與內頸靜脈交會附近，回到靜脈循環。右上半身部分淋巴則經右淋巴導管回流。這條路徑使大型脂蛋白顆粒不必直接進入一般毛細血管。","長鏈脂質的典型路徑是腸上皮 → 乳糜管 → 淋巴 → 胸管 → 靜脈血；水溶性單醣與胺基酸則主要先進微血管。"],
["小腸水分與電解質吸收（Water and Electrolyte Absorption）","小腸每天接觸來自飲食與消化液的大量水分，絕大部分會在小腸被再吸收，剩餘部分進入大腸。水可經細胞間路徑及跨細胞路徑移動，方向受局部滲透梯度影響。Na⁺吸收可透過共同運輸、交換器及通道進行；Cl⁻常隨電化學梯度或與 Na⁺運輸耦合；K⁺與其他離子的移動則依區段及通道狀態而異。葡萄糖與 Na⁺共同吸收也能帶動水分吸收。","水不是由腸道主動幫浦直接抽取；水主要跟隨溶質吸收所建立的滲透梯度移動。"],
["鐵、鈣與維生素 B12 的特殊吸收（Iron, Calcium and Vitamin B12）","鐵主要在十二指腸及近端小腸吸收；非血基質鐵（non-heme iron）需先由 Fe³⁺還原成 Fe²⁺，再經 DMT1 進入腸上皮細胞，之後可儲存於 ferritin 或經 ferroportin 輸出至血液並與 transferrin 結合。鈣吸收可經細胞內受調控的跨細胞路徑，也可經細胞間路徑；活性維生素 D（calcitriol）可促進相關運輸蛋白表現。維生素 B12 先與胃內在因子結合，於迴腸末端由受器媒介方式吸收。","鐵吸收的調控與體內鐵儲存、發炎及 hepcidin 有關；B12 的吸收則特別依賴胃內在因子與迴腸受器。"],
["腸道免疫：派氏斑與 M 細胞（Gut-associated Lymphoid Tissue）","迴腸黏膜及黏膜下層可見派氏斑（Peyer's patches），屬腸道相關淋巴組織（GALT）。覆蓋淋巴濾泡的 M 細胞可將腸腔抗原取樣並送往下方免疫細胞；樹突細胞與其他抗原呈現細胞協助啟動適應性免疫。腸道免疫需辨識病原體，同時對食物抗原及共生菌維持適當耐受。","小腸不只是消化吸收器官，也是大型免疫界面；派氏斑在迴腸特別重要。"],
["小腸運動：分節、蠕動與移行性複合運動（Segmentation and Migrating Motor Complex）","分節運動由局部環狀肌交替收縮，將食糜來回混合，使其接觸消化液與黏膜；蠕動則形成向前推進的收縮波。兩餐之間，胃與小腸可出現移行性運動複合體（migrating motor complex, MMC），由近端向遠端移動，協助清除殘留內容物；胃動素（motilin）參與其調節。進食後 MMC 受到抑制，消化期的混合與推進模式增加。","分節運動主要混合，蠕動主要推進；MMC 常出現在空腹兩餐之間。"],
["小腸與大腸的功能比較（Small vs Large Intestine）","小腸具有絨毛與微絨毛，主要負責大部分養分及大量水分吸收；大腸沒有典型絨毛，具有較深腸腺與大量杯狀細胞，主要回收剩餘水分與電解質、形成及儲存糞便，並容納大量腸道菌群。大腸菌群發酵部分未消化碳水化合物，產生乙酸、丙酸與丁酸等短鏈脂肪酸。","不要把「大腸吸水」誤解成「小腸不吸水」；小腸其實吸收了大部分水分。"],
["小腸吸收障礙的定位與推論（Mechanistic Analysis of Malabsorption）","若刷狀緣乳糖酶不足，乳糖無法充分水解，會增加腸腔滲透負荷並被菌群發酵；若絨毛廣泛受損，醣類、胺基酸、脂質、維生素及水分等多種吸收都可能下降；若膽鹽供應不足或脂肪酶功能受損，脂質與脂溶性維生素吸收較易受影響；若末端迴腸功能受損，膽鹽與 B12 回收可能下降。分析題應由受損位置推回受影響機制與營養素。","症狀或單一檢驗結果通常不能單獨定位病因；生物考題重點是建立「構造—功能—結果」的推論鏈。"],
["小腸吸收實驗與圖表判讀（Experimental Analysis of Intestinal Absorption）","可利用不同濃度葡萄糖溶液比較上皮模型的吸收速率，觀察載體運輸是否出現飽和；加入 Na⁺梯度干擾條件可測試 SGLT1 相關運輸是否下降；比較有無膽鹽時脂質分散程度，可探討乳化對脂肪酶作用的影響。設計時需設定對照組、控制溫度與時間、使用重複樣本，並區分模型系統與人體生理的限制。","若曲線出現平台，可能代表載體數量或其他步驟成為限制因素；不能只憑曲線就斷言唯一分子機制。"]
);
chapters[11].diagram = ["食物由攝取到養分進入循環的整合流程","口腔：咀嚼、唾液澱粉酶啟動澱粉水解","食道：吞嚥與蠕動推進食團","胃：攪拌、HCl、pepsin，形成食糜","十二指腸：胰液 HCO₃⁻ 中和酸；膽汁乳化脂質","小腸刷狀緣：完成雙醣與小胜肽等末端消化","單醣／胺基酸 → 微血管 → 肝門靜脈 → 肝臟","長鏈脂質 → 乳糜微粒 → 乳糜管 → 淋巴 → 血液","大腸：回收水與電解質；菌群發酵部分纖維"];
chapters[11].table = [
["部位／構造","分泌物或關鍵構造","主要功能與考點"],
["口腔與唾液腺","唾液澱粉酶、黏液、HCO₃⁻","潤滑食物；開始澱粉消化"],
["食道","環狀肌、縱向肌","蠕動推進；主要不進行化學消化"],
["胃壁細胞","HCl、intrinsic factor","酸性環境；協助 B12 吸收"],
["胃主細胞","Pepsinogen","活化為 pepsin，開始蛋白質消化"],
["胰臟外分泌部","Amylase、lipase、protease、nuclease、HCO₃⁻","小腸主要酵素來源；中和胃酸"],
["肝臟／膽囊","Bile salts","肝臟製造、膽囊儲存濃縮；乳化脂質"],
["小腸刷狀緣","Maltase–glucoamylase complex、sucrase–isomaltase complex、lactase、peptidases","完成雙醣與小胜肽末端消化"],
["小腸絨毛","微血管、乳糜管","單醣／胺基酸進血液；長鏈脂質進淋巴"],
["大腸","菌群、黏液、電解質運輸","水與電解質回收；產生短鏈脂肪酸"]
];
chapters[11].terms.push("Alimentary canal","Mucosa","Submucosa","Muscularis externa","Serosa","Peristalsis","Segmentation","Swallowing","Gastric emptying","Gastric pit","Parietal cell","Chief cell","Intrinsic factor","Gastrin","Histamine","Somatostatin","Cephalic phase","Gastric phase","Intestinal phase","Amylose","Amylopectin","Maltase","Sucrase","Lactase","Cellulose","Endopeptidase","Exopeptidase","Chymotrypsin","Carboxypeptidase","Zymogen","Colipase","Mixed micelle","Triglyceride","Monoglyceride","Nuclease","Ribonuclease","Deoxyribonuclease","Enterocyte","Goblet cell","Plicae circulares","SGLT1","Na+/K+-ATPase","GLUT5","GLUT2","PepT1","Fat-soluble vitamin","Water-soluble vitamin","Vitamin B12","Short-chain fatty acid","GIP","GLP-1","Enterohepatic circulation","Lactose intolerance","Malabsorption","Chylomicron","Thoracic duct","Portal circulation");

chapters[11].visual = `<div class="bio-figures">
<figure class="bio-figure"><svg viewBox="0 0 760 260" role="img" aria-label="Small intestinal villus cross section"><rect x="8" y="8" width="744" height="244" rx="12" fill="#f8faf6" stroke="#d8e2d4"/><path d="M95 220 C70 155 110 55 220 38 C330 20 390 105 370 180 C355 230 270 240 220 238 Z" fill="#f2d1b9" stroke="#bd8b6b" stroke-width="3"/><path d="M130 205 C115 140 155 75 225 62 C295 49 340 110 335 166" fill="none" stroke="#b96f65" stroke-width="9" stroke-linecap="round"/><path d="M155 205 C145 145 180 95 230 84 C280 73 315 120 300 168" fill="none" stroke="#4d91bd" stroke-width="7" stroke-linecap="round"/><path d="M215 205 C190 160 220 125 250 124 C280 124 290 160 270 192" fill="none" stroke="#d4a044" stroke-width="10" stroke-linecap="round"/><g font-family="Arial,sans-serif" fill="#294236"><text x="425" y="48" font-size="17" font-weight="bold">小腸絨毛 Villus</text><text x="425" y="82" font-size="14">上皮細胞 Epithelium</text><path d="M415 86 L335 95" stroke="#4a7652" stroke-width="2"/><text x="425" y="119" font-size="14">微血管 Blood capillaries</text><path d="M415 123 L300 145" stroke="#4a7652" stroke-width="2"/><text x="425" y="156" font-size="14">乳糜管 Lacteal</text><path d="M415 160 L270 164" stroke="#4a7652" stroke-width="2"/><text x="425" y="193" font-size="14">杯狀細胞 Goblet cell</text><path d="M415 197 L365 210" stroke="#4a7652" stroke-width="2"/><text x="425" y="228" font-size="12">絨毛與微絨毛共同擴大吸收表面積。</text></g></svg><figcaption>圖 1｜小腸絨毛剖面示意。顯示上皮、微血管與乳糜管的相對位置，非實際比例。</figcaption></figure>
<figure class="bio-figure"><svg viewBox="0 0 760 205" role="img" aria-label="Nutrient absorption routes"><rect x="8" y="8" width="744" height="189" rx="12" fill="#f8faf6" stroke="#d8e2d4"/><g font-family="Arial,sans-serif" text-anchor="middle"><rect x="22" y="24" width="155" height="58" rx="8" fill="#e5f0df" stroke="#8baa7d"/><text x="99" y="47" font-size="14" fill="#294d35" font-weight="bold">單醣、胺基酸</text><text x="99" y="66" font-size="11" fill="#45634d">Monosaccharides / AA</text><rect x="211" y="24" width="145" height="58" rx="8" fill="#e5f0df" stroke="#8baa7d"/><text x="283" y="47" font-size="14" fill="#294d35" font-weight="bold">微血管</text><text x="283" y="66" font-size="11" fill="#45634d">Capillary</text><rect x="390" y="24" width="155" height="58" rx="8" fill="#e5f0df" stroke="#8baa7d"/><text x="467" y="47" font-size="14" fill="#294d35" font-weight="bold">肝門靜脈</text><text x="467" y="66" font-size="11" fill="#45634d">Hepatic portal vein</text><rect x="579" y="24" width="155" height="58" rx="8" fill="#d8e9d2" stroke="#8baa7d"/><text x="656" y="47" font-size="14" fill="#294d35" font-weight="bold">肝臟 Liver</text><text x="656" y="66" font-size="11" fill="#45634d">First-pass processing</text><path d="M177 53 H207 M356 53 H386 M545 53 H575" stroke="#487d55" stroke-width="3"/><rect x="22" y="119" width="155" height="58" rx="8" fill="#f8e8d9" stroke="#c69a72"/><text x="99" y="142" font-size="14" fill="#71482d" font-weight="bold">長鏈脂質</text><text x="99" y="161" font-size="11" fill="#805d43">Long-chain lipids</text><rect x="211" y="119" width="145" height="58" rx="8" fill="#f8e8d9" stroke="#c69a72"/><text x="283" y="142" font-size="14" fill="#71482d" font-weight="bold">乳糜微粒</text><text x="283" y="161" font-size="11" fill="#805d43">Chylomicrons</text><rect x="390" y="119" width="155" height="58" rx="8" fill="#f8e8d9" stroke="#c69a72"/><text x="467" y="142" font-size="14" fill="#71482d" font-weight="bold">乳糜管／淋巴</text><text x="467" y="161" font-size="11" fill="#805d43">Lacteal / Lymph</text><rect x="579" y="119" width="155" height="58" rx="8" fill="#f3dfcf" stroke="#c69a72"/><text x="656" y="142" font-size="14" fill="#71482d" font-weight="bold">血液循環</text><text x="656" y="161" font-size="11" fill="#805d43">Blood circulation</text><path d="M177 148 H207 M356 148 H386 M545 148 H575" stroke="#b47c4e" stroke-width="3"/></g></svg><figcaption>圖 2｜兩條主要吸收運輸路徑：水溶性養分先進門脈；多數長鏈脂質先進淋巴。</figcaption></figure>
<figure class="bio-figure"><svg viewBox="0 0 760 190" role="img" aria-label="Digestive enzyme locations"><rect x="8" y="8" width="744" height="174" rx="12" fill="#f8faf6" stroke="#d8e2d4"/><g font-family="Arial,sans-serif" text-anchor="middle"><rect x="24" y="28" width="215" height="130" rx="10" fill="#eaf1e5" stroke="#9bb48f"/><text x="131" y="55" font-size="16" font-weight="bold" fill="#294d35">口腔 Mouth</text><text x="131" y="83" font-size="13" fill="#294d35">唾液澱粉酶</text><text x="131" y="103" font-size="11" fill="#45634d">Salivary amylase</text><text x="131" y="132" font-size="12" fill="#45634d">澱粉開始分解</text><rect x="273" y="28" width="215" height="130" rx="10" fill="#f7e9e4" stroke="#c99a8d"/><text x="380" y="55" font-size="16" font-weight="bold" fill="#714238">胃 Stomach</text><text x="380" y="83" font-size="13" fill="#714238">胃蛋白酶 Pepsin</text><text x="380" y="103" font-size="11" fill="#80564e">酸性環境</text><text x="380" y="132" font-size="12" fill="#80564e">蛋白質 → 多肽</text><rect x="522" y="28" width="215" height="130" rx="10" fill="#e4edf4" stroke="#91adc3"/><text x="629" y="55" font-size="16" font-weight="bold" fill="#31536d">小腸 Small intestine</text><text x="629" y="83" font-size="13" fill="#31536d">胰澱粉酶、胰脂肪酶</text><text x="629" y="103" font-size="11" fill="#45647a">Pancreatic enzymes</text><text x="629" y="132" font-size="12" fill="#45647a">主要消化與吸收處</text></g></svg><figcaption>圖 3｜主要消化部位與酵素作用位置。</figcaption></figure>
</div>`;

chapters[11].visual += `
<section class="digestive-atlas">
<h3>Visual Atlas｜消化與吸收構造圖解</h3>
<p class="atlas-intro">從器官層級一路放大到細胞膜運輸。圖中以中英雙語標示，方便搭配英文題目複習。</p>
<div class="bio-figures digestive-gallery">
<figure class="bio-figure">
<span class="figure-label">01 · ORGAN LEVEL</span>
<svg viewBox="0 0 640 420" role="img" aria-label="Human digestive tract labeled diagram">
<rect x="2" y="2" width="636" height="416" rx="14" fill="#f8faf6" stroke="#d8e2d4"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M286 48 L286 112" stroke="#bd8b6b" stroke-width="17"/>
<path d="M286 112 C250 118 235 145 244 173 C253 202 289 205 314 185 C336 168 337 137 316 120" stroke="#c87967" stroke-width="20"/>
<path d="M315 184 C360 188 375 220 361 252 C348 281 318 289 288 278 C258 267 244 292 254 319 C263 343 301 350 334 334 C366 318 380 289 380 259" stroke="#c87967" stroke-width="13"/>
<path d="M260 218 C230 208 211 225 213 246 C215 268 236 276 256 264 C275 252 289 261 294 282 C299 304 324 307 339 292 C354 277 350 254 334 245" stroke="#d5a35b" stroke-width="10"/>
<path d="M260 218 C230 208 211 225 213 246 C215 268 236 276 256 264 C275 252 289 261 294 282 C299 304 324 307 339 292 C354 277 350 254 334 245" stroke="#d5a35b" stroke-width="4"/>
<path d="M236 204 C201 193 185 220 190 265 C195 310 222 347 260 354 L369 354 C407 347 431 310 436 265 C441 220 425 193 390 204" stroke="#7d9e72" stroke-width="13"/>
<path d="M286 354 L286 380" stroke="#7d9e72" stroke-width="13"/>
<path d="M286 380 L286 394" stroke="#7d9e72" stroke-width="13"/>
<path d="M357 129 C392 119 415 140 405 161 C397 180 369 181 353 165" stroke="#8eae72" stroke-width="17"/>
<path d="M352 172 C383 170 401 190 394 210" stroke="#d7ae58" stroke-width="13"/>
</g>
<g font-family="Arial,sans-serif" font-size="13" fill="#294236">
<text x="24" y="54" font-weight="bold">食道 Esophagus</text><path d="M145 50 L270 78" stroke="#66866b" stroke-width="1.5"/>
<text x="24" y="128" font-weight="bold">胃 Stomach</text><path d="M105 124 L238 148" stroke="#66866b" stroke-width="1.5"/>
<text x="24" y="218" font-weight="bold">肝臟 Liver</text><path d="M110 214 L348 142" stroke="#66866b" stroke-width="1.5"/>
<text x="24" y="258" font-weight="bold">膽囊 Gallbladder</text><path d="M145 254 L378 190" stroke="#66866b" stroke-width="1.5"/>
<text x="455" y="235" font-weight="bold">大腸 Large intestine</text><path d="M450 230 L421 247" stroke="#66866b" stroke-width="1.5"/>
<text x="455" y="286" font-weight="bold">小腸 Small intestine</text><path d="M450 281 L352 277" stroke="#66866b" stroke-width="1.5"/>
<text x="455" y="348" font-weight="bold">直腸 Rectum</text><path d="M450 344 L303 376" stroke="#66866b" stroke-width="1.5"/>
<text x="320" y="28" font-size="11" fill="#718077">Simplified schematic · not to scale</text>
</g></svg>
<figcaption>圖 4｜消化道與附屬器官總覽。肝臟製造膽汁，膽囊儲存及濃縮膽汁；胰臟（圖中未展開）將胰液送入十二指腸。</figcaption>
</figure>
<figure class="bio-figure">
<span class="figure-label">02 · STOMACH HISTOLOGY</span>
<svg viewBox="0 0 640 420" role="img" aria-label="Gastric gland and stomach cell diagram">
<rect x="2" y="2" width="636" height="416" rx="14" fill="#f8faf6" stroke="#d8e2d4"/>
<path d="M40 95 Q320 65 600 95 L600 130 Q320 100 40 130Z" fill="#e6b9a7" stroke="#b77c6b" stroke-width="2"/>
<g fill="#f1d8c9" stroke="#b77c6b" stroke-width="2">
<path d="M125 125 C125 190 145 190 145 260 C145 320 185 340 215 315 C245 290 230 220 250 170 L250 118Z"/>
<path d="M265 118 C265 180 285 195 285 270 C285 330 325 340 350 310 C375 280 355 210 385 125Z"/>
<path d="M400 120 C400 190 420 205 420 275 C420 320 455 330 480 300 C505 270 485 190 510 125Z"/>
</g>
<g fill="#c66f61" stroke="#9f584f" stroke-width="1.5">
<ellipse cx="175" cy="222" rx="17" ry="25"/><ellipse cx="320" cy="220" rx="17" ry="25"/><ellipse cx="450" cy="224" rx="17" ry="25"/>
</g>
<g fill="#d4a34f" stroke="#a47c38" stroke-width="1.5">
<ellipse cx="200" cy="285" rx="14" ry="21"/><ellipse cx="345" cy="280" rx="14" ry="21"/><ellipse cx="470" cy="280" rx="14" ry="21"/>
</g>
<g font-family="Arial,sans-serif" fill="#294236" font-size="13">
<text x="32" y="45" font-weight="bold">胃腔 Gastric lumen</text><path d="M155 49 L155 88" stroke="#66866b" stroke-width="1.5"/>
<text x="32" y="165">胃小凹 Gastric pit</text><path d="M145 160 L135 180" stroke="#66866b" stroke-width="1.5"/>
<text x="32" y="365" font-weight="bold">胃腺 Gastric gland</text><path d="M155 355 L210 312" stroke="#66866b" stroke-width="1.5"/>
<text x="390" y="365" fill="#9f584f" font-weight="bold">壁細胞 Parietal cell</text><path d="M470 350 L450 250" stroke="#9f584f" stroke-width="1.5"/>
<text x="390" y="390" fill="#a47c38" font-weight="bold">主細胞 Chief cell</text><path d="M470 375 L470 305" stroke="#a47c38" stroke-width="1.5"/>
<text x="265" y="30" font-size="11" fill="#718077">Schematic gland structure</text>
</g></svg>
<figcaption>圖 5｜胃腺示意：壁細胞分泌 HCl 與 intrinsic factor；主細胞分泌 pepsinogen。胃酸不是蛋白酶。</figcaption>
</figure>
<figure class="bio-figure">
<span class="figure-label">03 · VILLUS MICROANATOMY</span>
<svg viewBox="0 0 640 420" role="img" aria-label="Intestinal villus detailed microanatomy">
<rect x="2" y="2" width="636" height="416" rx="14" fill="#f8faf6" stroke="#d8e2d4"/>
<path d="M120 340 C95 255 105 120 270 65 C435 120 445 255 420 340Z" fill="#f0c9ae" stroke="#bd8b6b" stroke-width="3"/>
<path d="M150 325 C135 240 155 140 270 95 C385 140 405 240 390 325" fill="none" stroke="#b86f63" stroke-width="10"/>
<path d="M210 320 C195 245 215 170 270 145 C325 170 345 245 330 320" fill="none" stroke="#4d91bd" stroke-width="9"/>
<path d="M265 320 C245 255 260 205 270 195 C280 205 295 255 275 320" fill="none" stroke="#d4a044" stroke-width="13"/>
<g fill="#e7b89f" stroke="#a96e59" stroke-width="1">
<ellipse cx="155" cy="230" rx="10" ry="15"/><ellipse cx="174" cy="175" rx="10" ry="15"/><ellipse cx="215" cy="125" rx="10" ry="15"/><ellipse cx="270" cy="105" rx="10" ry="15"/><ellipse cx="325" cy="125" rx="10" ry="15"/><ellipse cx="365" cy="175" rx="10" ry="15"/><ellipse cx="385" cy="230" rx="10" ry="15"/>
</g>
<g font-family="Arial,sans-serif" fill="#294236" font-size="13">
<text x="26" y="42" font-weight="bold">絨毛 Villus</text><path d="M125 45 L180 115" stroke="#66866b" stroke-width="1.5"/>
<text x="420" y="90" font-weight="bold">上皮 Epithelium</text><path d="M415 96 L360 143" stroke="#66866b" stroke-width="1.5"/>
<text x="420" y="160" fill="#4d91bd" font-weight="bold">微血管 Capillaries</text><path d="M415 166 L330 205" stroke="#4d91bd" stroke-width="1.5"/>
<text x="420" y="230" fill="#b48732" font-weight="bold">乳糜管 Lacteal</text><path d="M415 236 L280 250" stroke="#b48732" stroke-width="1.5"/>
<text x="420" y="300">杯狀細胞 Goblet cell</text><path d="M415 305 L385 235" stroke="#66866b" stroke-width="1.5"/>
<text x="170" y="385" font-size="12" fill="#718077">Blood capillaries carry sugars and amino acids</text>
<text x="170" y="402" font-size="12" fill="#718077">Lacteal receives most long-chain lipid products</text>
</g></svg>
<figcaption>圖 6｜絨毛內微血管與乳糜管分工。單醣、胺基酸主要進入微血管；長鏈脂質形成乳糜微粒後主要進入乳糜管。</figcaption>
</figure>
<figure class="bio-figure">
<span class="figure-label">04 · MEMBRANE TRANSPORT</span>
<svg viewBox="0 0 640 420" role="img" aria-label="Glucose absorption across intestinal epithelial cell">
<rect x="2" y="2" width="636" height="416" rx="14" fill="#f8faf6" stroke="#d8e2d4"/>
<rect x="70" y="95" width="500" height="230" rx="18" fill="#f4e5d8" stroke="#c79d82" stroke-width="2"/>
<rect x="70" y="95" width="500" height="24" fill="#d5a58b"/><rect x="70" y="301" width="500" height="24" fill="#d5a58b"/>
<g font-family="Arial,sans-serif" fill="#294236" font-size="13">
<text x="320" y="48" text-anchor="middle" font-weight="bold">腸腔 Intestinal lumen</text>
<text x="320" y="355" text-anchor="middle" font-weight="bold">組織液／微血管 Interstitial fluid / capillary</text>
<text x="320" y="210" text-anchor="middle" font-size="15" font-weight="bold">腸上皮細胞 Enterocyte</text>
<text x="25" y="145" font-size="12">Apical</text><text x="25" y="285" font-size="12">Basolateral</text>
</g>
<g>
<rect x="175" y="83" width="72" height="48" rx="8" fill="#6f9b75" stroke="#315b3d" stroke-width="2"/>
<text x="211" y="103" text-anchor="middle" font-size="11" fill="white" font-weight="bold">SGLT1</text><text x="211" y="118" text-anchor="middle" font-size="9" fill="white">Na⁺ + glucose</text>
<rect x="365" y="83" width="72" height="48" rx="8" fill="#8c9fbe" stroke="#526b8c" stroke-width="2"/>
<text x="401" y="103" text-anchor="middle" font-size="11" fill="white" font-weight="bold">GLUT5</text><text x="401" y="118" text-anchor="middle" font-size="9" fill="white">Fructose</text>
<rect x="175" y="289" width="72" height="48" rx="8" fill="#6f9b75" stroke="#315b3d" stroke-width="2"/>
<text x="211" y="318" text-anchor="middle" font-size="11" fill="white" font-weight="bold">GLUT2</text>
<rect x="365" y="289" width="72" height="48" rx="8" fill="#c18b58" stroke="#8d6036" stroke-width="2"/>
<text x="401" y="318" text-anchor="middle" font-size="11" fill="white" font-weight="bold">Na⁺/K⁺ pump</text>
</g>
<g stroke="#487d55" stroke-width="3" fill="none">
<path d="M211 75 V145 M401 75 V145 M211 270 V345"/>
<path d="M401 270 V345"/>
</g>
<g font-family="Arial,sans-serif" fill="#45634d" font-size="11">
<text x="260" y="155">Na⁺ gradient drives SGLT1</text>
<text x="260" y="175">Secondary active transport</text>
<text x="260" y="250">GLUT2: facilitated diffusion</text>
<text x="260" y="270">Na⁺/K⁺-ATPase uses ATP</text>
</g>
</svg>
<figcaption>圖 7｜單醣跨腸上皮運輸：SGLT1 利用 Na⁺梯度吸收葡萄糖／半乳糖；GLUT5 運送果糖；GLUT2 協助單醣離開細胞。Na⁺/K⁺-ATPase 維持鈉離子梯度。</figcaption>
</figure>
</div>
</section>`;


// Replace earlier hand-drawn digestive SVGs with established medical/anatomy teaching figures.
chapters[11].visual = `
<section class="digestive-atlas digestive-source-atlas">
  <h3>Medical Anatomy Atlas｜消化系統醫學解剖圖譜</h3>
  <p class="atlas-intro">以下圖片改採美國國家衛生研究院 NIDDK 與 OpenStax 人體解剖教材圖版。請依圖中真實器官位置、組織層次與標示學習；示意圖並非人體實際比例。</p>
  <div class="bio-figures digestive-gallery">
    <figure class="bio-figure" style="margin:0">
      <span class="figure-label">01 · WHOLE ORGAN SYSTEM</span>
      <a href="https://www.niddk.nih.gov/media-assets/23136/Digestive-system_English-labels.jpg.jpg" target="_blank" rel="noopener">
        <img src="https://www.niddk.nih.gov/media-assets/23136/Digestive-system_English-labels.jpg.jpg" alt="NIDDK medical illustration of the human digestive system, showing mouth, salivary glands, pharynx, esophagus, liver, gallbladder, stomach, pancreas, small and large intestines, rectum and anus" loading="lazy" style="display:block;width:100%;height:auto;max-height:760px;object-fit:contain">
      </a>
      <figcaption><b>圖 1｜人體消化系統總覽。</b>可辨認口腔、唾液腺、咽、食道、肝臟、膽囊、胃、胰臟、小腸、大腸、直腸與肛門。原圖英文標示。來源：National Institute of Diabetes and Digestive and Kidney Diseases (NIDDK), NIH。</figcaption>
    </figure>
    <figure class="bio-figure" style="margin:0">
      <span class="figure-label">02 · STOMACH WALL / HISTOLOGY</span>
      <a href="https://upload.wikimedia.org/wikipedia/commons/c/c9/Histology_of_Stomach.svg" target="_blank" rel="noopener">
        <img src="https://upload.wikimedia.org/wikipedia/commons/c/c9/Histology_of_Stomach.svg" alt="Stomach wall histology teaching illustration showing gastric mucosa, gastric pits and glands, and specialized gastric cells" loading="lazy" style="display:block;width:100%;height:auto;object-fit:contain">
      </a>
      <figcaption><b>圖 2｜胃壁與胃腺組織構造。</b>用來對照胃黏膜、胃小凹、胃腺及不同胃腺細胞；壁細胞分泌鹽酸與內在因子，主細胞分泌胃蛋白酶原。此圖為組織構造圖解，不是病理切片照片。來源：Collectivedogs，依 OpenStax 教材改繪，CC BY-SA 4.0。</figcaption>
    </figure>
    <figure class="bio-figure" style="margin:0">
      <span class="figure-label">03 · SMALL INTESTINE HISTOLOGY</span>
      <a href="https://upload.wikimedia.org/wikipedia/commons/0/03/2418_Histology_Small_IntestinesN_esp.jpg" target="_blank" rel="noopener">
        <img src="https://upload.wikimedia.org/wikipedia/commons/0/03/2418_Histology_Small_IntestinesN_esp.jpg" alt="OpenStax small intestine histology illustration showing villi and microscopic tissue structures" loading="lazy" style="display:block;width:100%;height:auto;object-fit:contain">
      </a>
      <figcaption><b>圖 3｜小腸組織與絨毛構造。</b>觀察黏膜皺褶、絨毛與腸腺等組織層次；絨毛表面上皮具有微絨毛，可增加吸收表面積。來源：OpenStax College，CC BY-SA 3.0。</figcaption>
    </figure>
    <figure class="bio-figure" style="margin:0">
      <span class="figure-label">04 · GI TRACT WALL LAYERS</span>
      <a href="https://upload.wikimedia.org/wikipedia/commons/b/b1/2402_Layers_of_the_Gastrointestinal_Tract.jpg" target="_blank" rel="noopener">
        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b1/2402_Layers_of_the_Gastrointestinal_Tract.jpg" alt="OpenStax anatomical diagram of the four layers of the gastrointestinal tract wall: mucosa, submucosa, muscularis externa and serosa" loading="lazy" style="display:block;width:100%;height:auto;object-fit:contain">
      </a>
      <figcaption><b>圖 4｜消化道管壁四層構造。</b>由內向外依序為黏膜層、黏膜下層、肌肉層與漿膜／外膜；不同器官會有局部差異。來源：OpenStax College，CC BY 3.0。</figcaption>
    </figure>
  </div>
  <div class="reference-panel" style="margin-top:18px">
    <h4>圖像使用與判讀說明</h4>
    <ul>
      <li>器官總覽以 NIDDK 官方醫學插圖為主，避免自製器官輪廓造成位置錯誤。</li>
      <li>組織圖分清楚「胃腺」、「小腸絨毛」與「整段消化道管壁」三種不同尺度，不可互相代替。</li>
      <li>各圖保留原作者與授權資訊；點擊圖片可開啟原始圖檔。</li>
    </ul>
    <p class="reference-note">圖片來源：<a href="https://www.niddk.nih.gov/news/media-library/23136" target="_blank" rel="noopener">NIDDK Digestive System</a>、<a href="https://commons.wikimedia.org/wiki/File:Histology_of_Stomach.svg" target="_blank" rel="noopener">Histology of Stomach</a>、<a href="https://commons.wikimedia.org/wiki/File:2418_Histology_Small_IntestinesN_esp.jpg" target="_blank" rel="noopener">OpenStax Small Intestine Histology</a>、<a href="https://commons.wikimedia.org/wiki/File:2402_Layers_of_the_Gastrointestinal_Tract.jpg" target="_blank" rel="noopener">OpenStax GI Tract Layers</a>。</p>
  </div>
</section>`;


chapters[11].visual += `
<section class="digestive-hormone-lab" aria-labelledby="digestiveHormoneTitle">
  <div class="digestive-hormone-head">
    <span class="figure-label">NEUROENDOCRINE CONTROL · 03</span>
    <h3 id="digestiveHormoneTitle">消化激素調控實驗室｜Digestive Hormone Control</h3>
    <p>依照刺激來源，判斷腸胃激素如何協調胃、胰臟、膽囊與腸道。</p>
  </div>
  <div class="digestive-hormone-layout">
    <div class="digestive-hormone-tabs" role="group" aria-label="選擇消化激素">
      <button type="button" class="digestive-hormone-tab active" data-hormone="gastrin" aria-pressed="true"><strong>Gastrin</strong><span>胃泌素 · G cell</span></button>
      <button type="button" class="digestive-hormone-tab" data-hormone="secretin" aria-pressed="false"><strong>Secretin</strong><span>分泌素 · S cell</span></button>
      <button type="button" class="digestive-hormone-tab" data-hormone="cck" aria-pressed="false"><strong>CCK</strong><span>膽囊收縮素 · I cell</span></button>
      <button type="button" class="digestive-hormone-tab" data-hormone="gip" aria-pressed="false"><strong>GIP</strong><span>促胰島素多肽 · K cell</span></button>
      <button type="button" class="digestive-hormone-tab" data-hormone="glp1" aria-pressed="false"><strong>GLP-1</strong><span>類升糖素胜肽-1 · L cell</span></button>
      <button type="button" class="digestive-hormone-tab" data-hormone="motilin" aria-pressed="false"><strong>Motilin</strong><span>胃動素 · M cell</span></button>
      <button type="button" class="digestive-hormone-tab" data-hormone="somatostatin" aria-pressed="false"><strong>Somatostatin</strong><span>體抑素 · D cell</span></button>
    </div>
    <article class="digestive-hormone-detail" aria-live="polite">
      <div class="digestive-hormone-kicker" id="hormoneOrigin">STOMACH · ANTRUM</div>
      <h4 id="hormoneName">胃泌素 Gastrin</h4>
      <p class="digestive-hormone-summary" id="hormoneSummary">胃泌素促進胃酸分泌與胃部活動。</p>
      <dl class="digestive-hormone-facts">
        <div><dt>分泌細胞｜Source cell</dt><dd id="hormoneCell">胃竇 G 細胞（G cells）</dd></div>
        <div><dt>主要刺激｜Stimulus</dt><dd id="hormoneStimulus">胃內胜肽與胺基酸、胃擴張及迷走神經訊號。</dd></div>
        <div><dt>主要作用｜Major actions</dt><dd id="hormoneAction">促進胃酸分泌並增加胃活動。</dd></div>
        <div><dt>考試辨識｜Exam clue</dt><dd id="hormoneClue">胃內蛋白質分解產物與胃擴張 → Gastrin。</dd></div>
      </dl>
    </article>
  </div>
  <div class="digestive-hormone-note"><strong>快速判讀：</strong>酸進入十二指腸 → Secretin → HCO₃⁻；脂肪／胺基酸進入小腸 → CCK → 胰酵素與膽囊收縮；胃竇胜肽與擴張 → Gastrin → 胃酸。</div>
</section>`;

/* Biology Master content expansion 2027-01: bilingual terminology and high-school mechanism notes. */
const bmGlossaryExpansion2027 = {
"生命科學與生物化學":[
["Emergent property","湧現性質","A system-level property produced by interactions among components; it cannot be fully predicted from isolated parts."],
["Reductionism","化約論","An approach that explains complex systems by studying their simpler components."],
["Systems biology","系統生物學","The study of biological systems through interactions among genes, proteins, cells, and environments."],
["Feedback inhibition","回饋抑制","Regulation in which the end product of a pathway inhibits an earlier step."],
["Thermodynamics","熱力學","The study of energy transfer and transformation, including the laws governing biological processes."]
],
"細胞學與胞器":[
["Nuclear envelope","核膜","The double membrane surrounding the nucleus, containing pores that regulate exchange."],
["Nuclear pore complex","核孔複合體","A protein assembly that controls transport between the nucleus and cytoplasm."],
["Peroxisome","過氧化體","An organelle involved in fatty-acid oxidation and the breakdown of hydrogen peroxide."],
["Autophagy","自噬作用","A regulated process in which cellular components are delivered to lysosomes for degradation and recycling."]
],
"細胞膜與物質運輸":[
["Membrane potential","膜電位","The voltage difference across a biological membrane caused by unequal ion distributions."],
["Uniport","單向運輸","Transport of one type of solute across a membrane in one direction."],
["Symport","同向運輸","Coupled transport of two or more solutes in the same direction across a membrane."],
["Antiport","反向運輸","Coupled transport in which two solutes move in opposite directions across a membrane."]
],
"酵素與細胞呼吸":[
["Vmax","最大反應速率","The maximum rate approached by an enzyme-catalyzed reaction when substrate concentration is saturating."],
["Km","米氏常數","The substrate concentration at which the reaction rate is half of Vmax in the Michaelis–Menten model."],
["Allosteric site","變構位","A site distinct from the active site where a regulator binds and changes enzyme activity."],
["Redox reaction","氧化還原反應","A reaction involving electron transfer, with oxidation and reduction occurring together."]
],
"光合作用":[
["Carbon fixation","碳固定","The incorporation of inorganic carbon dioxide into organic molecules."],
["RuBisCO","核酮糖－1,5－二磷酸羧化酶／加氧酶","The enzyme that catalyzes carbon fixation in the Calvin cycle and can also catalyze oxygenation of RuBP."],
["Cyclic electron flow","循環電子流","An electron pathway around photosystem I that increases proton-gradient formation without producing NADPH."],
["C4 pathway","C4 碳固定途徑","A carbon-concentrating pathway that initially fixes CO2 into a four-carbon compound."]
],
"細胞分裂與生殖":[
["Synapsis","聯會","The pairing of homologous chromosomes during prophase I of meiosis."],
["Chiasma","交叉","A visible site associated with crossing over between homologous chromosomes."],
["Independent assortment","獨立分配","The random orientation of homologous chromosome pairs that creates combinations of maternal and paternal chromosomes."],
["Nondisjunction","不分離","Failure of homologous chromosomes or sister chromatids to separate properly during cell division."]
],
"遺傳學":[
["Penetrance","外顯率","The proportion of individuals with a particular genotype who express the associated phenotype."],
["Expressivity","表現度","The degree or intensity with which a genotype is expressed in a phenotype."],
["Epistasis","上位作用","An interaction in which an allele at one gene locus affects the expression of another locus."],
["Recombination frequency","重組率","The proportion of recombinant offspring, often used to estimate genetic distance."]
],
"分子生物學":[
["DNA polymerase","DNA 聚合酶","An enzyme that synthesizes DNA using a template strand and suitable nucleotide substrates."],
["Okazaki fragment","岡崎片段","A short DNA segment synthesized discontinuously on the lagging strand."],
["RNA polymerase","RNA 聚合酶","An enzyme that synthesizes RNA from a DNA template during transcription."],
["Post-transcriptional modification","轉錄後修飾","Processing of an RNA transcript, including capping, splicing, and polyadenylation in eukaryotes."]
],
"基因表現調控與表觀遺傳":[
["Chromatin remodeling","染色質重塑","Changes in nucleosome positioning or composition that alter DNA accessibility."],
["Histone deacetylase","組蛋白去乙醯酶","An enzyme that removes acetyl groups from histones and can reduce chromatin accessibility."],
["CpG island","CpG 島","A DNA region enriched in CG dinucleotides, often located near gene promoters."],
["RNA interference (RNAi)","RNA 干擾","Sequence-specific gene silencing mediated by small RNAs and protein complexes."]
],
"生物科技":[
["Polymerase chain reaction (PCR)","聚合酶連鎖反應","A method that amplifies a selected DNA region through repeated cycles of denaturation, annealing, and extension."],
["Primer","引子","A short nucleic-acid sequence that provides a starting point for DNA synthesis."],
["DNA ligase","DNA 連接酶","An enzyme that joins DNA fragments by forming phosphodiester bonds."],
["Sanger sequencing","桑格定序法","A DNA sequencing method based on chain termination by modified nucleotides."]
],
"消化與吸收":[
["Brush-border enzyme","刷狀緣酵素","An enzyme located on the apical membrane of intestinal epithelial cells that completes digestion near the absorptive surface."],
["Lipid emulsion","脂質乳化液","A dispersion of small lipid droplets in an aqueous medium, increasing the surface available to lipase."],
["Amino acid transporter","胺基酸運輸蛋白","A membrane protein that mediates amino-acid uptake or release across intestinal epithelial membranes."],
["Lymphatic transport","淋巴運輸","Movement of absorbed dietary lipids from intestinal lacteals through lymphatic vessels toward the bloodstream."]
],
"呼吸與氣體交換":[
["Partial pressure","分壓","The pressure contributed by an individual gas in a mixture; it helps determine diffusion direction."],
["Oxygen–hemoglobin dissociation curve","氧合血紅素解離曲線","A curve relating oxygen partial pressure to hemoglobin oxygen saturation."],
["Bohr effect","波耳效應","The reduction in hemoglobin oxygen affinity at higher carbon dioxide concentration or lower pH."],
["Ventilation-perfusion ratio","通氣灌流比","The relationship between alveolar ventilation and pulmonary blood flow."]
],
"循環系統與血液":[
["Stroke volume","搏出量","The volume of blood ejected by one ventricle during a single heartbeat."],
["Preload","前負荷","The ventricular filling and myocardial stretch before contraction."],
["Afterload","後負荷","The resistance or pressure the ventricle must overcome to eject blood."],
["Arteriolar resistance","小動脈阻力","Resistance to blood flow largely regulated by changes in arteriolar diameter."]
],
"內分泌與恆定":[
["Second messenger","第二訊息分子","An intracellular molecule that relays and amplifies a signal initiated by an extracellular ligand."],
["Peptide hormone","胜肽激素","A hormone composed of amino acids that commonly binds cell-surface receptors."],
["Steroid hormone","類固醇激素","A lipid-soluble hormone derived from cholesterol that often binds intracellular receptors."],
["Aldosterone","醛固酮","A steroid hormone that increases renal sodium reabsorption and promotes potassium secretion."]
],
"排泄與滲透調節":[
["Countercurrent multiplication","逆流倍增作用","The loop-of-Henle process that establishes an osmotic gradient in the renal medulla."],
["Filtration fraction","過濾分率","The fraction of renal plasma flow filtered into Bowman's space."],
["Afferent arteriole","入球小動脈","The vessel that delivers blood to a glomerulus."],
["Efferent arteriole","出球小動脈","The vessel that carries blood away from a glomerulus."]
],
"神經系統與感覺":[
["Resting membrane potential","靜止膜電位","The voltage across a neuron membrane when it is not generating an action potential."],
["Saltatory conduction","跳躍式傳導","Rapid action-potential propagation between nodes of Ranvier along a myelinated axon."],
["Temporal summation","時間加成","The integration of postsynaptic potentials arriving close together in time."],
["Spatial summation","空間加成","The integration of postsynaptic potentials arriving from different synaptic locations."]
],
"免疫系統":[
["Major histocompatibility complex (MHC)","主要組織相容性複合體","Cell-surface proteins that present peptide antigens to T lymphocytes."],
["Antigen-presenting cell","抗原呈現細胞","A cell that processes antigen and displays peptide fragments bound to MHC molecules."],
["Opsonization","調理作用","Coating a pathogen with molecules that enhance its recognition and uptake by phagocytes."],
["Cytokine","細胞激素","A signaling protein that coordinates immune and inflammatory responses."]
],
"生殖與發育":[
["Gastrulation","原腸胚形成","An embryonic process that establishes the primary germ layers."],
["Neurulation","神經胚形成","The developmental process that forms the neural tube from ectoderm."],
["Induction","誘導作用","A developmental interaction in which one tissue influences the fate of another."],
["Morphogen","形態素","A signaling molecule that forms a concentration gradient and influences cell fate."]
],
"植物學":[
["Casparian strip","凱氏帶","A waterproof band in the root endodermis that forces water and solutes to cross cell membranes."],
["Apoplast","質外體","The continuum of cell walls and extracellular spaces through which water can move."],
["Symplast","共質體","The interconnected cytoplasm of plant cells linked by plasmodesmata."],
["Pressure-flow hypothesis","壓力流假說","A model explaining phloem translocation through pressure differences between sources and sinks."]
],
"植物構造與維管組織":[
["Pericycle","周鞘","A root tissue layer inside the endodermis that can give rise to lateral roots."],
["Vascular cambium","維管束形成層","A lateral meristem that produces secondary xylem and secondary phloem."],
["Companion cell","伴細胞","A phloem cell that supports sieve-tube elements metabolically and functionally."],
["Root pressure","根壓","Positive pressure generated in roots that can contribute to upward xylem movement under some conditions."]
],
"植物生理與激素":[
["Phototropism","向光性","Directional plant growth in response to the direction of light."],
["Gravitropism","向地性","Directional plant growth in response to gravity."],
["Abscisic acid (ABA)","離層酸","A plant hormone involved in stomatal closure, seed dormancy, and stress responses."],
["Gibberellin","吉貝素","A plant hormone that promotes processes including stem elongation and seed germination."]
],
"植物營養與土壤":[
["Mycorrhiza","菌根","A mutualistic association between a fungus and plant roots that often improves mineral uptake."],
["Nitrification","硝化作用","Microbial oxidation of ammonium to nitrite and then nitrate."],
["Nitrogen fixation","固氮作用","The conversion of atmospheric nitrogen gas into biologically usable reduced nitrogen compounds."],
["Translocation","同化物運輸","The movement of sugars and other organic solutes through the phloem."]
],
"演化與分類":[
["Phylogenetic tree","親緣關係樹","A branching diagram representing hypothesized evolutionary relationships."],
["Clade","演化支","A group consisting of a common ancestor and all of its descendants."],
["Molecular clock","分子時鐘","An approach that uses molecular differences to estimate divergence times under explicit assumptions."],
["Gene flow","基因流","The movement of alleles between populations through migration and reproduction."]
],
"生態學":[
["Primary productivity","初級生產力","The rate at which producers convert energy into organic matter."],
["Net primary productivity","淨初級生產力","Primary production remaining after producers' own cellular respiration."],
["Ecological niche","生態棲位","The ecological role and range of conditions and resources used by a species."],
["Trophic cascade","營養階層連鎖效應","Indirect effects across trophic levels caused by changes in organisms at another level."]
],
"實驗與科學探究":[
["Operational definition","操作型定義","A precise description of how a variable is measured or manipulated in a study."],
["Confounding variable","混淆變因","An uncontrolled factor associated with both the explanatory variable and the measured outcome."],
["Confidence interval","信賴區間","An interval estimate expressing uncertainty about a population parameter under a statistical model."],
["Effect size","效應量","A quantitative measure of the magnitude of an observed difference or relationship."]
]
};
for (const [category, entries] of Object.entries(bmGlossaryExpansion2027)) {
  const target = glossary[category] ||= [];
  const known = new Set(target.map(entry => String(entry[0] || "").trim().toLowerCase()));
  for (const entry of entries) {
    const key = String(entry[0]).trim().toLowerCase();
    if (!known.has(key)) { target.push(entry); known.add(key); }
  }
}
/* Six focused high-school supplements; kept in the reference/extension layer so the core syllabus and saved progress remain intact. */
const bmCourseSupplements2027 = [
[9,"小腸吸收與營養運輸的整合", "小腸絨毛的上皮細胞具有刷狀緣（brush border），微絨毛增加接觸面積，膜上的雙醣酶與胜肽酶可完成部分末端消化。單醣與胺基酸主要進入絨毛內的血液微血管，再經肝門靜脈送往肝臟；脂肪消化產物則在腸上皮細胞內重新組裝成三酸甘油酯，與載脂蛋白形成乳糜微粒（chylomicron），經乳糜管進入淋巴系統，最後匯入血液。","鈉－葡萄糖共同運輸蛋白 SGLT1 利用鈉離子電化學梯度吸收葡萄糖與半乳糖，屬次級主動運輸；基底側 GLUT2 促進單醣離開上皮細胞。膽鹽形成的微膠粒（micelle）負責把脂質消化產物送至刷狀緣，乳糜微粒則負責把重新組裝後的脂質運出細胞，兩者不可混淆。"],
[11,"心輸出量與血壓調節", "心輸出量（cardiac output, CO）是單位時間內一側心室射出的血量，可由心跳率（heart rate, HR）乘以搏出量（stroke volume, SV）計算：CO = HR × SV。搏出量受前負荷、心肌收縮力與後負荷影響；靜脈回流增加通常提高心室舒張末期容積，依 Frank–Starling 機制使心肌收縮更有力。","平均動脈壓可概略理解為心輸出量與總周邊阻力的乘積。小動脈半徑改變會顯著影響阻力，因此交感神經、局部代謝物與內皮訊號可藉由調整血管口徑改變組織灌流。血壓調節不是單一器官控制，而是心臟、血管、腎臟與神經內分泌系統共同作用。"],
[12,"負回饋、受器與內分泌訊號", "體內恆定（homeostasis）通常以負回饋（negative feedback）維持受調節變數在可運作範圍。典型控制系統包含受器（receptor）、控制中心（control center）與效應器（effector）：受器偵測變化，控制中心比較訊息並整合反應，效應器執行調節。負回饋的重點是反應會減弱原先偏離，而不是讓變數完全固定不動。","胜肽激素通常不易穿過脂雙層，會與細胞膜受器結合並啟動第二訊息系統；類固醇激素較易穿膜，常與細胞內受器結合並影響基因轉錄。胰島素促進葡萄糖利用與儲存，升糖素則促進肝臟釋放葡萄糖；兩者以相反方向協調血糖，但其作用仍受營養狀態、神經訊號與其他激素影響。"],
[14,"突觸整合與神經訊號傳遞", "神經元接收的突觸後電位可分為興奮性與抑制性。興奮性突觸後電位使膜電位較接近閾值；抑制性突觸後電位則使膜電位遠離閾值或降低觸發動作電位的機率。神經元會在軸丘附近整合不同突觸輸入，時間加成（temporal summation）來自短時間內連續輸入，空間加成（spatial summation）則來自不同位置的輸入。","有髓鞘軸突的動作電位主要在郎飛結再生，形成跳躍式傳導（saltatory conduction），可提高傳導速度並降低離子交換所需的膜面積。化學突觸的訊號方向通常由突觸前末梢釋放神經傳遞物質，經突觸間隙作用於突觸後受器；訊號終止可透過再吸收、酵素分解或擴散。"],
[17,"根部水分與礦物質運輸路徑", "根毛增加根部與土壤溶液的接觸面積。水與溶質可沿質外體（apoplast）通道在細胞壁與細胞間隙移動，也可沿共質體（symplast）通道經細胞質與胞間連絲移動。當物質抵達內皮層時，凱氏帶（Casparian strip）阻斷質外體連續通路，使水與離子必須跨越細胞膜接受選擇性調節，再進入中柱。","木質部運輸主要受到蒸散拉力、凝聚力與附著力共同支持；氣孔開度會影響蒸散速率，也會改變二氧化碳進入葉片的程度。植物必須在碳同化與水分散失之間取得平衡，因此乾旱訊號可促使離層酸（ABA）增加並促進保衛細胞調節氣孔。"],
[18,"植物激素與環境反應整合", "植物激素不是單純的一種激素對應一種反應；同一激素在不同組織、發育階段與濃度下可能產生不同效應。生長素（auxin）參與細胞伸長、頂芽優勢與向性反應；吉貝素（gibberellin）可促進莖伸長及種子萌發；細胞分裂素（cytokinin）促進細胞分裂並可延緩部分葉片老化；離層酸（ABA）參與乾旱反應與種子休眠；乙烯（ethylene）參與果實成熟與部分逆境反應。","向光性可由生長素在莖部兩側分布不均解釋：受光較少的一側通常累積較多生長素，促進該側細胞伸長，使莖朝光源彎曲。向地性則涉及重力感受、訊號重新分布與生長差異。分析激素題時應同時辨認器官、濃度、環境刺激及反應方向，避免把單一實驗結果過度概括。"]
];
for (const [unit, title, core, extension] of bmCourseSupplements2027) {
  const chapter = chapters[unit];
  if (!chapter || chapter.sections.some(section => section[0] === title)) continue;
  chapter.sections.push([title, core, extension]);
}


const bmCourseSupplements2027B = [
[1,"細胞骨架與細胞內運輸", "細胞骨架（cytoskeleton）由微絲、中間絲與微管構成，提供細胞形狀支撐，也參與細胞移動、胞器定位與細胞分裂。微絲主要由肌動蛋白組成，常參與細胞皮質、偽足與收縮環；微管由微管蛋白組成，可形成紡錘體、纖毛與鞭毛的核心構造；中間絲則提供較強的機械支撐。","細胞內囊泡可沿細胞骨架移動，馬達蛋白將化學能轉換成機械運動。驅動蛋白（kinesin）與細胞質動力蛋白（dynein）通常沿微管朝不同方向運輸；肌球蛋白（myosin）則與肌動蛋白互動。理解細胞內運輸時，應把胞器功能、囊泡形成、細胞骨架軌道與馬達蛋白連成一條路徑。"],
[2,"膜運輸的能量耦合與選擇性", "跨膜運輸的方向取決於物質的電化學梯度，而不只是濃度差。帶電離子同時受到濃度梯度與膜電位影響；因此，即使離子濃度由高往低，若電位差方向相反，淨移動仍需綜合判斷。通道蛋白提供親水性通路，載體蛋白則透過構形改變運送特定物質。","初級主動運輸直接利用 ATP 或其他能量來源建立梯度；次級主動運輸則利用既有梯度驅動另一種物質逆梯度移動。鈉鉀幫浦建立的鈉離子梯度可驅動腸道葡萄糖共同運輸。判讀題目時，先辨認被運輸物質、方向、梯度，再判斷能量是直接消耗或由離子梯度間接提供。"],
[6,"連鎖遺傳與基因定位", "位於同一染色體上的基因可能呈現連鎖遺傳，因此不一定符合獨立分配的典型比例。減數分裂前期 I 的互換可在同源染色體間產生重組型配子；兩基因距離越遠，發生互換的機會通常越高，但觀察到的重組率最高不超過 50%。","重組率可用於估計基因間的相對距離，常以 1% 重組率約等於 1 map unit（cM）作為簡化模型。三點測交可利用親代型、單次互換型與雙重互換型的子代比例推定基因順序；分析時要先找出數量最多與最少的類別，再比較外側標記的變化。"],
[8,"基因工程的核心流程與限制", "重組 DNA 技術通常包含目標 DNA 的取得、載體準備、DNA 片段連接、導入宿主、篩選或鑑定，以及基因表現與產物分析。限制酶可辨認特定序列並切割 DNA，DNA 連接酶則形成磷酸二酯鍵，把 DNA 片段連接起來。質體常作為細菌中的載體，但載體必須具備適合宿主的複製起點與選殖標記。","PCR 可擴增特定 DNA 片段，但結果受引子設計、模板品質、退火溫度與污染影響；凝膠電泳可依片段大小等性質分離核酸，卻不能單憑條帶就證明序列完全正確。基因工程的驗證通常需要多種證據，例如限制圖譜、定序、表現分析與功能測試。"],
[19,"族群遺傳與哈溫平衡", "哈溫平衡模型描述在理想條件下，族群等位基因與基因型頻率如何維持穩定。對雙等位基因位點，若等位基因頻率為 p 與 q，則 p + q = 1；在隨機交配且符合模型假設時，基因型頻率為 p²、2pq 與 q²。","模型假設包括大族群、隨機交配、沒有突變、沒有遷移與沒有自然選擇。真實族群偏離平衡不代表一定是天擇，也可能受到遺傳漂變、族群結構、非隨機交配或抽樣誤差影響。解題時先確認題目提供的是等位基因頻率還是隱性表現型頻率，再決定是否可用平方根求 q。"],
[21,"族群成長與群集交互作用", "族群成長受出生、死亡、遷入與遷出共同影響。資源充足且限制較少時，族群可能呈指數成長；當資源有限、競爭增加或疾病與捕食壓力上升時，成長率會下降，常以邏輯斯成長模型描述接近環境負荷量（carrying capacity）的趨勢。","群集中的競爭、捕食、寄生、互利與片利等交互作用會改變物種數量與分布。關鍵種的影響可能遠大於其相對豐度；移除關鍵種有時會引發營養階層連鎖效應。分析生態題時，要區分個體層級的適存度、族群數量變化與群集組成改變。"]
];
for (const [unit, title, core, extension] of bmCourseSupplements2027B) {
  const chapter = chapters[unit];
  if (!chapter || chapter.sections.some(section => section[0] === title)) continue;
  chapter.sections.push([title, core, extension]);
}

function renderList(filter=""){const list=$("#chapterList");list.innerHTML="";let shown=0;const total=$("#bmCourseUnitCount"),badge=$("#bmCurriculumBadge");if(total)total.textContent=chapters.length;if(badge)badge.textContent=chapters.length+" UNITS";chapters.forEach((c,i)=>{if(!filter||JSON.stringify(c).toLowerCase().includes(filter.toLowerCase())){const b=document.createElement("button");b.type="button";b.className="chapter"+(i===current?" active":"");b.setAttribute("aria-current",i===current?"page":"false");b.innerHTML="<span class=\"bm-chapter-number\">"+String(i+1).padStart(2,"0")+"</span><span class=\"bm-chapter-name\">"+c.title+"</span>"+(i===current?"<span class=\"bm-chapter-active-dot\"></span>":"");b.onclick=()=>{current=i;renderList($("#chapterSearch").value);renderChapter()};list.appendChild(b);shown++}});if(!shown)list.innerHTML="<p class=\"bm-no-results\">沒有符合的單元。<br><small>試試其他關鍵字。</small></p>";const p=$("#bmCurriculumProgress");if(p)p.style.width=((current+1)/chapters.length*100)+"%";const n=$("#bmCurriculumCurrent");if(n)n.textContent="UNIT "+String(current+1).padStart(2,"0");const t=$("#bmCurriculumTotal");if(t)t.textContent=chapters.length+" UNITS";}
/* Comprehensive cross-chapter terminology expansion: each entry is [English term, Chinese term, bilingual definition]. */
Object.assign(glossary,{
"生命科學與生物化學":[
["Emergent properties","湧現性","中文詳解：系統組成部分互相作用後，整體呈現出單一部分不具備的新性質，例如細胞的生命特徵。English: Novel properties that arise from interactions among components of a system."],
["Reductionism","還原論","中文詳解：將複雜系統拆解成較小部分研究的方法；有助分析機制，但仍需整合層級理解整體。English: An approach that studies complex systems by analyzing their component parts."],
["Systems biology","系統生物學","中文詳解：整合分子、細胞、個體與環境層級資料，研究生物網絡及其動態行為。English: The integrated study of biological networks and interactions across levels of organization."],
["Feedback mechanism","回饋機制","中文詳解：系統輸出反過來影響輸入或調控過程；可分負回饋與正回饋。English: A process in which a system output influences its own regulation."],
["Negative feedback","負回饋","中文詳解：反應抵銷原始變化，使受調節變數回到設定範圍，是恆定調節最常見方式。English: A regulatory response that counteracts an initial change."],
["Positive feedback","正回饋","中文詳解：反應放大原始變化，通常需有終止事件，例如分娩時催產素促進子宮收縮。English: A response that amplifies an initial change until a terminating event occurs."],
["Amphipathic","兩親性","中文詳解：同一分子同時具有親水與疏水區域，例如磷脂，因此能自組裝形成膜。English: Having both hydrophilic and hydrophobic regions."],
["Hydrophobic interaction","疏水作用","中文詳解：非極性分子在水中傾向聚集，減少與水接觸，是膜形成與蛋白質摺疊的重要因素。English: The tendency of nonpolar groups to cluster in aqueous environments."],
["Buffer","緩衝液","中文詳解：含弱酸及其共軛鹼或弱鹼及其共軛酸，可減少少量酸鹼加入造成的 pH 變化。English: A solution that resists changes in pH after small additions of acid or base."],
["Isomer","異構物","中文詳解：分子式相同但原子連接方式或空間排列不同的化合物，可能具有不同生物功能。English: Compounds with the same molecular formula but different structures."],
["Enantiomer","對映異構物","中文詳解：互為鏡像且不能重疊的立體異構物；酵素通常具有立體專一性。English: Nonsuperimposable mirror-image stereoisomers."],
["Functional group","官能基","中文詳解：決定有機分子特定化學性質的原子團，例如羥基、羧基、胺基與磷酸基。English: A specific group of atoms that confers characteristic chemical properties."],
["Disulfide bridge","雙硫鍵","中文詳解：兩個半胱胺酸側鏈氧化形成的共價鍵，可穩定蛋白質三級或四級結構。English: A covalent bond between two cysteine residues that stabilizes protein structure."],
["Denaturation","變性","中文詳解：蛋白質或核酸的天然構形遭破壞，可能由高溫、極端 pH 或化學物質造成；通常不等同肽鍵斷裂。English: Loss of native molecular structure, often causing loss of biological activity."],
["Cohesion","凝聚性","中文詳解：同種分子間的吸引力；水分子間氫鍵使水柱能在木質部維持連續。English: Attraction between molecules of the same substance."],
["Adhesion","附著性","中文詳解：不同物質分子間的吸引力；水與木質部細胞壁作用有助水分上升。English: Attraction between molecules of different substances."]
],
"細胞學與胞器":[
["Nuclear envelope","核膜","中文詳解：包圍真核細胞核的雙層膜，具有核孔複合體，調控 RNA 與蛋白質進出。English: The double membrane surrounding the nucleus, perforated by nuclear pore complexes."],
["Nuclear pore complex","核孔複合體","中文詳解：由多種核孔蛋白組成，選擇性調節蛋白質、RNA 與核糖核蛋白複合體運輸。English: A protein assembly that controls transport across the nuclear envelope."],
["Chromatin","染色質","中文詳解：由 DNA、組蛋白及其他蛋白質組成，包裝真核細胞核中的遺傳物質。English: DNA associated with histones and other proteins in the nucleus."],
["Peroxisome","過氧化體","中文詳解：含氧化酶與過氧化氫酶，可分解脂肪酸並處理過氧化氫等活性物質。English: An organelle involved in oxidative metabolism and hydrogen peroxide detoxification."],
["Glyoxysome","乙醛酸循環體","中文詳解：植物種子萌發時常見的特殊過氧化體，協助將脂質分解產物轉為可供合成醣類的中間物。English: A specialized plant microbody that supports conversion of stored lipids into carbohydrate precursors."],
["Central vacuole","中央液胞","中文詳解：成熟植物細胞的大型液胞，儲存溶質並維持膨壓，亦參與分解與離子平衡。English: The large plant-cell vacuole that stores solutes and maintains turgor pressure."],
["Tonoplast","液胞膜","中文詳解：包圍植物液胞的選擇性通透膜，利用運輸蛋白調節液胞內離子與代謝物。English: The membrane surrounding a vacuole and regulating exchange with the cytosol."],
["Plasmodesma","胞間連絲","中文詳解：穿過植物細胞壁、連接相鄰細胞細胞質的通道，可進行物質與訊息交流。English: Cytoplasmic channels connecting adjacent plant cells through their cell walls."],
["Cell plate","細胞板","中文詳解：植物細胞胞質分裂時由囊泡融合形成，逐漸發展為新細胞壁。English: A vesicle-derived structure that develops into the new cell wall during plant cytokinesis."],
["Centrosome","中心體","中文詳解：動物細胞主要微管組織中心，通常含一對中心粒，參與紡錘體形成。English: The main microtubule-organizing center in many animal cells."],
["Centriole","中心粒","中文詳解：由九組微管三聯體構成的圓柱構造，常成對位於中心體，也可形成纖毛基體。English: A cylindrical structure of nine microtubule triplets found in centrosomes and basal bodies."],
["Basal body","基體","中文詳解：位於纖毛或鞭毛基部、組織微管排列的構造，結構與中心粒相似。English: A microtubule-organizing structure that anchors a cilium or flagellum."],
["Microtubule","微管","中文詳解：由微管蛋白構成的細胞骨架成分，參與細胞形狀、胞器運輸及染色體分離。English: Tubulin polymers involved in intracellular transport, cell shape, and chromosome movement."],
["Microfilament","微絲","中文詳解：主要由肌動蛋白構成，參與細胞移動、肌肉收縮及胞質分裂。English: Actin filaments that support cell movement, contraction, and cytokinesis."],
["Intermediate filament","中間絲","中文詳解：直徑介於微管與微絲之間的細胞骨架纖維，提供機械強度並穩定細胞核位置。English: Cytoskeletal fibers that provide mechanical strength and structural stability."],
["Autophagy","自噬作用","中文詳解：細胞將受損胞器或細胞質成分包入自噬體，再送至溶體分解回收的過程。English: A lysosome-dependent process that degrades and recycles cellular components."]
],
"細胞膜與物質運輸":[
["Carrier protein","載體蛋白","中文詳解：與特定溶質結合後改變構形，使溶質跨膜移動；可參與促進性擴散或主動運輸。English: A membrane protein that transports solutes by undergoing conformational changes."],
["Channel protein","通道蛋白","中文詳解：形成親水性孔道，使特定離子或水沿電化學梯度通過膜。English: A membrane protein that forms a selective pore for ions or water."],
["Ligand-gated channel","配體閘控通道","中文詳解：受配體結合控制開關的離子通道，常見於突觸後膜。English: An ion channel opened or closed by ligand binding."],
["Voltage-gated channel","電壓閘控通道","中文詳解：感受膜電位變化而開關的離子通道，是神經動作電位的重要基礎。English: An ion channel whose gating responds to changes in membrane potential."],
["Mechanically gated channel","機械閘控通道","中文詳解：受膜張力、壓力或牽拉刺激控制，可參與觸覺與聽覺感受。English: A channel activated by mechanical force or membrane deformation."],
["Uniport","單向運輸","中文詳解：單一運輸蛋白只運送一種溶質跨膜，不與另一種溶質耦合。English: Transport of one solute species by a membrane carrier."],
["Symport","同向運輸","中文詳解：兩種或多種溶質沿相同方向跨膜，其中一種沿梯度移動可驅動另一種逆梯度運輸。English: Coupled transport of two or more solutes in the same direction."],
["Antiport","反向運輸","中文詳解：兩種溶質以相反方向跨膜運輸，常用一種離子梯度驅動另一種物質移動。English: Coupled transport of solutes in opposite directions across a membrane."],
["Primary active transport","初級主動運輸","中文詳解：運輸蛋白直接利用 ATP 水解或其他能量來源，將物質逆電化學梯度運送。English: Active transport powered directly by an energy source such as ATP hydrolysis."],
["Secondary active transport","次級主動運輸","中文詳解：不直接水解 ATP，而利用另一種離子先前建立的電化學梯度提供運輸能量。English: Transport driven by an ion gradient established by primary active transport."],
["Electrogenic transport","生電性運輸","中文詳解：運輸造成跨膜淨電荷移動，因而影響膜電位，例如鈉鉀幫浦。English: Transport that produces a net movement of electrical charge across a membrane."],
["Receptor-mediated endocytosis","受器媒介胞吞","中文詳解：配體先與膜受器結合，再集中於被覆小窩形成囊泡，具高度選擇性。English: Selective uptake of ligands through receptor binding and vesicle formation."],
["Clathrin-coated vesicle","網格蛋白被覆囊泡","中文詳解：由 clathrin 協助塑形的運輸囊泡，常參與受器媒介胞吞及細胞內運輸。English: A transport vesicle whose formation is driven by clathrin coat proteins."],
["Membrane potential","膜電位","中文詳解：細胞膜兩側電位差，受離子濃度差及膜對不同離子的通透性影響。English: The electrical potential difference across a biological membrane."],
["Electrochemical equilibrium","電化學平衡","中文詳解：離子的化學濃度梯度與電位梯度互相抵銷時，離子不再有淨移動。English: A state in which chemical and electrical driving forces for an ion balance."],
["Flaccid cell","萎軟細胞","中文詳解：植物細胞在缺乏足夠膨壓時呈現的狀態，常見於等張或水勢平衡環境。English: A plant cell that lacks substantial turgor pressure."]
],
"酵素與細胞呼吸":[
["Michaelis-Menten kinetics","米氏動力學","中文詳解：描述許多酵素反應速率隨受質濃度變化的模型，常以 Km 與 Vmax 表示。English: A model describing the dependence of enzyme reaction rate on substrate concentration."],
["Michaelis constant (Km)","米氏常數","中文詳解：在簡化米氏模型中，反應速率達 Vmax 一半時的受質濃度；常用來描述酵素與受質的表觀關係。English: The substrate concentration at which the reaction rate is half of Vmax in Michaelis-Menten kinetics."],
["Maximum velocity (Vmax)","最大反應速率","中文詳解：在特定酵素濃度下，受質飽和時可達到的反應速率上限。English: The maximum rate achieved when an enzyme is saturated with substrate."],
["Turnover number (kcat)","催化常數","中文詳解：每個酵素活性位在受質飽和時每秒可完成的催化循環數。English: The number of substrate molecules converted per enzyme active site per second at saturation."],
["Cofactor","輔因子","中文詳解：酵素作用所需的非蛋白質成分，可為金屬離子或有機輔酶。English: A nonprotein component required for the activity of some enzymes."],
["Coenzyme","輔酶","中文詳解：可攜帶電子或化學基團的有機輔因子，例如 NAD⁺、FAD 與輔酶 A。English: An organic cofactor that assists enzyme-catalyzed reactions."],
["Prosthetic group","輔基","中文詳解：緊密或永久結合於蛋白質的非蛋白質功能基團，例如部分酵素中的血基質。English: A tightly bound nonprotein component essential to a protein's function."],
["Feedback inhibition","回饋抑制","中文詳解：代謝途徑終產物抑制前段關鍵酵素，避免過量合成並節省能量。English: Regulation in which a pathway end product inhibits an earlier enzyme."],
["Substrate-level phosphorylation","受質層級磷酸化","中文詳解：高能磷酸基直接由代謝中間物轉移至 ADP 或 GDP 形成 ATP 或 GTP。English: Direct formation of ATP or GTP by transfer of phosphate from a metabolic intermediate."],
["Oxidative phosphorylation","氧化磷酸化","中文詳解：電子傳遞鏈建立質子電化學梯度，再由 ATP 合成酶利用梯度合成 ATP。English: ATP production driven by electron transport and a proton-motive force."],
["Proton-motive force","質子動力","中文詳解：膜兩側質子濃度差與電位差所形成的能量，可驅動 ATP 合成或運輸。English: The electrochemical energy stored in a proton gradient across a membrane."],
["Glyceraldehyde-3-phosphate (G3P)","甘油醛-3-磷酸","中文詳解：糖解作用中的三碳中間物，也可在光合作用卡爾文循環中生成，是多種代謝途徑的交會點。English: A three-carbon phosphorylated intermediate in glycolysis and the Calvin cycle."],
["Acetyl-CoA","乙醯輔酶 A","中文詳解：攜帶乙醯基的高能硫酯化合物，將醣類、脂質與部分胺基酸代謝連接至檸檬酸循環。English: An activated acetyl-group carrier that feeds carbon into the citric acid cycle."],
["Lactate dehydrogenase","乳酸去氫酶","中文詳解：催化丙酮酸與乳酸互轉，同時使 NADH 與 NAD⁺互相轉換，幫助缺氧時維持糖解作用。English: An enzyme that catalyzes interconversion of pyruvate and lactate with NADH/NAD+."],
["Uncoupling protein","解偶聯蛋白","中文詳解：使質子回流不經 ATP 合成酶，將部分氧化能量以熱形式釋放，例如棕色脂肪的 UCP1。English: A protein that dissipates the proton gradient without ATP synthesis, releasing energy as heat."]
],
"光合作用":[
["Antenna complex","集光複合體","中文詳解：由色素與蛋白質組成，吸收光子並將激發能傳遞至反應中心。English: Pigment-protein complexes that capture light and transfer excitation energy to reaction centers."],
["Reaction center","反應中心","中文詳解：光系統中發生電荷分離的核心色素蛋白區域，將光能轉為電子傳遞能量。English: The pigment-protein core where light-driven charge separation initiates electron transfer."],
["P680","P680 反應中心葉綠素","中文詳解：光系統 II 的特殊葉綠素 a 對，最大吸收峰約在 680 nm，參與電子供應與水分解連結。English: The special chlorophyll a pair at the reaction center of photosystem II."],
["P700","P700 反應中心葉綠素","中文詳解：光系統 I 的特殊葉綠素 a 對，最大吸收峰約在 700 nm，將高能電子傳給鐵氧還蛋白。English: The special chlorophyll a pair at the reaction center of photosystem I."],
["Plastoquinone","質體醌","中文詳解：位於類囊體膜中的脂溶性電子載體，可接收光系統 II 電子並攜帶質子。English: A lipid-soluble electron carrier that transfers electrons from photosystem II toward cytochrome b6f."],
["Cytochrome b6f complex","細胞色素 b6f 複合體","中文詳解：類囊體膜電子傳遞複合體，將電子由質體醌傳向質體藍素並協助建立質子梯度。English: A thylakoid membrane complex that transfers electrons and contributes to proton translocation."],
["Plastocyanin","質體藍素","中文詳解：含銅的可溶性電子載體，在類囊體腔中將電子由 b6f 複合體傳給光系統 I。English: A copper-containing protein that carries electrons to photosystem I."],
["Ferredoxin","鐵氧還蛋白","中文詳解：含鐵硫中心的電子載體，可將光系統 I 電子傳給 NADP⁺還原酶。English: An iron-sulfur protein that transfers electrons from photosystem I to ferredoxin-NADP+ reductase."],
["Ferredoxin-NADP+ reductase","鐵氧還蛋白－NADP⁺還原酶","中文詳解：催化 NADP⁺接受電子與質子形成 NADPH，是線性電子流的末端酵素。English: The enzyme that reduces NADP+ to NADPH using electrons from ferredoxin."],
["Cyclic electron flow","循環電子流","中文詳解：光系統 I 電子回流至電子傳遞鏈，增加 ATP 產生而不淨生成 NADPH 或氧氣。English: Electron flow around photosystem I that increases ATP production without net NADPH or O2 formation."],
["Photorespiration","光呼吸","中文詳解：Rubisco 將氧氣而非二氧化碳加到 RuBP 後引發的回收途徑，消耗能量並降低碳固定效率。English: A pathway initiated when Rubisco oxygenates RuBP, consuming energy and releasing previously fixed carbon."],
["Bundle-sheath cell","維管束鞘細胞","中文詳解：C4 植物中圍繞葉脈的細胞，常進行較高濃度 CO₂ 下的卡爾文循環。English: Cells surrounding leaf vascular bundles where the Calvin cycle commonly operates in C4 plants."],
["Mesophyll cell","葉肉細胞","中文詳解：葉片內含葉綠體的主要光合細胞；C4 植物先在此進行初步 CO₂ 固定。English: Photosynthetic leaf cells where initial carbon fixation occurs in C4 plants."],
["Phosphoglycolate","磷酸乙醇酸","中文詳解：Rubisco 氧化 RuBP 時產生的二碳化合物，需經光呼吸回收途徑處理。English: A two-carbon product formed by the oxygenase activity of Rubisco."],
["Compensation point","補償點","中文詳解：光合作用與呼吸作用速率相等時的光強度或 CO₂ 條件，淨氣體交換為零。English: The condition at which photosynthetic carbon gain equals respiratory carbon loss."],
["Action spectrum","作用光譜","中文詳解：不同波長光對光合作用效率的影響曲線，可與色素吸收光譜比較。English: A plot showing the effectiveness of different wavelengths in driving photosynthesis."]
],
"細胞分裂與生殖":[
["G1 phase","G1 期","中文詳解：細胞週期中 DNA 複製前的生長階段，細胞合成 RNA、蛋白質並評估是否進入 S 期。English: The first gap phase when a cell grows and prepares for DNA replication."],
["G2 phase","G2 期","中文詳解：DNA 複製後、進入有絲分裂前的階段，進行生長並檢查 DNA 複製與損傷。English: The post-replication phase in which a cell prepares for mitosis."],
["Kinetochore","動粒","中文詳解：染色體著絲點區域組成的蛋白質複合體，提供紡錘微管附著位置。English: A protein complex at the centromere that attaches chromosomes to spindle microtubules."],
["Metaphase plate","赤道板","中文詳解：中期染色體排列形成的假想平面，並非實際存在的細胞構造。English: The imaginary plane where chromosomes align during metaphase."],
["Chiasma","交叉點","中文詳解：減數分裂前期 I 中同源染色體非姊妹染色分體發生互換後可見的交叉位置。English: A visible crossover point between homologous nonsister chromatids."],
["Cohesin","黏連蛋白","中文詳解：維持姊妹染色分體連結的蛋白質複合體，在適當階段被切解除去。English: A protein complex that holds sister chromatids together."],
["Separase","分離酶","中文詳解：在後期啟動時切割 cohesin 的蛋白酶，使姊妹染色分體得以分離。English: A protease that cleaves cohesin to permit sister chromatid separation."],
["Anaphase-promoting complex (APC/C)","後期促進複合體","中文詳解：泛素連接酶複合體，促進 securin 與部分週期蛋白降解，推動細胞進入後期。English: An E3 ubiquitin ligase that triggers anaphase by targeting regulatory proteins for degradation."],
["Synaptonemal complex","聯會複合體","中文詳解：減數分裂前期 I 暫時連接同源染色體的蛋白質結構，協助配對與互換。English: A protein structure that aligns homologous chromosomes during meiotic prophase I."],
["Nondisjunction","不分離","中文詳解：同源染色體或姊妹染色分體未能正常分離，可能造成配子染色體數目異常。English: Failure of homologous chromosomes or sister chromatids to separate properly."],
["Aneuploidy","非整倍體","中文詳解：個別染色體增加或減少，而非整套染色體倍增，例如三染色體或單染色體。English: An abnormal chromosome number involving the gain or loss of individual chromosomes."],
["Polyploidy","多倍體","中文詳解：細胞具有三套或更多完整染色體組，常見於植物演化與育種。English: The condition of having more than two complete chromosome sets."],
["Synapsis","聯會","中文詳解：減數分裂前期 I 同源染色體彼此配對的過程，為互換提供條件。English: Pairing of homologous chromosomes during meiotic prophase I."],
["Cytokinesis","胞質分裂","中文詳解：核分裂後將細胞質分隔成子細胞；動物細胞形成分裂溝，植物細胞形成細胞板。English: Division of the cytoplasm to produce separate daughter cells."],
["Quiescent phase (G0)","G0 靜止期","中文詳解：細胞暫時或長期離開增殖週期的狀態，仍可能執行正常代謝功能。English: A nondividing state in which cells remain metabolically active."]
],
"遺傳學":[
["Testcross","測交","中文詳解：將未知顯性表型個體與純合隱性個體交配，藉子代表型推測未知基因型。English: A cross with a homozygous recessive individual to determine an unknown genotype."],
["Dihybrid cross","雙因子雜交","中文詳解：同時追蹤兩個基因座的遺傳；在獨立分配與完全顯性等條件下，F2 表型比例可為 9:3:3:1。English: A genetic cross that follows inheritance of two traits."],
["Incomplete dominance","不完全顯性","中文詳解：雜合子表型介於兩種純合子之間，不代表等位基因在分子層級融合。English: An inheritance pattern in which the heterozygote has an intermediate phenotype."],
["Codominance","共顯性","中文詳解：雜合子中兩種等位基因的表現都可被辨認，例如 ABO 血型的 IA 與 IB。English: An inheritance pattern in which both alleles are fully expressed in a heterozygote."],
["Multiple alleles","複等位基因","中文詳解：族群中同一基因座存在兩種以上等位基因，但單一二倍體個體通常最多帶有兩種。English: More than two allele forms of a gene exist within a population."],
["Epistasis","上位作用","中文詳解：一個基因座的等位基因影響另一基因座的表現型，可能改變孟德爾比例。English: Interaction in which one gene locus modifies the phenotypic effect of another locus."],
["Pleiotropy","多效性","中文詳解：單一基因影響多種表型特徵，常因基因產物參與多個生理路徑。English: The influence of one gene on multiple phenotypic traits."],
["Polygenic inheritance","多基因遺傳","中文詳解：多個基因共同影響同一性狀，常呈連續變異，且容易受環境影響。English: Inheritance in which multiple genes contribute to a single trait."],
["Quantitative trait locus (QTL)","數量性狀基因座","中文詳解：與連續性狀變異有統計關聯的染色體區域，未必只包含單一因果基因。English: A genomic region associated with variation in a quantitative trait."],
["Linkage disequilibrium","連鎖不平衡","中文詳解：族群中不同基因座等位基因組合頻率偏離隨機獨立組合的狀態。English: Nonrandom association of alleles at different loci in a population."],
["Recombination frequency","重組率","中文詳解：重組型子代占總子代的比例，可用於估算同一染色體上基因間的遺傳距離。English: The proportion of recombinant offspring, used to estimate genetic distance."],
["Sex-linked inheritance","性聯遺傳","中文詳解：基因位於性染色體上所呈現的遺傳模式，常見 X 聯與 Y 聯性狀。English: Inheritance of traits controlled by genes located on sex chromosomes."],
["Pedigree","系譜圖","中文詳解：以標準符號呈現家族成員及性狀分布，用來推測遺傳模式與基因型。English: A diagram tracing a trait through multiple generations of a family."],
["Penetrance","外顯率","中文詳解：具有特定基因型的人中，實際表現相應表型的比例。English: The proportion of individuals with a genotype who express the associated phenotype."],
["Expressivity","表現度","中文詳解：具有相關基因型且表現性狀者，其表型表現程度的差異。English: The degree or intensity with which a genotype is expressed phenotypically."]
],
"分子生物學":[
["Semiconservative replication","半保留複製","中文詳解：DNA 複製後，每個子代 DNA 分子各含一股親代舊鏈與一股新合成鏈。English: DNA replication in which each daughter molecule contains one parental and one newly synthesized strand."],
["Replication fork","複製叉","中文詳解：DNA 雙股被解開後形成的 Y 形區域，是 DNA 聚合酶等複製蛋白工作的場所。English: The Y-shaped region where parental DNA strands are unwound and copied."],
["Leading strand","前導股","中文詳解：以連續方式朝複製叉前進方向合成的 DNA 新股，仍需引子啟動。English: The daughter DNA strand synthesized continuously toward the replication fork."],
["Lagging strand","落後股","中文詳解：因 DNA 聚合酶只能沿 5′→3′方向合成，而以岡崎片段不連續合成的 DNA 新股。English: The daughter strand synthesized discontinuously as Okazaki fragments."],
["Okazaki fragment","岡崎片段","中文詳解：落後股上短段 DNA，之後由 DNA 連接酶封合成完整鏈。English: Short DNA segments synthesized on the lagging strand during replication."],
["DNA helicase","DNA 解旋酶","中文詳解：利用 ATP 等能量解開 DNA 雙股間的氫鍵，使複製叉向前推進。English: An enzyme that unwinds the DNA double helix during replication."],
["DNA primase","DNA 引子酶","中文詳解：合成短 RNA 引子，提供 DNA 聚合酶可延伸的 3′-OH 端。English: An enzyme that synthesizes short RNA primers for DNA polymerase."],
["DNA ligase","DNA 連接酶","中文詳解：催化 DNA 骨架中相鄰片段間磷酸二酯鍵形成，連接岡崎片段。English: An enzyme that seals breaks in the DNA sugar-phosphate backbone."],
["Telomerase","端粒酶","中文詳解：以自身 RNA 作為模板延長染色體端粒，解決線性染色體末端複製問題。English: A ribonucleoprotein enzyme that extends chromosome ends using an internal RNA template."],
["Transcription","轉錄","中文詳解：以 DNA 為模板合成 RNA 的過程，真核細胞主要在細胞核內進行。English: Synthesis of RNA using a DNA template."],
["RNA polymerase","RNA 聚合酶","中文詳解：讀取 DNA 模板股並以 5′→3′方向合成 RNA，不需要 RNA 引子。English: An enzyme that synthesizes RNA from a DNA template."],
["Spliceosome","剪接體","中文詳解：由 snRNP 與蛋白質組成的複合體，移除前體 mRNA 內含子並連接外顯子。English: A ribonucleoprotein complex that removes introns from pre-mRNA."],
["Codon","密碼子","中文詳解：mRNA 上連續三個核苷酸構成的單位，指定胺基酸或翻譯終止訊號。English: A three-nucleotide sequence in mRNA that specifies an amino acid or stop signal."],
["Anticodon","反密碼子","中文詳解：tRNA 上與 mRNA 密碼子互補配對的三核苷酸序列。English: A three-nucleotide sequence in tRNA that pairs with an mRNA codon."],
["Polyribosome (polysome)","多核糖體","中文詳解：多個核糖體同時翻譯同一條 mRNA，可提升蛋白質合成效率。English: Multiple ribosomes translating a single mRNA molecule simultaneously."]
],
"基因表現調控與表觀遺傳":[
["Chromatin remodeling","染色質重塑","中文詳解：利用 ATP 依賴性複合體改變核小體位置或組成，調節 DNA 可接近性。English: ATP-dependent alteration of nucleosome positioning or composition to regulate DNA accessibility."],
["Nucleosome","核小體","中文詳解：DNA 繞在組蛋白八聚體外形成的基本包裝單位，影響基因可轉錄程度。English: The basic chromatin unit consisting of DNA wrapped around a histone octamer."],
["Histone code","組蛋白密碼","中文詳解：組蛋白尾端多種化學修飾的組合，可招募調控蛋白並影響染色質狀態。English: Combinations of histone modifications that influence chromatin function."],
["CpG island","CpG 島","中文詳解：DNA 中 CpG 二核苷酸密度較高的區域，常位於基因啟動子附近並參與甲基化調控。English: A genomic region enriched in CpG sites, often near gene promoters."],
["DNA demethylation","DNA 去甲基化","中文詳解：移除 DNA 上甲基標記的過程，可改變轉錄調控狀態；被動與主動途徑皆可能參與。English: Removal of methylation marks from DNA, potentially altering gene regulation."],
["Insulator","絕緣子序列","中文詳解：可限制增強子對特定啟動子的作用範圍，或阻隔異染色質擴散的調控 DNA 元件。English: A regulatory DNA element that can block enhancer-promoter communication or heterochromatin spreading."],
["Mediator complex","媒介體複合體","中文詳解：連接轉錄因子與 RNA 聚合酶 II 基礎轉錄機器的大型蛋白質複合體。English: A multiprotein complex that links transcription factors to RNA polymerase II."],
["RNA interference (RNAi)","RNA 干擾","中文詳解：利用小 RNA 引導蛋白質複合體辨識目標 RNA，造成降解或翻譯抑制。English: Gene silencing directed by small RNAs that guide sequence-specific RNA targeting."],
["Small interfering RNA (siRNA)","小干擾 RNA","中文詳解：通常由雙股 RNA 加工而來，導引 RISC 辨識互補 mRNA 並促進切割。English: A short RNA that guides RISC to complementary target RNA for cleavage."],
["Small nuclear RNA (snRNA)","小核 RNA","中文詳解：與蛋白質形成 snRNP，參與真核前體 mRNA 剪接。English: A nuclear RNA component of snRNPs involved in pre-mRNA splicing."],
["Long noncoding RNA (lncRNA)","長鏈非編碼 RNA","中文詳解：長度通常超過 200 個核苷酸且不以蛋白質為主要產物，可參與染色質、轉錄及 RNA 調控。English: A long RNA that does not encode a protein and can regulate gene expression."],
["Alternative promoter","替代啟動子","中文詳解：同一基因可使用不同啟動子起始轉錄，產生不同轉錄本或組織特異性表現。English: An alternative transcription start region that can produce distinct transcripts."],
["RNA editing","RNA 編輯","中文詳解：RNA 轉錄後核苷酸序列被改變的過程，可影響密碼子、剪接或 RNA 功能。English: Post-transcriptional alteration of an RNA nucleotide sequence."],
["Translational repression","轉譯抑制","中文詳解：調控因子阻止核糖體起始或延伸，使 mRNA 雖存在卻不產生相應蛋白質。English: Regulation that reduces protein synthesis from an mRNA."],
["Epigenetic inheritance","表觀遺傳傳遞","中文詳解：不改變 DNA 鹼基序列的調控狀態在細胞分裂或世代間維持傳遞。English: Transmission of gene-regulatory states without changes in DNA sequence."]
],
"生物科技":[
["Polymerase chain reaction (PCR)","聚合酶連鎖反應","中文詳解：透過變性、引子退火與延伸三步驟，在體外大量擴增特定 DNA 片段。English: A method for exponential amplification of a defined DNA segment."],
["Reverse transcription PCR (RT-PCR)","反轉錄聚合酶連鎖反應","中文詳解：先以反轉錄酶將 RNA 轉成 cDNA，再以 PCR 擴增，常用於分析 RNA 表現。English: PCR preceded by conversion of RNA into complementary DNA."],
["Quantitative PCR (qPCR)","即時定量 PCR","中文詳解：利用螢光訊號追蹤擴增過程，可估算起始核酸量；RT-qPCR 常用於 RNA 表現分析。English: PCR that monitors amplification in real time to quantify nucleic acid."],
["Gel electrophoresis","凝膠電泳","中文詳解：利用電場使帶電分子在凝膠中移動，常依 DNA 片段大小分離。English: A technique that separates charged molecules through a gel under an electric field."],
["Restriction endonuclease","限制酶","中文詳解：辨識特定 DNA 序列並切割磷酸二酯骨架，可產生平端或黏性末端。English: An enzyme that cleaves DNA at or near specific recognition sequences."],
["DNA ligation","DNA 接合","中文詳解：利用 DNA 連接酶將 DNA 片段末端連接，常用於重組 DNA 建構。English: Enzymatic joining of DNA fragments through phosphodiester bond formation."],
["Plasmid vector","質體載體","中文詳解：可在宿主細胞中複製的小型 DNA 分子，常攜帶目的基因與選殖標記。English: A small replicating DNA molecule used to carry foreign genetic material."],
["Selectable marker","可選標記","中文詳解：使成功取得載體的細胞能在特定條件下被辨識或選出，例如抗生素抗性基因。English: A genetic feature that allows identification or selection of transformed cells."],
["Transformation","轉形作用","中文詳解：細胞攝取外源 DNA 的過程；細菌自然轉形與實驗室轉形皆可發生。English: Uptake of external DNA by a cell."],
["Transfection","轉染","中文詳解：將核酸導入真核細胞的技術，可使用脂質、電穿孔或其他載體。English: Introduction of nucleic acids into eukaryotic cells by nonviral methods."],
["CRISPR-Cas9","CRISPR-Cas9 基因編輯","中文詳解：利用導引 RNA 將 Cas9 核酸酶帶至目標序列，造成 DNA 切割，再由細胞修復機制產生編輯。English: A genome-editing system in which guide RNA directs Cas9 to a target DNA sequence."],
["Guide RNA (gRNA)","導引 RNA","中文詳解：提供序列辨識資訊，使 CRISPR 相關蛋白定位至目標核酸。English: An RNA molecule that directs a CRISPR-associated protein to a target sequence."],
["Sanger sequencing","桑格定序","中文詳解：利用雙去氧核苷酸造成鏈終止，依片段長度推定 DNA 鹼基順序。English: A DNA sequencing method based on chain termination by dideoxynucleotides."],
["Next-generation sequencing (NGS)","次世代定序","中文詳解：同時大量讀取 DNA 或 RNA 片段的高通量定序技術。English: High-throughput sequencing technologies that read many nucleic acid fragments in parallel."],
["Single-cell sequencing","單細胞定序","中文詳解：以單一細胞為單位分析基因體或轉錄體，可揭示組織內細胞異質性。English: Sequencing-based analysis of genomic or transcriptomic information from individual cells."]
],
"呼吸與氣體交換":[
["Partial pressure","分壓","中文詳解：混合氣體中某一氣體所貢獻的壓力，決定氣體擴散方向的重要因素。English: The pressure contributed by an individual gas in a mixture."],
["Alveolar ventilation","肺泡通氣量","中文詳解：每分鐘真正進入可進行氣體交換肺泡的新鮮空氣量，需扣除死腔通氣。English: The volume of fresh air reaching gas-exchanging alveoli per minute."],
["Dead space","死腔","中文詳解：進入呼吸道但未參與有效氣體交換的空氣體積，可分解剖死腔與生理死腔。English: Ventilated air that does not participate effectively in gas exchange."],
["Tidal volume","潮氣容積","中文詳解：一次平靜吸氣或呼氣的空氣量，會隨體型與活動狀態改變。English: The volume of air inhaled or exhaled during a normal breath."],
["Inspiratory reserve volume","吸氣儲備量","中文詳解：平靜吸氣後仍可額外吸入的最大空氣量。English: The additional volume that can be inhaled after a normal inspiration."],
["Expiratory reserve volume","呼氣儲備量","中文詳解：平靜呼氣後仍可額外呼出的最大空氣量。English: The additional volume that can be exhaled after a normal expiration."],
["Residual volume","殘氣量","中文詳解：最大呼氣後仍留在肺內的空氣量，可避免肺泡完全塌陷。English: The air remaining in the lungs after maximal expiration."],
["Vital capacity","肺活量","中文詳解：最大吸氣後可呼出的最大空氣量，等於潮氣容積加吸氣與呼氣儲備量。English: The maximum volume exhaled after a maximal inspiration."],
["Functional residual capacity","功能性肺餘量","中文詳解：平靜呼氣結束時肺內剩餘空氣量，等於呼氣儲備量加殘氣量。English: The volume remaining in the lungs after a normal expiration."],
["Surfactant","肺表面活性物質","中文詳解：由第二型肺泡細胞分泌，降低肺泡液氣界面表面張力，避免肺泡塌陷並降低呼吸功。English: A substance that lowers alveolar surface tension and helps prevent collapse."],
["Type I alveolar cell","第一型肺泡細胞","中文詳解：扁平薄型肺泡上皮細胞，覆蓋大部分肺泡表面，構成氣體交換屏障。English: Thin squamous cells that form most of the alveolar gas-exchange surface."],
["Type II alveolar cell","第二型肺泡細胞","中文詳解：分泌肺表面活性物質，亦可增殖並補充受損肺泡上皮細胞。English: Alveolar cells that secrete surfactant and can regenerate alveolar epithelium."],
["Bohr effect","波耳效應","中文詳解：CO₂ 增加或 pH 降低會降低血紅素對氧的親和力，促進組織釋氧。English: Reduced hemoglobin oxygen affinity at higher CO2 or lower pH."],
["Haldane effect","海爾登效應","中文詳解：血紅素去氧後較能攜帶 CO₂ 與 H⁺，有助組織端運輸 CO₂；肺部氧合則促進 CO₂ 釋放。English: Deoxygenated hemoglobin carries more carbon dioxide and hydrogen ions."],
["Oxygen dissociation curve","氧解離曲線","中文詳解：描述血紅素氧飽和度與氧分壓關係的 S 形曲線，可反映協同結合。English: The sigmoidal relationship between hemoglobin oxygen saturation and oxygen partial pressure."],
["Central chemoreceptor","中樞化學受器","中文詳解：位於延腦附近，主要感受腦脊髓液 pH 變化，間接反映 CO₂ 水準。English: Receptors near the medulla that respond mainly to changes in cerebrospinal-fluid pH."]
],
"循環系統與血液":[
["Cardiac cycle","心動週期","中文詳解：一次心跳中舒張與收縮事件的完整序列，包含心房收縮、心室收縮及整體舒張。English: The sequence of atrial and ventricular contraction and relaxation during one heartbeat."],
["Stroke volume","搏出量","中文詳解：每次心室收縮射出的血液體積，受前負荷、後負荷及收縮力影響。English: The volume of blood ejected by a ventricle with each contraction."],
["Cardiac output","心輸出量","中文詳解：每分鐘單側心室輸出的血量，等於心率乘以搏出量。English: The volume of blood pumped by a ventricle per minute."],
["Ejection fraction","射出分率","中文詳解：心室舒張末期容積中每次收縮被射出的比例，是心室收縮功能指標之一。English: The fraction of end-diastolic ventricular volume ejected during systole."],
["Preload","前負荷","中文詳解：心室收縮前肌纖維被拉伸的程度，常以舒張末期容積或壓力近似。English: The myocardial stretch before contraction, related to end-diastolic filling."],
["Afterload","後負荷","中文詳解：心室射血時需克服的壓力或阻力，動脈壓升高通常會增加左心室後負荷。English: The pressure or resistance a ventricle must overcome to eject blood."],
["Frank-Starling mechanism","法蘭克－史達林機制","中文詳解：在生理範圍內，心室舒張充盈增加會使心肌伸展並提高收縮力量，協調回心血量與輸出量。English: Increased ventricular filling produces a stronger contraction within physiological limits."],
["Sinoatrial node","竇房結","中文詳解：右心房的主要起搏點，可自發產生電訊號並啟動正常心臟節律。English: The primary pacemaker that initiates the normal cardiac rhythm."],
["Atrioventricular node","房室結","中文詳解：延遲心房傳來的電訊號，使心室有時間完成充血，再傳至希氏束。English: A conduction structure that delays impulses before they enter the ventricles."],
["Bundle of His","希氏束","中文詳解：將房室結訊號傳入心室中隔，再經左右束支與浦肯野纖維傳導。English: The atrioventricular conduction bundle that carries impulses into the ventricles."],
["Purkinje fiber","浦肯野纖維","中文詳解：心室傳導系統的特化心肌纖維，可快速傳遞訊號使心室協調收縮。English: Specialized conducting fibers that rapidly distribute impulses through the ventricles."],
["Baroreceptor","壓力受器","中文詳解：感受血管壁伸展與血壓變化的機械受器，主要位於頸動脈竇與主動脈弓。English: Stretch-sensitive receptors that detect changes in arterial pressure."],
["Hematocrit","血比容","中文詳解：全血中紅血球所占體積比例，會受紅血球數量與血漿體積影響。English: The proportion of blood volume occupied by red blood cells."],
["Reticulocyte","網狀紅血球","中文詳解：尚未完全成熟、仍含殘餘 RNA 的紅血球，比例可反映骨髓造血反應。English: An immature red blood cell containing residual RNA."],
["Hemostasis","止血","中文詳解：血管受損後透過血管收縮、血小板栓與凝血反應減少出血。English: The physiological process that prevents blood loss after vascular injury."],
["Fibrinolysis","纖維蛋白溶解","中文詳解：以 plasmin 分解纖維蛋白血栓，協助血管修復後移除凝塊。English: Enzymatic breakdown of fibrin clots, primarily by plasmin."]
],
"排泄與滲透調節":[
["Nephron","腎元","中文詳解：腎臟的基本功能單位，由腎小體與腎小管構成，負責過濾、再吸收與分泌。English: The functional unit of the kidney responsible for filtration and tubular processing."],
["Glomerulus","腎絲球","中文詳解：腎小體內由微血管構成的毛細血管球，血漿中的水與小分子可被過濾。English: A tuft of capillaries where blood plasma is filtered into Bowman's capsule."],
["Bowman's capsule","鮑氏囊","中文詳解：包圍腎絲球的雙層囊狀構造，接收腎絲球濾液並導入近曲小管。English: The cup-shaped structure that collects filtrate from the glomerulus."],
["Proximal convoluted tubule","近曲小管","中文詳解：腎小管最前段，回收大部分水、鈉、葡萄糖、胺基酸與碳酸氫根。English: The nephron segment that reabsorbs most filtered nutrients, ions, and water."],
["Loop of Henle","亨利氏環","中文詳解：包含降支與升支，藉不同水與鹽通透性建立腎髓質滲透梯度。English: A nephron loop that establishes the medullary osmotic gradient."],
["Distal convoluted tubule","遠曲小管","中文詳解：參與鈉、鉀、鈣與酸鹼調節，受醛固酮及副甲狀腺素等訊號影響。English: A nephron segment involved in regulated ion and acid-base balance."],
["Collecting duct","集尿管","中文詳解：接收多個腎元濾液，受抗利尿激素調節水通透性，決定尿液濃縮程度。English: A duct that adjusts final urine concentration under hormonal control."],
["Filtration barrier","過濾屏障","中文詳解：由有窗孔內皮、基底膜及足細胞裂隙膜構成，限制血球與多數大蛋白通過。English: The glomerular barrier that permits water and small solutes while restricting cells and large proteins."],
["Glomerular filtration rate (GFR)","腎絲球過濾率","中文詳解：單位時間內所有腎絲球形成濾液的總量，是評估腎功能的重要指標。English: The total volume of filtrate produced by all glomeruli per unit time."],
["Countercurrent multiplier","逆流倍增機制","中文詳解：亨利氏環降支與升支的差異運輸建立髓質滲透梯度，協助濃縮尿液。English: The process by which the loop of Henle establishes a medullary osmotic gradient."],
["Countercurrent exchanger","逆流交換機制","中文詳解：直小血管以逆流方式交換水與溶質，維持腎髓質已建立的滲透梯度。English: The vasa recta exchange that helps preserve the medullary osmotic gradient."],
["Atrial natriuretic peptide (ANP)","心房利鈉胜肽","中文詳解：心房壁受伸展時釋放，可促進鈉與水排出並抑制部分腎素－血管張力素系統作用。English: A cardiac hormone that promotes sodium and water excretion."],
["Urea","尿素","中文詳解：胺基酸分解產生的含氮廢物，由肝臟尿素循環形成，再由腎臟排出。English: A nitrogenous waste product synthesized in the liver and excreted by the kidneys."],
["Ammonotelism","氨排泄型","中文詳解：以氨作為主要含氮廢物排出的方式，需大量水稀釋，常見於許多水生動物。English: Excretion of nitrogenous waste primarily as ammonia."],
["Uricotelism","尿酸排泄型","中文詳解：以尿酸排出氮廢物，耗水較少但合成成本較高，常見於鳥類、爬蟲類與昆蟲。English: Excretion of nitrogenous waste primarily as uric acid."]
],
"神經系統與感覺":[
["Resting membrane potential","靜止膜電位","中文詳解：未受刺激神經元膜內相對膜外呈負電位，主要由離子梯度與選擇性通透性形成。English: The voltage across a neuron membrane when it is not actively signaling."],
["Action potential","動作電位","中文詳解：膜電位快速且短暫的反轉，依賴電壓閘控鈉與鉀通道，沿軸突傳播。English: A rapid, transient reversal of membrane potential that propagates along an excitable membrane."],
["Threshold potential","閾值電位","中文詳解：足以啟動再生性動作電位的膜電位門檻；未達閾值通常不會產生完整動作電位。English: The membrane potential at which regenerative action-potential firing is initiated."],
["Depolarization","去極化","中文詳解：膜內外電位差減小，神經元常因 Na⁺進入而使膜內變得較不負。English: A reduction in membrane polarization, often caused by sodium influx in neurons."],
["Repolarization","再極化","中文詳解：動作電位後膜電位回復接近靜止值，主要與鉀離子外流及鈉通道失活有關。English: Return of the membrane potential toward its resting level after depolarization."],
["Hyperpolarization","過極化","中文詳解：膜電位短暫比靜止值更負，常因鉀通道延遲關閉或氯離子通透性增加。English: A membrane potential more negative than the resting level."],
["Saltatory conduction","跳躍式傳導","中文詳解：有髓軸突的動作電位在郎飛結間再生，提升傳導速度並降低離子交換範圍。English: Rapid impulse propagation between nodes of Ranvier in myelinated axons."],
["Node of Ranvier","郎飛結","中文詳解：髓鞘間裸露的軸突區域，富含電壓閘控離子通道。English: A gap between myelin segments where action potentials are regenerated."],
["Synaptic cleft","突觸間隙","中文詳解：化學突觸中突觸前與突觸後細胞間的狹窄空間，神經傳遞物質需擴散通過。English: The narrow extracellular gap between presynaptic and postsynaptic cells."],
["Neurotransmitter","神經傳遞物質","中文詳解：由神經元釋放、與受器結合並改變目標細胞活動的化學訊號。English: A chemical messenger released by neurons to influence target cells."],
["Acetylcholine","乙醯膽鹼","中文詳解：常見神經傳遞物質，作用於神經肌肉接合處、自律神經節及多種中樞突觸。English: A neurotransmitter used at neuromuscular junctions and many central and autonomic synapses."],
["GABA","γ-胺基丁酸","中文詳解：哺乳類中樞神經系統主要抑制性神經傳遞物質之一，常增加氯離子或鉀離子導通。English: A major inhibitory neurotransmitter in the mammalian central nervous system."],
["Glutamate","麩胺酸","中文詳解：中樞神經系統主要興奮性神經傳遞物質，參與突觸可塑性與學習記憶。English: The principal excitatory neurotransmitter in the central nervous system."],
["Temporal summation","時間加成","中文詳解：同一突觸在短時間內連續釋放訊號，使突觸後電位累積。English: Summation of postsynaptic potentials arriving repeatedly over a short time."],
["Spatial summation","空間加成","中文詳解：不同突觸同時輸入的突觸後電位在軸丘整合，決定是否達到動作電位閾值。English: Integration of postsynaptic potentials from multiple synapses at the same time."],
["Proprioceptor","本體感受器","中文詳解：感受肌肉長度、張力與關節位置的受器，提供身體姿勢與動作資訊。English: A sensory receptor that detects body position and movement."]
],
"內分泌與恆定":[
["Hypothalamic-pituitary axis","下視丘－腦垂腺軸","中文詳解：下視丘透過釋放或抑制激素調節腦垂腺，再影響周邊內分泌腺。English: A neuroendocrine system linking hypothalamic signals to pituitary and peripheral glands."],
["Tropic hormone","促激素","中文詳解：作用於其他內分泌腺並促使其分泌激素，例如促甲狀腺激素。English: A hormone that stimulates another endocrine gland."],
["Thyroid-stimulating hormone (TSH)","促甲狀腺激素","中文詳解：由腦垂腺前葉分泌，刺激甲狀腺合成與釋放甲狀腺素。English: A pituitary hormone that stimulates thyroid hormone production."],
["Adrenocorticotropic hormone (ACTH)","促腎上腺皮質激素","中文詳解：由腦垂腺前葉分泌，刺激腎上腺皮質分泌糖皮質激素。English: A pituitary hormone that stimulates the adrenal cortex."],
["Cortisol","皮質醇","中文詳解：腎上腺皮質分泌的糖皮質激素，參與壓力反應、血糖調節及免疫調控。English: A glucocorticoid involved in stress responses, metabolism, and immune regulation."],
["Epinephrine","腎上腺素","中文詳解：腎上腺髓質分泌的兒茶酚胺，提高心率與能量動員，參與急性壓力反應。English: A catecholamine that supports rapid sympathetic fight-or-flight responses."],
["Thyroxine (T4)","甲狀腺素","中文詳解：甲狀腺分泌的主要含碘激素之一，可在周邊組織轉為活性較高的 T3。English: A major thyroid hormone that can be converted to the more active T3."],
["Triiodothyronine (T3)","三碘甲狀腺素","中文詳解：甲狀腺激素中生物活性較高者，影響基礎代謝、發育與多種器官功能。English: The biologically more active thyroid hormone that regulates metabolism and development."],
["Parathyroid hormone (PTH)","副甲狀腺素","中文詳解：血鈣降低時增加分泌，促進骨鈣動員、腎臟鈣再吸收及活化維生素 D。English: A hormone that raises blood calcium through actions on bone, kidney, and vitamin D metabolism."],
["Insulin receptor","胰島素受器","中文詳解：具有酪胺酸激酶活性的膜受器，與胰島素結合後啟動細胞內訊息傳遞。English: A receptor tyrosine kinase activated by insulin binding."],
["Glucagon","升糖素","中文詳解：胰臟 α 細胞分泌，促進肝醣分解與糖質新生，提高血糖。English: A pancreatic hormone that raises blood glucose by stimulating hepatic glucose production."],
["Leptin","瘦素","中文詳解：主要由脂肪細胞分泌，向下視丘傳遞能量儲存訊息並參與食慾調節。English: An adipose-derived hormone that signals energy stores to the hypothalamus."],
["Melatonin","褪黑激素","中文詳解：松果體在黑暗時分泌增加，參與晝夜節律與睡眠時間調控。English: A pineal hormone that helps regulate circadian timing."],
["Circadian rhythm","晝夜節律","中文詳解：接近 24 小時的內在生理週期，可受光照等環境線索校時。English: An approximately 24-hour endogenous biological rhythm."],
["Second messenger","第二訊息分子","中文詳解：受器活化後在細胞內傳遞訊號的小分子或離子，例如 cAMP、Ca²⁺與 IP3。English: An intracellular signaling molecule that relays signals from activated receptors."]
],
"免疫系統":[
["Antigen-presenting cell (APC)","抗原呈現細胞","中文詳解：攝取並處理抗原，再以 MHC 分子呈現胜肽給 T 細胞，例如樹突細胞、巨噬細胞與 B 細胞。English: A cell that processes antigen and displays peptide fragments on MHC molecules."],
["Major histocompatibility complex (MHC)","主要組織相容性複合體","中文詳解：細胞表面呈現抗原胜肽的分子；MHC I 多呈現細胞內來源抗原，MHC II 多呈現胞外攝取抗原。English: Molecules that display peptide antigens for T-cell recognition."],
["MHC class I","第一類 MHC","中文詳解：多數有核細胞表現，呈現細胞內來源胜肽給 CD8⁺細胞毒性 T 細胞。English: MHC molecules that present intracellular peptides to CD8 T cells."],
["MHC class II","第二類 MHC","中文詳解：主要由專業抗原呈現細胞表現，呈現胞外攝取抗原給 CD4⁺輔助型 T 細胞。English: MHC molecules that present extracellularly derived peptides to CD4 T cells."],
["Clonal selection","克隆選擇","中文詳解：抗原選擇能特異辨識它的淋巴球，使其活化並增殖形成克隆。English: Antigen-driven activation and expansion of lymphocytes with matching receptors."],
["Clonal expansion","克隆增殖","中文詳解：活化的 B 或 T 細胞快速分裂，產生大量具有相同抗原專一性的細胞。English: Proliferation of activated lymphocytes into many antigen-specific cells."],
["Plasma cell","漿細胞","中文詳解：由活化 B 細胞分化而來，專門大量分泌抗體。English: A differentiated B cell specialized for antibody secretion."],
["Memory B cell","記憶 B 細胞","中文詳解：初次免疫反應後保留的 B 細胞，遇到相同抗原可快速產生次級反應。English: A long-lived B cell that supports a faster response upon re-exposure to antigen."],
["Cytotoxic T cell","細胞毒性 T 細胞","中文詳解：通常為 CD8⁺ T 細胞，可辨識 MHC I 上的抗原並誘導受感染或異常細胞死亡。English: A T cell that kills target cells displaying specific peptides on MHC class I."],
["Helper T cell","輔助型 T 細胞","中文詳解：通常為 CD4⁺ T 細胞，透過細胞激素協調 B 細胞、巨噬細胞及其他免疫細胞。English: A CD4 T cell that coordinates immune responses through cytokine signaling."],
["Regulatory T cell","調節型 T 細胞","中文詳解：抑制過度免疫反應並維持免疫耐受，降低對自身組織的攻擊。English: A T-cell subset that suppresses excessive immune responses and supports tolerance."],
["Complement system","補體系統","中文詳解：血漿蛋白級聯反應，可促進調理作用、發炎及膜攻擊複合體形成。English: A cascade of plasma proteins that enhances inflammation, opsonization, and pathogen lysis."],
["Opsonization","調理作用","中文詳解：抗體或補體包覆病原體，使吞噬細胞更容易辨識並吞噬。English: Coating of pathogens to enhance recognition and phagocytosis."],
["Clonal deletion","克隆刪除","中文詳解：發育中的淋巴球若強烈辨識自身抗原，可能被誘導凋亡以建立中樞耐受。English: Elimination of self-reactive lymphocytes during immune development."],
["Immunological memory","免疫記憶","中文詳解：初次免疫後保留記憶細胞，使再次遇到相同抗原時反應更快且通常更強。English: The capacity of the adaptive immune system to respond more rapidly after prior exposure."]
],
"生殖與發育":[
["Gonad","性腺","中文詳解：產生配子並分泌性類固醇激素的器官，脊椎動物主要為睪丸與卵巢。English: An organ that produces gametes and sex hormones."],
["Spermatogenesis","精子生成","中文詳解：精原細胞經有絲分裂、減數分裂及分化形成精子的過程。English: The process by which spermatogonia develop into mature sperm cells."],
["Oogenesis","卵子生成","中文詳解：卵原細胞經生長與減數分裂形成卵細胞，細胞質分配不均，通常只形成一個大型功能性卵。English: The process of egg development involving unequal cytoplasmic division."],
["Sertoli cell","塞托利氏細胞","中文詳解：位於曲細精管內，支持生殖細胞發育、形成血睪屏障並分泌抑制素。English: A testicular support cell that nurtures developing sperm and forms the blood-testis barrier."],
["Leydig cell","萊迪希氏細胞","中文詳解：位於睪丸間質，受 LH 刺激分泌睪固酮。English: An interstitial testicular cell that produces testosterone in response to LH."],
["Corpus luteum","黃體","中文詳解：排卵後由濾泡殘餘形成，主要分泌黃體素以維持子宮內膜。English: The post-ovulatory follicular structure that secretes progesterone."],
["Blastocyst","囊胚","中文詳解：哺乳類早期胚胎階段，含內細胞團、滋養層及囊胚腔，之後進行著床。English: An early mammalian embryo containing an inner cell mass, trophoblast, and blastocoel."],
["Gastrulation","原腸胚形成","中文詳解：胚胎細胞大規模移動與重排，形成外胚層、中胚層及內胚層。English: The developmental process that establishes the three primary germ layers."],
["Neurulation","神經胚形成","中文詳解：脊椎動物外胚層形成神經板並閉合成神經管，後續發育為中樞神經系統。English: Formation of the neural tube from the embryonic neural plate."],
["Organogenesis","器官形成","中文詳解：胚層細胞分化與形態發生，逐步形成各種器官及器官系統。English: The developmental process through which organs form from embryonic tissues."],
["Induction","胚胎誘導","中文詳解：一群細胞釋放訊號影響鄰近細胞命運，促使其分化成特定組織。English: Signaling by one embryonic tissue that influences the developmental fate of another."],
["Morphogen","形態素","中文詳解：以濃度梯度方式作用，使細胞依接收到的濃度不同而採取不同發育命運的訊號分子。English: A signaling molecule that specifies cell fates in a concentration-dependent manner."],
["Apoptosis","細胞凋亡","中文詳解：受基因調控的程序性細胞死亡，參與胚胎塑形、組織更新及異常細胞清除。English: Programmed cell death that shapes tissues and removes unwanted cells."],
["Placenta","胎盤","中文詳解：母體與胚胎／胎兒間進行氣體、養分、廢物交換及激素分泌的暫時性器官。English: A temporary organ that mediates exchange and endocrine signaling between mother and fetus."],
["Amniotic fluid","羊水","中文詳解：包圍胚胎／胎兒的液體，可緩衝外力、維持環境並提供活動空間。English: Fluid surrounding the embryo or fetus that cushions and supports development."]
],
"植物學":[
["Apical meristem","頂端分生組織","中文詳解：位於根與莖頂端，細胞持續分裂並造成植物初級生長與器官形成。English: A meristem at root and shoot tips responsible for primary growth."],
["Lateral meristem","側生分生組織","中文詳解：包括維管形成層與木栓形成層，促進莖與根加粗的次級生長。English: Meristems such as vascular and cork cambia that produce secondary growth."],
["Vascular cambium","維管形成層","中文詳解：側生分生組織，向內形成次生木質部、向外形成次生韌皮部。English: A lateral meristem that produces secondary xylem inward and secondary phloem outward."],
["Cork cambium","木栓形成層","中文詳解：產生木栓細胞形成周皮，取代老化器官表皮的保護功能。English: A lateral meristem that produces cork cells as part of the periderm."],
["Periderm","周皮","中文詳解：木栓形成層、木栓及栓內層構成的次級保護組織，取代表皮。English: The secondary protective tissue consisting of cork cambium, cork, and phelloderm."],
["Endodermis","內皮層","中文詳解：根皮層最內側一層細胞，具有凱氏帶，可控制水與溶質進入中柱。English: The innermost cortical layer that regulates entry into the vascular cylinder."],
["Casparian strip","凱氏帶","中文詳解：內皮層細胞壁上的木質素與栓質沉積帶，阻止水沿細胞壁自由通過並迫使選擇性跨膜。English: A lignin- and suberin-rich band that blocks apoplastic flow through the endodermis."],
["Pericycle","周鞘","中文詳解：位於內皮層內側的中柱外圍細胞層，可形成側根，也參與部分次級生長。English: The cell layer just inside the endodermis that gives rise to lateral roots."],
["Stele","中柱","中文詳解：根或莖中央的維管組織及相關組織區域，包含木質部、韌皮部與周鞘等。English: The central vascular cylinder of a root or stem."],
["Sieve-tube element","篩管分子","中文詳解：被子植物韌皮部主要運輸細胞，成熟時缺乏細胞核，端壁形成篩板。English: A living phloem cell specialized for translocation of sugars and other solutes."],
["Companion cell","伴細胞","中文詳解：與篩管分子緊密連接，提供代謝支持並參與韌皮部裝載與卸載。English: A nucleated phloem cell that supports sieve-tube elements metabolically."],
["Tracheid","管胞","中文詳解：木質部細長死細胞，具有木質化次生壁，經紋孔進行水分傳導與支持。English: A water-conducting xylem cell with lignified walls and pits."],
["Vessel element","導管分子","中文詳解：被子植物木質部常見的短而寬細胞，端壁穿孔後連成導管。English: A xylem cell whose perforated end walls join to form vessels."],
["Transpiration pull","蒸散拉力","中文詳解：葉片水分蒸散造成水勢下降，透過水分子凝聚力拉動木質部水柱向上。English: The tension generated by transpiration that pulls water upward through xylem."],
["Pressure-flow hypothesis","壓力流假說","中文詳解：韌皮部源端裝載糖造成滲透吸水與膨壓上升，推動汁液流向庫端。English: A model in which pressure differences drive phloem sap from sources to sinks."],
["Photoperiodism","光週期現象","中文詳解：植物依感受的日長或夜長調節開花等發育反應，常由葉片的光敏素與隱花色素系統參與。English: Plant responses to the relative lengths of day and night."]
],
"演化與分類":[
["Natural selection","天擇","中文詳解：可遺傳性狀造成繁殖成功差異，使相關等位基因在族群中的頻率隨世代改變。English: Differential reproductive success associated with heritable variation."],
["Genetic drift","遺傳漂變","中文詳解：等位基因頻率因隨機抽樣而改變，在小族群中特別明顯。English: Random changes in allele frequencies due to sampling effects."],
["Founder effect","創始者效應","中文詳解：少數個體建立新族群時，只攜帶原族群部分遺傳變異，造成頻率偏移。English: Genetic drift caused when a new population is founded by a small number of individuals."],
["Bottleneck effect","瓶頸效應","中文詳解：族群數量突然大幅下降後，倖存者的基因組成不一定代表原族群，造成遺傳多樣性降低。English: Loss of genetic variation after a population is drastically reduced."],
["Gene flow","基因流","中文詳解：個體遷移並繁殖，使等位基因在不同族群間移動，通常降低族群間差異。English: Movement of alleles between populations through migration and reproduction."],
["Mutation pressure","突變壓力","中文詳解：新突變不斷產生，使族群中出現新的等位基因，是遺傳變異的根本來源之一。English: Changes in allele frequencies caused by recurrent mutation."],
["Hardy-Weinberg equilibrium","哈溫平衡","中文詳解：在大族群、隨機交配、無突變、無遷移且無天擇等條件下，等位基因與基因型頻率維持穩定。English: A population-genetic model in which allele and genotype frequencies remain constant under specified assumptions."],
["Adaptive radiation","適應輻射","中文詳解：共同祖先的譜系快速分化，適應不同生態棲位並形成多種物種。English: Rapid diversification of a lineage into species adapted to different ecological niches."],
["Convergent evolution","趨同演化","中文詳解：親緣較遠的生物因相似選汰壓力獨立演化出相似特徵。English: Independent evolution of similar traits in distantly related lineages."],
["Divergent evolution","分歧演化","中文詳解：共同祖先的族群因環境或選汰壓力不同，逐漸形成不同特徵。English: Evolutionary divergence of related lineages from a common ancestor."],
["Homologous structure","同源構造","中文詳解：源自共同祖先的構造，即使現今功能不同仍可具有相似基本結構。English: Structures inherited from a common ancestor, potentially with different functions."],
["Analogous structure","同功構造","中文詳解：功能相似但演化來源不同的構造，通常由趨同演化形成。English: Structures with similar functions that evolved independently."],
["Vestigial structure","痕跡器官","中文詳解：祖先具有重要功能、現今功能減弱或改變的構造，仍可能保留其他用途。English: A reduced or modified structure inherited from ancestors."],
["Speciation","物種形成","中文詳解：族群間基因交流減少並逐漸累積差異，最終形成生殖隔離或不同物種。English: The evolutionary process by which populations become distinct species."],
["Reproductive isolation","生殖隔離","中文詳解：阻止不同族群成功交配或產生可育後代的機制，可分合子前與合子後隔離。English: Barriers that prevent gene flow through successful reproduction."],
["Phylogenetic tree","親緣演化樹","中文詳解：以分支表示物種或基因譜系的共同祖先關係，分支點代表推定的共同祖先。English: A branching diagram representing hypothesized evolutionary relationships."]
],
"生態學":[
["Niche","生態棲位","中文詳解：物種利用資源、環境需求及在群集中的功能角色，不等同於單純生活地點。English: The ecological role and resource-use pattern of a species."],
["Fundamental niche","基礎棲位","中文詳解：在沒有生物交互作用限制下，物種理論上可利用的環境與資源範圍。English: The full range of conditions and resources a species could use without biotic constraints."],
["Realized niche","實現棲位","中文詳解：受到競爭、捕食、寄生等生物交互作用限制後，物種實際利用的棲位。English: The portion of the fundamental niche actually occupied under biotic interactions."],
["Carrying capacity","環境容納量","中文詳解：在特定環境條件與資源限制下，環境可長期支持的族群規模。English: The population size an environment can sustain over time."],
["Density-dependent factor","密度依賴因子","中文詳解：影響強度會隨族群密度改變的因素，例如競爭、疾病與寄生。English: A factor whose effect changes with population density."],
["Density-independent factor","密度非依賴因子","中文詳解：影響不直接取決於族群密度的因素，例如極端氣候或自然災害。English: A factor that affects populations regardless of their density."],
["Ecological succession","生態演替","中文詳解：群集組成隨時間改變的過程，可分為初級演替與次級演替。English: The directional change in community composition over time."],
["Primary succession","初級演替","中文詳解：在缺乏土壤的新生基質上開始的演替，例如新形成的火山岩地表。English: Succession beginning on a surface without preexisting soil."],
["Secondary succession","次級演替","中文詳解：原有群集受干擾後，在土壤仍存在的地點重新建立群集。English: Community recovery after disturbance where soil remains."],
["Keystone species","關鍵種","中文詳解：相對於其數量或生物量，對群集結構有不成比例重大影響的物種。English: A species with a disproportionately large effect on community structure."],
["Trophic cascade","營養階層連鎖效應","中文詳解：高營養階層變化透過食物網向下影響多個營養階層與生態過程。English: Indirect effects across multiple trophic levels caused by changes at one level."],
["Biomagnification","生物放大作用","中文詳解：難分解且易累積的污染物沿食物鏈向高營養階層濃度增加。English: Increasing concentration of persistent substances at higher trophic levels."],
["Bioaccumulation","生物累積","中文詳解：物質由環境或食物進入個體的速率高於排除速率，使體內濃度隨時間增加。English: Buildup of a substance in an organism when uptake exceeds elimination."],
["Net primary productivity (NPP)","淨初級生產力","中文詳解：生產者固定的總能量扣除自身呼吸消耗後，供生長與其他營養階層利用的能量。English: Gross primary production minus producer respiration."],
["Gross primary productivity (GPP)","總初級生產力","中文詳解：生產者單位時間固定有機碳或能量的總量，尚未扣除自身呼吸。English: The total rate at which producers capture energy or fix carbon."],
["Ecological footprint","生態足跡","中文詳解：估算人類消費所需生產土地與吸收廢棄物能力的指標，常用全球公頃表示。English: An estimate of biologically productive area required to support resource use and waste absorption."]
],
"實驗與科學探究":[
["Null hypothesis","虛無假設","中文詳解：假設處理組與對照組之間沒有指定差異或關聯，統計檢定通常評估資料是否足以拒絕它。English: A hypothesis stating that no specified effect or association exists."],
["Alternative hypothesis","對立假設","中文詳解：與虛無假設相對，主張存在差異或關聯，可設定單尾或雙尾。English: A hypothesis that an effect or association exists."],
["Independent variable","自變因","中文詳解：研究者主動操縱或分組比較的變數，用來檢驗其對結果的影響。English: The variable manipulated or categorized by the researcher."],
["Dependent variable","應變因","中文詳解：研究中測量的結果變數，用以評估自變因可能造成的影響。English: The measured outcome used to assess an effect."],
["Controlled variable","控制變因","中文詳解：實驗中刻意維持相同的條件，避免成為混淆因素。English: A factor kept constant to reduce alternative explanations."],
["Confounding variable","混淆變因","中文詳解：同時與自變因及應變因相關，可能造成錯誤因果解釋的第三變數。English: A variable associated with both the predictor and outcome that can distort inference."],
["Random assignment","隨機分派","中文詳解：將實驗單位隨機分配至不同處理組，降低已知與未知因素造成的系統性差異。English: Assignment of experimental units to groups by chance."],
["Random sampling","隨機抽樣","中文詳解：從目標母群體以隨機方式選取樣本，提高樣本代表性並降低選樣偏差。English: Selection of sample members through a random process."],
["Replication","重複實驗","中文詳解：增加獨立實驗單位或重複試驗，以估計變異並提高結果可靠性。English: Repeating measurements or experiments to assess variability and reliability."],
["Technical replicate","技術重複","中文詳解：對同一樣本重複測量，主要評估儀器或操作測量誤差，不等同獨立生物樣本。English: Repeated measurements of the same sample to assess technical variability."],
["Biological replicate","生物重複","中文詳解：使用不同個體或獨立生物樣本重複實驗，用以估計生物個體間變異。English: Independent biological samples used to estimate biological variability."],
["Standard deviation","標準差","中文詳解：描述資料相對平均值的離散程度，數值越大代表資料分散程度通常越高。English: A measure of dispersion of observations around the mean."],
["Standard error","標準誤","中文詳解：統計量抽樣分布的標準差；平均數標準誤常為樣本標準差除以樣本數平方根。English: The standard deviation of a statistic's sampling distribution."],
["Confidence interval","信賴區間","中文詳解：依指定信賴水準與統計模型建立的參數合理範圍；不應解讀為固定參數有某機率落在已算出的區間。English: An interval estimate constructed by a procedure with a specified long-run coverage rate."],
["P-value","P 值","中文詳解：在虛無假設及模型條件成立時，觀察到目前或更極端資料的機率；不是虛無假設為真的機率。English: The probability, under the null model, of data at least as extreme as observed."],
["Effect size","效果量","中文詳解：量化差異或關聯的大小，補充顯著性檢定無法直接呈現的實際幅度。English: A quantitative measure of the magnitude of an effect or association."]
]
});


// Additional plant reproductive terminology: spores, gametophytes, embryo sac, and seed development.
(glossary["植物的生殖、發育與世代交替"] ||= []).push(
["Archegonium","頸卵器","中文詳解：苔蘚植物與多數蕨類、裸子植物的雌性生殖構造，內含卵細胞；不同植物類群的構造與保留情形不同。English: A multicellular female reproductive structure that contains an egg in many land plants."],
["Antheridium","精子器","中文詳解：苔蘚與多數蕨類等植物的雄性配子囊，產生具有鞭毛的精子；需水膜協助精子移動的類群較依賴潮濕環境。English: A male gametangium that produces sperm in many bryophytes and seedless vascular plants."],
["Microsporocyte","小孢子母細胞","中文詳解：位於小孢子囊內的二倍體細胞，經減數分裂形成單套小孢子，之後發育為雄配子體。English: A diploid cell that undergoes meiosis to produce haploid microspores."],
["Megasporocyte","大孢子母細胞","中文詳解：位於胚珠珠心中的二倍體細胞，經減數分裂形成大孢子，通常只有一個功能性大孢子繼續發育。English: A diploid cell that undergoes meiosis to produce megaspores within the ovule."],
["Microsporangium","小孢子囊","中文詳解：產生小孢子的孢子囊；被子植物花藥內通常具有四個小孢子囊，內含小孢子母細胞。English: A sporangium in which microspores are produced by meiosis."],
["Megasporangium","大孢子囊","中文詳解：產生大孢子的孢子囊；種子植物中主要對應胚珠內的珠心組織。English: A sporangium in which megaspores are produced."],
["Pollen sac","花粉囊","中文詳解：花藥內形成小孢子並發育成花粉粒的腔室，通常由花粉囊壁包圍。English: A chamber within an anther where microspores and pollen grains develop."],
["Generative cell","生殖細胞","中文詳解：花粉粒或花粉管中的細胞，之後分裂形成兩個精細胞，參與被子植物雙重受精。English: The cell in the male gametophyte that divides to produce two sperm cells."],
["Tube cell","管細胞","中文詳解：花粉粒中負責形成花粉管的細胞，其細胞核引導花粉管生長並輸送精細胞。English: The pollen cell that forms and guides the pollen tube."],
["Sperm cell","精細胞","中文詳解：被子植物雄配子體產生的單套雄配子，沿花粉管抵達胚囊，分別與卵細胞及中央細胞相關結構融合。English: A haploid male gamete delivered to the embryo sac through the pollen tube."],
["Embryo sac","胚囊","中文詳解：被子植物雌配子體，典型成熟胚囊含卵細胞、兩個助細胞、三個反足細胞及含兩個極核的中央細胞。English: The female gametophyte of an angiosperm, typically containing seven cells and eight nuclei."],
["Synergid","助細胞","中文詳解：位於胚囊珠孔端、鄰近卵細胞的兩個細胞，具有絲狀器並協助花粉管導引與精細胞釋放。English: One of two cells near the egg that help guide the pollen tube and receive sperm cells."],
["Antipodal cell","反足細胞","中文詳解：位於胚囊合點端的細胞，常為三個，可能參與營養或訊號功能，發育後可退化。English: Cells at the chalazal end of the embryo sac, often three in the common Polygonum-type embryo sac."],
["Polar nuclei","極核","中文詳解：胚囊中央細胞內的兩個單套核，通常在雙重受精時與一個精細胞融合，形成三倍體初生胚乳核。English: The two haploid nuclei in the central cell that typically fuse with one sperm during double fertilization."],
["Central cell","中央細胞","中文詳解：胚囊中體積較大的細胞，含極核，與一個精細胞融合後啟動胚乳形成。English: The large cell of the embryo sac containing polar nuclei and participating in endosperm formation."],
["Micropyle","珠孔","中文詳解：胚珠外珠被留下的微小開口，花粉管通常經此進入胚珠；種子成熟後常保留為種孔。English: The small opening in the integuments through which the pollen tube commonly enters the ovule."],
["Integument","珠被","中文詳解：包圍胚珠的保護組織，受精後發育為種皮；裸子植物與被子植物珠被數目可不同。English: The protective tissue surrounding the ovule that develops into the seed coat."],
["Nucellus","珠心","中文詳解：胚珠內部的孢子體組織，包圍大孢子或胚囊，可提供營養；部分植物成熟種子仍保留珠心。English: The ovule tissue surrounding the megasporocyte or embryo sac, sometimes persisting in the seed."],
["Seed coat","種皮","中文詳解：由胚珠珠被發育而成的種子外層保護組織，可降低胚受到機械損傷與乾燥的風險。English: The protective outer covering of a seed derived from the ovule integuments."],
["Cotyledon","子葉","中文詳解：種子植物胚的葉狀構造；雙子葉植物通常有兩片，單子葉植物通常有一片，可儲存或吸收養分。English: An embryonic leaf in a seed, often involved in nutrient storage or uptake."],
["Apomixis","無融合生殖","中文詳解：不經典型減數分裂與受精而形成種子的生殖方式，可能產生與母株基因型高度相同的後代。English: Asexual seed formation without the usual meiosis and fertilization."],
["Parthenocarpy","單為結果","中文詳解：子房未經受精便發育成果實，通常形成無籽果實；與無融合生殖形成種子的概念不同。English: Fruit development without fertilization, often producing seedless fruits."],
["Self-incompatibility","自交不親和性","中文詳解：植物辨識並阻止自身花粉完成受精的遺傳機制，可促進異花授粉並維持遺傳多樣性。English: A genetic mechanism that prevents self-pollen from effecting fertilization."],
["Sporophyll","孢子葉","中文詳解：具有孢子囊的葉或葉狀構造，常見於石松類、蕨類及裸子植物的生殖構造。English: A leaf or leaf-like structure that bears sporangia."],
["Strobilus","孢子葉球","中文詳解：多數孢子葉密集排列形成的錐狀生殖構造，例如石松類與松柏類的毬果。English: A compact cone-like structure composed of sporophylls bearing sporangia."],
["Heterospory","異型孢子","中文詳解：同一植物產生大小與功能不同的小孢子及大孢子，分別發育為雄、雌配子體，是種子植物演化的重要前適應。English: Production of distinct microspores and megaspores that develop into male and female gametophytes."],
["Homospory","同型孢子","中文詳解：植物只產生一種形態的孢子，通常發育為可產生精子與卵的配子體。English: Production of one general type of spore, commonly developing into a bisexual gametophyte."]
);


chapters[0].sections.push(
 ["生命現象與新陳代謝","生命活動包含物質與能量的取得、轉換及利用。代謝（metabolism）由合成代謝與分解代謝共同構成：合成代謝消耗能量建構複雜分子，分解代謝則拆解分子並轉移可利用能量。細胞呼吸、光合作用與生物合成都是代謝網絡的一部分；ATP 常作為能量耦聯媒介，將放能反應與需能反應連接。","代謝不等於單純消化或分解；生物體同時進行合成與分解，並依細胞需求調節速率。"],
 ["生長、發育與分化","生長是細胞數量、體積或生物量增加；發育是個體從形成到成熟的整體變化，包含形態、生理與行為改變；分化則是細胞在基因表現調控下形成不同結構與功能。多細胞生物的細胞通常具有相同或高度相似的基因組，但因表現的基因不同而產生肌肉細胞、神經細胞及上皮細胞等特化型態。","細胞分化通常不是因為細胞失去大部分基因，而是不同細胞選擇性表現不同基因。"],
 ["感應、反應、運動與繁殖","生物能感受內外環境刺激，透過受器、訊息傳遞及效應器產生反應。運動可發生於整個個體、細胞或細胞內構造，不應只以動物肌肉運動判斷生命。繁殖使遺傳資訊傳遞至下一代，可分為有性與無性方式；繁殖是物種延續的重要條件，但個體是否能繁殖並非判斷生命的唯一標準。","植物向光生長、細菌趨化及細胞內囊泡運輸都屬於不同尺度的反應或運動。"],
 ["恆定與適應","恆定性（homeostasis）是個體透過調節機制，使內部環境維持在可運作的範圍，例如體溫、血糖、體液滲透壓與酸鹼值。適應（adaptation）則指族群中可遺傳性狀經世代累積而提高特定環境下的繁殖成功；個體短期調節不等於演化適應。","負回饋常使偏離值回到設定範圍；適應是族群世代尺度的演化結果，不能把個體暫時適應環境直接稱為遺傳改變。"]
);
chapters[0].sections.find(section=>section[0]==="生命的共同特徵")[1]="生命以細胞為基本結構與功能單位，並呈現代謝、生長與發育、感應與反應、運動、繁殖及恆定等特徵。判斷生命需綜合多項特徵：病毒具有遺傳物質並能演化，但缺乏獨立代謝與細胞結構，必須依賴宿主細胞複製，因此其生命地位具爭議。理解生命特徵時，應把個體層級的活動與細胞層級的機制連結。";
chapters[0].sections.find(section=>section[0]==="水與生命")[1]="水分子具有極性，氧端帶部分負電、氫端帶部分正電，分子間可形成氫鍵。氫鍵網絡使水具有凝聚性、附著性、高比熱、高汽化熱及良好溶劑能力。高比熱可緩和環境與體液溫度變化；汽化吸熱有助蒸散散熱；凝聚性與附著性有助木質部水柱連續上升。水能溶解多種離子及極性分子，但非極性分子通常疏水。";
chapters[0].sections.find(section=>section[0]==="生物大分子")[1]="醣類由碳、氫、氧組成，單醣可形成雙醣與多醣；澱粉與肝醣主要儲能，纖維素則提供植物細胞壁結構。蛋白質由胺基酸以胜肽鍵連結，功能涵蓋催化、運輸、訊息與結構支持。脂質包含三酸甘油酯、磷脂及類固醇，具有儲能、膜構成與訊息調節功能。核酸由核苷酸構成，DNA 儲存遺傳資訊，RNA 參與資訊表現及調控。維生素與礦物質雖非主要供能大分子，卻參與酵素作用、骨骼構成及多種代謝。";
chapters[1].sections.find(section=>section[0]==="細胞學說與細胞觀察")[1]="細胞學說建立於顯微觀察與跨研究者的證據累積：Hooke 使用「cell」描述軟木切片中的小室，Leeuwenhoek 觀察活細胞與微生物；Schleiden 與 Schwann 提出植物及動物由細胞構成，Virchow 強調新細胞來自既有細胞。光學顯微鏡適合觀察細胞與較大型構造，電子顯微鏡可解析更細微的超微結構。放大倍率與解析度不同：放大只讓影像變大，解析度決定能否分辨相近細節。細胞形態常與其功能及所處組織相配合。";
chapters[1].sections.find(section=>section[0]==="原核與真核細胞")[1]="原核細胞（細菌與古菌）沒有核膜包圍的細胞核，DNA 位於擬核區，通常缺乏膜狀胞器；真核細胞具有細胞核及內質網、粒線體等膜狀胞器。兩者都具有細胞膜、細胞質、DNA 與核糖體。比較細胞時需分別觀察遺傳物質位置、胞器、細胞壁組成與細胞大小，不能只以是否有細胞壁判斷原核或真核。植物與動物細胞皆是真核細胞，但植物細胞通常具有纖維素細胞壁、大液胞，光合細胞另有葉綠體。";
chapters[1].sections.find(section=>section[0]==="主要胞器")[1]="細胞核以核膜包圍遺傳物質，核仁參與核糖體次單元形成；核糖體進行轉譯。粗糙內質網製造分泌蛋白與膜蛋白，平滑內質網參與脂質合成、解毒及鈣離子儲存；高基氏體修飾、分類與包裝蛋白質。粒線體進行有氧呼吸，葉綠體進行光合作用；溶體參與胞內消化，液胞負責儲存與滲透調節。細胞壁提供支撐與保護，中心粒參與微管組織及細胞分裂。";
chapters[1].sections.find(section=>section[0]==="內膜系統與蛋白質運輸（Endomembrane System）")[1]="分泌蛋白的資訊先由細胞核轉錄為 mRNA，核糖體在粗糙內質網上進行轉譯，新生多肽進入內質網腔或膜中摺疊與初步修飾，再由運輸囊泡送往高基氏體進一步修飾、分類及包裝，最後由分泌囊泡與細胞膜融合，透過胞吐釋放。此路徑展現內膜系統各胞器的協作；並非所有蛋白質都走分泌路徑，例如多數粒線體蛋白由細胞質核糖體合成後再輸入胞器。";

chapters[0].sections.push(["細胞學說與細胞觀察","細胞學說指出：所有生物由細胞構成；細胞是生命結構與功能的基本單位；新細胞來自既有細胞。Hooke 觀察軟木切片並使用 cell 一詞，Leeuwenhoek 觀察活細胞與微生物；Schleiden 與 Schwann 歸納植物與動物的細胞性，Virchow 強調細胞來自既有細胞。光學顯微鏡適合觀察細胞整體與較大型構造，電子顯微鏡解析度較高，可觀察超微結構。放大倍率描述影像大小，解析度則決定能否分辨相近細節，兩者不可混為一談。","細胞學說是由多位研究者累積證據建立；放大倍率高不代表解析度一定好，觀察結果也受樣本厚度、染色與光學條件影響。"]);
chapters[1].sections=chapters[1].sections.filter(section=>section[0]!=="細胞學說與細胞觀察");
const coreSectionTitlesByUnit = {"0":["生命的共同特徵","生命現象與新陳代謝","生長、發育與分化","感應、反應、運動與繁殖","恆定與適應","細胞學說與細胞觀察","水與生命","生物大分子","生物大分子的形成與分解","蛋白質結構與核酸方向性"],"1":["原核與真核細胞","主要胞器","內膜系統與蛋白質運輸（Endomembrane System）","細胞骨架與細胞連結（Cytoskeleton and Cell Junctions）","粒線體、葉綠體與內共生學說（Endosymbiotic Theory）"],"2":["流動鑲嵌模型","被動運輸","主動運輸與胞運輸","滲透、張力與水勢（Osmosis, Tonicity and Water Potential）","膜運輸蛋白與電化學梯度（Transport Proteins and Electrochemical Gradients）","膜運輸實驗與曲線判讀（Transport Experiments）"],"3":["酵素與反應速率","細胞呼吸總覽","發酵與能量比較","酵素動力學與反應條件（Enzyme Kinetics）","ATP、氧化還原與代謝耦聯（ATP, Redox and Metabolic Coupling）","電子傳遞鏈與化學滲透（Electron Transport and Chemiosmosis）"],"4":["光合作用概念","光反應","卡爾文循環與碳固定","C3、C4 與 CAM 植物的碳固定策略（C3, C4 and CAM Plants）","光合色素、作用光譜與限制因子（Photosynthetic Pigments and Action Spectrum）","光呼吸與光合作用限制因子（Photorespiration and Limiting Factors）"],"5":["細胞週期","有絲分裂","減數分裂與遺傳變異","細胞週期與檢查點（Cell Cycle and Checkpoints）","染色體數目、DNA 含量與倍數性（Chromosome Number and DNA Content）","染色體不分離與遺傳變異（Nondisjunction）"],"6":["基本遺傳概念","孟德爾定律","性聯遺傳與系譜","單因子與雙因子遺傳推理（Mendelian Crosses）","非孟德爾遺傳與性聯性狀（Non-Mendelian Inheritance）","連鎖、互換與基因定位（Linkage and Gene Mapping）"],"7":["DNA 結構與複製","轉錄與 RNA 加工","轉譯與基因表現","DNA 複製的方向與校對（DNA Replication）","轉錄、RNA 加工與轉譯（From Gene to Protein）","突變、修復與表現後果（Mutation and Consequences）"],"8":["被子植物生活史與倍數追蹤（Angiosperm Life Cycle）","授粉、雙重受精與種子形成（Pollination and Seed Formation）","植物繁殖策略與傳粉生態（Plant Reproductive Strategies）","花粉萌發、花粉管導引與不親和性（Pollen Tube Guidance）"],"9":["原核操縱組的整合調控（Operon Logic）","真核染色質與表觀遺傳調控（Chromatin and Epigenetics）","基因調控網路與實驗證據（Regulatory Networks and Evidence）"],"10":["DNA 分析技術","重組 DNA 與基因表現","基因編輯與倫理","基因工程工具與實驗流程（Tools in Genetic Engineering）","重組 DNA 的確認與表現（Verification and Expression of Recombinant DNA）","PCR、電泳與 DNA 片段判讀（PCR and Gel Electrophoresis）"],"11":["消化系統總覽","消化運動：蠕動與分節（Peristalsis and Segmentation）","胃腺細胞與胃液分泌調控（Gastric Cells and Acid Secretion）","醣類消化：由多醣到單醣（Carbohydrate Digestion）","蛋白質消化：胃與小腸的蛋白酶（Protein Digestion）","脂質消化：乳化、脂肪酶與微膠粒（Lipid Digestion）","胰液、膽汁與腸液的整合（Pancreatic Juice, Bile and Intestinal Juice）","小腸吸收表面積與上皮細胞（Surface Area and Enterocytes）","消化與吸收的整合比較（Integrated Nutrient Fate）","消化生理的實驗設計與資料判讀（Experimental Design）"],"12":["呼吸系統構造與通氣","氣體交換與運輸","呼吸調節與健康","肺通氣與胸腔壓力變化（Pulmonary Ventilation）","血紅素、氧解離曲線與二氧化碳運輸（Hemoglobin and Gas Transport）","肺容量、死腔與通氣效率（Lung Volumes and Ventilation）"],"13":["心臟與血液循環","血管與血壓","血液成分","心動週期與心音（Cardiac Cycle and Heart Sounds）","ABO、Rh 血型與輸血相容性（ABO and Rh Blood Groups）","心臟傳導系統與心電圖（Cardiac Conduction and ECG）"],"14":["內分泌訊息傳遞","負回饋與恆定","血糖與體溫調節","甲狀腺激素與鈣離子恆定（Thyroid Hormones and Calcium Homeostasis）","下視丘—腦下垂體—標的腺軸（Hypothalamic-Pituitary-Target Gland Axes）","激素受器與訊息傳遞（Hormone Receptors and Signal Transduction）"],"15":["泌尿系統與腎元","尿液形成","荷爾蒙與水鹽平衡","腎臟血流與濾過調節（Renal Blood Flow and Filtration）","腎髓質逆流倍增與濃縮尿液（Countercurrent Multiplication）","腎元各區段的運輸功能（Segmental Transport in the Nephron）"],"16":["神經系統組成","神經衝動與突觸","反射與感覺","動作電位與不應期（Action Potential and Refractory Period）","神經元結構與膠細胞（Neuron and Glial Cells）","感覺轉導與受器適應（Sensory Transduction）"],"17":["先天免疫（非專一性防禦）","後天免疫與淋巴球","抗體、疫苗與免疫記憶","先天免疫的細胞與發炎反應（Innate Immune Cells and Inflammation）","抗原呈現與 MHC（Antigen Presentation and MHC）","體液免疫、細胞媒介免疫與免疫記憶（Humoral and Cell-mediated Immunity）"],"18":["有性與無性生殖","人類生殖系統","胚胎發育","配子形成與生殖內分泌（Gametogenesis and Reproductive Hormones）","月經週期與荷爾蒙變化（Menstrual Cycle and Hormonal Regulation）","胚層、器官形成與發育訊號（Germ Layers and Organogenesis）"],"19":["植物組織與器官","木質部與蒸散拉力","韌皮部與源匯關係","根系吸收與根壓（Root Absorption and Root Pressure）","木質部水分運輸與內聚張力學說（Cohesion-Tension Theory）","韌皮部壓力流與源—庫關係（Phloem Pressure-Flow and Source-Sink）"],"20":["植物激素","向性與環境反應","光週期與開花","植物激素訊號傳遞與交互作用（Plant Hormone Signaling and Crosstalk）","光週期、光敏素與開花調控（Photoperiodism, Phytochrome and Flowering）","逆境生理、氣孔與植物防禦（Stress Physiology and Plant Defense）"],"21":["演化與天擇","演化機制","哈溫平衡","物種形成與生殖隔離（Speciation and Reproductive Isolation）","選擇模式與族群適應（Patterns of Selection）","突變、基因流與遺傳漂變（Mutation, Gene Flow and Genetic Drift）"],"22":["分類階層與命名","三域系統與生命演化","系統發生樹","同源構造、同功構造與演化證據（Homology, Analogy and Evidence）","分類學、演化支與共享衍徵（Taxonomy and Cladistics）","分子系統學與分子鐘（Molecular Phylogeny and Molecular Clock）"],"23":["生態層級與族群","群集交互作用","能量流與物質循環","族群成長與環境承載量（Population Growth and Carrying Capacity）","碳、氮與磷循環（Biogeochemical Cycles）","保育生物學與生態韌性（Conservation Biology and Resilience）"],"24":["科學方法與實驗設計","數據與圖表","推論與研究倫理","實驗設計：對照、重複與隨機化（Experimental Design）","抽樣、信賴區間與研究限制（Sampling and Uncertainty）","研究品質、可重現性與科學溝通（Reproducibility and Scientific Communication）"]};
const unitLearningObjectives = {
0:["辨識生命共同特徵與生物組織層級。","解釋水分子極性、氫鍵及其生理意義。","比較四大生物分子的單位、鍵結與功能。","說明脫水合成、水解及蛋白質變性。","以假說、變因、對照與證據分析生物問題。"],
1:["比較原核與真核細胞的構造及功能。","說明主要胞器的分工與協作。","追蹤分泌蛋白從合成到胞吐的路徑。","解釋細胞骨架、細胞連結與細胞運動。","以顯微觀察證據辨識細胞構造。"],
2:["說明細胞膜流動鑲嵌模型與選擇性通透。","比較簡單擴散、促進性擴散與滲透。","區分初級、次級主動運輸及胞運輸。","以水勢、張力與電化學梯度預測移動方向。","判讀膜運輸實驗的變因、曲線與限制。"],
3:["解釋酵素如何降低活化能並受環境調節。","比較糖解、檸檬酸循環與電子傳遞鏈。","說明 ATP、NADH、FADH₂與化學滲透的角色。","比較有氧呼吸與發酵的物質及能量收支。","分析酵素動力學與代謝調節資料。"],
4:["說明光合作用的場所、總反應與氧氣來源。","追蹤光系統、電子傳遞、ATP 與 NADPH 形成。","解釋卡爾文循環的碳固定、還原及再生。","比較 C3、C4、CAM 與光呼吸。","判讀色素吸收、作用光譜及限制因子。"],
5:["辨識細胞週期各階段與檢查點。","比較有絲分裂與減數分裂的目的及結果。","追蹤染色體數目與 DNA 含量的變化。","解釋互換、獨立分配與不分離。","連結細胞週期失控與細胞異常增殖。"],
6:["正確使用基因型、表現型與等位基因概念。","運用分離律及自由配合律解題。","比較顯性、隱性、不完全顯性與共顯性。","判讀系譜、性聯遺傳、連鎖與重組率。","以機率及卡方檢定評估遺傳資料。"],
7:["說明 DNA 結構、互補配對與半保留複製。","解釋 DNA 複製方向性、酵素分工及校對。","比較轉錄、RNA 加工與轉譯。","由密碼子追蹤胺基酸序列與蛋白質表現。","分析突變、修復與基因表現後果。"],
8:["比較 PCR、電泳、定序等 DNA 分析技術。","說明限制酶、連接酶與載體的分工。","追蹤重組 DNA 建構、轉形、篩選與確認。","解釋基因編輯的基本原理與限制。","評估基因工程應用的安全、倫理及證據。"],
9:["追蹤孢子體、孢子與配子體的世代交替。","比較雄、雌配子體的形成與位置。","說明授粉、花粉管生長及雙重受精。","連結胚乳、種子形成與植物繁殖策略。"],
10:["比較原核操縱組與真核基因調控。","解釋啟動子、轉錄因子及調控序列功能。","說明染色質修飾與 DNA 甲基化。","以實驗證據分析基因表現調控。"],
11:["說明消化道各區段及附屬器官的功能。","比較機械性與化學性消化及主要消化酵素。","解釋胃酸、胰液、膽汁與消化激素調控。","追蹤醣類、蛋白質、脂質與核酸的消化產物。","比較單醣、胺基酸與脂質的跨上皮運輸。","由構造或生理異常推論吸收障礙並判讀實驗。"],
12:["區分肺通氣、氣體交換與血液氣體運輸。","解釋胸腔壓力、肺容量及通氣效率。","以分壓梯度說明肺泡與組織氣體交換。","解釋血紅素氧解離曲線與二氧化碳運輸。","分析呼吸中樞、化學感受器與呼吸調節。"],
13:["追蹤血液在心臟、肺循環與體循環的流向。","解釋心動週期、瓣膜與心音。","比較動脈、靜脈、微血管及血壓調節。","說明血液成分、凝血與止血。","判讀 ABO、Rh 血型及輸血相容性。"],
14:["比較水溶性與脂溶性激素的受器及作用方式。","解釋負回饋、正回饋與內分泌軸。","說明胰島素與升糖素調節血糖的機制。","整合甲狀腺、腎上腺及鈣離子恆定。","以刺激、控制中心與效應器分析恆定反應。"],
15:["辨識腎元構造及腎臟血流路徑。","比較過濾、再吸收與分泌。","解釋逆流倍增及腎髓質滲透梯度。","說明 ADH、醛固酮與水鹽平衡。","判讀 GFR、尿液組成及腎功能資料。"],
16:["比較中樞、周邊神經系統與神經膠細胞。","解釋靜止膜電位、動作電位與不應期。","說明突觸傳遞及神經傳遞物質作用。","追蹤反射弧與感覺訊號整合。","比較不同感覺受器的轉導與適應。"],
17:["比較先天免疫與適應性免疫。","說明屏障、吞噬、發炎與補體作用。","解釋抗原呈現、MHC 與淋巴球活化。","比較體液免疫、細胞媒介免疫與抗體。","說明疫苗、免疫記憶及群體保護。"],
18:["比較有性與無性生殖的遺傳結果。","說明配子形成及生殖軸激素調控。","追蹤受精、卵裂、著床與胚胎發育。","解釋月經週期及卵巢、子宮週期的協調。","辨識胚層、器官形成與發育訊號。"],
19:["比較植物分生組織、基本組織與維管組織。","解釋根部吸收、水勢及根壓。","說明木質部水分運輸與蒸散拉力。","解釋韌皮部壓力流及源—庫關係。","連結氣孔調節與植物水分平衡。"],
20:["比較主要植物激素及其生理作用。","解釋生長素、向性與訊號傳遞。","說明光敏素、光週期及開花調控。","分析激素交互作用與逆境反應。","連結氣孔、蒸散及植物防禦。"],
21:["解釋天擇及適存度差異如何改變族群。","比較突變、基因流與遺傳漂變。","運用哈溫定律計算基因型及等位基因頻率。","比較選擇模式與族群適應。","說明物種形成及生殖隔離。"],
22:["使用分類階層與雙名法描述生物。","比較三域系統及主要演化創新。","解釋同源、同功構造與演化證據。","閱讀系統發生樹並辨識演化支。","評估分子序列與分子鐘的親緣推論。"],
23:["辨識個體、族群、群集與生態系層級。","判讀族群成長曲線及環境承載量。","分析競爭、捕食、互利與寄生等交互作用。","解釋能量流動及碳、氮、磷循環。","評估生物多樣性變化、保育與生態韌性。"],
24:["設計含自變因、依變因、控制變因及對照組的研究。","理解抽樣、重複、隨機化與偏差。","判讀圖表、統計量、不確定性與信賴區間。","區分相關、因果、觀察與實驗證據。","評估研究倫理、可重現性與結論限制。"]
};
function renderChapter(){const c=chapters[current];$("#reader").classList.toggle("digestive-reader",current===11);const coreTitles=coreSectionTitlesByUnit[current];const selectedIndices=coreTitles?coreTitles.map(title=>c.sections.findIndex(section=>section[0]===title)).filter(index=>index>=0):c.sections.map((_,index)=>index);if(coreTitles&&selectedIndices.length!==coreTitles.length)throw new Error("Core lesson section mapping incomplete for unit "+(current+1));const selectedSet=new Set(selectedIndices);const coreSections=selectedIndices.map(index=>c.sections[index]);const supportingSections=c.sections.filter((_,index)=>!selectedSet.has(index));const objectives=unitLearningObjectives[current]||c.sections.map(section=>section[0]);const inlineVideoSectionHints = {"0":[["生命的共同特徵"],["生命現象與新陳代謝"],["生長、發育與分化"],["感應、反應、運動與繁殖"],["感應、反應、運動與繁殖"],["恆定與適應"],["細胞學說與細胞觀察"],["細胞學說與細胞觀察"],["細胞學說與細胞觀察"],["細胞學說與細胞觀察"],["水與生命"],["生物大分子"],["生物大分子","蛋白質結構"],["生物大分子"],["生物大分子","核酸方向性"],["生物大分子"],["生物大分子的形成與分解"]],"1":[["原核與真核細胞"],["原核與真核細胞"],["主要胞器"],["主要胞器"],["主要胞器"],["主要胞器"],["主要胞器"],["主要胞器"],["主要胞器"],["主要胞器"],["內膜系統與蛋白質運輸（Endomembrane System）"],["細胞骨架與細胞連結（Cytoskeleton and Cell Junctions）"],["細胞骨架與細胞連結（Cytoskeleton and Cell Junctions）"],["原核與真核細胞"]],"2":[["流動鑲嵌模型"],["被動運輸"],["滲透、張力與水勢（Osmosis, Tonicity and Water Potential）"],["膜運輸實驗與曲線判讀（Transport Experiments）"]],"3":[["ATP、氧化還原與代謝耦聯（ATP, Redox and Metabolic Coupling）"],["細胞呼吸總覽"],["細胞呼吸總覽"],["ATP、氧化還原與代謝耦聯（ATP, Redox and Metabolic Coupling）"],["酵素動力學與反應條件（Enzyme Kinetics）"],["ATP、氧化還原與代謝耦聯（ATP, Redox and Metabolic Coupling）"]],"4":[["光合色素、作用光譜與限制因子（Photosynthetic Pigments and Action Spectrum）"],["光反應"],["光反應"],["卡爾文循環與碳固定"],["光反應"],["C3、C4 與 CAM 植物的碳固定策略（C3, C4 and CAM Plants）"],["光呼吸與光合作用限制因子（Photorespiration and Limiting Factors）"]],"5":[["細胞週期"],["細胞週期"],["有絲分裂"],["有絲分裂"],["有絲分裂"],["減數分裂與遺傳變異"],["減數分裂與遺傳變異"],["減數分裂與遺傳變異"]],"6":[["基本遺傳概念"],["孟德爾定律"],["單因子與雙因子遺傳推理（Mendelian Crosses）"],["單因子與雙因子遺傳推理（Mendelian Crosses）"],["非孟德爾遺傳與性聯性狀（Non-Mendelian Inheritance）"],["性聯遺傳與系譜"],["性聯遺傳與系譜"]],"7":[["DNA 結構與複製"],["DNA 結構與複製"],["DNA 複製的方向與校對（DNA Replication）"],["轉錄、RNA 加工與轉譯（From Gene to Protein）"],["轉錄與 RNA 加工"],["轉譯與基因表現"]],"8":[["被子植物生活史與倍數追蹤（Angiosperm Life Cycle）"],["被子植物生活史與倍數追蹤（Angiosperm Life Cycle）"],["被子植物生活史與倍數追蹤（Angiosperm Life Cycle）"],["授粉、雙重受精與種子形成（Pollination and Seed Formation）"],["被子植物生活史與倍數追蹤（Angiosperm Life Cycle）"],["授粉、雙重受精與種子形成（Pollination and Seed Formation）"]],"9":[["基因調控網路與實驗證據（Regulatory Networks and Evidence）"],["原核操縱組的整合調控（Operon Logic）"],["真核染色質與表觀遺傳調控（Chromatin and Epigenetics）"]],"10":[["基因工程工具與實驗流程（Tools in Genetic Engineering）"],["重組 DNA 與基因表現"],["基因工程工具與實驗流程（Tools in Genetic Engineering）"],["基因工程工具與實驗流程（Tools in Genetic Engineering）"],["重組 DNA 的確認與表現（Verification and Expression of Recombinant DNA）"],["重組 DNA 的確認與表現（Verification and Expression of Recombinant DNA）"],["基因編輯與倫理"]],"11":[["消化系統總覽","消化作用"],["小腸吸收表面積與上皮細胞（Surface Area and Enterocytes）"],["消化與吸收的整合比較（Integrated Nutrient Fate）"],["消化系統總覽"],["胃腺細胞與胃液分泌調控（Gastric Cells and Acid Secretion）"],["胰液、膽汁與腸液的整合（Pancreatic Juice, Bile and Intestinal Juice）"]],"12":[["呼吸系統構造與通氣"],["血紅素、氧解離曲線與二氧化碳運輸（Hemoglobin and Gas Transport）"],["血紅素、氧解離曲線與二氧化碳運輸（Hemoglobin and Gas Transport）"],["氣體交換與運輸"],["肺通氣與胸腔壓力變化（Pulmonary Ventilation）"],["呼吸調節與健康"]],"13":[["心臟與血液循環"],["心臟與血液循環"],["血管與血壓"],["心動週期與心音（Cardiac Cycle and Heart Sounds）"],["血管與血壓"],["血液成分","血漿","血小板"]],"14":[["內分泌訊息傳遞"],["內分泌訊息傳遞"],["激素受器與訊息傳遞（Hormone Receptors and Signal Transduction）"],["下視丘—腦下垂體—標的腺軸（Hypothalamic-Pituitary-Target Gland Axes）"],["下視丘—腦下垂體—標的腺軸（Hypothalamic-Pituitary-Target Gland Axes）"],["甲狀腺激素與鈣離子恆定（Thyroid Hormones and Calcium Homeostasis）"],["血糖與體溫調節"],["負回饋與恆定"]],"15":[["泌尿系統與腎元"],["泌尿系統與腎元"],["泌尿系統與腎元"],["腎臟血流與濾過調節（Renal Blood Flow and Filtration）"],["腎元各區段的運輸功能（Segmental Transport in the Nephron）"],["尿液形成"],["腎髓質逆流倍增與濃縮尿液（Countercurrent Multiplication）"],["荷爾蒙與水鹽平衡"]],"16":[["神經系統組成"],["神經元結構與膠細胞（Neuron and Glial Cells）"],["動作電位與不應期（Action Potential and Refractory Period）"],["動作電位與不應期（Action Potential and Refractory Period）"],["神經衝動與突觸"],["神經衝動與突觸"],["神經衝動與突觸"],["反射與感覺"]],"17":[["先天免疫（非專一性防禦）"],["先天免疫（非專一性防禦）"],["先天免疫（非專一性防禦）"],["先天免疫（非專一性防禦）"],["先天免疫的細胞與發炎反應（Innate Immune Cells and Inflammation）"],["先天免疫的細胞與發炎反應（Innate Immune Cells and Inflammation）"],["後天免疫與淋巴球"],["體液免疫、細胞媒介免疫與免疫記憶（Humoral and Cell-mediated Immunity）"]],"18":[["人類生殖系統"],["人類生殖系統"],["人類生殖系統"],["月經週期與荷爾蒙變化（Menstrual Cycle and Hormonal Regulation）"],["月經週期與荷爾蒙變化（Menstrual Cycle and Hormonal Regulation）"],["月經週期與荷爾蒙變化（Menstrual Cycle and Hormonal Regulation）"],["胚胎發育"],["胚層、器官形成與發育訊號（Germ Layers and Organogenesis）"]],"19":[["植物組織與器官"],["植物組織與器官"],["植物組織與器官"],["根系吸收與根壓（Root Absorption and Root Pressure）"],["根系吸收與根壓（Root Absorption and Root Pressure）"],["木質部水分運輸與內聚張力學說（Cohesion-Tension Theory）"],["韌皮部壓力流與源—庫關係（Phloem Pressure-Flow and Source-Sink）"],["韌皮部壓力流與源—庫關係（Phloem Pressure-Flow and Source-Sink）"]],"20":[["植物激素"],["植物激素"],["植物激素"],["植物激素訊號傳遞與交互作用（Plant Hormone Signaling and Crosstalk）"],["植物激素訊號傳遞與交互作用（Plant Hormone Signaling and Crosstalk）"],["植物激素訊號傳遞與交互作用（Plant Hormone Signaling and Crosstalk）"],["植物激素訊號傳遞與交互作用（Plant Hormone Signaling and Crosstalk）"],["向性與環境反應"]],"21":[["演化與天擇"],["演化機制"],["演化機制"],["演化機制"],["哈溫平衡"],["哈溫平衡"],["突變、基因流與遺傳漂變（Mutation, Gene Flow and Genetic Drift）"],["物種形成與生殖隔離（Speciation and Reproductive Isolation）"]],"22":[["同源構造、同功構造與演化證據（Homology, Analogy and Evidence）"],["同源構造、同功構造與演化證據（Homology, Analogy and Evidence）"],["同源構造、同功構造與演化證據（Homology, Analogy and Evidence）"],["同源構造、同功構造與演化證據（Homology, Analogy and Evidence）"],["系統發生樹"],["分類階層與命名"],["三域系統與生命演化"]],"23":[["生態層級與族群"],["族群成長與環境承載量（Population Growth and Carrying Capacity）"],["族群成長與環境承載量（Population Growth and Carrying Capacity）"],["群集交互作用"],["能量流與物質循環"],["碳、氮與磷循環（Biogeochemical Cycles）"],["碳、氮與磷循環（Biogeochemical Cycles）"]],"24":[["實驗設計：對照、重複與隨機化（Experimental Design）"],["實驗設計：對照、重複與隨機化（Experimental Design）"],["研究品質、可重現性與科學溝通（Reproducibility and Scientific Communication）"],["數據與圖表"],["抽樣、信賴區間與研究限制（Sampling and Uncertainty）"],["實驗設計：對照、重複與隨機化（Experimental Design）"]]};
function getInlineVideoSectionIndex(unit,videoIndex,sections){
 const hints=inlineVideoSectionHints[unit]?.[videoIndex]||[];
 const coreIndices=(coreSectionTitlesByUnit[unit]||[])
  .map(title=>sections.findIndex(section=>section[0]===title))
  .filter(index=>index>=0);
 const coreSet=new Set(coreIndices);
 const supportingIndices=sections.map((_,index)=>index).filter(index=>!coreSet.has(index));
 const exactMatches=indices=>indices.filter(index=>hints.includes(sections[index][0]));
 const matches=indices=>indices.filter(index=>hints.some(hint=>sections[index][0].includes(hint)));
 const bodyMatches=indices=>indices.filter(index=>hints.some(hint=>sections[index][1].includes(hint)));
 const video=(curatedVideoRecommendations[unit]||[])[videoIndex];
 const preferred=video?.[3]==="延伸"?supportingIndices:coreIndices;
 let found=exactMatches(preferred)[0]??matches(preferred)[0]??bodyMatches(preferred)[0]??-1;
 return found;
}
function bmHandoutEscape(value){return String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}
function renderInlineVideo(v,index,sourceIndex,section){
 return '<article class="bm-inline-video"><div class="bm-inline-video-meta"><span>'+(v[3]==="核心"?"核心觀念影片":"延伸觀念影片")+'</span><span>VIDEO '+String(index+1).padStart(2,"0")+'</span></div><h4>'+bilingual(v[0])+'</h4><p>'+bilingual(v[2])+'</p><div class="bm-inline-video-actions"><button type="button" class="bm-video-play" data-bm-video-id="'+v[1]+'">在本段播放</button></div><div class="bm-inline-video-player" hidden></div></article>';
}
const lessonVisualsByUnit = {
1:{
"原核與真核細胞":`<figure class="bio-figure lesson-concept-figure"><span class="figure-label">CELL STRUCTURE · 細胞構造比較</span><svg viewBox="0 0 900 350" role="img" aria-label="Comparison of prokaryotic and eukaryotic cells"><rect x="10" y="10" width="430" height="330" rx="18" fill="#f3f7ef" stroke="#9bb48f" stroke-width="2"/><rect x="460" y="10" width="430" height="330" rx="18" fill="#f3f7ef" stroke="#9bb48f" stroke-width="2"/><g font-family="Arial,sans-serif" fill="#294d35" text-anchor="middle"><text x="225" y="48" font-size="24" font-weight="700">原核細胞 Prokaryote</text><text x="675" y="48" font-size="24" font-weight="700">真核細胞 Eukaryote</text><ellipse cx="225" cy="190" rx="150" ry="105" fill="#e4f0df" stroke="#527c5a" stroke-width="5"/><path d="M140 170 C170 110 265 115 300 165 C335 220 235 270 170 225 C135 200 135 180 140 170Z" fill="none" stroke="#527c5a" stroke-width="5"/><g fill="#527c5a"><circle cx="155" cy="145" r="5"/><circle cx="190" cy="225" r="5"/><circle cx="285" cy="210" r="5"/><circle cx="260" cy="145" r="5"/></g><ellipse cx="675" cy="190" rx="150" ry="105" fill="#e4f0df" stroke="#527c5a" stroke-width="5"/><circle cx="675" cy="170" r="48" fill="#d5c9e8" stroke="#76618e" stroke-width="4"/><ellipse cx="600" cy="220" rx="35" ry="18" fill="#efc98d" stroke="#9b7441" stroke-width="3"/><ellipse cx="750" cy="220" rx="35" ry="18" fill="#efc98d" stroke="#9b7441" stroke-width="3"/><path d="M580 125 Q610 95 635 120 M715 125 Q745 95 775 120" fill="none" stroke="#527c5a" stroke-width="4"/><text x="225" y="310" font-size="19">擬核區 · 無核膜</text><text x="675" y="310" font-size="19">細胞核 · 膜狀胞器</text></g></svg><figcaption>圖解｜兩者都有細胞膜、細胞質、DNA 與核糖體；真核細胞另有核膜包圍的細胞核及多種膜狀胞器。示意圖非實際比例。</figcaption></figure>`,
"主要胞器":`<figure class="bio-figure lesson-concept-figure"><span class="figure-label">ORGANELLE NETWORK · 胞器分工</span><svg viewBox="0 0 900 330" role="img" aria-label="Protein secretion pathway through organelles"><g font-family="Arial,sans-serif" text-anchor="middle"><rect x="15" y="35" width="145" height="105" rx="14" fill="#e6eef8" stroke="#7896b6" stroke-width="3"/><text x="87" y="78" font-size="22" fill="#294d35" font-weight="700">細胞核</text><text x="87" y="108" font-size="17" fill="#45634d">DNA → mRNA</text><rect x="195" y="35" width="155" height="105" rx="14" fill="#e7f1e2" stroke="#7da276" stroke-width="3"/><text x="272" y="78" font-size="21" fill="#294d35" font-weight="700">粗糙內質網</text><text x="272" y="108" font-size="17" fill="#45634d">合成、摺疊</text><rect x="385" y="35" width="150" height="105" rx="14" fill="#f7ebd8" stroke="#c49b5d" stroke-width="3"/><text x="460" y="78" font-size="22" fill="#294d35" font-weight="700">運輸囊泡</text><text x="460" y="108" font-size="17" fill="#45634d">搬運蛋白質</text><rect x="570" y="35" width="145" height="105" rx="14" fill="#f2e5f0" stroke="#a77da1" stroke-width="3"/><text x="642" y="78" font-size="22" fill="#294d35" font-weight="700">高基氏體</text><text x="642" y="108" font-size="17" fill="#45634d">修飾、分類</text><rect x="750" y="35" width="135" height="105" rx="14" fill="#e6eef8" stroke="#7896b6" stroke-width="3"/><text x="817" y="78" font-size="22" fill="#294d35" font-weight="700">細胞膜</text><text x="817" y="108" font-size="17" fill="#45634d">胞吐分泌</text><g stroke="#527c5a" stroke-width="4" fill="none"><path d="M160 88 H190 M350 88 H380 M535 88 H565 M715 88 H745"/></g><g fill="#527c5a"><path d="M182 80 L194 88 L182 96Z"/><path d="M372 80 L384 88 L372 96Z"/><path d="M557 80 L569 88 L557 96Z"/><path d="M737 80 L749 88 L737 96Z"/></g><text x="450" y="210" font-size="22" fill="#294d35" font-weight="700">平滑內質網：脂質合成、解毒與鈣離子儲存</text><text x="450" y="255" font-size="20" fill="#45634d">粒線體：細胞呼吸與 ATP 生成　｜　溶體：胞內消化與回收</text></g></svg><figcaption>圖解｜分泌蛋白沿粗糙內質網 → 運輸囊泡 → 高基氏體 → 分泌囊泡 → 細胞膜的路徑移動；其他胞器各有不同功能。</figcaption></figure>`
},
2:{
"流動鑲嵌模型":`<figure class="bio-figure lesson-concept-figure"><span class="figure-label">FLUID MOSAIC MODEL · 磷脂雙層</span><svg viewBox="0 0 900 330" role="img" aria-label="Fluid mosaic model of a phospholipid bilayer"><rect x="12" y="10" width="876" height="310" rx="16" fill="#f8faf6" stroke="#d8e2d4" stroke-width="2"/><g fill="#dcae76" stroke="#9a6b3f" stroke-width="2"><g id="heads"><circle cx="70" cy="100" r="15"/><circle cx="125" cy="100" r="15"/><circle cx="180" cy="100" r="15"/><circle cx="235" cy="100" r="15"/><circle cx="290" cy="100" r="15"/><circle cx="345" cy="100" r="15"/><circle cx="400" cy="100" r="15"/><circle cx="455" cy="100" r="15"/><circle cx="510" cy="100" r="15"/><circle cx="565" cy="100" r="15"/><circle cx="620" cy="100" r="15"/><circle cx="675" cy="100" r="15"/><circle cx="730" cy="100" r="15"/><circle cx="785" cy="100" r="15"/><circle cx="840" cy="100" r="15"/><circle cx="70" cy="225" r="15"/><circle cx="125" cy="225" r="15"/><circle cx="180" cy="225" r="15"/><circle cx="235" cy="225" r="15"/><circle cx="290" cy="225" r="15"/><circle cx="345" cy="225" r="15"/><circle cx="400" cy="225" r="15"/><circle cx="455" cy="225" r="15"/><circle cx="510" cy="225" r="15"/><circle cx="565" cy="225" r="15"/><circle cx="620" cy="225" r="15"/><circle cx="675" cy="225" r="15"/><circle cx="730" cy="225" r="15"/><circle cx="785" cy="225" r="15"/><circle cx="840" cy="225" r="15"/></g></g><g stroke="#9a6b3f" stroke-width="5" stroke-linecap="round"><path d="M65 115 L60 165 M75 115 L80 165 M120 115 L115 165 M130 115 L135 165 M175 115 L170 165 M185 115 L190 165 M230 115 L225 165 M240 115 L245 165 M285 115 L280 165 M295 115 L300 165 M340 115 L335 165 M350 115 L355 165 M395 115 L390 165 M405 115 L410 165 M450 115 L445 165 M460 115 L465 165 M505 115 L500 165 M515 115 L520 165 M560 115 L555 165 M570 115 L575 165 M615 115 L610 165 M625 115 L630 165 M670 115 L665 165 M680 115 L685 165 M725 115 L720 165 M735 115 L740 165 M780 115 L775 165 M790 115 L795 165 M835 115 L830 165 M845 115 L850 165"/></g><g fill="#4d91bd" stroke="#2f6587" stroke-width="3"><rect x="330" y="70" width="55" height="185" rx="22"/><rect x="625" y="75" width="55" height="175" rx="22"/></g><g font-family="Arial,sans-serif" fill="#294d35" font-size="21"><text x="35" y="45">細胞外液</text><text x="35" y="295">細胞質</text><text x="700" y="55">親水頭部</text><text x="700" y="185">疏水脂肪酸尾部</text><text x="340" y="285">通道蛋白</text></g></svg><figcaption>圖解｜磷脂親水頭朝向細胞外液與細胞質，疏水尾朝向膜內部；通道蛋白提供離子或極性物質通過的路徑。示意圖非實際比例。</figcaption></figure>`,
"主動運輸與胞運輸":`<figure class="bio-figure lesson-concept-figure"><span class="figure-label">MEMBRANE TRANSPORT · 運輸機制</span><svg viewBox="0 0 900 330" role="img" aria-label="Comparison of passive transport active transport and vesicle transport"><rect x="12" y="10" width="876" height="310" rx="16" fill="#f8faf6" stroke="#d8e2d4" stroke-width="2"/><g font-family="Arial,sans-serif" text-anchor="middle"><rect x="30" y="40" width="250" height="235" rx="15" fill="#e7f1e2" stroke="#8baa7d" stroke-width="3"/><rect x="325" y="40" width="250" height="235" rx="15" fill="#f7ebd8" stroke="#c49b5d" stroke-width="3"/><rect x="620" y="40" width="250" height="235" rx="15" fill="#e6eef8" stroke="#7896b6" stroke-width="3"/><g fill="#294d35"><text x="155" y="78" font-size="23" font-weight="700">被動運輸</text><text x="450" y="78" font-size="23" font-weight="700">主動運輸</text><text x="745" y="78" font-size="23" font-weight="700">胞運輸</text><text x="155" y="230" font-size="18">順梯度　不直接耗 ATP</text><text x="450" y="230" font-size="18">逆梯度　需能量支持</text><text x="745" y="230" font-size="18">囊泡移動　需能量</text><text x="155" y="190" font-size="18">高濃度 → 低濃度</text><text x="450" y="190" font-size="18">低濃度 → 高濃度</text><text x="745" y="190" font-size="18">胞吞 ↔ 胞吐</text></g><g fill="#527c5a"><circle cx="100" cy="125" r="7"/><circle cx="130" cy="125" r="7"/><circle cx="160" cy="125" r="7"/><circle cx="190" cy="125" r="7"/><circle cx="220" cy="125" r="7"/><circle cx="375" cy="125" r="7"/><circle cx="405" cy="125" r="7"/><circle cx="435" cy="125" r="7"/><path d="M460 145 V105 M450 115 L460 103 L470 115" stroke="#527c5a" stroke-width="4" fill="none"/><path d="M690 135 Q745 175 800 135" stroke="#527c5a" stroke-width="5" fill="none"/><circle cx="745" cy="130" r="18" fill="#d7c6e8" stroke="#76618e" stroke-width="3"/></g></g></svg><figcaption>圖解｜被動運輸沿電化學梯度移動；主動運輸可逆梯度搬運；胞吞與胞吐以囊泡進出細胞。三者的能量需求與運輸形式不同。</figcaption></figure>`
},
20:{
"植物激素":`<figure class="bio-figure lesson-concept-figure"><span class="figure-label">PLANT HORMONE NETWORK · 植物激素作用網絡</span><svg viewBox="0 0 1000 560" role="img" aria-label="植物五大激素的主要作用與環境反應整合圖"><rect x="12" y="12" width="976" height="536" rx="18" fill="#f7faf4" stroke="#cbd9c5" stroke-width="2"/><g font-family="Arial,'Noto Sans TC',sans-serif" text-anchor="middle"><rect x="365" y="35" width="270" height="64" rx="12" fill="#e7efe2" stroke="#77936f" stroke-width="2"/><text x="500" y="62" font-size="23" font-weight="700" fill="#294d35">環境與發育訊號</text><text x="500" y="84" font-size="15" fill="#526b55">光照・重力・水分・成熟度</text><path d="M500 100 V135 M120 135 H880 M120 135 V170 M310 135 V170 M500 135 V170 M690 135 V170 M880 135 V170" stroke="#7d9875" stroke-width="3" fill="none"/><g><rect x="35" y="170" width="170" height="150" rx="12" fill="#e9f1df" stroke="#88a477" stroke-width="2"/><text x="120" y="205" font-size="22" font-weight="700" fill="#31583a">生長素</text><text x="120" y="230" font-size="15" fill="#42624a">Auxin</text><text x="120" y="265" font-size="16" fill="#294d35">細胞伸長</text><text x="120" y="290" font-size="16" fill="#294d35">頂芽優勢・向性</text></g><g><rect x="225" y="170" width="170" height="150" rx="12" fill="#f4eddc" stroke="#c2a66d" stroke-width="2"/><text x="310" y="205" font-size="22" font-weight="700" fill="#72572b">吉貝素</text><text x="310" y="230" font-size="15" fill="#80683b">Gibberellin</text><text x="310" y="265" font-size="16" fill="#594722">莖伸長</text><text x="310" y="290" font-size="16" fill="#594722">種子萌發</text></g><g><rect x="415" y="170" width="170" height="150" rx="12" fill="#e4eff2" stroke="#82a9b2" stroke-width="2"/><text x="500" y="205" font-size="22" font-weight="700" fill="#315b66">細胞分裂素</text><text x="500" y="230" font-size="15" fill="#426e78">Cytokinin</text><text x="500" y="265" font-size="16" fill="#294d35">細胞分裂</text><text x="500" y="290" font-size="16" fill="#294d35">延緩部分衰老</text></g><g><rect x="605" y="170" width="170" height="150" rx="12" fill="#f4e9e5" stroke="#c18d7c" stroke-width="2"/><text x="690" y="205" font-size="22" font-weight="700" fill="#814b3d">離層酸</text><text x="690" y="230" font-size="15" fill="#8a5a4c">Abscisic acid</text><text x="690" y="265" font-size="16" fill="#684238">氣孔關閉</text><text x="690" y="290" font-size="16" fill="#684238">休眠・逆境反應</text></g><g><rect x="795" y="170" width="170" height="150" rx="12" fill="#eee8f5" stroke="#a393bc" stroke-width="2"/><text x="880" y="205" font-size="22" font-weight="700" fill="#594b72">乙烯</text><text x="880" y="230" font-size="15" fill="#74648c">Ethylene</text><text x="880" y="265" font-size="16" fill="#4d4261">果實成熟</text><text x="880" y="290" font-size="16" fill="#4d4261">衰老・器官脫落</text></g><path d="M120 322 V370 H880 V322 M310 322 V370 M500 322 V370 M690 322 V370" stroke="#8da28a" stroke-width="2.5" fill="none"/><rect x="185" y="390" width="630" height="105" rx="14" fill="#fff" stroke="#b9cbb2" stroke-width="2"/><text x="500" y="425" font-size="23" font-weight="700" fill="#294d35">整體生理反應由多訊號共同決定</text><text x="500" y="458" font-size="18" fill="#526b55">濃度 × 組織敏感性 × 發育階段 × 激素交互作用</text><text x="500" y="480" font-size="14" fill="#718174">同一激素不等於只有一種效果；同一反應也可能由多種激素協同調節。</text></g></svg><figcaption>圖解｜五大植物激素的典型作用與訊號整合。這是功能概念圖，不表示各激素只在單一路徑作用；實際效應會隨組織、濃度及發育階段改變。</figcaption></figure>`},
};
const inlineVideoSelectionByUnit = {"0":[6,10,16],"1":[0,4,10],"2":[0,1,3],"3":[0,1,2],"4":[0,1,3],"5":[0,2,5],"6":[1,2,5],"7":[0,2,3],"8":[0,2,3],"9":[0,1,2],"10":[0,1,5],"11":[3,4,5],"12":[0,2,5],"13":[0,1,3],"14":[0,2,7],"15":[0,4,6],"16":[0,2,6],"17":[0,2,7],"18":[0,3,6],"19":[0,4,5],"20":[0,1,6],"21":[0,4,7],"22":[0,4,6],"23":[0,2,4],"24":[0,2,4]};
function bmLessonTopic(title,body){const text=(String(title||'')+' '+String(body||'')).toLowerCase();if(/激素|hormone|gastrin|secretin|\bcck\b|胰島素|神經調節/.test(text))return 'hormone';if(/運輸|吸收|transport|absorption|sglt|glut|膜通道|擴散|滲透|乳糜/.test(text))return 'transport';if(/疾病|病症|disorder|disease|gerd|潰瘍|不耐症/.test(text))return 'disease';if(/實驗|探究|研究|曲線|圖表|experiment|research|evidence|sampling|迴歸/.test(text))return 'experiment';if(/構造|組織|結構|structure|anatomy|絨毛|微絨毛/.test(text))return 'structure';return 'other';}


function bmDepthProfile(title,body){
 const t=String(title)+" "+String(body);
 if(/植物|根|莖|葉|花|種子|激素|氣孔|木質部|韌皮部|Plant|Root|Stem|Leaf|Flower|Seed|Hormone|Stomata|Xylem|Phloem/i.test(t))return {name:"植物構造與生理",chain:"器官／組織 → 細胞或運輸構造 → 生理作用 → 生長與環境反應",prompt:"改變光照、水分、重力或激素訊號時，預測植物的運輸、生長或氣孔反應；說明反應發生在哪個器官或組織。",evidence:"以組織位置、物質運輸方向、處理組與對照組結果支持你的解釋。"};
 if(/心臟|血液|循環|呼吸|肺|消化|吸收|腎|排泄|神經|突觸|內分泌|免疫|動物|Heart|Blood|Circulation|Respiration|Lung|Digestion|Absorption|Kidney|Nervous|Synapse|Endocrine|Immunity/i.test(t))return {name:"動物生理與調控",chain:"刺激／需求 → 感受或調控 → 器官反應 → 恆定性結果",prompt:"改變生理需求或調控訊號，推演感受器、控制中樞、效應器與回饋結果；特別辨認負回饋與正回饋。",evidence:"把器官功能、物質流向與調控訊號串起來，並用生理數據或實驗觀察驗證。"};
 if(/演化|族群|生態|物種|分類|親緣|Evolution|Ecology|Population|Species|Phylogeny/i.test(t))return {name:"演化與生態",chain:"個體差異 → 族群層級變化 → 世代累積 → 生態或演化結果",prompt:"改變族群大小、環境壓力、資源或交互作用，預測等位基因頻率、族群成長或群集結構如何變化。",evidence:"辨認時間尺度與分析層級，避免把個體適應誤當成族群演化；提出長期資料或比較證據。"};
 if(/實驗|探究|變因|假說|圖表|統計|研究|Experiment|Inquiry|Variable|Hypothesis|Data|Statistics/i.test(t))return {name:"科學探究與證據",chain:"研究問題 → 可檢驗假說 → 研究設計 → 數據 → 結論與限制",prompt:"檢查自變因、依變因、控制變因、對照組、樣本數與重複；思考是否有混淆變因或其他解釋。",evidence:"用數據趨勢、變異程度與研究限制支持結論，不把相關性直接當成因果。"};
 if(/DNA|RNA|基因|遺傳|染色體|轉錄|轉譯|突變|表觀遺傳|減數分裂|孟德爾|Gene|Genetic|Chromosome|Mutation|Replication|Transcription|Translation/i.test(t))return {name:"分子與遺傳",chain:"資訊儲存 → 資訊傳遞／調控 → 表現結果",prompt:"若 DNA 序列、調控蛋白或環境訊號改變，請分別預測 RNA、蛋白質或性狀可能受到的影響；區分直接效應與間接效應。",evidence:"用序列比對、表現量、蛋白質功能或遺傳分離資料，判斷推論是否有證據支持。"};
 if(/細胞|胞器|膜|運輸|酵素|ATP|呼吸|光合|代謝|Cell|Organelle|Membrane|Transport|Enzyme|Respiration|Photosynthesis|Metabolism/i.test(t))return {name:"細胞與代謝",chain:"構造／分子 → 作用機制 → 細胞反應 → 生理結果",prompt:"改變溫度、pH、濃度梯度、膜通透性或酵素活性其中一項，預測反應速率或物質流動會如何改變，並說明原因。",evidence:"區分相關變化與因果關係，指出應測量的變因、對照條件及可觀察結果。"};
 return {name:"整合概念",chain:"核心定義 → 作用條件 → 過程變化 → 可觀察結果",prompt:"從本段找出一個關鍵條件，假設它增加、減少或失去作用，推演整個過程會如何改變。",evidence:"指出至少一項可觀察或可測量的結果，並說明它如何支持你的推論。"};
}
function bmBuildDepthPanels(section){
 const title=String(section[0]||""),body=String(section[1]||""),profile=bmDepthProfile(title,body);
 const sentences=body.replace(/<[^>]*>/g,"").match(/[^。！？；]+[。！？；]?/g)||[body];
 const foundation=sentences.slice(0,Math.min(2,sentences.length)).join("").trim()||body;
 const key=String(section[2]||"").trim();
 const safeTitle=bmHandoutEscape(title),safeChain=bmHandoutEscape(profile.chain),safePrompt=bmHandoutEscape(profile.prompt),safeEvidence=bmHandoutEscape(profile.evidence);
 return '<div class="bm-depth-panels" aria-label="分級教材內容">'+
 '<section class="bm-depth-panel bm-depth-panel-1"><div class="bm-depth-panel-kicker">LV.1 · FOUNDATION</div><h4>核心先修｜先讀懂這個概念</h4><p class="bm-depth-summary">'+bilingual(foundation)+'</p><div class="bm-depth-check"><strong>理解檢核</strong><span>不看課文，試著用自己的話解釋「'+safeTitle+'」，並說出它最重要的功能或現象。</span></div><div class="bm-depth-vocabulary"><strong>閱讀方式</strong><span>先圈出主詞、作用或變化，再把專有名詞與中文意思配對；能解釋本段第一個核心句，才進入下一層。</span></div></section>'+
 '<section class="bm-depth-panel bm-depth-panel-2"><div class="bm-depth-panel-kicker">LV.2 · HIGH SCHOOL CORE</div><h4>高中主線｜建立完整因果與考題連結</h4><div class="bm-depth-chain"><strong>建議整理架構</strong><span>'+safeChain+'</span></div><div class="bm-depth-check"><strong>高中應用</strong><span>把本段內容整理成「條件／原因—機制／過程—結果」，再練習用圖表、實驗或生活情境解釋結果。</span></div><div class="bm-depth-vocabulary"><strong>易錯觀念核對</strong><span>'+bilingual(key)+'</span></div></section>'+
 '<section class="bm-depth-panel bm-depth-panel-3"><div class="bm-depth-panel-kicker">LV.3 · ADVANCED / OLYMPIAD</div><h4>進階推理｜'+bmHandoutEscape(profile.name)+'</h4><div class="bm-depth-chain"><strong>機制整合</strong><span>'+safeChain+'</span></div><div class="bm-depth-check"><strong>條件改變與預測</strong><span>'+safePrompt+'</span></div><div class="bm-depth-vocabulary"><strong>證據與反例</strong><span>'+safeEvidence+'</span></div><div class="bm-depth-research"><strong>奧林匹亞思考</strong><span>提出一個可被反駁的預測，寫出支持與反對該預測各需要什麼資料；若有兩種合理解釋，說明如何設計實驗區分。</span></div></section>'+
 '</div>';
}
const renderLessonSection=(section,index,label,sourceIndex)=>{const chosen=inlineVideoSelectionByUnit[current]||[0,1,2];const videos=(curatedVideoRecommendations[current]||[]).filter((video,videoIndex)=>chosen.includes(videoIndex)&&getInlineVideoSectionIndex(current,videoIndex,c.sections)===sourceIndex).slice(0,2);const visual=lessonVisualsByUnit[current]?.[section[0]]||"";const topic=bmLessonTopic(section[0],section[1]);return '<section class="lesson-section" id="bm-reader-section-'+sourceIndex+'" data-source-index="'+sourceIndex+'" data-topic="'+topic+'"><div class="lesson-section-meta"><span>'+label+'</span><span>'+String(index+1).padStart(2,"0")+'</span></div><h3><span class="lesson-section-index">'+String(index+1).padStart(2,"0")+'</span><span>'+bilingual(section[0])+'</span></h3>'+(videos.length?'<div class="bm-inline-video-group" aria-label="本段對應教學影片">'+videos.map(video=>renderInlineVideo(video,(curatedVideoRecommendations[current]||[]).indexOf(video),sourceIndex,section)).join("")+'</div>':'')+'<div class="bm-lesson-explanation-label">LESSON NOTES · 影片觀念整理</div><div class="lesson-body"><p>'+bilingual(section[1])+'</p></div>'+bmBuildDepthPanels(section)+''+visual+'<aside class="lesson-insight"><span class="lesson-insight-label">KEY INSIGHT · 易錯觀念</span><div>'+bilingual(section[2])+'</div></aside></section>'};let h='<div class="reader-top"><div class="bm-reader-heading"><div class="bm-reader-breadcrumb"><span>COURSE LIBRARY</span><span>／</span><span>UNIT '+String(current+1).padStart(2,"0")+'</span></div><div class="tag">BIOLOGY MASTER / COURSE READER</div><h2>'+c.title+'</h2><div class="lead">'+c.en+'</div></div><div class="bm-reader-heading-side"><span class="chip">UNIT '+String(current+1).padStart(2,"0")+' <i>/</i> '+String(chapters.length).padStart(2,"0")+'</span><button class="bm-reader-print" type="button" onclick="window.print()" aria-label="列印目前教材"><span>列印教材</span></button></div></div><div class="bm-reader-progress"><div class="bm-reader-progress-meta"><span>YOUR PLACE IN THE CURRICULUM</span><strong>'+Math.round((current+1)/chapters.length*100)+'%</strong></div><div class="bm-reader-progress-track"><span style="width:'+((current+1)/chapters.length*100)+'%"></span></div></div><p class="lead bm-reader-description">'+c.desc+'</p>';h+='<div class="bm-level-control" role="group" aria-label="切換教材難度"><div><span class="bm-level-kicker">LEARNING DEPTH</span><strong>選擇學習深度</strong><small>先掌握核心，再依需求展開延伸。</small></div><div class="bm-level-buttons"><button type="button" class="bm-level-button" data-level="1" aria-pressed="false">Lv.1 基礎補強</button><button type="button" class="bm-level-button active" data-level="2" aria-pressed="true">Lv.2 學測／分科主線</button><button type="button" class="bm-level-button" data-level="3" aria-pressed="false">Lv.3 超修／奧林匹亞</button></div></div>';h+='<section class="bm-highschool-guide" aria-label="高中學習導引"><div class="bm-highschool-guide-kicker">HIGH SCHOOL FIRST · 高中核心導向</div><h3>本單元學習目標</h3><p>完成本單元後，應能掌握以下核心概念，並運用於圖表判讀、實驗情境與學科題目。</p><ul>'+objectives.map(item=>'<li>'+bilingual(item)+'</li>').join("")+'</ul><div class="bm-highschool-guide-note"><strong>學習順序：</strong>先理解中文概念與因果關係，再熟悉英文術語；延伸資料保留供需要時查閱，不與高中主線混在一起。</div></section>';h+='<section class="bm-video-led-banner"><span>VIDEO-LED CURRICULUM · 影片主軸課程</span><strong>先看教師官方影片掌握本段主軸，再閱讀本站依影片整理的原理、圖解與高中考點。</strong><p>每部影片會放在它所講解的教材段落內；本課程保留必要的前置概念、完整解釋與延伸內容，不以影片取代教材。</p></section>';h+='<nav class="bm-reader-toc" aria-label="本單元章節導覽"><div class="bm-reader-toc-heading"><span>IN THIS UNIT</span><strong>本單元內容</strong></div><div class="bm-reader-toc-links">'+coreSections.map((section,index)=>'<a href="#bm-reader-section-'+selectedIndices[index]+'"><span>'+String(index+1).padStart(2,"0")+'</span><b>'+bmHandoutEscape(section[0])+'</b></a>').join("")+'</div></nav>';h+=coreSections.map((section,index)=>renderLessonSection(section,index,"HIGH SCHOOL CORE · 高中主線",selectedIndices[index])).join("");const videoIndex=officialVideoIndexByUnit[current];h+='<section class="bm-official-video-index" aria-label="完整課程影音索引"><div class="bm-official-video-index-copy"><span>COMPLETE VIDEO CATALOG · 完整影音索引</span><strong>'+videoIndex.title+'</strong><p>本頁影片依照老師官方課程主題配對，並嵌入對應教材段落。官方目錄另有完整章節教學、補充與探討活動影片，可依課程進度延伸學習。</p></div><a href="'+videoIndex.url+'" target="_blank" rel="noopener">開啟官方影音目錄 ↗</a><a href="https://www.youtube.com/@Captain670321" target="_blank" rel="noopener">官方 YouTube 頻道 ↗</a>'+(videoIndex.relatedUrl?'<a href="'+videoIndex.relatedUrl+'" target="_blank" rel="noopener">相關配子形成影片目錄 ↗</a>':'')+'</section>';if(supportingSections.length){h+='<details class="bm-support-sections"><summary><span><strong>深入參考與補充教材</strong><small>REFERENCE LIBRARY · '+supportingSections.length+' 個補充段落，保留完整內容但不干擾主線閱讀</small></span><span class="bm-support-toggle">展開補充內容 ＋</span></summary><div class="bm-support-content"><div class="bm-support-tools"><label for="bmSupportFilter">依主題篩選</label><select id="bmSupportFilter"><option value="all">全部補充</option><option value="structure">構造與組織</option><option value="transport">運輸與吸收</option><option value="hormone">激素與調控</option><option value="disease">疾病與失衡</option><option value="experiment">實驗與圖表</option><option value="other">其他</option><option value="__expand">一鍵展開／收合</option></select><span>補充內容依主題整理；主線仍維持完整。</span></div>'+supportingSections.map((section,index)=>renderLessonSection(section,index,"SUPPLEMENTARY REFERENCE · 補充參考",c.sections.indexOf(section))).join("")+'</div></details>';}

if(c.advancedSections?.length){
 h+='<details class="bm-advanced-learning"><summary><span><strong>超修與生物奧林匹亞延伸</strong><small>OPTIONAL ADVANCED STUDY · 選讀，不影響高中主線</small></span><span class="bm-advanced-toggle">展開內容 ＋</span></summary><div class="bm-advanced-content">';
 c.advancedSections.forEach((item,i)=>{
  const olympiad=item.track==="生物奧林匹亞";
  h+='<section class="bm-advanced-item '+(olympiad?'olympiad':'super')+'"><div class="bm-advanced-meta"><span>'+(olympiad?'BIOLOGY OLYMPIAD':'BEYOND HIGH SCHOOL')+'</span><b>'+item.track+'</b></div><h4>'+bilingual(item.title)+'</h4><p>'+bilingual(item.body)+'</p><aside><strong>解題提示｜Reasoning cue</strong><div>'+bilingual(item.insight)+'</div></aside></section>';
 });
 h+='</div></details>';
}
if(c.visual)h+=c.visual;if(current===11){h+=`
<section class="digestive-lab" aria-labelledby="digestiveLabTitle">
  <div class="digestive-lab-head"><span class="figure-label">INTERACTIVE PHYSIOLOGY LAB · 01</span><h3 id="digestiveLabTitle">消化酵素實驗室｜Digestive Enzyme Lab</h3><p>選擇酵素，查看它的分泌來源、作用位置、受質、產物與活化方式。膽汁也列入比較，避免把乳化作用誤認為酵素水解。</p></div>
  <div class="digestive-lab-grid">
    <div class="digestive-choice-list" role="group" aria-label="選擇消化酵素">
      <button type="button" class="digestive-choice active" data-enzyme="salivary" aria-pressed="true">唾液澱粉酶 <span>Salivary amylase</span></button>
      <button type="button" class="digestive-choice" data-enzyme="pepsin" aria-pressed="false">胃蛋白酶 <span>Pepsin</span></button>
      <button type="button" class="digestive-choice" data-enzyme="pancreaticAmylase" aria-pressed="false">胰澱粉酶 <span>Pancreatic amylase</span></button>
      <button type="button" class="digestive-choice" data-enzyme="trypsin" aria-pressed="false">胰蛋白酶 <span>Trypsin</span></button>
      <button type="button" class="digestive-choice" data-enzyme="chymotrypsin" aria-pressed="false">胰凝乳蛋白酶 <span>Chymotrypsin</span></button>
      <button type="button" class="digestive-choice" data-enzyme="lipase" aria-pressed="false">胰脂肪酶 <span>Pancreatic lipase</span></button>
      <button type="button" class="digestive-choice" data-enzyme="brush" aria-pressed="false">刷狀緣酵素 <span>Brush-border enzymes</span></button>
      <button type="button" class="digestive-choice" data-enzyme="nuclease" aria-pressed="false">核酸酶 <span>Nucleases</span></button>
      <button type="button" class="digestive-choice" data-enzyme="bile" aria-pressed="false">膽汁／膽鹽 <span>Bile salts · Not an enzyme</span></button>
    </div>
    <article class="digestive-detail" aria-live="polite">
      <div class="digestive-detail-kicker" id="enzymeRegion">MOUTH · SALIVARY GLANDS</div>
      <h4 id="enzymeName">唾液澱粉酶 Salivary amylase</h4>
      <p id="enzymeRole">開始澱粉的化學消化，切斷澱粉中的部分 α-1,4 糖苷鍵。</p>
      <dl class="digestive-facts">
        <div><dt>來源與位置｜Source / site</dt><dd id="enzymeSite">唾液腺分泌；口腔中作用，進入胃後逐漸受酸抑制。</dd></div>
        <div><dt>受質｜Substrate</dt><dd id="enzymeSubstrate">澱粉（amylose、amylopectin 的 α-1,4 鍵）</dd></div>
        <div><dt>產物｜Products</dt><dd id="enzymeProducts">麥芽糖、麥芽寡糖與含 α-1,6 分支的糊精；不是直接全部變成葡萄糖。</dd></div>
        <div><dt>環境／活化｜Conditions</dt><dd id="enzymeConditions">接近中性 pH 時較適合；胃內低 pH 會使其失活。</dd></div>
      </dl>
    </article>
  </div>
  <div class="digestive-lab-note"><strong>觀念提醒：</strong>蛋白酶常以酶原形式分泌，避免消化分泌它的細胞與腺體；胰蛋白酶原由小腸刷狀緣腸激酶（enteropeptidase）啟動，之後 trypsin 可活化其他胰蛋白酶原。</div>
</section>
<section class="digestive-route-lab" aria-labelledby="digestiveRouteTitle">
  <div class="figure-label">INTERACTIVE TRANSPORT MAP · 02</div><h3 id="digestiveRouteTitle">營養素吸收路徑｜Where do nutrients go?</h3>
  <p>點選營養素，比較進入血液或淋巴的路徑。注意：不是所有脂肪酸都走乳糜管。</p>
  <div class="digestive-route-tabs" role="group" aria-label="選擇營養素吸收路徑">
    <button type="button" class="digestive-route-tab active" data-route="carb" aria-pressed="true">單醣</button>
    <button type="button" class="digestive-route-tab" data-route="protein" aria-pressed="false">胺基酸與小胜肽</button>
    <button type="button" class="digestive-route-tab" data-route="lipid" aria-pressed="false">長鏈脂質</button>
    <button type="button" class="digestive-route-tab" data-route="vitamin" aria-pressed="false">維生素</button>
  </div>
  <div class="digestive-route-display" aria-live="polite">
    <div class="digestive-route-flow" id="routeFlow"><span>腸腔 Lumen</span><b>→</b><span>腸上皮 Enterocyte</span><b>→</b><span>絨毛微血管 Capillary</span><b>→</b><span>肝門靜脈 Portal vein</span><b>→</b><span>肝臟 Liver</span></div>
    <p id="routeExplanation">葡萄糖與半乳糖主要透過 SGLT1、果糖透過 GLUT5 進入腸上皮；三種單醣再經 GLUT2 等運輸蛋白離開基底外側，進入微血管與肝門靜脈。</p>
  </div>
</section>
`;}if(current===11){h+=`<section class="interactive-intestine"><h3>Interactive Atlas｜小腸互動圖譜</h3><p>選擇構造或生理機制，查看位置、功能與考試關鍵。</p><div class="atlas-tabs"><button type="button" class="atlas-tab active" data-atlas="0">十二指腸</button><button type="button" class="atlas-tab" data-atlas="1">空腸</button><button type="button" class="atlas-tab" data-atlas="2">迴腸</button><button type="button" class="atlas-tab" data-atlas="3">絨毛與乳糜管</button><button type="button" class="atlas-tab" data-atlas="4">單醣運輸</button><button type="button" class="atlas-tab" data-atlas="5">脂質運輸</button><button type="button" class="atlas-tab" data-atlas="6">腸道免疫</button></div><article class="atlas-panel"><div class="atlas-kicker" id="atlasKicker">REGION 01</div><h4 id="atlasTitle">十二指腸 Duodenum</h4><p id="atlasBody">接收胃排出的酸性食糜，接受胰液與膽汁；分泌素促進碳酸氫根分泌以中和胃酸。</p><div class="atlas-key" id="atlasKey">考點：Brunner's glands、Secretin、HCO₃⁻</div></article></section><section class="reference-panel"><h3>公開參考資源與考題方向</h3><p>下列資源用於核對生理概念、建立考點索引與練習方向；本站的教學文字與練習題為重新編寫。</p><ul><li><a href="https://www.ceec.edu.tw/" target="_blank" rel="noopener">大學入學考試中心（CEEC）</a>：查找學測、分科測驗簡章與公開試題資訊。</li><li><a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/23-introduction" target="_blank" rel="noopener">OpenStax Anatomy &amp; Physiology 2e｜The Digestive System</a>：免費公開教材，可核對消化道解剖與生理。</li><li><a href="https://openstax.org/books/biology-2e/pages/1-introduction" target="_blank" rel="noopener">OpenStax Biology 2e</a>：免費公開普通生物教材，適合延伸細胞、分子與生理概念。</li></ul><p class="reference-note">題庫整理原則：依公開考試範圍歸納概念與常見題型，再製作原創題目；不整批複製受著作權保護的講義或題庫。</p></section>`}h+='<div class="diagram"><h4>機制流程圖｜'+c.diagram[0]+'</h4><div class="flow">'+c.diagram.slice(1).map((n,i)=>'<div class="node"><b>'+n+'</b></div>'+(i<c.diagram.length-2?'<div class="arrow">→</div>':'')).join("")+'</div><div class="caption">概念示意圖：依流程閱讀各步驟，實際生理機制請搭配文字與表格理解。</div></div>';h+='<h3>重點整理表</h3><div class="tablewrap"><table><tbody>'+c.table.map((r,i)=>'<tr>'+r.map(x=>i===0?'<th>'+bilingual(x)+'</th>':'<td>'+bilingual(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';if(c.supplementalContent&&c.supplementalContent.length){c.supplementalContent.forEach(extra=>{if(extra.diagram&&extra.diagram.length){h+='<div class="diagram supplemental-diagram"><h4>延伸圖解｜'+bilingual(extra.title)+' · '+bilingual(extra.diagram[0])+'</h4><div class="flow">'+extra.diagram.slice(1).map((n,i)=>'<div class="node"><b>'+bilingual(n)+'</b></div>'+(i<extra.diagram.length-2?'<div class="arrow">→</div>':'')).join("")+'</div></div>'}if(extra.table&&extra.table.length){h+='<h3>延伸整理表｜'+bilingual(extra.title)+'</h3><div class="tablewrap"><table><tbody>'+extra.table.map((r,i)=>'<tr>'+r.map(x=>i===0?'<th>'+bilingual(x)+'</th>':'<td>'+bilingual(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>'}})};h+='<h3>本單元英文關鍵詞</h3><div class="termchips">'+[...new Set(c.terms)].map(t=>'<span class="chip">'+(englishToChinese.has(t)?englishToChinese.get(t)+'（'+t+'）':t)+'</span>').join("")+'</div>';
const bridge=coreConceptBridges[current];
if(bridge){h+='<aside class="bm-core-bridge"><span>CORE CONCEPT BRIDGE · 核心概念銜接</span><p><strong>'+bridge[0]+'</strong>｜'+bridge[2]+'</p><a href="?unit='+bridge[1]+'#course">回到核心主軸：單元 '+String(bridge[1]).padStart(2,"0")+' ↗</a></aside>';}
const comparison=crossUnitComparisonData[current];
if(comparison){h+='<section class="bm-cross-unit"><div class="bm-cross-unit-kicker">CROSS-UNIT COMPARISON · 跨單元對照</div><h3>不要只背定義：比較差異與適用情境</h3><p>'+comparison.intro+'</p>';comparison.tables.forEach(table=>{h+='<div class="bm-cross-table"><h4>'+table.title+'</h4><div class="tablewrap"><table><thead><tr>'+table.headers.map(x=>'<th>'+bilingual(x)+'</th>').join("")+'</tr></thead><tbody>'+table.rows.map(row=>'<tr>'+row.map(x=>'<td>'+bilingual(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div></div>';});h+='</section>';}
h+='<div class="chapter-foot"><button class="btn alt" '+(current===0?'disabled':'')+' onclick="go(-1)">上一單元</button><button class="btn" '+(current===chapters.length-1?'disabled':'')+' onclick="go(1)">下一單元</button></div>';$("#reader").innerHTML=h;
// Floating writing controls: separate from the lesson flow, like the instant lookup widget.
document.getElementById("bm-inline-ink-controls")?.remove();
let inkStyle=document.getElementById("bm-inline-ink-floating-style");
if(!inkStyle){
 inkStyle=document.createElement("style");inkStyle.id="bm-inline-ink-floating-style";
 inkStyle.textContent=`
 #bm-inline-ink-controls{position:fixed;right:18px;left:auto;top:calc(50% - 76px);bottom:auto;z-index:2147482999;font-family:"DM Sans","Noto Sans TC",sans-serif;isolation:isolate}
 #bm-inline-ink-controls[hidden]{display:none!important}
 #bm-inline-ink-controls .bm-ink-launch{display:flex;align-items:center;justify-content:center;width:48px;height:48px;padding:0;border:1px solid rgba(255,255,255,.48);border-radius:999px;background:rgba(39,105,198,.68);backdrop-filter:blur(20px) saturate(155%);-webkit-backdrop-filter:blur(18px) saturate(155%);color:#fff;box-shadow:0 8px 30px rgba(24,66,133,.22),inset 0 1px rgba(255,255,255,.22);font-size:23px;cursor:pointer;transition:transform .18s ease,background .18s ease,box-shadow .18s ease}
 #bm-inline-ink-controls .bm-ink-launch:hover{transform:translateX(-3px);background:rgba(39,105,198,.84);box-shadow:0 12px 34px rgba(24,66,133,.28)}
 #bm-inline-ink-controls .bm-ink-panel{position:absolute;right:calc(100% + 12px);top:50%;bottom:auto;transform:translateY(-50%);width:min(410px,calc(100vw - 92px));max-height:min(76vh,680px);overflow:auto;padding:19px;border:1px solid rgba(255,255,255,.55);border-radius:19px;background:rgba(249,252,255,.76);backdrop-filter:blur(26px) saturate(160%);-webkit-backdrop-filter:blur(24px) saturate(160%);color:#203047;box-shadow:0 20px 65px rgba(20,38,60,.22),inset 0 1px rgba(255,255,255,.6)}
 #bm-inline-ink-controls .bm-ink-panel[hidden]{display:none}
 #bm-inline-ink-controls .bm-ink-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}
 #bm-inline-ink-controls .bm-ink-head strong{font-size:14px;color:#304a38}
 #bm-inline-ink-controls .bm-ink-close{border:0;background:transparent;font-size:23px;color:#657262;cursor:pointer}
 #bm-inline-ink-controls .bm-inline-ink-toolrow{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:9px 0}
 #bm-inline-ink-controls button:not(.bm-ink-launch):not(.bm-ink-close){border:1px solid #d8ddd1;border-radius:7px;padding:7px 10px;background:#fff;color:#344438;font:inherit;font-size:12px;cursor:pointer}
 #bm-inline-ink-controls .bm-ink-mode.active,#bm-inline-ink-controls #bmInlineInkToggle[aria-pressed=true]{background:#2769c6!important;color:white!important;border-color:#2769c6!important}
 #bm-inline-ink-controls label{display:flex;align-items:center;gap:5px;font-size:11px;color:#687565}
 #bm-inline-ink-controls input[type=color]{width:28px;height:25px;padding:0;border:0;background:transparent}
 #bm-inline-ink-controls input[type=range]{width:78px}
 #bm-inline-ink-controls #bmInlineInkStatus{display:block;margin-top:8px;font-size:11px;line-height:1.5;color:#6c776b}
 .bm-inline-ink-canvas{touch-action:pan-y pinch-zoom!important;overscroll-behavior:contain}
 body.bm-ink-writing-active{overflow-x:hidden!important;overscroll-behavior-y:auto!important;touch-action:pan-y!important}
 @media(max-width:560px){#bm-inline-ink-controls{right:10px;left:auto;top:calc(50% - 76px);bottom:auto}#bm-inline-ink-controls .bm-ink-panel{width:min(340px,calc(100vw - 92px));padding:14px}}
 `;
 document.head.appendChild(inkStyle);
}
const inkRoot=document.createElement("aside");inkRoot.id="bm-inline-ink-controls";
inkRoot.innerHTML='<button class="bm-ink-launch" type="button" aria-label="開啟手寫工具" aria-expanded="false" title="手寫工具">✎</button><section class="bm-ink-panel" hidden aria-label="懸浮書寫工具"><div class="bm-ink-head"><strong>隨手記 · 手寫工具</strong><button class="bm-ink-close" type="button" aria-label="收合工具">×</button></div><button class="btn alt" id="bmInlineInkToggle" type="button" aria-pressed="false">開始書寫</button><div class="bm-inline-ink-toolrow"><button class="bm-ink-mode active" id="bmInlineInkPen" type="button" aria-pressed="true">✎ 原子筆</button><button class="bm-ink-mode" id="bmInlineInkHighlighter" type="button" aria-pressed="false">▰ 螢光筆</button><button class="bm-ink-mode" id="bmInlineInkEraser" type="button" aria-pressed="false">⌫ 橡皮擦</button><label>筆色 <input id="bmInlineInkColor" type="color" value="#ffe45c" aria-label="筆色"></label><label>粗細 <input id="bmInlineInkWidth" type="range" min="1" max="8" value="3" aria-label="筆畫粗細"></label></div><div class="bm-inline-ink-toolrow"><button id="bmInlineInkUndo" type="button">復原</button><button id="bmInlineInkClear" type="button">清除本課筆跡</button></div><span id="bmInlineInkStatus" role="status">僅接受觸控筆；書寫時仍可用手指滑動頁面。</span></section>';
document.body.appendChild(inkRoot);
const courseSection=document.getElementById("course");
let disableInkWriting=()=>{};
const syncInkCourseVisibility=()=>{const visible=courseSection.classList.contains("bm-panel-active");inkRoot.hidden=!visible;if(!visible){inkPanel.hidden=true;inkLaunch.setAttribute("aria-expanded","false");disableInkWriting();}};
if(window.__bmInkVisibilitySync){window.removeEventListener("scroll",window.__bmInkVisibilitySync);window.removeEventListener("resize",window.__bmInkVisibilitySync);}window.__bmInkVisibilitySync=syncInkCourseVisibility;window.addEventListener("scroll",syncInkCourseVisibility,{passive:true});window.addEventListener("resize",syncInkCourseVisibility,{passive:true});new MutationObserver(()=>requestAnimationFrame(syncInkCourseVisibility)).observe(courseSection,{attributes:true,attributeFilter:["class","style"]});requestAnimationFrame(syncInkCourseVisibility);
const inkLaunch=inkRoot.querySelector(".bm-ink-launch"),inkPanel=inkRoot.querySelector(".bm-ink-panel");
inkLaunch.addEventListener("click",()=>{inkPanel.hidden=!inkPanel.hidden;inkLaunch.setAttribute("aria-expanded",String(!inkPanel.hidden));});
inkRoot.querySelector(".bm-ink-close").addEventListener("click",()=>{inkPanel.hidden=true;inkLaunch.setAttribute("aria-expanded","false");});
const inkToggle=$("#bmInlineInkToggle"),inkStatus=$("#bmInlineInkStatus");
if(inkToggle&&inkStatus){
 const inkColor=$("#bmInlineInkColor"),inkWidth=$("#bmInlineInkWidth"),sections=[...document.querySelectorAll("#reader .lesson-section")];
 const penButton=$("#bmInlineInkPen"),highlighterButton=$("#bmInlineInkHighlighter"),eraserButton=$("#bmInlineInkEraser");
 let enabled=false,mode="pen",activeCanvas=null,activeStroke=null,strokesBySection=new Map(),lastPenTap=null;
 const persist=(index,strokes)=>{try{localStorage.setItem("biology-master-inline-ink-"+current+"-"+index,JSON.stringify(strokes));inkStatus.textContent="已自動儲存本課筆跡";}catch(e){inkStatus.textContent="儲存失敗：瀏覽器空間不足";}};
 sections.forEach((section,index)=>{
  section.style.position="relative";
  const canvas=document.createElement("canvas");canvas.className="bm-inline-ink-canvas";canvas.setAttribute("aria-label","觸控筆直接在本段教材上書寫");
  section.appendChild(canvas);const ctx=canvas.getContext("2d");
  let strokes=[];try{const saved=JSON.parse(localStorage.getItem("biology-master-inline-ink-"+current+"-"+index)||"[]");strokes=Array.isArray(saved)?saved:[];}catch(e){}
  strokesBySection.set(index,strokes);
  const draw=()=>{const r=section.getBoundingClientRect();ctx.clearRect(0,0,r.width,r.height);strokes.forEach(st=>{if(!st.points?.length)return;ctx.save();ctx.globalCompositeOperation=st.mode==="eraser"?"destination-out":"source-over";ctx.globalAlpha=st.mode==="highlighter"?.34:1;ctx.beginPath();ctx.strokeStyle=st.color||(st.mode==="highlighter"?"#ffe45c":"#d14b36");ctx.lineWidth=st.width||3;ctx.lineCap="round";ctx.lineJoin="round";ctx.moveTo(st.points[0].x,st.points[0].y);st.points.slice(1).forEach(p=>ctx.lineTo(p.x,p.y));if(st.points.length===1)ctx.lineTo(st.points[0].x+.2,st.points[0].y+.2);ctx.stroke();ctx.restore();});};
  const resize=()=>{const r=section.getBoundingClientRect();const dpr=Math.max(1,devicePixelRatio||1);canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);canvas.style.width=r.width+"px";canvas.style.height=r.height+"px";ctx.setTransform(dpr,0,0,dpr,0,0);draw();};
  const point=e=>{const r=canvas.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top};};
  canvas.addEventListener("touchstart",e=>{
   if(!enabled)return;
   const broadContact=Array.from(e.changedTouches||[]).some(t=>Math.max(t.radiusX||0,t.radiusY||0)>=18);
   if(broadContact)e.preventDefault();
  },{passive:false});
  canvas.addEventListener("pointerdown",e=>{
   if(!enabled||e.pointerType!=="pen")return;
   e.preventDefault();
   const p=point(e),now=performance.now();
   if(lastPenTap&&now-lastPenTap.time<360&&Math.hypot(p.x-lastPenTap.point.x,p.y-lastPenTap.point.y)<28&&!lastPenTap.moved){
    const prev=lastPenTap;
    if(prev.stroke&&prev.canvasStrokes[prev.canvasStrokes.length-1]===prev.stroke){prev.canvasStrokes.pop();prev.redraw();prev.persist();}
    lastPenTap=null;setMode(mode==="pen"?"eraser":"pen");inkStatus.textContent=mode==="eraser"?"筆尖快速連點兩下：已切換橡皮擦":"筆尖快速連點兩下：已切換畫筆";return;
   }
   canvas.setPointerCapture(e.pointerId);activeCanvas=canvas;
   activeStroke={mode,color:inkColor.value,width:mode==="eraser"?Math.max(18,Number(inkWidth.value)*5):mode==="highlighter"?Math.max(12,Number(inkWidth.value)*5):Number(inkWidth.value),points:[p]};
   strokes.push(activeStroke);draw();
   lastPenTap={time:now,point:p,moved:false,stroke:activeStroke,canvasStrokes:strokes,canvas,redraw:draw,persist:()=>persist(index,strokes)};
  });
  canvas.addEventListener("pointermove",e=>{if(e.pointerType!=="pen"||activeCanvas!==canvas||!activeStroke)return;e.preventDefault();const coalesced=e.getCoalescedEvents?.();const events=coalesced&&coalesced.length?coalesced:[e];events.forEach(ev=>{const p=point(ev);activeStroke.points.push(p);if(lastPenTap&&lastPenTap.stroke===activeStroke&&Math.hypot(p.x-lastPenTap.point.x,p.y-lastPenTap.point.y)>4)lastPenTap.moved=true;});draw();});
  const finish=()=>{if(activeCanvas===canvas&&activeStroke){activeStroke=null;activeCanvas=null;persist(index,strokes);}};
  canvas.addEventListener("pointerup",finish);canvas.addEventListener("pointercancel",finish);canvas.addEventListener("lostpointercapture",finish);
  canvas._bmUndo=()=>{strokes.pop();draw();persist(index,strokes);};canvas._bmClear=()=>{strokes=[];draw();persist(index,strokes);};
  if(typeof ResizeObserver!=="undefined")new ResizeObserver(()=>resize()).observe(section);else window.addEventListener("resize",resize);
  requestAnimationFrame(resize);
 });
 const canvases=()=>sections.map(x=>x.querySelector(".bm-inline-ink-canvas")).filter(Boolean);
 const setMode=value=>{mode=value;[[penButton,"pen"],[highlighterButton,"highlighter"],[eraserButton,"eraser"]].forEach(([b,m])=>{b?.classList.toggle("active",value===m);b?.setAttribute("aria-pressed",String(value===m));});inkStatus.textContent=value==="pen"?"原子筆模式：清晰實線書寫":value==="highlighter"?"螢光筆模式：半透明標記重點":"橡皮擦模式：僅擦除手寫筆跡";};
 const setEnabled=value=>{enabled=value;inkToggle.setAttribute("aria-pressed",String(value));inkToggle.textContent=value?"完成書寫":"開始書寫";document.body.classList.toggle("bm-ink-writing-active",value);canvases().forEach(c=>{c.style.pointerEvents=value?"auto":"none";c.style.touchAction="pan-y pinch-zoom";});inkStatus.textContent=value?"書寫模式已開啟：觸控筆負責書寫；手指可滑動，較大面積的手掌接觸會被攔截。":"筆跡會依小節自動保存；僅接受觸控筆。";};
 disableInkWriting=()=>setEnabled(false);
 inkToggle.addEventListener("click",()=>setEnabled(!enabled));
 penButton?.addEventListener("click",()=>setMode("pen"));highlighterButton?.addEventListener("click",()=>setMode("highlighter"));eraserButton?.addEventListener("click",()=>setMode("eraser"));
 $("#bmInlineInkUndo").addEventListener("click",()=>{for(let i=canvases().length-1;i>=0;i--){const c=canvases()[i];if(strokesBySection.get(i)?.length){c._bmUndo();break;}}});
 $("#bmInlineInkClear").addEventListener("click",()=>{if(!confirm("確定清除本課所有手寫標註？"))return;canvases().forEach(c=>c._bmClear());});
 setMode("pen");setEnabled(false);
}else{document.body.classList.remove("bm-ink-writing-active");}




initQuickTermLookup();if(current===11){
const enzymeData={
salivary:["MOUTH · SALIVARY GLANDS","唾液澱粉酶 Salivary amylase","開始澱粉的化學消化，切斷澱粉中的部分 α-1,4 糖苷鍵。","唾液腺分泌；口腔中作用，進入胃後逐漸受酸抑制。","澱粉（amylose、amylopectin 的 α-1,4 鍵）","麥芽糖、麥芽寡糖與含 α-1,6 分支的糊精；不是直接全部變成葡萄糖。","接近中性 pH 時較適合；胃內低 pH 會使其失活。"],
pepsin:["STOMACH · GASTRIC GLANDS","胃蛋白酶 Pepsin","切割蛋白質內部的胜肽鍵，屬於內切蛋白酶。","胃主細胞分泌胃蛋白酶原；胃酸提供酸性環境並促進活化。","蛋白質與多肽","較短多肽與胜肽片段，不會直接全部變成游離胺基酸。","最適環境強酸性，約 pH 1.5–2；胃酸不足會降低其作用。"],
pancreaticAmylase:["SMALL INTESTINE · PANCREAS","胰澱粉酶 Pancreatic amylase","在小腸延續澱粉消化，水解 α-1,4 糖苷鍵。","胰臟腺泡細胞分泌至十二指腸。","澱粉與部分糊精","麥芽糖、麥芽三糖與 α-limit dextrins；仍需刷狀緣酵素完成消化。","在小腸近中性至微鹼性環境作用；不是蛋白酶酶原系統的一員。"],
trypsin:["SMALL INTESTINE · PANCREAS","胰蛋白酶 Trypsin","切割多肽中 Lys 或 Arg 殘基羧基端附近的胜肽鍵，並活化其他胰酶原。","胰臟以 trypsinogen（胰蛋白酶原）分泌；小腸刷狀緣 enteropeptidase 啟動。","蛋白質消化產生的多肽","較短胜肽；再由其他胰蛋白酶與刷狀緣酵素進一步分解。","小腸偏鹼性環境；以酶原形式分泌可降低胰臟自我消化風險。"],
chymotrypsin:["SMALL INTESTINE · PANCREAS","胰凝乳蛋白酶 Chymotrypsin","偏好切割芳香族胺基酸附近的胜肽鍵，屬內切蛋白酶。","胰臟以 chymotrypsinogen 分泌，經 trypsin 活化。","多肽","較短的胜肽片段，之後再由其他肽酶處理。","在小腸作用；酶原活化是胰蛋白酶級聯的一部分。"],
lipase:["SMALL INTESTINE · PANCREAS","胰脂肪酶 Pancreatic lipase","水解三酸甘油酯，主要產生 2-單酸甘油酯與游離脂肪酸。","胰臟分泌至十二指腸；colipase 協助脂肪酶在膽鹽存在下接觸脂滴界面。","三酸甘油酯 Triglyceride","2-monoacylglycerol 與游離脂肪酸；之後與膽鹽形成混合微膠粒。","小腸環境；膽鹽負責乳化／微膠粒形成，並非脂肪酶。"],
brush:["SMALL INTESTINE · BRUSH BORDER","刷狀緣酵素 Brush-border enzymes","在小腸上皮微絨毛膜上完成寡糖與胜肽的末端消化。","位於小腸上皮細胞頂端膜；包括 maltase、sucrase-isomaltase、lactase、aminopeptidases 等。","雙醣、寡糖與小胜肽","單醣與胺基酸；二胜肽／三胜肽也可經 PepT1 進入細胞後再分解。","膜結合酵素；乳糖酶不足會造成乳糖消化不完全。"],
nuclease:["SMALL INTESTINE · PANCREAS","核酸酶 Nucleases","將食物中的 DNA、RNA 水解成核苷酸及更小片段。","胰臟分泌 DNase、RNase 至小腸；後續由刷狀緣酵素處理。","DNA 與 RNA","核苷酸，後續可形成含氮鹼基、戊糖與磷酸等可吸收成分。","小腸腔內作用；不是消化醣類或蛋白質的酵素。"],
bile:["LIVER · GALLBLADDER · NOT AN ENZYME","膽汁與膽鹽 Bile salts","膽鹽乳化脂肪並協助形成混合微膠粒，增加脂質消化產物接近刷狀緣的機會。","肝細胞製造膽汁；膽囊儲存、濃縮，進食後受 CCK 促進排入十二指腸。","大脂滴與疏水性脂質消化產物","不進行酵素水解；幫助脂肪形成較小脂滴及混合微膠粒。","膽鹽不是酵素；末端迴腸回收大部分膽鹽，經肝門循環回肝。"]
};
document.querySelectorAll(".digestive-choice").forEach(btn=>btn.addEventListener("click",()=>{
const d=enzymeData[btn.dataset.enzyme];if(!d)return;
document.querySelectorAll(".digestive-choice").forEach(x=>{const active=x===btn;x.classList.toggle("active",active);x.setAttribute("aria-pressed",String(active))});
["#enzymeRegion","#enzymeName","#enzymeRole","#enzymeSite","#enzymeSubstrate","#enzymeProducts","#enzymeConditions"].forEach((sel,i)=>$(sel).textContent=d[i]);
}));
const routeData={
carb:["單醣吸收：腸上皮 → 微血管 → 肝門靜脈","葡萄糖與半乳糖主要透過 SGLT1、果糖透過 GLUT5 進入腸上皮；三種單醣再經 GLUT2 等運輸蛋白離開基底外側，進入微血管與肝門靜脈。",["腸腔 Lumen","腸上皮 Enterocyte","絨毛微血管 Capillary","肝門靜脈 Portal vein","肝臟 Liver"]],
protein:["胺基酸吸收：腸上皮 → 微血管 → 肝門靜脈","多數胺基酸透過載體進入腸上皮；二胜肽與三胜肽可由 H⁺依賴型 PepT1 進入細胞，再由細胞內肽酶分解。胺基酸最後主要進入絨毛微血管與肝門靜脈。",["腸腔 Lumen","腸上皮 Enterocyte","絨毛微血管 Capillary","肝門靜脈 Portal vein","肝臟 Liver"]],
lipid:["長鏈脂質吸收：腸上皮 → 乳糜管 → 淋巴 → 血液","長鏈脂肪酸與單酸甘油酯由混合微膠粒送至刷狀緣，進入細胞後重新合成三酸甘油酯並包裝成乳糜微粒，經胞吐進入乳糜管，沿淋巴管至胸導管後匯入靜脈。短鏈及部分中鏈脂肪酸較容易直接進入門脈血液。",["腸腔／微膠粒 Micelle","腸上皮 Enterocyte","乳糜微粒 Chylomicron","乳糜管 Lacteal","淋巴 → 胸導管 → 靜脈"]],
vitamin:["維生素吸收：依溶解性與種類而異","水溶性維生素多數進入微血管與門脈；脂溶性維生素 A、D、E、K 通常隨脂質形成微膠粒並包裝進乳糜微粒。維生素 B₁₂ 需先與內在因子結合，主要在末端迴腸受體介導吸收。",["水溶性：微血管／門脈","脂溶性：微膠粒","腸上皮 Enterocyte","乳糜微粒 Chylomicron","乳糜管 → 淋巴 → 血液"]]
};
document.querySelectorAll(".digestive-route-tab").forEach(btn=>btn.addEventListener("click",()=>{
const d=routeData[btn.dataset.route];if(!d)return;
document.querySelectorAll(".digestive-route-tab").forEach(x=>{const active=x===btn;x.classList.toggle("active",active);x.setAttribute("aria-pressed",String(active))});
$("#routeExplanation").textContent=d[1];
$("#routeFlow").innerHTML=d[2].map((v,i)=>'<span>'+v+'</span>'+(i<d[2].length-1?'<b aria-hidden="true">→</b>':'')).join("");
}));
const hormoneData={
gastrin:["STOMACH · ANTRUM","胃泌素 Gastrin","胃泌素協助啟動胃期消化反應，促進胃酸分泌與胃部活動。","胃竇 G 細胞（G cells）","胃內胜肽與胺基酸、胃擴張，以及迷走神經相關訊號。","促進胃酸分泌（部分經 ECL 細胞釋放組織胺）、增加胃活動，並具有胃黏膜營養作用。","胃內有蛋白質分解產物、胃擴張 → Gastrin；胃酸分泌增加。"],
secretin:["DUODENUM · S CELLS","分泌素 Secretin","分泌素主要回應酸性食糜進入十二指腸，促進鹼性分泌液釋放。","十二指腸 S 細胞（S cells）","酸性食糜使十二指腸腔內 pH 降低。","促進胰管細胞與膽管上皮分泌富含 HCO₃⁻ 的液體，以中和酸；並抑制胃酸分泌、減慢胃排空。","酸進入十二指腸 → Secretin → 胰液 HCO₃⁻；不要與 CCK 的胰酵素分泌混淆。"],
cck:["DUODENUM / JEJUNUM · I CELLS","膽囊收縮素 Cholecystokinin (CCK)","CCK 協調脂質與蛋白質消化，讓胰臟酵素及膽汁在小腸中發揮作用。","十二指腸與空腸 I 細胞（I cells）","脂肪酸、單酸甘油酯及胺基酸等消化產物。","促進胰臟腺泡細胞分泌消化酵素、膽囊收縮及 Oddi 括約肌舒張；減慢胃排空。","脂肪／胺基酸 → CCK → 胰酵素、膽囊收縮；膽汁仍由肝臟製造。"],
gip:["DUODENUM / JEJUNUM · K CELLS","葡萄糖依賴性促胰島素多肽 GIP","GIP 是腸泌素（incretin）之一，讓進食後的胰島素反應更有效率。","十二指腸與空腸 K 細胞（K cells）","口服葡萄糖、脂肪酸與部分胺基酸進入小腸。","以葡萄糖依賴方式促進胰臟 β 細胞分泌胰島素。","腸道營養刺激 → GIP → 胰島素；屬於 incretin effect 的一環。"],
glp1:["ILEUM / COLON · L CELLS","類升糖素胜肽-1 GLP-1","GLP-1 是腸泌素之一，將腸道營養訊號連結到胰島素分泌與胃排空調節。","迴腸與結腸 L 細胞（L cells）","食物營養素進入腸道，尤其葡萄糖與脂質相關訊號。","以葡萄糖依賴方式促進胰島素、抑制升糖素，並減慢胃排空。","GLP-1 可同時影響胰島與胃排空；與 GIP 一樣屬 incretin。"],
motilin:["SMALL INTESTINE · M CELLS","胃動素 Motilin","胃動素參與空腹期間消化道移行性複合運動（MMC）的調節，協助清除胃與小腸內殘留物。","主要位於十二指腸與空腸的 M 細胞","空腹狀態下呈週期性釋放；進食後其週期性活動受到抑制。","促進胃與小腸平滑肌的週期性運動，協調移行性複合運動。","空腹時週期性蠕動清道夫 → Motilin；不要與進食後促進胃酸的 Gastrin 混淆。"],
somatostatin:["STOMACH / PANCREAS · D CELLS","體抑素 Somatostatin","體抑素是廣泛性的抑制調節訊號，可限制胃腸分泌與部分胰島激素釋放。","胃腸黏膜 D 細胞及胰臟胰島 δ 細胞","胃內酸度增加可促進胃部 D 細胞釋放；胰島亦受營養狀態調節。","抑制胃泌素、胃酸及多種胃腸分泌；在胰島抑制胰島素與升糖素釋放。","Somatostatin 是廣泛抑制訊號；需依組織區分其局部與內分泌作用。"]
};
document.querySelectorAll(".digestive-hormone-tab").forEach(btn=>btn.addEventListener("click",()=>{
const d=hormoneData[btn.dataset.hormone];if(!d)return;
document.querySelectorAll(".digestive-hormone-tab").forEach(x=>{const active=x===btn;x.classList.toggle("active",active);x.setAttribute("aria-pressed",String(active))});
["#hormoneOrigin","#hormoneName","#hormoneSummary","#hormoneCell","#hormoneStimulus","#hormoneAction","#hormoneClue"].forEach((sel,i)=>$(sel).textContent=d[i]);
}));
const atlas=[["REGION 01","十二指腸 Duodenum","接收胃排出的酸性食糜，接受胰液與膽汁；分泌素促進碳酸氫根分泌以中和胃酸。","Brunner's glands · Secretin · HCO₃⁻"],["REGION 02","空腸 Jejunum","環狀皺襞與絨毛相當發達，是多種單醣、胺基酸、脂質及其他營養素大量吸收的重要區域。","Plicae circulares · Villi · Nutrient absorption"],["REGION 03","迴腸 Ileum","末端迴腸回收膽鹽，並吸收維生素 B₁₂－內在因子複合體；派氏斑參與腸道免疫。","Bile salt recycling · Intrinsic factor · Peyer's patches"],["VILLUS","絨毛與乳糜管 Villus and lacteal","絨毛上皮下方有微血管網與中央乳糜管。單醣和胺基酸主要進微血管；多數長鏈脂質包裝成乳糜微粒後進乳糜管。","Capillary · Lacteal · Chylomicron"],["MEMBRANE TRANSPORT","單醣運輸 Monosaccharide transport","SGLT1 以 Na⁺梯度共同運輸葡萄糖與半乳糖；GLUT5 運送果糖；GLUT2 協助單醣由基底外側離開細胞。Na⁺/K⁺-ATPase 維持 Na⁺梯度。","SGLT1 · GLUT5 · GLUT2 · Na⁺/K⁺-ATPase"],["LIPID TRANSPORT","脂質運輸 Lipid transport","膽鹽協助形成混合微膠粒；脂質進入腸上皮後重新酯化並組裝成乳糜微粒，再經乳糜管、淋巴回到血液。","Bile salts · Mixed micelle · Chylomicron"],["GUT IMMUNITY","腸道免疫 Gut-associated lymphoid tissue","派氏斑是腸道相關淋巴組織；M 細胞協助取樣腸腔抗原，黏膜免疫需兼顧防禦病原與維持對食物、共生菌的耐受。","GALT · M cell · Peyer's patches · IgA"]];document.querySelectorAll(".atlas-tab").forEach(b=>b.addEventListener("click",()=>{const d=atlas[Number(b.dataset.atlas)];document.querySelectorAll(".atlas-tab").forEach(x=>x.classList.toggle("active",x===b));$("#atlasKicker").textContent=d[0];$("#atlasTitle").textContent=d[1];$("#atlasBody").textContent=d[2];$("#atlasKey").textContent="考點："+d[3]}))}document.querySelectorAll("[data-bm-video-id]").forEach(button=>button.addEventListener("click",()=>{const id=button.getAttribute("data-bm-video-id");if(!/^[A-Za-z0-9_-]{11}$/.test(id))return;const player=button.closest(".bm-inline-video")?.querySelector(".bm-inline-video-player");if(!player)return;player.hidden=false;player.innerHTML="<iframe src=\"https://www.youtube-nocookie.com/embed/"+id+"\" title=\"Biology lesson: "+(button.closest(".bm-inline-video")?.querySelector("h4")?.textContent||"Course video").replace(/[\"<>]/g,"")+"\" loading=\"lazy\" referrerpolicy=\"strict-origin-when-cross-origin\" allow=\"accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share\" allowfullscreen></iframe>";player.scrollIntoView({behavior:"smooth",block:"center"});})); }

function initQuickTermLookup(){
  let root=document.getElementById("bm-quick-term-lookup");
  if(!root){
    root=document.createElement("aside");
    root.id="bm-quick-term-lookup";
    root.className="bm-quick-term";
    root.innerHTML='<button class="bm-quick-term-launch" type="button" aria-label="開啟生物術語即時查詢" title="術語即查" aria-expanded="false" aria-controls="bm-quick-term-panel"><span aria-hidden="true">⌕</span></button><section class="bm-quick-term-panel" id="bm-quick-term-panel" hidden aria-label="即時專有名詞查詢"><div class="bm-quick-term-head"><div><span>INSTANT BIOLOGY LOOKUP</span><h3>專有名詞即時查詢</h3></div><button class="bm-quick-term-close" type="button" aria-label="關閉查詢">×</button></div><label for="bm-quick-term-input">輸入中文、英文或縮寫</label><div class="bm-quick-term-search"><input id="bm-quick-term-input" type="search" autocomplete="off" placeholder="例如：Lacteal、乳糜管、SGLT1"><button class="bm-quick-term-selection" type="button">查詢反白文字</button></div><div class="bm-quick-term-hint">輸入時即時搜尋本站生物術語庫；可點選結果查看定義。</div><div class="bm-quick-term-results" id="bm-quick-term-results" aria-live="polite"></div><a class="bm-quick-term-web" id="bm-quick-term-web" href="https://www.google.com/search?q=biology+term" target="_blank" rel="noopener noreferrer">延伸網路查詢 ↗</a></section>';
    document.body.appendChild(root);
    const launch=root.querySelector(".bm-quick-term-launch"),panel=root.querySelector(".bm-quick-term-panel"),input=root.querySelector("#bm-quick-term-input"),results=root.querySelector("#bm-quick-term-results"),web=root.querySelector("#bm-quick-term-web");
    const all=Object.entries(glossary).flatMap(([unit,items])=>items.map(item=>({unit,en:item[0],zh:item[1],def:item[2]})));
    const close=()=>{panel.hidden=true;launch.setAttribute("aria-expanded","false")};
    const open=()=>{panel.hidden=false;launch.setAttribute("aria-expanded","true");input.focus();draw(input.value)};
    const showTerm=t=>{
      results.querySelector(".bm-quick-term-definition")?.remove();
      const card=document.createElement("article");card.id="bm-quick-term-definition";card.className="bm-quick-term-definition";
      const unit=document.createElement("div");unit.className="bm-quick-term-unit";unit.textContent=t.unit;
      const title=document.createElement("h4");title.textContent=t.en;
      const zh=document.createElement("div");zh.className="bm-quick-term-zh";zh.textContent=t.zh;
      const def=document.createElement("p");def.textContent=t.def;
      card.append(unit,title,zh,def);results.appendChild(card);
    };
    function draw(query){
      const q=query.trim().toLocaleLowerCase();
      results.replaceChildren();
      if(!q){const hint=document.createElement("p");hint.className="bm-quick-term-empty";hint.textContent="輸入專有名詞即可即時查詢，或先反白課文中的詞彙。";results.appendChild(hint);web.href="https://www.google.com/search?q=biology+term";return}
      const matches=all.map(t=>({...t,score:t.en.toLocaleLowerCase()===q||t.zh.toLocaleLowerCase()===q?0:t.en.toLocaleLowerCase().startsWith(q)||t.zh.toLocaleLowerCase().startsWith(q)?1:(t.en+" "+t.zh+" "+t.def).toLocaleLowerCase().includes(q)?2:9})).filter(t=>t.score<9).sort((a,b)=>a.score-b.score||a.en.localeCompare(b.en)).slice(0,10);
      if(!matches.length){const empty=document.createElement("p");empty.className="bm-quick-term-empty";empty.textContent="本站術語庫暫無完全符合的詞條，可使用下方網路查詢。";results.appendChild(empty)}
      matches.forEach(t=>{const item=document.createElement("button");item.type="button";item.className="bm-quick-term-result";const en=document.createElement("strong");en.textContent=t.en;const zh=document.createElement("span");zh.textContent=t.zh;item.append(en,zh);item.addEventListener("click",()=>showTerm(t));results.appendChild(item)});
      if(matches.length)showTerm(matches[0]);
      web.href="https://www.google.com/search?q="+encodeURIComponent(query+" biology definition");
    }
    // The lookup stays pinned to the right edge; it is intentionally not draggable.
    launch.addEventListener("click",()=>{panel.hidden?open():close()});
    root.querySelector(".bm-quick-term-close").addEventListener("click",close);
    input.addEventListener("input",()=>draw(input.value));
    root.querySelector(".bm-quick-term-selection").addEventListener("click",()=>{
      const selected=window.getSelection()?.toString().trim()||"";
      if(selected){input.value=selected.slice(0,100);draw(input.value)}else{input.focus();input.placeholder="請先反白課文中的專有名詞"}
    });
    document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden)close()});
    draw("");
  }
}
function jumpToChapter(n){current=n;renderList("");renderChapter();document.querySelector("#course").scrollIntoView({behavior:"smooth"});document.querySelectorAll(".chapter").forEach((b,i)=>b.classList.toggle("active",i===n))}
function go(d){current=Math.max(0,Math.min(chapters.length-1,current+d));renderList($("#chapterSearch").value);renderChapter();$("#course").scrollIntoView({behavior:"smooth"})}
$("#chapterSearch").addEventListener("input",e=>renderList(e.target.value));renderList();renderChapter();
let termsFlat=Object.entries(glossary).flatMap(([unit,arr])=>arr.map(t=>({unit,en:t[0],zh:t[1],def:t[2]})));
function renderTerms(q=""){const groups={};termsFlat.filter(t=>(t.unit+" "+t.en+" "+t.zh+" "+t.def).toLowerCase().includes(q.toLowerCase())).forEach(t=>(groups[t.unit]??=[]).push(t));$("#termGroups").innerHTML=Object.entries(groups).map(([u,ts])=>'<div style="margin-bottom:26px"><h3 style="color:#31533d;font-size:17px">'+u+' <span style="font-size:11px;color:#829087">· '+ts.length+' TERMS</span></h3><div class="glossary">'+ts.map(t=>'<article class="term"><b>'+t.en+'</b><span>'+t.zh+'</span><p>'+t.def+'</p></article>').join("")+'</div></div>').join("")||'<p>找不到符合的術語。</p>'}
$("#termSearch").addEventListener("input",e=>renderTerms(e.target.value));renderTerms();
const qs=[
["DIGESTION","Which structure provides most of the absorptive surface area in the human small intestine?",["Gastric pits","Villi and microvilli","The esophagus","The large-intestinal haustra"],1,"絨毛與微絨毛大幅增加小腸上皮表面積，是營養吸收的重要構造。"],
["DIGESTION","Bile contributes to lipid digestion primarily by:",["Hydrolyzing triglycerides directly","Emulsifying large fat droplets","Converting amino acids into proteins","Breaking peptide bonds"],1,"膽汁中的膽鹽協助乳化脂肪，增加脂肪酶可作用的表面積；膽汁本身不是消化酵素。"],
["RESPIRATION","During quiet inhalation, which change occurs?",["Thoracic volume decreases","Intrapulmonary pressure rises above atmospheric pressure","The diaphragm contracts and moves downward","Air leaves the alveoli"],2,"吸氣時橫膈收縮下降、胸腔容積增加，肺內壓低於大氣壓，空氣流入。"],
["RESPIRATION","Most carbon dioxide is transported in human blood in the form of:",["Dissolved oxygen","Bicarbonate ions","Glucose","Carbon monoxide"],1,"大部分二氧化碳在血液中轉換成碳酸氫根離子運輸。"],
["IMMUNITY","Which cell type can differentiate into an antibody-secreting plasma cell?",["Red blood cell","B lymphocyte","Platelet","Neutrophil"],1,"B 淋巴球受抗原刺激後可增殖並分化為漿細胞，分泌抗體。"],
["IMMUNITY","A faster and stronger response after a second exposure to the same antigen is mainly due to:",["Memory lymphocytes","Red blood cells","Stomach acid","Platelet aggregation"],0,"記憶 B 細胞與 T 細胞使再次遇到相同抗原時，免疫反應更快速且強烈。"],
["CELL BIOLOGY","Which structure is present in both prokaryotic and eukaryotic cells?",["A membrane-bound nucleus","Ribosomes","Mitochondria","Golgi apparatus"],1,"原核與真核細胞都有核糖體；原核細胞沒有膜狀細胞核與粒線體。"],
["MEMBRANE TRANSPORT","Osmosis is best defined as the net movement of:",["Solute from high to low concentration","Water across a selectively permeable membrane","Proteins through a nuclear pore only","ATP across the membrane"],1,"滲透作用是水跨選擇性通透膜的淨移動。"],
["ENZYMES","Which statement about an enzyme is correct?",["It changes the equilibrium constant","It lowers activation energy","It is consumed permanently","It changes the overall free-energy change"],1,"酵素降低活化能、加快反應速率，但不改變反應平衡常數或整體自由能變化。"],
["CELL DIVISION","During meiosis I, which structures separate from each other?",["Sister chromatids","Homologous chromosomes","Ribosomal subunits","Identical DNA bases"],1,"減數第一次分裂分離同源染色體；姊妹染色分體在減數第二次分裂分離。"],
["GENETICS","In a cross between two heterozygotes (Aa × Aa), what is the expected genotype ratio?",["3:1","1:2:1","9:3:3:1","1:1"],1,"單因子雜合子互交的基因型比例為 1 AA：2 Aa：1 aa。"],
["MOLECULAR BIOLOGY","Which enzyme synthesizes RNA during transcription?",["DNA ligase","RNA polymerase","Helicase","Amylase"],1,"RNA 聚合酶以 DNA 模板股合成 RNA。"],
["PLANT BIOLOGY","The oxygen released during photosynthesis originates from:",["Carbon dioxide","Glucose","Water","Chlorophyll"],2,"光反應中水分解釋出氧氣，並提供電子與質子。"],
["CIRCULATION","Which statement correctly defines an artery?",["A vessel that always carries oxygen-rich blood","A vessel that carries blood away from the heart","A vessel that carries blood toward the heart","A vessel where all gas exchange occurs"],1,"動脈依血流方向定義為離開心臟的血管；肺動脈運送缺氧血。"],
["EXCRETION","Which process moves useful substances from nephron filtrate back into the blood?",["Filtration","Reabsorption","Secretion","Exhalation"],1,"再吸收是將水與有用溶質由腎小管液送回血液。"],
["ECOLOGY","Which statement best describes energy transfer in an ecosystem?",["Energy cycles like nutrients","Energy flows and is dissipated as heat","Energy increases at every trophic level","Decomposers create energy"],1,"能量沿營養階層傳遞並逐步以熱散失；物質則可循環。"],["PLANT ANATOMY","Which root structure forces water and dissolved minerals to cross a selectively permeable membrane before entering the vascular cylinder?",["Root cap","Casparian strip","Palisade mesophyll","Stoma"],1,"凱氏帶位於根內皮層，可阻止水與溶質完全沿質外體通過，促使其經膜選擇性進入維管柱。"],["PLANT PHYSIOLOGY","Which statement correctly compares C4 and CAM photosynthesis?",["Both separate initial carbon fixation and the Calvin cycle by time only","C4 plants separate processes mainly by space, whereas CAM plants separate them by time","CAM plants open stomata mainly during the day","C4 plants do not use the Calvin cycle"],1,"C4 植物主要以葉肉與維管束鞘細胞進行空間分隔；CAM 植物主要以夜間與白天進行時間分隔。"],["PLANT REPRODUCTION","In angiosperms, double fertilization normally produces:",["Two diploid embryos","A diploid zygote and usually a triploid endosperm","A haploid seed and diploid fruit","Two haploid gametophytes"],1,"一個精細胞與卵細胞結合形成 2n 合子；另一個與兩個極核結合，通常形成 3n 胚乳。"],["PLANT LIFE CYCLE","Which process produces haploid spores in the plant life cycle?",["Mitosis in the gametophyte","Meiosis in the sporophyte","Fertilization in the ovule","Pollination on the stigma"],1,"孢子體（2n）經減數分裂產生單套孢子（n）；配子體再以有絲分裂產生配子。"],["MOLECULAR BIOLOGY","During DNA replication, which enzyme joins Okazaki fragments?",["Helicase","DNA ligase","RNA polymerase","Primase"],1,"DNA 連接酶將落後股上的岡崎片段連接起來，形成連續 DNA 股。"],["GENE REGULATION","In the lac operon, what happens when lactose is available?",["The repressor is inactivated by allolactose and transcription can increase","The operator is permanently deleted","RNA polymerase is destroyed","DNA replication stops"],0,"異乳糖與抑制蛋白結合，使其不易結合操縱區，乳糖操縱組因此可進行轉錄。"],["EPIGENETICS","Which statement best describes epigenetic regulation?",["It always changes the DNA nucleotide sequence","It can alter gene expression without changing the DNA sequence","It occurs only in bacteria","It prevents all mutations"],1,"表觀遺傳調控可透過 DNA 甲基化、組蛋白修飾等改變基因表現，而不必改變 DNA 鹼基序列。"],["RNA BIOLOGY","Which RNA molecule carries amino acids to the ribosome during translation?",["mRNA","tRNA","rRNA","miRNA"],1,"tRNA 攜帶特定胺基酸，並以反密碼子辨識 mRNA 上的密碼子。"]
];
qs.push(["DIGESTION","Which enzyme begins starch digestion in the human mouth?",["Pepsin","Salivary amylase","Pancreatic lipase","Trypsin"],1,"唾液澱粉酶在口腔開始分解澱粉。"],["DIGESTION","What is the primary function of bile salts?",["Hydrolyze peptide bonds","Emulsify fat droplets","Convert glucose to glycogen","Absorb amino acids"],1,"膽鹽乳化脂肪滴，增加脂肪酶作用面積；膽汁不是酵素。"],["DIGESTION","Most absorbed glucose reaches the liver first through the:",["Pulmonary vein","Hepatic portal vein","Renal artery","Thoracic duct"],1,"單醣主要進入絨毛微血管，經肝門靜脈先到肝臟。"],["DIGESTION","Long-chain lipids are commonly transported from intestinal cells as:",["Chylomicrons","Glycogen granules","Hemoglobin","Free nucleotides"],0,"長鏈脂質形成乳糜微粒，主要進入乳糜管與淋巴。"],["DIGESTION","Which hormone stimulates pancreatic bicarbonate secretion?",["Secretin","Insulin","Glucagon","Thyroxine"],0,"分泌素促進胰臟分泌碳酸氫根以中和酸性食糜。"],["DIGESTION","Which statement about bile is correct?",["It is produced by the gallbladder","It is produced by the liver and stored in the gallbladder","It is a protein-digesting enzyme","It is secreted by the stomach"],1,"肝臟製造膽汁，膽囊負責儲存與濃縮。"],["HOMEOSTASIS","A negative-feedback response generally:",["Amplifies the initial change","Opposes the initial deviation","Stops metabolism","Changes DNA sequence"],1,"負回饋會抵銷最初偏差，使變數回到適當範圍。"],["HOMEOSTASIS","Which response helps increase heat loss when body temperature rises?",["Vasoconstriction","Shivering","Vasodilation and sweating","Reduced skin blood flow"],2,"皮膚血管擴張增加皮膚血流，汗液蒸發帶走熱能。"],["HOMEOSTASIS","An increase in blood osmolarity usually causes:",["Reduced ADH release","Increased ADH release and water reabsorption","Complete stop of filtration","Increased bile secretion"],1,"血液滲透壓升高會促進 ADH 釋放，使集合管增加水再吸收。"],["HOMEOSTASIS","Which hormone is released by pancreatic alpha cells when blood glucose is low?",["Insulin","Glucagon","Secretin","Aldosterone"],1,"胰島 α 細胞分泌升糖素，促進肝醣分解與糖質新生。"],["HOMEOSTASIS","Aldosterone primarily increases:",["Sodium reabsorption and potassium secretion","Glucose uptake by all cells","Sweat production","Bile secretion"],0,"醛固酮增加腎臟鈉再吸收並促進鉀分泌。"],["HOMEOSTASIS","Which hormone is most directly associated with raising low blood calcium?",["Calcitonin","Parathyroid hormone","Insulin","Melatonin"],1,"副甲狀腺素 PTH 會提高血鈣。"],["HOMEOSTASIS","If ventilation increases, blood carbon dioxide generally:",["Increases and pH falls","Decreases and pH rises","Becomes glucose","Has no relationship with pH"],1,"通氣增加會排出較多 CO₂，使血液 pH 通常上升。"],["HOMEOSTASIS","Which structure integrates temperature information?",["Hypothalamus","Gallbladder","Villus","Pancreatic duct"],0,"下視丘整合體溫訊息並協調散熱與產熱反應."]);qs.push(
["SMALL INTESTINE","Which intestinal region is especially important for vitamin B₁₂ absorption when it is bound to intrinsic factor?",["Duodenum","Jejunum","Terminal ileum","Colon"],2,"維生素 B₁₂ 與胃壁細胞分泌的內在因子結合後，主要在末端迴腸吸收。"],
["SMALL INTESTINE","What is the direct energy source used by SGLT1 to bring glucose into an enterocyte?",["ATP hydrolysis by SGLT1 itself","The Na⁺ electrochemical gradient","A proton gradient generated by mitochondria only","Diffusion of glucose down its concentration gradient"],1,"SGLT1 本身不直接水解 ATP；它利用 Na⁺電化學梯度，屬次級主動運輸。"],
["SMALL INTESTINE","Which transporter is primarily associated with fructose uptake across the apical membrane?",["GLUT5","SGLT1","GLUT2","PepT1"],0,"果糖主要經腸腔側 GLUT5 進入腸上皮細胞。"],
["SMALL INTESTINE","Which sequence best describes the absorption of most long-chain dietary lipids?",["Portal capillary → liver → chylomicron","Micelle → enterocyte → chylomicron → lacteal","Lacteal → enterocyte → micelle → portal vein","Colon → lymph → liver"],1,"長鏈脂質由混合微膠粒協助接近上皮，進入細胞後重新酯化並形成乳糜微粒，進入乳糜管。"],
["SMALL INTESTINE","Which hormone most directly stimulates pancreatic bicarbonate-rich secretion in response to acidic chyme?",["CCK","Secretin","Gastrin","Motilin"],1,"十二指腸 S 細胞分泌 secretin，促進胰管細胞分泌富含 HCO₃⁻ 的液體。"],
["SMALL INTESTINE","Which structure is an invagination between intestinal villi and contains stem cells?",["Lacteal","Crypt of Lieberkühn","Peyer's patch","Microvillus"],1,"腸腺／Lieberkühn 隱窩位於絨毛之間的黏膜凹陷，含有參與上皮更新的幹細胞。"],
["SMALL INTESTINE","What is the principal role of bile salts in the small intestine?",["They hydrolyze triglycerides","They emulsify lipids and help form mixed micelles","They activate pepsin","They transport glucose through SGLT1"],1,"膽鹽協助乳化脂質並形成混合微膠粒，促進脂質消化產物接近刷狀緣。"],
["SMALL INTESTINE","Damage restricted mainly to the terminal ileum would most directly impair:",["Bile salt and vitamin B₁₂ reabsorption","Salivary amylase secretion","Pepsin activation in the stomach","Iron absorption in the duodenum only"],0,"末端迴腸對膽鹽回收及內在因子－B₁₂複合體吸收特別重要。"],
["SMALL INTESTINE","Which statement correctly distinguishes segmentation from peristalsis?",["Segmentation mainly mixes; peristalsis mainly propels","Segmentation only occurs in the esophagus","Peristalsis prevents all mixing","Both are forms of voluntary skeletal-muscle contraction"],0,"分節運動主要混合食糜，蠕動則形成推進性收縮波。"],
["SMALL INTESTINE","Why does inhibition of the basolateral Na⁺/K⁺-ATPase reduce SGLT1-mediated glucose uptake?",["It removes glucose from the lumen","It weakens the inward Na⁺ gradient that powers SGLT1","It converts GLUT5 into an ATPase","It directly destroys brush-border enzymes"],1,"Na⁺/K⁺-ATPase 維持細胞內低 Na⁺；抑制幫浦會削弱 Na⁺梯度，降低 SGLT1 的共同運輸能力。"]
);
qs.push(...[
["BIOCHEMISTRY","Which property of water helps stabilize temperature in living organisms?",["Low specific heat capacity","High specific heat capacity","Nonpolar covalent bonds","Rapid evaporation at all temperatures"],1,"水具有高比熱，吸收或釋放相對大量熱能時，溫度變化較小，有助於生物維持穩定環境。"],
["BIOCHEMISTRY","A buffer solution helps maintain pH because it:",["Prevents all chemical reactions","Can accept or donate H⁺ when conditions change","Removes every acid from a solution","Always has a pH of 7"],1,"緩衝系統中的共軛酸鹼對可接受或釋放 H⁺，減少外加酸鹼造成的 pH 變化。"],
["BIOCHEMISTRY","Which reaction directly joins two amino acids to form a peptide bond?",["Hydrolysis","Dehydration synthesis","Oxidation of glucose","Phosphorylation"],1,"脫水合成會移除水分子並形成共價鍵；兩個胺基酸可藉此形成胜肽鍵。"],
["BIOCHEMISTRY","ATP is useful for cellular work mainly because:",["Its hydrolysis can be coupled to energy-requiring reactions","It stores genetic information","It is the main structural component of membranes","It permanently raises the cell temperature"],0,"ATP 水解的自由能變化可與吸能反應偶聯，協助驅動細胞工作。"],
["CELL BIOLOGY","Which organelle is the main site of rRNA synthesis and ribosomal subunit assembly in eukaryotic cells?",["Nucleolus","Lysosome","Smooth endoplasmic reticulum","Peroxisome"],0,"核仁負責大量 rRNA 的合成與核糖體大小次單元的組裝。"],
["CELL BIOLOGY","A cell that secretes large amounts of protein would typically have abundant:",["Smooth ER","Rough ER and Golgi apparatus","Central vacuoles only","Centrioles only"],1,"分泌蛋白通常在粗糙內質網上的核糖體合成，再經高基氏體修飾、分類與包裝。"],
["CELL BIOLOGY","Lysosomal enzymes function most effectively in:",["An acidic environment","A strongly alkaline environment","The absence of water","The extracellular air"],0,"溶體內部維持酸性環境，使酸性水解酶能有效分解大分子。"],
["CELL BIOLOGY","In most prokaryotic cells, the main chromosome is located in the:",["Nucleoid region","Membrane-bound nucleus","Golgi apparatus","Mitochondrial matrix"],0,"原核細胞沒有膜狀細胞核，主要染色體位於稱為擬核的區域。"],
["MEMBRANE TRANSPORT","Facilitated diffusion differs from active transport because facilitated diffusion:",["Requires ATP hydrolysis in every case","Moves substances down their electrochemical gradient","Always moves substances against a gradient","Occurs only in the nucleus"],1,"促進性擴散透過通道或載體蛋白，讓物質順電化學梯度移動，不直接消耗 ATP。"],
["MEMBRANE TRANSPORT","The sodium-potassium pump typically moves, per ATP hydrolyzed:",["3 Na⁺ out and 2 K⁺ in","2 Na⁺ out and 3 K⁺ in","3 Na⁺ in and 3 K⁺ out","Equal numbers of Na⁺ and K⁺ in the same direction"],0,"鈉鉀幫浦每水解一個 ATP，通常將 3 個 Na⁺送出細胞、2 個 K⁺送入細胞。"],
["MEMBRANE TRANSPORT","Aquaporins primarily facilitate the movement of:",["Water","DNA","Large starch polymers","Triglycerides"],0,"水通道蛋白 aquaporin 提高細胞膜對水的通透性，促進水分子快速通過。"],
["MEMBRANE TRANSPORT","A membrane protein that binds a solute and changes shape to move it across the membrane is a:",["Carrier protein","Phospholipid tail","DNA polymerase","Cell-wall cellulose fiber"],0,"載體蛋白會與特定溶質結合並改變構形，協助其跨膜運輸。"],
["CELLULAR RESPIRATION","In eukaryotic cells, glycolysis takes place in the:",["Cytosol","Mitochondrial matrix","Intermembrane space","Nucleus"],0,"糖解作用發生於細胞質基質，不需要氧氣直接參與。"],
["CELLULAR RESPIRATION","In aerobic respiration, oxygen serves as the final electron acceptor in the:",["Electron transport chain","Calvin cycle","Glycolytic pathway","Citric acid cycle substrate-level step"],0,"有氧呼吸中，氧在電子傳遞鏈末端接受電子與質子，形成水。"],
["CELLULAR RESPIRATION","The main purpose of fermentation in many cells is to:",["Regenerate NAD⁺ so glycolysis can continue","Produce more ATP than oxidative phosphorylation","Use oxygen as the final electron acceptor","Convert all glucose directly into glycogen"],0,"發酵可將 NADH 氧化回 NAD⁺，讓缺氧時糖解作用得以持續進行。"],
["CELLULAR RESPIRATION","Substrate-level phosphorylation occurs when:",["A phosphate group is transferred directly to ADP","ATP synthase uses a proton gradient","Oxygen is split by photosystem II","Glucose enters the mitochondrion"],0,"受質層次磷酸化是高能磷酸基直接由受質轉移給 ADP 形成 ATP。"],
["PHOTOSYNTHESIS","During oxygenic photosynthesis, the oxygen released comes from:",["Water oxidized at photosystem II","Carbon dioxide reduced in the Calvin cycle","Glucose broken down in the stroma","Chlorophyll molecules"],0,"光系統 II 的水分解反應提供電子與質子，並釋出氧氣。"],
["PHOTOSYNTHESIS","Cyclic electron flow around photosystem I produces mainly:",["ATP without net NADPH production or O₂ release","NADPH and O₂ but no ATP","Glucose directly","Only carbon dioxide"],0,"循環式電子傳遞主要增加 ATP 產量，不直接產生 NADPH，也不分解水釋出氧氣。"],
["PHOTOSYNTHESIS","The Calvin cycle takes place in the chloroplast:",["Stroma","Thylakoid lumen","Outer membrane","Intermembrane space"],0,"卡爾文循環的碳固定、還原與 RuBP 再生反應主要在葉綠體基質進行。"],
["PHOTOSYNTHESIS","When stomata close during drought, the immediate effect on photosynthesis is often:",["Reduced CO₂ entry into the leaf","Increased CO₂ entry","Complete loss of chlorophyll","Immediate increase in water uptake"],0,"氣孔關閉可減少蒸散失水，但也限制 CO₂ 進入，可能降低碳固定速率。"],
["CELL DIVISION","During mitosis, sister chromatids are separated at:",["Anaphase","Prophase","Metaphase","Interphase"],0,"有絲分裂後期，著絲點分離，姊妹染色分體移向細胞兩極。"],
["CELL DIVISION","In plant cells, cytokinesis usually involves formation of a:",["Cell plate","Cleavage furrow","Spindle pole body","Synaptonemal complex"],0,"植物細胞通常由高基氏體囊泡在中央融合形成細胞板，逐步建立新細胞壁。"],
["CELL DIVISION","A major role of the G₁ checkpoint is to assess:",["Cell size, nutrients, growth signals, and DNA damage","Whether homologous chromosomes have crossed over","Whether cytokinesis has completed in the next generation","The amino-acid sequence of every protein"],0,"G₁ 檢查點會評估細胞生長條件、營養與 DNA 是否受損，決定是否進入 S 期。"],
["CELL DIVISION","Synapsis of homologous chromosomes occurs during:",["Prophase I of meiosis","Anaphase II of meiosis","Metaphase of mitosis","Telophase I"],0,"減數分裂前期 I，同源染色體配對形成四分體，並可能發生非姐妹染色分體互換。"],
["GENETICS","Independent assortment is most likely when two genes are:",["On different chromosomes or sufficiently far apart on the same chromosome","Very close together on the same chromosome","Part of the same allele","Both located in mitochondrial ribosomes"],0,"不同染色體上的基因通常可獨立分配；同一染色體上距離較遠的基因也可能因互換而呈現近似獨立分配。"],
["GENETICS","In incomplete dominance, the heterozygote typically shows:",["An intermediate phenotype","Only the dominant homozygote phenotype","A phenotype unrelated to either allele","No gene expression"],0,"不完全顯性中，雜合子的表現型通常介於兩種純合子之間。"],
["GENETICS","A recombination frequency of about 12% between two genes suggests a map distance of approximately:",["12 map units","1.2 map units","50 map units","100 map units"],0,"在適當條件下，重組率百分比可近似表示遺傳圖距；12% 約為 12 map units。"],
["GENETICS","Two unaffected parents have an affected child for a rare autosomal recessive trait. The most likely parental genotypes are:",["Both heterozygous carriers","Both homozygous dominant","One affected and one homozygous dominant","Both affected"],0,"若罕見常染色體隱性性狀出現在未受影響父母的子女，父母最可能皆為雜合帶因者。"],
["MOLECULAR BIOLOGY","Semiconservative DNA replication means that each daughter DNA molecule contains:",["One parental strand and one newly synthesized strand","Two newly synthesized strands only","Two parental strands only","One RNA strand and one protein strand"],0,"半保留複製使每個子代 DNA 分子保留一股親代鏈，另一股為新合成鏈。"],
["MOLECULAR BIOLOGY","The usual start codon on mRNA is:",["AUG","UAA","UGA","UAG"],0,"AUG 通常是轉譯起始密碼子，並編碼甲硫胺酸。"],
["MOLECULAR BIOLOGY","During eukaryotic RNA processing, introns are generally:",["Removed by splicing","Translated into the central part of every protein","Converted directly into DNA","Used as ribosomal subunits"],0,"真核生物前驅 mRNA 通常經剪接移除內含子，並連接外顯子形成成熟 mRNA。"],
["MOLECULAR BIOLOGY","A promoter is a DNA region where:",["Transcription machinery assembles to initiate transcription","Ribosomes terminate translation","DNA ligase joins Okazaki fragments only","Amino acids are attached to tRNA"],0,"啟動子是轉錄起始的重要 DNA 區域，可供 RNA 聚合酶及相關轉錄因子辨識與組裝。"],
["PLANT REPRODUCTION","In flowering plants, the pollen tube primarily:",["Delivers sperm cells toward the embryo sac","Produces the ovule integuments","Forms the endosperm by meiosis","Becomes the seed coat"],0,"花粉管由花粉粒萌發，將精細胞送往胚囊以完成受精。"],
["PLANT REPRODUCTION","The female gametophyte of a typical angiosperm is the:",["Embryo sac","Pollen grain","Anther wall","Seed coat"],0,"被子植物的雌配子體通常是胚珠內的胚囊，包含卵細胞及中央細胞等。"],
["PLANT REPRODUCTION","The seed coat develops primarily from the:",["Ovule integuments","Zygote","Endosperm","Pollen tube"],0,"種皮主要由胚珠的珠被發育而來；合子發育成胚，中央細胞通常形成胚乳。"],
["PLANT REPRODUCTION","Pollination is defined as the transfer of pollen from:",["Anther to stigma","Ovary to ovule","Stigma to anther","Root to shoot"],0,"授粉是花粉由花藥轉移到柱頭的過程，並不等同於受精。"],
["GENE REGULATION","Histone acetylation is commonly associated with:",["More open chromatin and increased transcriptional accessibility","Permanent deletion of genes","Conversion of RNA into DNA","Immediate chromosome duplication"],0,"組蛋白乙醯化通常降低組蛋白與 DNA 的緊密作用，使染色質較開放，有利轉錄因子接近 DNA。"],
["GENE REGULATION","MicroRNAs commonly regulate gene expression by:",["Binding target mRNA and reducing its translation or stability","Changing every DNA base in a chromosome","Serving as the main enzyme in DNA replication","Building the cell wall"],0,"微 RNA 可與目標 mRNA 配對，抑制其轉譯或促進其降解，屬轉錄後調控。"],
["GENE REGULATION","A transcription factor most directly affects gene expression by:",["Binding specific DNA regulatory sequences","Hydrolyzing all cellular ATP","Translating mRNA into DNA","Destroying the nuclear envelope"],0,"轉錄因子可辨識特定調控 DNA 序列，促進或抑制轉錄複合體的作用。"],
["GENE REGULATION","An enhancer can increase transcription when it:",["Binds regulatory proteins that help activate a promoter","Is translated into a membrane protein","Removes all introns from DNA","Acts as a ribosomal RNA molecule"],0,"增強子可結合活化型轉錄因子，透過 DNA 迴圈等方式促進啟動子附近的轉錄作用。"],
["BIOTECHNOLOGY","A key reason PCR uses a thermostable DNA polymerase is that the enzyme must:",["Remain functional through repeated high-temperature denaturation steps","Digest proteins at room temperature","Join amino acids into polypeptides","Convert RNA directly into lipids"],0,"PCR 的變性步驟需要高溫，因此使用耐熱 DNA 聚合酶，才能經多次循環維持活性。"],
["BIOTECHNOLOGY","Restriction endonucleases are used in genetic engineering because they:",["Cut DNA at specific recognition sequences","Translate mRNA into proteins","Copy entire chromosomes without a template","Separate proteins by molecular mass"],0,"限制酶可辨識特定 DNA 序列並切割 DNA，常用於重組 DNA 技術。"],
["BIOTECHNOLOGY","In standard agarose gel electrophoresis, DNA generally moves toward the positive electrode because DNA is:",["Negatively charged due to its phosphate backbone","Positively charged due to its bases","Electrically neutral","Made mainly of iron ions"],0,"DNA 磷酸骨架帶負電，在電場中通常朝正極移動；較短片段通常移動較快。"],
["BIOTECHNOLOGY","In CRISPR-Cas9 genome editing, the guide RNA primarily:",["Directs Cas9 to a complementary target DNA sequence","Repairs every DNA break by itself","Synthesizes the new chromosome","Converts proteins into RNA"],0,"引導 RNA 透過互補配對定位目標 DNA，協助 Cas9 在指定位置切割。"],
["RESPIRATION","Alveoli are efficient sites of gas exchange because they have:",["Large surface area and a thin diffusion barrier","Thick walls and very small surface area","No capillary supply","A dry, keratinized lining"],0,"肺泡具有大量表面積、薄的呼吸膜與豐富微血管，有利氧氣與二氧化碳擴散。"],
["RESPIRATION","Oxygen diffuses from alveolar air into pulmonary capillary blood because:",["Its partial pressure is higher in alveoli than in incoming blood","Its concentration is always equal on both sides","ATP actively pumps oxygen across the alveolar wall","Hemoglobin creates oxygen from carbon dioxide"],0,"氣體依分壓梯度擴散；肺泡氧分壓通常高於流入肺微血管的血液。"],
["RESPIRATION","The Bohr effect describes how increased CO₂ or H⁺ tends to:",["Reduce hemoglobin's affinity for oxygen","Increase hemoglobin's affinity for oxygen in all tissues","Prevent oxygen from binding to any protein","Convert hemoglobin into fibrin"],0,"二氧化碳與 H⁺ 增加會使血紅素對氧的親和力下降，有助於活躍組織釋放氧。"],
["CIRCULATION","In a healthy adult heart, the sinoatrial node normally:",["Initiates the electrical impulse that sets the heart rhythm","Closes the aortic valve directly","Pumps blood into the pulmonary artery","Produces red blood cells"],0,"竇房結通常是心臟的主要起搏點，發出電訊號啟動心房去極化。"],
["CIRCULATION","Capillaries are especially suited for exchange because their walls are:",["Very thin, usually one endothelial cell layer","Several layers of cardiac muscle","Made of thick cartilage","Impermeable to all dissolved substances"],0,"微血管壁通常只有一層內皮細胞，縮短物質在血液與組織間的擴散距離。"],
["CIRCULATION","Which event occurs during ventricular systole?",["The ventricles contract and eject blood into arteries","The ventricles relax and fill passively","The atria receive blood from veins only","All heart valves remain open"],0,"心室收縮期，心室壓力上升，房室瓣關閉、半月瓣開啟，血液被射入動脈。"],
["EXCRETION","Glomerular filtration is driven mainly by:",["Blood hydrostatic pressure in glomerular capillaries","Active transport of every plasma protein","Ciliary beating in the ureter","Contraction of the urinary bladder"],0,"腎小球微血管的血壓促使水與小分子溶質進入鮑氏囊，形成濾液。"],
["EXCRETION","In the loop of Henle, the descending limb is generally:",["More permeable to water than the thick ascending limb","Impermeable to water and highly permeable to salt","The main site of glucose filtration","The site where urine enters the ureter"],0,"亨利氏環下降支對水通透性較高；粗上升支重吸收鹽類但幾乎不透水，建立髓質滲透梯度。"],
["EXCRETION","ADH increases water reabsorption in the collecting duct mainly by:",["Promoting insertion of aquaporin water channels","Closing all sodium channels in the glomerulus","Breaking down urea into glucose","Stopping blood flow to the kidney"],0,"抗利尿激素促進集合管細胞膜插入水通道蛋白，增加水再吸收。"],
["NERVOUS SYSTEM","The resting membrane potential of many neurons is strongly influenced by:",["Potassium leak channels and ion gradients","A constant influx of calcium through every channel","DNA replication in the axon","The absence of membrane proteins"],0,"神經元靜止膜電位受離子濃度梯度及鉀漏通道影響，細胞內通常相對帶負電。"],
["NERVOUS SYSTEM","The rapid depolarization phase of a typical neuronal action potential is caused mainly by:",["Opening of voltage-gated Na⁺ channels","Opening of ligand-gated chloride channels only","Closure of every potassium channel permanently","Active transport of glucose into the nucleus"],0,"達到閾值後，電壓閘控鈉通道開啟，Na⁺快速流入造成去極化。"],
["NERVOUS SYSTEM","Myelin increases conduction speed mainly by enabling:",["Saltatory conduction between nodes of Ranvier","Continuous action potentials at every point of the membrane","Diffusion of neurotransmitters along the axon","The loss of all voltage-gated channels"],0,"髓鞘使動作電位主要在郎飛結再生，訊號呈跳躍式傳導，速度較快。"],
["NERVOUS SYSTEM","At a typical chemical synapse, calcium entry into the presynaptic terminal triggers:",["Synaptic vesicle fusion and neurotransmitter release","DNA replication","Myelin breakdown","Direct transfer of chromosomes"],0,"動作電位抵達突觸前端後，電壓閘控鈣通道開啟，Ca²⁺促使突觸小泡與膜融合並釋放神經傳遞物質。"],
["IMMUNITY","MHC class I molecules typically present intracellular peptides to:",["CD8⁺ cytotoxic T cells","Mature red blood cells","Platelets only","Antibodies in the stomach"],0,"MHC I 主要呈現細胞內來源胜肽，供 CD8⁺細胞毒性 T 細胞辨識。"],
["IMMUNITY","Opsonization enhances phagocytosis when:",["Coating molecules make a pathogen easier for phagocytes to recognize and ingest","Antibodies destroy all host cells","Complement prevents immune-cell attachment","A pathogen loses every surface molecule"],0,"調理作用是抗體或補體等分子包覆病原體，使吞噬細胞更容易辨識並吞噬。"],
["REPRODUCTION","Fertilization restores the diploid chromosome number by:",["Fusion of two haploid gamete nuclei","Division of a diploid cell into two haploid cells","Meiosis of a zygote","Fusion of two somatic-cell nuclei"],0,"兩個單套配子核融合，形成雙套合子，恢復物種典型的二倍體染色體套數。"],
["REPRODUCTION","Gastrulation is the developmental process that:",["Establishes the primary embryonic germ layers","Produces mature gametes in the adult","Forms the zona pellucida around an ovum","Separates sister chromatids"],0,"原腸胚形成建立外胚層、中胚層與內胚層等主要胚層，奠定器官發育基礎。"],
["REPRODUCTION","In humans, the placenta primarily functions to:",["Exchange gases, nutrients, and wastes between maternal and fetal circulations","Mix maternal and fetal blood completely under normal conditions","Produce all fetal red blood cells throughout life","Replace the fetal kidneys permanently"],0,"胎盤提供母體與胎兒之間的氣體、養分及代謝廢物交換介面，兩者血液通常不直接大量混合。"],
["PLANT ANATOMY","Xylem is specialized mainly for transport of:",["Water and dissolved mineral ions","Sucrose from source leaves to sinks","Pollen grains to the stigma","Hormones only from roots to flowers"],0,"木質部主要運輸水與無機鹽，許多導管與管胞成熟時已死亡並具有木質化細胞壁。"],
["PLANT ANATOMY","The pressure-flow model explains phloem transport through:",["Osmotically generated pressure differences between sources and sinks","Root pressure alone pushing all sugars upward","Diffusion of sugar through xylem vessels only","Active transport through dead vessel elements"],0,"源端裝載蔗糖使水進入篩管、壓力上升；糖在庫端卸載後壓力較低，形成壓力流。"],
["PLANT ANATOMY","Root hairs increase the efficiency of water and mineral uptake by:",["Increasing the root's absorptive surface area","Producing pollen","Reducing contact with soil water","Forming the Casparian strip"],0,"根毛是根表皮細胞的延伸，可大幅增加與土壤接觸的吸收表面積。"],
["PLANT PHYSIOLOGY","In shoots, auxin commonly promotes:",["Cell elongation in responsive tissues","Immediate destruction of chloroplasts","Closure of every plasmodesma","Formation of animal muscle fibers"],0,"生長素可促進莖部細胞伸長；向光性與光照造成生長素分布差異有關。"],
["PLANT PHYSIOLOGY","During water stress, abscisic acid (ABA) commonly promotes:",["Stomatal closure","Rapid stomatal opening at midday","Pollen tube formation in every tissue","Breakdown of all cell walls"],0,"乾旱時 ABA 訊號促使保衛細胞失水、氣孔關閉，以降低蒸散。"],
["PLANT PHYSIOLOGY","Gibberellins can promote seed germination by:",["Stimulating enzymes that mobilize stored food reserves","Preventing embryo growth permanently","Blocking all cell division","Converting chlorophyll into hemoglobin"],0,"吉貝素可促進胚乳或糊粉層相關水解酶表現，動員種子儲存養分供胚生長。"],
["EVOLUTION","Genetic drift generally has the strongest effect in:",["Small populations","Extremely large populations with no sampling variation","Populations with no alleles","Every population equally, regardless of size"],0,"遺傳漂變是等位基因頻率的隨機變動，在小族群中抽樣效應通常更明顯。"],
["EVOLUTION","Under Hardy-Weinberg equilibrium for two alleles, the genotype frequencies are represented by:",["p² + 2pq + q² = 1","p + q = 2","p² + q² = 2pq","2p + 2q = 0"],0,"雙等位基因的哈溫平衡基因型頻率為 p²、2pq、q²，且 p+q=1。"],
["BIODIVERSITY","In binomial nomenclature, a scientific species name consists of:",["Genus name followed by specific epithet","Family name followed by kingdom","Two unrelated common names","Order name followed by class"],0,"雙名法以屬名加種小名構成學名；屬名首字母大寫，種小名小寫。"],
["BIODIVERSITY","A cladogram is primarily used to represent:",["Hypotheses about evolutionary relationships based on shared derived traits","The exact age of every fossil","The number of individuals in each ecosystem","The rate of ATP synthesis in a cell"],0,"支序圖依共享衍徵等證據提出演化親緣關係假說，分支點代表共同祖先的推論。"],
["ECOLOGY","In logistic population growth, the carrying capacity is:",["The population size an environment can sustain over time","The number of mutations per generation","The maximum body mass of one organism","The total energy in sunlight"],0,"環境容納量 K 代表在特定資源與條件下，環境長期可支持的族群規模。"],
["ECOLOGY","A mutualistic interaction is one in which:",["Both interacting species benefit","One benefits and the other is harmed","Both species are always unaffected","Both species compete for the same limiting resource"],0,"互利共生指兩個物種在交互作用中都獲得利益，例如部分植物與授粉者的關係。"],
["EXPERIMENTAL DESIGN","A control group is useful because it:",["Provides a baseline for comparison with the treatment group","Guarantees that the hypothesis is correct","Removes the need for repeated trials","Changes the dependent variable intentionally"],0,"對照組提供比較基準，有助於判斷處理因素是否造成觀察到的差異。"],
["EXPERIMENTAL DESIGN","Using multiple independent replicates primarily helps researchers:",["Estimate variability and improve confidence in the results","Guarantee that no measurement error occurs","Make the independent variable disappear","Replace the need for a clear hypothesis"],0,"重複試驗有助於估計資料變異、降低偶然誤差影響，提升結果可靠性。"],
["EXPERIMENTAL DESIGN","Randomly assigning subjects to treatment groups helps reduce:",["Systematic allocation bias","The need to measure outcomes","The number of variables in nature","The laws of probability"],0,"隨機分派可降低研究者或受試者特徵與處理組別系統性相關的風險，減少分派偏差。"]
]);
qs.push(...[
["ENZYMES","An allosteric inhibitor usually reduces enzyme activity by:",["Binding at a site other than the active site and changing enzyme conformation","Permanently removing the enzyme's gene","Increasing substrate concentration","Turning the enzyme into a lipid"],0,"異位抑制劑結合活性部位以外的位置，改變酵素構形與活性。"],
["ENZYMES","Why can extreme pH reduce enzyme activity?",["It can alter charges and interactions that maintain the active-site structure","It always increases substrate concentration","It converts all enzymes into carbohydrates","It stops water molecules from moving"],0,"極端 pH 會改變胺基酸側鏈的帶電狀態及分子間作用力，可能改變活性部位構形。"],
["PLANT BIOLOGY","In CAM plants, stomata typically open at night to:",["Take in CO₂ while limiting daytime water loss","Increase daytime transpiration","Release oxygen only at night","Prevent carbon fixation"],0,"景天酸代謝植物多在夜間開氣孔吸收 CO₂，暫存為有機酸，以降低白天蒸散。"],
["PLANT BIOLOGY","Which feature distinguishes a typical C₄ plant from a C₃ plant?",["Initial CO₂ fixation by PEP carboxylase into a four-carbon compound","Absence of chloroplasts","No Calvin cycle","Use of oxygen as the carbon source"],0,"C₄ 植物先由 PEP 羧化酶固定 CO₂，形成四碳化合物，再將 CO₂ 集中供卡爾文循環使用。"],
["PLANT LIFE CYCLE","In the alternation of generations of plants, the sporophyte is:",["Diploid and produces spores by meiosis","Haploid and produces gametes by meiosis","Diploid and produces gametes by mitosis","Haploid and produces spores by fertilization"],0,"孢子體為二倍體，經減數分裂產生單倍體孢子；配子體則由孢子發育而成。"],
["PLANT LIFE CYCLE","A haploid spore of a fern develops by mitosis into the:",["Gametophyte","Diploid sporophyte directly","Seed coat","Zygote"],0,"蕨類孢子萌發後經有絲分裂形成單倍體配子體，配子體再產生配子。"],
["EPIGENETICS","DNA methylation at many gene promoters is commonly associated with:",["Reduced transcription","Immediate DNA sequence mutation","Increased chromosome number","Translation without mRNA"],0,"啟動子區域 DNA 甲基化常與轉錄降低相關，但效果仍取決於基因座與細胞情境。"],
["EPIGENETICS","An epigenetic change differs from a DNA sequence mutation because it:",["Can alter gene activity without changing the nucleotide sequence","Always changes one codon","Can occur only in bacteria","Must permanently delete a chromosome"],0,"表觀遺傳變化可改變基因表現而不改變 DNA 核苷酸序列，例如 DNA 甲基化與組蛋白修飾。"],
["RNA BIOLOGY","Alternative splicing allows one eukaryotic gene to:",["Produce different mRNA transcripts and potentially different proteins","Replicate without DNA polymerase","Translate proteins without ribosomes","Change the chromosome number in every cell"],0,"選擇性剪接可用不同方式組合外顯子，使同一基因產生不同 mRNA 轉錄本。"],
["RNA BIOLOGY","Which modification is added to the 5′ end of most eukaryotic pre-mRNAs?",["A 5′ cap","A poly-A tail","A DNA primer","A centromere"],0,"真核生物前驅 mRNA 的 5′ 端會加上帽結構，有助於 mRNA 穩定、核輸出與轉譯起始。"],
["EVOLUTION","Under Hardy–Weinberg equilibrium, the expected heterozygote frequency is:",["2pq","p²","q²","p+q"],0,"哈溫平衡下基因型頻率為 p²、2pq、q²，其中異型合子的頻率是 2pq。"],
["BIODIVERSITY","In a cladogram, a shared derived character is useful because it:",["Helps identify a group sharing a more recent common ancestor","Proves that two species have identical genomes","Shows which species is more advanced","Measures the age of every individual organism"],0,"共有衍徵可協助辨識共享較近共同祖先的演化支系，不能用來排列物種的進步程度。"]
]);
let qi=0,score=0,answered=false,activeQs=qs,quizMode="all",wrongItems=[];
const WRONG_KEY="biology-master-question-wrong-v1";
try{const stored=JSON.parse(localStorage.getItem(WRONG_KEY)||"[]");if(Array.isArray(stored))wrongItems=stored.filter(x=>Number.isInteger(x.index)&&x.index>=0&&x.index<qs.length)}catch(e){}
const topicFilter=$("#qfilter");[...new Set(qs.map(q=>q[0]))].sort().forEach(topic=>{const option=document.createElement("option");option.value=topic;option.textContent=topic;topicFilter.append(option)});
function saveWrongItems(){try{localStorage.setItem(WRONG_KEY,JSON.stringify(wrongItems))}catch(e){}}
function renderMainWrong(){
 const host=$("#mainWrongList");if(!host)return;host.innerHTML="";
 $("#mainWrongCount").textContent=wrongItems.length+" 題待複習";
 $("#mainWrongRetry").disabled=wrongItems.length===0;$("#mainWrongClear").disabled=wrongItems.length===0;
 if(!wrongItems.length){const empty=document.createElement("p");empty.className="quiz-review-note";empty.textContent="目前沒有待複習題目。";host.append(empty);return;}
 wrongItems.forEach(item=>{const q=qs[item.index];if(!q)return;const card=document.createElement("div");card.className="quiz-review-item";const title=document.createElement("strong");title.textContent=q[0]+" · "+q[1];card.append(title);const picked=document.createElement("p");picked.textContent="你的答案："+(q[2][item.chosen]||"未記錄");card.append(picked);const correct=document.createElement("p");correct.textContent="正確答案："+q[2][q[3]];card.append(correct);const why=document.createElement("p");why.textContent=q[4];card.append(why);host.append(card)});
}
function showQ(){if(!activeQs.length){$("#question").textContent="目前沒有可練習的錯題。";$("#choices").innerHTML="";$("#explain").hidden=true;$("#next").disabled=true;return}const q=activeQs[qi];answered=false;$("#qtopic").textContent=q[0]+" · QUESTION "+(qi+1)+" / "+activeQs.length;$("#question").textContent=q[1];$("#choices").innerHTML=q[2].map((x,i)=>'<button class="choice" data-i="'+i+'">'+String.fromCharCode(65+i)+'. '+x+'</button>').join("");$("#explain").hidden=true;$("#next").disabled=true;$("#qscore").textContent="答對 "+score+" 題"}
$("#choices").onclick=e=>{const b=e.target.closest("button[data-i]");if(!b||answered)return;answered=true;const q=activeQs[qi],pick=+b.dataset.i,originalIndex=qs.indexOf(q);if(pick===q[3]){score++;wrongItems=wrongItems.filter(x=>x.index!==originalIndex)}else{wrongItems=wrongItems.filter(x=>x.index!==originalIndex);wrongItems.unshift({index:originalIndex,chosen:pick,date:new Date().toISOString()});wrongItems=wrongItems.slice(0,150)}saveWrongItems();renderMainWrong();[...$("#choices").children].forEach((x,i)=>{x.disabled=true;if(i===q[3])x.classList.add("correct");else if(i===pick)x.classList.add("wrong")});$("#explain").textContent=(pick===q[3]?"Correct! 答對了。":"Review the concept. 再複習一次。")+q[4];$("#explain").hidden=false;$("#next").disabled=false;$("#qscore").textContent="答對 "+score+" 題"};
$("#next").onclick=()=>{if(qi===activeQs.length-1){$("#question").textContent=(quizMode==="wrong"?"錯題複習完成！":"測驗完成！")+" Score: "+score+" / "+activeQs.length;$("#choices").innerHTML="";$("#explain").hidden=true;$("#next").disabled=true}else{qi++;showQ()}};
$("#restart").onclick=()=>{quizMode="all";activeQs=topicFilter.value==="ALL"?qs:qs.filter(q=>q[0]===topicFilter.value);qi=0;score=0;showQ()};
topicFilter.addEventListener("change",()=>{quizMode="filtered";activeQs=topicFilter.value==="ALL"?qs:qs.filter(q=>q[0]===topicFilter.value);qi=0;score=0;$("#qfilterCount").textContent="共 "+activeQs.length+" 題";showQ()});
$("#mainWrongRetry").addEventListener("click",()=>{quizMode="wrong";activeQs=wrongItems.map(x=>qs[x.index]).filter(Boolean);topicFilter.value="ALL";qi=0;score=0;showQ()});
$("#mainWrongClear").addEventListener("click",()=>{wrongItems=[];saveWrongItems();renderMainWrong()});
$("#qfilterCount").textContent="共 "+qs.length+" 題";renderMainWrong();showQ();
