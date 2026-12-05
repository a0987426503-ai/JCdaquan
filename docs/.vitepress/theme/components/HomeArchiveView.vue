<script setup lang="ts">
import { ref } from 'vue';
import { SITE_CONFIG } from '../../../data/site';
import { PRIMARY_BRAND } from '../../../data/brands';
import {
  CLIENT_GUIDES,
  CONTENT_CATALOG,
  PROTOCOL_AND_RISK_ARTICLES,
  getDynamicSiteStats,
} from '../../../data/catalog';
import CouponBadge from './CouponBadge.vue';
import BrandDirectoryTable from './BrandDirectoryTable.vue';
import PricingMatrixExplorer from './PricingMatrixExplorer.vue';
import NetworkTopologySvg from './NetworkTopologySvg.vue';
import SmartFold from './SmartFold.vue';

const stats = getDynamicSiteStats();
const homeSearchQuery = ref('');

function goSearch() {
  if (typeof window === 'undefined') return;
  const q = homeSearchQuery.value.trim();
  const base = '/cost-estimator/search.html';
  window.location.href = q ? `${base}?q=${encodeURIComponent(q)}` : base;
}

const latestUpdates = CONTENT_CATALOG.slice(0, 6);
</script>

<template>
  <div data-indigotile-home-archive>
    <!-- 1. Archive Positioning & Instant Encyclopedia Search -->
    <section class="indigotile-archive-header indigotile-glow-surface">
      <div class="indigotile-archive-kicker">
        <span class="indigotile-tag indigotile-tag-indigo">{{ SITE_CONFIG.brand }} · {{ SITE_CONFIG.subbrand }}</span>
        <span class="indigotile-tag indigotile-tag-seal">{{ SITE_CONFIG.perspective }}</span>
        <span class="indigotile-tag indigotile-tag-jade">归档更新：{{ SITE_CONFIG.updatedAt }}</span>
      </div>

      <h1>2026 机场推荐与梯子选型档案库：AI 工具、流媒体与跨境工作流实测索引</h1>
      <p style="margin-bottom: 0; max-width: 86ch;">
        不同于泛泛罗列跑分的宣传榜，本档案库从 <strong>ChatGPT / Claude / Cursor 对话连续性</strong>、<strong>Netflix / Disney+ / TikTok 地区识别属性</strong> 与 <strong>晚高峰 20:00—23:00 跨境协作稳健度</strong> 出发，客观记录 15 家主流服务的真实梯度与配置规范。初次购入务必先走短周期或月付验证本地宽带兼容性。
      </p>

      <form class="indigotile-search-bar" action="/cost-estimator/search.html" method="get" @submit.prevent="goSearch">
        <input
          v-model="homeSearchQuery"
          type="search"
          name="q"
          class="indigotile-input"
          placeholder="搜索全站档案：环球梯、ChatGPT 节点、Clash 导入失败、小火箭订阅、不限时流量包..."
          aria-label="搜索全站档案"
        />
        <button type="submit" class="indigotile-btn indigotile-btn-primary">检索全站百科</button>
        <a href="/cost-estimator/" class="indigotile-btn indigotile-btn-outline">打开资费测算器</a>
      </form>
    </section>

    <!-- 2. Dynamic Data Index Strip (No hardcoded fake counts) -->
    <section class="indigotile-stat-grid indigotile-reveal" aria-label="站点真实数据索引">
      <div class="indigotile-stat-cell">
        <div class="indigotile-stat-value">{{ stats.brandProfilesCount }} 家</div>
        <div class="indigotile-stat-label">已建档机场品牌总数</div>
      </div>
      <div class="indigotile-stat-cell">
        <div class="indigotile-stat-value">{{ stats.totalPlansCount }} 档</div>
        <div class="indigotile-stat-label">已录入明码周期/按量方案</div>
      </div>
      <div class="indigotile-stat-cell">
        <div class="indigotile-stat-value">{{ stats.couponBrandsCount }} 家</div>
        <div class="indigotile-stat-label">公开可用折扣码渠道</div>
      </div>
      <div class="indigotile-stat-cell">
        <div class="indigotile-stat-value">{{ stats.clientGuidesCount }} 篇</div>
        <div class="indigotile-stat-label">客户端百科与排障指南</div>
      </div>
      <div class="indigotile-stat-cell">
        <div class="indigotile-stat-value">{{ stats.deepArticlesCount }} 卷</div>
        <div class="indigotile-stat-label">全站独立归档页面总量</div>
      </div>
    </section>

    <!-- 3. High-Frequency AI & Streaming & Workflow Portals -->
    <section class="indigotile-panel indigotile-reveal">
      <h2 style="margin-top: 0;">高频场景切入入口（AI 工具 · 流媒体 · 跨境办公）</h2>
      <div class="indigotile-card-grid" style="margin-bottom: 0;">
        <a href="/indigo-catalog/ai-chatgpt-nodes.html" class="indigotile-card">
          <div class="indigotile-card-title">ChatGPT / Claude / Cursor 低风控选型</div>
          <p class="indigotile-card-desc">聚焦固定地区出口、减少人机验证弹窗与长时间 IDE 代码补全断连治理。</p>
        </a>
        <a href="/indigo-catalog/streaming-tiktok-unlock.html" class="indigotile-card">
          <div class="indigotile-card-title">TikTok / Netflix / Disney+ 流媒体分流</div>
          <p class="indigotile-card-desc">区分原生机房 IP 与常规解锁边界，合理匹配港台日新美节点组与月流量。</p>
        </a>
        <a href="/indigo-catalog/budget-monthly-annual.html" class="indigotile-card">
          <div class="indigotile-card-title">便宜月付、学生年付（¥96 起）与不限时包</div>
          <p class="indigotile-card-desc">以低试错成本验证本地运营商晚高峰表现，并善用按量包作主备容灾。</p>
        </a>
        <a href="/indigo-catalog/iepl-dedicated-lines.html" class="indigotile-card">
          <div class="indigotile-card-title">IEPL / IPLC 专线与晚高峰 20:00—23:00 稳健</div>
          <p class="indigotile-card-desc">避开国际公网出口拥堵段，保障视频会议、Git 同步与多终端并发。</p>
        </a>
      </div>
    </section>

    <!-- 4. Primary Featured Brand: 环球梯 -->
    <section class="indigotile-panel indigotile-spotlight indigotile-glow-surface indigotile-reveal">
      <div class="indigotile-spotlight-head">
        <div>
          <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 6px;">
            <span class="indigotile-tag indigotile-tag-seal">第 1 顺位 · {{ PRIMARY_BRAND.badge }}</span>
            <span class="indigotile-tag indigotile-tag-indigo">{{ PRIMARY_BRAND.lineType }}</span>
          </div>
          <h2 style="margin: 0; border: 0; padding: 0;">重点档案推荐：{{ PRIMARY_BRAND.name }}</h2>
        </div>

        <div class="indigotile-spotlight-actions">
          <div>
            <span style="font-size: 0.8rem; color: #566376; margin-right: 6px;">8折优惠码</span>
            <CouponBadge :code="PRIMARY_BRAND.affiliate.couponCode" />
          </div>
          <a
            :href="PRIMARY_BRAND.affiliate.url"
            :target="PRIMARY_BRAND.affiliate.target"
            :rel="PRIMARY_BRAND.affiliate.rel"
            class="indigotile-btn indigotile-btn-seal"
          >
            {{ PRIMARY_BRAND.affiliate.buttonText }}
          </a>
        </div>
      </div>

      <p style="margin-bottom: 10px;">{{ PRIMARY_BRAND.workflowSummary }}</p>
      <p style="margin-bottom: 6px; font-size: 0.9rem;">
        <strong>AI 工作流：</strong>{{ PRIMARY_BRAND.aiFocus }}
        <strong style="margin-left: 10px;">流媒体分流：</strong>{{ PRIMARY_BRAND.streamingFocus }}
      </p>

      <div class="indigotile-mini-plan-grid">
        <div v-for="plan in PRIMARY_BRAND.plans.slice(0, 6)" :key="plan.name" class="indigotile-mini-plan">
          <div class="indigotile-mini-plan-name">{{ plan.name }}</div>
          <div class="indigotile-mini-plan-price">{{ plan.priceText }}</div>
          <div style="font-size: 0.78rem; color: #566376;">{{ plan.quotaText }}</div>
        </div>
      </div>

      <SmartFold title="展开查看环球梯全部 11 档明细（含备用包、随行包、灵活包、海量包）">
        <div class="indigotile-table-wrap">
          <table class="indigotile-table">
            <thead>
              <tr>
                <th>套餐名称</th>
                <th>标示价格</th>
                <th>档位属性</th>
                <th>适用工作流建议</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in PRIMARY_BRAND.plans" :key="p.name">
                <td style="font-weight: 700;">{{ p.name }}</td>
                <td class="indigotile-mono" style="color: #9e3b2b; font-weight: 700;">{{ p.priceText }}</td>
                <td>{{ p.quotaText }}</td>
                <td>{{ p.note }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </SmartFold>

      <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px;">
        <a href="/brand-scrolls/huanqiuti-review.html" class="indigotile-btn indigotile-btn-primary">
          阅读《环球梯万字深度评测》
        </a>
        <a href="/brand-scrolls/huanqiuti.html" class="indigotile-btn indigotile-btn-outline">
          进入环球梯结构化档案页
        </a>
      </div>
    </section>

    <!-- 5. 15-Brand Ranking & Directory Table -->
    <BrandDirectoryTable />

    <!-- 6. Full Pricing Matrix Explorer -->
    <PricingMatrixExplorer />

    <!-- 7. Category Selection Entry -->
    <section class="indigotile-panel indigotile-reveal">
      <h2 style="margin-top: 0;">按预算与场景分类快速筛选</h2>
      <div class="indigotile-card-grid" style="margin-bottom: 0;">
        <a href="/indigo-catalog/" class="indigotile-card">
          <div class="indigotile-card-title">选型总览与梯队对照</div>
          <p class="indigotile-card-desc">从 2026 稳定梯子核心判据出发，拆解单兵、学生与工作室的不同配置路径。</p>
        </a>
        <a href="/indigo-catalog/pricing-matrix.html" class="indigotile-card">
          <div class="indigotile-card-title">优惠码与周期计费攻略</div>
          <p class="indigotile-card-desc">梳理 HQ66、dly88、ll88、yjx888 等折扣码适用注意项与季/年付切换时机。</p>
        </a>
        <a href="/indigo-catalog/compare.html" class="indigotile-card">
          <div class="indigotile-card-title">2–4 家品牌横向对比台</div>
          <p class="indigotile-card-desc">同屏对照线路机制、AI 与流媒体侧重及套餐起步价。</p>
        </a>
        <a href="/brand-scrolls/" class="indigotile-card">
          <div class="indigotile-card-title">15 家品牌档案分卷</div>
          <p class="indigotile-card-desc">每家服务商均建有独立档案卷宗，集中查证配额、协议与注册入口。</p>
        </a>
      </div>
    </section>

    <!-- 8. Network Topology SVG + Protocol / Client / Performance / Risk / Tools -->
    <section class="indigotile-panel indigotile-reveal">
      <h2 style="margin-top: 0;">底层链路架构、客户端百科与风控诊断体系</h2>
      <p>
        稳定的跨境工作流取决于“客户端规则分流 × 国内 BGP 入口 × 跨境专线 × 目标区落地 IP”四段协同。下方交互拓扑与知识索引可帮助排查 80% 以上的断连、订阅报错与 AI 风控弹窗。
      </p>

      <NetworkTopologySvg />

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 18px; margin-top: 18px;">
        <div>
          <h3 style="margin-top: 0;">第三方客户端百科与排障</h3>
          <ul>
            <li v-for="item in CLIENT_GUIDES" :key="item.href">
              <a :href="item.href"><strong>{{ item.title }}</strong></a>
            </li>
          </ul>
        </div>
        <div>
          <h3 style="margin-top: 0;">线路协议、性能观测与避坑档案</h3>
          <ul>
            <li v-for="item in PROTOCOL_AND_RISK_ARTICLES" :key="item.href">
              <a :href="item.href"><strong>{{ item.title }}</strong></a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 9. Recent Updates & Editorial Disclosure -->
    <section class="indigotile-panel indigotile-reveal">
      <h2 style="margin-top: 0;">近期归档更新与编辑原则披露</h2>
      <div class="indigotile-card-grid">
        <a v-for="u in latestUpdates" :key="u.href" :href="u.href" class="indigotile-card">
          <div style="display: flex; justify-content: space-between; font-size: 0.78rem; color: #566376; margin-bottom: 4px;">
            <span>{{ u.categoryLabel }}</span>
            <span class="indigotile-mono">{{ u.updatedAt }}</span>
          </div>
          <div class="indigotile-card-title" style="font-size: 0.94rem;">{{ u.title }}</div>
          <p class="indigotile-card-desc">{{ u.summary }}</p>
        </a>
      </div>

      <div class="indigotile-risk-callout" style="margin-bottom: 0;">
        <strong>编辑中立性与合规边界声明：</strong>
        本站（{{ SITE_CONFIG.brand }}）非任何梯子/网络加速品牌的官方站点，不代收款、不保证任何服务商的永久在线率、退款政策或绝对隐私安全。文中客观数据均取自公开档位信息与工程排查方法论；第 7–15 名服务商具体套餐以官网实时结算为准。购买前建议始终先使用短周期月付并在本地晚高峰实测后再决定续费。
      </div>
    </section>
  </div>
</template>
