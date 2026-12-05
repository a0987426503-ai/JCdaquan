<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { useData, useRoute } from 'vitepress';

const { page } = useData();
const route = useRoute();
const activeSlug = ref('');
const mobileTocOpen = ref(true);

interface TocEntry {
  level: number;
  title: string;
  slug: string;
}

const headers = computed<TocEntry[]>(() => {
  const raw = page.value.headers || [];
  const flat: TocEntry[] = [];
  for (const h of raw) {
    flat.push({ level: h.level, title: h.title, slug: h.slug });
    if (Array.isArray(h.children)) {
      for (const c of h.children) {
        flat.push({ level: c.level, title: c.title, slug: c.slug });
      }
    }
  }
  return flat.filter((item) => item.level >= 2 && item.level <= 3);
});

let observer: IntersectionObserver | null = null;

function bindScrollSpy() {
  if (observer) {
    observer.disconnect();
    observer = null;
  }
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
  const targets = headers.value
    .map((h) => document.getElementById(h.slug))
    .filter((el): el is HTMLElement => Boolean(el));
  if (targets.length === 0) return;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          activeSlug.value = entry.target.id;
          break;
        }
      }
    },
    { rootMargin: '-90px 0px -65% 0px', threshold: 0.01 }
  );

  targets.forEach((el) => observer?.observe(el));
}

onMounted(() => {
  bindScrollSpy();
});

watch(
  () => route.path,
  () => {
    window.setTimeout(bindScrollSpy, 120);
  }
);

onUnmounted(() => {
  observer?.disconnect();
});
</script>

<template>
  <aside v-if="headers.length > 0" class="indigotile-toc-aside" aria-label="文章章节目录">
    <button
      type="button"
      class="indigotile-btn indigotile-btn-outline indigotile-btn-sm indigotile-toc-mobile-btn"
      @click="mobileTocOpen = !mobileTocOpen"
    >
      {{ mobileTocOpen ? '收起目录' : '展开目录' }}
    </button>
    <div v-show="mobileTocOpen">
      <div class="indigotile-toc-title">本页章节目录</div>
      <ul class="indigotile-toc-list">
        <li v-for="item in headers" :key="item.slug" class="indigotile-toc-item">
          <a
            class="indigotile-toc-link"
            :class="[
              item.level === 3 ? 'is-level-3' : '',
              activeSlug === item.slug ? 'is-active' : '',
            ]"
            :href="`#${item.slug}`"
          >
            {{ item.title }}
          </a>
        </li>
      </ul>
    </div>
  </aside>
</template>
