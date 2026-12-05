---
title: Shadowrocket（小火箭）iOS 选型与配置指南：AI 分流与流媒体规则设置
description: 面向 iPhone 与 iPad 用户的 Shadowrocket（小火箭）机场订阅推荐、场景模式、AI 区域锁定与省电防漏设置实战。
template: client-guide
updatedAt: 2026-12-05
answerFirst: 在 iOS 移动端选择 Shadowrocket 机场推荐方案时，需重点关注订阅对小火箭通用格式的原生支持以及是否带有清晰的港台日新美区域节点分组。配置小火箭时务必选择“配置（Config）”模式而非“全局代理”，并利用内置或自定义分流规则将 ChatGPT、Claude 与 TikTok 锁定在固定地区。
faqs:
  - q: Shadowrocket 机场推荐和普通 Clash 机场有区别吗？
    a: 底层节点完全相同，但主流品牌（如环球梯、大佬云、榴莲云、云界线等）都会同时输出标准 Base64 / SIP008 / Shadowrocket 专用订阅接口，直接扫描二维码或点击“一键导入小火箭”即可自动识别所有节点与剩余流量提示。
  - q: 手机一直挂着小火箭会很耗电吗？
    a: 将全局路由设为“配置”而非“代理”，避免国内微信、抖音视频和系统更新全走加密通道，同时尽量减少无意义的自动 PING 测试频率，待机耗电通常非常轻微。
related:
  - title: 小火箭订阅更新失败怎么解决？
    href: /client-handbook/shadowrocket-update-fix.html
    note: 遇到 Update Failed / 超时报错必看
  - title: Quantumult X（圈 X）、Surge 与 Stash 苹果端进阶选型
    href: /client-handbook/quantumultx-surge-stash.html
    note: 对比更高阶的苹果端脚本与规则工具
---

# Shadowrocket（小火箭）iOS 选型与配置指南：AI 分流与流媒体规则设置

**支持平台**：iPhone、iPad（iOS / iPadOS）、Apple Silicon Mac · **定位**：轻量直观的移动端装机标配

在手机梯子软件体系里，**Shadowrocket（俗称小火箭）** 凭借极低的内存占用、对 Shadowsocks / Trojan / VLESS / Hysteria 2 全协议的快速跟进，成为 iPhone 用户适配各类小火箭订阅推荐机场的首选。

## 一、三步完成小火箭订阅导入与分流初始化

1. **导入订阅**：登录机场控制台，点击“一键导入 Shadowrocket”或复制通用订阅链接；打开小火箭首页右上角 `+` → 类型选 `Subscribe` → 粘贴 URL → 备注品牌名并保存。
2. **开启关键设置项**：进入底部 **设置 → 订阅**，建议打开 **“打开时更新”**（或者在节点需要更新时手动右滑订阅条目点更新），并开启“根据服务器返回更新剩余流量”，方便直接在首页看清剩余 GB 数与到期日期。
3. **检查全局路由模式**：首页顶部 **全局路由（Global Routing）** 请务必切换为 **`配置（Config）`**。切勿长期停留在 `代理（Proxy）`，否则国内 App 流量全部绕路境外再回流，不仅拖慢淘宝、微信加载速度，还会快速耗尽月配额。

## 二、iOS 端 AI 与流媒体稳定配置技巧

- **避免使用延迟最低自动轮询跑 ChatGPT**：在首页“节点测试”如果选用延迟排序切换，手机从 Wi-Fi 切到 5G 时容易把节点从日本切去美国，造成 ChatGPT App 频繁提示重新验证。建议直接展开服务器列表，**手动选中 1 条日本或美国低延迟节点** 固定连接。
- **配置场景（Scene）自动适配不同网络**：利用小火箭首页底部的“场景”功能，可以绑定例如“连入公司 Wi-Fi 时切换特定分流，切回蜂窝移动网络时自动开启连接”，省去每日手动开关的繁琐。
- **TikTok 与流媒体分流检查**：如果在“配置”里加载了标准分流规则文件，可点击规则文件 → 编辑规则，确保 `openai`、`anthropic` 与 `tiktok` 相关域名处于 `PROXY` 策略下，而不是意外被归入 `DIRECT`。

## 三、多订阅备份切换

若你同时持有主力周期订阅（如环球梯月付）与一条不限时备用订阅（如备用包或大佬云随心包），可以在小火箭首页同时添加两条 `Subscribe` 分组。哪一条临时卡顿，只需展开备用分组点选对应节点即可无缝接管。
