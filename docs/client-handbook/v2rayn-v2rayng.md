---
title: v2rayN（Windows）与 v2rayNG（Android）订阅配置与断连排查手册
description: 详解 Windows 端 v2rayN 与 Android 端 v2rayNG 导入机场订阅、Xray/sing-box 核心切换、系统时间校准及“连上却打不开网页”排查步骤。
template: client-guide
updatedAt: 2026-12-05
answerFirst: 选择 v2rayN 机场推荐或 v2rayNG 机场推荐方案时，只要机场控制台提供通用 Base64/Xray/sing-box 订阅即可顺畅接入。遇到“v2rayN 订阅失败”或“测试有延迟却打不开网页”时，排查重点依次为：校准 Windows 系统时间（误差需小于 60 秒）、将客户端更新至最新版以切换 Xray/sing-box 核心、以及检查是否与浏览器扩展代理冲突。
faqs:
  - q: v2rayN 订阅更新失败提示无法连接远程服务器怎么办？
    a: 先确认右上角/底部状态栏当前未勾选“自动配置系统代理”指向旧的失效端口，再点击“订阅分组 → 更新订阅（不通过代理）”；若原订阅域名本地无法直连，则先连接可用节点再点“通过代理更新订阅”。
  - q: 为什么 v2rayN 节点真连接测试有延迟数字，但浏览器打开 ChatGPT 仍然超时？
    a: 常见原因有三点：1）底部“系统代理”仍处于“清除系统代理”状态未设为“自动配置”；2）浏览器装了 SwitchyOmega 等插件把流量强制锁死在了其他错误端口；3）Windows 本地时间不准导致 TLS 握手被远端拒绝。
related:
  - title: sing-box、Hiddify 与 Karing 客户端怎么用？
    href: /client-handbook/singbox-hiddify-karing.html
    note: 跨平台统一内核进阶选择
  - title: VLESS、Trojan、Shadowsocks 与 Hysteria 2 协议区别
    href: /protocol-lexicon/protocols-vless-trojan-hy2.html
    note: 理解不同内核承载的传输协议差异
---

# v2rayN（Windows）与 v2rayNG（Android）订阅配置与断连排查手册

**支持平台**：Windows（v2rayN）、Android（v2rayNG） · **核心支持**：Xray-core / sing-box / Mihomo

对于追求低资源占用、界面透明可控的 Windows 与安卓用户来说，**v2rayN** 与 **v2rayNG** 依然是装机率极高的经典选择。

## 一、快速导入订阅与路由初始化

1. **Windows 端 v2rayN**：
   - 顶部点击 **订阅分组 → 订阅分组设置 → 添加**，将服务商面板的“通用订阅 / v2rayN 订阅”粘贴进“地址（url）”，确认保存。
   - 点击 **订阅分组 → 更新订阅（不通过代理）** 拉取节点列表。
   - 底部状态栏将 **系统代理** 切换为 **自动配置系统代理**，**路由** 选择 **绕过大陆（Bypass mainland）**，最后在列表选中节点按 `Enter` 设为活动服务器。
2. **Android 端 v2rayNG**：
   - 左上角菜单进入 **订阅设置**，点 `+` 添加订阅链接并更新；
   - 进入 **设置 → 路由设置 → 预定义规则**，选择 **绕过局域网及大陆地址**，避免微信等国产软件走代理耗费流量。

## 二、v2rayN 订阅失败 / 连不上怎么排查（5 点速查）

1. **校准操作系统时间**：VLESS、Trojan 等现代加密协议高度依赖时间戳校验。若电脑主板电池老化或双系统切换导致时间偏差超过 90 秒，即使订阅更新成功，所有节点都会出现“能 ping 通但网页打不开”。点击 Windows 时间设置 → **立即同步** 即可解决。
2. **更新 Core 内核版本**：在 v2rayN 设置中点击检查更新或手动更新 Xray / sing-box 核心。旧版本核心无法解析机场新上线的 Hysteria 2 或 VLESS Reality 节点，表现为节点直接报错无法启动。
3. **开启 TUN 模式覆盖非浏览器应用**：如果浏览器能开 Google，但 Git、Python 或桌面版 AI 工具无法联网，在 v2rayN 底部开启 **Enable Tun**（需管理员权限运行），让虚拟网卡接管全系统流量。
4. **排查浏览器插件抢占端口**：检查 Chrome / Edge 是否安装了旧代理插件并锁定了旧端口号（如 7890），而 v2rayN 默认混合端口为 `10808`（新版本可能为 `10808`），两者端口不一致会直接报 `ERR_PROXY_CONNECTION_FAILED`。
5. **Android 后台保活**：v2rayNG 在小米、华为、OPPO 等国产安卓系统下容易在锁屏后被省电策略杀掉，记得在系统电池管理中把 v2rayNG 设为“无限制/允许后台运行”。
