# X1039538408 的 DSH 插件市场

在 DeepSeek Harness 中添加一个自定义索引，按需安装星轨、Pixel 和 映格 · 分镜导演。这里是个人维护的第三方插件源，不是 DSH 官方市场。

## 复制订阅地址

```text
https://raw.githubusercontent.com/X1039538408/dsh-plugins/main/market.json
```

1. 在运行 DSH 服务的设备上，打开插件设置，启用「自定义插件索引」并添加上面的完整地址。不同版本入口名称可能不同。
2. 刷新「发现」，核对插件作者、包名和图标，再选择需要的插件。订阅本身不会安装插件或静默更新。
3. 根据提示刷新界面或重启服务。以后在「发现」查看并确认更新。只用这个市场即可，不必重复添加单独的插件源。

## 收录插件

| 插件 | 功能 | 包名 |
| --- | --- | --- |
| [星轨 · 推理滑轨 Plus](https://github.com/X1039538408/dsh-codex-effort-slider/releases) | 滚动、点击或拖动滑轨切换供应商、模型和推理等级 | `dsh-codex-effort-slider-plus` |
| [Pixel · 模型服务、分组与钱包](https://github.com/X1039538408/dsh-pixel-codex-subscription/releases) | 三协议模型接入、模型分组、余额、充值与用量 | `dsh-pixel-codex-subscription` |
| [月轨 · MiniMax 订阅](https://github.com/X1039538408/dsh-minimax-subscription) | MiniMax M Plan 订阅模型、国内/国际多账号切换、额度显示与网页搜索 | `dsh-moonrail-minimax` |
| [映格 · 分镜导演](https://github.com/X1039538408/dsh-seedance-creative-director/releases) | 从参考图和脚本共创分镜和中文视频提示词，读取本机实时选项并在确认后提交视频生成 | `dsh-seedance-creative-director` |

**Pixel 双包迁移：** 先停用旧的整个 `dsh-pixel-model-grouping` 包并刷新，确认官方模型菜单恢复，再原位更新主包并刷新。新装只需主包。Pixel 1.0.0 要求 DSH `0.2.2-rc.5`，请勿跳过版本检查。新设备如需使用 Pixel 服务，请在本机配置凭据，不要把密钥提交到 GitHub。

**映格兼容性：** 映格 · 分镜导演 1.0.2 要求 DSH `^0.3.0-rc.2`。视频生成需要本机 PowerShell 7、对应的 LibTV／即梦 CLI 和用户自己的登录配置；插件不附带凭据，提交生成前会要求明确确认。

## 更新与排错

- [查看当前版本和固定提交](./market.json)
- **当前是人工同步，不是自动同步。** 截至 2026-12-15，本仓库实际只维护市场索引和校验脚本，没有定时 GitHub Actions workflow 或自动同步程序。推送插件源码或其独立索引不会自动改变这里的聚合索引；维护者要核对插件的正式发布，再手动同步本文件、校验并提交。早期自动同步方案尚未落地，见[设计记录](./docs/superpowers/specs/2026-12-13-dsh-plugins-design.md)。
- 同步时以插件自己的索引和正式稳定发布为来源，逐项核对包名、仓库、版本、稳定发布时间及完整 40 位提交 SHA。只更新对应条目的当前稳定版本，保留历史稳定版本；不把预发布版本作为默认最新版，不改写已发布版本指向的提交。
- 在仓库根目录用 Node.js 24 执行 `npm ci --ignore-scripts`、`npm run verify`。`verify.mjs` 用 DSH 官方解析器核对索引中每个插件和版本的安装目标；校验不通过时修正索引再提交，不带病推送。
- 未看到插件时，先在 DSH 服务所在设备检查订阅链接能否返回 JSON，并确认已开启自定义索引。安装失败时检查 GitHub 访问与宿主版本；也可从上表的发布页下载正式安装包。
- RAW `main` 地址可能有短暂缓存；维护者可用索引提交的固定 SHA Raw 地址核验内容，但对外分享和用户订阅仍统一使用上面的 `main` 地址。
