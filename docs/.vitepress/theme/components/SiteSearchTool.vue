<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { getAllSearchableItems, type ContentIndexItem, type SearchCategory } from '../../../data/catalog';

const query = ref('');
const activeCategory = ref<SearchCategory>('all');
const allItems = getAllSearchableItems();
const pagefindHits = ref<ContentIndexItem[] | null>(null);
const usingPagefind = ref(false);

const categoryTabs: { key: SearchCategory; label: string }[] = [
  { key: 'all', label: '全部条目' },
  { key: 'brand', label: '品牌档案' },
  { key: 'pricing', label: '套餐资费' },
  { key: 'client', label: '客户端教程' },
  { key: 'protocol', label: '线路与避坑' },
];

async function runSearch(rawQuery: string) {
  const q = rawQuery.trim();
  if (!q) {
    pagefindHits.value = null;
    usingPagefind.value = false;
    return;
  }

  // Try Pagefind when served over http/https; gracefully fall back to static catalog on file://
  if (typeof window !== 'undefined' && window.location.protocol !== 'file:') {
    try {
      const pfPath = '/pagefind/pagefind.js';
      const pf = await import(/* @vite-ignore */ pfPath);
      if (pf && typeof pf.search === 'function') {
        const res = await pf.search(q);
        const top = await Promise.all(res.results.slice(0, 18).map((r: { data: () => Promise<any> }) => r.data()));
        const mapped: ContentIndexItem[] = top.map((d: any) => {
          const url = String(d.url || '/');
          const matchedCatalog = allItems.find((item) => item.href === url || url.endsWith(item.href));
          return (
            matchedCatalog || {
              title: d.meta?.title || url,
              href: url,
              category: url.includes('/client-handbook/')
                ? 'client'
                : url.includes('/brand-scrolls/')
                  ? 'brand'
                  : url.includes('/indigo-catalog/') || url.includes('/cost-estimator/')
                    ? 'pricing'
                    : 'protocol',
              categoryLabel: '站内命中',
              templateType: '全文检索',
              summary: String(d.excerpt || '').replace(/<[^>]+>/g, ''),
              keywords: [],
              updatedAt: '2026-12-05',
            }
          );
        });
        pagefindHits.value = mapped;
        usingPagefind.value = true;
        return;
      }
    } catch {
      // Fallback to built-in catalog search below
    }
  }

  pagefindHits.value = null;
  usingPagefind.value = false;
}

const displayedItems = computed<ContentIndexItem[]>(() => {
  const q = query.value.trim().toLowerCase();
  const baseList =
    pagefindHits.value !== null
      ? pagefindHits.value
      : allItems.filter((item) => {
          if (!q) return true;
          const hay = `${item.title} ${item.summary} ${item.keywords.join(' ')} ${item.categoryLabel}`.toLowerCase();
          return hay.includes(q);
        });

  if (activeCategory.value === 'all') return baseList;
  return baseList.filter((item) => item.category === activeCategory.value);
});

onMounted(() => {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams(window.location.search);
  const initialQ = params.get('q');
  const initialCat = params.get('cat') as SearchCategory | null;
  if (initialQ) {
    query.value = initialQ;
    runSearch(initialQ);
  }
  if (initialCat && categoryTabs.some((t) => t.key === initialCat)) {
    activeCategory.value = initialCat;
  }
});

function onSubmit() {
  runSearch(query.value);
}
</script>

<template>
  <div data-indigotile-search-tool>
    <div class="indigotile-panel">
      <form class="indigotile-search-bar" style="margin-top: 0;" @submit.prevent="onSubmit">
        <input
          v-model="query"
          type="search"
          class="indigotile-input"
          placeholder="输入关键词：如 环球梯、HQ66、ChatGPT、Clash、小火箭、IEPL、按量包..."
          aria-label="搜索全站内容"
          @input="runSearch(query)"
        />
        <button type="submit" class="indigotile-btn indigotile-btn-primary">
          检索档案
        </button>
      </form>

      <div class="indigotile-filter-row" style="margin-top: 14px; margin-bottom: 0;" role="tablist" aria-label="按栏目过滤搜索结果">
        <button
          v-for="tab in categoryTabs"
          :key="tab.key"
          type="button"
          role="tab"
          :aria-selected="activeCategory === tab.key"
          class="indigotile-pill-btn"
          :class="{ 'is-active': activeCategory === tab.key }"
          @click="activeCategory = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <div class="indigotile-panel">
      <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 12px;">
        <strong>检索结果：共 {{ displayedItems.length }} 条匹配档案</strong>
        <span class="indigotile-tag indigotile-tag-indigo">
          {{ usingPagefind ? 'Pagefind 全文索引已激活' : '静态目录即时匹配模式' }}
        </span>
      </div>

      <div v-if="displayedItems.length > 0" style="display: grid; gap: 12px;">
        <article v-for="item in displayedItems" :key="item.href" class="indigotile-card">
          <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 6px;">
            <span class="indigotile-tag indigotile-tag-indigo">{{ item.categoryLabel }}</span>
            <span class="indigotile-tag indigotile-tag-amber">{{ item.templateType }}</span>
          </div>
          <h3 style="margin: 0 0 6px;">
            <a :href="item.href">{{ item.title }}</a>
          </h3>
          <p style="margin: 0; font-size: 0.89rem; color: #566376;">{{ item.summary }}</p>
        </article>
      </div>

      <div v-else class="indigotile-risk-callout">
        <p style="margin-bottom: 8px;">
          <strong>未找到与“{{ query }}”直接匹配的条目。</strong>你可以尝试切换分类为“全部条目”，或点选以下高频索引：
        </p>
        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
          <button type="button" class="indigotile-pill-btn" @click="query = '环球梯'; runSearch('环球梯')">环球梯</button>
          <button type="button" class="indigotile-pill-btn" @click="query = 'ChatGPT'; runSearch('ChatGPT')">ChatGPT</button>
          <button type="button" class="indigotile-pill-btn" @click="query = 'Clash'; runSearch('Clash')">Clash</button>
          <button type="button" class="indigotile-pill-btn" @click="query = '小火箭'; runSearch('小火箭')">小火箭</button>
          <button type="button" class="indigotile-pill-btn" @click="query = '专线'; runSearch('专线')">IEPL 专线</button>
        </div>
      </div>
    </div>
  </div>
</template>
