<script setup lang="ts">
import { ref } from 'vue';

interface TopoNode {
  id: string;
  label: string;
  sub: string;
  detail: string;
}

const nodes: TopoNode[] = [
  {
    id: 'client',
    label: '本地客户端分流',
    sub: 'Clash / 小火箭 / sing-box',
    detail: '负责域名与 GeoIP 规则拆包：国内直连、AI 固定走美/新/日低风控节点、流媒体走解锁分组。',
  },
  {
    id: 'entry',
    label: '国内 BGP 入口',
    sub: '电信 / 联通 / 移动多线接入',
    detail: '先通过国内多线 BGP 就近握手，屏蔽跨网绕路，降低首跳丢包与 TLS 握手超时概率。',
  },
  {
    id: 'transit',
    label: 'IEPL / IPLC 跨境专线',
    sub: '内网加密点对点传输',
    detail: '晚高峰 20:00—23:00 避开公网国际出口拥塞段，保障长连接与代码补全会话不中断。',
  },
  {
    id: 'exit',
    label: '目标区落地出口',
    sub: '低风控 / 流媒体解锁 IP',
    detail: '决定 ChatGPT/Claude 是否触发人机验证，以及 Netflix/Disney+/TikTok 地区识别结果。',
  },
];

const selectedId = ref<string>('transit');
</script>

<template>
  <div class="indigotile-svg-box" data-indigotile-svg-topo>
    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; margin-bottom: 10px;">
      <strong>跨境工作流与 AI/流媒体传输链路拓扑示意</strong>
      <span class="indigotile-tag indigotile-tag-indigo">点击下方节点查看传输职责</span>
    </div>

    <svg
      viewBox="0 0 880 156"
      width="100%"
      role="img"
      aria-label="本地客户端、国内BGP入口、跨境专线、目标区落地出口四段式传输拓扑"
      style="display: block; max-width: 100%; height: auto;"
    >
      <defs>
        <marker id="indigotile-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#233d63" />
        </marker>
      </defs>

      <!-- Connecting Animated Paths -->
      <line x1="196" y1="68" x2="246" y2="68" stroke="#c4bca9" stroke-width="2.5" />
      <line x1="196" y1="68" x2="246" y2="68" stroke="#233d63" stroke-width="2.5" class="indigotile-flow-path" marker-end="url(#indigotile-arrow)" />

      <line x1="416" y1="68" x2="466" y2="68" stroke="#c4bca9" stroke-width="2.5" />
      <line x1="416" y1="68" x2="466" y2="68" stroke="#9e3b2b" stroke-width="2.5" class="indigotile-flow-path" marker-end="url(#indigotile-arrow)" />

      <line x1="636" y1="68" x2="686" y2="68" stroke="#c4bca9" stroke-width="2.5" />
      <line x1="636" y1="68" x2="686" y2="68" stroke="#20664a" stroke-width="2.5" class="indigotile-flow-path" marker-end="url(#indigotile-arrow)" />

      <!-- Node 1 -->
      <g style="cursor: pointer;" @click="selectedId = 'client'">
        <rect x="16" y="24" width="180" height="88" rx="10" :fill="selectedId === 'client' ? '#e9eff7' : '#fdfcf8'" :stroke="selectedId === 'client' ? '#233d63' : '#c4bca9'" stroke-width="1.8" />
        <text x="106" y="56" text-anchor="middle" font-size="14" font-weight="700" fill="#1a2230">1. 本地客户端分流</text>
        <text x="106" y="80" text-anchor="middle" font-size="11.5" fill="#566376">Clash / 小火箭 / sing-box</text>
        <text x="106" y="99" text-anchor="middle" font-size="11" fill="#233d63">规则拆包与直连放行</text>
      </g>

      <!-- Node 2 -->
      <g style="cursor: pointer;" @click="selectedId = 'entry'">
        <rect x="246" y="24" width="170" height="88" rx="10" :fill="selectedId === 'entry' ? '#e9eff7' : '#fdfcf8'" :stroke="selectedId === 'entry' ? '#233d63' : '#c4bca9'" stroke-width="1.8" />
        <text x="331" y="56" text-anchor="middle" font-size="14" font-weight="700" fill="#1a2230">2. 国内 BGP 入口</text>
        <text x="331" y="80" text-anchor="middle" font-size="11.5" fill="#566376">三网就近接入调度</text>
        <text x="331" y="99" text-anchor="middle" font-size="11" fill="#233d63">降低跨网首跳损耗</text>
      </g>

      <!-- Node 3 -->
      <g style="cursor: pointer;" @click="selectedId = 'transit'">
        <rect x="466" y="24" width="170" height="88" rx="10" :fill="selectedId === 'transit' ? '#faeae7' : '#fdfcf8'" :stroke="selectedId === 'transit' ? '#9e3b2b' : '#c4bca9'" stroke-width="1.8" />
        <text x="551" y="56" text-anchor="middle" font-size="14" font-weight="700" fill="#1a2230">3. IEPL / IPLC 专线</text>
        <text x="551" y="80" text-anchor="middle" font-size="11.5" fill="#566376">内网加密点对点通道</text>
        <text x="551" y="99" text-anchor="middle" font-size="11" fill="#9e3b2b">晚高峰抗公网拥塞核心</text>
      </g>

      <!-- Node 4 -->
      <g style="cursor: pointer;" @click="selectedId = 'exit'">
        <rect x="686" y="24" width="178" height="88" rx="10" :fill="selectedId === 'exit' ? '#e6f4ee' : '#fdfcf8'" :stroke="selectedId === 'exit' ? '#20664a' : '#c4bca9'" stroke-width="1.8" />
        <text x="775" y="56" text-anchor="middle" font-size="14" font-weight="700" fill="#1a2230">4. 目标区落地出口</text>
        <text x="775" y="80" text-anchor="middle" font-size="11.5" fill="#566376">AI 低风控 / 流媒体解锁</text>
        <text x="775" y="99" text-anchor="middle" font-size="11" fill="#20664a">美 / 日 / 新 / 港区域路由</text>
      </g>

      <text x="440" y="142" text-anchor="middle" font-size="11.5" fill="#566376">
        提示：四段链路中任一环节波动都会影响 AI 会话连续性；优先通过月付实测第 2 与第 3 段的本地适配度。
      </text>
    </svg>

    <!-- All node details stay directly in DOM for static HTML readability -->
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; margin-top: 12px;">
      <button
        v-for="item in nodes"
        :key="item.id"
        type="button"
        style="text-align: left; padding: 10px 12px; border-radius: 8px; cursor: pointer; font-family: inherit;"
        :style="{
          border: selectedId === item.id ? '1.5px solid #233d63' : '1px solid #dcd6c8',
          background: selectedId === item.id ? '#e9eff7' : '#f2efe7',
        }"
        @click="selectedId = item.id"
      >
        <div style="font-weight: 700; font-size: 0.86rem; color: #1a2230; margin-bottom: 3px;">
          {{ item.label }}
        </div>
        <div style="font-size: 0.8rem; color: #566376; line-height: 1.45;">
          {{ item.detail }}
        </div>
      </button>
    </div>
  </div>
</template>
