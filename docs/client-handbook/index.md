---
title: 第三方代理客户端百科：Windows、macOS、iOS 与 Android 选型手册
description: 覆盖桌面端、移动端与软路由的主流第三方科学上网软件推荐、内核对比及订阅排障入口索引。
template: category-hub
updatedAt: 2026-12-05
answerFirst: 2026 年主流机场订阅普遍同时支持 Mihomo（Clash Meta）、sing-box 与 Xray 内核。桌面端首选 Clash Verge Rev 或 FlClash，Windows 极客可选 v2rayN，iPhone/iPad 优先 Shadowrocket（小火箭）或 Stash/Surge，Android 推荐 v2rayNG、Hiddify 或 Karing。
faqs:
  - q: 机场官网提供的“专用一键客户端”和开源第三方客户端哪个更好？
    a: 开源第三方客户端（如 Clash Verge Rev、v2rayN、Shadowrocket、Hiddify）支持多订阅聚合切换与细粒度分流规则，能让你轻松组合“主用机场 + 备用按量包”，不把鸡蛋放进一个篮子里。
---

# 第三方代理客户端百科：Windows、macOS、iOS 与 Android 选型手册

挑好梯子订阅后，客户端承担了**订阅解析、内核加密握手、规则分流与本地 DNS 解析**四大职责。选对软件可以减少一半以上的“能连上但打不开 AI / 刷视频耗光流量”问题。

## 全平台客户端百科索引

<div class="indigotile-card-grid">
  <a href="/client-handbook/clash-verge-meta.html" class="indigotile-card">
    <div class="indigotile-card-title">Clash Verge Rev / Clash Meta</div>
    <p class="indigotile-card-desc">Windows/macOS 桌面主力，TUN 虚拟网卡模式接管命令行与 IDE。</p>
  </a>
  <a href="/client-handbook/clash-import-troubleshooting.html" class="indigotile-card">
    <div class="indigotile-card-title">Clash 订阅导入失败排障</div>
    <p class="indigotile-card-desc">6 步定位网络超时、TLS 校验、旧内核 YAML 字段不兼容问题。</p>
  </a>
  <a href="/client-handbook/shadowrocket-ios.html" class="indigotile-card">
    <div class="indigotile-card-title">Shadowrocket（小火箭 iOS）</div>
    <p class="indigotile-card-desc">iPhone/iPad 轻量装机标配，按需连接与 AI/TikTok 独立规则。</p>
  </a>
  <a href="/client-handbook/shadowrocket-update-fix.html" class="indigotile-card">
    <div class="indigotile-card-title">小火箭订阅更新失败修复</div>
    <p class="indigotile-card-desc">处理更新转圈、开启了断网节点拉取订阅及域名污染问题。</p>
  </a>
  <a href="/client-handbook/quantumultx-surge-stash.html" class="indigotile-card">
    <div class="indigotile-card-title">Quantumult X / Surge / Stash</div>
    <p class="indigotile-card-desc">苹果多设备高阶玩家：脚本重写、策略组同步与精细流量日志。</p>
  </a>
  <a href="/client-handbook/v2rayn-v2rayng.html" class="indigotile-card">
    <div class="indigotile-card-title">v2rayN 与 v2rayNG</div>
    <p class="indigotile-card-desc">Windows 与 Android 经典双内核支持，附系统时间偏差排障。</p>
  </a>
  <a href="/client-handbook/singbox-hiddify-karing.html" class="indigotile-card">
    <div class="indigotile-card-title">sing-box / Hiddify / Karing</div>
    <p class="indigotile-card-desc">新一代跨平台统一内核，原生适配 VLESS Reality 与 Hysteria 2。</p>
  </a>
  <a href="/client-handbook/openclash-flclash.html" class="indigotile-card">
    <div class="indigotile-card-title">FlClash 与 OpenClash 选型</div>
    <p class="indigotile-card-desc">跨端桌面新秀 FlClash 与 OpenWrt 软路由 OpenClash 分流实践。</p>
  </a>
</div>
