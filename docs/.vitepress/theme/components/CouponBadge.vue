<script setup lang="ts">
import { ref } from 'vue';
import { copyTextWithFallback } from '../composables/useEnhance';

const props = defineProps<{
  code: string | null;
  fallbackLabel?: string;
}>();

const copied = ref(false);
let timer: number | undefined;

async function handleCopy() {
  if (!props.code) return;
  const ok = await copyTextWithFallback(props.code);
  if (ok) {
    copied.value = true;
    if (timer) window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      copied.value = false;
    }, 2000);
  }
}
</script>

<template>
  <button
    v-if="code"
    type="button"
    class="indigotile-coupon-btn"
    :class="{ 'is-copied': copied }"
    :data-copy-code="code"
    :title="`点击复制优惠码 ${code}`"
    @click="handleCopy"
  >
    <span>{{ copied ? '已复制 ✓' : code }}</span>
  </button>
  <span v-else class="indigotile-tag indigotile-tag-indigo">
    {{ fallbackLabel || '直达注册' }}
  </span>
</template>
