/** Filmi Kundli: a twelve-axis test of your cinema beliefs, for Hindi films. */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AXES, FILMS, MAKERS, QUESTIONS, TYPES, decode, encode, match, score, typeRank, type Answers, type Film, type Type, type Vec } from './data';
import './cinema.css';

const get = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; } };
const put = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } };
const CH: [number | null, string, string][] = [[2, 'Bilkul!', 'Strongly agree'], [1, 'Haan', 'Agree'], [0, 'Pata nahin', 'Neutral'], [-1, 'Nahin', 'Disagree'], [-2, 'Kabhi nahin!', 'Strongly disagree']];
const HALF = QUESTIONS.length / 2;
const rank = <T extends { v: number[] }>(v: Vec, l: T[]) => l.map((x) => ({ x, s: match(v, x.v) })).sort((a, b) => b.s - a.s);

/** A painted sun of rays, the backdrop of every hand-made hoarding. */
const Rays = ({ c = 'var(--rani)' }: { c?: string }) => <svg className="ck-rays" viewBox="-100 -100 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12, b = a + Math.PI / 24; return <path key={i} d={`M0 0L${Math.cos(a) * 300} ${Math.sin(a) * 300}L${Math.cos(b) * 300} ${Math.sin(b) * 300}z`} fill={c} />; })}</svg>;

function Radar({ sets }: { sets: { v: Vec; c: string; n: string; dash?: boolean }[] }) {
  const P = (i: number, r: number) => [Math.sin((i * Math.PI) / 6) * r, -Math.cos((i * Math.PI) / 6) * r];
  return (
    <svg className="ck-radar" viewBox="-190 -150 380 300" role="img" aria-label={`Twelve axes: ${sets.map((s) => s.n).join(' and ')}`}>
      {[25, 50, 75, 100].map((k) => <circle key={k} r={k * 1.1} className={k === 50 ? 'is-mid' : ''} />)}
      {AXES.map((a, i) => { const [x, y] = P(i, 124); return <text key={a.id} x={x} y={y + 4} textAnchor={Math.abs(x) < 8 ? 'middle' : x > 0 ? 'start' : 'end'}>{a.high}</text>; })}
      {sets.map((s) => <polygon key={s.n} points={s.v.map((v, i) => P(i, (v ?? 50) * 1.1).join()).join(' ')} style={{ stroke: s.c, fill: s.dash ? 'none' : s.c }} strokeDasharray={s.dash ? '5 4' : undefined} />)}
    </svg>
  );
}

/** Draws the visitor's own film poster to a canvas, for keeps. */
function savePoster(t: Type, v: Vec, name: string, best: Film) {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1500; const g = c.getContext('2d')!;
  const fit = (s: string, y: number, px: number, f: string, col: string, w = 960) => { do { g.font = `${px}px ${f}`; px -= 4; } while (g.measureText(s).width > w && px > 16); g.fillStyle = col; g.fillText(s, 540, y); };
  const D = "'Rozha One', Georgia, serif", B = "'Mukta', system-ui, sans-serif";
  g.fillStyle = '#f7b51d'; g.fillRect(0, 0, 1080, 1500); g.fillStyle = '#e0322b';
  for (let i = 0; i < 24; i++) { const a = (i * Math.PI) / 12; g.beginPath(); g.moveTo(540, 720); g.arc(540, 720, 1300, a, a + Math.PI / 24); g.fill(); }
  g.fillStyle = '#1d1450'; g.beginPath(); g.arc(540, 720, 372, 0, 7); g.fill();
  const p = (i: number, r: number): [number, number] => [540 + Math.sin((i * Math.PI) / 6) * r, 720 - Math.cos((i * Math.PI) / 6) * r];
  g.strokeStyle = '#ffffff44'; [90, 180, 270, 360].forEach((r) => { g.beginPath(); g.arc(540, 720, r, 0, 7); g.stroke(); });
  AXES.forEach((a, i) => { const x = p(i, (v[i] ?? 50) * 3.6), n = p(i + 1, (v[(i + 1) % 12] ?? 50) * 3.6); g.fillStyle = a.hue; g.beginPath(); g.moveTo(540, 720); g.lineTo(...x); g.lineTo(...n); g.fill(); });
  g.fillStyle = '#fff3d6'; g.fillRect(0, 0, 1080, 318); g.fillStyle = '#1d1450'; g.fillRect(0, 318, 1080, 12);
  g.textAlign = 'center'; g.lineJoin = 'round';
  fit(name ? `${name.toUpperCase()} in` : 'Starring YOU in', 110, 48, B, '#1d1450'); g.font = `150px ${D}`; fit(t.film, 262, 150, D, '#d4261f');
  g.fillStyle = '#1d1450'; g.fillRect(0, 1160, 1080, 340); fit(t.hi, 1255, 84, D, '#f7b51d'); fit(t.name, 1340, 64, D, '#fff'); fit(`If you liked ${best.t} (${best.y})`, 1410, 34, B, '#ffd9c2'); fit(encode(v), 1462, 26, 'monospace', '#b9aef0');
  const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'my-film-poster.png'; a.click();
}

function Bars({ v, vs, vn }: { v: Vec; vs?: number[]; vn?: string }) {
  return <div className="ck-bars">{AXES.map((a, i) => <div key={a.id} className="ck-bar"><p><span>{a.low}</span><b>{a.name}</b><span>{a.high}</span></p><div style={{ ['--h' as string]: a.hue }}>{v[i] != null && <i style={{ left: `${v[i]}%` }} title={`You: ${v[i]}`} />}{vs && <u style={{ left: `${vs[i]}%` }} title={`${vn}: ${vs[i]}`} />}</div><small>{v[i] == null ? 'You skipped this one.' : v[i]! < 40 ? a.lowNote : v[i]! > 60 ? a.highNote : 'You sit in the middle, eating popcorn.'}</small></div>)}</div>;
}

function FilmMap({ you, onPick }: { you: Vec | null; onPick: (f: Film) => void }) {
  const [x, setX] = useState(0), [y, setY] = useState(4), [hot, setHot] = useState<Film | null>(null);
  const sel = (id: string, val: number, set: (n: number) => void, l: string) => <label>{l} <select id={id} value={val} onChange={(e) => setX === set ? setX(+e.target.value) : setY(+e.target.value)}>{AXES.map((a, i) => <option key={a.id} value={i}>{a.low} → {a.high}</option>)}</select></label>;
  return (
    <section className="ck-sec"><h2>The map of films</h2>
      <p>{FILMS.length} films from 1951 to 2024, on any two beliefs. Tap a dot to see the film.</p>
      <div className="ck-pick">{sel('ck-x', x, setX, 'Across')}{sel('ck-y', y, setY, 'Up')}</div>
      <div className="ck-map">
        <span className="ck-map__t">{AXES[y].high}</span><span className="ck-map__b">{AXES[y].low}</span><span className="ck-map__l">{AXES[x].low}</span><span className="ck-map__r">{AXES[x].high}</span>
        {FILMS.map((f) => <button key={f.t} className={hot === f ? 'is-hot' : ''} style={{ left: `${4 + f.v[x] * 0.92}%`, bottom: `${4 + f.v[y] * 0.92}%`, ['--h' as string]: AXES[Math.min(11, Math.floor((f.y - 1950) / 6.5))].hue }} aria-label={`${f.t}, ${f.y}`} onMouseEnter={() => setHot(f)} onFocus={() => setHot(f)} onClick={() => { setHot(f); onPick(f); }} />)}
        {you && you[x] != null && you[y] != null && <b className="ck-map__you" style={{ left: `${4 + you[x]! * 0.92}%`, bottom: `${4 + you[y]! * 0.92}%` }}>You</b>}
      </div>
      <p className="ck-cap" aria-live="polite">{hot ? <><b>{hot.t}</b> ({hot.y}, {hot.d}). {hot.w}</> : 'Dot colour runs from the 1950s (red) to the 2020s (pink).'}</p>
    </section>
  );
}

export default function Cinema() {
  const saved = useMemo(() => get('ck-run', { a: {} as Answers, i: 0 }), []);
  const [ans, setAns] = useState<Answers>(saved.a), [i, setI] = useState(saved.i);
  const [you, setYou] = useState<Vec | null>(() => decode(new URLSearchParams(location.search).get('code') ?? '') ?? decode(get('ck-you', '')));
  const [view, setView] = useState<'home' | 'test' | 'break' | 'end'>(() => (new URLSearchParams(location.search).has('code') && you ? 'end' : 'home'));
  const [name, setName] = useState(() => get('ck-name', '')), [film, setFilm] = useState<Film | null>(null), [msg, setMsg] = useState('');
  const root = useRef<HTMLDivElement>(null), cmp = useRef<HTMLElement>(null);
  useEffect(() => put('ck-run', { a: ans, i }), [ans, i]);
  useEffect(() => { root.current?.scrollTo(0, 0); }, [view]);
  const mid = Object.keys(ans).length > 0 && i < QUESTIONS.length;
  const finish = useCallback((a: Answers) => { const v = score(a); setYou(v); put('ck-you', encode(v)); setFilm(null); setView('end'); }, []);
  const say = useCallback((n: number | null) => {
    const a = { ...ans, [QUESTIONS[i].id]: n }; setAns(a);
    if (i + 1 >= QUESTIONS.length) { finish(a); return; }
    setI(i + 1); if (i + 1 === HALF) setView('break');
  }, [ans, i, finish]);
  useEffect(() => {
    if (view !== 'test') return;
    const k = (e: KeyboardEvent) => { if (e.ctrlKey || e.metaKey || e.altKey) return; const n = '12345'.indexOf(e.key); if (n >= 0 && e.key) say(CH[n][0]); else if (e.key === '0') say(null); else if (e.key === 'ArrowLeft') setI((v) => Math.max(0, v - 1)); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [view, say]);
  const start = () => { if (!mid) { setAns({}); setI(0); } setView('test'); };
  const again = () => { setAns({}); setI(0); setView('test'); };
  const pickFilm = (f: Film) => { setFilm(f); if (view === 'end') window.setTimeout(() => cmp.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30); };

  if (view === 'test') {
    const q = QUESTIONS[i], ax = AXES.find((a) => a.id === q.axis)!, cur = ans[q.id];
    return (
      <div className="ck ck--dark" ref={root}>
        <header className="ck-top"><button onClick={() => setView('home')}>← Lobby</button><span>Reel {Math.floor(i / 6) + 1} of 12 · {i + 1}/{QUESTIONS.length}</span></header>
        <div className="ck-strip" role="progressbar" aria-valuenow={i} aria-valuemin={0} aria-valuemax={QUESTIONS.length}><i style={{ width: `${(i / QUESTIONS.length) * 100}%` }} /></div>
        <main className="ck-q" key={q.id}>
          <div className="ck-screen"><p className="ck-ax" style={{ color: ax.hue }}>{ax.name}: {ax.low} or {ax.high}?</p><h1>{q.text}</h1></div>
          <p className="ck-cue">{q.cue}</p>
          <div className="ck-ch">{CH.map(([n, h, e], k) => <button key={h} aria-pressed={cur === n} onClick={() => say(n)}><b>{h}</b><span>{e}</span><kbd>{k + 1}</kbd></button>)}</div>
          <p className="ck-row"><button className="ck-lnk" disabled={i === 0} onClick={() => setI(i - 1)}>← Previous</button><button className="ck-lnk" onClick={() => say(null)}>Skip</button>{i >= 24 && <button className="ck-lnk" onClick={() => finish(ans)}>Show my result now</button>}</p>
        </main>
      </div>
    );
  }
  if (view === 'break') {
    const t = typeRank(score(ans))[0].x;
    return <div className="ck ck--int" ref={root}><Rays c="#f7b51d" /><main><p className="ck-hi">मध्यांतर</p><h1>INTERVAL</h1><p>Half the reels are done. So far you look like <b>{t.name}</b>, but plenty of films fall apart in the second half.</p><p className="ck-row"><button className="ck-btn" onClick={() => setView('test')}>Back to my seat</button><button className="ck-btn ck-btn--o" onClick={() => finish(ans)}>Leave at interval</button></p></main></div>;
  }
  if (view === 'end' && you) {
    const T = typeRank(you), t = T[0].x, fl = rank(you, FILMS), mk = rank(you, MAKERS), anti = fl[fl.length - 1];
    const bridge = fl.slice(Math.floor(fl.length * 0.35), Math.floor(fl.length * 0.5)).sort((a, b) => match(anti.x.v, b.x.v) - match(anti.x.v, a.x.v))[0];
    const strong = AXES.map((a, k) => ({ a, v: you[k] })).filter((x) => x.v != null).sort((a, b) => Math.abs(b.v! - 50) - Math.abs(a.v! - 50)).slice(0, 3);
    const url = `${location.origin}${location.pathname}?site=cinema&code=${encode(you)}`;
    const vs = film ?? fl[0].x;
    const card = ({ x, s }: { x: Film; s: number }) => <button key={x.t} className="ck-film" onClick={() => pickFilm(x)}><b>{x.t}</b><span>{x.y} · {x.d}</span><em>{x.w}</em><strong>{s}%</strong></button>;
    return (
      <div className="ck" ref={root}>
        <header className="ck-top"><button onClick={() => setView('home')}>← Lobby</button><span>The End, or is it?</span></header>
        <section className="ck-poster"><Rays /><div>
          <p className="ck-star">Starring {name.trim() || 'You'} in</p><p className="ck-title">{t.film}</p><p className="ck-hi">{t.hi}</p><h1>{t.name}</h1><p className="ck-note">{t.note}</p>
          <p className="ck-row"><button className="ck-btn" onClick={() => void document.fonts.ready.then(() => savePoster(t, you, name.trim(), fl[0].x))}>Save my poster</button><button className="ck-btn ck-btn--o" onClick={() => navigator.clipboard.writeText(url).then(() => setMsg('Link copied.'), () => setMsg(url))}>Copy link to result</button></p>
          <p className="ck-row"><label>Name on the poster <input id="ck-name" maxLength={24} value={name} onChange={(e) => { setName(e.target.value); put('ck-name', e.target.value); }} /></label></p><p role="status" className="ck-msg">{msg}</p>
        </div></section>
        <section className="ck-sec ck-two"><div><h2>Your beliefs</h2><p>You are also part {T[1].x.name.replace('The ', '')} ({T[1].s}%) and part {T[2].x.name.replace('The ', '')} ({T[2].s}%).</p>{strong.length > 0 && <p>What you feel most strongly: {strong.map((x) => <b key={x.a.id} className="ck-chip" style={{ background: x.a.hue }}>{x.v! < 50 ? x.a.low : x.v! > 50 ? x.a.high : x.a.name} {x.v! < 50 ? 100 - x.v! : x.v}</b>)}</p>}</div><Radar sets={[{ v: you, c: '#e0322b', n: 'You' }]} /></section>
        <section className="ck-sec"><h2>Films that think like you</h2><div className="ck-films">{fl.slice(0, 6).map(card)}</div></section>
        <section className="ck-sec ck-night"><h2>Your prescription</h2><div className="ck-films">
          <div><p className="ck-tag">Comfort</p>{card(fl[0])}</div><div><p className="ck-tag">A step outside</p>{card(bridge)}</div><div><p className="ck-tag">The one you will argue with</p>{card(anti)}</div></div></section>
        <section className="ck-sec" ref={cmp}><h2>You and {vs.t}</h2><p><b>{match(you, vs.v)}% in agreement.</b> The dot is you, the line is the film.</p><p className="ck-pick"><label>Another film <select id="ck-film" value={vs.t} onChange={(e) => setFilm(FILMS.find((f) => f.t === e.target.value)!)}>{[...FILMS].sort((a, b) => a.t.localeCompare(b.t)).map((f) => <option key={f.t}>{f.t}</option>)}</select></label></p><Bars v={you} vs={vs.v} vn={vs.t} /></section>
        <section className="ck-sec"><h2>Directors you would sign up for</h2><ol className="ck-mk">{mk.slice(0, 5).map(({ x, s }) => <li key={x.n}><b>{x.n}</b><i style={{ width: `${s}%` }} /><span>{s}%</span></li>)}</ol><p>And the one you would fight at a party: <b>{mk[mk.length - 1].x.n}</b> ({mk[mk.length - 1].s}%).</p></section>
        <FilmMap you={you} onPick={setFilm} />
        <p className="ck-row"><button className="ck-btn" onClick={again}>Take it again</button></p><Foot />
      </div>
    );
  }
  return (
    <div className="ck" ref={root}>
      <section className="ck-poster ck-poster--home"><Rays /><div>
        <p className="ck-hi">फ़िल्मी कुंडली</p><h1 className="ck-title">Filmi Kundli</h1><p className="ck-star">What do you believe Hindi films are for?</p>
        <p className="ck-note">{QUESTIONS.length} statements, 12 axes, one interval. At the end you get your type, the films that think like you, and a poster with your name on it.</p>
        <p className="ck-row"><button className="ck-btn" onClick={start}>{mid ? `Resume at ${i + 1}` : 'Buy a ticket'}</button>{mid && <button className="ck-btn ck-btn--o" onClick={again}>Start over</button>}{you && <button className="ck-btn ck-btn--o" onClick={() => setView('end')}>My last result</button>}</p>
      </div></section>
      <section className="ck-sec"><h2>The twelve arguments</h2><div className="ck-axes">{AXES.map((a) => <div key={a.id} style={{ ['--h' as string]: a.hue }}><h3>{a.name}</h3><p><b>{a.low}</b> {a.lowNote}</p><p><b>{a.high}</b> {a.highNote}</p></div>)}</div></section>
      <FilmMap you={you} onPick={() => undefined} />
      <section className="ck-sec"><h2>Which one are you?</h2><div className="ck-types">{TYPES.map((t) => <div key={t.id}><p>{t.hi}</p><h3>{t.name}</h3></div>)}</div></section>
      <Foot />
    </div>
  );
}
const Foot = () => <footer className="ck-foot">Neither end of an axis is the right one. Films, directors and types are placed by opinion, not measurement, so argue freely. Answers stay in this browser; a result link carries only your twelve scores.</footer>;
