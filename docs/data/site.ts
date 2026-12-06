export const SITE_CONFIG = {
  domain: 'jichangdaquan.click',
  origin: 'https://jichangdaquan.click',
  brand: '机场大全',
  subbrand: 'Jichang Daquan',
  primaryBrand: '环球梯',
  telegram: '@swbl1100',
  indexNowKey: '8f4e2a9c7d1b6035e8a4c2f91b7d3056',
  perspective: 'AI 工具、流媒体与跨境工作流场景视角',
  year: 2026,
  updatedAt: '2026-12-05',
  description:
    '专注 AI 工具（ChatGPT / Claude / Cursor）、国际流媒体（Netflix / Disney+ / TikTok）与跨境远程工作流的中立选型档案库，收录 16 家主流机场真实档位、客户端百科与协议避坑指南。',
} as const;

export const NAV_ITEMS = [
  {
    label: '选型总览',
    href: '/indigo-catalog/',
  },
  {
    label: '环球梯档案',
    href: '/brand-scrolls/huanqiuti-review.html',
  },
  {
    label: '客户端百科',
    href: '/client-handbook/',
    children: [
      { label: '客户端百科总览', href: '/client-handbook/' },
      { label: 'Clash Verge / Meta 指南', href: '/client-handbook/clash-verge-meta.html' },
      { label: 'Clash 订阅导入排障', href: '/client-handbook/clash-import-troubleshooting.html' },
      { label: 'Shadowrocket 小火箭', href: '/client-handbook/shadowrocket-ios.html' },
      { label: '小火箭订阅更新修复', href: '/client-handbook/shadowrocket-update-fix.html' },
      { label: 'Quantumult X / Surge / Stash', href: '/client-handbook/quantumultx-surge-stash.html' },
      { label: 'v2rayN 与 v2rayNG 手册', href: '/client-handbook/v2rayn-v2rayng.html' },
      { label: 'sing-box / Hiddify / Karing', href: '/client-handbook/singbox-hiddify-karing.html' },
      { label: 'FlClash 与 OpenClash 选型', href: '/client-handbook/openclash-flclash.html' },
    ],
  },
  {
    label: '线路与风控',
    href: '/protocol-lexicon/',
    children: [
      { label: '线路与协议词典', href: '/protocol-lexicon/' },
      { label: 'IEPL / IPLC 专线与中转区别', href: '/protocol-lexicon/iepl-iplc-bgp-transit.html' },
      { label: 'VLESS / Trojan / Hysteria 2', href: '/protocol-lexicon/protocols-vless-trojan-hy2.html' },
      { label: '原生 IP 与住宅 IP 辨析', href: '/protocol-lexicon/native-vs-residential-ip.html' },
      { label: '晚高峰 20:00—23:00 观测报告', href: '/protocol-lexicon/evening-peak-observation.html' },
      { label: '风险情报与避坑档案', href: '/risk-dossier/' },
      { label: '低价年付陷阱与试用指南', href: '/risk-dossier/cheap-annual-plan-traps.html' },
      { label: '订阅安全与 AI 账号容灾', href: '/risk-dossier/subscription-isolation-failover.html' },
    ],
  },
  {
    label: '资费测算',
    href: '/cost-estimator/',
  },
] as const;
