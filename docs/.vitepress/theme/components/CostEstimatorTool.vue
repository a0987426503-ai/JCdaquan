<script setup lang="ts">
import { computed, ref } from 'vue';
import { BRANDS, getAllCatalogedPlans } from '../../../data/brands';
import CouponBadge from './CouponBadge.vue';

const monthlyBudget = ref(45);
const monthlyGb = ref(200);
const cyclePref = ref<'all' | 'monthly' | 'annual' | 'payg'>('monthly');
const scenario = ref<'ai' | 'streaming' | 'work' | 'backup'>('ai');

const scenarioHints: Record<string, string> = {
  ai: 'AI 对话与代码补全（ChatGPT / Claude / Cursor）：对流量总量需求适中（80–250GB/月），更看重低抖动与出口区域固定。',
  streaming: '流媒体追剧与 TikTok 浏览：建议预留 250–600GB/月空间，避免 1080P/4K 播放月底提前触顶。',
  work: '跨境远程开发与云端同步：重点关注晚高峰 20:00—23:00 稳健度与主备双订阅容灾。',
  backup: '轻量检索或防断网备用：适合 ¥96/年 轻量档或一次性不限时流量包，避免月月空转浪费。',
};

const matchedPlans = computed(() => {
  const all = getAllCatalogedPlans();
  return all
    .filter((p) => {
      if (cyclePref.value !== 'all' && p.cycle !== cyclePref.value) return false;
      if (typeof p.numericPrice !== 'number') return true;
      if (p.cycle === 'annual' || p.cycle === 'payg') return p.numericPrice <= Math.max(monthlyBudget.value * 4, 299);
      return p.numericPrice <= monthlyBudget.value + 15;
    })
    .sort((a, b) => {
      if (a.brandId === 'huanqiuti' && b.brandId !== 'huanqiuti') return -1;
      if (b.brandId === 'huanqiuti' && a.brandId !== 'huanqiuti') return 1;
      return (a.numericPrice ?? 999) - (b.numericPrice ?? 999);
    })
    .slice(0, 8);
});

const estimatedCouponSavings = computed(() => {
  const discounted = Math.round(monthlyBudget.value * 0.8 * 10) / 10;
  return `若叠加 8 折优惠码（如 HQ66），参考首期预算可降至约 ¥${discounted}`;
});
</script>

<template>
  <div data-indigotile-cost-estimator>
    <div class="indigotile-panel">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px;">
        <div>
          <label for="calc-budget" style="display: block; font-weight: 700; font-size: 0.88rem; margin-bottom: 6px;">
            预期单期预算上限：<span class="indigotile-mono" style="color: #9e3b2b;">¥{{ monthlyBudget }}</span>
          </label>
          <input id="calc-budget" v-model.number="monthlyBudget" type="range" min="19" max="150" step="1" style="width: 100%;" />
          <div style="font-size: 0.78rem; color: #566376;">{{ estimatedCouponSavings }}</div>
        </div>

        <div>
          <label for="calc-gb" style="display: block; font-weight: 700; font-size: 0.88rem; margin-bottom: 6px;">
            预估月流量消耗：<span class="indigotile-mono" style="color: #233d63;">{{ monthlyGb }} GB</span>
          </label>
          <input id="calc-gb" v-model.number="monthlyGb" type="range" min="40" max="750" step="20" style="width: 100%;" />
          <div style="font-size: 0.78rem; color: #566376;">纯文字 AI 约 30–80GB；含 4K 流媒体建议 250GB+</div>
        </div>

        <div>
          <label for="calc-cycle" style="display: block; font-weight: 700; font-size: 0.88rem; margin-bottom: 6px;">
            偏好计费周期
          </label>
          <select id="calc-cycle" v-model="cyclePref" class="indigotile-input" style="width: 100%;">
            <option value="monthly">月付实测（推荐初次优先）</option>
            <option value="annual">年付特惠入门（¥96 级）</option>
            <option value="payg">按量不限时备用包</option>
            <option value="all">不限计费周期</option>
          </select>
        </div>

        <div>
          <label for="calc-scene" style="display: block; font-weight: 700; font-size: 0.88rem; margin-bottom: 6px;">
            核心工作流场景
          </label>
          <select id="calc-scene" v-model="scenario" class="indigotile-input" style="width: 100%;">
            <option value="ai">AI 工具（ChatGPT / Claude / Cursor）</option>
            <option value="streaming">国际流媒体与 TikTok 观影</option>
            <option value="work">跨境远程开发与协同</option>
            <option value="backup">轻量查资料与容灾备用</option>
          </select>
        </div>
      </div>

      <div class="indigotile-answer-first" style="margin-top: 16px; margin-bottom: 0;">
        <strong>场景测算提示：</strong>{{ scenarioHints[scenario] }}
      </div>
    </div>

    <div class="indigotile-panel">
      <h2 style="margin-top: 0;">实时匹配参考档位（共命中 {{ matchedPlans.length }} 项）</h2>
      <div class="indigotile-table-wrap">
        <table class="indigotile-table">
          <thead>
            <tr>
              <th>品牌</th>
              <th>套餐档位</th>
              <th>标示价格</th>
              <th>配额说明</th>
              <th>优惠码</th>
              <th>入口</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="plan in matchedPlans" :key="`${plan.brandId}-${plan.name}`">
              <td><a :href="plan.profilePath" style="font-weight: 700;">{{ plan.brandName }}</a></td>
              <td>{{ plan.name }}</td>
              <td class="indigotile-mono" style="font-weight: 700; color: #9e3b2b;">{{ plan.priceText }}</td>
              <td>{{ plan.quotaText }} · {{ plan.note }}</td>
              <td><CouponBadge :code="plan.couponCode" fallback-label="直达注册" /></td>
              <td>
                <a
                  :href="plan.affiliateUrl"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  class="indigotile-btn indigotile-btn-primary indigotile-btn-sm"
                >
                  {{ plan.buttonText }}
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style="margin: 12px 0 0; font-size: 0.82rem; color: #566376;">
        注：第 7–23 名品牌（如 {{ BRANDS.slice(6, 10).map((b) => b.name).join('、') }} 等）同样提供多梯度月付/年付方案，具体实时档位与结算价以服务商官网为准。
      </p>
    </div>
  </div>
</template>
