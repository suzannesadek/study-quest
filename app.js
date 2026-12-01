/* Study Quest — fun spaced-repetition study app. No server needed. */
(() => {
const WEEKS = window.STUDY_WEEKS || [];
const $ = s => document.querySelector(s);
const app = $("#app");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`; };
const dayNum = s => Math.floor(new Date(s + "T12:00:00").getTime() / 864e5);
const INTERVALS = [0, 1, 2, 4, 7, 14]; // Leitner box → days until next review
const SONG_KEYS = /\b(Ig[AMGDE]|IL-\d+|TH\d+|CD\d+|B7|FOXP3|TGF-beta|IFN-gamma|CCR9|CXCL8|MHC|pTreg|Treg|NK|ADCC|RhoGAM|TLRs?|IBD|[Aa]nergy|[Nn]eutrophils?|[Mm]acrophages?|[Pp]entamer|dimer|placenta|celiac|Peyer's|lamina propria|CD103|M cells|[Cc]omplement|tolerance|degranulat\w*)\b/g;
const LEVELS = ["Plaque Scraper","Floss Boss","Enamel Expert","Molar Master","Crown Champion","Root Canal Royalty","Dr. Brilliant"];

/* ---------- storage ---------- */
const G = load("sq_global", { xp: 0, streak: 0, last: "", week: WEEKS[0] && WEEKS[0].id });
function load(k, d) { try { return Object.assign(d, JSON.parse(localStorage.getItem(k) || "{}")); } catch (e) { return d; } }
function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
let W = WEEKS.find(w => w.id === G.week) || WEEKS[0];
let S = loadWeekState();
function loadWeekState() { return load("sq_" + (W && W.id), { start: todayStr(), boxes: {}, done: {}, best: {}, mistakes: [] }); }
function saveAll() { save("sq_global", G); save("sq_" + W.id, S); renderStats(); }

function touchStreak() {
  const t = todayStr();
  if (G.last === t) return;
  G.streak = G.last && dayNum(t) - dayNum(G.last) === 1 ? G.streak + 1 : 1;
  G.last = t;
}
function addXP(n, msg) { G.xp += n; touchStreak(); saveAll(); if (msg) toast(`${msg} +${n} ⭐`); }
function level() { const i = Math.min(LEVELS.length - 1, Math.floor(Math.sqrt(G.xp / 60))); return { i, name: LEVELS[i], next: Math.pow(i + 1, 2) * 60 }; }
function renderStats() { $("#streakPill").textContent = "🔥 " + G.streak; $("#xpPill").textContent = "⭐ " + G.xp; }

/* ---------- card helpers ---------- */
const allCards = () => W.decks.flatMap(d => d.cards.map((c, i) => ({ ...c, key: d.id + ":" + i, deck: d })));
const deckCards = id => allCards().filter(c => c.deck.id === id);
const box = c => (S.boxes[c.key] || { b: 0, due: 0 });
const isDue = c => box(c).due <= dayNum(todayStr());
const mastery = cards => cards.length ? Math.round(100 * cards.filter(c => box(c).b >= 3).length / cards.length) : 0;
function grade(c, ok) {
  const cur = box(c); const b = ok ? Math.min(5, cur.b + 1) : 0;
  S.boxes[c.key] = { b, due: dayNum(todayStr()) + INTERVALS[b] };
}
function addMistake(text, answer) {
  S.mistakes = S.mistakes.filter(m => m.q !== text);
  S.mistakes.unshift({ q: text, a: answer });
  S.mistakes = S.mistakes.slice(0, 60);
}
function ring(p) { return `<div class="ring" style="background:conic-gradient(var(--mint) ${p * 3.6}deg,#ece8ff 0)"><span>${p}%</span></div>`; }

/* ---------- plan ---------- */
function buildPlan() {
  if (W.plan) return W.plan;
  const days = [];
  W.decks.forEach((d, i) => {
    const tasks = [];
    if (i > 0) tasks.push({ k: "cards:due", t: "🔁 Warm-up: review cards that are due (2 min)" });
    tasks.push({ k: "cards:" + d.id, t: `${d.emoji} Learn flashcards: ${d.name}` });
    if (W.songs[i]) tasks.push({ k: "song:" + i, t: `🎤 Sing it: “${W.songs[i].title}”` });
    tasks.push({ k: "speed:" + d.id, t: `⚡ 60-second Speed Round: ${d.name}` });
    days.push({ title: `${d.emoji} ${d.name}`, tasks });
  });
  days.push({ title: "🎮 Game Day", tasks: [
    { k: "cards:due", t: "🔁 Review due cards" },
    ...W.match.map((m, i) => ({ k: "match:" + i, t: `🧩 Match: ${m.name}` })),
    { k: "tf", t: "✅❌ True/False Lightning" } ]});
  days.push({ title: "📝 Practice Exam", tasks: [
    { k: "cards:due", t: "🔁 Review due cards" },
    { k: "tricks", t: "🧠 Read Trick Questions & Mnemonics" },
    { k: "quiz", t: "📝 Full Quiz — aim for 90%+" },
    { k: "mistakes", t: "🩹 Redo your mistakes" } ]});
  days.push({ title: "👑 Boss Battle", tasks: [
    { k: "cards:due", t: "🔁 Final review of due cards" },
    { k: "speed:all", t: "⚡ Speed Round: EVERYTHING" },
    { k: "boss", t: "🦠 Defeat the Pathogen King" } ]});
  return days;
}
const plan = () => buildPlan();
const todayIdx = () => Math.max(0, Math.min(plan().length - 1, dayNum(todayStr()) - dayNum(S.start)));
function complete(k) {
  const p = plan();
  const order = [todayIdx(), ...p.map((_, i) => i)];
  for (const di of order) {
    const ti = p[di].tasks.findIndex(t => t.k === k);
    if (ti >= 0 && !S.done[di + "-" + ti]) { S.done[di + "-" + ti] = 1; break; }
  }
  saveAll();
}
function taskHref(k) {
  const [a, b] = k.split(":");
  return { cards: `#cards/${b}`, speed: `#speed/${b}`, song: `#songs`, match: `#match/${b}`, tf: "#tf", quiz: "#quiz", mistakes: "#mistakes", boss: "#boss", tricks: "#tricks" }[a] || "#home";
}

/* ---------- views ---------- */
const views = {
  home() {
    const p = plan(), ti = todayIdx(), lv = level(), all = allCards();
    const due = all.filter(isDue).length;
    let countdown = "";
    if (W.examDate) {
      const n = dayNum(W.examDate) - dayNum(todayStr());
      countdown = n >= 0 ? `<span class="pill" style="background:#ffe9ea;color:var(--red)">📅 Exam in ${n} day${n === 1 ? "" : "s"}</span>` : "";
    }
    const weekSel = WEEKS.length > 1 ? `<select id="weekSel">${WEEKS.map(w => `<option value="${w.id}" ${w.id === W.id ? "selected" : ""}>${esc(w.title)} — ${esc(w.dates || "")}</option>`).join("")}</select>` : "";
    return `
      <div class="card hero">
        <div class="row" style="justify-content:space-between">
          <div><div class="muted small">${esc(W.dates || "")}</div><h1>${esc(W.title)}</h1><div class="muted">${esc(W.subtitle || "")}</div></div>
          ${ring(mastery(all))}
        </div>
        <div class="row" style="margin-top:10px">${countdown}<span class="pill" style="background:#efecff;color:var(--brand)">🏅 ${lv.name}</span><span class="pill" style="background:#e2fbf3;color:#139c76">🔁 ${due} cards due</span></div>
        ${weekSel ? `<div style="margin-top:10px">${weekSel}</div>` : ""}
      </div>
      <div class="row"><a class="btn pink block" href="${taskHref(nextTask().k)}">▶ Continue: ${esc(nextTask().t)}</a></div>
      <h2>Your ${p.length}-day game plan</h2>
      ${p.map((d, di) => {
        const doneN = d.tasks.filter((_, j) => S.done[di + "-" + j]).length;
        return `<div class="card day ${di === ti ? "today" : ""} ${doneN === d.tasks.length ? "done" : ""}">
          <div class="row" style="justify-content:space-between"><h3>Day ${di + 1} · ${esc(d.title)}</h3><span class="small muted">${di === ti ? "👉 TODAY · " : ""}${doneN}/${d.tasks.length}</span></div>
          ${d.tasks.map((t, j) => `<div class="task ${S.done[di + "-" + j] ? "ok" : ""}">
            <span class="chk" data-chk="${di}-${j}">${S.done[di + "-" + j] ? "✓" : ""}</span>
            <span class="lbl">${esc(t.t)}</span>
            <a class="btn sm ghost" href="${taskHref(t.k)}">Go</a></div>`).join("")}
        </div>`; }).join("")}
      ${W.notTested ? `<div class="card small"><b>🚫 Not on the exam:</b> ${esc(W.notTested)}</div>` : ""}
      <div class="card small muted center">
        Plan started ${esc(S.start)} · <a href="#" id="restartPlan">Restart plan from today</a> · <a href="#" id="resetAll">Reset all progress</a>
      </div>`;
  },

  cards(arg) {
    if (!arg) {
      const all = allCards();
      return `<h1>🃏 Flashcards</h1><p class="muted">Tap a card to flip. Be honest — “Again” cards come back until you nail them, and mastered cards return in 1, 2, 4, 7 and 14 days so they stick.</p>
      <a class="tile" href="#cards/due" style="margin-bottom:12px"><div class="row"><span class="em">🔁</span><div style="flex:1"><b>Review what's due</b><span class="muted small">${all.filter(isDue).length} cards ready</span></div></div></a>
      <div class="grid">${W.decks.map(d => { const cs = deckCards(d.id); return `<a class="tile" href="#cards/${d.id}"><div class="row" style="justify-content:space-between"><span class="em">${d.emoji}</span>${ring(mastery(cs))}</div><b>${esc(d.name)}</b><span class="muted small">${cs.length} cards</span></a>`; }).join("")}</div>`;
    }
    let pool = arg === "due" ? allCards().filter(isDue) : arg === "all" ? allCards() : deckCards(arg);
    if (arg !== "due") pool = pool.slice().sort((a, b) => box(a).b - box(b).b || (isDue(b) - isDue(a)));
    if (!pool.length) return `<div class="card center"><div class="big">🎉</div><h2>Nothing due right now!</h2><p class="muted">Come back tomorrow, or practice a deck anyway.</p><a class="btn" href="#cards">Pick a deck</a></div>`;
    const queue = shuffle(pool.slice(0, 25));
    const total = queue.length; let right = 0, flips = 0;
    setTimeout(() => {
      const draw = () => {
        if (!queue.length) {
          complete("cards:" + arg); addXP(10 + right * 2, "Deck done!"); confetti();
          app.innerHTML = `<div class="card center"><div class="big">🏆</div><h2>Deck complete!</h2><p>${total} cards · ${flips} flips</p><a class="btn" href="#cards">More cards</a> <a class="btn ghost" href="#home">Back to plan</a></div>`;
          return;
        }
        const c = queue[0];
        $("#fcCount").textContent = `${total - queue.length} / ${total} cleared`;
        $("#fcBar").style.width = (100 * (total - queue.length) / total) + "%";
        $("#fcQ").textContent = c.q; $("#fcA").textContent = c.a;
        $("#fcDeck").textContent = c.deck.emoji + " " + c.deck.name;
        $("#flip").classList.remove("on"); $("#fcBtns").style.visibility = "hidden";
      };
      $("#flip").onclick = () => { $("#flip").classList.toggle("on"); $("#fcBtns").style.visibility = "visible"; flips++; };
      $("#fcAgain").onclick = () => { const c = queue.shift(); grade(c, false); queue.splice(Math.min(3, queue.length), 0, c); saveAll(); draw(); };
      $("#fcGot").onclick = () => { const c = queue.shift(); grade(c, true); right++; saveAll(); draw(); };
      document.onkeydown = e => { if (location.hash.indexOf("#cards/") !== 0) return; if (e.key === " ") { e.preventDefault(); $("#flip").click(); } if (e.key === "ArrowLeft") $("#fcAgain").click(); if (e.key === "ArrowRight") $("#fcGot").click(); };
      draw();
    });
    return `<div class="row" style="justify-content:space-between"><a href="#cards">← Decks</a><span class="small muted" id="fcCount"></span></div>
      <div class="bar" style="margin-top:8px"><i id="fcBar" style="width:0"></i></div>
      <div class="flip" id="flip"><div class="inner">
        <div class="face front"><span class="tag" id="fcDeck"></span><div id="fcQ"></div><div class="small muted" style="margin-top:14px">tap to flip</div></div>
        <div class="face back"><span class="tag">answer</span><div id="fcA"></div></div>
      </div></div>
      <div class="row" id="fcBtns" style="visibility:hidden"><button class="btn red" style="flex:1" id="fcAgain">😅 Again</button><button class="btn mint" style="flex:1" id="fcGot">✅ Got it</button></div>
      <p class="small muted center">Keyboard: space = flip · ← again · → got it</p>`;
  },

  games() {
    const b = S.best;
    const t = (href, em, name, desc) => `<a class="tile" href="${href}"><span class="em">${em}</span><b>${name}</b><span class="muted small">${desc}</span></a>`;
    return `<h1>🎮 Games</h1>
      <div class="grid">
        ${t("#speed/all", "⚡", "Speed Round", `60 seconds, build combos${b["speed:all"] ? ` · best ${b["speed:all"]}` : ""}`)}
        ${t("#tf", "✅", "True/False Lightning", `Swipe-fast facts${b.tf ? ` · best ${b.tf}` : ""}`)}
        ${t("#quiz", "📝", "Practice Quiz", `${W.quiz.length} exam-style questions${b.quiz ? ` · best ${b.quiz}%` : ""}`)}
        ${t("#boss", "🦠", "Boss Battle", `3 lives vs the Pathogen King${b.boss ? " · 👑 defeated" : ""}`)}
        ${t("#mistakes", "🩹", "Mistake Fixer", `${S.mistakes.length} things to fix`)}
      </div>
      <h2>🧩 Matching</h2>
      <div class="grid">${W.match.map((m, i) => t(`#match/${i}`, "🧩", esc(m.name), b["match:" + i] ? `best ${b["match:" + i]}s` : `${m.pairs.length} pairs`)).join("")}</div>
      <h2>⚡ Speed by topic</h2>
      <div class="grid">${W.decks.map(d => t(`#speed/${d.id}`, d.emoji, esc(d.name), b["speed:" + d.id] ? `best ${b["speed:" + d.id]}` : "60-sec round")).join("")}</div>`;
  },

  speed(arg) {
    const pool = arg === "all" || !arg ? allCards() : deckCards(arg);
    let time = 60, score = 0, combo = 0, timer, alive = true;
    const next = () => {
      if (!alive || !$("#spQ")) return;
      const c = pool[Math.floor(Math.random() * pool.length)];
      const others = shuffle(pool.filter(x => x.a !== c.a)).slice(0, 3).map(x => x.a);
      const opts = shuffle([c.a, ...others]);
      $("#spQ").textContent = c.q;
      $("#spC").innerHTML = opts.map(o => `<button class="choice">${esc(o)}</button>`).join("");
      [...$("#spC").children].forEach(btn => btn.onclick = () => {
        if (!alive) return;
        if (btn.textContent === c.a) { combo++; score += combo >= 3 ? 2 : 1; btn.classList.add("right"); }
        else { combo = 0; time = Math.max(0, time - 3); btn.classList.add("wrong"); grade(c, false); addMistake(c.q, c.a); }
        $("#spS").textContent = score; $("#spCombo").textContent = combo >= 3 ? `🔥 x2 combo (${combo})` : "";
        setTimeout(next, 250);
      });
    };
    const end = () => {
      alive = false; clearInterval(timer);
      const k = "speed:" + (arg || "all"); const rec = score > (S.best[k] || 0);
      if (rec) S.best[k] = score;
      complete(k); addXP(5 + score, rec ? "New record!" : "Nice round!"); if (rec) confetti();
      app.innerHTML = `<div class="card center"><div class="big">⚡ ${score}</div><h2>${rec ? "🏆 NEW HIGH SCORE!" : "Time's up!"}</h2><p class="muted">Best: ${S.best[k] || score}</p><a class="btn" href="#speed/${arg || "all"}">Again!</a> <a class="btn ghost" href="#games">Games</a></div>`;
    };
    setTimeout(() => {
      timer = setInterval(() => { time -= .1; $("#spT").style.width = (time / 60 * 100) + "%"; $("#spTime").textContent = Math.ceil(time) + "s"; if (time <= 0) end(); }, 100);
      cleanup.push(() => clearInterval(timer));
      next();
    });
    return `<div class="row" style="justify-content:space-between"><a href="#games">← Games</a><b id="spTime">60s</b></div>
      <div class="timer"><i id="spT" style="width:100%"></i></div>
      <div class="row" style="justify-content:space-between"><span>Score: <b id="spS">0</b></span><span class="combo" id="spCombo"></span></div>
      <div class="card"><h3 id="spQ"></h3><div class="choices" id="spC"></div></div>
      <p class="small muted center">Wrong answer = −3 seconds. 3 right in a row = double points!</p>`;
  },

  tf() {
    const items = shuffle(W.tf); let i = 0, score = 0, time = 45, timer;
    const show = () => {
      if (!$("#tfS")) return;
      if (i >= items.length || time <= 0) return end();
      $("#tfS").textContent = items[i].s; $("#tfWhy").innerHTML = "";
    };
    const answer = v => {
      if (i >= items.length) return;
      const it = items[i]; const ok = v === it.t;
      if (ok) score++; else { addMistake(it.s, (it.t ? "TRUE — " : "FALSE — ") + it.why); }
      $("#tfWhy").innerHTML = `<div class="why">${ok ? "✅" : "❌"} <b>${it.t ? "TRUE" : "FALSE"}</b> — ${esc(it.why)}</div>`;
      $("#tfScore").textContent = score; i++; setTimeout(show, ok ? 700 : 1800);
    };
    const end = () => {
      clearInterval(timer); if (!$("#tfS")) return;
      const rec = score > (S.best.tf || 0); if (rec) S.best.tf = score;
      complete("tf"); addXP(5 + score, "Lightning done!"); if (score === items.length) confetti();
      app.innerHTML = `<div class="card center"><div class="big">${score}/${items.length}</div><h2>${score === items.length ? "⚡ PERFECT!" : "Lightning round over"}</h2><a class="btn" href="#tf">Again</a> <a class="btn ghost" href="#games">Games</a></div>`;
    };
    setTimeout(() => {
      $("#tfT").onclick = () => answer(true); $("#tfF").onclick = () => answer(false);
      timer = setInterval(() => { time -= .1; $("#tfBar").style.width = (time / 45 * 100) + "%"; if (time <= 0) end(); }, 100);
      cleanup.push(() => clearInterval(timer));
      show();
    });
    return `<div class="row" style="justify-content:space-between"><a href="#games">← Games</a><span>Score <b id="tfScore">0</b></span></div>
      <div class="timer"><i id="tfBar" style="width:100%"></i></div>
      <div class="card center"><h2 id="tfS" style="min-height:90px"></h2>
      <div class="row" style="justify-content:center"><button class="btn mint" id="tfT" style="flex:1">✅ TRUE</button><button class="btn red" id="tfF" style="flex:1">❌ FALSE</button></div><div id="tfWhy"></div></div>`;
  },

  quiz(arg, custom) {
    const qs = custom || shuffle(W.quiz).map(q => { const order = shuffle(q.c.map((_, i) => i)); return { q: q.q, c: order.map(i => q.c[i]), a: order.indexOf(q.a), why: q.why }; });
    let i = 0, score = 0;
    const show = () => {
      if (i >= qs.length) {
        const pct = Math.round(100 * score / qs.length);
        if (!custom) { if (pct > (S.best.quiz || 0)) S.best.quiz = pct; complete("quiz"); }
        addXP(10 + score * 2, "Quiz done!"); if (pct >= 90) confetti();
        app.innerHTML = `<div class="card center"><div class="big">${pct}%</div><h2>${pct >= 90 ? "🦷✨ Exam-ready!" : pct >= 70 ? "Close! Fix your mistakes and retry." : "Keep going — cards first, then retry."}</h2><p>${score} / ${qs.length} correct</p><a class="btn" href="#quiz">Retake</a> <a class="btn pink" href="#mistakes">Fix mistakes</a></div>`;
        return;
      }
      const q = qs[i];
      $("#qN").textContent = `Question ${i + 1} of ${qs.length}`; $("#qBar").style.width = (100 * i / qs.length) + "%";
      $("#qQ").textContent = q.q; $("#qWhy").innerHTML = ""; $("#qNext").style.display = "none";
      $("#qC").innerHTML = q.c.map((c, j) => `<button class="choice" data-j="${j}">${String.fromCharCode(65 + j)}. ${esc(c)}</button>`).join("");
      [...$("#qC").children].forEach(b => b.onclick = () => {
        const j = +b.dataset.j; [...$("#qC").children].forEach(x => x.disabled = true);
        $("#qC").children[q.a].classList.add("right");
        if (j === q.a) score++; else { b.classList.add("wrong"); addMistake(q.q, q.c[q.a] + (q.why ? " — " + q.why : "")); }
        $("#qWhy").innerHTML = `<div class="why">${j === q.a ? "✅ Correct!" : "❌ Not quite."} ${esc(q.why || "")}</div>`;
        $("#qNext").style.display = "block"; saveAll();
      });
    };
    setTimeout(() => { $("#qNext").onclick = () => { i++; show(); }; show(); });
    return `<div class="row" style="justify-content:space-between"><a href="#games">← Games</a><span class="small muted" id="qN"></span></div>
      <div class="bar" style="margin-top:8px"><i id="qBar"></i></div>
      <div class="card"><h3 id="qQ"></h3><div class="choices" id="qC"></div><div id="qWhy"></div>
      <button class="btn block" id="qNext" style="display:none;margin-top:12px">Next →</button></div>`;
  },

  match(arg) {
    const set = W.match[+arg || 0]; let sel = null, left = set.pairs.length, t0 = Date.now(), timer;
    const L = shuffle(set.pairs.map((p, i) => ({ t: p[0], i, s: "L" }))), R = shuffle(set.pairs.map((p, i) => ({ t: p[1], i, s: "R" })));
    setTimeout(() => {
      timer = setInterval(() => { const el = $("#mT"); if (el) el.textContent = ((Date.now() - t0) / 1000).toFixed(1) + "s"; }, 100);
      cleanup.push(() => clearInterval(timer));
      document.querySelectorAll(".mt").forEach(el => el.onclick = () => {
        if (el.classList.contains("gone")) return;
        if (!sel || sel.dataset.s === el.dataset.s) { document.querySelectorAll(".mt.sel").forEach(x => x.classList.remove("sel")); sel = el; el.classList.add("sel"); return; }
        if (sel.dataset.i === el.dataset.i) {
          sel.classList.add("gone"); el.classList.add("gone"); left--;
          if (!left) {
            clearInterval(timer); const secs = +((Date.now() - t0) / 1000).toFixed(1); const k = "match:" + (+arg || 0);
            const rec = !S.best[k] || secs < S.best[k]; if (rec) S.best[k] = secs;
            complete(k); addXP(15, rec ? "Record time!" : "Matched!"); confetti();
            app.innerHTML = `<div class="card center"><div class="big">🧩 ${secs}s</div><h2>${rec ? "🏆 New best time!" : "All matched!"}</h2><a class="btn" href="#match/${+arg || 0}">Beat your time</a> <a class="btn ghost" href="#games">Games</a></div>`;
          }
        } else { [sel, el].forEach(x => { x.classList.add("bad"); setTimeout(() => x.classList.remove("bad"), 350); }); t0 -= 2000; }
        sel.classList.remove("sel"); sel = null;
      });
    });
    const tile = x => `<div class="mt" data-i="${x.i}" data-s="${x.s}">${esc(x.t)}</div>`;
    return `<div class="row" style="justify-content:space-between"><a href="#games">← Games</a><b id="mT">0.0s</b></div>
      <h2>🧩 ${esc(set.name)}</h2><p class="small muted">Tap one on the left, then its match on the right. Wrong = +2 seconds.</p>
      <div class="match"><div style="display:grid;gap:10px">${L.map(tile).join("")}</div><div style="display:grid;gap:10px">${R.map(tile).join("")}</div></div>`;
  },

  boss() {
    const qs = shuffle([
      ...W.quiz.map(q => ({ q: q.q, c: q.c, a: q.a, why: q.why })),
      ...W.tf.map(t => ({ q: "True or false: " + t.s, c: ["True", "False"], a: t.t ? 0 : 1, why: t.why }))
    ]).slice(0, 15);
    let i = 0, hearts = 3, hp = qs.length, per = 20, t = per, timer, locked = false;
    const hud = () => { $("#bH").textContent = "❤️".repeat(hearts) + "🖤".repeat(3 - hearts); $("#bHP").style.width = (100 * hp / qs.length) + "%"; };
    const show = () => {
      if (!$("#bQ")) return;
      if (hearts <= 0) return end(false);
      if (i >= qs.length) return end(true);
      const q = qs[i]; t = per; locked = false;
      $("#bQ").textContent = q.q; $("#bWhy").innerHTML = "";
      $("#bC").innerHTML = q.c.map((c, j) => `<button class="choice" data-j="${j}">${esc(c)}</button>`).join("");
      [...$("#bC").children].forEach(b => b.onclick = () => pick(+b.dataset.j, b));
    };
    const pick = (j, b) => {
      if (locked) return; locked = true; const q = qs[i];
      [...$("#bC").children].forEach(x => x.disabled = true);
      if ($("#bC").children[q.a]) $("#bC").children[q.a].classList.add("right");
      if (j === q.a) { hp--; $("#bFace").classList.add("hit"); setTimeout(() => $("#bFace") && $("#bFace").classList.remove("hit"), 200); }
      else { hearts--; if (b) b.classList.add("wrong"); addMistake(q.q, q.c[q.a] + " — " + (q.why || "")); $("#bWhy").innerHTML = `<div class="why">💥 ${esc(q.why || "")}</div>`; }
      hud(); i++; setTimeout(show, j === q.a ? 600 : 2000);
    };
    const end = win => {
      clearInterval(timer);
      if (win) { S.best.boss = 1; complete("boss"); addXP(50, "BOSS DEFEATED!"); confetti(); confetti(); }
      else addXP(5);
      app.innerHTML = `<div class="card center boss"><div class="face-em">${win ? "👑" : "🦠"}</div><h2>${win ? "You defeated the Pathogen King!" : "The Pathogen King survived…"}</h2><p class="muted">${win ? "Your immune system is unstoppable." : "Review your mistakes and come back stronger."}</p><a class="btn" href="#boss">${win ? "Fight again" : "Rematch"}</a> <a class="btn pink" href="#mistakes">Fix mistakes</a></div>`;
    };
    setTimeout(() => {
      timer = setInterval(() => { if (locked) return; t -= .1; $("#bT").style.width = (t / per * 100) + "%"; if (t <= 0) pick(-1, null); }, 100);
      cleanup.push(() => clearInterval(timer));
      hud(); show();
    });
    return `<div class="row" style="justify-content:space-between"><a href="#games">← Games</a><span id="bH"></span></div>
      <div class="boss card"><div class="face-em" id="bFace">🦠</div><b>The Pathogen King</b><div class="bar hp" style="margin-top:6px"><i id="bHP" style="width:100%"></i></div></div>
      <div class="timer"><i id="bT" style="width:100%"></i></div>
      <div class="card"><h3 id="bQ"></h3><div class="choices" id="bC"></div><div id="bWhy"></div></div>
      <p class="small muted center">20 seconds per question. 3 lives. Every right answer damages the boss.</p>`;
  },

  mistakes() {
    if (!S.mistakes.length) return `<div class="card center"><div class="big">🦷✨</div><h2>No mistakes saved!</h2><p class="muted">Anything you miss in games shows up here to fix.</p><a class="btn" href="#games">Play a game</a></div>`;
    return `<h1>🩹 Mistake Fixer</h1><p class="muted">Read each one out loud, cover the answer, say it again. Tap ✓ when you've got it.</p>
      <div class="row" style="margin-bottom:8px"><button class="btn pink" id="drill">🔁 Drill these as a quiz</button></div>
      ${S.mistakes.map((m, i) => `<div class="card"><b>${esc(m.q)}</b><div class="muted" style="margin-top:6px">👉 ${esc(m.a)}</div><div style="text-align:right;margin-top:8px"><button class="btn sm mint" data-fix="${i}">✓ Got it now</button></div></div>`).join("")}`;
  },

  songs() {
    return `<h1>🎤 Study Songs</h1><p class="muted">Sing them (badly is fine — that's what makes them stick). Turn on <b>Blank mode</b> and fill in the missing words from memory.</p>
      <div class="row"><button class="btn sm ghost" id="blankBtn">🙈 Blank mode: OFF</button><button class="btn sm ghost" id="beatBtn">🥁 Beat: OFF</button></div>
      ${W.songs.map((s, i) => `<div class="card"><h3>${esc(s.title)}</h3><div class="small muted">🎵 Tune: ${esc(s.tune)}</div>
        <div class="row" style="margin:8px 0"><button class="btn sm" data-say="${i}">🔊 Read it to me</button><button class="btn sm mint" data-sang="${i}">✓ I sang it</button></div>
        <div class="lyrics" data-ly="${i}">${esc(s.lyrics)}</div></div>`).join("")}
`;
  },

  tricks() {
    complete("tricks");
    return `<h1>🧠 Tricks & Traps</h1>
      <h2>🪄 Mnemonics</h2>${W.mnemonics.map(m => `<div class="card mn"><h3>${esc(m.title)}</h3><div>${esc(m.text)}</div></div>`).join("")}
      <h2>⚠️ Trick-question traps</h2>${W.traps.map(m => `<div class="card trap"><h3>${esc(m.title)}</h3><div>${esc(m.text)}</div></div>`).join("")}
      ${W.notTested ? `<div class="card small"><b>🚫 Not on the exam:</b> ${esc(W.notTested)}</div>` : ""}`;
  }
};

function nextTask() {
  const p = plan(), ti = todayIdx();
  for (let di = ti; di < p.length; di++) { const j = p[di].tasks.findIndex((_, j) => !S.done[di + "-" + j]); if (j >= 0) return p[di].tasks[j]; }
  for (let di = 0; di < ti; di++) { const j = p[di].tasks.findIndex((_, j) => !S.done[di + "-" + j]); if (j >= 0) return p[di].tasks[j]; }
  return { k: "boss", t: "Everything done — rematch the boss!" };
}

/* ---------- router ---------- */
let cleanup = [];
function route() {
  cleanup.forEach(f => f()); cleanup = []; document.onkeydown = null;
  if (window.speechSynthesis) speechSynthesis.cancel();
  if (!W) { app.innerHTML = `<div class="card">No study weeks yet. Add one to <code>weeks.js</code>.</div>`; return; }
  const [name, arg] = location.hash.slice(1).split("/");
  const v = views[name] ? name : "home";
  app.innerHTML = views[v](arg);
  const tab = { cards: "cards", games: "games", speed: "games", tf: "games", quiz: "games", match: "games", boss: "games", mistakes: "games", songs: "songs", tricks: "tricks" }[v] || "home";
  document.querySelectorAll(".tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === tab));
  window.scrollTo(0, 0);
  wire(v);
}
function wire(v) {
  if (v === "home") {
    document.querySelectorAll("[data-chk]").forEach(el => el.onclick = () => { const k = el.dataset.chk; S.done[k] = S.done[k] ? 0 : 1; if (S.done[k]) addXP(3); saveAll(); route(); });
    const ws = $("#weekSel"); if (ws) ws.onchange = () => { G.week = ws.value; W = WEEKS.find(w => w.id === ws.value); S = loadWeekState(); saveAll(); route(); };
    const twice = (el, msg, fn) => el.onclick = e => { e.preventDefault(); if (el.dataset.arm) return fn(); el.dataset.arm = 1; el.textContent = msg; setTimeout(() => { delete el.dataset.arm; route(); }, 3000); };
    twice($("#restartPlan"), "Tap again to restart plan (cards kept)", () => { S.start = todayStr(); S.done = {}; saveAll(); route(); });
    twice($("#resetAll"), "Tap again to ERASE all progress", () => { try { localStorage.removeItem("sq_" + W.id); } catch (e) {} S = loadWeekState(); S.boxes = {}; S.done = {}; S.best = {}; S.mistakes = []; S.start = todayStr(); saveAll(); route(); });
  }
  if (v === "mistakes" && S.mistakes.length) {
    document.querySelectorAll("[data-fix]").forEach(b => b.onclick = () => { S.mistakes.splice(+b.dataset.fix, 1); complete("mistakes"); addXP(2); route(); });
    $("#drill").onclick = () => {
      const ms = shuffle(S.mistakes).slice(0, 15);
      const qs = ms.map(m => { const wrong = shuffle(S.mistakes.concat(allCards().map(c => ({ a: c.a }))).filter(x => x.a !== m.a)).slice(0, 3).map(x => x.a); const c = shuffle([m.a, ...wrong]); return { q: m.q, c, a: c.indexOf(m.a), why: "" }; });
      complete("mistakes"); app.innerHTML = views.quiz(null, qs);
    };
  }
  if (v === "songs") {
    const re = SONG_KEYS;
    let blank = false;
    $("#blankBtn").onclick = () => {
      blank = !blank; $("#blankBtn").textContent = "🙈 Blank mode: " + (blank ? "ON" : "OFF");
      document.querySelectorAll("[data-ly]").forEach(el => {
        const raw = W.songs[+el.dataset.ly].lyrics;
        el.innerHTML = blank ? esc(raw).replace(re, m => `<span class="blank">${m}</span>`) : esc(raw);
        el.querySelectorAll(".blank").forEach(b => b.onclick = () => b.classList.add("show"));
      });
    };
    document.querySelectorAll("[data-say]").forEach(b => b.onclick = () => {
      if (!window.speechSynthesis) return toast("Your browser can't read aloud");
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(W.songs[+b.dataset.say].lyrics.replace(/-/g, " ")); u.rate = 1.05; u.pitch = 1.2; speechSynthesis.speak(u);
    });
    document.querySelectorAll("[data-sang]").forEach(b => b.onclick = () => { complete("song:" + b.dataset.sang); addXP(8, "🎤 Rockstar!"); });
    $("#beatBtn").onclick = () => { const on = beat(); $("#beatBtn").textContent = "🥁 Beat: " + (on ? "ON" : "OFF"); };
    cleanup.push(() => { if (beatTimer) beat(); });
  }
}

/* ---------- beat (Web Audio) ---------- */
let actx, beatTimer = null;
function beat() {
  if (beatTimer) { clearInterval(beatTimer); beatTimer = null; return false; }
  actx = actx || new (window.AudioContext || window.webkitAudioContext)();
  let step = 0;
  const hit = (freq, dur, type, vol) => { const o = actx.createOscillator(), g = actx.createGain(); o.type = type; o.frequency.setValueAtTime(freq, actx.currentTime); if (type === "sine") o.frequency.exponentialRampToValueAtTime(40, actx.currentTime + dur); g.gain.setValueAtTime(vol, actx.currentTime); g.gain.exponentialRampToValueAtTime(.001, actx.currentTime + dur); o.connect(g).connect(actx.destination); o.start(); o.stop(actx.currentTime + dur); };
  beatTimer = setInterval(() => { const s = step % 8; if (s === 0 || s === 3 || s === 5) hit(150, .25, "sine", .9); if (s === 2 || s === 6) hit(220, .12, "triangle", .35); hit(8000, .03, "square", .04); step++; }, 60000 / 92 / 2);
  return true;
}

/* ---------- toast & confetti ---------- */
function toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 1600); }
function confetti() {
  const cv = $("#confetti"), cx = cv.getContext("2d"); cv.width = innerWidth; cv.height = innerHeight;
  const cols = ["#5b4bff", "#ff5fa2", "#2fd3a5", "#ffc43d", "#fff"];
  const ps = Array.from({ length: 140 }, () => ({ x: innerWidth / 2, y: innerHeight / 3, vx: (Math.random() - .5) * 14, vy: Math.random() * -12 - 2, s: Math.random() * 7 + 4, c: cols[Math.floor(Math.random() * cols.length)], r: Math.random() * 6 }));
  let f = 0;
  (function draw() { cx.clearRect(0, 0, cv.width, cv.height); ps.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .35; p.r += .2; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * .6); cx.restore(); }); if (++f < 120) requestAnimationFrame(draw); else cx.clearRect(0, 0, cv.width, cv.height); })();
}

window.addEventListener("hashchange", route);
renderStats(); route();
})();
