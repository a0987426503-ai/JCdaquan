<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { BRANDS, type BrandRecord } from '../../../data/brands';
import CouponBadge from './CouponBadge.vue';

const selectedSlugs = ref<string[]>(['huanqiuti', 'dalaoyun', 'liulianyun', 'yunjiexian']);

onMounted(() => {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams(window.location.search);
  const picks = params.get('picks');
  if (picks) {
    const valid = picks
      .split(',')
      .map((s) => s.trim())
      .filter((s) => BRANDS.some((b) => b.slug === s))
      .slice(0, 4);
    if (valid.length >= 2) {
      selectedSlugs.value = valid;
    }
  }
});

const comparedBrands = computed<BrandRecord[]>(() =>
  BRANDS.filter((b) => selectedSlugs.value.includes(b.slug))
);

function toggleBrand(slug: string) {
  const idx = selectedSlugs.value.indexOf(slug);
  if (idx >= 0) {
    if (selectedSlugs.value.length > 2) {
      selectedSlugs.value.splice(idx, 1);
    }
  } else if (selectedSlugs.value.length < 4) {
    selectedSlugs.value.push(slug);
  }
}
</script>

<template>
  <div class="indigotile-panel" data-indigotile-compare-workbench>
    <div style="margin-bottom: 14px;">
      <strong>选择 2–4 家品牌进行多维对照（当前已选 {{ comparedBrands.length }} 家）：</strong>
      <div class="indigotile-filter-row" style="margin-top: 8px;">
        <button
          v-for="brand in BRANDS"
          :key="brand.slug"
          type="button"
          class="indigotile-pill-btn"
          :class="{ 'is-active': selectedSlugs.includes(brand.slug) }"
          @click="toggleBrand(brand.slug)"
        >
          #{{ brand.rank }} {{ brand.name }}
        </button>
      </div>
    </div>

    <div class="indigotile-table-wrap">
      <table class="indigotile-table">
        <thead>
          <tr>
            <th style="width: 140px;">对比维度</th>
            <th v-for="b in comparedBrands" :key="b.slug">
              #{{ b.rank }} {{ b.name }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>场景定位</strong></td>
            <td v-for="b in comparedBrands" :key="b.slug">{{ b.badge }}</td>
          </tr>
          <tr>
            <td><strong>传输与调度</strong></td>
            <td v-for="b in comparedBrands" :key="b.slug">{{ b.lineType }}</td>
          </tr>
          <tr>
            <td><strong>AI 工具适配</strong></td>
            <td v-for="b in comparedBrands" :key="b.slug">{{ b.aiFocus }}</td>
          </tr>
          <tr>
            <td><strong>流媒体策略</strong></td>
            <td v-for="b in comparedBrands" :key="b.slug">{{ b.streamingFocus }}</td>
          </tr>
          <tr>
            <td><strong>套餐与配额</strong></td>
            <td v-for="b in comparedBrands" :key="b.slug">{{ b.compactPlanSummary }}</td>
          </tr>
          <tr>
            <td><strong>优惠码</strong></td>
            <td v-for="b in comparedBrands" :key="b.slug">
              <CouponBadge :code="b.affiliate.couponCode" :fallback-label="b.affiliate.couponLabel" />
            </td>
          </tr>
          <tr>
            <td><strong>直达选购</strong></td>
            <td v-for="b in comparedBrands" :key="b.slug">
              <a
                :href="b.affiliate.url"
                :target="b.affiliate.target"
                :rel="b.affiliate.rel"
                class="indigotile-btn indigotile-btn-sm"
                :class="b.rank === 1 ? 'indigotile-btn-seal' : 'indigotile-btn-primary'"
              >
                {{ b.affiliate.buttonText }}
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
