import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'docs', '.vitepress', 'dist');
const PREVIEW_DIR = path.join(ROOT_DIR, 'local-preview');
const ENTRY_HTML = path.join(ROOT_DIR, '本地预览.html');

const SITE_ORIGIN = 'https://jichangdaquan.click';
const SITE_BRAND = '机场大全';
const TODAY = '2026-12-05';

function walkHtmlFiles(dir, base = dir, include404 = false) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind' || entry.name === 'assets' || entry.name === 'go') continue;
      results.push(...walkHtmlFiles(full, base, include404));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      const rel = path.relative(base, full).replace(/\\/g, '/');
      if (include404 || rel !== '404.html') {
        results.push({ full, rel });
      }
    }
  }
  return results.sort((a, b) => a.rel.localeCompare(b.rel));
}

function toCanonicalUrl(rel) {
  if (rel === 'index.html') return `${SITE_ORIGIN}/`;
  if (rel.endsWith('/index.html')) {
    return `${SITE_ORIGIN}/${rel.slice(0, -'index.html'.length)}`;
  }
  return `${SITE_ORIGIN}/${rel}`;
}

function extractTitleAndDesc(html) {
  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  return {
    title: (titleMatch ? titleMatch[1] : SITE_BRAND).replace(/\s*\|\s*机场大全$/, '').trim(),
    description: descMatch ? descMatch[1].trim() : '',
  };
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildSitemapXml(htmlFiles) {
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];
  for (const f of htmlFiles) {
    const url = toCanonicalUrl(f.rel);
    let priority = '0.7';
    if (f.rel === 'index.html') priority = '1.0';
    else if (f.rel.endsWith('/index.html') || f.rel.includes('huanqiuti-review')) priority = '0.9';
    else if (f.rel.startsWith('indigo-catalog/') || f.rel.startsWith('brand-scrolls/')) priority = '0.8';
    lines.push('  <url>');
    lines.push(`    <loc>${escapeXml(url)}</loc>`);
    lines.push(`    <lastmod>${TODAY}</lastmod>`);
    lines.push(`    <priority>${priority}</priority>`);
    lines.push('  </url>');
  }
  lines.push('</urlset>');
  return lines.join('\n') + '\n';
}

function buildRssXml(htmlFiles) {
  const featured = htmlFiles.filter(
    (f) =>
      f.rel !== 'index.html' &&
      f.rel !== 'sitemap.html' &&
      !f.rel.endsWith('/index.html')
  );
  const itemsXml = featured
    .slice(0, 20)
    .map((f) => {
      const html = fs.readFileSync(f.full, 'utf8');
      const { title, description } = extractTitleAndDesc(html);
      const link = toCanonicalUrl(f.rel);
      return [
        '    <item>',
        `      <title>${escapeXml(title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid>${escapeXml(link)}</guid>`,
        `      <pubDate>Sat, 05 Dec 2026 09:00:00 +0800</pubDate>`,
        `      <description>${escapeXml(description)}</description>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    '  <channel>',
    `    <title>${escapeXml(SITE_BRAND)} — AI 工具、流媒体与跨境工作流选型档案库</title>`,
    `    <link>${SITE_ORIGIN}/</link>`,
    '    <description>聚焦 AI 工具、国际流媒体与跨境远程办公的中立选型档案、客户端百科与风控指南。</description>',
    '    <language>zh-CN</language>',
    itemsXml,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}

function buildRobotsTxt() {
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /go/',
    '',
    `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
    '',
  ].join('\n');
}

function buildLocalEnhanceScript(searchItemsJson) {
  return `(function () {
  var SEARCH_ITEMS = ${searchItemsJson};

  function copyFallback(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return execCopy(text); });
    }
    return Promise.resolve(execCopy(text));
  }

  function execCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  document.addEventListener('click', function (ev) {
    var copyBtn = ev.target.closest('[data-copy-code]');
    if (copyBtn) {
      var code = copyBtn.getAttribute('data-copy-code');
      copyFallback(code).then(function (ok) {
        if (!ok) return;
        copyBtn.classList.add('is-copied');
        var span = copyBtn.querySelector('span');
        if (span) span.textContent = '已复制 ✓';
        setTimeout(function () {
          copyBtn.classList.remove('is-copied');
          if (span) span.textContent = code;
        }, 2000);
      });
      return;
    }

    var foldBtn = ev.target.closest('.indigotile-fold-toggle');
    if (foldBtn) {
      var fold = foldBtn.closest('[data-indigotile-fold]');
      if (fold) {
        var collapsed = fold.classList.toggle('is-collapsed');
        foldBtn.textContent = collapsed ? '展开全文' : '收起细节';
        foldBtn.setAttribute('aria-expanded', String(!collapsed));
      }
      return;
    }

    var navTrigger = ev.target.closest('.indigotile-nav-trigger');
    if (navTrigger) {
      ev.stopPropagation();
      var navItem = navTrigger.closest('.indigotile-nav-item');
      var wasOpen = navItem.classList.contains('is-open');
      document.querySelectorAll('.indigotile-nav-item.is-open').forEach(function (el) {
        el.classList.remove('is-open');
      });
      if (!wasOpen) navItem.classList.add('is-open');
      return;
    }

    if (!ev.target.closest('.indigotile-nav-island')) {
      document.querySelectorAll('.indigotile-nav-item.is-open').forEach(function (el) {
        el.classList.remove('is-open');
      });
    }

    var mobToggle = ev.target.closest('.indigotile-mobile-toggle');
    if (mobToggle) {
      var drawer = document.querySelector('.indigotile-mobile-drawer');
      if (drawer) drawer.classList.toggle('is-open');
      return;
    }

    if (ev.target.closest('.indigotile-drawer-backdrop') || ev.target.closest('.indigotile-drawer-head button')) {
      var d = document.querySelector('.indigotile-mobile-drawer');
      if (d) d.classList.remove('is-open');
    }
  });

  // Back to top
  var backBtn = document.querySelector('.indigotile-backtop');
  if (backBtn) {
    window.addEventListener('scroll', function () {
      backBtn.style.display = window.scrollY > 500 ? 'inline-flex' : 'none';
    }, { passive: true });
    backBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  }

  // Homepage search redirect relative path
  var homeForm = document.querySelector('[data-indigotile-home-archive] form');
  if (homeForm) {
    homeForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var inp = homeForm.querySelector('input[type="search"]');
      var q = inp ? inp.value.trim() : '';
      var target = 'cost-estimator/search.html' + (q ? '?q=' + encodeURIComponent(q) : '');
      window.location.href = target;
    });
  }

  // Local Search Page filtering
  var searchRoot = document.querySelector('[data-indigotile-search-tool]');
  if (searchRoot) {
    var searchInp = searchRoot.querySelector('input[type="search"]');
    var cards = Array.from(searchRoot.querySelectorAll('article.indigotile-card'));
    var tabs = Array.from(searchRoot.querySelectorAll('[role="tab"]'));
    var activeCat = 'all';

    function filterSearch() {
      var q = (searchInp && searchInp.value ? searchInp.value : '').trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (card, idx) {
        var meta = SEARCH_ITEMS[idx] || {};
        var catOk = activeCat === 'all' || meta.category === activeCat;
        var textOk = !q || (card.textContent || '').toLowerCase().indexOf(q) >= 0 || (meta.keywords || '').toLowerCase().indexOf(q) >= 0;
        var visible = catOk && textOk;
        card.style.display = visible ? '' : 'none';
        if (visible) shown++;
      });
      var counter = searchRoot.querySelector('strong');
      if (counter && counter.textContent.indexOf('检索结果') >= 0) {
        counter.textContent = '检索结果：共 ' + shown + ' 条匹配档案';
      }
    }

    var params = new URLSearchParams(window.location.search);
    var initQ = params.get('q');
    if (initQ && searchInp) {
      searchInp.value = initQ;
    }

    tabs.forEach(function (tab, i) {
      var keys = ['all', 'brand', 'pricing', 'client', 'protocol'];
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('is-active'); });
        tab.classList.add('is-active');
        activeCat = keys[i] || 'all';
        filterSearch();
      });
    });

    if (searchInp) {
      searchInp.addEventListener('input', filterSearch);
    }
    var sForm = searchRoot.querySelector('form');
    if (sForm) {
      sForm.addEventListener('submit', function (ev) { ev.preventDefault(); filterSearch(); });
    }
    filterSearch();
  }

  // Brand table filter pills in offline mode
  var brandDir = document.querySelector('[data-indigotile-brand-directory]');
  if (brandDir) {
    var pills = Array.from(brandDir.querySelectorAll('.indigotile-filter-row .indigotile-pill-btn'));
    var rows = Array.from(brandDir.querySelectorAll('tbody tr'));
    pills.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        pills.forEach(function (p) { p.classList.remove('is-active'); });
        btn.classList.add('is-active');
        rows.forEach(function (tr) {
          var txt = tr.textContent || '';
          var show = true;
          if (idx === 1) show = txt.indexOf('月付') >= 0;
          else if (idx === 2) show = txt.indexOf('年付') >= 0;
          else if (idx === 3) show = txt.indexOf('不限时') >= 0 || txt.indexOf('备用包') >= 0;
          else if (idx === 4) show = tr.querySelector('[data-copy-code]') !== null;
          tr.style.display = show ? '' : 'none';
        });
      });
    });
  }

  // Pricing table filter pills in offline mode
  var priceRoot = document.querySelector('[data-indigotile-pricing-explorer]');
  if (priceRoot) {
    var pPills = Array.from(priceRoot.querySelectorAll('.indigotile-filter-row .indigotile-pill-btn'));
    var pRows = Array.from(priceRoot.querySelectorAll('tbody tr'));
    pPills.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        pPills.forEach(function (p) { p.classList.remove('is-active'); });
        btn.classList.add('is-active');
        pRows.forEach(function (tr) {
          var txt = tr.textContent || '';
          var show = true;
          if (idx === 1) show = txt.indexOf('月付周期') >= 0;
          else if (idx === 2) show = txt.indexOf('年付入门') >= 0;
          else if (idx === 3) show = txt.indexOf('按量不限时') >= 0;
          tr.style.display = show ? '' : 'none';
        });
      });
    });
  }
})();
`;
}

function rewriteForLocalPreview(html, relPath, inlineCss, depthPrefix, localScriptRelPath) {
  let out = html;

  // Remove module scripts and preloads that fail CORS under file://
  out = out.replace(/<script\s+type="module"[\s\S]*?<\/script>/gi, '');
  out = out.replace(/<link\s+rel="(?:modulepreload|preload)"[^>]*>/gi, '');
  out = out.replace(/<link\s+rel="stylesheet"[^>]*href="\/(?:assets\/|vp-icons\.css)[^"]*"[^>]*>/gi, '');

  // Inline all built CSS directly inside <head>
  out = out.replace('</head>', `<style data-indigotile-inline-css>${inlineCss}</style>\n</head>`);

  // Rewrite root-relative internal href/src links to relative paths for file:// double-click navigation
  out = out.replace(/(href|src)="\/([^"]*)"/gi, (full, attr, target) => {
    if (target.startsWith('/')) return full; // protocol-relative URL
    // Split query and hash
    const match = target.match(/^([^?#]*)([?#].*)?$/);
    const cleanTarget = match ? match[1] : target;
    const suffix = match && match[2] ? match[2] : '';

    if (cleanTarget === '' || cleanTarget.endsWith('/')) {
      return `${attr}="${depthPrefix}${cleanTarget}index.html${suffix}"`;
    }
    if (cleanTarget.startsWith('go/') && !cleanTarget.endsWith('.html')) {
      return `${attr}="${depthPrefix}${cleanTarget}.html${suffix}"`;
    }
    return `${attr}="${depthPrefix}${cleanTarget}${suffix}"`;
  });

  // Inject lightweight vanilla interactive script before </body>
  out = out.replace('</body>', `<script src="${localScriptRelPath}"></script>\n</body>`);
  return out;
}

function loadAffiliateRedirects() {
  const affiliatesPath = path.join(ROOT_DIR, 'docs', 'data', 'affiliates.ts');
  const src = fs.readFileSync(affiliatesPath, 'utf8');
  const entries = [];
  const blockRe = /id:\s*'([a-z0-9-]+)'[\s\S]*?name:\s*'([^']+)'[\s\S]*?targetUrl:\s*'(https:\/\/[^']+)'/g;
  let m;
  while ((m = blockRe.exec(src)) !== null) {
    entries.push({ slug: m[1], name: m[2], destUrl: m[3] });
  }
  return entries;
}

function buildGoRedirectHtml(slug, name, destUrl) {
  const safeDest = escapeXml(destUrl);
  const safeTitle = escapeXml(`正在前往 ${name} — ${SITE_BRAND}`);
  const safeUrlJson = JSON.stringify(destUrl);
  return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="robots" content="noindex, nofollow"><meta http-equiv="refresh" content="0;url=${safeDest}"><title>${safeTitle}</title><script>window.location.replace(${safeUrlJson});</script></head><body><p>正在前往 ${escapeXml(name)}：<a href="${safeDest}" rel="nofollow noopener noreferrer">${safeDest}</a></p></body></html>\n`;
}

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function main() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error(`Build output directory not found: ${DIST_DIR}`);
  }

  console.log('1/4 正在生成 Pagefind 全文搜索索引...');
  if (process.platform === 'win32') {
    execFileSync('cmd.exe', ['/c', 'npx.cmd', 'pagefind', '--site', 'docs/.vitepress/dist'], {
      cwd: ROOT_DIR,
      stdio: 'inherit',
    });
  } else {
    execFileSync('npx', ['pagefind', '--site', 'docs/.vitepress/dist'], {
      cwd: ROOT_DIR,
      stdio: 'inherit',
    });
  }

  console.log('2/4 正在生成 sitemap.xml、feed.xml、robots.txt 与 /go/* 跳转页...');
  const htmlFiles = walkHtmlFiles(DIST_DIR);
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), buildSitemapXml(htmlFiles), 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'feed.xml'), buildRssXml(htmlFiles), 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), buildRobotsTxt(), 'utf8');
  for (const legacyFile of ['.htaccess', '_redirects']) {
    const legacyPath = path.join(DIST_DIR, legacyFile);
    if (fs.existsSync(legacyPath)) {
      fs.rmSync(legacyPath, { force: true });
    }
  }

  const distGoDir = path.join(DIST_DIR, 'go');
  if (fs.existsSync(distGoDir)) {
    fs.rmSync(distGoDir, { recursive: true, force: true });
  }
  const affiliateRedirects = loadAffiliateRedirects();
  if (affiliateRedirects.length > 0) {
    fs.mkdirSync(distGoDir, { recursive: true });
    for (const { slug, name, destUrl } of affiliateRedirects) {
      fs.writeFileSync(path.join(distGoDir, `${slug}.html`), buildGoRedirectHtml(slug, name, destUrl), 'utf8');
    }
  }

  // Ensure 404.html also contains full static fallback HTML if VitePress left <div id="app"></div> empty
  const dist404Path = path.join(DIST_DIR, '404.html');
  if (fs.existsSync(dist404Path)) {
    let html404 = fs.readFileSync(dist404Path, 'utf8');
    if (html404.includes('<div id="app"></div>')) {
      const fallback404 = `<div id="app"><div class="indigotile-shell"><main class="indigotile-main"><div class="indigotile-container"><article class="indigotile-panel indigotile-prose"><h1>页面未找到（404）</h1><p>当前请求的档案路径不存在或已归档迁移。请返回<a href="/">首页百科索引</a>或查看<a href="/sitemap.html">站点归档地图</a>。</p><p><a href="/cost-estimator/search.html" class="indigotile-btn indigotile-btn-primary">前往全站档案检索</a></p></article></div></main></div></div>`;
      html404 = html404.replace('<div id="app"></div>', fallback404);
      fs.writeFileSync(dist404Path, html404, 'utf8');
    }
  }

  console.log('3/4 正在构建 ./local-preview/ 离线双击预览目录...');
  if (fs.existsSync(PREVIEW_DIR)) {
    fs.rmSync(PREVIEW_DIR, { recursive: true, force: true });
  }
  copyDirRecursive(DIST_DIR, PREVIEW_DIR);

  const assetsDir = path.join(DIST_DIR, 'assets');
  let inlineCss = '';
  if (fs.existsSync(assetsDir)) {
    for (const file of fs.readdirSync(assetsDir)) {
      if (file.endsWith('.css')) {
        inlineCss += fs.readFileSync(path.join(assetsDir, file), 'utf8') + '\n';
      }
    }
  }

  // Extract search card metadata from built search.html for offline local-enhance.js
  const searchCatalogMeta = [];
  for (const f of htmlFiles) {
    const relUrl = f.rel === 'index.html' ? './index.html' : f.rel;
    const cat = relUrl.includes('client-handbook/')
      ? 'client'
      : relUrl.includes('brand-scrolls/')
        ? 'brand'
        : relUrl.includes('indigo-catalog/') || relUrl.includes('cost-estimator/')
          ? 'pricing'
          : 'protocol';
    searchCatalogMeta.push({ category: cat, href: relUrl, keywords: '' });
  }

  const previewAssetsDir = path.join(PREVIEW_DIR, 'assets');
  fs.mkdirSync(previewAssetsDir, { recursive: true });
  fs.writeFileSync(
    path.join(previewAssetsDir, 'local-enhance.js'),
    buildLocalEnhanceScript(JSON.stringify(searchCatalogMeta)),
    'utf8'
  );

  const previewHtmlFiles = walkHtmlFiles(PREVIEW_DIR, PREVIEW_DIR, true);
  for (const f of previewHtmlFiles) {
    const rawHtml = fs.readFileSync(f.full, 'utf8');
    const depth = f.rel.includes('/') ? f.rel.split('/').length - 1 : 0;
    const depthPrefix = depth === 0 ? './' : '../'.repeat(depth);
    const localScriptRelPath = `${depthPrefix}assets/local-enhance.js`;
    const rewritten = rewriteForLocalPreview(rawHtml, f.rel, inlineCss, depthPrefix, localScriptRelPath);
    fs.writeFileSync(f.full, rewritten, 'utf8');
  }

  console.log('4/4 正在生成根目录快捷入口 本地预览.html...');
  const entryHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="refresh" content="0;url=./local-preview/index.html" />
  <title>正在打开本地预览 — 机场大全</title>
  <style>
    body { font-family: "PingFang SC", "Microsoft YaHei", sans-serif; background: #f6f4ee; color: #1a2230; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; }
    .box { background: #fdfcf8; border: 1px solid #dcd6c8; border-radius: 12px; padding: 28px 32px; max-width: 480px; text-align: center; box-shadow: 0 8px 24px rgba(26,34,48,0.08); }
    a { display: inline-block; margin-top: 14px; padding: 10px 20px; border-radius: 8px; background: #233d63; color: #fff; text-decoration: none; font-weight: 600; }
  </style>
</head>
<body>
  <div class="box">
    <h2>机场大全 · 本地离线预览入口</h2>
    <p>若浏览器未在 1 秒内自动跳转，请点击下方按钮进入完整本地站点：</p>
    <a href="./local-preview/index.html">进入离线预览首页</a>
  </div>
</body>
</html>
`;
  fs.writeFileSync(ENTRY_HTML, entryHtml, 'utf8');

  console.log(`构建后处理完成！共处理 ${htmlFiles.length} 个线上 HTML 页面，已生成 ./local-preview/ 与 ./本地预览.html`);
}

main();
