<script setup>
import Window from '../components/Window.vue'

const 输入拆分一 = "jiandao:bgov";
const 输入拆分二 = "jiandao:bgov{Control+s}";

const 输入注解一 = "jiandao:bgov";
const 输入注解二 = "jiandao:bgov{Control+q}";

const 输入定字一 = "jiandao:xxrr";
const 输入定字二 = "jiandao:chww{Down}{Down}";

const 输入反查一 = "jiandao:azhe";
const 输入反查二 = "jiandao:uviuoa";

const 输入重复 = "jiandao:wyfj i";

const 输入符号 = "jiandao:ia";

const 输入脚本一 = "jiandao:o123";
const 输入脚本二 = "jiandao:o1234*5678";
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

## Unicode 码点输入

本方案使用 `o` 引导，例如 `o4e00` 输入「一」、`o20000` 输入「𠀀」。

<!--@include: ../components/advanced.md#unicode-input-->

## 输入统计

输入 `otj` 查看统计说明和各时段报告，例如 `otjr-1` 查看昨天，`otjf` 分列设备，`otjh2026` 合并所有设备的 2026 年统计。

<!--@include: ../components/advanced.md#statistics-->

## 拆分与简词提示

按 `Control+s` 切换拆分显示，也可在 Rime 方案选单中开启「拆分」。单字候选的形码后会显示拆分部件，再按一次恢复隐藏。拼音反查时也会显示相应的形码和拆分，方便从字音学习形码。

输入一、二码时，候选还会提示可继续输入的 630 简词；输入较长的常规词码时，如果候选另有 630 简码，注释中会出现 `[630: 编码]`。可以用这些提示逐步熟悉简码，不需要一次背完整张词表。

<Window :input="输入拆分一" />
<Window :input="输入拆分二" />

## 笔画的地区字形

此设置只用于笔画反查，不改变冰雪键道的部件辅助码。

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

- `snow_jiandao.schema.yaml`: 冰雪键道方案文件
- `snow_jiandao.fixed.txt`: 冰雪键道固定词
- `snow_jiandao_jianpin.schema.yaml`: 用于生成冰雪键道三四字词的拼写运算
- `snow_landao_chaifen.{schema,dict}.yaml`: 冰雪键道的拆分
- `snow_landao_bihua.schema.yaml`: 按照键道笔画位置重新映射的笔画拼写运算

通用依赖文件如下；安装时保留完整方案包即可：

<!--@include: ../components/advanced.md#common-files-->
