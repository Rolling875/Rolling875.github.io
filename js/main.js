/* ============================================================
   渲染逻辑 —— 一般不用改这个文件，内容都在 data.js
   ============================================================ */

// 防止数据里的特殊字符破坏页面
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, function (ch) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
  });
}

// 把嵌入地址转成可直接打开的观看页
function videoPageUrl(url) {
  const u = String(url || "");
  const yt = u.match(/youtube\.com\/embed\/([\w-]+)/);
  if (yt) return "https://www.youtube.com/watch?v=" + yt[1];
  const bv = u.match(/[?&]bvid=([\w]+)/);
  if (bv) return "https://www.bilibili.com/video/" + bv[1];
  return u.replace(/^https?:/, "https:");
}

// 生成 SMH 媒体库只读下载直链（content_disposition=attachment 强制下载，保留原文件名）
function smhDownloadUrl(file) {
  if (!SMH_DOWNLOAD || !file) return "";
  const path = String(file).split("/").map(function (seg) { return encodeURIComponent(seg); }).join("/");
  return SMH_DOWNLOAD.host + "/api/v1/file/" + encodeURIComponent(SMH_DOWNLOAD.library) +
    "/-/" + path + "?access_token=" + encodeURIComponent(SMH_DOWNLOAD.token) +
    "&content_disposition=attachment&purpose=download";
}

function initials(name) {
  if (/[\u4e00-\u9fa5]/.test(name)) return name.slice(0, 2);
  return name.split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();
}

function renderChrome() {
  const brand = document.getElementById("brand");
  if (brand) brand.innerHTML = esc(SITE.brand || initials(SITE.name)) + "<span>.</span>";
  const footerName = document.getElementById("footer-name");
  if (footerName) footerName.textContent = SITE.name;
  const footerYear = document.getElementById("footer-year");
  if (footerYear) footerYear.textContent = new Date().getFullYear();
  document.title = document.title.replace("你的名字", SITE.name);
}

function tagHtml(tags) {
  if (!tags || !tags.length) return "";
  return '<div class="tags">' + tags.map(function (t) {
    return '<span class="tag">' + esc(t) + "</span>";
  }).join("") + "</div>";
}

function hasMedia(p) {
  return (p.videos && p.videos.length) || (p.downloads && p.downloads.length) || p.webgl || (p.attachments && p.attachments.length);
}

/* ---------- 首页 ---------- */
function initIndex() {
  const grid = document.getElementById("project-grid");
  if (!grid) return;

  const qr = document.getElementById("wechat-qr");
  if (qr && SITE.wechatQr) qr.setAttribute("data-src", SITE.wechatQr);

  grid.innerHTML = PROJECTS.map(function (p) {
    const monogram = p.cover ? "" : '<span class="cover-monogram">' + esc(p.title.slice(0, 2).toUpperCase()) + "</span>";
    const badges = '<div class="card-badges"><span class="badge">' + esc(p.year) + "</span>" +
      (hasMedia(p) ? '<span class="badge badge-play">▶ 有料</span>' : "") + "</div>";
    const coverAttr = p.cover
      ? ' data-cover="' + esc(p.cover) + '"'
      : ' style="background:radial-gradient(circle at 28% 22%, ' + esc(p.accent) + '66, transparent 62%),linear-gradient(135deg, #1b2030, #0c0f16)"';
    return '<a class="card" style="--card-accent:' + esc(p.accent) + '" href="project.html?id=' + encodeURIComponent(p.id) + '">' +
      '<div class="card-cover"' + coverAttr + '>' + monogram + badges + "</div>" +
      '<div class="card-body">' +
        '<p class="card-cat">' + esc(p.category) + "</p>" +
        "<h3>" + esc(p.title) + "</h3>" +
        '<p class="card-summary">' + esc(p.summary) + "</p>" +
        tagHtml(p.tags) +
      "</div></a>";
  }).join("");
}

// 作品封面延迟加载：进入作品页时才把 data-cover 换成真实背景图
function loadCovers() {
  document.querySelectorAll(".card-cover[data-cover]").forEach(function (el) {
    const url = el.getAttribute("data-cover");
    if (url && !el.style.backgroundImage) {
      el.style.backgroundImage = "url('" + url + "')";
      el.removeAttribute("data-cover");
    }
  });
}

/* ---------- 详情页 ---------- */
function initDetail() {
  const detail = document.getElementById("detail");
  if (!detail) return;

  const id = new URLSearchParams(window.location.search).get("id");
  const index = PROJECTS.findIndex(function (p) { return p.id === id; });
  if (index === -1) {
    detail.innerHTML = '<div class="empty-state"><h2>没有找到这个项目</h2><p>回到作品列表看看吧。</p></div>';
    return;
  }

  const p = PROJECTS[index];
  document.title = p.title + " · " + SITE.name;
  detail.style.setProperty("--card-accent", p.accent);

  let html = '<header class="detail-head">' +
    '<p class="eyebrow">' + esc(p.category) + " · " + esc(p.year) + "</p>" +
    "<h1>" + esc(p.title) + "</h1>" +
    '<p class="summary">' + esc(p.summary) + "</p>" +
    '<dl class="detail-meta">' +
      "<div><dt>职责</dt><dd>" + esc(p.role) + "</dd></div>" +
      "<div><dt>周期</dt><dd>" + esc(p.duration) + "</dd></div>" +
      "<div><dt>标签</dt><dd>" + esc((p.tags || []).join(" / ")) + "</dd></div>" +
    "</dl></header>";

  html += '<div class="detail-body">';

  // 试玩（如有 WebGL 构建）
  if (p.webgl) {
    html += '<section class="detail-block">' +
      "<h2>浏览器试玩</h2>" +
      '<div class="embed-bar"><span class="hint">Unity WebGL · 建议用桌面浏览器，首次加载需要几十秒</span>' +
      '<button class="btn" type="button" onclick="var f=document.getElementById(\'webgl-frame\');f&&f.requestFullscreen&&f.requestFullscreen()">全屏</button></div>' +
      '<div class="embed-frame" id="webgl-frame"><iframe src="' + esc(p.webgl) +
      '" title="' + esc(p.title) + ' WebGL 试玩" allow="fullscreen; autoplay" allowfullscreen loading="lazy"></iframe></div>' +
      "</section>";
  }

  // 视频原文件下载（优先级更高，放在玩家视频之前）
  if (p.downloads && p.downloads.length) {
    html += '<section class="detail-block"><h2>视频文件下载</h2>' +
      '<p class="hint">' + esc(SMH_DOWNLOAD.note) + '</p><div class="download-list">' +
      p.downloads.map(function (d) {
        const url = /^https?:\/\//i.test(d.file) ? d.file : smhDownloadUrl(d.file);
        const save = d.saveName ? ' download="' + esc(d.saveName) + '"' : "";
        return '<a class="download-link" href="' + esc(url) + '"' + save + ' rel="noopener">' +
          '<span class="file-icon">↓</span><span class="dtitle">' + esc(d.title) + '</span>' +
          (d.size ? '<span class="dsize">' + esc(d.size) + '</span>' : "") +
          '<span class="daction">下载 ↓</span></a>';
      }).join("") + "</div></section>";
  }

  // 设计文档下载（优先级更高，放在玩家视频之前）
  if (p.attachments && p.attachments.length) {
    html += '<section class="detail-block"><h2>工作及设计文档</h2><div class="attachment-list">' +
      p.attachments.map(function (a) {
        // 走 SMH 直链：content_disposition=attachment 让手机浏览器强制下载，而非在线打开
        const url = /^https?:\/\//i.test(a.file) ? a.file : smhDownloadUrl(a.file);
        const save = a.saveName ? ' download="' + esc(a.saveName) + '"' : " download";
        return '<a class="attachment" href="' + esc(url) + '"' + save + ' rel="noopener"><span class="file-icon">↓</span>' +
          '<span class="dtitle">' + esc(a.title) + '</span>' +
          (a.size ? '<span class="dsize">' + esc(a.size) + '</span>' : "") +
          '<span class="daction">下载 ↓</span></a>';
      }).join("") + "</div></section>";
  }

  // 视频只放可点击链接（iframe 在内嵌预览环境常被拦截）
  if (p.videos && p.videos.length) {
    html += '<section class="detail-block"><h2>玩家视频</h2>' +
      '<p class="hint">点击标题在新窗口打开观看。</p><div class="video-list">' +
      p.videos.map(function (v) {
        return '<a class="video-link" href="' + esc(videoPageUrl(v.url)) +
          '" target="_blank" rel="noopener"><span class="play">▶</span><span class="vtitle">' +
          esc(v.title) + '</span><span class="src">' + esc(v.source || "视频链接") + " ↗</span></a>";
      }).join("") + "</div></section>";
  }

  // 截图
  if (p.screenshots && p.screenshots.length) {
    html += '<section class="detail-block"><h2>' + esc(p.screenshotTitle || "截图") + '</h2><div class="gallery">' +
      p.screenshots.map(function (src) {
        return '<img src="' + esc(src) + '" alt="' + esc(p.title) + ' 截图" loading="lazy">';
      }).join("") + "</div></section>";
  }

  if (p.external) {
    html += '<section class="detail-block"><a class="btn btn-primary" href="' + esc(p.external) +
      '" target="_blank" rel="noopener">查看项目链接 ↗</a></section>';
  }

  // 项目介绍与我的职责放在最后
  if (p.description && p.description.length) {
    html += '<section class="detail-block"><h2>项目中的工作内容</h2>' +
      p.description.map(function (para) { return "<p>" + esc(para) + "</p>"; }).join("") +
      "</section>";
  }

  html += "</div>";
  detail.innerHTML = html;

  const nav = document.getElementById("detail-nav");
  const prev = PROJECTS[index - 1];
  const next = PROJECTS[index + 1];
  nav.innerHTML =
    (prev ? '<a href="project.html?id=' + encodeURIComponent(prev.id) + '">← ' + esc(prev.title) + "</a>" : "<span></span>") +
    (next ? '<a href="project.html?id=' + encodeURIComponent(next.id) + '">' + esc(next.title) + " →</a>" : "<span></span>");
}

/* ---------- 场景首页：页签视图切换 ---------- */
function initViews() {
  const views = document.querySelectorAll(".view");
  const links = document.querySelectorAll('.nav a[href^="#"]');
  if (!views.length || !links.length) return;

  function activate(id, updateHash) {
    views.forEach(function (v) { v.classList.toggle("active", v.id === id); });
    links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + id); });
    // 按需加载：只在该页签被打开时才拉取 heavier 资源
    if (id === "works") loadCovers();
    if (id === "contact") {
      const qr = document.getElementById("wechat-qr");
      if (qr && qr.getAttribute("data-src") && !qr.src) qr.src = qr.getAttribute("data-src");
    }
    if (id === "resume") {
      const frame = document.getElementById("resume-frame");
      if (frame && frame.getAttribute("data-src") && !frame.src) frame.src = frame.getAttribute("data-src");
    }
    if (updateHash && history.replaceState) history.replaceState(null, "", "#" + id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  links.forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      activate(a.getAttribute("href").slice(1), true);
    });
  });

  window.addEventListener("hashchange", function () {
    const id = window.location.hash.slice(1);
    let valid = false;
    views.forEach(function (v) { if (v.id === id) valid = true; });
    if (valid) activate(id, false);
  });

  const hash = window.location.hash.slice(1);
  let valid = false;
  views.forEach(function (v) { if (v.id === hash) valid = true; });
  activate(valid ? hash : "home", false);
}

/* ---------- 简历页签：让 iframe 自适应内容高度 ---------- */
function initResume() {
  const frame = document.getElementById("resume-frame");
  if (!frame) return;
  function fit() {
    try {
      const doc = frame.contentDocument || (frame.contentWindow && frame.contentWindow.document);
      if (!doc || !doc.body) return;
      frame.style.height = Math.max(doc.body.scrollHeight, window.innerHeight - 64) + "px";
    } catch (e) {
      frame.style.height = Math.max(window.innerHeight - 64, 900) + "px";
    }
  }
  frame.addEventListener("load", function () { fit(); setTimeout(fit, 300); });
  window.addEventListener("resize", fit);
}

/* ---------- 酒保欢迎语：逐字打字 ---------- */
const WELCOME = "欢迎光临，我的朋友，这里是关卡策划林雨熙的个人空间，简历和作品在上方页签。\n当然，您也可以随便逛逛";

function initWelcome() {
  const el = document.getElementById("welcome-text");
  if (!el) return;
  let i = 0;
  setTimeout(function () {
    const timer = setInterval(function () {
      i += 1;
      el.textContent = WELCOME.slice(0, i);
      if (i >= WELCOME.length) clearInterval(timer);
    }, 80);
  }, 400);
}

renderChrome();
initIndex();
initDetail();
initViews();
initWelcome();
initResume();
