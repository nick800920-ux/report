(() => {
  const box = document.getElementById('admissions-items');
  if (!box) return;
  const status = document.getElementById('admissions-updated');
  const node = (tag, text, className) => { const el = document.createElement(tag); el.textContent = text; if (className) el.className = className; return el; };
  fetch('data/admissions.json?v=' + Date.now(), {cache: 'no-store'}).then(r => {
    if (!r.ok) throw Error(r.status); return r.json();
  }).then(data => {
    const checked = new Date(data.checked_at);
    const age = Date.now() - checked.getTime();
    status.textContent = '자료 확인: ' + new Intl.DateTimeFormat('ko-KR', {timeZone:'Asia/Seoul',dateStyle:'medium',timeStyle:'short'}).format(checked) + (age > 36*3600000 ? ' · 확인일이 지난 자료입니다' : '') + ' · 새 발표일과 다를 수 있습니다.';
    document.getElementById('admissions-note').textContent = data.review_note;
    document.getElementById('admissions-target').textContent = data.target;
    box.replaceChildren();
    for (const item of data.items || []) {
      const card = node('article', '', 'card');
      card.append(node('strong', item.status), node('h3', item.title), node('p', '발표: ' + item.published + ' · 적용: ' + item.applies, 'source'), node('p', item.summary), node('h4', '우리 집 대처 방법 · 학습 제안'));
      const list = document.createElement('ul');
      for (const action of item.actions || []) list.append(node('li', action));
      card.append(list);
      try { const url = new URL(item.url); if (url.protocol === 'https:') { const a = node('a', item.source + ' ↗'); a.href=url.href; a.target='_blank'; a.rel='noopener noreferrer'; card.append(a); } } catch {}
      box.append(card);
    }
    if (!box.children.length) box.append(node('p', '확인된 새 자료가 없습니다. 공식 안내를 확인하세요.'));
  }).catch(() => { status.textContent = '입시 자료를 불러오지 못했습니다. 아래 공식 사이트에서 확인해 주세요.'; });
})();
