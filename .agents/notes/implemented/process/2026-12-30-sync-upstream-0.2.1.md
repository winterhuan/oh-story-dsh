# Agent Note: 同步 Oh Story 0.2.1 并对齐 DSH 0.4 RC

Status: implemented

## Problem

DSH 0.4.0-rc.2 移除 Chat legacy 字段后，旧工作台不能打开。官方 v0.2.1 已改为从工具节点读取运行状态，并更新四个工作台与固定技能资产。

## Decision

fork 0.2.2 合并官方 v0.2.1（0f34c8c4bf129aad75764a7d1bfed31d52a5e805），工作台、项目协议与创作行为跟随该版本。默认开发和日常宿主使用 DSH 0.4.0-rc.2；旧 0.3 RC 兼容线保留独立类型和运行验证。

保留包名 @winterhuan/oh-story-dsh、官方 Ego 接入和包含 lib 的不可移动 Git Tag 发布，不引入 npm 或 GitHub Release 发布。运行时排除 browser-cdp，路由、扫榜和研究员直接读取官方 ego-browser skill 指南。固定知识资产使用此次官方提交携带的原始快照与 manifest。

Windows 下入口脚本使用文件路径比较判断直接执行，避免盘符大小写使宿主清单生成器静默跳过。

## Alternatives considered

- 只维护本地 legacy 替换补丁：遗漏上游工作台与创作修复，扩大 fork 的维护范围。
- 直接安装官方包：改变用户要求保留的 Ego 与固定 Git 安装方式。

## Consequences

四个工作台采用上游界面与交互；版本升级不迁移用户作品。发布前验证宿主声明、固定资产、完整测试、构建与真实 DSH 客户端。旧版本兼容性由实际检查决定，不将声明范围当作通过证据。

来源：官方 0f34c8c4bf129aad75764a7d1bfed31d52a5e805；fork f8de498。
