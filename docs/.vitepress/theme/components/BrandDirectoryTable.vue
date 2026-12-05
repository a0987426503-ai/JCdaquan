<script setup lang="ts">
import { computed, ref } from 'vue';
import { BRANDS, type BrandRecord } from '../../../data/brands';
import CouponBadge from './CouponBadge.vue';

type FilterMode = 'all' | 'monthly' | 'annual' | 'payg' | 'coupon';

const filterMode = ref<FilterMode>('all');
const selectedSlugs = ref<string[]>([]);

const filteredBrands = computed<BrandRecord[]>(() => {
  return BRANDS.filter((b) => {
    if (filterMode.value === 'monthly') return b.hasMonthly;
    if (filterMode.value === 'annual') return b.hasAnnual;
    if (filterMode.value === 'payg') return b.hasPayg;
    if (filterMode.value === 'coupon') return b.hasCoupon;
    return true;
  });
});

const selectedBrands = computed<BrandRecord[]>(() =>
  BRANDS.filter((b) => selectedSlugs.value.includes(b.slug))
);

function toggleCompare(slug: string) {
  const idx = selectedSlugs.value.indexOf(slug);
  if (idx >= 0) {
    selectedSlugs.value.splice(idx, 1);
  } else if (selectedSlugs.value.length < 4) {
    selectedSlugs.value.push(slug);
  }
}

function clearCompare() {
  selectedSlugs.value = [];
}
</script>

<template>
  <div class="indigotile-panel indigotile-reveal" data-indigotile-brand-directory>
    <div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 10px; margin-bottom: 12px;">
      <div>
        <h2 style="margin: 0; border: 0; padding: 0;">15 家机场品牌档案与选型榜单</h2>
        <p style="margin: 4px 0 0; font-size: 0.88rem;">
          聚焦 AI 工具稳定性、流媒体地区解锁与跨境办公效率；支持勾选 2–4 家进入横向对比。
        </p>
      </div>
      <a href="/indigo-catalog/compare.html" class="indigotile-btn indigotile-btn-outline indigotile-btn-sm">
        前往对比工作台
      </a>
    </div>

    <div class="indigotile-filter-row" role="group" aria-label="按计费方式筛选品牌">
      <button
        type="button"
        class="indigotile-pill-btn"
        :class="{ 'is-active': filterMode === 'all' }"
        @click="filterMode = 'all'"
      >
        全部品牌 ({{ BRANDS.length }})
      </button>
      <button
        type="button"
        class="indigotile-pill-btn"
        :class="{ 'is-active': filterMode === 'monthly' }"
        @click="filterMode = 'monthly'"
      >
        月付起步
      </button>
      <button
        type="button"
        class="indigotile-pill-btn"
        :class="{ 'is-active': filterMode === 'annual' }"
        @click="filterMode = 'annual'"
      >
        年付特惠
      </button>
      <button
        type="button"
        class="indigotile-pill-btn"
        :class="{ 'is-active': filterMode === 'payg' }"
        @click="filterMode = 'payg'"
      >
        按量不限时
      </button>
      <button
        type="button"
        class="indigotile-pill-btn"
        :class="{ 'is-active': filterMode === 'coupon' }"
        @click="filterMode = 'coupon'"
      >
        支持优惠码
      </button>
    </div>

    <div v-if="selectedBrands.length > 0" class="indigotile-compare-bar" aria-live="polite">
      <div>
        <strong>已选对比 ({{ selectedBrands.length }}/4)：</strong>
        <span>{{ selectedBrands.map((b) => `#${b.rank} ${b.name}`).join(' vs ') }}</span>
      </div>
      <div style="display: flex; gap: 8px; align-items: center;">
        <a
          v-if="selectedBrands.length >= 2"
          :href="`/indigo-catalog/compare.html?picks=${selectedBrands.map((b) => b.slug).join(',')}`"
          class="indigotile-btn indigotile-btn-primary indigotile-btn-sm"
        >
          查看 {{ selectedBrands.length }} 家横向对比
        </a>
        <span v-else style="font-size: 0.82rem; color: #566376;">请再勾选至少 1 家品牌</span>
        <button type="button" class="indigotile-btn indigotile-btn-outline indigotile-btn-sm" @click="clearCompare">
          清空
        </button>
      </div>
    </div>

    <div class="indigotile-table-wrap">
      <table class="indigotile-table">
        <thead>
          <tr>
            <th style="width: 56px;">顺位</th>
            <th style="width: 150px;">品牌与定位</th>
            <th>套餐价格与配额摘要</th>
            <th style="width: 120px;">优惠入口</th>
            <th style="width: 185px;">直达选购</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="brand in filteredBrands"
            :key="brand.id"
            :class="{ 'is-compared': selectedSlugs.includes(brand.slug) }"
          >
            <td class="indigotile-mono" style="font-weight: 700;">
              <label style="display: inline-flex; align-items: center; gap: 6px; cursor: pointer;">
                <input
                  type="checkbox"
                  :checked="selectedSlugs.includes(brand.slug)"
                  :disabled="!selectedSlugs.includes(brand.slug) && selectedSlugs.length >= 4"
                  :aria-label="`勾选 ${brand.name} 加入横向对比`"
                  @change="toggleCompare(brand.slug)"
                />
                <span>#{{ brand.rank }}</span>
              </label>
            </td>
            <td>
              <div style="font-weight: 700; font-size: 0.96rem;">
                <a :href="brand.profilePath">{{ brand.name }}</a>
              </div>
              <div style="margin-top: 4px;">
                <span
                  class="indigotile-tag"
                  :class="brand.rank === 1 ? 'indigotile-tag-seal' : 'indigotile-tag-indigo'"
                >
                  {{ brand.badge }}
                </span>
              </div>
            </td>
            <td>
              <div class="indigotile-compact-summary">
                {{ brand.compactPlanSummary }}
              </div>
              <div style="margin-top: 5px; font-size: 0.79rem; color: #566376;">
                <a :href="brand.profilePath">查看品牌档案</a>
                <template v-if="brand.reviewPath">
                  · <a :href="brand.reviewPath">万字深度评测</a>
                </template>
              </div>
            </td>
            <td>
              <CouponBadge :code="brand.affiliate.couponCode" :fallback-label="brand.affiliate.couponLabel" />
            </td>
            <td>
              <a
                :href="brand.affiliate.url"
                :target="brand.affiliate.target"
                :rel="brand.affiliate.rel"
                class="indigotile-btn indigotile-btn-sm"
                :class="brand.rank === 1 ? 'indigotile-btn-seal' : 'indigotile-btn-primary'"
              >
                {{ brand.affiliate.buttonText }}
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
