(() => {
  'use strict';
  const bar = document.querySelector('.daybar');
  if (!bar) return;
  const panel = document.createElement('section');
  panel.className = 'card speech-panel';
  panel.setAttribute('aria-label', '영어 음성 듣기');
  panel.innerHTML = `<h2>🔊 영어 음성 듣기</h2>
    <div class="speech-options"><label>속도 <select id="speech-rate"><option value="0.7">0.7배 · 천천히</option><option value="0.85">0.85배 · 연습용</option><option value="1" selected>1배 · 보통</option><option value="1.2">1.2배 · 빠르게</option></select></label>
    <span>기본 영어 음성</span></div>
    <div class="speech-actions"><button type="button" data-read="opic-questions">▶ 질문 듣기</button><button type="button" data-read="opic-answer">▶ 답변 듣기</button><button type="button" data-read="opic-life-answer">▶ 회화 듣기</button><button type="button" id="speech-stop">■ 정지</button></div>
    <p id="speech-status" role="status" aria-live="polite">듣고 싶은 항목을 누르세요. 현재 선택한 날짜의 내용을 읽습니다.</p>
    <p class="note">기기의 기본 영어 음성만 사용합니다. 음성이 안 나오면 Chrome 또는 Safari에서 열고 미디어 음량과 영어 음성 설정을 확인해 주세요. 속도를 바꾸면 정지되므로 다시 듣기를 누르세요.</p>`;
  bar.after(panel);
  const style = document.createElement('style');
  style.textContent = '.speech-options,.speech-actions{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}.speech-options label{display:flex;align-items:center;gap:8px;max-width:100%}.speech-panel select{font:inherit;min-height:44px;max-width:100%;min-width:0;border:1px solid #cbdcda;border-radius:8px;padding:6px;background:white}.speech-actions button{min-height:44px;border:0;border-radius:9px;padding:10px 14px;background:#087d79;color:white;cursor:pointer}.speech-actions button:disabled{opacity:.5;cursor:not-allowed}.speech-actions button[aria-pressed="true"]{background:#102b44;outline:3px solid #9fe1dc}#speech-stop{background:#526575}#speech-status{font-size:14px;color:#456575}@media(max-width:480px){.speech-options label{width:100%}.speech-options select{flex:1}.speech-actions button{flex:1 1 40%}}';
  document.head.append(style);
  const status = document.getElementById('speech-status');
  const rate = document.getElementById('speech-rate');
  const buttons = [...panel.querySelectorAll('[data-read]')];
  const conversationButton = panel.querySelector('[data-read="opic-life-answer"]');
  const syncConversation = () => { conversationButton.hidden = !document.getElementById('opic-conversation') || document.getElementById('opic-conversation').hidden; };
  syncConversation();
  document.addEventListener('opic:render', syncConversation);
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
    status.textContent = '이 브라우저는 음성을 지원하지 않습니다. Chrome 또는 Safari에서 열어 주세요.';
    panel.querySelectorAll('button,select').forEach(el => { el.disabled = true; });
    return;
  }
  const synth = window.speechSynthesis;
  let generation = 0, utterance = null;
  function stop(message = '정지했습니다. 듣기를 누르면 처음부터 재생합니다.') {
    generation++;
    synth.cancel();
    utterance = null;
    buttons.forEach(b => b.setAttribute('aria-pressed', 'false'));
    status.textContent = message;
  }
  function play(button) {
    stop();
    const target = document.getElementById(button.dataset.read);
    const text = (target?.innerText || target?.textContent || '').trim();
    if (!text || target.closest('[hidden]')) { status.textContent = '읽을 내용이 없습니다.'; return; }
    // Short utterances avoid long-paragraph cutoffs on mobile speech engines.
    const chunks = text.split(/\n+/).flatMap(line => line.match(/[^.!?]+[.!?]+["'”’]?|[^.!?]+$/g) || []).map(s => s.trim()).filter(Boolean);
    const token = generation;
    button.setAttribute('aria-pressed', 'true');
    let index = 0;
    function next() {
      if (token !== generation) return;
      if (index >= chunks.length) { stop('재생을 마쳤습니다. 다시 듣기를 누르면 반복할 수 있어요.'); return; }
      utterance = new SpeechSynthesisUtterance(chunks[index++]);
      utterance.lang = 'en-US'; // Leave voice unset: use the device's default English voice.
      utterance.rate = Number(rate.value);
      utterance.onstart = () => { if (token === generation) status.textContent = `${button.textContent.replace('▶ ', '')} 재생 중 · ${index}/${chunks.length}`; };
      utterance.onend = next;
      utterance.onerror = event => {
        if (token !== generation) return;
        stop(event.error === 'not-allowed' ? '재생이 차단됐습니다. 외부 브라우저에서 듣기 버튼을 다시 눌러 주세요.' : '음성을 재생하지 못했습니다. 영어 음성 설정과 네트워크를 확인한 뒤 다시 눌러 주세요.');
      };
      synth.speak(utterance);
    }
    next();
  }
  buttons.forEach(button => button.addEventListener('click', () => play(button)));
  document.getElementById('speech-stop').addEventListener('click', () => stop());
  rate.addEventListener('change', () => stop('속도를 바꿨습니다. 듣기를 다시 눌러 주세요.'));
  bar.addEventListener('click', event => { if (event.target.closest('button')) stop('선택한 날짜의 내용을 들을 수 있어요.'); });
  window.addEventListener('pagehide', () => stop());
})();
