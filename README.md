# TimeX时间交易所 · 沈阳地铁智慧出行与时间银行中枢

> 把地铁候车的 3–8 分钟，变成可积累、可兑换、可公益捐赠的时间资产。

## 在线体验

- 官网：https://wlwkl.github.io/metro-butler/
- 产品：https://wlwkl.github.io/metro-butler/app/

> 发布成功后，把上面两行改成真实地址即可。

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `index.html` | 官网首页（品牌介绍、产品能力、商业飞轮、发展路径） |
| `app/index.html` | 产品前端：线路规划、班次倒计时、时间银行、AI 问答 |
| `vendor/` | Tailwind 与 marked 的本地副本，已脱离 CDN |
| `404.html` | 访问错误路径时自动回首页 |

## 技术说明

- 纯静态站点：HTML + CSS + 原生 JS，无构建步骤，任意静态托管均可运行；
- 依赖已本地化（`vendor/`），断网或 CDN 不可用也能正常渲染；
- 线上未接入后端时，AI 问答自动使用内置的沈阳地铁推演引擎；
- `03-后端`（Express + DeepSeek 流式代理）不在本仓库内，需要时单独部署，并在
  `app/index.html` 末尾修改 `window.METRO_API_BASE`。DeepSeek Key 只放后端 `.env`。

## 本地预览

任意静态服务器即可，例如：

```bash
npx serve .
```

## 许可证

本项目采用 **Apache License 2.0** 授权，全文见 [`LICENSE`](LICENSE)；
第三方组件的版权与授权声明见 [`NOTICE`](NOTICE)。

## 第三方资源

字体、图标、库的授权说明见项目提交材料中的《TimeX时间交易所 · 第三方资源说明》。
