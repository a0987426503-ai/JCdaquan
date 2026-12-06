<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { Content, useData, useRoute } from 'vitepress';
import { SITE_CONFIG } from '../../data/site';
import { attachMouseGlow, prefersReducedMotion, runSteppedReveal } from './composables/useEnhance';
import FloatingNav from './components/FloatingNav.vue';
import StickyToc from './components/StickyToc.vue';

const { frontmatter, page } = useData();
const route = useRoute();

const scrollProgress = ref(0);
const showBackTop = ref(false);

const templateName = computed<string>(() => frontmatter.value.template || 'longtail-article');
const isHome = computed(() => templateName.value === 'home-index');
const showReadingProgress = computed(() =>
  ['deep-review', 'longtail-article', 'client-guide', 'protocol-lexicon', 'performance-report', 'risk-dossier', 'commercial-topic'].includes(
    templateName.value
  )
);
const showStickyToc = computed(() =>
  ['deep-review', 'longtail-article', 'client-guide', 'protocol-lexicon', 'performance-report', 'risk-dossier', 'brand-profile', 'commercial-topic'].includes(
    templateName.value
  )
);

const breadcrumbs = computed(() => {
  const path = route.path;
  const items: { label: string; href?: string }[] = [{ label: '首页档案', href: '/' }];
  if (path.startsWith('/indigo-catalog/')) {
    items.push({ label: '选型与资费总览', href: '/indigo-catalog/' });
  } else if (path.startsWith('/brand-scrolls/')) {
    items.push({ label: '品牌数据库卷宗', href: '/brand-scrolls/' });
  } else if (path.startsWith('/client-handbook/')) {
    items.push({ label: '第三方客户端百科', href: '/client-handbook/' });
  } else if (path.startsWith('/protocol-lexicon/')) {
    items.push({ label: '线路与协议知识库', href: '/protocol-lexicon/' });
  } else if (path.startsWith('/risk-dossier/')) {
    items.push({ label: '风险情报与避坑档案', href: '/risk-dossier/' });
  } else if (path.startsWith('/cost-estimator/')) {
    items.push({ label: '消费工具与检索', href: '/cost-estimator/' });
  }

  if (page.value.title && path !== '/' && !path.endsWith('/index.html') && !items.some((i) => i.href === path)) {
    items.push({ label: page.value.title });
  }
  return items;
});

const templateBadgeMap: Record<string, string> = {
  'category-hub': '一级专题导航',
  'commercial-topic': '场景选型专题',
  'longtail-article': '实操排查指南',
  'brand-profile': '品牌数据库档案',
  'deep-review': '万字级深度评测',
  'pricing-catalog': '套餐价格明细库',
  'brand-compare': '多维横向对比台',
  'client-guide': '客户端知识百科',
  'protocol-lexicon': '技术实体词典',
  'performance-report': '性能观测方法报告',
  'risk-dossier': '风险情报档案',
  'cost-estimator': '交互测算工具',
  'search-page': '全站档案检索',
};

function updateScroll() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const docEl = document.documentElement;
  const maxScroll = Math.max(docEl.scrollHeight - window.innerHeight, 1);
  const top = window.scrollY || docEl.scrollTop || 0;
  scrollProgress.value = Math.min(100, Math.max(0, Math.round((top / maxScroll) * 100)));
  showBackTop.value = top > (window.innerHeight || 720) * 0.85;
}

function scrollToTop() {
  if (typeof window === 'undefined') return;
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  });
}

let detachGlow: (() => void) | undefined;
let detachReveal: (() => void) | undefined;

onMounted(() => {
  detachGlow = attachMouseGlow();
  detachReveal = runSteppedReveal();
  updateScroll();
  window.addEventListener('scroll', updateScroll, { passive: true });
});

watch(
  () => route.path,
  () => {
    window.setTimeout(() => {
      detachReveal?.();
      detachReveal = runSteppedReveal();
      updateScroll();
    }, 60);
  }
);

onUnmounted(() => {
  detachGlow?.();
  detachReveal?.();
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', updateScroll);
  }
});
</script>

<template>
  <div class="indigotile-shell">
    <div v-if="showReadingProgress" class="indigotile-progress-track" aria-hidden="true">
      <div class="indigotile-progress-bar" :style="{ width: `${scrollProgress}%` }" />
    </div>

    <FloatingNav />

    <main class="indigotile-main">
      <div class="indigotile-container">
        <!-- Breadcrumb on non-home pages -->
        <nav v-if="!isHome" class="indigotile-breadcrumb" aria-label="面包屑导航">
          <template v-for="(crumb, idx) in breadcrumbs" :key="crumb.label">
            <span v-if="idx > 0" aria-hidden="true">/</span>
            <a v-if="crumb.href && idx < breadcrumbs.length - 1" :href="crumb.href">{{ crumb.label }}</a>
            <span v-else>{{ crumb.label }}</span>
          </template>
        </nav>

        <!-- Template 1: Homepage Encyclopedia Index -->
        <template v-if="isHome">
          <Content />
        </template>

        <!-- 404 Not Found View -->
        <template v-else-if="page.isNotFound">
          <article class="indigotile-panel indigotile-prose">
            <h1>页面未找到（404）</h1>
            <p>
              当前请求的档案路径不存在或已归档迁移。请返回<a href="/">首页百科索引</a>或查看<a href="/sitemap.html">站点归档地图</a>，也可使用下方检索入口。
            </p>
            <p>
              <a href="/cost-estimator/search.html" class="indigotile-btn indigotile-btn-primary">前往全站档案检索</a>
              <a href="/" class="indigotile-btn indigotile-btn-outline" style="margin-left: 10px;">返回首页</a>
            </p>
          </article>
        </template>

        <!-- Templates 2..14: Structured Shells Around Markdown Content -->
        <template v-else-if="showStickyToc">
          <div class="indigotile-doc-grid">
            <article class="indigotile-panel indigotile-prose">
              <div v-if="templateBadgeMap[templateName]" style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px;">
                <span class="indigotile-tag indigotile-tag-indigo">{{ templateBadgeMap[templateName] }}</span>
                <span v-if="frontmatter.updatedAt" class="indigotile-tag indigotile-tag-jade">
                  更新：{{ frontmatter.updatedAt }}
                </span>
              </div>

              <div v-if="frontmatter.answerFirst" class="indigotile-answer-first">
                <strong>直接结论：</strong>{{ frontmatter.answerFirst }}
              </div>

              <div v-if="templateName === 'risk-dossier'" class="indigotile-risk-callout">
                <strong>风险核查提示：</strong>涉及跨周期付费与高频 AI 账号安全时，请务必落实“先月付实测 + 主备分离 + 分流隔离”三项基础规范。
              </div>

              <Content />

              <div v-if="Array.isArray(frontmatter.related) && frontmatter.related.length > 0" class="indigotile-related-box">
                <h2 style="margin-top: 0; border-bottom: 0; padding-bottom: 0; font-size: 1.06rem;">相关阅读与延伸档案</h2>
                <ul style="margin-bottom: 0;">
                  <li v-for="relItem in frontmatter.related" :key="relItem.href">
                    <a :href="relItem.href"><strong>{{ relItem.title }}</strong></a>
                    <span v-if="relItem.note" style="color: #566376;"> — {{ relItem.note }}</span>
                  </li>
                </ul>
              </div>
            </article>

            <StickyToc />
          </div>
        </template>

        <!-- Hub / Compare / Pricing / Estimator / Search Templates -->
        <template v-else>
          <article class="indigotile-panel indigotile-prose">
            <div v-if="templateBadgeMap[templateName]" style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px;">
              <span class="indigotile-tag indigotile-tag-indigo">{{ templateBadgeMap[templateName] }}</span>
              <span v-if="frontmatter.updatedAt" class="indigotile-tag indigotile-tag-jade">
                更新：{{ frontmatter.updatedAt }}
              </span>
            </div>

            <div v-if="frontmatter.answerFirst" class="indigotile-answer-first">
              <strong>核心导读：</strong>{{ frontmatter.answerFirst }}
            </div>

            <Content />
          </article>
        </template>
      </div>
    </main>

    <button
      v-show="showBackTop"
      type="button"
      class="indigotile-backtop"
      aria-label="返回文章顶部"
      @click="scrollToTop"
    >
      ↑ 返回顶部
    </button>

    <footer class="indigotile-footer">
      <div class="indigotile-container">
        <div class="indigotile-footer-grid">
          <div>
            <div class="indigotile-footer-title">{{ SITE_CONFIG.brand }} · {{ SITE_CONFIG.subbrand }}</div>
            <p style="margin: 0 0 8px; font-size: 0.84rem;">
              聚焦 AI 工具稳定性、国际流媒体解锁与跨境远程工作流的中立选型档案库。
            </p>
            <div style="font-size: 0.84rem;">
              合作与纠错联系 Telegram：<strong class="indigotile-mono">{{ SITE_CONFIG.telegram }}</strong>
            </div>
          </div>

          <div>
            <div class="indigotile-footer-title">核心选型与资费</div>
            <ul class="indigotile-footer-links">
              <li><a href="/indigo-catalog/">选型总览</a></li>
              <li><a href="/brand-scrolls/huanqiuti-review.html">环球梯万字评测</a></li>
              <li><a href="/indigo-catalog/pricing-matrix.html">套餐价格数据库</a></li>
              <li><a href="/indigo-catalog/compare.html">23 家品牌横向对比</a></li>
              <li><a href="/cost-estimator/">资费与流量测算器</a></li>
            </ul>
          </div>

          <div>
            <div class="indigotile-footer-title">客户端与技术百科</div>
            <ul class="indigotile-footer-links">
              <li><a href="/client-handbook/clash-verge-meta.html">Clash Verge / Meta 指南</a></li>
              <li><a href="/client-handbook/shadowrocket-ios.html">Shadowrocket 小火箭百科</a></li>
              <li><a href="/client-handbook/v2rayn-v2rayng.html">v2rayN / v2rayNG 排障</a></li>
              <li><a href="/protocol-lexicon/iepl-iplc-bgp-transit.html">IEPL / IPLC 专线与中转区别</a></li>
              <li><a href="/protocol-lexicon/evening-peak-observation.html">晚高峰 20:00—23:00 观测报告</a></li>
            </ul>
          </div>

          <div>
            <div class="indigotile-footer-title">站点索引与合规</div>
            <ul class="indigotile-footer-links">
              <li><a href="/risk-dossier/">风险情报与避坑档案</a></li>
              <li><a href="/cost-estimator/search.html">全站档案检索</a></li>
              <li><a href="/cost-estimator/editorial-policy.html">编辑原则与免责声明</a></li>
              <li><a href="/sitemap.html">站点归档地图</a></li>
              <li><a href="/feed.xml">RSS 订阅</a></li>
            </ul>
          </div>
        </div>

        <div class="indigotile-footer-disclosure">
          免责与商业披露：本站部分品牌中转链接（<code>/go/*</code>）带有推广追踪参数（已统一标记 <code>rel="nofollow noopener noreferrer"</code> 且在 <code>robots.txt</code> 中禁止抓取）。本站不代表任何机场服务商官方立场，不对第三方服务稳定性、退款政策或隐私安全作担保；实际价格、节点状态及优惠码适用范围均以服务商结算页实时公示为准。所有评测结论与故障排障建议仅供合规研究与跨境办公选型参考。
        </div>
      </div>
    </footer>
  </div>
</template>
