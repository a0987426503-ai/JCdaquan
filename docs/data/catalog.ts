import { BRANDS, getAllCatalogedPlans } from './brands';

export type SearchCategory = 'all' | 'brand' | 'pricing' | 'client' | 'protocol';

export interface ContentIndexItem {
  title: string;
  href: string;
  category: Exclude<SearchCategory, 'all'>;
  categoryLabel: string;
  templateType: string;
  summary: string;
  keywords: string[];
  updatedAt: string;
}

export const CONTENT_CATALOG: ContentIndexItem[] = [
  {
    title: '2026 稳定梯子与科学上网机场选型总览',
    href: '/indigo-catalog/',
    category: 'pricing',
    categoryLabel: '选型专题',
    templateType: '一级专题首页',
    summary: '按 AI 工具、流媒体解锁、学生轻量与跨境远程办公四大维度拆解选型方法。',
    keywords: ['机场推荐', '2026 机场推荐', '科学上网机场推荐', '高性价比机场推荐', '老牌机场推荐'],
    updatedAt: '2026-12-05',
  },
  {
    title: 'ChatGPT 与 Claude AI 工具专用机场推荐：低风控节点选型方案',
    href: '/indigo-catalog/ai-chatgpt-nodes.html',
    category: 'pricing',
    categoryLabel: '商业专题',
    templateType: '二级商业专题',
    summary: '解析 OpenAI、Anthropic 与 Cursor 对出口 IP 干净度、固定区域及 TLS 握手稳健度的要求。',
    keywords: ['ChatGPT 机场推荐', 'AI 工具稳定节点怎么选', '低延迟机场推荐', 'Claude 节点'],
    updatedAt: '2026-12-05',
  },
  {
    title: 'TikTok、Netflix 与 Disney+ 流媒体解锁机场推荐与地区配置',
    href: '/indigo-catalog/streaming-tiktok-unlock.html',
    category: 'pricing',
    categoryLabel: '商业专题',
    templateType: '二级商业专题',
    summary: '对比港台日新美原生解锁差异、TikTok 区域合规逻辑及 4K 缓冲带宽门槛。',
    keywords: ['TikTok 机场推荐', '流媒体解锁机场推荐', 'Netflix', 'Disney+'],
    updatedAt: '2026-12-05',
  },
  {
    title: '2026 便宜机场推荐与按量不限时流量包选型：月付实测与学生档方案',
    href: '/indigo-catalog/budget-monthly-annual.html',
    category: 'pricing',
    categoryLabel: '商业专题',
    templateType: '二级商业专题',
    summary: '梳理 ¥19 起月付试错、¥96/年学生轻享与不限时备用包组合策略。',
    keywords: ['便宜机场推荐', '低价机场推荐', '月付机场推荐', '年付机场推荐', '不限时机场推荐', '学生党'],
    updatedAt: '2026-12-05',
  },
  {
    title: 'IEPL / IPLC 专线机场推荐：20:00—23:00 晚高峰稳定工作流指南',
    href: '/indigo-catalog/iepl-dedicated-lines.html',
    category: 'pricing',
    categoryLabel: '商业专题',
    templateType: '二级商业专题',
    summary: '聚焦晚高峰跨境会议、Git 同步与实时 AI 编码场景下的专线与中转表现。',
    keywords: ['专线机场推荐', '高速机场推荐', 'IEPL 专线机场推荐', 'IPLC 专线机场推荐', '晚高峰稳定机场'],
    updatedAt: '2026-12-05',
  },
  {
    title: '全站机场套餐价格、流量配额与优惠码明细库',
    href: '/indigo-catalog/pricing-matrix.html',
    category: 'pricing',
    categoryLabel: '套餐资费',
    templateType: '套餐价格模板',
    summary: '集中索引已披露全部月付、年付、季付及不限时流量包明码价格与优惠码用法。',
    keywords: ['机场优惠码', '机场折扣码', '优惠码怎么用', '季付机场怎么选', '大流量套餐'],
    updatedAt: '2026-12-05',
  },
  {
    title: '23 家主流机场多维度横向对比：线路属性、优惠码与场景适配',
    href: '/indigo-catalog/compare.html',
    category: 'brand',
    categoryLabel: '品牌对比',
    templateType: '品牌横向对比',
    summary: '支持勾选 2–4 家品牌即时横向对比线路特性、计费结构与优惠码信息。',
    keywords: ['稳定梯子推荐', '好用的梯子推荐', '直连和专线怎么选', '横向对比'],
    updatedAt: '2026-12-05',
  },
  {
    title: '环球梯（Huanqiuti）万字深度评测：AI 工具适配、流媒体解锁与 11 档套餐全解析',
    href: '/brand-scrolls/huanqiuti-review.html',
    category: 'brand',
    categoryLabel: '深度评测',
    templateType: '万字级品牌评测',
    summary: '万字长文全面拆解环球梯的专线中转架构、11 档套餐梯度、HQ66 折扣适用与分流实践。',
    keywords: ['环球梯', '环球梯评测', 'HQ66', '备用包', '随行包', '环球学生套餐'],
    updatedAt: '2026-12-05',
  },
  {
    title: '环球梯品牌数据库档案：优惠码 HQ66 与 11 档周期/流量包全览',
    href: '/brand-scrolls/huanqiuti.html',
    category: 'brand',
    categoryLabel: '品牌档案',
    templateType: '品牌数据库',
    summary: '环球梯结构化参数档案与全部 11 档套餐价格清单。',
    keywords: ['环球梯档案', 'HQ66', '环球轻享', '环球极客'],
    updatedAt: '2026-12-05',
  },
  {
    title: '收录 23 家机场品牌档案卷宗：套餐结构、协议支持与优惠入口',
    href: '/brand-scrolls/',
    category: 'brand',
    categoryLabel: '品牌档案',
    templateType: '品牌数据库',
    summary: '汇总 23 家机场独立档案与直达入口索引。',
    keywords: ['品牌档案', '大佬云', '榴莲云', '云界线', '闪电鼠', '神行加速'],
    updatedAt: '2026-12-05',
  },
  {
    title: '第三方代理客户端百科：Windows、macOS、iOS 与 Android 选型手册',
    href: '/client-handbook/',
    category: 'client',
    categoryLabel: '客户端教程',
    templateType: '一级专题首页',
    summary: '覆盖桌面端、移动端与软路由的主流客户端内核选择与避坑总览。',
    keywords: ['梯子软件推荐', '科学上网软件推荐', 'Windows', 'Android', 'iOS'],
    updatedAt: '2026-12-05',
  },
  {
    title: 'Clash Verge Rev 与 Clash Meta 内核配置指南：机场订阅导入与规则分流',
    href: '/client-handbook/clash-verge-meta.html',
    category: 'client',
    categoryLabel: '客户端教程',
    templateType: '客户端知识百科',
    summary: '详解 Mihomo (Clash Meta) 内核、TUN 模式与 AI 域名规则分流写法。',
    keywords: ['Clash 机场推荐', 'Clash Verge 机场推荐', 'Clash Meta 机场推荐', 'Clash 规则分流怎么配'],
    updatedAt: '2026-12-05',
  },
  {
    title: 'Clash 订阅导入失败怎么办？6 步定位网络、TLS 与 YAML 格式错误',
    href: '/client-handbook/clash-import-troubleshooting.html',
    category: 'client',
    categoryLabel: '客户端教程',
    templateType: '三级长尾文章',
    summary: '解决系统代理残留、UA 被拦截、节点语法旧版不兼容与 DNS 劫持导致的导入报错。',
    keywords: ['Clash 订阅导入失败怎么办', 'Clash 订阅机场推荐', 'YAML 解析失败'],
    updatedAt: '2026-12-05',
  },
  {
    title: 'Shadowrocket（小火箭）iOS 选型与配置指南：AI 分流与流媒体规则设置',
    href: '/client-handbook/shadowrocket-ios.html',
    category: 'client',
    categoryLabel: '客户端教程',
    templateType: '客户端知识百科',
    summary: 'iOS 端小火箭场景模式、按需连接、分流规则与后台省电实践。',
    keywords: ['Shadowrocket 机场推荐', 'Shadowrocket 节点推荐', '小火箭机场推荐', '小火箭订阅推荐'],
    updatedAt: '2026-12-05',
  },
  {
    title: '小火箭订阅更新失败怎么解决？节点拉取超时与 TLS 握手排查清单',
    href: '/client-handbook/shadowrocket-update-fix.html',
    category: 'client',
    categoryLabel: '客户端教程',
    templateType: '三级长尾文章',
    summary: '定位“拉取订阅时开启了代理”、“机场域名被本地污染”与开启“通过代理更新”的解决步骤。',
    keywords: ['小火箭订阅更新失败怎么解决', 'Shadowrocket 更新超时'],
    updatedAt: '2026-12-05',
  },
  {
    title: 'Quantumult X（圈 X）、Surge 与 Stash 苹果端进阶分流选型指南',
    href: '/client-handbook/quantumultx-surge-stash.html',
    category: 'client',
    categoryLabel: '客户端教程',
    templateType: '客户端知识百科',
    summary: '对比苹果生态三大高阶工具在策略组、脚本重写与 iCloud 同步上的取舍。',
    keywords: ['Quantumult X 机场推荐', '圈 X 机场推荐', 'Surge 机场推荐', 'Stash 机场推荐'],
    updatedAt: '2026-12-05',
  },
  {
    title: 'v2rayN（Windows）与 v2rayNG（Android）订阅配置与断连排查手册',
    href: '/client-handbook/v2rayn-v2rayng.html',
    category: 'client',
    categoryLabel: '客户端教程',
    templateType: '客户端知识百科',
    summary: '排查系统时间偏差、Xray 内核版本过旧及路由规则导致的订阅失败或网页打不开。',
    keywords: ['v2rayN 机场推荐', 'v2rayNG 机场推荐', 'v2rayN 订阅失败', '连不上怎么排查'],
    updatedAt: '2026-12-05',
  },
  {
    title: 'sing-box、Hiddify 与 Karing 客户端怎么用？跨平台全协议适配指南',
    href: '/client-handbook/singbox-hiddify-karing.html',
    category: 'client',
    categoryLabel: '客户端教程',
    templateType: '客户端知识百科',
    summary: '新一代 sing-box 内核生态如何统一承载 VLESS Reality、Hysteria 2 与 Trojan 订阅。',
    keywords: ['sing-box 机场推荐', 'Hiddify 机场推荐', 'Karing 客户端怎么用'],
    updatedAt: '2026-12-05',
  },
  {
    title: 'FlClash 与 OpenClash 软路由客户端选型：家庭/工作室多设备分流实践',
    href: '/client-handbook/openclash-flclash.html',
    category: 'client',
    categoryLabel: '客户端教程',
    templateType: '三级长尾文章',
    summary: '比较桌面跨端 FlClash 与 OpenWrt OpenClash 在 DNS 防泄漏和局域网网关中的搭配。',
    keywords: ['FlClash', 'OpenClash', '软路由分流'],
    updatedAt: '2026-12-05',
  },
  {
    title: '跨境传输线路、协议架构与性能观测知识库',
    href: '/protocol-lexicon/',
    category: 'protocol',
    categoryLabel: '线路与避坑',
    templateType: '一级专题首页',
    summary: '系统拆解专线、中转、协议栈与出口 IP 属性，建立不盲信营销词的判断标准。',
    keywords: ['线路协议', 'BGP 机场推荐', '中转机场推荐', '直连机场推荐'],
    updatedAt: '2026-12-05',
  },
  {
    title: 'IEPL、IPLC 专线与 BGP 中转、直连线路有什么区别？选型边界解析',
    href: '/protocol-lexicon/iepl-iplc-bgp-transit.html',
    category: 'protocol',
    categoryLabel: '线路与避坑',
    templateType: '技术实体知识',
    summary: '厘清公网直连、BGP 国内中转与物理跨境专线在过境路径、QoS 抗丢包及成本上的差异。',
    keywords: ['专线和中转有什么区别', '直连和专线怎么选', 'IEPL', 'IPLC', 'BGP'],
    updatedAt: '2026-12-05',
  },
  {
    title: 'VLESS、Trojan、Shadowsocks 与 Hysteria 2 协议区别与抗干扰特性',
    href: '/protocol-lexicon/protocols-vless-trojan-hy2.html',
    category: 'protocol',
    categoryLabel: '线路与避坑',
    templateType: '技术实体知识',
    summary: '对比四大协议的加密握手开销、UDP 拥塞控制表现与对客户端内核的最低要求。',
    keywords: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2 协议区别'],
    updatedAt: '2026-12-05',
  },
  {
    title: '原生 IP 和住宅 IP 有什么区别？AI 账号风控与流媒体解锁底层逻辑',
    href: '/protocol-lexicon/native-vs-residential-ip.html',
    category: 'protocol',
    categoryLabel: '线路与避坑',
    templateType: '技术实体知识',
    summary: '拆解广播 IP、原生机房 IP 与住宅 ISP IP 在 ASN 归属、Cloudflare 验证与流媒体识别中的区别。',
    keywords: ['原生 IP 和住宅 IP 区别', 'AI 账号风控', '流媒体解锁原理'],
    updatedAt: '2026-12-05',
  },
  {
    title: '20:00—23:00 晚高峰卡顿分析与节点丢包/掉线观测报告（含 SVG 链路图）',
    href: '/protocol-lexicon/evening-peak-observation.html',
    category: 'protocol',
    categoryLabel: '线路与避坑',
    templateType: '原创性能报告',
    summary: '拆解晚高峰三网跨境拥塞成因，提供可自测的 TCP 延迟抖动、丢包与 DNS 故障定位方法。',
    keywords: ['晚高峰 20 点到 23 点卡顿怎么办', '节点掉线', '丢包排查'],
    updatedAt: '2026-12-05',
  },
  {
    title: '机场避坑、风险情报与账号容灾档案库',
    href: '/risk-dossier/',
    category: 'protocol',
    categoryLabel: '线路与避坑',
    templateType: '一级专题首页',
    summary: '识别跑路前兆、虚假不限速宣传，并建立多入口订阅容灾方案。',
    keywords: ['机场避坑', '风险情报', '机场试用'],
    updatedAt: '2026-12-05',
  },
  {
    title: '低价年付机场避坑指南：免费试用陷阱识别与先月付实测规范',
    href: '/risk-dossier/cheap-annual-plan-traps.html',
    category: 'protocol',
    categoryLabel: '线路与避坑',
    templateType: '风险情报档案',
    summary: '为何不宜首购长期大额年付？拆解免费试用引流、超售与先月付实测的标准动作。',
    keywords: ['低价年付机场避坑', '免费试用机场', '机场试用', '先月付实测再续费'],
    updatedAt: '2026-12-05',
  },
  {
    title: '高强度跨境工作流容灾清单：订阅链接安全、AI 账号隔离与主备方案',
    href: '/risk-dossier/subscription-isolation-failover.html',
    category: 'protocol',
    categoryLabel: '线路与避坑',
    templateType: '风险情报档案',
    summary: '讲解主力周期包+按量备用包双订阅容灾、规则分流隔离与隐私安全边界。',
    keywords: ['备用流量包什么时候买', 'AI 账号隔离', '订阅链接安全'],
    updatedAt: '2026-12-05',
  },
  {
    title: '2026 机场资费与流量配额测算器：按预算、周期与 AI/流媒体需求匹配',
    href: '/cost-estimator/',
    category: 'pricing',
    categoryLabel: '套餐资费',
    templateType: '消费工具模板',
    summary: '输入月均流量、预算区间与主场景，即时匹配合适品牌档位与折后参考策略。',
    keywords: ['资费测算', '流量计算器', '高性价比机场'],
    updatedAt: '2026-12-05',
  },
  {
    title: '全站档案检索：搜索品牌、套餐价格、客户端排障与协议词条',
    href: '/cost-estimator/search.html',
    category: 'protocol',
    categoryLabel: '站内检索',
    templateType: '搜索结果模板',
    summary: '支持按全部、品牌档案、套餐资费、客户端教程、线路与避坑分类即时筛选全站条目。',
    keywords: ['搜索', '站内检索', 'Pagefind'],
    updatedAt: '2026-12-05',
  },
  {
    title: '编辑评测方法论、商业合作边界与免责披露声明',
    href: '/cost-estimator/editorial-policy.html',
    category: 'protocol',
    categoryLabel: '编辑原则',
    templateType: '编辑声明',
    summary: '披露编辑评测与商业推广链接的边界、实测标准、不承诺担保范围及 Telegram 联系方式 @swbl1100。',
    keywords: ['编辑原则', '免责声明', '@swbl1100'],
    updatedAt: '2026-12-05',
  },
];

export const CLIENT_GUIDES = CONTENT_CATALOG.filter((item) => item.category === 'client');
export const PROTOCOL_AND_RISK_ARTICLES = CONTENT_CATALOG.filter(
  (item) => item.category === 'protocol' && item.href !== '/cost-estimator/search.html' && item.href !== '/cost-estimator/editorial-policy.html'
);

export function getDynamicSiteStats() {
  const catalogedPlans = getAllCatalogedPlans();
  const brandProfilesCount = BRANDS.length;
  const brandsWithExplicitPricingCount = BRANDS.filter((b) => b.plans.length > 0).length;
  const couponBrandsCount = BRANDS.filter((b) => Boolean(b.affiliate.couponCode)).length;
  const totalPlansCount = catalogedPlans.length;
  const clientGuidesCount = CLIENT_GUIDES.length;
  const deepArticlesCount = CONTENT_CATALOG.length + (BRANDS.length - 1); // includes individual brand archive pages

  return {
    brandProfilesCount,
    brandsWithExplicitPricingCount,
    couponBrandsCount,
    totalPlansCount,
    clientGuidesCount,
    deepArticlesCount,
  };
}

export function getAllSearchableItems(): ContentIndexItem[] {
  const brandItems: ContentIndexItem[] = BRANDS.filter((b) => b.slug !== 'huanqiuti').map((brand) => ({
    title: `${brand.name} 品牌档案与选型说明（排名 #${brand.rank}）`,
    href: brand.profilePath,
    category: 'brand',
    categoryLabel: '品牌档案',
    templateType: '品牌数据库',
    summary: brand.compactPlanSummary,
    keywords: [brand.name, brand.badge, brand.affiliate.couponCode ?? '直达注册', ...brand.protocols],
    updatedAt: '2026-12-05',
  }));

  return [...CONTENT_CATALOG, ...brandItems];
}
