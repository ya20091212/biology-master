/* Biology Master Study Desk — local-first import, OCR, note and worksheet export. */
(() => {
  const root = document.querySelector('#bm-study-desk');
  if (!root) return;
  const $ = (s) => root.querySelector(s);
  const files = $('#bmStudyFiles');
  const images = $('#bmStudyImages');
  const status = $('#bmStudyStatus');
  const source = $('#bmStudySource');
  const title = $('#bmStudyTitle');
  const note = $('#bmStudyNote');
  const qText = $('#bmStudyQuestion');
  const qChoices = $('#bmStudyChoices');
  const qAnswer = $('#bmStudyAnswer');
  const qExplain = $('#bmStudyExplain');
  const qUnit = $('#bmStudyUnit');
  const questionList = $('#bmStudyQuestionList');
  const notePreview = $('#bmStudyNotePreview');
  const exportArea = $('#bmStudyPrintArea');
  const questions = (() => { try { const saved = JSON.parse(localStorage.getItem('bm-study-question-bank') || '[]'); return Array.isArray(saved) ? saved.filter(q => q && typeof q.question === 'string' && Array.isArray(q.choices) && Number.isInteger(q.answer)) : []; } catch { return []; } })();
  let extractedFiles = [];

  const setStatus = (message, busy = false) => {
    status.textContent = message;
    status.classList.toggle('busy', busy);
  };
  const loadScript = (src) => new Promise((resolve, reject) => {
    const existing = [...document.scripts].find(s => s.src === src);
    if (existing) { resolve(); return; }
    const script = document.createElement('script');
    script.src = src; script.onload = resolve; script.onerror = () => reject(new Error('無法載入解析套件：' + src));
    document.head.appendChild(script);
  });
  const cleanText = (value) => String(value || '').replace(/\u0000/g, '').replace(/\r/g, '').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();

  async function readPdf(file) {
    const pdfjs = await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';
    const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
    const pages = [];
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      pages.push(content.items.map(item => item.str).join(' '));
      setStatus('正在讀取 PDF：第 ' + i + ' / ' + pdf.numPages + ' 頁', true);
    }
    return pages.join('\n\n');
  }
  async function readDocx(file) {
    const mammothModule = await import('https://esm.sh/mammoth@1.9.0');
    const mammoth = mammothModule.default || mammothModule;
    const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
    return result.value || '';
  }
  async function readPptx(file) {
    const JSZip = (await import('https://esm.sh/jszip@3.10.1')).default;
    const zip = await JSZip.loadAsync(await file.arrayBuffer());
    const slidePaths = Object.keys(zip.files).filter(p => /^ppt\/slides\/slide\d+\.xml$/.test(p)).sort((a,b) => Number(a.match(/slide(\d+)/)[1])-Number(b.match(/slide(\d+)/)[1]));
    const slides = [];
    for (const path of slidePaths) {
      const xml = await zip.files[path].async('text');
      const doc = new DOMParser().parseFromString(xml, 'application/xml');
      slides.push([...doc.getElementsByTagName('a:t')].map(n => n.textContent).join(' '));
    }
    return slides.map((t,i) => '投影片 ' + (i+1) + '\n' + t).join('\n\n');
  }
  async function extractFile(file) {
    const name = file.name.toLowerCase();
    if (name.endsWith('.pdf')) return readPdf(file);
    if (name.endsWith('.docx')) return readDocx(file);
    if (name.endsWith('.pptx')) return readPptx(file);
    if (name.endsWith('.txt') || name.endsWith('.md') || file.type.startsWith('text/')) return file.text();
    throw new Error('目前支援 PDF、DOCX、PPTX、TXT、MD；舊版 DOC／PPT 請先另存新格式。');
  }

  $('#bmStudyImport').addEventListener('click', async () => {
    const chosen = [...(files.files || [])];
    if (!chosen.length) { setStatus('請先選擇 PDF、Word、PPT 或文字檔。'); return; }
    const chunks = [];
    try {
      for (const file of chosen) {
        setStatus('正在匯入：' + file.name, true);
        const text = cleanText(await extractFile(file));
        chunks.push('【' + file.name + '】\n' + text);
        extractedFiles.push({ name: file.name, text });
      }
      source.value = cleanText([source.value, ...chunks].filter(Boolean).join('\n\n'));
      addLibraryItems(chosen.map((file, i) => ({ name:file.name, text:chunks[i] })));
      setStatus('完成匯入 ' + chosen.length + ' 個檔案。內容已加入筆記庫，請檢查後整理。');
    } catch (error) {
      setStatus('匯入失敗：' + error.message);
    }
  });

  const library = $('#bmStudyLibrary');
  function addLibraryItems(items) {
    if (!library) return;
    library.querySelector('.bm-library-empty')?.remove();
    items.forEach(item => {
      const row = document.createElement('div'); row.className = 'bm-library-item';
      const icon = document.createElement('span'); icon.className = 'bm-library-fileicon'; icon.textContent = item.name.toLowerCase().endsWith('.pdf') ? 'PDF' : item.name.split('.').pop().toUpperCase();
      const info = document.createElement('span'); info.className = 'bm-library-fileinfo';
      const name = document.createElement('strong'); name.textContent = item.name;
      const meta = document.createElement('small'); meta.textContent = (item.text.length.toLocaleString() + ' 字元 · 已匯入');
      info.append(name, meta); row.append(icon, info); library.append(row);
    });
  }
  $('#bmStudyImportNotes')?.addEventListener('click', async () => {
    const chosen = [...($('#bmStudyNoteFiles')?.files || [])];
    if (!chosen.length) { setStatus('請先選擇要匯入的筆記檔案。'); return; }
    try {
      const chunks = [];
      for (const file of chosen) {
        setStatus('正在匯入筆記：' + file.name, true);
        const text = cleanText(await extractFile(file));
        if (!text) throw new Error(file.name + ' 沒有讀取到文字內容。若是掃描 PDF，請改用圖片 OCR。');
        chunks.push('【' + file.name + '】\n' + text);
        extractedFiles.push({ name:file.name, text });
      }
      source.value = cleanText([source.value, ...chunks].filter(Boolean).join('\n\n'));
      title.value = chosen.length === 1 ? chosen[0].name.replace(/\.[^.]+$/, '') : '匯入筆記合集';
      addLibraryItems(chosen.map((file, i) => ({ name:file.name, text:cleanText(chunks[i]) })));
      buildNotes();
      setStatus('已匯入 ' + chosen.length + ' 份筆記，並建立可編輯的整理稿。');
    } catch (error) { setStatus('筆記匯入失敗：' + error.message); }
  });
  root.querySelectorAll('.bm-import-drop').forEach(dropTarget => {
    ['dragenter','dragover'].forEach(type => dropTarget.addEventListener(type, event => {
      event.preventDefault(); dropTarget.classList.add('is-dragging');
    }));
    ['dragleave','drop'].forEach(type => dropTarget.addEventListener(type, event => {
      event.preventDefault(); dropTarget.classList.remove('is-dragging');
      if (type === 'drop' && event.dataTransfer?.files?.length) {
        const input = dropTarget.querySelector('input[type=file]');
        if (!input) return;
        try {
          input.files = event.dataTransfer.files;
          input.dispatchEvent(new Event('change', { bubbles:true }));
          const actionId = input.id === 'bmStudyNoteFiles' ? 'bmStudyImportNotes' : input.id === 'bmStudyImages' ? 'bmStudyOCR' : 'bmStudyImport';
          root.querySelector('#' + actionId)?.click();
        } catch { setStatus('無法讀取拖放檔案，請改用選取檔案。'); }
      }
    }));
  });

  $('#bmStudyOCR').addEventListener('click', async () => {
    const chosen = [...(images.files || [])];
    if (!chosen.length) { setStatus('請先選擇照片或截圖。'); return; }
    try {
      await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
      const chunks = [];
      for (let i = 0; i < chosen.length; i++) {
        setStatus('OCR 辨識中：' + chosen[i].name + '（' + (i+1) + '/' + chosen.length + '）', true);
        const result = await window.Tesseract.recognize(chosen[i], 'chi_tra+eng', {
          logger: m => { if (m.status === 'recognizing text') setStatus('文字辨識中：' + Math.round((m.progress || 0) * 100) + '%', true); }
        });
        chunks.push('【圖片：' + chosen[i].name + '】\n' + cleanText(result.data.text));
      }
      source.value = cleanText([source.value, ...chunks].filter(Boolean).join('\n\n'));
      setStatus('OCR 完成。請檢查專有名詞、上下標及公式，辨識結果可能需要人工校正。');
    } catch (error) { setStatus('OCR 失敗：' + error.message); }
  });

  function buildNotes() {
    const raw = cleanText(source.value);
    if (!raw) { setStatus('請先匯入教材或貼上文字。'); return; }
    const lines = raw.split('\n').map(s => s.trim()).filter(Boolean);
    const blocks = [];
    let current = [];
    for (const line of lines) {
      if (/^(【.+】|投影片\s*\d+|第.{1,8}[章節單元])/u.test(line) && current.length) {
        blocks.push(current.join('\n')); current = [line];
      } else current.push(line);
    }
    if (current.length) blocks.push(current.join('\n'));
    const paragraphs = blocks.flatMap(b => b.split(/\n{2,}/)).map(cleanText).filter(Boolean);
    const heading = title.value.trim() || '匯入教材複習筆記';
    const html = ['<h1>' + escapeHtml(heading) + '</h1>', '<p class="bm-study-meta">Biology Master Study Desk · 匯入內容整理稿</p>'];
    paragraphs.forEach((p, i) => {
      const short = p.length < 70 && !/[。！？.!?]/.test(p);
      if (short && i > 0) html.push('<h2>' + escapeHtml(p) + '</h2>');
      else html.push('<p>' + escapeHtml(p).replace(/\n/g, '<br>') + '</p>');
    });
    notePreview.innerHTML = html.join('');
    note.value = heading + '\n\n' + paragraphs.join('\n\n');
    note.dispatchEvent(new Event('input'));
    setStatus('已整理 ' + paragraphs.length + ' 個段落。這是依原文分段的整理稿，尚未經 AI 查證或補寫內容。');
  }
  function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  $('#bmStudyMakeNotes').addEventListener('click', buildNotes);

  function renderQuestions() {
    questionList.innerHTML = '';
    const printQuestions = $('#bmStudyQuestionListPrint');
    printQuestions.innerHTML = '';
    const answerKey = $('#bmStudyAnswerKey');
    answerKey.innerHTML = '';
    if (!questions.length) { questionList.textContent = '尚未建立練習題。'; return; }
    questions.forEach((q, i) => {
      const card = document.createElement('article'); card.className = 'bm-study-qcard';
      const h = document.createElement('h4'); h.textContent = (i+1) + '. ' + q.question;
      const unit = document.createElement('small'); unit.className = 'bm-study-unit-label'; unit.textContent = q.unit || '未分類';
      card.append(unit);
      const p = document.createElement('p'); p.textContent = q.choices.map((c,j) => String.fromCharCode(65+j)+'. '+c).join('　');
      card.append(h,p);
      questionList.append(card);
      printQuestions.append(card.cloneNode(true));
      const key = document.createElement('article'); key.className = 'bm-study-qcard';
      key.textContent = (i+1) + '. 答案：' + String.fromCharCode(65+q.answer) + '｜解析：' + q.explain;
      answerKey.append(key);
    });
  }
  $('#bmStudyAddQuestion').addEventListener('click', () => {
    const choices = qChoices.value.split('\n').map(s => s.replace(/^[A-DＡ-Ｄ][.、．\s]*/,'').trim()).filter(Boolean);
    const answer = Number(qAnswer.value);
    if (!qText.value.trim() || choices.length < 2 || !Number.isInteger(answer) || answer < 0 || answer >= choices.length) {
      setStatus('請填入題幹、至少兩個選項，並確認答案編號有效。'); return;
    }
    questions.push({ question:qText.value.trim(), choices, answer, explain:qExplain.value.trim(), unit:qUnit?.value || '未分類', createdAt:Date.now() });
    try { localStorage.setItem('bm-study-question-bank', JSON.stringify(questions)); } catch {}
    qText.value=''; qChoices.value=''; qExplain.value='';
    renderQuestions(); setStatus('已加入題庫並儲存在此裝置。答案頁會獨立列印，方便在 Goodnotes 作答。');
  });

  // Restore and autosave the user's editable notes locally on this device.
  try {
    const saved = JSON.parse(localStorage.getItem('bm-study-notes') || 'null');
    if (saved && typeof saved === 'object') {
      if (!note.value && typeof saved.note === 'string') note.value = saved.note;
      if (saved.title && title.value === '我的生物複習筆記') title.value = saved.title;
    }
  } catch {}
  const saveNotes = () => {
    try { localStorage.setItem('bm-study-notes', JSON.stringify({ title:title.value, note:note.value, updatedAt:Date.now() })); } catch {}
  };
  note.addEventListener('input', () => {
    notePreview.innerHTML = '<h1>' + escapeHtml(title.value.trim() || '複習筆記') + '</h1>' +
      '<p class="bm-study-meta">Biology Master Study Desk · 個人編修筆記</p>' +
      note.value.split(/\n{2,}/).map(p => '<p>' + escapeHtml(p).replace(/\n/g, '<br>') + '</p>').join('');
    saveNotes();
  });
  title.addEventListener('input', () => {
    const first = notePreview.querySelector('h1');
    if (first) first.textContent = title.value.trim() || '複習筆記';
    saveNotes();
  });
  if (note.value) note.dispatchEvent(new Event('input'));

  function print(kind) {
    if (kind === 'notes' && !note.value.trim()) { setStatus('請先整理筆記。'); return; }
    if (kind === 'questions' && !questions.length) { setStatus('請先建立至少一題練習題。'); return; }
    exportArea.dataset.printKind = kind;
    document.body.classList.add('bm-study-print');
    const restore = () => {
      document.body.classList.remove('bm-study-print');
      exportArea.dataset.printKind = '';
      window.removeEventListener('afterprint', restore);
    };
    window.addEventListener('afterprint', restore);
    window.print();
    setTimeout(restore, 1800);
  }
  $('#bmStudyExportNotes').addEventListener('click', () => print('notes'));
  $('#bmStudyExportQuestions').addEventListener('click', () => print('questions'));

  // AI solver calls a user-deployed server endpoint. Never store provider keys in this static site.
  const aiEndpoint = $('#bmAiEndpoint');
  const aiQuestion = $('#bmAiQuestion');
  const aiImage = $('#bmAiImage');
  const aiAnswer = $('#bmAiAnswer');
  const aiMode = $('#bmAiMode');
  const aiUnit = $('#bmAiUnit');
  const aiStatus = $('#bmAiStatus');
  const savedEndpoint = localStorage.getItem('biology-master-gemini-worker-url') || localStorage.getItem('bm-ai-solver-endpoint') || '';
  if (aiEndpoint) aiEndpoint.value = savedEndpoint;
  // Teacher-note analysis uses the same user-configured Gemini Worker.
  const teacherAnalyze = $('#bmTeacherAnalyze');
  const teacherStatus = $('#bmTeacherAnalysisStatus');
  const teacherResult = $('#bmTeacherAnalysisResult');
  function parseModelJson(value) {
    const cleaned = String(value || '').trim().replace(/^\x60\x60\x60(?:json)?\s*/i,'').replace(/\s*\x60\x60\x60$/,'');
    return JSON.parse(cleaned);
  }
  function renderTeacherAnalysis(data) {
    teacherResult.replaceChildren();
    const overview=document.createElement('article');
    const heading=document.createElement('h4');heading.textContent='整體判讀｜Overview';
    const paragraph=document.createElement('p');paragraph.textContent=data.overview||'模型未提供摘要。';
    overview.append(heading,paragraph);teacherResult.append(overview);
    const priorities=document.createElement('article');
    const priorityHeading=document.createElement('h4');priorityHeading.textContent='高優先考點｜Priority Topics';
    const list=document.createElement('ul');
    (data.priorityTopics||[]).forEach(item=>{const li=document.createElement('li');li.textContent='['+String(item.priority||'medium').toUpperCase()+'] '+item.topic+' — 筆記依據：'+(item.evidence||'未提供')+'；重要性：'+(item.whyItMatters||'');list.append(li);});
    priorities.append(priorityHeading,list);teacherResult.append(priorities);
    [['老師筆記特徵｜Patterns',data.teacherPatterns],['可能的命題形式｜Question Styles',data.likelyQuestionStyles]].forEach(pair=>{
      const card=document.createElement('article');const h=document.createElement('h4');h.textContent=pair[0];const ul=document.createElement('ul');
      (pair[1]||[]).forEach(item=>{const li=document.createElement('li');li.textContent=item;ul.append(li);});
      card.append(h,ul);teacherResult.append(card);
    });
    const bank=Array.isArray(data.practiceQuestions)?data.practiceQuestions:[];
    const bankCard=document.createElement('article');bankCard.className='bm-ai-question-card';
    const bankHeading=document.createElement('h4');bankHeading.textContent='依老師筆記風格產生的練習題｜'+bank.length+' 題';bankCard.append(bankHeading);
    bank.forEach((q,index)=>{
      const details=document.createElement('details');const summary=document.createElement('summary');summary.textContent=(index+1)+'. '+q.question;details.append(summary);
      const options=document.createElement('ol');(q.choices||[]).forEach(choice=>{const li=document.createElement('li');li.textContent=choice;options.append(li);});
      const answer=document.createElement('p');answer.textContent='答案：'+String.fromCharCode(65+Number(q.answer||0))+'｜'+(q.explanation||'');details.append(options,answer);bankCard.append(details);
    });
    const addButton=document.createElement('button');addButton.type='button';addButton.className='btn alt';addButton.textContent='將這批題目加入我的練習題庫';
    addButton.addEventListener('click',()=>{
      const valid=bank.filter(q=>typeof q.question==='string'&&Array.isArray(q.choices)&&q.choices.length===4&&Number.isInteger(Number(q.answer))&&Number(q.answer)>=0&&Number(q.answer)<4);
      valid.forEach(q=>questions.push({question:q.question,choices:q.choices,answer:Number(q.answer),explain:q.explanation||'',unit:q.topic||'老師筆記仿考題',createdAt:Date.now(),source:'teacher-notes-ai'}));
      try{localStorage.setItem('bm-study-question-bank',JSON.stringify(questions));}catch(e){}
      renderQuestions();teacherStatus.textContent='已將 '+valid.length+' 題加入工作台練習題庫。請仍以課本與老師課堂說明核對內容。';
      addButton.disabled=true;addButton.textContent='已加入題庫';
    });
    bankCard.append(addButton);teacherResult.append(bankCard);
  }
  if(teacherAnalyze)teacherAnalyze.addEventListener('click',async()=>{
    const endpointValue=aiEndpoint&&aiEndpoint.value.trim()?aiEndpoint.value.trim():(localStorage.getItem('biology-master-gemini-worker-url')||'');
    const noteText=cleanText(source.value||note.value);
    if(!endpointValue){teacherStatus.textContent='尚未設定 Gemini Worker 網址。請先在 AI 解題服務連線設定中填入 Worker HTTPS 網址。';return;}
    if(noteText.length<80){teacherStatus.textContent='筆記內容太少。請先匯入老師的講義或課堂筆記，再確認辨識文字。';return;}
    if(noteText.length>42000){teacherStatus.textContent='筆記超過單次分析上限 42,000 字元。請分成幾個單元或檔案分析。';return;}
    teacherAnalyze.disabled=true;teacherAnalyze.textContent='正在分析老師筆記…';teacherStatus.textContent='正在比對重複概念、比較架構、流程與易錯點。';teacherResult.replaceChildren();
    try{
      const response=await fetch(endpointValue,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({task:'teacher-notes-analysis',notes:noteText,unit:qUnit?qUnit.value:'高中生物',subject:'生物'})});
      const payload=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(payload.error||('HTTP '+response.status));
      const data=parseModelJson(payload.answer||payload.output_text||'');
      renderTeacherAnalysis(data);teacherStatus.textContent='分析完成。考點排序是依筆記內容推估，不代表老師一定會考；請以課堂公告與老師說明為準。';
      try{localStorage.setItem('bm-teacher-note-analysis',JSON.stringify({data:data,createdAt:Date.now()}));}catch(e){}
    }catch(error){teacherStatus.textContent='分析失敗：'+error.message+'。請確認 Worker 已更新並已設定 Gemini API。';}
    finally{teacherAnalyze.disabled=false;teacherAnalyze.textContent='重新分析老師筆記';}
  });
  try{const saved=JSON.parse(localStorage.getItem('bm-teacher-note-analysis')||'null');if(saved&&saved.data){renderTeacherAnalysis(saved.data);teacherStatus.textContent='已載入上次分析結果；若筆記有更新，請重新分析。';}}catch(e){}
  $('#bmAiSaveEndpoint')?.addEventListener('click', () => {
    const value = aiEndpoint.value.trim();
    if (value && !/^https:\/\//i.test(value)) { aiStatus.textContent = '請填入 HTTPS Worker API 網址。'; return; }
    localStorage.setItem('bm-ai-solver-endpoint', value);
    localStorage.setItem('biology-master-gemini-worker-url', value);
    aiStatus.textContent = value ? '已儲存 API 連線網址。' : '已清除 API 連線網址。';
  });
  $('#bmAiSolve')?.addEventListener('click', async () => {
    const endpoint = aiEndpoint.value.trim();
    const question = aiQuestion.value.trim();
    const imageFile = aiImage.files?.[0];
    if (!endpoint) { aiStatus.textContent = '尚未設定 AI Worker 網址。請先完成下方連線設定。'; return; }
    if (!question && !imageFile) { aiStatus.textContent = '請輸入題目或上傳題目照片。'; return; }
    const button = $('#bmAiSolve'); button.disabled = true; button.textContent = '正在分析題目…';
    aiStatus.textContent = '正在整理題目條件並產生解題步驟。';
    aiAnswer.textContent = '';
    try {
      let image = null;
      if (imageFile) image = await new Promise((resolve,reject) => {
        const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(imageFile);
      });
      const response = await fetch(endpoint, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({question, image, unit:aiUnit.value, subject:$('#bmAiSubject')?.value || '生物', mode:aiMode.value, language:'zh-TW', level:'advanced-high-school'})
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || ('HTTP ' + response.status));
      const answer = data.answer || data.output_text || data.result;
      if (!answer) throw new Error('AI 服務沒有回傳可顯示的解答。');
      aiAnswer.textContent = answer;
      aiStatus.textContent = '解題完成。請核對題目條件、單位及計算過程。';
    } catch (error) {
      aiStatus.textContent = '解題失敗：' + error.message + '。請檢查 Worker 網址、部署狀態及 API 額度。';
    } finally { button.disabled = false; button.textContent = '開始解題'; }
  });
  $('#bmAiCopy')?.addEventListener('click', async () => {
    const value = aiAnswer.textContent.trim();
    if (!value || value === '解題結果會顯示在這裡。') { aiStatus.textContent = '目前沒有可複製的解答。'; return; }
    try { await navigator.clipboard.writeText(value); aiStatus.textContent = '解答已複製。'; }
    catch { aiStatus.textContent = '瀏覽器未允許剪貼簿存取，請長按解答文字自行複製。'; }
  });
  $('#bmAiClear')?.addEventListener('click', () => { aiQuestion.value=''; aiImage.value=''; aiAnswer.textContent=''; aiStatus.textContent='已清除本次題目。'; });

  renderQuestions();
})();