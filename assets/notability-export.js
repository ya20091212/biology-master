/* Notability-friendly study export for Biology Master.
 * iPad Safari: print the current chapter to PDF, then use the iOS share sheet
 * to open/save the PDF in Notability. The website does not write into Notability.
 */
(() => {
  const button = document.querySelector('#bmNotabilityExport');
  if (!button) return;

  button.addEventListener('click', () => {
    const reader = document.querySelector('#reader');
    if (!reader || !reader.textContent.trim()) {
      window.alert('請先開啟一個課程單元，再匯出筆記。');
      return;
    }

    const title = reader.querySelector('h2')?.textContent?.trim() || 'Biology Master 課程筆記';
    document.title = title + '｜Biology Master';
    document.body.classList.add('bm-print-notes');
    const restore = () => {
      document.body.classList.remove('bm-print-notes');
      document.title = 'Biology Master｜完整高中生物課程';
      window.removeEventListener('afterprint', restore);
    };
    window.addEventListener('afterprint', restore);
    window.print();
    // iOS Safari may not consistently fire afterprint; provide a safe fallback.
    window.setTimeout(restore, 1500);
  });
})();
