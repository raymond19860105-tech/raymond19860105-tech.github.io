const projects = [
  {
    id: "ky-product-planning",
    index: "01",
    title: "KY Live Dealer 整體企畫",
    englishTitle: "Product & System Planning",
    period: "Product foundation · 2025",
    categories: ["strategy"],
    tags: ["API 與錢包", "8 種語系", "11 種幣別", "跨裝置架構"],
    summary: "從 API、錢包與遊戲大廳開始，建立整體產品的第一版需求基線。",
    theme: "#8ab0ff",
    visual: "platform",
    source: "https://hackmd.io/@RaymondTseng/ryAGvgwOye",
    media: [
      {
        src: "assets/videos/ky-live-gameplay.mp4",
        poster: "assets/images/ky-live-gameplay-poster.svg",
        label: "百家樂遊戲實機畫面",
        caption: "Live Dealer 桌台、下注區與路紙在同一畫面中的實際呈現。"
      },
      {
        src: "assets/videos/ky-live-onsite-demo.mp4",
        poster: "assets/images/ky-live-onsite-poster.svg",
        label: "現場操作與版本驗證",
        caption: "以實機環境確認登入、桌台載入與投注流程。"
      }
    ],
    stats: [
      ["02", "Wallet modes"],
      ["08", "Languages"],
      ["11", "Currencies"]
    ],
    challenge: "在拆解單一遊戲前，產品必須先回答平台如何進出、資金如何串接、桌台如何管理，以及不同語系、幣別和裝置如何共用同一套服務。若缺少這層基線，後續每款遊戲都可能建立在不同假設上。",
    decisions: [
      "先定義轉帳錢包與單一錢包兩種 API 模式，以及大廳、指定桌台兩種玩家入口。",
      "將遊戲別開關、桌台開關、代理返回連結、返利與流水等營運需求納入系統層規格。",
      "以同一資訊架構串起網頁大廳、單桌、多桌與 Mobile，同時標示視訊、路紙和下注狀態的裝置差異。"
    ],
    coverage: "規格涵蓋 8 種語系、11 種幣別、錢包與入口 API、遊戲大廳、網頁版百家樂、PC 多桌、Mobile 大廳／單桌／多桌，以及驗證、回播和好路提示等共通功能。"
  },
  {
    id: "software-service-agreement",
    index: "02",
    title: "軟體授權與服務合約",
    englishTitle: "Software Licence & Service Agreement",
    period: "Commercial framework · 2025",
    categories: ["strategy"],
    tags: ["授權與分授權", "SLA", "智慧財產", "責任與終止"],
    summary: "把產品合作關係整理成可執行的授權、服務水準與風險邊界。",
    theme: "#c9c4ff",
    visual: "contract",
    source: "https://hackmd.io/@RaymondTseng/BkQNP3W-gl",
    stats: [
      ["15", "Main sections"],
      ["03", "Appendices"],
      ["99.5%", "Availability target"]
    ],
    challenge: "Live Dealer 方案同時牽涉供應方、平台、營運商與終端玩家。授權範圍、費用、區域與合規、保密與智慧財產、服務水準、責任和終止條件若沒有一致結構，產品、商務與法務容易各自採用不同版本。",
    decisions: [
      "以定義條款和 15 個主章節建立共同語言，清楚區分授權、分授權、使用限制及各方義務。",
      "將系統、使用者介面、派生作品、商標與機密資訊的權利邊界分開處理。",
      "在 SLA 附錄中定義可用性、故障優先級、回應與解決時限，以及未達服務水準時的補償機制。"
    ],
    coverage: "合約涵蓋許可、雙方義務、費用支付、期限終止、保密、智慧財產、使用限制、責任與賠償、法遵及爭議處理；三份附錄補充商務條件、遊戲清單與服務水準。"
  },
  {
    id: "sports-operations-report",
    index: "03",
    title: "體育營運月報",
    englishTitle: "Sports Operations Report",
    period: "Operations & analytics · Oct 2023",
    categories: ["operations"],
    tags: ["月度營運", "風控管理", "代理成長", "事故資損"],
    summary: "把產品進度、風控、代理表現與資損事件整理成月度營運決策。",
    theme: "#ffba66",
    visual: "operations",
    sourceStatus: "原始月報含內部營運資料，未公開下載",
    stats: [
      ["8,928萬", "October turnover"],
      ["9,089", "Active members"],
      ["11.7%", "Risk-account share"]
    ],
    challenge: "體育營運同時包含前端客製化、後台計算、代理串接、日常風控與事故處理。若只分開回報任務與數據，團隊很難判斷成長、風險和開發優先順序之間的關係。",
    decisions: [
      "以季度里程碑、當月完成、進行中與次月任務四個層級整理產品和營運進度。",
      "用近三個月流水、輸贏與活躍會員比較趨勢，再拆解主要代理的活躍與投注變化。",
      "將維護與拉單異常換算成資損金額和占比，連結到資料庫效能優化與客服溝通機制。"
    ],
    coverage: "月報涵蓋體育前端客製化、後台有效投注計算、代理接入、1,065 個風控帳號、三個月營運數據、144 萬資損事件、主要代理成長，以及次月 5% 流水成長預測。"
  },
  {
    id: "three-card-poker",
    index: "04",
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
    index: "05",
    title: "輪盤",
    englishTitle: "Roulette",
    period: "Live Dealer · 2026",
    categories: ["table", "roadmap"],
    tags: ["12 類注區", "法式投注", "冷熱號碼", "4 種路紙"],
    summary: "把 0–36 的下注組合、法式快注與統計視圖整合成一致體驗。",
    theme: "#ff7864",
    visual: "roulette",
    source: "https://hackmd.io/@RaymondTseng/B1fa9h9t1e",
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
    index: "06",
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
    index: "07",
    title: "龍虎鬥",
    englishTitle: "Dragon Tiger Fight",
    period: "Live Dealer · 2026",
    categories: ["card", "roadmap"],
    tags: ["11 個注區", "40 局旁注限制", "0.5 秒同步", "8 副牌"],
    summary: "對齊主注、旁注、換靴與電子牌同步的完整桌台規則。",
    theme: "#f5c84c",
    visual: "dragon",
    source: "https://hackmd.io/@RaymondTseng/rJW6jyW4-x",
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
    index: "08",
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
    index: "09",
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
    index: "10",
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

function renderProjects(filter = "all") {
  const visibleProjects = projects.filter((project) => filter === "all" || project.categories.includes(filter));

  projectGrid.innerHTML = projects
    .map((project) => {
      const hidden = !visibleProjects.includes(project);
      return `
        <article class="project-row" data-project="${escapeHtml(project.id)}" ${hidden ? "hidden" : ""}>
          <button class="card-click-target" type="button" data-open-project="${escapeHtml(project.id)}" aria-label="查看 ${escapeHtml(project.title)} 案例"></button>
          <span class="project-index">${escapeHtml(project.index)}</span>
          <div class="project-copy">
            <h3>${escapeHtml(project.title)}<small>${escapeHtml(project.englishTitle)}</small></h3>
            <p class="project-summary">${escapeHtml(project.summary)}</p>
          </div>
          <div class="project-meta" aria-label="案例重點">
            ${project.tags.slice(0, 3).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}
            <div class="project-result"><strong>${escapeHtml(project.stats[0][0])}</strong><span>${escapeHtml(project.stats[0][1])}</span></div>
          </div>
          <span class="project-arrow" aria-hidden="true">→</span>
        </article>
      `;
    })
    .join("");

  filterCount.textContent = `${visibleProjects.length} CASE${visibleProjects.length === 1 ? "" : "S"}`;
}

function sourceActions(project) {
  if (project.source) {
    return `<a class="button button-primary" href="${escapeHtml(project.source)}" target="_blank" rel="noreferrer">閱讀原始規格 <span aria-hidden="true">↗</span></a>`;
  }

  if (project.sourceStatus) {
    return `<span class="source-status">${escapeHtml(project.sourceStatus)}</span>`;
  }

  if (!Array.isArray(project.sources)) {
    return `<span class="source-status">原始文件未公開</span>`;
  }

  return project.sources
    .map(
      (source, index) =>
        `<a class="button button-ghost" href="${escapeHtml(source)}" target="_blank" rel="noreferrer">受限文件 ${index + 1} <span aria-hidden="true">↗</span></a>`
    )
    .join("");
}

function projectMedia(project) {
  if (!Array.isArray(project.media) || project.media.length === 0) return "";

  return `
    <section class="dialog-media" aria-labelledby="dialogMediaTitle">
      <div class="dialog-media-heading">
        <p class="eyebrow">Product footage</p>
        <h3 id="dialogMediaTitle">遊戲畫面</h3>
      </div>
      <div class="dialog-media-grid">
        ${project.media
          .map(
            (media) => `
              <figure>
                <div class="video-frame">
                  <video controls playsinline preload="metadata" poster="${escapeHtml(media.poster)}" aria-label="${escapeHtml(media.label)}">
                    <source src="${escapeHtml(media.src)}" type="video/mp4" />
                    您的瀏覽器不支援影片播放。
                  </video>
                </div>
                <figcaption><strong>${escapeHtml(media.label)}</strong><span>${escapeHtml(media.caption)}</span></figcaption>
              </figure>
            `
          )
          .join("")}
      </div>
    </section>
  `;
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
      ${projectMedia(project)}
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

projectDialog.addEventListener("close", () => {
  projectDialog.querySelectorAll("video").forEach((video) => {
    video.pause();
    video.currentTime = 0;
  });
});

projectDialog.addEventListener("click", (event) => {
  const bounds = projectDialog.getBoundingClientRect();
  const clickedBackdrop =
    event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  if (clickedBackdrop) projectDialog.close();
});

document.querySelector("#currentYear").textContent = new Date().getFullYear();
renderProjects();
