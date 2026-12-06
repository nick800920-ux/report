// Usage: PLAYWRIGHT_MODULE=/path/to/playwright node scripts/test_opic_speech.cjs URL
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.clock.setFixedTime(new Date('2026-12-03T01:00:00Z'));
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(() => {
      window.spoken = [];
      window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
      Object.defineProperty(window, 'speechSynthesis', { value: {
        getVoices: () => [{ lang: 'en-US', name: 'Microsoft David', voiceURI: 'male' }, { lang: 'en-US', name: 'Microsoft Zira', voiceURI: 'female' }],
        addEventListener: () => {}, cancel: () => {},
        speak: u => { window.spoken.push(u); u.onstart?.(); }
      }});
    });
    await page.goto(process.argv[2] || 'http://127.0.0.1:8766/opic.html');
    if (await page.locator('#speech-voice').count()) throw Error('Voice selector remains');
    if (await page.locator('#speech-rate').inputValue() !== '1') throw Error('Default speed must be 1');
    if (!await page.locator('#opic-conversation').isVisible()) throw Error('Today conversation missing');
    if ((await page.locator('#opic-life-answer').innerText()).split('\n').length !== 10) throw Error('Conversation lines');
    await page.click('[data-read="opic-life-answer"]');
    if (await page.evaluate(() => spoken.at(-1).rate) !== 1) throw Error('Default playback rate must be 1');
    if (!await page.evaluate(() => spoken.at(-1).voice.voiceURI === 'male' && !spoken.at(-1).text.includes(':'))) throw Error('First speaker');
    await page.evaluate(() => { for(let i=0;i<100;i++){ const u=spoken.at(-1);u.onend();if(u===spoken.at(-1))break; } });
    if (!await page.evaluate(() => spoken.some(u => u.voice?.voiceURI === 'female'))) throw Error('Second speaker missing');
    if (await page.locator('#opic-links').count()) throw Error('Article section remains');
    if (!await page.locator('#opic-strategy').isVisible()) throw Error('Strategy missing');
    await page.click('[data-read="opic-answer"]');
    if (!await page.evaluate(() => spoken.at(-1).voice == null)) throw Error('Answer must use default voice');
    if (!await page.evaluate(() => spoken.length > 0)) throw Error('No speech');
    await page.selectOption('#speech-rate', '0.7');
    await page.click('[data-read="opic-questions"]');
    if (await page.evaluate(() => spoken.at(-1).rate) !== 0.7) throw Error('Rate');
    await page.click('#opic-prev');
    if (!await page.locator('#opic-strategy').isVisible()) throw Error('Strategy missing on historical date');
    if (!(await page.locator('#speech-status').innerText()).includes('선택한 날짜')) throw Error('Date stop');
    await page.click('[data-read="opic-answer"]');
    if (!await page.evaluate(() => document.getElementById('opic-answer').textContent.includes(spoken.at(-1).text))) throw Error('Wrong date text');
    if (await page.locator('#opic-conversation').isVisible() || await page.locator('[data-read="opic-life-answer"]').isVisible()) throw Error('Old conversation restored');
    await page.click('[data-read="opic-answer"]');
    await page.evaluate(() => { for(let i=0;i<100;i++){const u=spoken.at(-1);u.onend();if(u===spoken.at(-1))break;} });
    if (!(await page.locator('#speech-status').innerText()).includes('마쳤습니다')) throw Error('Completion');
    await page.click('#speech-stop');
    await page.click('#opic-today');
    if (!await page.locator('#opic-conversation').isVisible()) throw Error('Today restore failed');
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw Error('Mobile overflow');
    if (errors.length) throw Error(errors.join());
    const unsupported = await browser.newPage();
    await unsupported.addInitScript(() => { delete window.speechSynthesis; delete window.SpeechSynthesisUtterance; });
    await unsupported.goto(process.argv[2] || 'http://127.0.0.1:8766/opic.html');
    if (!(await unsupported.locator('#speech-status').innerText()).includes('지원하지')) throw Error('Unsupported fallback');
    console.log('PASS: playback requests, speed, historical text, stop, completion, mobile layout, unsupported fallback; actual sound requires device testing.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
