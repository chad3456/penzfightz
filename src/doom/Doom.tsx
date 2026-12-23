/**
 * DOOM ON-LINE: an unofficial, non-commercial fan page, written as if Doctor
 * Doom had built his own home page in 1997. Everything on it (drawings,
 * music, jokes) is made here in code, except reach.webp, the splash picture,
 * fan art drawn by the site's owner.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode, type PointerEvent as RPE } from 'react';
import { drawMask } from './mask';
import reach from './reach.webp';
import './doom.css';

const load = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; } };
const save = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private window */ } };
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

/* -------------------------------------------------------------- canvases */
function Mask() {
  const ref = useRef<HTMLCanvasElement>(null);
  const st = useRef({ yaw: 0.5, pitch: 0, drag: false, x: 0, y: 0, idle: 0, look: 0 });
  useEffect(() => {
    const c = ref.current!, ctx = c.getContext('2d')!, img = ctx.createImageData(c.width, c.height), still = calm();
    let raf = 0, last = 0;
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      if (t - last < 70) return; last = t; // a proud 14 frames per second
      const s = st.current;
      if (!s.drag && !still) { s.look += 0.035; s.yaw += (Math.sin(s.look) * 0.65 - s.yaw) * 0.12; s.pitch += (Math.sin(s.look * 0.7) * 0.1 - s.pitch) * 0.12; }
      drawMask(ctx, img, s.yaw, s.pitch, still ? 0.9 : 0.75 + Math.sin(t / 420) * 0.25);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const down = (e: RPE<HTMLCanvasElement>) => { e.currentTarget.setPointerCapture(e.pointerId); Object.assign(st.current, { drag: true, x: e.clientX, y: e.clientY }); };
  const move = (e: RPE<HTMLCanvasElement>) => { const s = st.current; if (!s.drag) return; s.yaw += (e.clientX - s.x) * 0.01; s.pitch = Math.max(-0.8, Math.min(0.8, s.pitch + (e.clientY - s.y) * 0.01)); s.x = e.clientX; s.y = e.clientY; };
  const up = () => { st.current.drag = false; };
  return <canvas ref={ref} width={132} height={132} className="dm-mask" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} role="img" aria-label="A turning 3D iron mask in a green hood. Drag to rotate it." />;
}

/** Castle Doom at night, in the old "fire" effect. Tap to feed the flames. */
function Castle() {
  const ref = useRef<HTMLCanvasElement>(null), poke = useRef<number | null>(null);
  useEffect(() => {
    const c = ref.current!, ctx = c.getContext('2d')!, W = c.width, H = c.height, img = ctx.createImageData(W, H);
    const heat = new Uint8Array(W * (H + 2)), wall = new Uint8Array(W * H);
    const block = (x: number, w: number, top: number, spire = 0) => { for (let i = x; i < x + w; i++) { const cren = (i - x) % 4 < 2 ? 0 : 2; const peak = spire ? top - spire + Math.abs(i - x - w / 2) * ((spire * 2) / w) : top + cren; for (let y = Math.max(0, Math.round(peak)); y < H; y++) wall[y * W + i] = 1; } };
    for (let x = 0; x < W; x++) for (let y = Math.round(92 - 12 * Math.exp(-(((x - 80) / 46) ** 2)) + Math.sin(x / 5)); y < H; y++) wall[y * W + x] = 1;
    block(40, 80, 66); block(34, 14, 52, 20); block(112, 14, 48, 22); block(58, 12, 40, 18); block(88, 12, 44, 16); block(70, 20, 30, 24);
    for (const [x, y] of [[79, 40], [79, 48], [63, 50], [93, 53], [40, 60], [118, 58], [54, 74], [104, 74], [79, 72]]) { wall[y * W + x] = 2; wall[(y + 1) * W + x] = 2; wall[y * W + x + 1] = 2; wall[(y + 1) * W + x + 1] = 2; }
    const pal = Array.from({ length: 256 }, (_, i) => { const t = i / 255; return [Math.max(0, t * 2.2 - 1.15) * 255, Math.min(1, t * 1.6) * 255, Math.max(0, t * 3 - 2.1) * 220]; });
    const step = () => {
      for (let x = 0; x < W; x++) heat[(H + 1) * W + x] = heat[H * W + x] = Math.random() < 0.55 ? 255 : 60;
      if (poke.current != null) { const px = poke.current; for (let k = -7; k <= 7; k++) { const x = px + k; if (x >= 0 && x < W) for (let y = 62; y < 74; y++) heat[y * W + x] = 255; } poke.current = null; }
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const b = (y + 1) * W; const s = heat[b + ((x + W - 1) % W)] + heat[b + x] + heat[b + ((x + 1) % W)] + heat[b + W * (y + 2 < H + 2 ? 1 : 0) + x]; heat[y * W + x] = Math.max(0, s / 4 - 2.3); }
      for (let i = 0; i < W * H; i++) { const y = Math.floor(i / W), x = i % W, q = i * 4; let r: number[]; if (wall[i] === 1) r = [4, 6, 12]; else if (wall[i] === 2) r = [255, 230, 90]; else { r = pal[heat[i]]; const moon = Math.hypot(x - 28, y - 20) < 11; if (heat[i] < 60) r = moon ? [226, 232, 200] : (x * 73 + y * 149) % 397 === 0 ? [255, 255, 255] : [r[0] + 14, r[1] + 8, r[2] + 40]; } img.data[q] = r[0]; img.data[q + 1] = r[1]; img.data[q + 2] = r[2]; img.data[q + 3] = 255; }
      ctx.putImageData(img, 0, 0);
    };
    for (let i = 0; i < 90; i++) step();
    if (calm()) return;
    const id = window.setInterval(step, 60); return () => clearInterval(id);
  }, []);
  return <canvas ref={ref} width={160} height={100} className="dm-px" onPointerDown={(e) => { const r = e.currentTarget.getBoundingClientRect(); poke.current = Math.round(((e.clientX - r.left) / r.width) * 160); }} role="img" aria-label="Pixel art of a castle on a hill in front of green fire" />;
}

const PAL = ['#000000', '#ffffff', '#c0c0c0', '#808080', '#008000', '#39ff14', '#808000', '#ffff00', '#800000', '#ff0000', '#000080', '#0000ff', '#800080', '#ff00ff', '#008080', '#ffa500'];
const FACE = [
  '......4444......', '....44444444....', '...4444444444...', '..444222222444..', '..442222222244..', '.44222222222244.',
  '.44233322333244.', '.44200322300244.', '.44222232222244.', '.44222332222244.', '.44322222222344.', '..442030303244..',
  '..442030303244..', '..444222222444..', '.44444222244444.', '4444444444444444',
];
const blank = () => FACE.flatMap((r) => [...r.slice(0, 8), ...[...r.slice(0, 8)].reverse()].map((ch) => (ch === '.' ? -1 : Number(ch))));
function Forge() {
  const [px, setPx] = useState<number[]>(() => load('doom-forge', blank()));
  const [ink, setInk] = useState(7), [mirror, setMirror] = useState(true);
  const on = useRef(false);
  useEffect(() => save('doom-forge', px), [px]);
  const put = (e: RPE<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect(), x = Math.floor(((e.clientX - r.left) / r.width) * 16), y = Math.floor(((e.clientY - r.top) / r.height) * 16);
    if (x < 0 || y < 0 || x > 15 || y > 15) return;
    setPx((p) => { const n = p.slice(); n[y * 16 + x] = ink; if (mirror) n[y * 16 + 15 - x] = ink; return n; });
  };
  const dl = () => { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d')!; px.forEach((v, i) => { if (v >= 0) { g.fillStyle = PAL[v]; g.fillRect((i % 16) * 32, Math.floor(i / 16) * 32, 32, 32); } }); const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'my-mask.png'; a.click(); };
  return (
    <div className="dm-forge">
      <div className="dm-forge__grid" onPointerDown={(e) => { on.current = true; e.currentTarget.setPointerCapture(e.pointerId); put(e); }} onPointerMove={(e) => on.current && put(e)} onPointerUp={() => { on.current = false; }} onPointerCancel={() => { on.current = false; }} role="img" aria-label="Sixteen by sixteen pixel mask you can paint">{px.map((v, i) => <i key={i} style={v >= 0 ? { background: PAL[v] } : undefined} />)}</div>
      <div className="dm-forge__side">
        <div className="dm-swatches">{PAL.map((c, i) => <button key={c} aria-label={`Colour ${c}`} aria-pressed={ink === i} style={{ background: c }} onClick={() => setInk(i)} />)}</div>
        <label><input type="checkbox" checked={mirror} onChange={(e) => setMirror(e.target.checked)} /> Mirror (Doom is symmetrical)</label>
        <p><button className="dm-btn" onClick={dl}>Save as PNG</button> <button className="dm-btn" onClick={() => setPx(blank())}>Melt it down</button></p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- midi */
/** An original little dirge in D minor for two square waves and a triangle. */
function useMidi() {
  const [on, setOn] = useState(false);
  const ac = useRef<AudioContext | null>(null), timer = useRef(0);
  const stop = useCallback(() => { clearInterval(timer.current); void ac.current?.close(); ac.current = null; setOn(false); }, []);
  const play = useCallback(() => {
    const A = new AudioContext(); ac.current = A; const out = A.createGain(); out.gain.value = 0.07; out.connect(A.destination);
    const lead = [62, 0, 65, 64, 62, 61, 62, 0, 69, 0, 67, 65, 64, 65, 64, 0, 62, 0, 65, 69, 74, 73, 70, 69, 67, 65, 64, 61, 62, 0, 0, 0];
    const bass = [38, 38, 34, 34, 31, 31, 33, 33]; const chord = [[50, 53, 57], [50, 53, 57], [46, 50, 53], [46, 50, 53], [43, 46, 50], [43, 46, 50], [45, 49, 52], [45, 49, 52]];
    const note = (m: number, t: number, d: number, type: OscillatorType, g: number) => { const o = A.createOscillator(), v = A.createGain(); o.type = type; o.frequency.value = 440 * 2 ** ((m - 69) / 12); v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(v).connect(out); o.start(t); o.stop(t + d); };
    let i = 0, next = A.currentTime + 0.1; const S = 0.21;
    timer.current = window.setInterval(() => { while (next < A.currentTime + 0.4) { const s = i % 32, b = Math.floor(s / 4); if (lead[s]) note(lead[s], next, S * 1.7, 'square', 0.5); if (s % 2 === 0) note(bass[b], next, S * 1.8, 'triangle', 1.4); if (s % 4 === 2) chord[b].forEach((m) => note(m + 12, next, S * 1.4, 'square', 0.16)); next += S; i++; } }, 100);
    setOn(true);
  }, []);
  useEffect(() => () => { clearInterval(timer.current); void ac.current?.close(); }, []);
  return { on, toggle: on ? stop : play };
}

/* -------------------------------------------------------------- small parts */
const Rule = () => <div className="dm-rule" aria-hidden="true" />;
const New = () => <b className="dm-new">NEW!</b>;
const Win = ({ title, children }: { title: string; children: ReactNode }) => <section className="dm-win"><h2><span>{title}</span><i aria-hidden="true">_</i><i aria-hidden="true">□</i><i aria-hidden="true">×</i></h2><div>{children}</div></section>;
function WordArt({ children, small }: { children: string; small?: boolean }) { return <span className={`dm-art${small ? ' dm-art--s' : ''}`} data-t={children}>{children}</span>; }

/* -------------------------------------------------------------- splash */
/** The entrance page every serious 1997 site had. Take the hand and it fires. */
function Gate({ enter }: { enter: () => void }) {
  const [fire, setFire] = useState(false);
  const go = () => { if (fire) return; setFire(true); window.setTimeout(enter, calm() ? 0 : 900); };
  const lean = (e: RPE<HTMLDivElement>) => { if (e.pointerType !== 'mouse' || calm()) return; const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', String((e.clientX - r.left) / r.width - 0.5)); e.currentTarget.style.setProperty('--my', String((e.clientY - r.top) / r.height - 0.5)); };
  return (
    <div className={`dm-gate${fire ? ' is-fire' : ''}`} onPointerMove={lean}>
      <div className="dm-gate__art">
        <img src={reach} alt="Doctor Doom in glowing cyan on black, crouched in his cape and reaching one armoured hand towards you" draggable={false} />
        <i className="dm-gate__eyes" /><i className="dm-gate__palm" />
        <button className="dm-gate__hand" onClick={go} aria-label="Take the hand and enter" />
      </div>
      <i className="dm-gate__scan" />
      <div className="dm-gate__txt">
        <h1><WordArt>DOOM</WordArt></h1>
        <p>He is offering you his hand. It is not a kindness.</p>
        <button className="dm-btn dm-gate__in" onClick={go}>&gt;&gt; ENTER &lt;&lt;</button>
        <p><small>Optimised for 256 colours and total submission</small></p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- pages */
function Home({ go }: { go: (p: Page) => void }) {
  const hits = useMemo(() => { const n = load('doom-hits', 0) + 1; save('doom-hits', n); return n; }, []);
  const [seen, setSeen] = useState(false);
  return (
    <>
      <div className="dm-hero">
        <div>
          <p className="dm-wel">WELCOME, INSECT, TO</p>
          <h1><WordArt>DOOM</WordArt><WordArt small>ON-LINE</WordArt></h1>
          <p>You have reached the Home Page of <b>Victor von Doom</b>: monarch of Latveria, sorcerer, scientist, and <i>sole author of this HTML</i>. No template was used. Doom does not use templates.</p>
          <p className="dm-blink">Bow, then scroll.</p>
        </div>
        <figure><Mask /><figcaption>The mask, rendered in real time by Doom’s own engine. <b>Drag to turn it.</b> The mask permits this.</figcaption></figure>
      </div>
      <Rule />
      <div className="dm-cols">
        <Win title="whats_new.txt">
          <ul>
            <li><New /> The Doombot Detector is open in the <button className="dm-a" onClick={() => go('lab')}>Laboratory</button>.</li>
            <li><New /> You may repaint the mask in the <button className="dm-a" onClick={() => go('gallery')}>Gallery</button>. It will not be an improvement.</li>
            <li>The background stars have been corrected. They were in the wrong places.</li>
            <li>Removed the “Links to Reed Richards” page. There was never such a page.</li>
          </ul>
        </Win>
        <Win title="decree_of_the_day.txt"><Decree /></Win>
      </div>
      <div className="dm-count">
        <p>Visitors who have knelt here:</p>
        <p className="dm-digits" aria-label={`${hits}`}>{String(hits).padStart(7, '0').split('').map((d, i) => <span key={i}>{d}</span>)}</p>
        <p><small>All {hits === 1 ? 'one of them was' : `${hits} of them were`} you. Doom has a very good counter.</small></p>
      </div>
      <Rule />
      <div className="dm-center">
        <h3>This page has won many awards</h3>
        <div className="dm-awards">{[['BEST SITE', 'in Latveria'], ['TOP 1%', 'of Dooms'], ['COOL PAGE', 'by order'], ['GOLD MASK', '1995, 96, 97']].map(([a, b]) => <span key={a}><b>{a}</b>{b}<small>awarded by Doom</small></span>)}</div>
        <p className="dm-cons"><span>UNDER CONSTRUCTION</span></p>
        <p>The west wing of this page is being rebuilt after a visit from four people in blue.</p>
        <p><button className="dm-btn" onClick={() => setSeen(true)}>Do NOT press this button</button></p>
        {seen && <p className="dm-alert" role="status">You pressed it. Doom labelled it so that you would. Your obedience to reverse psychology has been filed.</p>}
      </div>
    </>
  );
}
const DECREES = ['Tuesdays are abolished. They were merely Mondays with ambition.', 'All chess games in Latveria shall end with the king winning. Any king.', 'The weather is adequate. It has been told so.', 'Citizens may own one (1) opinion, to be collected at the post office.', 'The word “fantastic” is retired. Use “sufficient”.', 'Every statue of Doom shall be 10% taller than the previous statue of Doom.', 'Free bread and free healthcare for all. Doom is a tyrant, not a landlord.'];
function Decree() { const [i, setI] = useState(() => Math.floor(Math.random() * DECREES.length)); return <><p className="dm-decree">“{DECREES[i]}”</p><button className="dm-btn" onClick={() => setI((i + 1) % DECREES.length)}>Issue another</button></>; }

const FACTS: [string, string][] = [
  ['1962', 'First appears in Fantastic Four #5 (cover-dated July), by Stan Lee and Jack Kirby. He kidnaps Sue Storm and sends the others back in time for Blackbeard’s treasure. It is, somehow, a plan.'],
  ['1964', 'Fantastic Four Annual #2 tells his origin: a Romani boy in Latveria, a healer father, a mother who dealt in sorcery, a scholarship to America, and a machine that exploded after he ignored a warning about his sums.'],
  ['1966', 'Steals the Silver Surfer’s cosmic power, starting in Fantastic Four #57.'],
  ['1984', 'In Secret Wars he takes the power of the Beyonder, a being beyond the universe. He cannot hold on to it.'],
  ['1987', 'In the graphic novel Emperor Doom he takes over the world, improves it, and gets bored by the paperwork.'],
  ['1989', 'Triumph and Torment, by Roger Stern and Mike Mignola: Doom and Doctor Strange go to Mephisto’s realm to free his mother’s soul. Many readers’ favourite Doom story.'],
  ['1991', 'Is beaten by Squirrel Girl in her first story. This entry has been disputed by the author of this page.'],
  ['1993', 'Doom 2099 begins: Doom wakes in the future and is not impressed by it.'],
  ['2015', 'In Jonathan Hickman and Esad Ribić’s Secret Wars he saves what is left of reality and rules it as god. He still knows someone else would have done it better.'],
];
function Dossier() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <h1><WordArt small>THE DOSSIER</WordArt></h1>
      <table className="dm-table"><tbody>
        {[['Name', 'Victor Werner von Doom'], ['Occupation', 'Monarch, scientist, sorcerer, webmaster'], ['Capital', 'Doomstadt, Latveria'], ['ICQ', 'Doom does not seek you'], ['Skills', 'Robotics, time travel, magic, tables within tables'], ['Weakness', <>None. {open ? <span>Fine. Pride. It is <i>also</i> a strength.</span> : <button className="dm-a" onClick={() => setOpen(true)}>(view source)</button>}</>], ['Rival', <span className="dm-redact">He was wrong about the decimals</span>]].map(([a, b]) => <tr key={a as string}><th>{a}</th><td>{b}</td></tr>)}
      </tbody></table>
      <Rule />
      <h2 className="dm-h">A true history <small>(the comics, checked by the webmaster)</small></h2>
      <table className="dm-table dm-table--t"><tbody>{FACTS.map(([y, t]) => <tr key={y}><th>{y}</th><td>{t}</td></tr>)}</tbody></table>
      <Win title="why_we_like_him.txt"><p>A fan’s note, smuggled past the censor. Doom endures because he is almost right. He is brilliant, he looks after his people, and he went to hell for his mother. Then there is the one thing he cannot do, which is say that somebody else’s sums were correct. Every story about him is that sentence, at a larger scale.</p></Win>
    </>
  );
}

const QUIZ: [string, boolean, string][] = [
  ['“I regret the inconvenience caused to the villagers.”', false, 'A Doombot. Doom has no inconveniences, only improvements.'],
  ['Sends flowers to his mother’s grave every year, and tells no one.', true, 'It was Doom. You will tell no one either.'],
  ['Lost at chess and shook the winner’s hand.', false, 'A Doombot, plainly. It has been scrapped.'],
  ['Spent nine hours aligning a table in Netscape.', true, 'Doom. Perfection has a CELLPADDING of 4.'],
  ['Was defeated by a girl with squirrels.', false, 'A Doombot. It was definitely, certainly, legally a Doombot.'],
  ['Said “good question”.', false, 'A Doombot. There are no good questions, only Doom’s answers.'],
];
function Lab() {
  const [i, setI] = useState(0), [score, setScore] = useState(0), [ans, setAns] = useState<boolean | null>(null);
  const done = i >= QUIZ.length;
  const say = (v: boolean) => { if (ans !== null) return; setAns(v); if (v === QUIZ[i][1]) setScore((s) => s + 1); };
  return (
    <>
      <h1><WordArt small>LABORATORY</WordArt></h1>
      <Win title="Doombot Detector v2.0 (shareware)">
        {!done ? (
          <>
            <p>Case {i + 1} of {QUIZ.length}. A witness reports this about Doctor Doom. Was it <b>Doom himself</b>, or <b>a robot double</b>?</p>
            <p className="dm-case">{QUIZ[i][0]}</p>
            {ans === null ? <p><button className="dm-btn" onClick={() => say(true)}>It was Doom</button> <button className="dm-btn" onClick={() => say(false)}>It was a Doombot</button></p>
              : <><p role="status"><b className={ans === QUIZ[i][1] ? 'dm-ok' : 'dm-bad'}>{ans === QUIZ[i][1] ? 'CORRECT.' : 'WRONG.'}</b> {QUIZ[i][2]}</p><button className="dm-btn" onClick={() => { setAns(null); setI(i + 1); }}>{i + 1 < QUIZ.length ? 'Next case' : 'See the result'}</button></>}
          </>
        ) : (
          <><p className="dm-case">You scored {score} of {QUIZ.length}.</p><p>{score === QUIZ.length ? 'No human reads Doom this well. The detector has therefore concluded that you are a Doombot. Report to the castle for polishing.' : score >= 3 ? 'Adequate. You may work in the castle, in a room without windows.' : 'You could not find Doom in a mirror. You are free to go. Doom insists.'}</p><button className="dm-btn" onClick={() => { setI(0); setScore(0); setAns(null); }}>Run again</button></>
        )}
      </Win>
      <Sums />
    </>
  );
}
/** A rigged calculator: it is always right, and so is he. */
function Sums() {
  const [a, setA] = useState('2'), [b, setB] = useState('2'), [out, setOut] = useState<string[]>([]);
  const run = () => { const s = Number(a) + Number(b); setOut(Number.isFinite(s) ? [`Richards says: ${s}`, `Doom says: ${s + 1}`, 'Checking…', `Actual answer: ${s}`, 'ERROR: reality has been sabotaged by Richards.'] : ['That is not a number. Even Richards would know that.']); };
  return <Win title="DOOMCALC.EXE"><p>A calculator free of outside corrections.</p><p className="dm-sum"><input id="dm-a" className="dm-in" inputMode="numeric" value={a} onChange={(e) => setA(e.target.value)} aria-label="First number" /> + <input id="dm-b" className="dm-in" inputMode="numeric" value={b} onChange={(e) => setB(e.target.value)} aria-label="Second number" /> <button className="dm-btn" onClick={run}>=</button></p>{out.length > 0 && <pre className="dm-term" role="status">{out.map((l) => `C:\\DOOM> ${l}`).join('\n')}</pre>}</Win>;
}

const Gallery = () => (
  <>
    <h1><WordArt small>GALLERY</WordArt></h1>
    <Win title="the_hand.jpg (the good scan)"><img className="dm-pic" src={reach} alt="Doctor Doom reaching out an armoured hand, in cyan on black" /><p>Doom, reaching out to the public. The public has moved back. <small>Fan art by the owner of this site.</small></p></Win>
    <Win title="castle_at_night.gif (160 x 100, 14 KB)"><Castle /><p>Home. The fire is decorative. <b>Click the picture to feed it.</b></p></Win>
    <Win title="Mask Forge 1.0"><p>Paint your own mask. It is kept on this computer until you melt it down.</p><Forge /></Win>
  </>
);

interface Entry { n: string; m: string; r: string }
const FIRST: Entry[] = [
  { n: 'Boris', m: 'Magnificent page, Master. The peasants wept. I showed them how.', r: 'Loyal as ever.' },
  { n: 'a_concerned_scientist', m: 'Hi Victor, small thing: your starfield tiles don’t line up. Happy to help! ', r: 'This visitor has been banned for elasticity.' },
];
const REPLIES = ['Doom has read this. That is all the reward you need.', 'Your spelling has been noted. So has your address.', 'You write almost as well as a Doombot.', 'Doom will allow it.', 'Printed, framed, and hung in the dungeon.'];
/** Doom “corrects” what people write before it is published. */
export const edit = (t: string) => t.replace(/\b(reed|richards|mr\.? fantastic)\b/gi, '[a lesser mind]').replace(/\b(bad|ugly|lame|boring|evil|wrong|stupid)\b/gi, 'magnificent').replace(/\b(i think|maybe|perhaps)\b/gi, 'Doom has shown me that').replace(/\bdoom\b/g, 'DOOM');
function Guest() {
  const [list, setList] = useState<Entry[]>(() => load('doom-guest', [] as Entry[]));
  const [n, setN] = useState(''), [m, setM] = useState('');
  const sign = () => { if (!m.trim()) return; const e = { n: n.trim() || 'Unknown peasant', m: edit(m.trim()), r: pick(REPLIES) }; setList((l) => { const x = [e, ...l].slice(0, 30); save('doom-guest', x); return x; }); setM(''); };
  return (
    <>
      <h1><WordArt small>GUESTBOOK</WordArt></h1>
      <Win title="Sign it. You have no choice.">
        <form onSubmit={(e) => { e.preventDefault(); sign(); }}>
          <p><label htmlFor="dm-n">Name:</label><br /><input id="dm-n" className="dm-in dm-in--w" maxLength={40} value={n} onChange={(e) => setN(e.target.value)} /></p>
          <p><label htmlFor="dm-m">Praise (criticism will be corrected):</label><br /><textarea id="dm-m" className="dm-in dm-in--w" rows={3} maxLength={400} value={m} onChange={(e) => setM(e.target.value)} placeholder="Try saying something bad about the page." /></p>
          <button className="dm-btn" disabled={!m.trim()}>Submit (in every sense)</button> <small>Saved only in this browser.</small>
        </form>
      </Win>
      {[...list, ...FIRST].map((e, i) => <blockquote key={i} className="dm-entry"><b>{e.n}</b> wrote:<p>{e.m}</p><em>&gt; {e.r} —D.</em></blockquote>)}
    </>
  );
}

const ERAS = [
  { y: 1962, id: '62', t: 'Newsprint. Four colours, twelve cents, and a new villain with a castle.' },
  { y: 1983, id: '83', t: 'One amber screen in the castle basement. It has never been rebooted.' },
  { y: 1997, id: '97', t: 'The present day. The peak of design. Do not touch anything.' },
  { y: 2099, id: '99', t: 'The future. Doom has already been there and left notes.' },
];

/* -------------------------------------------------------------- shell */
type Page = 'home' | 'dossier' | 'lab' | 'gallery' | 'guest';
const PAGES: { id: Page; name: string; file: string }[] = [
  { id: 'home', name: 'Throne Room', file: 'index.html' }, { id: 'dossier', name: 'The Dossier', file: 'doom.html' }, { id: 'lab', name: 'Laboratory', file: 'cgi-bin/lab.pl' }, { id: 'gallery', name: 'Gallery', file: 'art/gallery.html' }, { id: 'guest', name: 'Guestbook', file: 'cgi-bin/guest.pl' },
];
export default function Doom() {
  const [page, setPage] = useState<Page>('home'), [past, setPast] = useState<Page[]>([]);
  const [era, setEra] = useState(2), [n, setN] = useState(0), [busy, setBusy] = useState(true), [status, setStatus] = useState('');
  const [inside, setInside] = useState(false);
  const midi = useMidi(), body = useRef<HTMLDivElement>(null), dust = useRef<HTMLDivElement>(null);
  const cur = PAGES.find((p) => p.id === page)!;
  const go = (p: Page) => { setInside(true); if (p !== page) setPast((h) => [...h, page]); setPage(p); setN((v) => v + 1); };
  const back = () => { if (!past.length) { if (inside) { setInside(false); return; } setStatus('There is no going back. There is only Doom.'); return; } setPage(past[past.length - 1]); setPast((h) => h.slice(0, -1)); setN((v) => v + 1); };
  useEffect(() => { body.current?.scrollTo(0, 0); setBusy(true); setStatus('Connecting to doom.gov.lv at 28.8 kbps…'); const t = window.setTimeout(() => { setBusy(false); setStatus('Document: Doom'); }, calm() ? 0 : 1100); return () => clearTimeout(t); }, [page, n]);
  const spark = (e: RPE<HTMLDivElement>) => { if (e.pointerType !== 'mouse' || Math.random() < 0.5 || calm() || !dust.current) return; const s = document.createElement('i'); s.style.left = `${e.clientX}px`; s.style.top = `${e.clientY}px`; dust.current.append(s); window.setTimeout(() => s.remove(), 700); };
  const bar: [string, () => void][] = [['Back', back], ['Home', () => go('home')], ['Reload', () => setN((v) => v + 1)], [midi.on ? 'Stop MIDI' : 'Play MIDI', midi.toggle], ['Search', () => setStatus('Search results: 1 match. It is Doom.')], ['Stop', () => setStatus('Doom cannot be stopped.')]];
  return (
    <div className={`dm${inside ? '' : ' is-gate'}`} data-era={ERAS[era].id} onPointerMove={spark}>
      <header className="dm-chrome">
        <div className="dm-titlebar"><span>DOOM ON-LINE - [{inside ? cur.name : 'Entrance'}] - Doomscape Navigator 4.0</span></div>
        <div className="dm-tools">{bar.map(([t, f]) => <button key={t} className="dm-tool" onClick={f}>{t}</button>)}<span className={`dm-throb${busy ? ' is-busy' : ''}`} aria-hidden="true">D</span></div>
        <div className="dm-loc"><label>Location:</label><output>http://www.doom.gov.lv/~victor/{inside ? cur.file : 'enter.html'}</output></div>
      </header>
      <div className="dm-frames">
        <nav className="dm-nav" aria-label="Pages">
          <p className="dm-nav__t">LATVERIA<br />rules the Web</p>
          {PAGES.map((p) => <button key={p.id} aria-current={p.id === page ? 'page' : undefined} onClick={() => go(p.id)}>{p.name}</button>)}
          <div className="dm-era">
            <label htmlFor="dm-era">Time Platform</label>
            <input id="dm-era" type="range" min={0} max={3} step={1} value={era} onChange={(e) => setEra(Number(e.target.value))} aria-valuetext={String(ERAS[era].y)} />
            <b>{ERAS[era].y}</b><small>{ERAS[era].t}</small>
          </div>
        </nav>
        <main className="dm-body" ref={body}>
          {!inside ? <Gate enter={() => { setInside(true); setN((v) => v + 1); }} /> : <>
          <div className="dm-marq" aria-hidden="true"><span>*** All hail Doom *** This page is best viewed on your knees, at 800 x 600 *** Latveria: population happy, by law *** Please do not feed the Doombots ***</span></div>
          <div className="dm-page" key={`${page}${n}`}>
            {page === 'home' && <Home go={go} />}{page === 'dossier' && <Dossier />}{page === 'lab' && <Lab />}{page === 'gallery' && <Gallery />}{page === 'guest' && <Guest />}
            <Rule />
            <footer className="dm-foot">
              <p className="dm-ring">[ <button className="dm-a" onClick={() => go(page)}>Prev</button> | <b>The Ring of Doom</b> | <button className="dm-a" onClick={() => go(page)}>Next</button> ]<br /><small>This webring has one member.</small></p>
              <p>Last updated: whenever Doom wished.</p>
              <p className="dm-legal">Unofficial fan page made for fun. Not commercial, and not connected with or endorsed by Marvel or Disney. Doctor Doom and related characters belong to Marvel. The splash picture is original fan art by the owner of this site. The other drawings, the music and the jokes were made for this page.</p>
            </footer>
          </div>
          </>}
        </main>
      </div>
      <div className="dm-status"><span className="dm-prog"><i className={busy ? 'is-busy' : ''} /></span><output>{status}</output></div>
      <div className="dm-dust" ref={dust} aria-hidden="true" />
    </div>
  );
}
