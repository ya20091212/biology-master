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
  const questionList = $('#bmStudyQuestionList');
  const notePreview = $('#bmStudyNotePreview');
  const exportArea = $('#bmStudyPrintArea');
  const questions = [];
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
      setStatus('完成匯入 ' + chosen.length + ' 個檔案。請檢查文字是否完整，再整理成筆記。');
    } catch (error) {
      setStatus('匯入失敗：' + error.message);
    }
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
    questions.push({ question:qText.value.trim(), choices, answer, explain:qExplain.value.trim() });
    qText.value=''; qChoices.value=''; qExplain.value='';
    renderQuestions(); setStatus('已加入題目。答案頁會獨立列印，方便在 Goodnotes 作答。');
  });

  note.addEventListener('input', () => {
    notePreview.innerHTML = '<h1>' + escapeHtml(title.value.trim() || '複習筆記') + '</h1>' +
      '<p class="bm-study-meta">Biology Master Study Desk · 個人編修筆記</p>' +
      note.value.split(/\n{2,}/).map(p => '<p>' + escapeHtml(p).replace(/\n/g, '<br>') + '</p>').join('');
  });
  title.addEventListener('input', () => {
    const first = notePreview.querySelector('h1');
    if (first) first.textContent = title.value.trim() || '複習筆記';
  });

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
  renderQuestions();
})();