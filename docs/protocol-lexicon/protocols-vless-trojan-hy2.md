---
title: VLESS、Trojan、Shadowsocks 与 Hysteria 2 协议区别与抗干扰特性
description: 系统对比当前主流代理协议 Shadowsocks、Trojan、VLESS（含 Reality）与 Hysteria 2 的加密机制、QUIC 拥塞特征及客户端兼容边界。
template: protocol-lexicon
updatedAt: 2026-12-05
answerFirst: 在 BGP 中转或专线环境下，成熟的 Shadowsocks（AEAD）与 Trojan 在桌面及移动设备上极其省电且稳定性久经考验；而在存在轻微丢包的直连或复杂无线网络（如地铁高铁、海外酒店 Wi-Fi）中，基于 QUIC 的 Hysteria 2 拥有显著的弱网拉速优势，VLESS Reality 则在无自有域名伪装传输场景下具备极强的抗特征探测能力。
faqs:
  - q: 为什么有些机场的某些节点在老版本软件里完全显示不出来？
    a: 因为部分新节点采用了 Hysteria 2 或 VLESS Reality 协议，停更的旧版 Clash for Windows 或老旧 v2rayN 核心不认识这些新协议字段，必须升级至 Mihomo（Clash Meta）、sing-box、Hiddify 或新版小火箭才能正常解析。
  - q: 日常办公用 Trojan 还是 Hysteria 2 更好？
    a: 在稳健专线/中转下两者都能跑满带宽，但 Trojan 基于标准 TLS/TCP，公司防火墙与公共 Wi-Fi 对 UDP 限速时兼容性更好；若你处于经常丢包的弱网环境看视频，Hysteria 2 的激进拥塞控制能带来明显提升。
related:
  - title: sing-box、Hiddify 与 Karing 客户端怎么用？
    href: /client-handbook/singbox-hiddify-karing.html
    note: 通吃全部新旧协议的新一代客户端
  - title: Clash Verge Rev 与 Clash Meta 内核配置指南
    href: /client-handbook/clash-verge-meta.html
    note: 确保桌面端切换为 Mihomo 内核
---

# VLESS、Trojan、Shadowsocks 与 Hysteria 2 协议区别与抗干扰特性

**实体归属**：加密传输协议层 · **关联内核**：`Mihomo`、`Xray-core`、`sing-box`

当你在客户端节点列表里看到 `SS`、`Trojan`、`VLESS`、`Hy2` 等后缀时，它们代表节点服务器与本地客户端之间采取的**握手伪装与加密封装协议**。

## 一、四大主流协议机制对比

| 协议名称 | 底层传输 | 核心特征与长处 | 适用环境与客户端依赖 |
| :--- | :--- | :--- | :--- |
| **Shadowsocks (AEAD / 2022)** | TCP / UDP | 极轻量化、加解密 CPU 消耗极低，对手机电池最友好 | **全客户端通吃**，极度适合跑在已经由专线/BGP 兜底的加密通道内 |
| **Trojan** | TLS over TCP | 流量特征高度拟态为标准 HTTPS 网页浏览，穿透企业或酒店防火墙能力强 | 主流客户端（Clash / 小火箭 / 圈 X / v2rayN）全面支持 |
| **VLESS (Reality)** | TCP / XTLS | 去掉冗余加密开销，借助 Reality 直接复用真实高信誉外部站点证书指纹，抗主动探测 | 需 **Xray-core / Mihomo / sing-box / 新版小火箭** |
| **Hysteria 2** | QUIC (UDP) | 针对高丢包、高延迟网络设计的定制拥塞控制算法，弱网下视频拉流极快 | 需 **Mihomo / sing-box / Hiddify / 新版小火箭**；部分限制 UDP QoS 的校园网慎用 |

## 二、为什么很多专线机场主力仍保留 Shadowsocks 或 Trojan？

很多新手误以为协议名字越新就一定越快，实际上**传输路径的质量（专线/中转 vs 劣质直连）权重远大于协议本身**：
- 在内网 IEPL/IPLC 专线环境下，国内入口和境外出口之间早已隔离于公网干扰之外，此时协议层更看重 **“极低延迟开销 + 极高跨设备兼容性 + 移动端省电”**。因此 Shadowsocks AEAD 与 Trojan 依然是环球梯、大佬云等全平台兼容服务的基石。
- 而当遇到移动网络信号不稳或跨国公网轻微丢包时，Hysteria 2 或 VLESS Reality 节点的抗干扰与弱网吞吐优势便会凸显出来。

## 三、选型实操建议

无论机场背后主要部署哪种协议，只要你的本地工具升级为 **Clash Verge Rev（Mihomo）**、**sing-box / Hiddify / Karing** 或新版 **Shadowrocket**，即可实现“来者不拒”的全协议无缝切换。
