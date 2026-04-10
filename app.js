const QUESTIONS = [
  {
    id: 1,
    text: "如果主桌只能坐一个人：",
    options: [
      { key: "A", text: "兄弟轮流坐" },
      { key: "B", text: "我把桌子直接改成我名字" },
    ],
  },
  {
    id: 2,
    text: "兄弟突然起飞，你还在一个无人知道的小区像诸葛亮一样咳嗽，你会：",
    options: [
      { key: "A", text: "正本清源，匡扶正统" },
      { key: "B", text: "阿里嘎多摆锤子" },
    ],
  },
  {
    id: 3,
    text: "你现在的人生状态更像：",
    options: [
      { key: "A", text: "稳步推进" },
      { key: "B", text: "在刀和盾之间反复横跳" },
    ],
  },
  {
    id: 4,
    text: "有人说你“版本更新了”：",
    options: [
      { key: "A", text: "正常进化" },
      { key: "B", text: "你根本没读懂更新日志" },
    ],
  },
  {
    id: 5,
    text: "中国有嘻哈，你最喜欢谁：",
    options: [
      { key: "A", text: "庆功的酒为你开好，千万不要膨胀的太早" },
      { key: "B", text: "软中华，硬玉溪" },
    ],
  },
  {
    id: 6,
    text: "兄弟说：“这波我冲了”：",
    options: [
      { key: "A", text: "我给你兜底" },
      { key: "B", text: "那我必须再加一格" },
    ],
  },
  {
    id: 7,
    text: "如果兄弟出事了：",
    options: [
      { key: "A", text: "我帮他扛" },
      { key: "B", text: "我先记下来" },
    ],
  },
  {
    id: 8,
    text: "你觉得“real”是：",
    options: [
      { key: "A", text: "做自己" },
      { key: "B", text: "让别人不敢惹" },
    ],
  },
  {
    id: 9,
    text: "别人听不懂你在说什么：",
    options: [
      { key: "A", text: "那我换种表达" },
      { key: "B", text: "说明你没进这个维度" },
    ],
  },
  {
    id: 10,
    text: "如果你 diss 一个人：",
    options: [
      { key: "A", text: "点到为止" },
      { key: "B", text: "直接让他三年缓不过来" },
    ],
  },
  {
    id: 11,
    text: "你更像：",
    options: [
      { key: "A", text: "写歌的人" },
      { key: "B", text: "被写进歌的人" },
    ],
  },
  {
    id: 12,
    text: "如果你是小镇青年：",
    options: [
      { key: "A", text: "先活下来" },
      { key: "B", text: "先证明自己不是这里的人" },
      { key: "C", text: "抖音 emo 文案 + 在雨后醒来 #STK #Day1" },
    ],
  },
  {
    id: 13,
    text: "你更容易：",
    options: [
      { key: "A", text: "内耗到凌晨" },
      { key: "B", text: "直接情绪外放" },
    ],
  },
  {
    id: 14,
    text: "说唱不是游戏，没有 Round2：",
    options: [
      { key: "A", text: "不是" },
      { key: "B", text: "4啊" },
    ],
  },
  {
    id: 15,
    text: "如果兄弟背刺你：",
    options: [
      { key: "A", text: "到此为止" },
      { key: "B", text: "我等一个更大的场合" },
    ],
  },
  {
    id: 16,
    text: "你更相信：",
    options: [
      { key: "A", text: "实力" },
      { key: "B", text: "故事（叙事）" },
    ],
  },
  {
    id: 17,
    text: "如果突然爆火：",
    options: [
      { key: "A", text: "慢慢适应" },
      { key: "B", text: "直接开始整活＋发疯" },
    ],
  },
  {
    id: 18,
    text: "你的人生更像：",
    options: [
      { key: "A", text: "长线运营" },
      { key: "B", text: "一把梭哈" },
    ],
  },
  {
    id: 19,
    text: "如果人生是个 cypher：",
    options: [
      { key: "A", text: "一人一句" },
      { key: "B", text: "我直接不下麦" },
    ],
  },
  {
    id: 20,
    text: "你更靠：",
    options: [
      { key: "A", text: "作品说话" },
      { key: "B", text: "人设撑场" },
    ],
  },
  {
    id: 21,
    text: "面对争议你会：",
    options: [
      { key: "A", text: "不回应" },
      { key: "B", text: "发一篇可以截图传播的长文" },
    ],
  },
  {
    id: 22,
    text: "你更在意：",
    options: [
      { key: "A", text: "圈子认可" },
      { key: "B", text: "流量热度" },
    ],
  },
  {
    id: 23,
    text: "你更像哪种人：",
    options: [
      { key: "A", text: "稳定输出" },
      { key: "B", text: "情绪驱动" },
    ],
  },
  {
    id: 24,
    text: "别人说你抽象：",
    options: [
      { key: "A", text: "有点过了" },
      { key: "B", text: "说明你没跟上我" },
    ],
  },
  {
    id: 25,
    text: "你的人生态度：",
    options: [
      { key: "A", text: "稳一点" },
      { key: "B", text: "搏一搏直接改命" },
    ],
  },
  {
    id: 26,
    text: "如果可以选：",
    options: [
      { key: "A", text: "普通但稳定" },
      { key: "B", text: "有争议但在中心" },
    ],
  },
  {
    id: 27,
    text: "你更可能：",
    options: [
      { key: "A", text: "一直在路上" },
      { key: "B", text: "突然封神" },
    ],
  },
  {
    id: 28,
    text: "别人说你“像某个人”：",
    options: [
      { key: "A", text: "“谢谢哥”" },
      { key: "B", text: "“你在内涵我？”" },
    ],
  },
  {
    id: 29,
    text: "你和兄弟的关系更像：",
    options: [
      { key: "A", text: "一条船" },
      { key: "B", text: "一片海（但各自开船）" },
    ],
  },
  {
    id: 30,
    text: "如果一切重来：",
    options: [
      { key: "A", text: "我还是我" },
      { key: "B", text: "我直接换个版本当班主任" },
    ],
  },
  {
    id: 31,
    text: "Friday night 你会干嘛：",
    options: [
      { key: "A", text: "ALPAKINO" },
      { key: "B", text: "出门把把妹" },
    ],
  },
];

/**
 * 题目到 MBTI 四维的映射。
 * - dim: "EI" | "SN" | "TF" | "JP"
 * - A 选项更像左侧（E/S/T/J）
 * - B 选项更像右侧（I/N/F/P）
 * - C 作为“中立/整活”不计分（只用于放行）
 */
const SCORING = {
  1: { dim: "EI" },
  2: { dim: "JP" },
  3: { dim: "JP" },
  4: { dim: "SN" },
  5: { dim: "TF" },
  6: { dim: "EI" },
  7: { dim: "TF" },
  8: { dim: "SN" },
  9: { dim: "SN" },
  10: { dim: "TF" },
  11: { dim: "EI" },
  12: { dim: "SN", cNeutral: true },
  13: { dim: "EI" },
  14: { dim: "JP" },
  15: { dim: "TF" },
  16: { dim: "SN" },
  17: { dim: "EI" },
  18: { dim: "JP" },
  19: { dim: "EI" },
  20: { dim: "TF" },
  21: { dim: "JP" },
  22: { dim: "SN" },
  23: { dim: "TF" },
  24: { dim: "SN" },
  25: { dim: "JP" },
  26: { dim: "SN" },
  27: { dim: "JP" },
  28: { dim: "TF" },
  29: { dim: "EI" },
  30: { dim: "JP" },
  31: { dim: "EI" },
};

const DIM_SIDES = {
  EI: ["E", "I"],
  SN: ["S", "N"],
  TF: ["T", "F"],
  JP: ["J", "P"],
};

const PERSONA_BY_TYPE = {
  ENTJ: {
    name: "Kanye（南京人版）",
    desc: "你不是自信，你是默认自己就是答案。世界对你来说不是规则，是素材。",
    img: "./assets/kanye.png",
  },
  ESTP: {
    name: "Asen（小镇摆锤子版）",
    desc: "你一直在等一个机会，但你也知道你随时可以冲。",
    img: "./assets/asen.png",
  },
  ENFP: {
    name: "Thome（罗鼠唯一亦凡版）",
    desc: "你存在感很强，但没人敢完全定义你。",
    img: "./assets/thome.png",
  },
  INTP: {
    name: "Mulasakee（永玄神威版）",
    desc: "你不是没有情绪，是你已经调成静音模式。",
    img: "./assets/mulasakee.png",
  },
  ESFP: {
    name: "马思唯（出门把把妹版）",
    desc: "你的人生关键词：社交、松弛、自信。",
    img: "./assets/马思唯.png",
  },
  INTJ: {
    name: "KenRobb（吞一粒我吞两粒版）",
    desc: "你永远要比别人多一步。",
    img: "./assets/kenrobb.png",
  },
  ISTP: {
    name: "Bridge（重庆搏一搏版）",
    desc: "你相信搏一搏可以改命。",
    img: "./assets/bridge.png",
  },
  ISFP: {
    name: "王齐铭（生活麻辣烫版）",
    desc: "生活不一定顺，但一定有味道。",
    img: "./assets/王齐铭.png",
  },
  ESTJ: {
    name: "GAI（文王武治斩马刀版）",
    desc: "你本身就是规则。",
    img: "./assets/gai.jpg",
  },
  ENFJ: {
    name: "AP Mozart（全阶段队长版）",
    desc: "你从小就是 C 位。",
    img: "./assets/apmozart.png",
  },
  ISTJ: {
    name: "李大奔（手术台版）",
    desc: "冷静精准，带宿命感。",
    img: "./assets/李大奔.png",
  },
};

function $(sel, root = document) {
  return root.querySelector(sel);
}

function $$ (sel, root = document) {
  return Array.from(root.querySelectorAll(sel));
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function typeDistance(a, b) {
  if (!a || !b || a.length !== 4 || b.length !== 4) return 999;
  let d = 0;
  for (let i = 0; i < 4; i += 1) d += a[i] === b[i] ? 0 : 1;
  return d;
}

function pickPersonaForType(type) {
  const exact = PERSONA_BY_TYPE[type];
  if (exact) return { persona: exact, matchedType: type, distance: 0 };

  const keys = Object.keys(PERSONA_BY_TYPE);
  let bestKey = keys[0];
  let bestD = 999;
  for (const k of keys) {
    const d = typeDistance(type, k);
    if (d < bestD) {
      bestD = d;
      bestKey = k;
    }
  }
  return { persona: PERSONA_BY_TYPE[bestKey], matchedType: bestKey, distance: bestD };
}

function computeMbti(answersById) {
  const counts = {
    EI: { E: 0, I: 0, total: 0 },
    SN: { S: 0, N: 0, total: 0 },
    TF: { T: 0, F: 0, total: 0 },
    JP: { J: 0, P: 0, total: 0 },
  };

  for (const q of QUESTIONS) {
    const picked = answersById[q.id];
    if (!picked) continue;

    const rule = SCORING[q.id];
    if (!rule) continue;
    if (picked === "C" && rule.cNeutral) continue;

    const dim = rule.dim;
    const [left, right] = DIM_SIDES[dim];
    if (picked === "A") counts[dim][left] += 1;
    if (picked === "B") counts[dim][right] += 1;
    counts[dim].total += 1;
  }

  const letters = [];
  const dimSummary = [];

  for (const dim of /** @type {const} */ (["EI", "SN", "TF", "JP"])) {
    const [left, right] = DIM_SIDES[dim];
    const leftScore = counts[dim][left];
    const rightScore = counts[dim][right];
    const total = Math.max(1, counts[dim].total);

    let pick = leftScore >= rightScore ? left : right;
    if (leftScore === rightScore) {
      // 平局：用更“外放/具体/理性/结构”的左侧作为默认，保证稳定输出
      pick = left;
    }
    letters.push(pick);

    const pickScore = pick === left ? leftScore : rightScore;
    const pct = Math.round((pickScore / total) * 100);
    dimSummary.push({
      dim,
      left,
      right,
      leftScore,
      rightScore,
      total,
      pick,
      pct,
    });
  }

  const type = letters.join("");

  // 匹配度：四维选中侧的平均占比（最低 50%）
  const match = Math.round(
    dimSummary.reduce((acc, d) => acc + clamp(d.pct, 50, 100), 0) / dimSummary.length
  );

  return { type, match, dimSummary };
}

function setView(view) {
  const views = ["home", "test", "result"];
  for (const v of views) {
    const el = document.querySelector(`[data-view="${v}"]`);
    if (!el) continue;
    el.hidden = v !== view;
  }
}

function renderQuestions(root, state) {
  root.innerHTML = "";

  for (const q of QUESTIONS) {
    const li = document.createElement("li");
    li.className = "q";
    li.dataset.qid = String(q.id);

    const title = document.createElement("div");
    title.className = "q__title";
    title.textContent = `${q.id}. ${q.text}`;

    const opts = document.createElement("div");
    opts.className = "q__options";

    for (const opt of q.options) {
      const label = document.createElement("label");
      label.className = "opt";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = `q_${q.id}`;
      input.value = opt.key;
      input.checked = state.answers[q.id] === opt.key;
      input.addEventListener("change", () => {
        state.answers[q.id] = opt.key;
        updateProgress(state);
      });

      const span = document.createElement("div");
      span.className = "opt__label";
      span.textContent = `${opt.key}. ${opt.text}`;

      label.appendChild(input);
      label.appendChild(span);
      opts.appendChild(label);
    }

    li.appendChild(title);
    li.appendChild(opts);
    root.appendChild(li);
  }
}

function countAnswered(state) {
  return QUESTIONS.reduce((acc, q) => acc + (state.answers[q.id] ? 1 : 0), 0);
}

function updateProgress(state) {
  const answered = countAnswered(state);
  const total = QUESTIONS.length;
  const pct = Math.round((answered / total) * 100);

  const answeredEl = $('[data-role="answered"]');
  const totalEl = $('[data-role="total"]');
  const fillEl = $('[data-role="progress"]');
  const submitBtn = $('[data-action="submit"]');
  const gateEl = $('[data-role="gate"]');

  if (answeredEl) answeredEl.textContent = String(answered);
  if (totalEl) totalEl.textContent = String(total);
  if (fillEl) fillEl.style.width = `${pct}%`;

  const canSubmit = answered === total;
  if (submitBtn) submitBtn.disabled = !canSubmit;
  if (gateEl) {
    gateEl.textContent = canSubmit ? "放行。" : "全选完才会放行。";
    gateEl.style.color = canSubmit ? "var(--accent)" : "";
  }
}

const DIM_COPY = {
  EI: { left: "外放", right: "内敛" },
  SN: { left: "现实", right: "脑洞" },
  TF: { left: "硬核", right: "共情" },
  JP: { left: "结构", right: "随性" },
};

function personaLineFromDimSummary(dimSummary) {
  const bits = [];
  for (const d of dimSummary) {
    const copy = DIM_COPY[d.dim];
    if (!copy) continue;
    const side = d.pick === d.left ? copy.left : copy.right;
    const strength = clamp(d.pct, 50, 100);
    bits.push(`${side}（${strength}%）`);
  }
  return bits.length ? `${bits.join(" · ")}` : "";
}

function baseName(name) {
  return String(name ?? "").replace(/（.*?）/g, "").trim();
}

function buildPortrait(persona, dimSummary, match) {
  const n = baseName(persona?.name ?? "TA");
  const core = personaLineFromDimSummary(dimSummary);

  // 目标：约 150 字，强代入，避免 MBTI 术语
  const a = `你就像${n}一样，外表看着松弛，其实心里一直在对标更高的版本。`;
  const b = core ? `你这次的“气质条”更偏：${core}。` : "你这次的“气质条”很难被一句话概括。";
  const c = `你会在关键时刻突然提速：不解释太多，先把事做出来，让场面跟着你走。`;
  const d = `你不怕争议，怕的是没被看见；你不怕失败，怕的是把机会浪费。`;
  const e = `匹配度 ${match}% 只是参考，但这股劲儿——像。`;

  return [a, b, c, d, e].join("");
}

function renderResult(state) {
  const { type, match, dimSummary } = computeMbti(state.answers);

  $('[data-role="match"]').textContent = String(match);

  const picked = pickPersonaForType(type);
  const persona = picked.persona;

  const imgEl = $('[data-role="img"]');
  if (persona.img) {
    imgEl.src = persona.img;
    imgEl.alt = persona.name;
    imgEl.style.display = "";
  } else {
    imgEl.removeAttribute("src");
    imgEl.alt = "";
    imgEl.style.display = "none";
  }

  const nameEl = $('[data-role="name"]');
  const descEl = $('[data-role="desc"]');
  if (nameEl) nameEl.textContent = persona.name;
  if (descEl) descEl.textContent = persona.desc;

  const nameSubEl = $('[data-role="nameSub"]');
  const descSubEl = $('[data-role="descSub"]');
  if (nameSubEl) nameSubEl.textContent = persona.name;
  if (descSubEl) descSubEl.textContent = persona.desc;

  const personaLineEl = $('[data-role="personaLine"]');
  if (personaLineEl) {
    personaLineEl.textContent = buildPortrait(persona, dimSummary, match);
  }

  const dimsRoot = $('[data-role="dims"]');
  if (dimsRoot) {
    dimsRoot.innerHTML = "";
    for (const d of dimSummary) {
      const row = document.createElement("div");
      row.className = "dim";

      const head = document.createElement("div");
      head.className = "dim__row";

      const label = document.createElement("div");
      label.className = "dim__label";
      const copy = DIM_COPY[d.dim];
      const leftName = copy?.left ?? "左";
      const rightName = copy?.right ?? "右";
      label.textContent = `${leftName} / ${rightName}`;

      const score = document.createElement("div");
      score.className = "dim__score";
      const strength = clamp(d.pct, 0, 100);
      const pickName = d.pick === d.left ? leftName : rightName;
      score.textContent = `${pickName} ${strength}%`;

      head.appendChild(label);
      head.appendChild(score);

      const bar = document.createElement("div");
      bar.className = "dim__bar";
      const fill = document.createElement("div");
      fill.className = "dim__fill";
      fill.style.width = `${strength}%`;
      bar.appendChild(fill);

      row.appendChild(head);
      row.appendChild(bar);
      dimsRoot.appendChild(row);
    }
  }

  // type / dimSummary 仍用于内部计算，但页面不展示 MBTI 字母
  state.lastResult = { type, match, persona, matchedType: picked.matchedType, distance: picked.distance };
}

function restart(state) {
  state.answers = {};
  state.lastResult = null;
  setView("home");
}

function start(state) {
  setView("test");
  renderQuestions($('[data-role="questions"]'), state);
  updateProgress(state);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function copyResult(state) {
  const r = state.lastResult;
  if (!r) return;

  const text = `HBTI 结果：${r.persona?.name ?? ""}\n匹配度 ${r.match}%\n${r.persona?.desc ?? ""}`.trim();
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // ignore
  }
}

function bindActions(state) {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === "start") start(state);
    if (action === "restart") restart(state);
    if (action === "submit") {
      const answered = countAnswered(state);
      if (answered !== QUESTIONS.length) return;
      renderResult(state);
      setView("result");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (action === "copy") copyResult(state);
    if (action === "support") {
      const modal = document.querySelector('[data-role="supportModal"]');
      if (modal?.showModal) modal.showModal();
    }
    if (action === "closeSupport") {
      const modal = document.querySelector('[data-role="supportModal"]');
      if (modal?.close) modal.close();
    }
  });
}

function init() {
  const state = {
    answers: {},
    lastResult: null,
  };
  bindActions(state);
  setView("home");
}

init();

