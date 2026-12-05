export interface AffiliateEntry {
  id: string;
  name: string;
  url: string;
  targetUrl: string;
  couponCode: string | null;
  couponLabel: string;
  buttonText: string;
  rel: 'nofollow noopener noreferrer';
  target: '_blank';
}

export const AFFILIATES: Record<string, AffiliateEntry> = {
  huanqiuti: {
    id: 'huanqiuti',
    name: '环球梯',
    url: '/go/huanqiuti',
    targetUrl: 'https://123pps01.huanqiutiaff.com/#/?code=j5VBUvw0',
    couponCode: 'HQ66',
    couponLabel: '8折优惠码',
    buttonText: '前往 环球梯 注册 / 选购',
    rel: 'nofollow noopener noreferrer',
    target: '_blank',
  },
  dalaoyun: {
    id: 'dalaoyun',
    name: '大佬云',
    url: '/go/dalaoyun',
    targetUrl: 'https://ppsvip01.dalaoyunaff.com/#/?code=Iz1GlCVa',
    couponCode: 'dly88',
    couponLabel: '8折优惠码',
    buttonText: '前往 大佬云 注册 / 选购',
    rel: 'nofollow noopener noreferrer',
    target: '_blank',
  },
  yunjiexian: {
    id: 'yunjiexian',
    name: '云界线',
    url: '/go/yunjiexian',
    targetUrl: 'https://pp01.yunjiexianaff.com/#/?code=6Y9vSMcc',
    couponCode: 'yjx888',
    couponLabel: '8折优惠码',
    buttonText: '前往 云界线 注册 / 选购',
    rel: 'nofollow noopener noreferrer',
    target: '_blank',
  },
  shenxing: {
    id: 'shenxing',
    name: '神行加速',
    url: '/go/shenxing',
    targetUrl: 'https://pps123.shenxingaff.com/#/?code=6tQ7zHUc',
    couponCode: 'sx0077',
    couponLabel: '8折优惠码',
    buttonText: '前往 神行加速 注册 / 选购',
    rel: 'nofollow noopener noreferrer',
    target: '_blank',
  },
  liulianyun: {
    id: 'liulianyun',
    name: '榴莲云',
    url: '/go/liulianyun',
    targetUrl: 'https://123pp01.liulianyunaff.com/#/?code=MsZP3u7G',
    couponCode: 'll88',
    couponLabel: '8折优惠码',
    buttonText: '前往 榴莲云 注册 / 选购',
    rel: 'nofollow noopener noreferrer',
    target: '_blank',
  },
  shandianshu: {
    id: 'shandianshu',
    name: '闪电鼠',
    url: '/go/shandianshu',
    targetUrl: 'https://ppsvip01.shandianshuaff.com/#/?code=QbLF8tjB',
    couponCode: 'sds88',
    couponLabel: '8折优惠码',
    buttonText: '前往 闪电鼠 注册 / 选购',
    rel: 'nofollow noopener noreferrer',
    target: '_blank',
  },
  kexinyun: {
    id: 'kexinyun',
    name: '可信云',
    url: '/go/kexinyun',
    targetUrl: 'https://everett7623.kosingaff.com/#/?code=sFKkfEYs',
    couponCode: 'kxy80',
    couponLabel: '优惠码',
    buttonText: '前往 可信云 注册 / 选购',
    rel: 'nofollow noopener noreferrer',
    target: '_blank',
  },
  sujie: {
    id: 'sujie',
    name: '速界',
    url: '/go/sujie',
    targetUrl: 'https://pygllc.speedworldaff.cc/#/?code=kcoensXG',
    couponCode: 'sujie888',
    couponLabel: '优惠码',
    buttonText: '前往 速界 注册 / 选购',
    rel: 'nofollow noopener noreferrer',
    target: '_blank',
  },
  kuaili: {
    id: 'kuaili',
    name: '快狸快狸',
    url: '/go/kuaili',
    targetUrl: 'https://fanxiaobin.kuailiaff.com/#/?code=e0cAmK7F',
    couponCode: 'kl888',
    couponLabel: '优惠码',
    buttonText: '前往 快狸快狸 注册 / 选购',
    rel: 'nofollow noopener noreferrer',
    target: '_blank',
  },
  edgenova: {
    id: 'edgenova',
    name: '边缘节点',
    url: '/go/edgenova',
    targetUrl: 'https://wep.edgenovaaff.com/#/?code=mLLL6h6F',
    couponCode: 'xk808',
    couponLabel: '优惠码',
    buttonText: '前往 边缘节点 注册 / 选购',
    rel: 'nofollow noopener noreferrer',
    target: '_blank',
  },
  yuntu: {
    id: 'yuntu',
    name: '云图机场',
    url: '/go/yuntu',
    targetUrl: 'https://super.ytjcok.org/#/register?code=poKwFVtv',
    couponCode: null,
    couponLabel: '直达注册',
    buttonText: '前往 云图机场 注册 / 选购',
    rel: 'nofollow noopener noreferrer',
    target: '_blank',
  },
  kunpeng: {
    id: 'kunpeng',
    name: '鲲鹏加速',
    url: '/go/kunpeng',
    targetUrl: 'https://kunpengjiasu.com/#/register?code=WPugVZUe',
    couponCode: null,
    couponLabel: '直达注册',
    buttonText: '前往 鲲鹏加速 注册 / 选购',
    rel: 'nofollow noopener noreferrer',
    target: '_blank',
  },
  shunyun: {
    id: 'shunyun',
    name: '瞬云',
    url: '/go/shunyun',
    targetUrl: 'https://ddd.jichang.best/#/register?code=nldUZaYc',
    couponCode: null,
    couponLabel: '直达注册',
    buttonText: '前往 瞬云 注册 / 选购',
    rel: 'nofollow noopener noreferrer',
    target: '_blank',
  },
  jilianyun: {
    id: 'jilianyun',
    name: '极连云',
    url: '/go/jilianyun',
    targetUrl: 'https://haozevpn.jlyvipaff.com/#/?code=jwCMOvQO',
    couponCode: 'JLY888',
    couponLabel: '优惠码',
    buttonText: '前往 极连云 注册 / 选购',
    rel: 'nofollow noopener noreferrer',
    target: '_blank',
  },
  guangnianti: {
    id: 'guangnianti',
    name: '光年梯',
    url: '/go/guangnianti',
    targetUrl: 'https://gnt001.gntvipaff.cc/#/?code=PQhPFDhO',
    couponCode: 'GNT80',
    couponLabel: '优惠码',
    buttonText: '前往 光年梯 注册 / 选购',
    rel: 'nofollow noopener noreferrer',
    target: '_blank',
  },
};

export function getAffiliate(id: string): AffiliateEntry {
  const item = AFFILIATES[id];
  if (!item) {
    throw new Error(`Unknown affiliate id: ${id}`);
  }
  return item;
}
