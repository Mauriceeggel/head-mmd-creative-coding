// Common Ground — presentation V03 (final WIP, 2026-12-10), up to date with the V2 prototype.
// Told the way V1 and V02 were: ← → move from one line to the next, the presenter's text is typed by a
// human cursor, bots write their own little texts around it, and some lines are shown by the bots and
// the people: they flood, decay, copy, the sight closes in, the ink runs out, Tab finishes a sentence,
// the presenter leans to the machine or to the human side (colours, typefaces), two people link up,
// and from the sound design slide on, every keystroke clicks.
// Text: a synthesis of process/26-12-10/readme.md.

const URL_CG = 'https://mauriceeggel.github.io/head-mmd-creative-coding/26-10-22-Common-Ground/v2/';

// c: style of the line · d: what the bots and people show · lean: where the presenter leans (-1 machine … 1 human)
// ink: [from, to] the presenter's ink while this line is typed (it stays there while the line is the last one)
// hand: how many letters are typed by hand; there the ink is out, and the autocomplete offers the rest
//       (grey boxes and the red "tab"), which is taken: like the prototype, Tab gives ink back
const SLIDES = [
	[
		{ t: 'Creative Coding 2026 · final WIP', c: 'kick' },
		{ t: 'Common Ground', c: 'title' },
		{ t: 'humans and machines, writing on one shared map', c: 'sub' },
		{ t: 'Francesco Le Touzé & Maurice Eggel · V2', c: 'small' },
	],
	[
		{ t: '1 · what', c: 'kick' },
		{ t: 'What is it?', c: 'q' },
		{ t: 'A shared space in the browser, live.', c: 'a' },
		{ t: 'Most of it is written by machines:', c: 'a' },
		{ t: 'AI personas and a swarm of bots.', c: 'a', d: 'flood' },
		{ t: 'Some of it, by real people. Right now.', c: 'a', d: 'cursors' },
		{ t: 'At first, you can\'t tell which is which.', c: 'a' },
	],
	[
		{ t: '1 · why', c: 'kick' },
		{ t: 'Why?', c: 'q' },
		{ t: 'The Dead Internet Theory:', c: 'a' },
		{ t: 'more and more of the web is bots writing for bots.', c: 'a', d: 'flood' },
		{ t: 'Authenticity is a signal we choose to trust.', c: 'a' },
	],
	[
		{ t: '1 · why', c: 'kick' },
		{ t: 'The pharmakon', c: 'q' },
		{ t: 'In Greek: the remedy and the poison.', c: 'a' },
		{ t: 'Ours is the autocomplete. It helps you…', c: 'a', d: 'tab' },
		{ t: '…and every word it gives pulls you to the machines.', c: 'a', d: 'tab', lean: -.6 },
	],
	[
		{ t: '1 · how · device', c: 'kick' },
		{ t: 'A browser, a keyboard', c: 'q' },
		{ t: 'Everyone on the same map, in real time.', c: 'a', d: 'cursors' },
		{ t: 'It wraps around: off one edge, back on the other.', c: 'a' },
		{ t: 'You only see the middle of your screen.', c: 'a', d: 'fog' },
	],
	[
		{ t: '1 · how · interaction', c: 'kick' },
		{ t: 'Answer to get in', c: 'q' },
		{ t: '"What differentiates humans from robots?"', c: 'a' },
		{ t: 'Your answer is written straight onto the map.', c: 'a' },
		{ t: 'Then click anywhere and type. Drag to move.', c: 'a' },
	],
	[
		{ t: '1 · rule 1', c: 'kick' },
		{ t: 'Human writing kills machine text', c: 'q' },
		{ t: 'Every keystroke shakes the bots around you.', c: 'a', d: 'decay' },
		{ t: 'They glitch, grey out, die letter by letter.', c: 'a', d: 'decay' },
		{ t: 'Then they come back and copy you. Badly.', c: 'a', d: 'copies' },
	],
	[
		{ t: '1 · rule 2', c: 'kick' },
		{ t: 'Writing costs ink', c: 'q' },
		{ t: 'Your cursor is your ink: it empties as you type.', c: 'a', ink: [100, 35] },
		{ t: 'Nearly empty, it blinks.', c: 'a', ink: [16, 7] },
		{ t: 'Empty: a cross. Tab writes the rest for you, and gives ink back.', c: 'a', ink: [7, 0], hand: 16, lean: -.3 },
		{ t: 'Or wait: it refills slowly, by itself.', c: 'a' },
	],
	[
		{ t: '1 · rule 3', c: 'kick' },
		{ t: 'Tab', c: 'q' },
		{ t: 'The autocomplete writes for you,', c: 'a', d: 'tab' },
		{ t: 'and fills your ink back up.', c: 'a', d: 'tab' },
		{ t: 'But it pulls you to the machine side.', c: 'a', d: 'tab', lean: -.7 },
	],
	[
		{ t: '1 · rule 4', c: 'kick' },
		{ t: 'Machine · between · human', c: 'q' },
		{ t: 'Lean human: more human voices, in colour.', c: 'a', lean: .9 },
		{ t: 'Lean machine: more bots, and humans glitch too.', c: 'a', lean: -.9 },
		{ t: 'The typeface follows you, letter by letter.', c: 'a', d: 'fonts' },
	],
	[
		{ t: '1 · rule 5 · co-presence', c: 'kick' },
		{ t: 'Together', c: 'q' },
		{ t: 'Write close to someone: a line joins you.', c: 'a', d: 'link' },
		{ t: 'While it holds, your ink never runs out.', c: 'a', d: 'link' },
		{ t: 'And the text around you warms up in colour.', c: 'a', d: 'warm' },
	],
	[
		{ t: '1 · in one sentence', c: 'kick' },
		{ t: 'Let the machine write for you,', c: 'a', lean: -.5 },
		{ t: 'or spend your own ink and find other humans.', c: 'a', lean: .5 },
		{ t: 'Only together do you get your voice back.', c: 'q', lean: 1 },
	],
	[
		{ t: '2 · what\'s next', c: 'kick' },
		{ t: 'Sound design', c: 'q' },
		{ t: 'Today: all made in the browser, no audio files.', c: 'a', d: 'sound' },
		{ t: 'Sound as subtle feedback, for:', c: 'a', d: 'sound' },
		{ t: '· writing', c: 'li', d: 'sound' },
		{ t: '· ink levels', c: 'li', d: 'sound' },
		{ t: '· ambient sound', c: 'li', d: 'sound' },
		{ t: '· spatialization', c: 'li', d: 'sound' },
	],
	[
		{ t: 'Try it:', c: 'small' },
		{ t: URL_CG, c: 'url' },
	],
];

const HUMAN = [170, 70, 130];   // the presenter's colour, when leaning human
const MACHINE = [74, 74, 74];   // the machines' grey
const PEOPLE = [
	{ k: [58, 150, 90], say: 'hello? anyone here?', pre: 'i think the', sug: ' future is now' },
	{ k: [196, 104, 62], say: 'yes! write with me' },
];

const main = document.getElementById('main');
const botsEl = document.getElementById('bots');
const peopleEl = document.getElementById('people');
const countEl = document.getElementById('count');
const hintEl = document.getElementById('hint');
const leanEl = document.getElementById('lean');
const fx = document.getElementById('fx'), fctx = fx.getContext('2d');
const fog = document.getElementById('fog'), gctx = fog.getContext('2d');

const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[(Math.random() * a.length) | 0];
const wait = ms => new Promise(r => setTimeout(r, ms));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rgb = c => `rgb(${c[0] | 0}, ${c[1] | 0}, ${c[2] | 0})`;
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * clamp(t, 0, 1));

// ---- state
let started = false;
let s = 0;           // slide
let e = 0;           // lines shown on this slide
let job = null;      // the line being typed
let heat = 0;        // how much has been typed lately: wakes the bots up
let lean = 0;        // -1 machine … 0 between … 1 human, eased towards leanTarget()
let ink = 100;       // the presenter's ink, 0..100

const line = () => SLIDES[s][e - 1] || {};
const cur = () => line().d;                                          // demo of the last line shown
const has = d => SLIDES[s].some((l, i) => l.d === d && i < e);       // shown on this slide already
const slideOf = d => SLIDES.findIndex(x => x.some(l => l.d === d));

// ---- letters: every letter on screen is a span with its own fixed number, which picks its typeface
//      between the two around the lean, so the mix grows letter by letter (like the prototype)
function fontClass(h) {
	return lean < 0 ? (h < 1 + lean ? 'f1' : 'f0') : (h < lean ? 'f2' : 'f1');
}
function letter(ch) {
	const sp = document.createElement('span');
	sp.textContent = ch;
	sp.dataset.h = Math.random();
	sp.className = 'L ' + fontClass(+sp.dataset.h);
	return sp;
}
function fillLetters(el, text) {
	el.textContent = '';
	for (const ch of text) el.appendChild(letter(ch));
}
let fontsAt = 0;
function updateFonts() {
	fontsAt = lean;
	for (const sp of document.querySelectorAll('.L')) {
		const f = fontClass(+sp.dataset.h);
		if (!sp.classList.contains(f)) { sp.classList.remove('f0', 'f1', 'f2'); sp.classList.add(f); }
	}
}

// ---- the presenter's text
function buildSlide() {
	main.innerHTML = '';
	SLIDES[s].forEach((l, i) => {
		const el = document.createElement('div');
		el.className = 'line ' + l.c + (i < e ? ' on' : '');
		el.innerHTML = '<span class="w"><span class="done"></span><span class="rest"></span></span>';
		const done = i < e;
		fillLetters(el.querySelector('.done'), done ? l.t : '');
		el.querySelector('.rest').textContent = done ? '' : l.t;
		main.appendChild(el);
	});
	countEl.textContent = `${s + 1} / ${SLIDES.length}`;
	fit();
	placeCursor(e - 1, true);
}

// the whole slide (typed or not) has to fit on screen: shrink the type until it does
function fit() {
	let f = 1;
	main.style.setProperty('--fit', f);
	while (main.offsetHeight > innerHeight * .8 && f > .45) main.style.setProperty('--fit', f -= .04);
}

// the presenter's cursor: its ink, a cross when empty, "Ink low !" when nearly empty
const cursor = document.createElement('span');
cursor.className = 'cursor';
cursor.innerHTML = '<span class="fill"></span><svg viewBox="0 0 10 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0L10 10M10 0L0 10" stroke="#000" stroke-width="2" vector-effect="non-scaling-stroke"/></svg><span class="tip">Ink low !</span>';
const cursorFill = cursor.querySelector('.fill');
function placeCursor(i, idle) {
	const el = main.children[Math.max(0, i)];
	if (!el) return;
	el.querySelector('.done').after(cursor);
	cursor.classList.toggle('blink', idle);
}
const INK_LOW = 15;
const INK_PER_TAB = 2;   // ink back per letter taken from the autocomplete, as in the prototype
const inkEnd = l => l.hand ? Math.min(100, l.ink[1] + INK_PER_TAB * l.t.slice(l.hand).replace(/\s/g, '').length) : l.ink[1];
function drawInk(t) {
	const low = ink < INK_LOW && ink >= 1, empty = ink < 1;
	const period = empty ? 380 : 180 + 320 * clamp(ink / INK_LOW, 0, 1);
	const on = Math.floor(t / period) % 2 === 0;
	cursorFill.style.height = ink + '%';
	cursor.classList.toggle('full', ink >= 100);
	cursor.classList.toggle('low', low);
	cursor.classList.toggle('off', low && !on);
	cursor.classList.toggle('cross', empty && on);
	if (low || empty) cursor.classList.remove('blink');
}

const NEAR = 'qwertyuiopasdfghjklzxcvbnm';
// type one line, letter by letter, with the odd typo noticed and fixed
async function typeLine(i) {
	const l = SLIDES[s][i], el = main.children[i];
	const done = el.querySelector('.done'), rest = el.querySelector('.rest');
	const me = job = { skip: false };
	done.textContent = ''; rest.textContent = l.t;
	el.classList.add('on');
	placeCursor(i, false);
	if (l.ink) ink = l.ink[0];
	l.taken = false;
	const handN = l.hand || l.t.length;
	let k = 0;
	while (k < handN) {
		if (me.skip) break;
		const ch = l.t[k];
		if (/[a-z]/.test(ch) && Math.random() < .02 && l.c !== 'url') {
			done.appendChild(letter(pick(NEAR)));
			await wait(rand(140, 220));
			if (me.skip) break;
			done.lastChild.remove();
			await wait(rand(80, 140));
			continue;
		}
		done.appendChild(letter(ch));
		rest.textContent = l.t.slice(k + 1);
		k++;
		if (l.ink) ink = l.ink[0] + (l.ink[1] - l.ink[0]) * k / handN;
		keystroke(cursor.getBoundingClientRect(), 1);
		await wait(ch === ' ' ? rand(50, 110) : rand(26, 60));
	}
	// out of ink: the cross blinks a moment, then the autocomplete offers the rest of the line in grey,
	// with its red "tab"; the presenter takes it, and the ink comes back
	if (l.hand && !me.skip && job === me) {
		placeCursor(i, false);
		await wait(1400);
		if (!me.skip && job === me) {
			const sg = document.createElement('span'); sg.className = 'sug'; sg.textContent = l.t.slice(handN);
			const tab = document.createElement('span'); tab.className = 'tab'; tab.textContent = 'tab';
			rest.textContent = '';
			cursor.after(sg, tab);
			await wait(1800);
			sg.remove(); tab.remove();
		}
	}
	if (job !== me) return;
	fillLetters(done, l.t); rest.textContent = '';
	if (l.ink) ink = inkEnd(l);
	l.taken = true;
	job = null;
	placeCursor(i, true);
}

// the small label above a title is there as soon as the slide opens
const first = i => SLIDES[i][0].c === 'kick' ? 2 : 1;

function next() {
	if (job) { job.skip = true; return; }
	if (e < SLIDES[s].length) { e++; typeLine(e - 1); }
	else if (s < SLIDES.length - 1) { s++; e = first(s); buildSlide(); typeLine(e - 1); }
	else return;
	applyState(true);
}

function prev() {
	if (job) { job.skip = true; job = null; }
	if (e > first(s)) e--;
	else if (s > 0) { s--; e = SLIDES[s].length; }
	else return;
	buildSlide();
	if (line().ink) ink = inkEnd(line());
	applyState(false);
}

// F: fullscreen on and off (with the older Safari names as a fallback)
function toggleFullscreen() {
	const d = document, el = d.documentElement;
	const on = d.fullscreenElement || d.webkitFullscreenElement;
	try {
		const r = on ? (d.exitFullscreen || d.webkitExitFullscreen).call(d)
			: (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
		if (r && r.catch) r.catch(() => {});
	} catch (err) {}
}

addEventListener('keydown', ev => {
	initAudio();
	if (ev.code === 'KeyF' || ev.key === 'f' || ev.key === 'F') { ev.preventDefault(); toggleFullscreen(); }
	else if (!started) return;
	else if (ev.key === 'ArrowRight' || ev.key === ' ' || ev.key === 'PageDown') { ev.preventDefault(); next(); }
	else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') { ev.preventDefault(); prev(); }
	else return;
	hintEl.classList.add('gone');
});

// what the bots and the people do for the line we are on
function applyState(forward) {
	fog.classList.toggle('on', has('fog'));
	leanEl.classList.toggle('on', s >= slideOf('tab') && s < SLIDES.length - 1);
	if (has('cursors') || has('tab') || has('link')) ensurePeople(); else dropPeople();
	if (people) {
		people.link = has('link');
		people.warm = has('warm');
		people.solo = has('tab') && !has('cursors');
		if (!has('tab')) clearSuggestion();
	}
	// going back before the decay: the shaken bots recover
	if (!has('decay')) for (const b of bots) b.d = 0;
	if (!forward) { const n = target(); while (bots.length > n) killBot(bots[bots.length - 1]); }
	spawnAt = 0;
}

// where the presenter leans: the last line on this slide that says so; the typeface line sweeps
function leanTarget(t) {
	if (cur() === 'fonts') return Math.sin(t / 1600);
	for (let i = e - 1; i >= 0; i--) {
		const l = SLIDES[s][i];
		if (l.lean !== undefined && (!l.hand || l.taken || i < e - 1 || !job)) return l.lean;
	}
	return 0;
}
// the share of machine messages seen, for the lean (as in the prototype)
const machineSeen = () => lean <= 0 ? .6 + .4 * -lean : .6 * (1 - lean);

// ---- bots
const T = {
	spam: ['best {w} deals 2026 · click here', 'top 10 {w} you need right now', 'earn $$$ from home with {w}', 'free {w} · limited offer · act now',
		'cheap {w} online · fast shipping', 'buy followers · buy likes · buy {w}', 'you won! claim your {w} now'],
	reply: ['great post!', 'so true', 'this.', 'thanks for sharing', '+1', 'following', 'agreed 100%', 'came here to say this', 'underrated',
		'first', 'lol same', 'who else is here in 2026?', 'bump', 'nice', '@user{n} exactly', '@user{n} source?', 'saved'],
	review: ['★★★★★ amazing {w}, would buy again', '★★★★☆ {w} arrived on time', 'five stars. {w} changed my life', 'verified buyer: {w} as described',
		'★★★★★ best {w} ever!!!', 'highly recommend this {w}'],
	slop: ['did you know? {w} is a testament to resilience.', 'in today\'s fast-paced world,\n{w} matters.', 'let\'s delve into the tapestry of {w}.',
		'{w}: a journey of growth.', 'unlock the power of {w} today.', 'this changed everything', '{w} is more than a trend,\nit is a mindset.'],
	bait: ['like if you remember {w}', 'only real ones know about {w}', 'type yes if you agree', 'share before it gets deleted',
		'nobody talks about {w} anymore', 'at the end of the day', 'let that sink in', 'tag someone who needs {w}'],
};
const FILLER = ['content', 'engagement', 'growth', 'crypto', 'wellness', 'synergy', 'AI', 'hustle', 'vibes', 'brand', 'algorithm', 'followers', 'deals', 'humans'];
const GLYPHS = 'ŗāçĕėęǰŷžŝĵĩõũĉǧķļņñœăųįūåǩ$?:;<>/\\|#%&@*+=~';
const LOOK = { a: 'á', e: 'ë', i: 'í', o: 'ø', u: 'ü', c: 'ç', n: 'ñ', s: '$', l: '1' };

function slideWords() {
	const words = [];
	for (let i = 0; i < e; i++) words.push(...SLIDES[s][i].t.toLowerCase().match(/[a-z]{4,}/g) || []);
	return words;
}

// a botched copy of one of the presenter's lines
function botch(text) {
	const p = rand(.15, .3);
	const out = [];
	for (let word of text.toLowerCase().split(' ')) {
		const r = Math.random();
		if (r < p * .25) continue;
		if (r < p * .45) { out.push(pick(FILLER)); continue; }
		word = [...word].map(ch => {
			const q = Math.random();
			if (!/[a-z]/.test(ch) || q > p * .8) return ch;
			if (q < p * .2) return '';
			if (q < p * .4) return ch + ch;
			if (q < p * .6 && LOOK[ch]) return LOOK[ch];
			return pick(NEAR);
		}).join('');
		out.push(word);
		if (Math.random() < p * .3) out.push(word);
	}
	if (Math.random() < .5) out.push(pick(['!!', '✓', '#ad', '...', '(copy)', '™']));
	return out.join(' ');
}

const COPY_SLIDE = slideOf('copies');
function wantsCopy() {
	const copying = (s === COPY_SLIDE && has('copies')) || s > COPY_SLIDE;
	return copying && Math.random() < (cur() === 'copies' ? .9 : .35);
}
function copyText() {
	const lines = [];
	for (let i = 0; i <= s; i++) SLIDES[i].forEach((l, j) => { if (l.c !== 'url' && l.c !== 'kick' && (i < s || j < e)) lines.push(l); });
	return wrapText(botch(pick(lines).t), 34);
}
function botText() {
	const words = slideWords();
	const t = pick(T[pick(Object.keys(T))])
		.replace(/\{w\}/g, () => words.length && Math.random() < .5 ? pick(words) : pick(FILLER))
		.replace('{n}', () => (Math.random() * 9000 + 1000) | 0);
	return t.includes('\n') ? t : wrapText(t);
}
function wrapText(t, max = 28) {
	const out = [];
	let ln = '';
	for (const w of t.split(' ')) {
		if (ln && (ln + ' ' + w).length > max) { out.push(ln); ln = w; }
		else ln = ln ? ln + ' ' + w : w;
	}
	if (ln) out.push(ln);
	return out.join('\n');
}

// how many bots for the line we are on: none at first, more and more after that
function stepIndex() {
	let g = 0;
	for (let i = 0; i < s; i++) g += SLIDES[i].length;
	return g + e;
}
function target() {
	const g = stepIndex();
	let n = g <= 2 ? 0 : Math.min(60, Math.round((g - 2) ** 1.3 * 1.2));
	if (has('flood')) n += 30;
	if (s === SLIDES.length - 1) n = 20;
	return n;
}

const bots = [];     // { el, x, y, w, h, letters, alive, done, d, copy, h }
let letters = [];    // every letter written by a bot, for the glitches
let cell = { w: 10, h: 20 };

function measure() {
	const probe = document.createElement('div');
	probe.className = 'bot';
	probe.textContent = 'M';
	botsEl.appendChild(probe);
	const fs = parseFloat(getComputedStyle(probe).fontSize);
	const ctx = document.createElement('canvas').getContext('2d');
	ctx.font = `${fs}px "Space Mono"`;
	cell = { w: ctx.measureText('M').width, h: Math.round(fs * 1.2) };
	probe.remove();
}

// the presenter's text, line by line, to keep the bots off it
function mainRects(typedOnly) {
	const out = [];
	for (const w of main.querySelectorAll(typedOnly ? '.done' : '.w')) for (const r of w.getClientRects()) if (r.width) out.push(r);
	return out;
}
const hit = (a, b, m) => a.x < b.right + m && a.x + a.w > b.left - m && a.y < b.bottom + m && a.y + a.h > b.top - m;
const hitBot = (a, b, m) => a.x < b.x + b.w + m && a.x + a.w > b.x - m && a.y < b.y + b.h + m && a.y + a.h > b.y - m;
function distMain(b, rects) {
	let best = Infinity;
	for (const r of rects) {
		const dx = Math.max(0, r.left - (b.x + b.w), b.x - r.right), dy = Math.max(0, r.top - (b.y + b.h), b.y - r.bottom);
		best = Math.min(best, Math.hypot(dx, dy));
	}
	return best;
}
const DECAY_R = 300;   // px around the presenter's text where the bots decay

function spawnBot() {
	const copy = wantsCopy();
	const text = copy ? copyText() : botText();
	const rows = text.split('\n');
	const el = document.createElement('div');
	el.className = 'bot';
	el.style.visibility = 'hidden';
	if (copy && Math.random() < .4) el.style.fontSize = `calc(clamp(11px, .85vw, 17px) * ${rand(1.4, 2.6).toFixed(2)})`;
	el.innerHTML = rows.map(r => `<span class="bl">${r.replace(/&/g, '&amp;').replace(/</g, '&lt;')}<span class="bcur"></span></span>`).join('');
	botsEl.appendChild(el);
	const box = el.getBoundingClientRect();
	const w = box.width, h = box.height;
	const rects = mainRects(false);
	const keepOff = has('decay') ? DECAY_R : cell.h;
	const zone = people && people.zone;
	let spot = null;
	for (let k = 0; k < 40 && !spot; k++) {
		let x = rand(8, innerWidth - w - 8), y = rand(8, innerHeight - h - 50);
		if (copy && rects.length && Math.random() < .7) {
			const r = pick(rects);
			x = clamp(r.left + rand(-260, r.width + 260) - w / 2, 8, innerWidth - w - 8);
			y = clamp(r.top + rand(-220, r.height + 220) - h / 2, 8, innerHeight - h - 50);
		}
		const c = { x: Math.round(x / cell.w) * cell.w, y: Math.round(y / cell.h) * cell.h, w, h };
		if (rects.some(r => hit(c, r, keepOff))) continue;
		if (zone && hitBot(c, zone, cell.w)) continue;
		if (bots.some(b => b.alive && hitBot(c, b, cell.w))) continue;
		spot = c;
	}
	if (!spot) { el.remove(); return; }
	el.innerHTML = '';
	el.style.visibility = '';
	el.style.left = spot.x + 'px';
	el.style.top = spot.y + 'px';
	const b = { ...spot, el, letters: [], alive: true, done: false, d: 0, copy, seen: Math.random() };
	bots.push(b);
	typeBot(b, rows);
}

// a bot types its text with its own cursor, a bit stiffer than a human
async function typeBot(b, rows) {
	const c = document.createElement('span');
	c.className = 'bcur';
	for (const row of rows) {
		const bl = document.createElement('span');
		bl.className = 'bl';
		b.el.appendChild(bl);
		bl.appendChild(c);
		for (const ch of row) {
			if (!b.alive) return;
			const sp = letter(ch);
			bl.insertBefore(sp, c);
			if (ch !== ' ') { b.letters.push(sp); letters.push(sp); if (!b.el.classList.contains('hidden')) keystroke({ left: b.x, top: b.y, width: 0, height: 0 }, .35); }
			await wait(ch === ' ' ? rand(90, 260) : rand(45, 110));
		}
	}
	b.done = true;
	c.classList.add('blink');
	await wait(rand(1200, 2600));
	c.remove();
}

function killBot(b) {
	if (!b.alive) return;
	b.alive = false;
	b.el.classList.add('dead');
	const gone = new Set(b.letters);
	letters = letters.filter(sp => !gone.has(sp));
	setTimeout(() => b.el.remove(), 1300);
	bots.splice(bots.indexOf(b), 1);
}

let spawnAt = 0;
function spawner(t) {
	const missing = target() - bots.length;
	if (missing > 0 && t > spawnAt) {
		spawnBot();
		spawnAt = t + (has('flood') ? rand(60, 160) : Math.max(90, 700 - missing * 40) * rand(.6, 1.4));
	} else if (missing < 0 && t > spawnAt) {
		const old = bots.find(b => b.done);
		if (old) killBot(old);
		spawnAt = t + 90;
	}
}

// the bots keep replacing their oldest posts, slowly, so the page never settles
let churnAt = 0;
function churn(t) {
	if (t < churnAt) return;
	churnAt = t + rand(900, 1800);
	const old = bots.find(b => b.done);
	if (old && bots.length >= target()) killBot(old);
}

// ---- tick: lean, glitches, decay
let lastTick = performance.now();
function tick() {
	const t = performance.now(), dt = Math.min(.3, (t - lastTick) / 1000);
	lastTick = t;
	spawner(t);
	churn(t);
	heat *= .93;

	// the lean eases towards where this line wants it; colours, typefaces and what is seen follow
	const lt = leanTarget(t);
	lean += clamp(lt - lean, -dt * .9, dt * .9);
	if (Math.abs(lean - fontsAt) > .02) updateFonts();
	const u = (lean + 1) / 2;
	leanEl.querySelector('b').style.left = `${u * 100}%`;
	const fill = leanEl.querySelector('i');
	fill.style.left = `${Math.min(u, .5) * 100}%`; fill.style.width = `${Math.abs(u - .5) * 100}%`;
	const hcol = lean >= 0 ? mix([0, 0, 0], HUMAN, lean) : mix([0, 0, 0], MACHINE, -lean);
	document.documentElement.style.setProperty('--htext', rgb(hcol));
	document.documentElement.style.setProperty('--cur', rgb(lean >= 0 ? hcol : [0, 0, 0]));
	const seen = machineSeen();
	for (const b of bots) b.el.classList.toggle('hidden', b.seen > seen);

	// glitches: a letter here and there, more while someone types; leaning machine, human letters glitch too
	const p = .002 + heat * .06;
	const k = Math.round(letters.length * p + (Math.random() < letters.length * p % 1 ? 1 : 0));
	for (let i = 0; i < k; i++) glitchLetter(pick(letters));
	if (lean < -.2) {
		const mine = main.querySelectorAll('.done .L');
		for (let i = 0; i < Math.round(-lean * 2); i++) if (Math.random() < .5) glitchLetter(mine[(Math.random() * mine.length) | 0]);
	}

	// decay: the bots around the presenter's text pale, tremble, glitch and die
	const decaying = has('decay');
	const rects = decaying ? mainRects(true) : null;
	for (const b of [...bots]) {
		if (decaying) {
			const dm = distMain(b, rects);
			if (dm < DECAY_R) b.d += dt * (.12 + .5 * (1 - dm / DECAY_R)) * (.6 + heat);
		}
		if (!b.d) continue;
		if (b.d >= 1) { killBot(b); continue; }
		const d = b.d;
		b.el.style.color = rgb(mix(MACHINE, [205, 205, 205], d * 1.3));
		b.el.style.transform = `translate(${(Math.random() - .5) * d * 6}px, ${(Math.random() - .5) * d * 4}px)`;
		for (const sp of b.letters) if (Math.random() < d * .35) glitchLetter(sp);
	}
}
function glitchLetter(sp) {
	if (!sp || sp.dataset.c || !sp.textContent.trim()) return;
	sp.dataset.c = sp.textContent;
	sp.textContent = pick(GLYPHS);
	sp.classList.add('g');
	setTimeout(() => { sp.textContent = sp.dataset.c; delete sp.dataset.c; sp.classList.remove('g'); }, rand(250, 700));
}

// every keystroke (presenter, people or bots) shakes the bots a little, and clicks once the sound is on
function keystroke(r, loud) {
	if (loud >= 1) heat = Math.min(1, heat + .035);   // only the presenter wakes the bots up
	if (soundOn()) click(r.left + (r.width || 0) / 2, r.top + (r.height || 0) / 2, loud);
}

// ---- sound: from the sound design slide on, every keystroke clicks, louder at the middle of the
//      screen and panned left and right, like the prototype (a short burst of noise, no audio file)
let actx = null, noise = null, master = null, clicks = 0;
setInterval(() => { clicks = 0; }, 40);
function initAudio() {
	if (actx) { if (actx.state === 'suspended') actx.resume().catch(() => {}); return; }
	try {
		actx = new (window.AudioContext || window.webkitAudioContext)();
		master = actx.createGain(); master.gain.value = .8; master.connect(actx.destination);
		noise = actx.createBuffer(1, Math.floor(actx.sampleRate * .06), actx.sampleRate);
		const d = noise.getChannelData(0);
		for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
	} catch (err) { actx = null; }
}
const soundOn = () => actx && s >= slideOf('sound') && (s > slideOf('sound') || has('sound'));
function click(x, y, loud) {
	if (clicks > 4) return;
	const nx = (x - innerWidth / 2) / (innerWidth / 2), ny = (y - innerHeight / 2) / (innerHeight / 2);
	const g = (1 - Math.min(1, Math.hypot(nx, ny) / Math.SQRT2)) ** 1.5 * loud;
	if (g < .02) return;
	clicks++;
	const t = actx.currentTime;
	const src = actx.createBufferSource(); src.buffer = noise; src.playbackRate.value = rand(.8, 1.3);
	const bp = actx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = rand(1600, 3800); bp.Q.value = 1.6;
	const env = actx.createGain(); env.gain.setValueAtTime(g * .55, t); env.gain.exponentialRampToValueAtTime(.0005, t + .05);
	const pan = actx.createStereoPanner ? actx.createStereoPanner() : null;
	src.connect(bp); bp.connect(env);
	if (pan) { pan.pan.value = clamp(nx * .8, -1, 1); env.connect(pan); pan.connect(master); } else env.connect(master);
	src.start(t); src.stop(t + .07);
}

// ---- the people: other humans' cursors (each with its ink), the autocomplete, the line between them
let people = null;   // { zone, list, link, warm, solo }

function ensurePeople() {
	if (people) return;
	const rects = mainRects(false);
	const w = 40 * cell.w, h = 8 * cell.h;
	let zone = null;
	for (let k = 0; k < 300 && !zone; k++) {
		const c = { x: Math.round(rand(16, innerWidth - w - 16) / cell.w) * cell.w, y: Math.round(rand(16, innerHeight - h - 60) / cell.h) * cell.h, w, h };
		if (!rects.some(r => hit(c, r, cell.h))) zone = c;
	}
	if (!zone) zone = { x: 16, y: innerHeight - h - 60, w, h };
	for (const b of [...bots]) if (hitBot(b, zone, 0)) killBot(b);
	people = { zone, link: false, warm: false, solo: false, list: [], busy: false };
	PEOPLE.forEach((p, i) => {
		const el = document.createElement('div');
		el.className = 'person';
		el.innerHTML = '<span class="fill"></span>';
		el.style.width = cell.w + 'px';
		el.style.height = cell.h + 'px';
		peopleEl.appendChild(el);
		const x = zone.x + (i ? 30 : 4) * cell.w, y = zone.y + (i ? 5 : 2) * cell.h;
		people.list.push({ ...p, el, x, y, tx: x, ty: y, ink: rand(55, 85), txt: null, waitTo: 0, writing: false });
	});
	movePeople(true);
}
function dropPeople() {
	if (!people) return;
	for (const p of people.list) { p.el.remove(); if (p.txt) p.txt.remove(); }
	people = null;
	fctx.clearRect(0, 0, fx.width, fx.height);
}
function clearSuggestion() {
	const p = people && people.list[0];
	if (p && p.txt && p.txt.dataset.tab) { p.txt.remove(); p.txt = null; }
}
function textAt(p) {
	const t = document.createElement('div');
	t.className = 'ptext';
	t.style.left = p.x + 'px';
	t.style.top = p.y + 'px';
	peopleEl.appendChild(t);
	return t;
}

// their colour: black, in colour as the presenter leans human, or when linked and warm
function personColour(p) {
	const w = people.warm ? 1 : Math.max(0, lean);
	return lean < 0 && !people.warm ? mix([0, 0, 0], MACHINE, -lean) : mix([0, 0, 0], p.k, w);
}

// cursors wander about in their strip, a cell at a time; once linked they stay close
function movePeople(instant) {
	if (!people) return;
	const z = people.zone, t = performance.now();
	people.list.forEach((p, i) => {
		const hide = people.solo && i === 1;
		p.el.style.display = hide ? 'none' : '';
		if (!p.writing && !instant) {
			if (p.x === p.tx && p.y === p.ty && t > p.waitTo) {
				const cx = people.link ? (i ? 18 : 6) + Math.round(rand(-2, 2)) : Math.round(rand(1, 38));
				const cy = people.link ? (i ? 4 : 2) + Math.round(rand(0, 1)) : Math.round(rand(0, 7));
				p.tx = z.x + cx * cell.w; p.ty = z.y + cy * cell.h;
				p.waitTo = t + rand(400, 1800);
			}
			if (p.x !== p.tx) p.x += Math.sign(p.tx - p.x) * Math.min(cell.w, Math.abs(p.tx - p.x));
			else if (p.y !== p.ty) p.y += Math.sign(p.ty - p.y) * Math.min(cell.h, Math.abs(p.ty - p.y));
		}
		// linked: the ink never runs out; otherwise it comes back slowly
		if (people.link) p.ink = 100;
		const k = personColour(p);
		p.el.style.borderColor = rgb(k);
		p.el.querySelector('.fill').style.cssText = `height:${p.ink}%; background:${rgb(k)}`;
		if (p.txt) p.txt.style.color = rgb(k);
		p.el.style.left = p.x + 'px';
		p.el.style.top = p.y + 'px';
	});
}
setInterval(() => movePeople(false), 90);

// the autocomplete: someone starts a sentence, the grey suggestion comes with its red "tab",
// they take it: the sentence is finished for them and their ink fills back up
async function suggest() {
	if (!people || people.busy) return;
	people.busy = true;
	const mySlide = s, p = people.list[0];
	if (p.txt) p.txt.remove();
	p.writing = true;
	p.x = p.tx = people.zone.x + 4 * cell.w; p.y = p.ty = people.zone.y + 2 * cell.h;
	p.ink = 18;
	const txt = p.txt = textAt(p);
	txt.dataset.tab = 1;
	const typed = document.createElement('span'); txt.appendChild(typed);
	const ok = () => people && s === mySlide && has('tab') && p.txt === txt;
	for (const ch of p.pre) {
		if (!ok()) break;
		typed.appendChild(letter(ch));
		p.x += cell.w; p.ink = Math.max(2, p.ink - 1.5); movePeople(true);
		keystroke(txt.getBoundingClientRect(), .6);
		await wait(rand(70, 150));
	}
	if (ok()) {
		await wait(400);
		const sg = document.createElement('span'); sg.className = 's'; sg.textContent = p.sug;
		const tab = document.createElement('span'); tab.className = 'tab'; tab.textContent = 'tab';
		txt.append(sg, tab);
		await wait(1500);
	}
	if (ok()) {
		txt.querySelector('.s').remove(); txt.querySelector('.tab').remove();
		for (const ch of p.sug) typed.appendChild(letter(ch));
		p.x += p.sug.length * cell.w; p.ink = 100; movePeople(true);
		await wait(2600);
	}
	p.writing = false;
	if (people) people.busy = false;
}

// together: both write at once, linked
async function together() {
	if (!people || people.busy) return;
	people.busy = true;
	const mySlide = s;
	await Promise.all(people.list.map(async (p, i) => {
		if (p.txt) { p.txt.remove(); p.txt = null; }
		p.writing = true;
		p.x = p.tx = people.zone.x + (i ? 14 : 4) * cell.w;
		p.y = p.ty = people.zone.y + (i ? 5 : 2) * cell.h;
		movePeople(true);
		await wait(i * 300);
		p.txt = textAt(p);
		for (const ch of p.say) {
			if (!people || s !== mySlide) return;
			p.txt.appendChild(letter(ch));
			p.x += cell.w;
			movePeople(true);
			keystroke(p.txt.getBoundingClientRect(), .6);
			await wait(ch === ' ' ? rand(80, 160) : rand(50, 110));
		}
		p.writing = false;
	}));
	if (people) people.busy = false;
}
setInterval(() => {
	if (!people || people.busy) return;
	if (has('tab') && (cur() === 'tab' || !has('cursors'))) suggest();
	else if (has('link') && !people.list.every(p => p.txt && !p.txt.dataset.tab)) together();
}, 700);

// the stepped pixel line between two linked cursors, from one colour to the other, a white pulse along it
function drawLink(t) {
	fctx.clearRect(0, 0, fx.width, fx.height);
	if (!people || !people.link) return;
	const [a, b] = people.list;
	const ax = a.x + cell.w / 2, ay = a.y + cell.h / 2, bx = b.x + cell.w / 2, by = b.y + cell.h / 2;
	const P = 4, n = Math.max(1, Math.round(Math.max(Math.abs(bx - ax), Math.abs(by - ay)) / P));
	const pulse = (t / 900) % 1;
	const ka = personColour(a), kb = personColour(b);
	for (let i = 0; i <= n; i++) {
		const f = i / n;
		const x = Math.round((ax + (bx - ax) * f) / P) * P, y = Math.round((ay + (by - ay) * f) / P) * P;
		const near = Math.max(0, 1 - Math.abs(f - pulse) * 8);
		fctx.fillStyle = rgb(mix(mix(ka, kb, f), [160, 160, 160], near));
		fctx.fillRect(x - P / 2, y - P / 2, P, P);
	}
}

// ---- sight: white over everything but the middle of the screen, in square pixels
function drawFog() {
	const S = 12, w = Math.ceil(innerWidth / S), h = Math.ceil(innerHeight / S);
	fog.width = w; fog.height = h;
	const img = gctx.createImageData(w, h), d = img.data;
	const R = Math.hypot(w, h) * .42, full = .45;
	for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
		const r = Math.hypot(x + .5 - w / 2, (y + .5 - h / 2) * 1.25) / R;
		const a = clamp((r - full) / (1 - full), 0, 1);
		const o = (y * w + x) * 4;
		d[o] = d[o + 1] = d[o + 2] = 255;
		d[o + 3] = Math.round(Math.round(a * 6) / 6 * 255);   // a few steps, like the prototype's pixelated edge
	}
	gctx.putImageData(img, 0, 0);
}

// ---- go
function frame(t) {
	drawLink(t);
	drawInk(t);
	if (!job && !SLIDES[s].some(l => l.ink) && ink < 100) ink = Math.min(100, ink + .6);   // the ink comes back on slides that do not show it
	requestAnimationFrame(frame);
}
function resize() {
	fx.width = innerWidth; fx.height = innerHeight;
	measure(); drawFog(); fit();
}
Promise.all(['20px "Space Mono"', '20px "Pixelify Sans"', '20px "Courier Prime"'].map(f => document.fonts.load(f)))
	.catch(() => {}).then(() => document.fonts.ready).then(() => {
		resize();
		// index.html#12 opens straight on the 12th line (to rehearse from the middle)
		let g = parseInt(location.hash.slice(1), 10) || 0;
		if (g > 1) {
			s = 0;
			while (s < SLIDES.length - 1 && g > SLIDES[s].length) { g -= SLIDES[s].length; s++; }
			e = Math.max(first(s), Math.min(g, SLIDES[s].length));
			buildSlide();
			if (line().ink) ink = inkEnd(line());
			applyState(false);
		} else {
			e = first(0);
			buildSlide();
			typeLine(e - 1);
		}
		started = true;
		setInterval(tick, 110);
		requestAnimationFrame(frame);
	});
addEventListener('resize', resize);
