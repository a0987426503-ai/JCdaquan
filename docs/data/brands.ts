import { AFFILIATES, type AffiliateEntry } from './affiliates';

export type PlanCategory = 'monthly' | 'annual' | 'payg' | 'all';

export interface BrandPlan {
  name: string;
  priceText: string;
  numericPrice?: number;
  cycle: 'monthly' | 'annual' | 'payg';
  quotaText: string;
  note: string;
}

export interface BrandRecord {
  rank: number;
  id: string;
  slug: string;
  name: string;
  badge: string;
  tier: 'primary' | 'core' | 'extended';
  lineType: string;
  protocols: string[];
  aiFocus: string;
  streamingFocus: string;
  workflowSummary: string;
  compactPlanSummary: string;
  hasMonthly: boolean;
  hasAnnual: boolean;
  hasPayg: boolean;
  hasCoupon: boolean;
  affiliate: AffiliateEntry;
  profilePath: string;
  reviewPath?: string;
  plans: BrandPlan[];
  pros: string[];
  caveats: string[];
}

export const BRANDS: BrandRecord[] = [
  {
    rank: 1,
    id: 'huanqiuti',
    slug: 'huanqiuti',
    name: '环球梯',
    badge: '编辑精选 · 全场景多梯度',
    tier: 'primary',
    lineType: '跨境专线与多入口中转协同',
    protocols: ['Trojan', 'VLESS', 'Shadowsocks', 'Clash Meta / sing-box 兼容'],
    aiFocus: '针对 ChatGPT、Claude、Gemini 与 Cursor 等高频对话及代码补全链路提供低跳动亚太/北美分流出口。',
    streamingFocus: '覆盖香港、新加坡、日本、美国等常规剧集与短视频区域分流，适合桌面与移动端混合观影。',
    workflowSummary:
      '全场景梯度最完整的主推方案：兼顾学生年付轻量入口、7 档月付常规工作流，以及 4 档按量备用包，适合作为主力与容灾双层配置。',
    compactPlanSummary:
      '学生年付 ¥96.00 起；月付 ¥19.00–¥128.00 七档递增；另有 ¥39.00–¥688.00 四档备用/按量包，结账可用 8 折码 HQ66。',
    hasMonthly: true,
    hasAnnual: true,
    hasPayg: true,
    hasCoupon: true,
    affiliate: AFFILIATES.huanqiuti,
    profilePath: '/brand-scrolls/huanqiuti.html',
    reviewPath: '/brand-scrolls/huanqiuti-review.html',
    plans: [
      { name: '环球学生套餐', priceText: '¥96.00', numericPrice: 96, cycle: 'annual', quotaText: '年付轻量入门档', note: '适合轻量查资料与 AI 问答起步' },
      { name: '环球轻享', priceText: '¥19.00', numericPrice: 19, cycle: 'monthly', quotaText: '月付入门档', note: '单人日常检索、短周期试测晚高峰' },
      { name: '环球畅享', priceText: '¥29.00', numericPrice: 29, cycle: 'monthly', quotaText: '月付标准档', note: '兼顾 AI 网页端与轻度流媒体' },
      { name: '环球畅游', priceText: '¥39.00', numericPrice: 39, cycle: 'monthly', quotaText: '月付常用档', note: '双设备日常通勤与跨境协作' },
      { name: '环球进阶', priceText: '¥52.00', numericPrice: 52, cycle: 'monthly', quotaText: '月付进阶档', note: '高频 IDE 补全、多区域切换' },
      { name: '环球尊享', priceText: '¥69.00', numericPrice: 69, cycle: 'monthly', quotaText: '月付高频档', note: '4K 流媒体与重度跨境办公' },
      { name: '环球极客', priceText: '¥128.00', numericPrice: 128, cycle: 'monthly', quotaText: '月付高配档', note: '工作室大流量拉取与多端并发' },
      { name: '备用包', priceText: '¥39.00', numericPrice: 39, cycle: 'payg', quotaText: '一次性备用流量包', note: '作主备容灾切换，避免单线故障断联' },
      { name: '随行包', priceText: '¥86.00', numericPrice: 86, cycle: 'payg', quotaText: '中量按次包', note: '出差或低频阶段性 AI 使用' },
      { name: '灵活包', priceText: '¥299.00', numericPrice: 299, cycle: 'payg', quotaText: '大额按量包', note: '无固定月结压力，按实际消耗留存' },
      { name: '海量包', priceText: '¥688.00', numericPrice: 688, cycle: 'payg', quotaText: '超大额按量包', note: '跨季度低损耗长周期备用储备' },
    ],
    pros: [
      '同时提供年付入门、七档月付与四档按量包，能无缝匹配从学生到重度研发的生命周期。',
      '支持主流 Clash Verge / Shadowrocket / v2rayN / sing-box 一键订阅格式。',
      '月付起步门槛低（¥19.00），便于先在晚高峰 20:00—23:00 实测再决定长期周期。',
    ],
    caveats: [
      '不同档位的设备并发数与优惠码适用规则以服务商结算页实时展示为准。',
      '高敏 AI 账号建议配合固定区域分流规则，避免频繁跨国切换出口。',
    ],
  },
  {
    rank: 2,
    id: 'dalaoyun',
    slug: 'dalaoyun',
    name: '大佬云',
    badge: '周期与按量双修',
    tier: 'core',
    lineType: '多区中转与专线混合调度',
    protocols: ['Shadowsocks', 'Trojan', 'Clash / Shadowrocket 订阅'],
    aiFocus: '美日新常用入口覆盖齐全，适合将 AI 网页与 API 流量分流至固定低负载地区。',
    streamingFocus: '中档 300GB—600GB 月流量空间充裕，适配晚间多端流媒体缓存与常规剧集点播。',
    workflowSummary:
      '定位于“常规月季年周期 + 不限时随心包”双轨结构：既有 ¥23/月 130GB 起步，也保留 78GB/160GB 不限时包，适合既要主力稳定又要备用兜底的用户。',
    compactPlanSummary:
      '年付活动包 ¥96.00/年（60GB/月）；月付 ¥23.00（130GB）至 ¥73.00（600GB）三档并设季/年付；不限时包 ¥99.00/78GB、¥199.00/160GB。',
    hasMonthly: true,
    hasAnnual: true,
    hasPayg: true,
    hasCoupon: true,
    affiliate: AFFILIATES.dalaoyun,
    profilePath: '/brand-scrolls/dalaoyun.html',
    plans: [
      { name: '年付活动包', priceText: '¥96.00/年', numericPrice: 96, cycle: 'annual', quotaText: '60GB/月', note: '轻量文字类 AI 查询与网页浏览' },
      { name: '初云·入门版', priceText: '¥23.00/月', numericPrice: 23, cycle: 'monthly', quotaText: '130GB/月（季付66元 / 年付228元）', note: '入门试测与个人双终端使用' },
      { name: '凌云·基础版', priceText: '¥43.00/月', numericPrice: 43, cycle: 'monthly', quotaText: '300GB/月（季付123元 / 年付408元）', note: '主力跨境协作与中度流媒体' },
      { name: '御云·高级版', priceText: '¥73.00/月', numericPrice: 73, cycle: 'monthly', quotaText: '600GB/月（季付210元 / 年付696元）', note: '高清视频流与大文件同步' },
      { name: '闲云·随心包', priceText: '¥99.00/次', numericPrice: 99, cycle: 'payg', quotaText: '78GB 不限时', note: '低频备线或出差备用' },
      { name: '悠云·长享包', priceText: '¥199.00/次', numericPrice: 199, cycle: 'payg', quotaText: '160GB 不限时', note: '长期防断网容灾备份' },
    ],
    pros: [
      '季度与年度折扣梯度明确，常规月付流量起步即达 130GB。',
      '同时保留 78GB 与 160GB 两档不限时包，作第二备份线性价比清晰。',
    ],
    caveats: [
      '建议先选 初云·入门版（¥23.00/月）叠加优惠码 dly88 验证本地宽带晚高峰表现。',
    ],
  },
  {
    rank: 3,
    id: 'liulianyun',
    slug: 'liulianyun',
    name: '榴莲云',
    badge: '大流量月付梯队',
    tier: 'core',
    lineType: '跨境多线中转架构',
    protocols: ['Trojan', 'Shadowsocks', 'Clash Meta 规则友好'],
    aiFocus: '面向频繁调用海外网页版 AI 与设计素材站点的用户，提供较高单月流量冗余。',
    streamingFocus: '140GB 至 750GB 宽幅月流量阶梯，适合常看 1080P/4K 国际流媒体的家庭与个人设备。',
    workflowSummary:
      '月付起点配额略高于同价位均值（¥24 起享 140GB），上限延伸至 750GB 榴莲王档，并配有 ¥96/年 轻便入口，适合流量消耗偏高的跨境创作者。',
    compactPlanSummary:
      '年付特惠版 ¥96.00/年（60GB/月）；月付 ¥24.00（140GB）、¥40.00（260GB）、¥60.00（420GB）、¥100.00（750GB），支持 8 折码 ll88。',
    hasMonthly: true,
    hasAnnual: true,
    hasPayg: false,
    hasCoupon: true,
    affiliate: AFFILIATES.liulianyun,
    profilePath: '/brand-scrolls/liulianyun.html',
    plans: [
      { name: '榴莲包·年付特惠版', priceText: '¥96.00/年', numericPrice: 96, cycle: 'annual', quotaText: '60GB/月', note: '轻度查资料与文本型 AI 工具' },
      { name: '轻享包', priceText: '¥24.00/月', numericPrice: 24, cycle: 'monthly', quotaText: '140GB/月', note: '月付实测起步档' },
      { name: '畅享包', priceText: '¥40.00/月', numericPrice: 40, cycle: 'monthly', quotaText: '260GB/月', note: '日常办公加流媒体均衡配置' },
      { name: '尊享包', priceText: '¥60.00/月', numericPrice: 60, cycle: 'monthly', quotaText: '420GB/月', note: '多设备在线与频繁云端同步' },
      { name: '榴莲王', priceText: '¥100.00/月', numericPrice: 100, cycle: 'monthly', quotaText: '750GB/月', note: '大流量媒体下载与素材拉取' },
    ],
    pros: [
      '中高端流量跨度直接给到 420GB 与 750GB，单位 GB 月付单价较低。',
      '使用 8 折码 ll88 后试错成本可控，适合先月付测速。',
    ],
    caveats: [
      '未设不限时一次性包，更适合每月稳定有流量消耗的用户。',
    ],
  },
  {
    rank: 4,
    id: 'yunjiexian',
    slug: 'yunjiexian',
    name: '云界线',
    badge: '均衡配置 + 随心备选',
    tier: 'core',
    lineType: '多区域智能分流节点池',
    protocols: ['Shadowsocks', 'Trojan', 'Clash / v2rayN 通用订阅'],
    aiFocus: '适合将 Claude、ChatGPT 等常用域名绑定至新加坡/日本/美西低丢包分组。',
    streamingFocus: '基础档即包含 150GB 月配额，配合高档 600GB 可承载多平台追剧与 TikTok 浏览。',
    workflowSummary:
      '兼顾低门槛月付（¥22 起 150GB）与不限时备用包（¥99/¥199），在日常跨境办公与按次容灾之间取得清晰平衡。',
    compactPlanSummary:
      '年付小包 ¥96.00/年；月付 ¥22.00（150GB）、¥40.00（300GB）、¥66.00（600GB）；另有 ¥99.00 与 ¥199.00 不限时包，优惠码 yjx888。',
    hasMonthly: true,
    hasAnnual: true,
    hasPayg: true,
    hasCoupon: true,
    affiliate: AFFILIATES.yunjiexian,
    profilePath: '/brand-scrolls/yunjiexian.html',
    plans: [
      { name: '云界年付小包', priceText: '¥96.00/年', numericPrice: 96, cycle: 'annual', quotaText: '轻量年付档', note: '辅助设备与轻度检索' },
      { name: '轻云·基础版', priceText: '¥22.00/月', numericPrice: 22, cycle: 'monthly', quotaText: '150GB/月', note: '个人 AI 办公起步推荐' },
      { name: '凌云·进阶版', priceText: '¥40.00/月', numericPrice: 40, cycle: 'monthly', quotaText: '300GB/月', note: '主力双端工作与影音' },
      { name: '御云·高级版', priceText: '¥66.00/月', numericPrice: 66, cycle: 'monthly', quotaText: '600GB/月', note: '高频远程桌面与流媒体' },
      { name: '闲云·随心包', priceText: '¥99.00/次', numericPrice: 99, cycle: 'payg', quotaText: '不限时按量包', note: '备用链路储备' },
      { name: '悠云·长享包', priceText: '¥199.00/次', numericPrice: 199, cycle: 'payg', quotaText: '大容量不限时包', note: '跨年低频容灾方案' },
    ],
    pros: [
      '¥22/150GB 与 ¥66/600GB 的月付单价在同类方案中较为克制。',
      '同时保留年付小包与双档不限时按量包，结构灵活。',
    ],
    caveats: [
      '部分不限时包或特惠年付包的优惠码适用条件以结算页展示为准。',
    ],
  },
  {
    rank: 5,
    id: 'shandianshu',
    slug: 'shandianshu',
    name: '闪电鼠',
    badge: '轻快月付 · 清晰四档',
    tier: 'core',
    lineType: '优化中转传输节点',
    protocols: ['Trojan', 'VLESS', 'Clash / Shadowrocket 兼容'],
    aiFocus: '主打轻量低阻的日常工作流接入，适合编码检索、文档翻译与 AI 对话窗口常驻。',
    streamingFocus: '250GB 与 500GB 档位可覆盖周末连续剧集播放与常规国际视频平台加载。',
    workflowSummary:
      '套餐结构极度精简，仅有 1 档年付小包（¥96/年）与 3 档月付（¥22/¥40/¥70），降低新手选型决策负担。',
    compactPlanSummary:
      '限时钜惠小包 ¥96.00/年（60GB/月）；月付轻快版 ¥22.00（120GB）、疾速版 ¥40.00（250GB）、雷霆版 ¥70.00（500GB），8 折码 sds88。',
    hasMonthly: true,
    hasAnnual: true,
    hasPayg: false,
    hasCoupon: true,
    affiliate: AFFILIATES.shandianshu,
    profilePath: '/brand-scrolls/shandianshu.html',
    plans: [
      { name: '限时钜惠小包', priceText: '¥96.00/年', numericPrice: 96, cycle: 'annual', quotaText: '60GB/月', note: '轻量文字沟通与备用账号' },
      { name: '闪电鼠·轻快版', priceText: '¥22.00/月', numericPrice: 22, cycle: 'monthly', quotaText: '120GB/月', note: '入门实测月付档' },
      { name: '闪电鼠·疾速版', priceText: '¥40.00/月', numericPrice: 40, cycle: 'monthly', quotaText: '250GB/月', note: '日常开发与流媒体主力' },
      { name: '闪电鼠·雷霆版', priceText: '¥70.00/月', numericPrice: 70, cycle: 'monthly', quotaText: '500GB/月', note: '多设备高频负载' },
    ],
    pros: [
      '档位命名直观，¥22 起步便于直接对比本地三网晚高峰表现。',
      '8 折码 sds88 可用于降低首购门槛。',
    ],
    caveats: [
      '暂未列明一次性不限时流量包，适合按月稳定使用群体。',
    ],
  },
  {
    rank: 6,
    id: 'shenxing',
    slug: 'shenxing',
    name: '神行加速',
    badge: '简洁中转月付梯队',
    tier: 'core',
    lineType: '跨境多入口中转',
    protocols: ['Shadowsocks', 'Trojan', '主流 Clash/v2rayN 客户端'],
    aiFocus: '提供常规美亚日节点池，配合客户端规则分流可支撑日常 AI 辅助写作与代码查询。',
    streamingFocus: '基础包 260GB 与尊享包 520GB 满足常规流媒体观看与跨境团队文件拉取。',
    workflowSummary:
      '采用四档清爽配置，月付从尝鲜包 ¥23（120GB）到尊享包 ¥72（520GB），同时保留 ¥96/年（60GB/月）作为轻量入口。',
    compactPlanSummary:
      '年付特惠版 ¥96.00/年（60GB/月）；月付尝鲜包 ¥23.00（120GB）、基础包 ¥40.00（260GB）、尊享包 ¥72.00（520GB），8 折码 sx0077。',
    hasMonthly: true,
    hasAnnual: true,
    hasPayg: false,
    hasCoupon: true,
    affiliate: AFFILIATES.shenxing,
    profilePath: '/brand-scrolls/shenxing.html',
    plans: [
      { name: '神行·尝鲜包', priceText: '¥23.00/月', numericPrice: 23, cycle: 'monthly', quotaText: '120GB/月', note: '首月验证本地连通性' },
      { name: '神行·基础包', priceText: '¥40.00/月', numericPrice: 40, cycle: 'monthly', quotaText: '260GB/月', note: '主力 AI 检索与日常观影' },
      { name: '神行·尊享包', priceText: '¥72.00/月', numericPrice: 72, cycle: 'monthly', quotaText: '520GB/月', note: '高频远程协作与高码率流' },
      { name: '神行-年付特惠版', priceText: '¥96.00/年', numericPrice: 96, cycle: 'annual', quotaText: '60GB/月', note: '轻量辅助查询' },
    ],
    pros: [
      '40 元档给到 260GB 流量，520GB 尊享档定位清晰。',
      '支持使用 8 折码 sx0077 降低首期测速成本。',
    ],
    caveats: [
      '具体节点倍率与在线终端限制请在控制台注册后核对。',
    ],
  },
  {
    rank: 7,
    id: 'jilianyun',
    slug: 'jilianyun',
    name: '极连云',
    badge: '多梯度可选',
    tier: 'extended',
    lineType: '跨境加速多区节点',
    protocols: ['Shadowsocks', 'Trojan', '主流订阅协议'],
    aiFocus: '面向 AI 网页工具与常规跨境检索提供多区接入选项。',
    streamingFocus: '适配日常流媒体节点切换与移动端分流规则。',
    workflowSummary:
      '多梯度月付/年付可选，兼顾桌面端办公与移动端通勤场景；具体档位与结算价以服务商页面为准。',
    compactPlanSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准；结账可使用优惠码 JLY888，建议先以短周期试测。',
    hasMonthly: true,
    hasAnnual: true,
    hasPayg: false,
    hasCoupon: true,
    affiliate: AFFILIATES.jilianyun,
    profilePath: '/brand-scrolls/jilianyun.html',
    plans: [],
    pros: ['支持优惠码 JLY888，客户端导入路径标准，适合多端协同。'],
    caveats: ['具体套餐容量、在线设备数及实时优惠以服务商结算页为准。'],
  },
  {
    rank: 8,
    id: 'guangsuyun',
    slug: 'guangsuyun',
    name: '光速云',
    badge: '直达注册 · 多梯度',
    tier: 'extended',
    lineType: '跨境多区节点调度',
    protocols: ['Trojan', 'Shadowsocks', 'Clash / Shadowrocket / v2rayN 通用'],
    aiFocus: '适合常规海外检索、AI 对话窗口常驻与多区域节点切换。',
    streamingFocus: '覆盖常见国际流媒体地区入口，配合客户端规则分流使用。',
    workflowSummary:
      '多梯度月付/年付可选，采用直达注册机制开放选购；具体档位与结算价以服务商页面为准。',
    compactPlanSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准；页面直达注册即可查阅最新套餐与周期配置。',
    hasMonthly: true,
    hasAnnual: true,
    hasPayg: false,
    hasCoupon: false,
    affiliate: AFFILIATES.guangsuyun,
    profilePath: '/brand-scrolls/guangsuyun.html',
    plans: [],
    pros: ['直达注册入口明确，支持主流第三方客户端标准订阅导入。'],
    caveats: ['具体流量配额、在线终端限制及实时定价以服务商结算页为准，建议先月付试测。'],
  },
  {
    rank: 9,
    id: 'edgenova',
    slug: 'edgenova',
    name: '边缘节点',
    badge: '多梯度可选',
    tier: 'extended',
    lineType: '边缘路由与跨境中转',
    protocols: ['Trojan', 'VLESS', 'Clash Meta / sing-box 适配'],
    aiFocus: '侧重开发工具、海外 API 调试与多地区分流入口选择。',
    streamingFocus: '支持常规国际视频平台与地区节点分流策略。',
    workflowSummary:
      '多梯度月付/年付可选，适合关注边缘节点调度与客户端通用订阅格式的用户；具体档位与结算价以服务商页面为准。',
    compactPlanSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准；支持优惠码 xk808，建议先选短周期实测晚高峰表现。',
    hasMonthly: true,
    hasAnnual: true,
    hasPayg: false,
    hasCoupon: true,
    affiliate: AFFILIATES.edgenova,
    profilePath: '/brand-scrolls/edgenova.html',
    plans: [],
    pros: ['提供注册优惠码 xk808，可进入控制台直接查看最新月付/年付档位。'],
    caveats: ['具体套餐配额、节点倍率与结算价以服务商页面为准，建议先月付后长订。'],
  },
  {
    rank: 10,
    id: 'kexinyun',
    slug: 'kexinyun',
    name: '可信云',
    badge: '多梯度可选',
    tier: 'extended',
    lineType: '多入口稳定中转池',
    protocols: ['Trojan', 'Shadowsocks', 'Clash / Shadowrocket'],
    aiFocus: '适合轻量至中度 AI 工具常驻与境外资料检索需求。',
    streamingFocus: '提供亚洲及北美常用地区入口，配合分流清单运行。',
    workflowSummary:
      '多梯度月付/年付可选，定位稳健日常通勤与跨境信息获取；具体档位与结算价以服务商页面为准。',
    compactPlanSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准；支持优惠码 kxy80，建议优先短周期测稳。',
    hasMonthly: true,
    hasAnnual: true,
    hasPayg: false,
    hasCoupon: true,
    affiliate: AFFILIATES.kexinyun,
    profilePath: '/brand-scrolls/kexinyun.html',
    plans: [],
    pros: ['具备优惠码 kxy80 减免通道，注册后可灵活评估各梯度配额。'],
    caveats: ['具体节点清单、流量周期及实时定价以服务商官网展示为准。'],
  },
  {
    rank: 11,
    id: 'shunyun',
    slug: 'shunyun',
    name: '瞬云',
    badge: '直达注册 · 多梯度',
    tier: 'extended',
    lineType: '常规跨境多线调度',
    protocols: ['Clash', 'Shadowrocket', 'v2rayN 通用'],
    aiFocus: '面向快速部署与基础 AI 对话访问，支持常规订阅导入。',
    streamingFocus: '支持常用国际内容分发节点选择，满足日常观影需求。',
    workflowSummary:
      '多梯度月付/年付可选，控制台采用直达注册机制；具体档位与结算价以服务商页面为准。',
    compactPlanSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准；无额外优惠码门槛，支持页面直达注册后选档。',
    hasMonthly: true,
    hasAnnual: true,
    hasPayg: false,
    hasCoupon: false,
    affiliate: AFFILIATES.shunyun,
    profilePath: '/brand-scrolls/shunyun.html',
    plans: [],
    pros: ['无需手动记忆折扣码，点击直达注册即可查阅全部档位。'],
    caveats: ['建议首次选择最短月付周期实测晚间 20:00—23:00 稳健度。'],
  },
  {
    rank: 12,
    id: 'sujie',
    slug: 'sujie',
    name: '速界',
    badge: '多梯度可选',
    tier: 'extended',
    lineType: '跨境加速中转架构',
    protocols: ['Trojan', 'Shadowsocks', 'Clash Verge / 小火箭'],
    aiFocus: '针对科研检索、AI 工具访问与云端文档协作提供多地区入口。',
    streamingFocus: '支持常见流媒体与海外社交平台地区节点切换。',
    workflowSummary:
      '多梯度月付/年付可选，适合跨境日常办公与中度流媒体用户；具体档位与结算价以服务商页面为准。',
    compactPlanSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准；结账可输入优惠码 sujie888，建议先月付验证体验。',
    hasMonthly: true,
    hasAnnual: true,
    hasPayg: false,
    hasCoupon: true,
    affiliate: AFFILIATES.sujie,
    profilePath: '/brand-scrolls/sujie.html',
    plans: [],
    pros: ['提供专属优惠码 sujie888，支持常见客户端一键订阅导入。'],
    caveats: ['具体套餐配额与节点开放范围以服务商实时页面为准。'],
  },
  {
    rank: 13,
    id: 'guangnianti',
    slug: 'guangnianti',
    name: '光年梯',
    badge: '多梯度可选',
    tier: 'extended',
    lineType: '多节点跨境路由',
    protocols: ['VLESS', 'Trojan', 'Shadowsocks'],
    aiFocus: '覆盖主流 AI 工具访问地区，适合多端工作流按需切换节点。',
    streamingFocus: '具备常见港澳台及美日新节点池，适配常规流媒体规则。',
    workflowSummary:
      '多梯度月付/年付可选，兼顾桌面工作站与移动端使用；具体档位与结算价以服务商页面为准。',
    compactPlanSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准；结账支持优惠码 GNT80，建议短周期先测再续。',
    hasMonthly: true,
    hasAnnual: true,
    hasPayg: false,
    hasCoupon: true,
    affiliate: AFFILIATES.guangnianti,
    profilePath: '/brand-scrolls/guangnianti.html',
    plans: [],
    pros: ['提供优惠码 GNT80，支持多终端主流开源客户端接入。'],
    caveats: ['实际节点数量与流量单价以服务商控制台最新公布为准。'],
  },
  {
    rank: 14,
    id: 'kuaili',
    slug: 'kuaili',
    name: '快狸快狸',
    badge: '多梯度可选',
    tier: 'extended',
    lineType: '轻量跨境中转线路',
    protocols: ['Shadowsocks', 'Trojan', 'Clash 订阅兼容'],
    aiFocus: '适合轻量级海外工具查询、AI 对话与跨区网页浏览。',
    streamingFocus: '提供常规流媒体分流节点，满足入门至中阶娱乐场景。',
    workflowSummary:
      '多梯度月付/年付可选，偏向简洁易用的轻量用户群；具体档位与结算价以服务商页面为准。',
    compactPlanSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准；支持优惠码 kl888，建议优先月付测试本地运营商适配度。',
    hasMonthly: true,
    hasAnnual: true,
    hasPayg: false,
    hasCoupon: true,
    affiliate: AFFILIATES.kuaili,
    profilePath: '/brand-scrolls/kuaili.html',
    plans: [],
    pros: ['提供优惠码 kl888，订阅导入流程对新手较为友好。'],
    caveats: ['具体档位、并发限制及最新优惠说明以服务商页为准。'],
  },
  {
    rank: 15,
    id: 'yuntu',
    slug: 'yuntu',
    name: '云图机场',
    badge: '直达注册 · 多梯度',
    tier: 'extended',
    lineType: '多地区中转节点池',
    protocols: ['Trojan', 'Shadowsocks', '主流客户端通用'],
    aiFocus: '适合将跨境工作流中的 AI 与海外开源仓库访问做稳定分流。',
    streamingFocus: '支持常规国际影视平台与海外短视频区域访问。',
    workflowSummary:
      '多梯度月付/年付可选，采用直达注册方式开放选购；具体档位与结算价以服务商页面为准。',
    compactPlanSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准；页面直达注册即可查看实时套餐周期与流量梯度。',
    hasMonthly: true,
    hasAnnual: true,
    hasPayg: false,
    hasCoupon: false,
    affiliate: AFFILIATES.yuntu,
    profilePath: '/brand-scrolls/yuntu.html',
    plans: [],
    pros: ['直达注册页面清晰，可快速核对实时套餐与客户端文档。'],
    caveats: ['无固定公开折扣码，具体价格与优惠活动以结算页为准。'],
  },
  {
    rank: 16,
    id: 'kunpeng',
    slug: 'kunpeng',
    name: '鲲鹏加速',
    badge: '直达注册 · 多梯度',
    tier: 'extended',
    lineType: '跨境多区节点调度',
    protocols: ['VLESS', 'Trojan', 'Clash / v2rayN / 小火箭'],
    aiFocus: '适合跨境开发、文档查证与海外 AI 服务多区域尝试。',
    streamingFocus: '覆盖常见亚太与欧美节点区域，配合规则分流使用。',
    workflowSummary:
      '多梯度月付/年付可选，支持直达注册开箱选档；具体档位与结算价以服务商页面为准。',
    compactPlanSummary:
      '多梯度月付/年付可选，具体档位与结算价以服务商页面为准；支持直达注册选档，建议先通过短周期观察晚高峰表现。',
    hasMonthly: true,
    hasAnnual: true,
    hasPayg: false,
    hasCoupon: false,
    affiliate: AFFILIATES.kunpeng,
    profilePath: '/brand-scrolls/kunpeng.html',
    plans: [],
    pros: ['直达注册入口明确，支持主流第三方客户端直接导入订阅。'],
    caveats: ['建议搭配本地运营商实际晚高峰验证后再决定是否升级长周期。'],
  },
];

export const PRIMARY_BRAND = BRANDS[0];

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export function getAllCatalogedPlans() {
  return BRANDS.flatMap((brand) =>
    brand.plans.map((plan) => ({
      brandRank: brand.rank,
      brandId: brand.id,
      brandName: brand.name,
      brandSlug: brand.slug,
      couponCode: brand.affiliate.couponCode,
      affiliateUrl: brand.affiliate.url,
      buttonText: brand.affiliate.buttonText,
      profilePath: brand.profilePath,
      ...plan,
    }))
  );
}
