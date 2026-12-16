(() => {
  const style = document.createElement('style');
  style.textContent = '.trip-tools{display:flex;gap:8px;flex-wrap:wrap;padding:12px 0;align-items:center}.trip-tools p{width:100%;margin:0;font-size:12px}.trip-tools button:first-child{background:#173e35;color:white}#trip-editor{width:min(520px,calc(100% - 24px));max-height:90vh;overflow:auto;border:0;border-radius:16px;padding:22px}#trip-editor::backdrop{background:#0008}#trip-editor label{display:block;margin:12px 0}#trip-editor input,#trip-editor textarea{display:block;width:100%;font:inherit;padding:10px;border:1px solid #ccd6cd;border-radius:8px}#trip-editor .actions{display:flex;gap:8px;flex-wrap:wrap}@media print{.trip-tools,#trip-editor{display:none}}';
  document.head.append(style);
  const bar = document.createElement('div');
  bar.className = 'trip-tools';
  bar.innerHTML = '<button id="trip-save" type="button">💾 저장</button><button id="trip-reset" type="button">↺ 초기화</button><p id="trip-save-status" role="status">변경 내용은 이 기기의 브라우저에 저장됩니다. 홈페이지 원본·다른 기기에는 반영되지 않습니다.</p>';
  document.querySelector('main').prepend(bar);
  const costButton = document.createElement('button');
  costButton.type = 'button'; costButton.textContent = '💰 금액 보기';
  costButton.onclick = () => go(5);
  bar.insertBefore(costButton, bar.querySelector('p'));
  const originalRender = window.render;
  window.render = function () {
    originalRender();
    if (tab !== 0 && tab !== 1) return;
    const box = document.createElement('section');
    box.className = 'card'; box.id = 'visible-costs';
    if (tab === 0) {
      const totals = {};
      (state.expenses || []).forEach(e => { totals[e[3]] = (totals[e[3]] || 0) + Number(e[2] || 0); });
      box.innerHTML = '<h2>숙소·예약 비용</h2>' + (state.hotels || []).map(h => '<p><b>' + esc(h[0]) + ' · ' + esc(h[1]) + '</b><br>' + money(h[3]) + ' ' + esc(h[4]) + ' · ' + esc(h[2]) + ' 숙박 전체 금액</p>').join('') + '<hr><strong>기록된 전체 경비 · 통화별 합계</strong><p>' + Object.entries(totals).map(([currency, amount]) => money(amount) + ' ' + esc(currency)).join(' / ') + '</p><small>숙박·교통·입장권·투어 및 직접 입력한 지출 포함. 항공료 포함 · 미입력 비용 제외, 확정 대기 항목도 포함됩니다.</small><p><button type="button" onclick="go(5)">비용 상세 보기 →</button></p>';
    } else {
      const hotel = (state.hotels || []).find(h => h[1] === state.days[day].hotel);
      if (!hotel) return;
      box.innerHTML = '<strong>숙박비 · ' + esc(hotel[1]) + '</strong><p class="big">' + money(hotel[3]) + ' ' + esc(hotel[4]) + '</p><small>' + esc(hotel[2]) + ' 숙박 전체 금액입니다. 1박 요금이 아닙니다.</small>';
    }
    document.getElementById('view').prepend(box);
  };
  if (new URLSearchParams(location.search).get('tab') === 'costs') tab = 5;
  render();
  const dialog = document.createElement('dialog');
  dialog.id = 'trip-editor';
  dialog.innerHTML = '<form id="trip-edit-form"><h2>일정 수정</h2><label>시간<input name="time" placeholder="예: 09:30 또는 도착" required></label><label>장소<input name="place" required></label><label>설명<textarea name="description" rows="3"></textarea></label><div class="actions"><button type="submit">수정 내용 저장</button><button type="button" id="trip-edit-cancel">취소</button></div></form>';
  document.body.append(dialog);
  const form = dialog.querySelector('form');
  let editing = null;
  window.save = function () {
    try {
      localStorage.setItem('italia2027public_20261217', JSON.stringify(state));
      document.getElementById('trip-save-status').textContent = '저장 완료 · ' + new Date().toLocaleTimeString('ko-KR') + ' · 이 브라우저에만 저장됩니다.';
      return true;
    } catch {
      document.getElementById('trip-save-status').textContent = '저장 실패: 브라우저 저장 공간·설정을 확인하세요. 준비물 탭의 데이터 백업으로 보관할 수 있습니다.';
      return false;
    }
  };
  window.edit = function (i) {
    editing = { day, index: i };
    const item = state.days[day].items[i];
    form.elements.time.value = item[0];
    form.elements.place.value = item[1];
    form.elements.description.value = item[2];
    dialog.showModal();
    form.elements.time.focus();
  };
  function commitEdit() {
    if (!form.reportValidity()) return false;
    const time = form.elements.time.value.trim(), place = form.elements.place.value.trim();
    if (!time || !place) return false;
    const item = state.days[editing.day].items[editing.index];
    item[0] = time; item[1] = place; item[2] = form.elements.description.value.trim();
    if (!save()) return false;
    dialog.close(); editing = null; render(); return true;
  }
  form.addEventListener('submit', e => { e.preventDefault(); commitEdit(); });
  document.getElementById('trip-edit-cancel').onclick = () => dialog.close();
  document.getElementById('trip-save').onclick = () => dialog.open ? commitEdit() : save();
  document.getElementById('trip-reset').onclick = () => {
    if (!confirm('일정·예약 상태·직접 입력한 경비·준비물 체크를 모두 12월 17일 업로드 기준으로 초기화할까요? 이 브라우저의 수정 내용이 삭제됩니다. 필요하면 먼저 준비물 탭에서 백업하세요.')) return;
    const previous = state;
    state = structuredClone(base);
    if (!save()) { state = previous; return; }
    dialog.close(); editing = null; day = Math.min(day, state.days.length - 1); render();
    document.getElementById('trip-save-status').textContent = '초기화 완료 · 업로드 기준 일정으로 복원하고 이 브라우저에 저장했습니다.';
  };
})();
