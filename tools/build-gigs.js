// js/gigs-data.js から gigs.html / index.html の公演リストを静的HTMLとして書き出す。
//
// 使い方:  node tools/build-gigs.js
//
// 各ページの <ul> 内にあるマーカー
//   <!-- build:NAME --> ... <!-- /build:NAME -->
// の中身を置き換える。マーカー自体は残るので何度でも実行できる。
//
// 出力は「ビルドした日」での upcoming / past 振り分け。
// 実際の振り分けは各ページのインラインJSが今日の日付で直すので、
// ビルドが古くても表示はずれない。

const fs = require('fs');

// ── データ読み込み ───────────────────────────────
const src = fs.readFileSync('js/gigs-data.js', 'utf8');
const GIGS = new Function(src + '\nreturn GIGS;')();

// 降順チェック（データ側の並びミスをここで弾く）
for (let i = 1; i < GIGS.length; i++) {
  if (GIGS[i - 1].date < GIGS[i].date) {
    console.error(`エラー: gigs-data.js が降順になっていません (${GIGS[i - 1].date} が ${GIGS[i].date} より前)`);
    process.exit(1);
  }
}

const esc = s => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;')
  .replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const today = new Date();
today.setHours(0, 0, 0, 0);
const isFuture = g => {
  const d = new Date(g.date);
  d.setHours(0, 0, 0, 0);
  return d >= today;
};

// ── 1行分のマークアップ ──────────────────────────
function row(gig, withDetails) {
  const tba = gig.isTBA ? ' gig-tba' : '';
  const hasDetails = withDetails && (gig.time || (gig.artists && gig.artists.length > 0));
  // 開閉ボタンは「+」だけ。CSSで .gig-body 全体を押せるようにしている
  const date = `<span class="gig-date">${esc(gig.date.replace(/-/g, '.'))}</span>`;
  const side = hasDetails
    ? `<div class="gig-side">${date}<button class="gig-toggle" aria-expanded="false" aria-label="${esc(gig.event)} details"></button></div>`
    : date;
  let html =
    `      <li class="gig-item no-flyer anim-slide" data-date="${esc(gig.date)}">\n` +
    `        <div class="gig-body">\n` +
    `          <div class="gig-info">\n` +
    `            <span class="gig-event${tba}">${esc(gig.event)}</span>\n` +
    `            <span class="gig-venue">${esc(gig.venue)}</span>\n` +
    `          </div>\n` +
    `          ${side}\n` +
    `        </div>\n`;

  if (hasDetails) {
    let inner = '';
    if (gig.time) inner += `<div class="gig-time">${esc(gig.time)}</div>`;
    if (gig.artists) {
      gig.artists.forEach(a => {
        inner += `<div class="gig-co-artists"><span class="gig-co-label">${esc(a.role)}</span>${esc(a.names)}</div>`;
      });
    }
    html +=
      `        <div class="gig-details"><div class="gig-details-inner">${inner}</div></div>\n`;
  }

  return html + `      </li>\n`;
}

function placeholder(msg) {
  return `      <li class="gig-item no-flyer anim-slide">\n` +
         `        <div class="gig-body"><div class="gig-info"><span class="gig-event no-events">${esc(msg)}</span></div></div>\n` +
         `      </li>\n`;
}

function linkRow(href, label) {
  return `      <li class="gig-item no-flyer anim-slide">\n` +
         `        <div class="gig-body"><div class="gig-info"><span class="gig-event"><a href="${href}">${esc(label)}</a></span></div></div>\n` +
         `      </li>\n`;
}

// ── 振り分け ────────────────────────────────────
const upcomingCaress = [], upcomingSand = [], upcoming = [], past = [];
GIGS.forEach(g => {
  if (!isFuture(g)) { past.push(g); return; }
  if (g.isCaress) upcomingCaress.push(g);
  else if (g.isSand) upcomingSand.push(g);
  else upcoming.push(g);
});

// ── ブロック生成 ────────────────────────────────
const blocks = {
  'gigs.html': {
    'upcoming-list': GIGS.filter(isFuture).length
      ? GIGS.filter(isFuture).map(g => row(g, true)).join('')
      : placeholder('— no upcoming events'),
    'past-list': GIGS.filter(g => !isFuture(g)).map(g => row(g, true)).join('')
  },
  'index.html': {
    'home-caress-list':
      (upcomingCaress.length ? upcomingCaress.map(g => row(g, false)).join('') : placeholder('— no upcoming events')) +
      linkRow('caress.html', '→ caress'),
    'home-sand-list':
      (upcomingSand.length ? upcomingSand.map(g => row(g, false)).join('') : placeholder('— no upcoming events')) +
      linkRow('sand.html', '→ sand'),
    'home-upcoming-list':
      (upcoming.length ? upcoming.map(g => row(g, false)).join('') : placeholder('— no upcoming events')),
    'home-recent-list':
      past.slice(0, 3).map(g => row(g, false)).join('') +
      (past.length ? linkRow('gigs.html', '→ all gigs') : '')
  }
};

// ── 埋め込み ────────────────────────────────────
let touched = 0;
for (const [page, named] of Object.entries(blocks)) {
  let s = fs.readFileSync(page, 'utf8');
  const EOL = s.includes('\r\n') ? '\r\n' : '\n';

  for (const [name, body] of Object.entries(named)) {
    const re = new RegExp(
      `([ \\t]*<!-- build:${name} -->)[\\s\\S]*?([ \\t]*<!-- /build:${name} -->)`
    );
    if (!re.test(s)) {
      console.error(`エラー: ${page} に <!-- build:${name} --> マーカーがありません`);
      process.exit(1);
    }
    const out = body.replace(/\n/g, EOL);
    s = s.replace(re, (m, open, close) => open + EOL + out + close.replace(/^\s*/, '      '));
  }

  fs.writeFileSync(page, s);
  touched++;
  console.log(`${page}: 書き出し完了`);
}

console.log(`\n公演 ${GIGS.length} 件 / upcoming ${GIGS.filter(isFuture).length} 件 / past ${past.length} 件`);
console.log(`${touched} ファイル更新`);
