// Canvas painter: title (with the how-to-play panel), play, paused and game over.
// Logical size is 1280x720; the page scales the canvas to the window.
export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

const W = 1280;
const H = 720;
const CREAM = '#fff8e7';
const INK = '#263238';
const GREEN = '#1b5e20';
const ORANGE = '#e65100';
const GOLD = '#ffb300';
const RED = '#c62828';
const CARD = '#ffffff';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(test).width > maxWidth && line !== '') {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line !== '') lines.push(line);
  return lines;
}

export function createRenderer(canvas) {
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const rects = { start: null, hint: null, again: null };

  function button(x, y, w, h, label, fill) {
    ctx.fillStyle = fill;
    roundRect(ctx, x, y, w, h, 12);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + w / 2, y + h / 2 + 1);
    return { x, y, w, h };
  }

  function drawTitle(state, best) {
    ctx.fillStyle = CREAM;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = GREEN;
    ctx.fillRect(0, 0, W, 92);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 40px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SAMBUNG KATA', W / 2, 48);
    ctx.fillStyle = INK;
    ctx.font = 'bold 30px system-ui, sans-serif';
    ctx.fillText('🧺  Pasar Kata  🧺', W / 2, 132);
    ctx.font = '22px system-ui, sans-serif';
    ctx.fillStyle = '#546e7a';
    ctx.fillText('Rantai kata Bahasa Indonesia — secepat dan sepanjang yang kamu bisa!', W / 2, 168);

    // How-to-play panel.
    ctx.fillStyle = CARD;
    roundRect(ctx, 140, 196, 1000, 330, 16);
    ctx.fill();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = GREEN;
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('CARA MAIN', 170, 232);
    const rules = [
      '1. Kata awal: PASAR. Kata berikutnya harus diawali huruf terakhir kata sebelumnya.',
      '2. Ketik katamu lalu tekan Enter. Kata harus ada di daftar kata kami.',
      '3. Makin panjang kata dan makin panjang rantaimu, makin besar poinmu (kombo x2, x3, x4, x5).',
      '4. Kata dengan huruf langka (F J K Q V W X Z) dapat bonus +25 poin.',
      '5. Kata salah = −5 detik dan kombo putus. Waktu 90 detik — rantai terpanjang menang!',
    ];
    ctx.fillStyle = INK;
    ctx.font = '22px system-ui, sans-serif';
    rules.forEach((rule, i) => {
      ctx.fillText(rule, 170, 272 + i * 34);
    });
    ctx.fillStyle = ORANGE;
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Kontrol: ketik huruf • Enter = kirim • Backspace = hapus', W / 2, 472);
    ctx.fillText('Esc = jeda • tombol Petunjuk (−3 dtk)', W / 2, 504);

    rects.start = button(440, 552, 400, 64, '▶  MULAI MAIN', ORANGE);
    ctx.fillStyle = '#546e7a';
    ctx.font = '20px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(best > 0 ? `Skor terbaik: ${best}` : 'Belum ada skor — jadilah yang pertama!', W / 2, 652);
  }

  function drawPlay(state) {
    ctx.fillStyle = CREAM;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = GREEN;
    ctx.fillRect(0, 0, W, 84);
    // Timer bar.
    const frac = Math.max(0, state.timeLeft / 90);
    ctx.fillStyle = '#c8e6c9';
    roundRect(ctx, 24, 22, 300, 40, 8);
    ctx.fill();
    ctx.fillStyle = frac < 0.25 ? RED : GOLD;
    if (frac > 0) {
      roundRect(ctx, 24, 22, 300 * frac, 40, 8);
      ctx.fill();
    }
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${Math.ceil(state.timeLeft)} dtk`, 174, 43);
    // Score + combo.
    ctx.textAlign = 'right';
    ctx.font = 'bold 30px system-ui, sans-serif';
    ctx.fillText(`Skor: ${state.score}`, 1256, 34);
    ctx.font = 'bold 22px system-ui, sans-serif';
    ctx.fillStyle = state.combo >= 2 ? GOLD : '#c8e6c9';
    ctx.fillText(state.combo >= 2 ? `Kombo x${Math.min(state.combo, 5)}  🔥 ${state.combo} beruntun` : 'Kombo: —', 1256, 64);

    // Chain chips: last up to 5 words.
    const chain = state.chain.slice(-5);
    ctx.textAlign = 'left';
    ctx.font = 'bold 24px system-ui, sans-serif';
    ctx.fillStyle = INK;
    ctx.fillText('Rantai:', 24, 132);
    let cx = 130;
    chain.forEach((word, i) => {
      const last = i === chain.length - 1;
      ctx.font = 'bold 24px system-ui, sans-serif';
      const w = ctx.measureText(word.toUpperCase()).width + 28;
      ctx.fillStyle = last ? ORANGE : '#eceff1';
      roundRect(ctx, cx, 108, w, 48, 10);
      ctx.fill();
      ctx.fillStyle = last ? '#ffffff' : INK;
      ctx.textAlign = 'center';
      ctx.fillText(word.toUpperCase(), cx + w / 2, 133);
      ctx.textAlign = 'left';
      if (i < chain.length - 1) {
        ctx.fillStyle = ORANGE;
        ctx.font = 'bold 26px system-ui, sans-serif';
        ctx.fillText('→', cx + w + 4, 133);
      }
      cx += w + 30;
    });

    // Required letter.
    const letter = state.chain[state.chain.length - 1].slice(-1).toUpperCase();
    ctx.fillStyle = CARD;
    roundRect(ctx, 440, 190, 400, 150, 16);
    ctx.fill();
    ctx.strokeStyle = GREEN;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#546e7a';
    ctx.font = '22px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('KATA BERIKUT DIAWALI HURUF', 640, 222);
    ctx.fillStyle = GREEN;
    ctx.font = 'bold 84px system-ui, sans-serif';
    ctx.fillText(letter, 640, 292);

    // Input box.
    ctx.fillStyle = CARD;
    roundRect(ctx, 290, 372, 700, 76, 12);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = state.typed === '' ? '#90a4ae' : INK;
    ctx.font = 'bold 40px system-ui, sans-serif';
    ctx.fillText(state.typed === '' ? 'ketik katamu…' : state.typed.toUpperCase(), 640, 411);

    // Feedback.
    ctx.font = '24px system-ui, sans-serif';
    ctx.fillStyle = state.feedbackGood ? GREEN : RED;
    const lines = wrapText(ctx, state.feedback, 1000);
    lines.forEach((line, i) => ctx.fillText(line, 640, 490 + i * 30));
    if (state.hint !== '') {
      ctx.fillStyle = '#6a1b9a';
      ctx.font = '22px system-ui, sans-serif';
      ctx.fillText(state.hint, 640, 490 + lines.length * 30);
    }

    rects.hint = button(490, 580, 300, 56, '💡 Petunjuk (−3 dtk)', '#6a1b9a');
    ctx.fillStyle = '#546e7a';
    ctx.font = '20px system-ui, sans-serif';
    ctx.fillText('Enter = kirim • Esc = jeda • kata sudah dipakai tidak boleh diulang', 640, 668);
  }

  function drawPaused() {
    ctx.fillStyle = 'rgba(38, 50, 56, 0.72)';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 56px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⏸  JEDA', W / 2, 330);
    ctx.font = '26px system-ui, sans-serif';
    ctx.fillText('Tekan Esc atau klik untuk lanjut main', W / 2, 400);
  }

  function drawOver(state, best) {
    ctx.fillStyle = CREAM;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = ORANGE;
    ctx.fillRect(0, 0, W, 92);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 40px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⏰  WAKTU HABIS!', W / 2, 48);
    const longest = state.chain.reduce((a, b) => (b.length > a.length ? b : a), '');
    const stats = [
      ['Skor akhir', String(state.score)],
      ['Skor terbaik', String(Math.max(best, state.score))],
      ['Kata dalam rantai', String(state.chain.length)],
      ['Kata terpanjang', `${longest.toUpperCase()} (${longest.length} huruf)`],
      ['Kombo terbaik', `x${Math.min(state.bestCombo, 5)} (${state.bestCombo} beruntun)`],
    ];
    ctx.fillStyle = CARD;
    roundRect(ctx, 340, 130, 600, 320, 16);
    ctx.fill();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3;
    ctx.stroke();
    stats.forEach(([label, value], i) => {
      const y = 180 + i * 58;
      ctx.fillStyle = '#546e7a';
      ctx.font = '24px system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(label, 380, y);
      ctx.fillStyle = INK;
      ctx.font = 'bold 26px system-ui, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(value, 900, y);
    });
    rects.again = button(440, 492, 400, 64, '↻  MAIN LAGI', ORANGE);
    ctx.fillStyle = '#546e7a';
    ctx.font = '20px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Tekan Enter atau klik tombol untuk main lagi', W / 2, 592);
  }

  function draw(state, screen, best) {
    ctx.textBaseline = 'middle';
    if (screen === SCREEN_TITLE) drawTitle(state, best);
    else if (screen === SCREEN_PAUSED) {
      drawPlay(state);
      drawPaused();
    } else if (screen === SCREEN_OVER) drawOver(state, best);
    else drawPlay(state);
  }

  /** Which button, if any, is at canvas point (x, y) on `screen`. */
  function buttonAt(screen, x, y) {
    const hit = (r) => r !== null && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
    if (screen === SCREEN_TITLE && hit(rects.start)) return 'start';
    if (screen === SCREEN_PLAY && hit(rects.hint)) return 'hint';
    if (screen === SCREEN_OVER && hit(rects.again)) return 'again';
    return null;
  }

  return { draw, buttonAt };
}
