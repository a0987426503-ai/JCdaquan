---
title: 跨境传输线路、协议架构与性能观测知识库
description: 从专线与中转路径差异、加密传输协议机制、原生/住宅 IP 属性到晚高峰丢包观测方法论，建立抗营销噪音的技术判断力。
template: category-hub
updatedAt: 2026-12-05
answerFirst: 本知识库将机场选型中最常被模糊营销的四大底层概念——专线 vs 中转 vs 直连、VLESS/Trojan/Shadowsocks/Hysteria 2 协议栈、原生 IP vs 住宅 IP、以及晚高峰 20:00—23:00 性能观测法——拆解为清晰的实体定义与适用边界。
---

# 跨境传输线路、协议架构与性能观测知识库

许多服务商详情页充斥着“全专线”“原生住宅”“百万兆极速”等模糊词藻。理解底层协议与路由的物理约束，是避免高价买错或低价踩坑的核心护城河。

<NetworkTopologySvg />

## 词典与技术报告入口

<div class="indigotile-card-grid">
  <a href="/protocol-lexicon/iepl-iplc-bgp-transit.html" class="indigotile-card">
    <div class="indigotile-card-title">IEPL、IPLC 专线与 BGP 中转、直连区别</div>
    <p class="indigotile-card-desc">厘清公网出海、国内多线接入与内网专线在晚高峰下的物理差异。</p>
  </a>
  <a href="/protocol-lexicon/protocols-vless-trojan-hy2.html" class="indigotile-card">
    <div class="indigotile-card-title">VLESS / Trojan / Shadowsocks / Hysteria 2</div>
    <p class="indigotile-card-desc">主流加密协议握手开销、UDP 抗丢包表现与客户端内核依赖。</p>
  </a>
  <a href="/protocol-lexicon/native-vs-residential-ip.html" class="indigotile-card">
    <div class="indigotile-card-title">原生 IP 与住宅 IP 区别（AI 与流媒体）</div>
    <p class="indigotile-card-desc">拆解机房广播段、机房原生段与家庭 ISP IP 的风控识别逻辑。</p>
  </a>
  <a href="/protocol-lexicon/evening-peak-observation.html" class="indigotile-card">
    <div class="indigotile-card-title">20:00—23:00 晚高峰卡顿与丢包观测报告</div>
    <p class="indigotile-card-desc">可复现的本地 TCP 握手、SSE 持续连接与 DNS 排障实验口径。</p>
  </a>
</div>
