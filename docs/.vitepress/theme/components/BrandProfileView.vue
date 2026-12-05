<script setup lang="ts">
import { computed } from 'vue';
import { getBrandBySlug } from '../../../data/brands';
import CouponBadge from './CouponBadge.vue';

const props = defineProps<{
  slug: string;
}>();

const brand = computed(() => getBrandBySlug(props.slug));
</script>

<template>
  <div v-if="brand" data-indigotile-brand-profile>
    <section
      class="indigotile-panel indigotile-glow-surface"
      style="border-top: 4px solid var(--indigotile-indigo); margin-top: 8px;"
    >
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 14px;">
        <div>
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px;">
            <span class="indigotile-tag indigotile-tag-seal">榜单顺位 #{{ brand.rank }}</span>
            <span class="indigotile-tag indigotile-tag-indigo">{{ brand.badge }}</span>
            <span class="indigotile-tag indigotile-tag-jade">{{ brand.lineType }}</span>
          </div>
          <p style="margin: 0; font-size: 0.95rem;">{{ brand.workflowSummary }}</p>
        </div>

        <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 10px;">
          <CouponBadge :code="brand.affiliate.couponCode" :fallback-label="brand.affiliate.couponLabel" />
          <a
            :href="brand.affiliate.url"
            :target="brand.affiliate.target"
            :rel="brand.affiliate.rel"
            class="indigotile-btn"
            :class="brand.rank === 1 ? 'indigotile-btn-seal' : 'indigotile-btn-primary'"
          >
            {{ brand.affiliate.buttonText }}
          </a>
        </div>
      </div>
    </section>

    <h2>核心参数与场景适配</h2>
    <div class="indigotile-table-wrap">
      <table class="indigotile-table">
        <tbody>
          <tr>
            <th style="width: 170px;">传输定位</th>
            <td>{{ brand.lineType }}</td>
          </tr>
          <tr>
            <th>协议与客户端支持</th>
            <td>{{ brand.protocols.join('、') }}</td>
          </tr>
          <tr>
            <th>AI 工具场景适配</th>
            <td>{{ brand.aiFocus }}</td>
          </tr>
          <tr>
            <th>国际流媒体策略</th>
            <td>{{ brand.streamingFocus }}</td>
          </tr>
          <tr>
            <th>优惠入口</th>
            <td>
              <CouponBadge :code="brand.affiliate.couponCode" :fallback-label="brand.affiliate.couponLabel" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>套餐档位与配额明细</h2>
    <div v-if="brand.plans.length > 0" class="indigotile-table-wrap">
      <table class="indigotile-table">
        <thead>
          <tr>
            <th>套餐名称</th>
            <th>标示价格</th>
            <th>计费周期</th>
            <th>流量配额</th>
            <th>场景说明</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="plan in brand.plans" :key="plan.name">
            <td style="font-weight: 700;">{{ plan.name }}</td>
            <td class="indigotile-mono" style="color: #9e3b2b; font-weight: 700;">{{ plan.priceText }}</td>
            <td>{{ plan.cycle === 'monthly' ? '月付' : plan.cycle === 'annual' ? '年付' : '按量不限时' }}</td>
            <td>{{ plan.quotaText }}</td>
            <td>{{ plan.note }}</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else class="indigotile-answer-first">
      <strong>档位说明：</strong>{{ brand.name }}提供多梯度月付/年付可选，具体套餐档位、节点倍率与实时结算价以服务商注册页面展示为准。建议初次注册先选择最短月付周期实测晚高峰 20:00—23:00 稳健度。
    </div>

    <h2>结构优势与选型注意边界</h2>
    <ul>
      <li v-for="p in brand.pros" :key="p"><strong>优势参考：</strong>{{ p }}</li>
      <li v-for="c in brand.caveats" :key="c"><strong>实测边界：</strong>{{ c }}</li>
    </ul>

    <p style="margin-top: 14px;">
      <a
        :href="brand.affiliate.url"
        :target="brand.affiliate.target"
        :rel="brand.affiliate.rel"
        class="indigotile-btn"
        :class="brand.rank === 1 ? 'indigotile-btn-seal' : 'indigotile-btn-primary'"
      >
        {{ brand.affiliate.buttonText }}
      </a>
      <a
        v-if="brand.reviewPath"
        :href="brand.reviewPath"
        class="indigotile-btn indigotile-btn-outline"
        style="margin-left: 10px;"
      >
        阅读万字级深度评测
      </a>
    </p>
  </div>
</template>
