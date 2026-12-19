const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    main: (label, action, args, o = {}) => Button({ action, args }, pill(label, ground, { height: 40, padding: { horizontal: 16 }, background: ink, ...o })),
    quiet: (label, action, args, o = {}) => Button({ action, args }, pill(label, ink, { height: 32, padding: { horizontal: 12 }, border: { color: { color: ink, opacity: 0.2 }, width: 1 }, ...o })),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };

// Short name, meaning, everyday scenario for each of the 48 laws
const LAWS = [
["Outshine no master","Make those above you look good.", "In a meeting with the CEO, you have a sharper idea than your manager. You pitch it to your manager first and let them present it."],
["Trust friends less", "Rivals with a point to prove work harder.", "You need a co-founder. Your best mate is fun but flaky; an old rival is disciplined and eager to prove themselves. You pick the rival."],
["Conceal your intentions", "Keep your real goal hidden.", "You're interviewing at another company. You keep working normally and tell nobody until the offer is signed."],
["Say less than needed","Silence makes others fill the gap.", "In a salary talk you state your number, then stay quiet. The recruiter fills the silence with a better offer."],
["Guard your reputation", "Reputation is the base of power.", "A rumour says you miss deadlines. You calmly share your delivery record with your lead before it sticks."],
["Court attention", "Being unseen is worse than criticism.", "Your portfolio looks like everyone else's. You launch it with a bold, unusual case study that people share."],
["Let others do the work", "Leverage others' effort and skills.", "As project lead you coordinate the specialists, and you're the one who presents the result to leadership."],
["Make others come to you", "Draw people onto your ground.", "Instead of cold-messaging clients, you run a free workshop. Interested clients then come to you."],
["Act, don't argue", "Win through actions, not debate.", "A colleague doubts your approach. Rather than debating, you build a quick prototype that works."],
["Avoid the unhappy", "Drama and negativity spread.", "A friend keeps dragging you into their drama and blames everyone else. You slowly spend less time with them."],
["Keep people dependent", "Be the one who can't be replaced.", "You become the only one at work who truly understands the payment system, so you're hard to replace."],
["Selective honesty", "One honest act lowers people's guard.", "A salesperson admits a small flaw in their product up front, and you trust everything they say next."],
["Appeal to their gain","Show people what they gain.", "You want a busy senior to mentor you. You explain how helping you makes their team's work easier."],
["Pose as friend, spy", "Learn plans by asking and listening.", "At a networking event you ask a rival firm's staff friendly questions and learn their next launch date."],
["Crush rivals fully","Half-ended fights come back.", "A rival keeps undermining your work. You document it all and settle it fully with HR, not halfway."],
["Use absence", "Step back and you're valued more.", "You always reply instantly and say yes to everything. You set boundaries, and people respect your time more."],
["Be hard to predict","Patterns make you easy to play.", "Your poker friends have read your patterns. You start varying your play so they can't predict you."],
["Avoid isolation","Isolation cuts off allies and news.", "After a year working alone from home, you start going to team events and keep up with what's going on."],
["Know who you deal with", "Some people never forget an insult.", "Before roasting someone online, you find they're well connected and hold grudges. You hold back."],
["Commit to no one", "Stay free; all sides court you.", "Two friend groups are feuding and both want you to pick a side. You stay friendly with both and join neither."],
["Play the sucker", "Seem naive so others show their hand.", "In a negotiation you ask simple, naive questions, and the other side over-explains their position."],
["Surrender tactically", "Yield when weak to buy time.", "Your boss is set on a plan you disagree with. You go along graciously and wait for a better moment."],
["Concentrate your forces", "Focus on one strong goal.", "You have five side hustles and none are growing. You drop four and go all in on the one that works."],
["Be a perfect courtier","Tact, indirect praise, no gossip.", "You praise your director's work in front of others, stay polite in tense meetings and never gossip openly."],
["Re-create yourself", "Shape your own image.", "You move to a new city and build a new personal style around who you want to be."],
["Keep your hands clean", "Keep mistakes away from your image.", "A tough message must go to a client. A colleague delivers it while you keep the relationship warm."],
["Build a following", "Give people a vision to believe in.", "You grow an online community with a clear vision, inside jokes and weekly rituals. Members defend it."],
["Act with boldness", "Hesitation shows doubt.", "Instead of hinting, you walk in and confidently ask for the promotion, with your results ready."],
["Plan to the end", "Plan through the final outcome.", "Before going freelance, you map savings, first clients and what you'll do if it fails after six months."],
["Make it look effortless", "Hide the sweat behind results.", "You present a polished demo and never mention the three all-nighters behind it."],
["Control the options", "Every choice you offer suits you.", "You offer a client Package A or Package B, and you're happy with either."],
["Play to fantasies", "Sell the dream, not the specs.", "Your product ad shows the freedom and lifestyle it brings, not the technical specs."],
["Find each one's lever", "Know what drives each person.", "One teammate wants recognition, another security. You motivate each of them differently."],
["Act like royalty", "Self-respect sets how you're treated.", "You quote your full freelance rate confidently instead of apologising for it."],
["Master timing", "Wait, then strike at the right moment.", "You hold your big pitch until after the quarterly results, when leadership is in a good mood."],
["Disdain the unreachable","Ignoring it takes its power away.", "Your ex posts about a new partner to get a reaction. You don't watch, like or comment."],
["Create spectacles", "Striking images beat words.", "For your pitch you open with a bold live demo and strong visuals instead of dense slides."],
["Think free, blend in","Keep unusual views private.", "You hold strong, unconventional opinions but don't push them at work. You share them with close friends."],
["Stir up waters", "Stay calm while others get angry.", "In a heated debate your opponent loses their temper while you stay calm, and the room sides with you."],
["Despise the free lunch", "Free things carry hidden strings.", "A contact offers to fund your project with no strings attached. You decline and keep your independence."],
["Don't copy a legend", "Make your own path after a great one.", "You replace a much-loved team lead. Instead of copying them, you set your own clear style."],
["Strike the shepherd", "Trouble often comes from one person.", "Your team's negativity all traces back to one ringleader. You address that person directly."],
["Win hearts and minds", "Persuade through feelings, not force.", "To win support for a change, you listen to each person's worries and show how it helps them."],
["Mirror people","Mirroring builds rapport or unsettles.", "In an interview you subtly match the interviewer's pace, energy and words, and they warm to you."],
["Change gradually", "Never reform too much at once.", "As a new team lead you change one process a month instead of overhauling everything in week one."],
["Don't look too perfect", "A small flaw keeps envy away.", "After a big win you joke about your terrible cooking, and colleagues feel less threatened."],
["Know when to stop", "In victory, don't overreach.", "You've won great terms in a deal. You sign instead of pushing for more and souring it."],
["Assume formlessness", "Stay flexible as things change.", "AI is changing your industry fast. You keep learning and adapt your role instead of clinging to the old way."]];
const RANKS = [[0, "Commoner"], [100, "Page"], [250, "Squire"], [500, "Courtier"], [900, "Advisor"], [1400, "Duke"], [2000, "Chancellor"], [3000, "Monarch"]];
const ROUND = 10, GOLD = "#F2C14E", OK = "#7EE0A8", BAD = "#FF9C9C";
const { t, second, main, quiet, root, ink } = system({ ground: "#4A0D17", well: "#6B1826", ink: "#FFF3E6", gray: "#FFF3E6B8", accent: GOLD, muted: "#FFF3E69E" });
const LEFT = { maxWidth: "infinity", frameAlign: "leading" }, TOPLEFT = { maxWidth: "infinity", frameAlign: "topLeading" };

const rankOf = xp => { let k = 0; RANKS.forEach((r, j) => { if (xp >= r[0]) k = j; }); return k; };
const mastered = m => m.filter(v => v >= 3).length;
const pickIds = (m, n, ex, rnd) => { const pool = m.map((_, i) => i).filter(i => !ex.includes(i)), out = [];
  while (out.length < n) { const w = pool.map(i => 4 - Math.min(3, m[i])); let x = rnd() * w.reduce((a, b) => a + b, 0), k = 0; while ((x -= w[k]) > 0 && k < w.length - 1) k++; out.push(pool.splice(k, 1)[0]); } return out; };
const shuffle = (a, rnd) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const makeRound = (m, rnd = Math.random) => ({ i: 0, lives: 3, xp: 0, streak: 0, right: 0, ans: null, res: [], qs: pickIds(m, ROUND, [], rnd).map(id => ({ id, o: shuffle([id, ...pickIds(m, 2, [id], rnd)], rnd) })) });
const dice = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const ZERO = Array(48).fill(0);

widget = {
  layout: 2,
  initialState: { r: makeRound(ZERO, dice(48)), m: ZERO, xp: 0, rounds: 0, best: 0, sv: "ask", done: null },
  actions: {
    choose(ctx) { ctx.state.sv = "pick"; },
    answer(ctx, args) { const s = ctx.state, r = s.r, q = r.qs[r.i];
      if (s.done || r.ans != null) return; r.ans = args.o; r.res.push(args.o === q.id ? 1 : 0);
      if (args.o === q.id) { r.streak++; r.right++; r.xp += 10 + Math.min(r.streak - 1, 4) * 5; s.m[q.id] = Math.min(5, s.m[q.id] + 1); }
      else { r.streak = 0; r.lives--; s.m[q.id] = Math.max(0, s.m[q.id] - 1); } },
    next(ctx) { const s = ctx.state, r = s.r; if (r.ans == null) return; s.sv = "ask";
      if (r.lives <= 0 || r.i >= r.qs.length - 1) { const before = rankOf(s.xp); s.xp += r.xp; s.rounds++; s.best = Math.max(s.best, r.right);
        s.done = { right: r.right, n: r.i + 1, xp: r.xp, up: rankOf(s.xp) > before ? RANKS[rankOf(s.xp)][1] : null, all: mastered(s.m) === 48 }; }
      else { r.i++; r.ans = null; } },
    newRound(ctx) { const s = ctx.state; s.r = makeRound(s.m); s.done = null; s.sv = "ask"; },
  },
  leftOut: { large: ["choose"], extraLarge: ["choose"] },   // large shows the three laws at once
  extraWide: ctx => widget.render(ctx),
  render(ctx) {
    const s = ctx.state, f = ctx.family, r = s.r, q = r.qs[r.i], law = LAWS[q.id], answered = r.ans != null, ok = r.ans === q.id;
    const last = r.lives <= 0 || r.i >= r.qs.length - 1, nextLabel = last ? "See results" : "Next";
    const crowns = font => HStack({ spacing: 2 }, [0, 1, 2].map(k => Icon("crown", { font, style: "fill", color: GOLD, opacity: k < r.lives ? 1 : 0.25, label: k < r.lives ? "Crown kept" : "Crown lost" })));
    const trail = (w, h) => Dots({ data: Array.from({ length: ROUND }, (_, k) => (k < r.res.length ? (r.res[k] ? 1 : 0.35) : 0)), columns: ROUND, gap: 0.5, color: GOLD, empty: { color: ink, opacity: 0.18 }, today: r.i, width: w, height: h, label: "Question " + (r.i + 1) + " of " + ROUND });
    const option = (o, font, height, lines, marks = true) => { const mark = answered && (o === q.id || o === r.ans), right = o === q.id;
      const label = HStack({ spacing: 6, height, maxWidth: "infinity", padding: { horizontal: marks ? 10 : 7 }, border: { color: { color: right && answered ? OK : ink, opacity: right && answered ? 1 : 0.25 }, width: right && answered ? 2 : 1 }, cornerRadius: 10 },
        t(LAWS[o][0], font, "semibold", { lineLimit: lines, ...LEFT }),
        marks ? Icon(right ? "check-circle" : "x-circle", { font: 17, style: "fill", color: right ? OK : BAD, hidden: !mark, label: right ? "Right answer" : "Your answer, wrong" }) : null);
      return answered ? label : Button({ action: "answer", args: { o } }, label); };
    const verdict = font => HStack({ spacing: 6 }, Icon(ok ? "check-circle" : "x-circle", { font: font, style: "fill", color: ok ? OK : BAD }), t(ok ? "Right" : "Not quite", font, "bold"));
    const dots = cols => Dots({ data: s.m.map(v => (v >= 3 ? 1 : v > 0 ? 0.4 : 0)), columns: cols, gap: 0.3, color: GOLD, empty: { color: ink, opacity: 0.15 }, maxWidth: "infinity", label: mastered(s.m) + " of 48 laws mastered" });
    const rk = rankOf(s.xp), nx = RANKS[rk + 1];
    const standing = (h, withDots = true) => VStack({ align: "leading", spacing: 6, ...TOPLEFT, height: h },
      t(RANKS[rk][1] + " · " + s.xp + " XP", 20, "bold", { color: GOLD, accentable: true }),
      Progress({ value: nx ? s.xp - RANKS[rk][0] : 1, total: nx ? nx[0] - RANKS[rk][0] : 1, tint: GOLD }),
      second(nx ? (nx[0] - s.xp) + " XP to " + nx[1] : "Highest rank reached", 13),
      withDots ? Spacer({ minLength: 6, maxHeight: 6 }) : null, withDots ? dots(16) : null, withDots ? second(mastered(s.m) + " of 48 laws mastered", 13) : null);
    const wideBtn = (label, action, margin, h = 36) => VStack({ margin }, main(label, action, undefined, { height: h, maxWidth: "infinity" }));

    // The reveal at the end of a round
    if (s.done) { const d = s.done, head = d.all ? "All 48 mastered" : d.up ? "You rose to " + d.up : "Round complete";
      const score = d.right + " of " + d.n + " right", gain = "+" + d.xp + " XP · " + RANKS[rk][1];
      if (f === "small") return VStack({ ...root, align: "leading", spacing: 4 }, HStack({ spacing: 6 }, Icon("crown", { font: 20, style: "fill", color: GOLD, label: "Crown" }), second(d.up || d.all ? "Rank up!" : "Round done", 13)),
        t(d.right + " of " + d.n, 28, "bold", { accentable: true }), Spacer({ minLength: 4 }), wideBtn("New round", "newRound", { horizontal: -4, bottom: -4 }));
      if (f === "medium") return HStack({ ...root, spacing: 16 },
        VStack({ align: "leading", spacing: 4, ...TOPLEFT, maxHeight: "infinity" }, Icon("crown", { font: 34, style: "fill", color: GOLD, label: "Crown" }), Spacer({ minLength: 4 }), second(head, 13, { color: d.up || d.all ? GOLD : undefined }), t(score, 20, "bold", { accentable: true })),
        VStack({ align: "leading", spacing: 4, width: 132, maxHeight: "infinity" }, second(gain, 13), second(mastered(s.m) + " of 48 mastered", 13), Spacer({ minLength: 4 }), wideBtn("New round", "newRound", { trailing: -4, bottom: -4 })));
      const reveal = VStack({ align: "center", spacing: 0, maxWidth: "infinity", height: 306 },
        Icon("crown", { font: 48, style: "fill", color: GOLD, label: "Crown" }), Spacer({ minLength: 8, maxHeight: 8 }),
        t(head, 17, "semibold", { color: d.up || d.all ? GOLD : ink }), Spacer({ minLength: 4, maxHeight: 4 }),
        t(score, 34, "bold", { accentable: true }), Spacer({ minLength: 4, maxHeight: 4 }), second(gain, 15), Spacer({ minLength: 12 }),
        dots(16), Spacer({ minLength: 6, maxHeight: 6 }), second(mastered(s.m) + " of 48 laws mastered", 13), Spacer({ minLength: 12, maxHeight: 12 }),
        wideBtn("New round", "newRound", { horizontal: -4 }, 40));
      if (f === "extraWide") return HStack({ ...root, spacing: 32, align: "top" }, reveal, standing(306));
      if (f === "extraLarge") return VStack({ ...root, spacing: 24, align: "leading" }, reveal, standing(90, false), Spacer({ minLength: 0 }));
      return VStack({ ...root }, reveal);
    }

    // Small and medium: read the meaning, then pick the law
    if (f === "small" || f === "medium") { const sm = f === "small";
      if (answered) return sm
        ? VStack({ ...root, align: "leading", spacing: 4 }, t(ok ? "Right" : "Not quite", 20, "bold", { color: ok ? OK : BAD }), second("Law " + (q.id + 1) + " · " + law[0], 13, { lineLimit: 3, layoutPriority: 1, ...LEFT }), Spacer({ minLength: 4 }), wideBtn(nextLabel, "next", { horizontal: -4, bottom: -4 }))
        : VStack({ ...root, align: "leading", spacing: 6 }, verdict(20), t("Law " + (q.id + 1) + " · " + law[0], 15, "semibold", { lineLimit: 2, ...LEFT }), Spacer({ minLength: 4 }), wideBtn(nextLabel, "next", { horizontal: -4, bottom: -4 }));
      if (s.sv === "pick") return VStack({ ...root, spacing: 7, margin: { horizontal: -4, vertical: -4 } }, q.o.map(o => option(o, 13, 36, sm ? 2 : 1, !sm)));
      return sm
        ? VStack({ ...root, align: "leading", spacing: 4 }, t(law[1], 15, "bold", { lineLimit: 4, layoutPriority: 1, ...TOPLEFT }), Spacer({ minLength: 0 }),
            HStack({ spacing: 4, ...LEFT }, crowns(17), Spacer({ minLength: 0 }), VStack({ margin: { trailing: -4, bottom: -4 } }, Button({ action: "choose" }, Icon("caret-right", { label: "Which law?", font: 17, weight: "bold", color: "#4A0D17", width: 36, height: 36, background: ink, clip: "circle" })))))
        : VStack({ ...root, align: "leading", spacing: 4 }, HStack({ spacing: 8, height: 20 }, trail(150, 12), Spacer({ minLength: 4 }), crowns(17)),
            t(law[1], 20, "bold", { lineLimit: 2, layoutPriority: 1, ...TOPLEFT }), Spacer({ minLength: 0 }), wideBtn("Which law?", "choose", { horizontal: -4, bottom: -4 }));
    }

    // Large and up: the scenario, three laws, then the verdict and meaning
    const quiz = VStack({ align: "leading", spacing: 8, maxWidth: "infinity", height: 306 },
      HStack({ spacing: 8, height: 24 }, t("Which law?", 20, "bold", LEFT), crowns(17)),
      ZStack({ align: "topLeading", height: 108, ...LEFT },
        answered ? VStack({ align: "leading", spacing: 4, ...TOPLEFT }, verdict(20), t("Law " + (q.id + 1) + " · " + law[0], 15, "semibold", { lineLimit: 2, ...LEFT }), second(law[1], 15, { lineLimit: 2, ...LEFT }))
          : t(law[2], 15, "regular", { lineLimit: 6, lineGap: 0, ...TOPLEFT })),
      VStack({ spacing: 6, maxWidth: "infinity", margin: { horizontal: -4 } }, q.o.map(o => option(o, 15, 34, 1))),
      ZStack({ height: 36, ...LEFT, margin: { horizontal: -4, bottom: -4 } }, answered ? main(nextLabel, "next", undefined, { height: 36, maxWidth: "infinity" })
        : HStack({ spacing: 8, padding: { horizontal: 4 }, ...LEFT }, trail(120, 10), second("Question " + (r.i + 1) + " of " + ROUND, 13, LEFT))));
    if (f === "extraWide") return HStack({ ...root, spacing: 32, align: "top" }, quiz, standing(306));
    if (f === "extraLarge") return VStack({ ...root, spacing: 16, align: "leading" }, quiz, standing(150), Spacer({ minLength: 0 }));
    return VStack({ ...root }, quiz);
  },
};
