<script setup lang="ts">
import { computed, ref } from 'vue';
import { getAllCatalogedPlans, type PlanCategory } from '../../../data/brands';
import CouponBadge from './CouponBadge.vue';

const activeCycle = ref<PlanCategory>('all');
const allPlans = getAllCatalogedPlans();

const filteredPlans = computed(() => {
  if (activeCycle.value === 'all') return allPlans;
  return allPlans.filter((p) => p.cycle === activeCycle.value);
});

const hoveredPlanKey = ref<string | null>(null);

const cycleLabelMap: Record<string, string> = {
  monthly: '月付周期',
  annual: '年付入门',
  payg: '按量不限时',
};
</script>

<template>
  <div class="indigotile-panel indigotile-reveal" data-indigotile-pricing-explorer>
    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 10px; margin-bottom: 12px;">
      <div>
        <h2 style="margin: 0; border: 0; padding: 0;">套餐价格与配额明细库（已收录 {{ allPlans.length }} 档明码方案）</h2>
        <p style="margin: 4px 0 0; font-size: 0.87rem;">
          所有价格与优惠适用范围均以服务商结算页为准；初次采购建议先选月付或短周期验证本地晚高峰 20:00—23:00 稳健度。
        </p>
      </div>
    </div>

    <div class="indigotile-filter-row" role="group" aria-label="按计费周期筛选套餐">
      <button
        type="button"
        class="indigotile-pill-btn"
        :class="{ 'is-active': activeCycle === 'all' }"
        @click="activeCycle = 'all'"
      >
        全部档位 ({{ allPlans.length }})
      </button>
      <button
        type="button"
        class="indigotile-pill-btn"
        :class="{ 'is-active': activeCycle === 'monthly' }"
        @click="activeCycle = 'monthly'"
      >
        月付套餐 ({{ allPlans.filter((p) => p.cycle === 'monthly').length }})
      </button>
      <button
        type="button"
        class="indigotile-pill-btn"
        :class="{ 'is-active': activeCycle === 'annual' }"
        @click="activeCycle = 'annual'"
      >
        年付特惠 ({{ allPlans.filter((p) => p.cycle === 'annual').length }})
      </button>
      <button
        type="button"
        class="indigotile-pill-btn"
        :class="{ 'is-active': activeCycle === 'payg' }"
        @click="activeCycle = 'payg'"
      >
        不限时按量 ({{ allPlans.filter((p) => p.cycle === 'payg').length }})
      </button>
    </div>

    <!-- Visual price distribution strip with inline DOM tooltips -->
    <div style="margin-bottom: 16px; padding: 12px 14px; border: 1px solid #dcd6c8; border-radius: 8px; background: #f2efe7;">
      <div style="font-size: 0.83rem; font-weight: 700; color: #1a2230; margin-bottom: 8px;">
        价格梯度分布参考（悬停或点击查看单档提示）
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 6px;">
        <button
          v-for="plan in filteredPlans"
          :key="`${plan.brandId}-${plan.name}-bar`"
          type="button"
          style="border: 1px solid #c4bca9; background: #fdfcf8; border-radius: 6px; padding: 5px 9px; font-size: 0.78rem; cursor: pointer; font-family: var(--indigotile-font-mono);"
          :style="{
            borderColor: hoveredPlanKey === `${plan.brandId}-${plan.name}` ? '#233d63' : '#c4bca9',
            background: hoveredPlanKey === `${plan.brandId}-${plan.name}` ? '#e9eff7' : '#fdfcf8',
          }"
          @mouseenter="hoveredPlanKey = `${plan.brandId}-${plan.name}`"
          @focus="hoveredPlanKey = `${plan.brandId}-${plan.name}`"
          @click="hoveredPlanKey = `${plan.brandId}-${plan.name}`"
        >
          <span>{{ plan.brandName }} · {{ plan.name }}</span>
          <strong style="margin-left: 5px; color: #9e3b2b;">{{ plan.priceText }}</strong>
        </button>
      </div>
    </div>

    <div class="indigotile-table-wrap">
      <table class="indigotile-table">
        <thead>
          <tr>
            <th>所属品牌</th>
            <th>套餐名称</th>
            <th>计费类型</th>
            <th>标示价格</th>
            <th>配额与说明</th>
            <th>优惠码</th>
            <th>直达</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="plan in filteredPlans"
            :key="`${plan.brandId}-${plan.name}`"
            :class="{ 'is-compared': hoveredPlanKey === `${plan.brandId}-${plan.name}` }"
          >
            <td>
              <a :href="plan.profilePath" style="font-weight: 700;">{{ plan.brandName }}</a>
            </td>
            <td style="font-weight: 600;">{{ plan.name }}</td>
            <td>
              <span class="indigotile-tag indigotile-tag-indigo">
                {{ cycleLabelMap[plan.cycle] }}
              </span>
            </td>
            <td class="indigotile-mono" style="font-weight: 700; color: #9e3b2b;">
              {{ plan.priceText }}
            </td>
            <td>
              <div style="font-weight: 600; font-size: 0.86rem;">{{ plan.quotaText }}</div>
              <div style="font-size: 0.81rem; color: #566376;">{{ plan.note }}</div>
            </td>
            <td>
              <CouponBadge :code="plan.couponCode" fallback-label="直达注册" />
            </td>
            <td>
              <a
                :href="plan.affiliateUrl"
                target="_blank"
                rel="nofollow noopener noreferrer"
                class="indigotile-btn indigotile-btn-outline indigotile-btn-sm"
              >
                {{ plan.buttonText }}
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
