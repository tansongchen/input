<script setup>
import Window from '../components/Window.vue'

const 输入注解一 = "sanpin:bgi";
const 输入注解二 = "sanpin:bgi{Control+q}";

const 输入定字一 = "sanpin:xxrr";
const 输入定字二 = "sanpin:chww{Down}{Down}";

const 输入反查一 = "sanpin:azhe";
const 输入反查二 = "sanpin:uivuao";

const 输入重复 = "sanpin:wyfj i";

const 输入符号 = "sanpin:ia";

const 输入脚本一 = "sanpin:o123";
const 输入脚本二 = "sanpin:o1234*5678";

const 输入辅助码一 = "sanpin:ytvvi";
const 输入辅助码三 = "sanpin:xzvvv";
const 输入辅助码四 = "sanpin:xzv1e";
</script>

# 高级功能

## Unicode 注解

<!--@include: ../components/advanced.md#unicode-->

## 以词定字

<!--@include: ../components/advanced.md#word-to-char-->

合法单字编码后按 `[`，先预览「是→上」连接；没有完整匹配时以普通单字加「是」兜底。空格、回车或选词键确认，下一声母可顶屏；可继续补辅，退格先删连接后的补码，再取消连接并保留原单字编码。静态连接不学习到普通词码。单字候选按 `]` 重复该字并上屏，多字候选仍按上文取首／末字。

## 反查

<!--@include: ../components/advanced.md#reverse-lookup-->

## 重复上屏

<!--@include: ../components/advanced.md#repeat-->

## 符号

<!--@include: ../components/advanced.md#symbols-->

## Lua 脚本

<!--@include: ../components/advanced.md#lua-->

## 辅助码

### 笔画辅助码

单字笔画辅助码的横竖撇点折为 `viuoa`；`u` 引导的笔画反查使用 `ivuao`。

<!--@include: ../components/advanced.md#auxiliary-bihua -->

### 部首辅助码

<!--@include: ../components/advanced.md#auxiliary-bushou -->

## 附录：非成字部首的读音

<!--@include: ../components/advanced.md#radical-reading-->

## Unicode 码点输入

本方案使用 `o` 引导，例如 `o4e00` 输入「一」、`o20000` 输入「𠀀」。

<!--@include: ../components/advanced.md#unicode-input-->

## 输入统计

输入 `otj` 查看统计说明和各时段报告，例如 `otjr-1` 查看昨天，`otjf` 分列设备，`otjh2026` 合并所有设备的 2026 年统计。

<!--@include: ../components/advanced.md#statistics-->

## 笔画的地区字形

本方案的笔画辅助码与笔画反查共用这项设置。

<!--@include: ../components/advanced.md#shape-sources-->

## 编辑与切换

<!--@include: ../components/shortcuts.md#help-->

<!--@include: ../components/shortcuts.md#editing-->

| 操作 | 按键 |
| --- | --- |
| 切换下一个方案 | `Control+Shift+1` |
| 切换中西文 | `Control+Shift+2` |
| 切换全半角 | `Control+Shift+3` |
| 切换简繁 | `Control+Shift+4` |
| 切换中西文标点 | `Control+Shift+5` |

在 Rime 方案选单中切换「整句／顶功」模式。`Control+b` 切换缓冲开关，分段输入后确认整段时自动退出。也可输入 `o` 并选择「📝 开启缓冲」直接开启。固定、加词和移动候选的快捷键见[方案码用户词典](./basic#方案码用户词典)。前端或系统占用组合键时，可通过前端菜单或 Rime 方案选单操作。

## 方案文件

- `snow_sanpin.schema.yaml`: 冰雪三拼方案文件
- `snow_sanpin.fixed.txt`: 冰雪三拼固定词
- `snow_bushou.{schema,dict}.yaml`: 与冰雪四拼共用的部首辅助码
- `snow_jiandao_jianpin.schema.yaml`: 与冰雪键道共用的多字词简拼棱镜

通用依赖文件如下；安装时保留完整方案包即可：

<!--@include: ../components/advanced.md#common-files-->
