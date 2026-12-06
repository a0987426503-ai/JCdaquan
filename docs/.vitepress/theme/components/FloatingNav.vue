<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';
import { useRoute } from 'vitepress';
import { NAV_ITEMS, SITE_CONFIG } from '../../../data/site';

const route = useRoute();
const openDropdown = ref<string | null>(null);
const mobileOpen = ref(false);

function toggleDropdown(label: string) {
  openDropdown.value = openDropdown.value === label ? null : label;
}

function closeAll() {
  openDropdown.value = null;
  mobileOpen.value = false;
}

function isItemActive(href: string, children?: readonly { href: string }[]): boolean {
  const path = route.path;
  if (path === href) return true;
  if (href !== '/' && path.startsWith(href)) return true;
  if (children?.some((c) => path === c.href)) return true;
  return false;
}

function onDocClick(ev: MouseEvent) {
  const target = ev.target as HTMLElement | null;
  if (!target?.closest('.indigotile-nav-island')) {
    openDropdown.value = null;
  }
}

function onKeyDown(ev: KeyboardEvent) {
  if (ev.key === 'Escape') {
    closeAll();
  }
}

watch(
  () => route.path,
  () => {
    closeAll();
  }
);

onMounted(() => {
  document.addEventListener('click', onDocClick);
  document.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
  document.removeEventListener('click', onDocClick);
  document.removeEventListener('keydown', onKeyDown);
});
</script>

<template>
  <header class="indigotile-header-wrap">
    <div class="indigotile-header-inner">
      <a class="indigotile-brand-mark" href="/" @click="closeAll">
        <span class="indigotile-seal-dot" aria-hidden="true">机</span>
        <span>{{ SITE_CONFIG.brand }}</span>
      </a>

      <nav class="indigotile-nav-island" aria-label="主导航">
        <ul class="indigotile-nav-list">
          <li
            v-for="item in NAV_ITEMS"
            :key="item.label"
            class="indigotile-nav-item"
            :class="{ 'is-open': openDropdown === item.label }"
          >
            <template v-if="'children' in item && item.children">
              <button
                type="button"
                class="indigotile-nav-trigger"
                :class="{ 'is-active': isItemActive(item.href, item.children) }"
                :aria-expanded="openDropdown === item.label"
                @click.stop="toggleDropdown(item.label)"
              >
                <span>{{ item.label }}</span>
                <span class="indigotile-caret" aria-hidden="true">∨</span>
              </button>
              <div class="indigotile-dropdown" role="menu">
                <a
                  v-for="child in item.children"
                  :key="child.href"
                  class="indigotile-dropdown-link"
                  :href="child.href"
                  role="menuitem"
                  @click="closeAll"
                >
                  {{ child.label }}
                </a>
              </div>
            </template>
            <template v-else>
              <a
                class="indigotile-nav-link"
                :class="{ 'is-active': isItemActive(item.href) }"
                :href="item.href"
                @click="closeAll"
              >
                {{ item.label }}
              </a>
            </template>
          </li>
        </ul>

        <button
          type="button"
          class="indigotile-mobile-toggle"
          :aria-expanded="mobileOpen"
          aria-label="展开或收起菜单"
          @click="mobileOpen = !mobileOpen"
        >
          <span>{{ mobileOpen ? '收起' : '菜单' }}</span>
          <span aria-hidden="true">{{ mobileOpen ? '✕' : '☰' }}</span>
        </button>
      </nav>
    </div>

    <div
      class="indigotile-mobile-drawer"
      :class="{ 'is-open': mobileOpen }"
      aria-hidden="!mobileOpen"
    >
      <div class="indigotile-drawer-backdrop" @click="mobileOpen = false" />
      <div class="indigotile-drawer-panel" role="dialog" aria-label="移动端导航">
        <div class="indigotile-drawer-head">
          <strong>{{ SITE_CONFIG.brand }} · 导航目录</strong>
          <button
            type="button"
            class="indigotile-btn indigotile-btn-outline indigotile-btn-sm"
            @click="mobileOpen = false"
          >
            关闭
          </button>
        </div>

        <div v-for="item in NAV_ITEMS" :key="item.label" class="indigotile-drawer-group">
          <template v-if="'children' in item && item.children">
            <div class="indigotile-drawer-group-title">{{ item.label }}</div>
            <a
              v-for="child in item.children"
              :key="child.href"
              class="indigotile-drawer-link"
              :href="child.href"
              @click="closeAll"
            >
              {{ child.label }}
            </a>
          </template>
          <template v-else>
            <a class="indigotile-drawer-link" :href="item.href" @click="closeAll">
              <strong>{{ item.label }}</strong>
            </a>
          </template>
        </div>
      </div>
    </div>
  </header>
</template>
