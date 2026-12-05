<script setup lang="ts">
import { ref } from 'vue';

defineProps<{
  title: string;
}>();

// Default OPEN in static HTML & initial render so content is 100% readable without JS
const collapsed = ref(false);
</script>

<template>
  <section class="indigotile-fold" :class="{ 'is-collapsed': collapsed }" data-indigotile-fold>
    <div class="indigotile-fold-head">
      <span>{{ title }}</span>
      <button
        type="button"
        class="indigotile-fold-toggle"
        :aria-expanded="!collapsed"
        @click="collapsed = !collapsed"
      >
        {{ collapsed ? '展开全文' : '收起细节' }}
      </button>
    </div>
    <div class="indigotile-fold-body">
      <slot />
    </div>
  </section>
</template>
