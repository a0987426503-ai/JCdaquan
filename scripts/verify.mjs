import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';

function walk(dir, list = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name !== 'pagefind' && e.name !== 'assets' && e.name !== 'go') walk(p, list);
    } else if (e.name.endsWith('.html')) {
      list.push(p);
    }
  }
  return list;
}

const distFiles = walk('docs/.vitepress/dist');
const previewFiles = walk('local-preview');

const forbidden = [
  '__SITE_DOMAIN__',
  '__SITE_BRAND__',
  '__SITE_SUBBRAND__',
  '__INDEXNOW_KEY__',
  '#R##N#',
  '#TAB#',
  '待实测核验',
  '用户提供套餐价格信息',
  '对照基线',
  '文章专题导航',
  '含推广链接，通过链接注册可能为本站带来佣金',
];

const rawAffiliateDomains = [
  'huanqiutiaff.com',
  'dalaoyunaff.com',
  'yunjiexianaff.com',
  'shenxingaff.com',
  'liulianyunaff.com',
  'shandianshuaff.com',
  'kosingaff.com',
  'speedworldaff.cc',
  'kuailiaff.com',
  'edgenovaaff.com',
  'ytjcok.org',
  'kunpengjiasu.com',
  'jichang.best',
  'jlyvipaff.com',
  'gntvipaff.cc',
  'guangzssytt.buzz',
  'wavenetttt.sbs',
  'lingdongyunttt.homes',
  'ladderttt.sbs',
  'flapro.lol',
  'invisibleattt.sbs',
  'flyvttt.sbs',
  'twilightttt.sbs',
];

const issues = [];
let goLinksChecked = 0;

for (const f of distFiles) {
  const html = fs.readFileSync(f, 'utf8');
  const rel = path.relative('docs/.vitepress/dist', f).replace(/\\/g, '/');
  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    issues.push(`[H1!=1 (${h1Matches.length})] ${rel}`);
  }
  for (const bad of forbidden) {
    if (html.includes(bad)) {
      issues.push(`[FORBIDDEN "${bad}"] ${rel}`);
    }
  }
  for (const rawDomain of rawAffiliateDomains) {
    if (html.includes(rawDomain)) {
      issues.push(`[UNWRAPPED AFFILIATE URL "${rawDomain}"] ${rel}`);
    }
  }

  // Verify every /go/* anchor tag has rel="nofollow noopener noreferrer" and target="_blank"
  const goAnchors = [...html.matchAll(/<a\b[^>]*href="\/go\/[^"]*"[^>]*>/gi)].map((m) => m[0]);
  for (const tag of goAnchors) {
    goLinksChecked++;
    if (!/target="_blank"/i.test(tag)) {
      issues.push(`[GO LINK MISSING target="_blank"] ${rel}: ${tag}`);
    }
    if (!/rel="[^"]*nofollow[^"]*"/i.test(tag) || !/rel="[^"]*noopener[^"]*"/i.test(tag) || !/rel="[^"]*noreferrer[^"]*"/i.test(tag)) {
      issues.push(`[GO LINK MISSING rel="nofollow noopener noreferrer"] ${rel}: ${tag}`);
    }
  }

  if (rel !== '404.html') {
    if (!html.includes('rel="canonical"')) issues.push(`[NO CANONICAL] ${rel}`);
    if (!html.includes('application/ld+json')) issues.push(`[NO JSON-LD] ${rel}`);
    if (!html.includes('@swbl1100')) issues.push(`[NO @swbl1100] ${rel}`);
  }
}

for (const f of previewFiles) {
  const html = fs.readFileSync(f, 'utf8');
  const rel = path.relative('local-preview', f).replace(/\\/g, '/');
  if (/<script\s+type="module"/i.test(html)) issues.push(`[PREVIEW HAS MODULE SCRIPT] ${rel}`);
  if (!html.includes('data-indigotile-inline-css')) issues.push(`[PREVIEW NO INLINE CSS] ${rel}`);
  const rootRelative = html.match(/(href|src)="\/(?!\/)[^"]*"/gi) || [];
  if (rootRelative.length > 0) {
    issues.push(`[PREVIEW ROOT-REL LINK] ${rel}: ${rootRelative.slice(0, 3).join(', ')}`);
  }
  const dir = path.dirname(f);
  const hrefs = [...html.matchAll(/href="([^"#?]+)(?:[?#][^"]*)?"/gi)].map((m) => m[1]);
  for (const h of hrefs) {
    if (/^(https?:|mailto:|tel:|javascript:)/i.test(h) || h === '') continue;
    const resolved = path.resolve(dir, h);
    if (!fs.existsSync(resolved)) {
      issues.push(`[BROKEN PREVIEW HREF] ${rel} -> ${h}`);
    }
  }
}

const requiredGoPaths = [
  '/go/huanqiuti',
  '/go/dalaoyun',
  '/go/liulianyun',
  '/go/yunjiexian',
  '/go/shandianshu',
  '/go/shenxing',
  '/go/edgenova',
  '/go/jilianyun',
  '/go/kexinyun',
  '/go/shunyun',
  '/go/sujie',
  '/go/guangnianti',
  '/go/kuaili',
  '/go/yuntu',
  '/go/kunpeng',
  '/go/guangsuyun',
  '/go/langwang',
  '/go/lingdongyun',
  '/go/tiziyun',
  '/go/shanyue',
  '/go/yinxingren',
  '/go/feiv',
  '/go/muguang',
];

const indexHtml = fs.readFileSync('docs/.vitepress/dist/index.html', 'utf8');
for (const goPath of requiredGoPaths) {
  if (!indexHtml.includes(`href="${goPath}"`)) {
    issues.push(`[MISSING /go PATH IN INDEX] ${goPath}`);
  }
}

// Verify absence of invalid _redirects / .htaccess and presence of static /go/*.html redirect stubs
for (const forbiddenFile of ['docs/public/_redirects', 'docs/.vitepress/dist/_redirects', 'docs/.vitepress/dist/.htaccess']) {
  if (fs.existsSync(forbiddenFile)) {
    issues.push(`[FORBIDDEN FILE] ${forbiddenFile} should not exist`);
  }
}

for (const goPath of requiredGoPaths) {
  const slug = goPath.replace(/^\/go\//, '');
  const stubPath = `docs/.vitepress/dist/go/${slug}.html`;
  if (!fs.existsSync(stubPath)) {
    issues.push(`[MISSING GO STUB] ${stubPath}`);
  } else {
    const stubHtml = fs.readFileSync(stubPath, 'utf8');
    if (!/http-equiv="refresh"\s+content="0;url=https:\/\/[^"]+"/i.test(stubHtml)) {
      issues.push(`[INVALID GO STUB REFRESH] ${stubPath}`);
    }
    if (!stubHtml.includes('noindex, nofollow')) {
      issues.push(`[MISSING NOINDEX IN GO STUB] ${stubPath}`);
    }
  }
}

const robotsPath = 'docs/.vitepress/dist/robots.txt';
if (!fs.existsSync(robotsPath)) {
  issues.push('[MISSING] docs/.vitepress/dist/robots.txt');
} else {
  const robotsText = fs.readFileSync(robotsPath, 'utf8');
  if (!robotsText.includes('Disallow: /go/')) issues.push('[MISSING Disallow: /go/] robots.txt');
  if (!robotsText.includes('Sitemap: https://jichangdaquan.click/sitemap.xml')) issues.push('[MISSING Sitemap] robots.txt');
}

const sitemapText = fs.readFileSync('docs/.vitepress/dist/sitemap.xml', 'utf8');
if (!sitemapText.includes('<loc>https://jichangdaquan.click/</loc>') || sitemapText.includes('indigotile.org')) {
  issues.push('[INVALID DOMAIN IN SITEMAP] docs/.vitepress/dist/sitemap.xml');
}
if (!fs.readFileSync('docs/.vitepress/dist/index.html', 'utf8').includes('href="https://jichangdaquan.click/"')) {
  issues.push('[INVALID CANONICAL IN INDEX] docs/.vitepress/dist/index.html');
}
if (!fs.readFileSync('docs/.vitepress/dist/index.html', 'utf8').includes('机场大全')) {
  issues.push('[MISSING BRAND 机场大全 IN INDEX] docs/.vitepress/dist/index.html');
}
if (fs.readFileSync('docs/.vitepress/dist/index.html', 'utf8').includes('黛瓦研习社')) {
  issues.push('[OLD BRAND REMAINING] docs/.vitepress/dist/index.html');
}

const requiredFiles = [
  'docs/.vitepress/dist/sitemap.xml',
  'docs/.vitepress/dist/feed.xml',
  'docs/.vitepress/dist/8f4e2a9c7d1b6035e8a4c2f91b7d3056.txt',
  'docs/.vitepress/dist/pagefind/pagefind.js',
  'local-preview/index.html',
  '本地预览.html',
  'push_indexnow.js',
];

for (const rf of requiredFiles) {
  if (!fs.existsSync(rf)) issues.push(`[MISSING FILE] ${rf}`);
}

// Start temporary HTTP static server to verify HTTP 200 status for all built pages
const distRoot = path.resolve('docs/.vitepress/dist');
const server = http.createServer((req, res) => {
  const reqUrl = (req.url || '/').split('?')[0];
  let filePath = path.join(distRoot, reqUrl === '/' ? 'index.html' : reqUrl);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not Found');
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const port = server.address().port;
let http200Count = 0;

try {
  for (const f of distFiles) {
    const rel = path.relative('docs/.vitepress/dist', f).replace(/\\/g, '/');
    if (rel === '404.html') continue;
    const urlPath = rel === 'index.html' ? '/' : rel.endsWith('/index.html') ? `/${rel.slice(0, -'index.html'.length)}` : `/${rel}`;
    const resp = await fetch(`http://127.0.0.1:${port}${urlPath}`);
    if (resp.status !== 200) {
      issues.push(`[HTTP ${resp.status}] ${urlPath}`);
    } else {
      http200Count++;
    }
  }
} finally {
  server.close();
}

const reviewMd = fs.readFileSync('docs/brand-scrolls/huanqiuti-review.md', 'utf8');
const cjkCount = (reviewMd.match(/[\u4e00-\u9fff]/g) || []).length;

console.log('Dist HTML count:', distFiles.length, `| Verified HTTP 200 pages: ${http200Count}`);
console.log('Preview HTML count:', previewFiles.length);
console.log('Wrapped /go/* links checked:', goLinksChecked);
console.log('Huanqiuti review CJK chars:', cjkCount, '| total chars:', reviewMd.length);
console.log('Issues found:', issues.length);
if (issues.length > 0) {
  console.log(issues.join('\n'));
  process.exit(1);
}
