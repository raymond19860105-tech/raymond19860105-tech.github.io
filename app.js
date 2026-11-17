const projects = [
  {
    id: "three-card-poker",
    index: "01",
    title: "炸金花",
    englishTitle: "Three Card Poker",
    period: "Live Dealer · 2026",
    categories: ["card", "roadmap"],
    tags: ["牌型優先序", "7 個注區", "多桌狀態", "ZH / EN"],
    summary: "建立特殊牌型、例外勝負與電子開牌的完整規則模型。",
    theme: "#b9cdfd",
    visual: "cards",
    source: "https://hackmd.io/@RaymondTseng/SyjGtxYakl",
    stats: [
      ["07", "Bet areas"],
      ["10", "Comparison rules"],
      ["60", "Roadmap rounds"]
    ],
    challenge: "炸金花不只要定義一般牌型排序，還包含「豹子殺手」在不同情境下會反轉順位的例外。若只用一張賠率表描述，設計、工程與 QA 很容易對同一局產生不同判定。",
    decisions: [
      "將龍／鳳勝負投注與特殊牌型投注拆成兩種判斷路徑，避免結算邏輯混在一起。",
      "明確記錄豹子殺手遇到豹子時勝出、未遇豹子時視為最低散牌的雙重規則。",
      "定義倒數、開牌、結算三個狀態，以及單桌和多桌畫面在各狀態的覆蓋區域。"
    ],
    coverage: "規格涵蓋遊戲大廳、7 個投注區、電子開牌、7 種牌型、10 條比較規則、60 局珠盤路、6×19 蟑螂路、PC／Mobile 與多桌模式。"
  },
  {
    id: "roulette",
    index: "02",
    title: "輪盤",
    englishTitle: "Roulette",
    period: "Live Dealer · 2026",
    categories: ["table", "roadmap"],
    tags: ["12 類注區", "法式投注", "冷熱號碼", "4 種路紙"],
    summary: "把 0–36 的下注組合、法式快注與統計視圖整合成一致體驗。",
    theme: "#ff7864",
    visual: "roulette",
    source: "https://hackmd.io/85AxWs1vS4GufhDz-4WTkw",
    stats: [
      ["12", "Standard bets"],
      ["05", "French bets"],
      ["60", "Rounds sampled"]
    ],
    challenge: "輪盤的複雜度來自同一個號碼會同時落在直注、分注、街注、打注、列注與顏色等多種分類；法式投注還會一次拆成多筆直注。0 又是所有大小、單雙與紅黑分類的例外。",
    decisions: [
      "將 12 種一般注區與 5 種法式玩法分層描述，明確列出每個組合包含的號碼與實際注數。",
      "冷熱號以近 60 局為範圍，補上同次數時依最近開出或最接近 0 排序的規則。",
      "大路提供紅黑、打列、大小、單雙四種視圖；珠盤路則保留局號、電子結果與影片回播入口。"
    ],
    coverage: "規格涵蓋一般輪盤、法式快速投注、鄰邊下注、賠率、冷熱號、60 局珠盤路、四種大路、電子開牌、PC／Mobile 與多桌簡化玩法。"
  },
  {
    id: "sic-bo",
    index: "03",
    title: "骰寶",
    englishTitle: "Sic Bo",
    period: "Live Dealer · 2026",
    categories: ["table", "roadmap"],
    tags: ["冷熱號碼", "8 類注區", "回播流程", "路紙切換"],
    summary: "把三顆骰子的組合、統計與路紙顯示整理成可驗證系統。",
    theme: "#d8ff36",
    visual: "dice",
    source: "https://hackmd.io/@RaymondTseng/rycV7Qg9Jx",
    stats: [
      ["08", "Bet families"],
      ["03", "Roadmap modes"],
      ["60", "Rounds sampled"]
    ],
    challenge: "骰寶同時存在單骰、雙骰、圍骰、和值等多種組合；「圍骰」又會改變大小與單雙投注的勝負。除此之外，冷熱號碼還需要處理同次數時的排序規則。",
    decisions: [
      "將八大投注類型分別定義命中條件，並把圍骰造成大小／單雙皆輸設為顯式例外。",
      "建立近 60 局冷熱號排序規則：熱號同次數以最近開出優先，冷號同次數以最接近 0 優先。",
      "把小／大、單／雙、和值拆成可切換路紙，同時定義滿格後左移與 Hover 回播入口。"
    ],
    coverage: "規格涵蓋冷熱號、機率統計、八類投注、開獎紀錄、三種路紙、電子骰結果、即時彩池、多桌畫面與歷史局回播。"
  },
  {
    id: "dragon-tiger",
    index: "04",
    title: "龍虎鬥",
    englishTitle: "Dragon Tiger Fight",
    period: "Live Dealer · 2026",
    categories: ["card", "roadmap"],
    tags: ["11 個注區", "40 局旁注限制", "0.5 秒同步", "8 副牌"],
    summary: "對齊主注、旁注、換靴與電子牌同步的完整桌台規則。",
    theme: "#f5c84c",
    visual: "dragon",
    source: "https://hackmd.io/B9sn_O3ZQiq4EleV1Z2Oww",
    stats: [
      ["11", "Bet areas"],
      ["40", "Side-bet cutoff"],
      ["0.5s", "Sync tolerance"]
    ],
    challenge: "龍虎鬥的核心比牌簡單，但 11 個主注與旁注、和局返還、換靴重置，以及電子牌與現場視訊同步，會共同影響下注、開牌與結算狀態。",
    decisions: [
      "定義 K 最大、A 最小且花色不比大小；和局時龍／虎主注退回一半，旁注依各自條件結算。",
      "第 40 局後停止收大小、單雙、紅黑旁注，並在換靴後重置路紙與統計。",
      "電子牌感應開牌後同步顯示，與視訊誤差控制在 0.5 秒內；多桌只保留龍、虎、和。"
    ],
    coverage: "規格涵蓋八副牌、11 個投注區、下注時間、旁注截止、電子牌同步、60 格珠盤路、大小路、PC／Mobile 與多桌開牌狀態。"
  },
  {
    id: "infinite-blackjack",
    index: "05",
    title: "無限二十一點",
    englishTitle: "Infinite Blackjack",
    period: "Live Dealer · 2025",
    categories: ["card", "table", "roadmap"],
    tags: ["互動流程", "27 段派彩", "分牌狀態", "多桌簡化"],
    summary: "對齊主注、旁注、操作限制與分牌後的互動狀態。",
    theme: "#916bff",
    visual: "twentyone",
    source: "https://hackmd.io/@RaymondTseng/H18v5wnFJx",
    stats: [
      ["07", "Bet types"],
      ["04", "Player actions"],
      ["03", "Card states"]
    ],
    challenge: "二十一點是高度互動型遊戲。要牌、停牌、加倍與分牌會依手牌改變可用性，旁注則各自使用不同牌組合與派彩。多桌模式又無法完整容納單桌互動。",
    decisions: [
      "為要牌、停牌、加倍、分牌建立前置條件；特別註明分 A 只能補一張、分牌後不能加倍。",
      "整理 Pair、Lucky 3、Hot 3、Boom、Lucky Queen 與保險的牌型和派彩矩陣。",
      "多桌模式只保留莊／閒投注，避免在有限空間重現需要逐手操作的完整流程。"
    ],
    coverage: "規格涵蓋主注與六種旁注、操作流程、發牌前／發牌後／分牌後電子牌、PC／Mobile、多桌簡化策略，以及路紙與投注紀錄回播。"
  },
  {
    id: "niu-niu",
    index: "06",
    title: "牛牛",
    englishTitle: "Bull Bull · Niu Niu",
    period: "Live Dealer · 2025",
    categories: ["card", "roadmap"],
    tags: ["動態派彩", "5× 預扣", "多閒家比牌", "5% 抽水"],
    summary: "把平倍、翻倍與餘額預扣轉成清楚的結算和介面規則。",
    theme: "#ffb29f",
    visual: "bull",
    source: "https://hackmd.io/@RaymondTseng/B1M5XuHiJl",
    stats: [
      ["12", "Hand ranks"],
      ["05×", "Balance hold"],
      ["03", "Player hands"]
    ],
    challenge: "翻倍玩法的輸贏金額會由勝方牌型決定，下注時還要預扣五倍餘額；莊家與閒 1–3 又是分別比牌。單純列賠率不足以說明帳戶扣款、返還與畫面顯示。",
    decisions: [
      "分開描述平倍與翻倍，建立莊贏／閒贏兩組牌型倍率，並保留 5% 莊家抽水差異。",
      "用 100 元下注範例完整走過預扣 400、實扣 500、局後返還與最終派彩。",
      "路紙以底色表示各閒家對莊的勝負，紅點標示當局第一個發牌位置。"
    ],
    coverage: "規格涵蓋 12 層牌型順位、平倍／翻倍、餘額預扣、三閒家獨立比牌、路紙、電子開牌、桌台資訊與 PC／Mobile 多桌模式。"
  },
  {
    id: "sedie",
    index: "07",
    title: "色碟",
    englishTitle: "Sedie",
    period: "Live Dealer · 2025",
    categories: ["table", "roadmap"],
    tags: ["珠盤路", "大路", "顏色編碼", "60 格"],
    summary: "定義 0–4 結果的顏色語意，以及兩套路紙的資料流動。",
    theme: "#72d8ca",
    visual: "sedie",
    source: "https://hackmd.io/@RaymondTseng/S1XsisJhyx",
    stats: [
      ["60", "Bead cells"],
      ["02", "Roadmap types"],
      ["03", "Color groups"]
    ],
    challenge: "色碟結果看似簡單，但珠盤路與大路使用不同寫入方式；0–4 又需要同時對應顏色、大小、單雙。若沒有一致定義，歷史資料與統計畫面會出現歧義。",
    decisions: [
      "珠盤路固定 60 格，從上到下再向右寫入；滿格後整欄左移。",
      "用綠色表示 0、藍色表示 1／2、紅色表示 3／4，建立結果與視覺的一致映射。",
      "大路針對大小與單雙顯示：相同結果向下、到底向右，不同結果換欄。"
    ],
    coverage: "規格涵蓋遊戲分類、下注區、60 格珠盤路、大小／單雙大路、結果顏色、資料滿格位移與多桌模式。"
  }
];

const projectGrid = document.querySelector("#projectGrid");
const filterCount = document.querySelector("#filterCount");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const projectDialog = document.querySelector("#projectDialog");
const dialogContent = document.querySelector("#dialogContent");
const dialogClose = document.querySelector("#dialogClose");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function projectVisual(project) {
  if (project.visual === "cards") {
    return `<div class="visual-content visual-cards" aria-hidden="true"><span>A♠</span><span>K♥</span><span>Q♣</span></div>`;
  }

  if (project.visual === "dice") {
    return `<div class="visual-content visual-dice" aria-hidden="true"><span>⚄</span><span>⚅</span><span>⚂</span></div>`;
  }

  if (project.visual === "roulette") {
    return `<div class="visual-content visual-roulette" aria-hidden="true"><div><span>0</span><b>17</b><i>32</i><em>●</em></div></div>`;
  }

  if (project.visual === "dragon") {
    return `<div class="visual-content visual-dragon" aria-hidden="true"><span>龍</span><b>VS</b><span>虎</span></div>`;
  }

  if (project.visual === "twentyone") {
    return `<div class="visual-content visual-twentyone" aria-hidden="true"><strong>21</strong><span>♠</span></div>`;
  }

  if (project.visual === "bull") {
    return `<div class="visual-content visual-bull" aria-hidden="true"><span>J</span><span>Q</span><span>K</span><span>10</span><span>A</span></div>`;
  }

  if (project.visual === "sedie") {
    return `<div class="visual-content visual-sedie" aria-hidden="true"><span style="--chip:#25a76e">0</span><span style="--chip:#3478e5">1</span><span style="--chip:#3478e5">2</span><span style="--chip:#e2554d">3</span><span style="--chip:#e2554d">4</span></div>`;
  }

  return `<div class="visual-content visual-private" aria-hidden="true"><strong>⌁</strong><span>Private</span></div>`;
}

function renderProjects(filter = "all") {
  const visibleProjects = projects.filter((project) => filter === "all" || project.categories.includes(filter));
  projectGrid.classList.toggle("is-filtered", filter !== "all");

  projectGrid.innerHTML = projects
    .map((project) => {
      const hidden = !visibleProjects.includes(project);
      return `
        <article class="project-card reveal" data-project="${escapeHtml(project.id)}" ${hidden ? "hidden" : ""}>
          <button class="card-click-target" type="button" data-open-project="${escapeHtml(project.id)}" aria-label="查看 ${escapeHtml(project.title)} 案例"></button>
          <div class="project-visual" style="--visual-bg:${escapeHtml(project.theme)}">
            <span class="project-number">CASE ${escapeHtml(project.index)}</span>
            ${projectVisual(project)}
          </div>
          <div class="project-body">
            <div class="project-meta"><span>${escapeHtml(project.period)}</span><span>Case study</span></div>
            <h3>${escapeHtml(project.title)}<small>${escapeHtml(project.englishTitle)}</small></h3>
            <p class="project-summary">${escapeHtml(project.summary)}</p>
            <div class="project-tags">${project.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
          </div>
          <span class="project-arrow" aria-hidden="true">↗</span>
        </article>
      `;
    })
    .join("");

  filterCount.textContent = `${visibleProjects.length} CASE${visibleProjects.length === 1 ? "" : "S"}`;
  observeRevealElements();
}

function sourceActions(project) {
  if (project.source) {
    return `<a class="button button-primary" href="${escapeHtml(project.source)}" target="_blank" rel="noreferrer">閱讀原始規格 <span aria-hidden="true">↗</span></a>`;
  }

  return project.sources
    .map(
      (source, index) =>
        `<a class="button button-ghost" href="${escapeHtml(source)}" target="_blank" rel="noreferrer">受限文件 ${index + 1} <span aria-hidden="true">↗</span></a>`
    )
    .join("");
}

function openProject(projectId) {
  const project = projects.find((item) => item.id === projectId);
  if (!project) return;

  dialogContent.innerHTML = `
    <header class="dialog-hero" style="--dialog-bg:${escapeHtml(project.theme)}">
      <p class="eyebrow">Case ${escapeHtml(project.index)} · ${escapeHtml(project.period)}</p>
      <h2 id="dialogTitle">${escapeHtml(project.title)}<small>${escapeHtml(project.englishTitle)}</small></h2>
      <p>${escapeHtml(project.summary)}</p>
    </header>
    <div class="dialog-body">
      <div class="dialog-tags">${project.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
      <div class="dialog-stat-grid">
        ${project.stats
          .map(
            ([value, label]) => `
              <div class="dialog-stat">
                <strong>${escapeHtml(value)}</strong>
                <span>${escapeHtml(label)}</span>
              </div>
            `
          )
          .join("")}
      </div>
      <section class="dialog-section">
        <h3>Challenge</h3>
        <p>${escapeHtml(project.challenge)}</p>
      </section>
      <section class="dialog-section">
        <h3>Key decisions</h3>
        <ul class="dialog-points">${project.decisions.map((decision) => `<li>${escapeHtml(decision)}</li>`).join("")}</ul>
      </section>
      <section class="dialog-section">
        <h3>Specification scope</h3>
        <p>${escapeHtml(project.coverage)}</p>
      </section>
      ${project.sources ? `<p class="dialog-note">原始文件目前回傳權限限制，因此本案例不展示未經驗證的內容。</p>` : ""}
      <div class="dialog-actions">${sourceActions(project)}</div>
    </div>
  `;

  projectDialog.showModal();
  dialogClose.focus();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    renderProjects(button.dataset.filter);
  });
});

projectGrid.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-open-project]");
  if (trigger) openProject(trigger.dataset.openProject);
});

dialogClose.addEventListener("click", () => projectDialog.close());

projectDialog.addEventListener("click", (event) => {
  const bounds = projectDialog.getBoundingClientRect();
  const clickedBackdrop =
    event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (clickedBackdrop) projectDialog.close();
});

let revealObserver;

function observeRevealElements() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  }

  document.querySelectorAll(".reveal:not(.is-visible)").forEach((element) => revealObserver.observe(element));
}

document.querySelector("#currentYear").textContent = new Date().getFullYear();
renderProjects();
