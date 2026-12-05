#!/usr/bin/env node
/**
 * IndexNow 增量推送脚本
 * 仅接受通过命令行参数传入的本次新增或变动的 URL，严禁全站批量提交。
 *
 * 用法示例：
 *   node push_indexnow.js https://jichangdaquan.click/brand-scrolls/huanqiuti-review.html
 *   node push_indexnow.js /indigo-catalog/ai-chatgpt-nodes.html /cost-estimator/
 */

const SITE_DOMAIN = 'jichangdaquan.click';
const SITE_ORIGIN = `https://${SITE_DOMAIN}`;
const INDEXNOW_KEY = '8f4e2a9c7d1b6035e8a4c2f91b7d3056';
const KEY_LOCATION = `${SITE_ORIGIN}/${INDEXNOW_KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const rawArgs = process.argv.slice(2).filter((arg) => arg && !arg.startsWith('--'));

if (rawArgs.length === 0) {
  console.error('错误：请传入至少 1 个新增或变动的页面 URL（禁止无参数批量提交全站）。');
  console.error('示例：node push_indexnow.js /brand-scrolls/huanqiuti-review.html');
  process.exit(1);
}

if (rawArgs.length > 50) {
  console.error('错误：单次增量提交上限为 50 个 URL，禁止全站批量刷提交。');
  process.exit(1);
}

const urlList = [];
for (const raw of rawArgs) {
  let normalized;
  if (raw.startsWith('http://') || raw.startsWith('https://')) {
    const parsed = new URL(raw);
    if (parsed.hostname !== SITE_DOMAIN) {
      console.error(`错误：URL 域名必须属于 ${SITE_DOMAIN}，收到：${raw}`);
      process.exit(1);
    }
    normalized = parsed.toString();
  } else {
    const rel = raw.startsWith('/') ? raw : `/${raw}`;
    normalized = `${SITE_ORIGIN}${rel}`;
  }
  if (!urlList.includes(normalized)) {
    urlList.push(normalized);
  }
}

const payload = {
  host: SITE_DOMAIN,
  key: INDEXNOW_KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

console.log('准备推送至 IndexNow API：', JSON.stringify(payload, null, 2));

const response = await fetch(ENDPOINT, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
  },
  body: JSON.stringify(payload),
});

const text = await response.text();
console.log(`IndexNow 响应状态：${response.status} ${response.statusText}`);
if (text) {
  console.log('响应正文：', text);
}

if (!response.ok) {
  process.exit(1);
}
