<script setup>
import Window from '../components/Window.vue'

const 输入后置一 = "jiandao:bgxh";
const 输入后置二 = "jiandao:bgxho";

const 动态码长词 = "史诗";
const 输入码长一 = "jiandao:ekek";
const 输入码长二 = "jiandao:ekekio";
const 输入码长三 = "jiandao:ekekioekek";

const 输入缓冲造词一 = "jiandao:{Control+b}bgxherf";
const 输入缓冲造词二 = "jiandao:{Control+b}bgxherf ";
const 输入缓冲造词三 = "jiandao:{Control+b}bgxherf  bxerF";


const 输入固定 = "jiandao:bmms{Control+slash}";
const 输入取消固定一 = "jiandao:ybck{Control+slash}";
const 输入取消固定二 = "jiandao:ybck";

const 加词编码 = "kfc";
const 加词 = "疯狂星期四V我50";

const 加词冲突编码 = "gc";
const 加词冲突 = "垃圾回收";
const 加词冲突候选 = "刚才";
const 输入后移一 = "jiandao:jmdz{Control+slash}{Down}{Control+slash}{Up}";
const 输入后移二 = "jiandao:jmdz{Control+slash}{Down}{Control+slash}{Up}{Control+bracketright}";
</script>

# 顶功编码

## 选词与编辑

本方案每页显示六个候选，空格确认当前高亮项：

| 操作 | 按键 |
| --- | --- |
| 确认当前高亮项 | 空格 |
| 选择第 2～6 项 | `2`、`3`、`8`、`9`、`0` |
| 下一页、上一页 | `Tab`、翻页后的 `Shift+Tab` |
| 删除编码、取消当前输入 | `BackSpace`、`Escape` |

多字编码用 `1/4/5/6/7` 定位或推进第 1～4 字位及末尾，也可用 `Ctrl+U/I` 在逻辑字位间移动。可通过下文的选择造词或缓冲造词拆分输入。`[`、`]` 用于以词定字，拆分提示、其他编辑和模式切换见[高级功能](./advanced)。

## 音节码固态词典

### 构词规则

单字先输入声韵两码，之后可取本字前四个形辅。二字词先输入「声₁韵₁声₂韵₂」，补辅按第一字、第二字各取一辅；三字词输入三个声母，补辅依次取第二、第三、第一字；四字词输入四个声母，补辅取第二、第四字。二、三、四字词辅序为 `12/231/24`，标准码最多六码。

五字及以上词先输入前四字小写声母，再以大写声母续写其余字，最后取倒数第二字、末字各一形辅。例如 `kxfqG` 查询「科学发展观」，`fhrmGHG` 查询「中华人民共和国」。

### 混合声韵拼写

输入前三个字的声母时，可在每个声母后用大写字母补该字的韵母，缩小三字及以上词的候选范围。例如，「输入法」可输入 `eJrf`、`erJf`、`erfS`，也可以同时补成 `eJrJfS`；声韵飞键仍可使用，如「自行车」可输入 `zKxGjE`。

<Window input="jiandao:eJrJfS"/>
<Window input="jiandao:zKxGjE"/>

大写韵母不计入四个小写字母的分界。因此，`kExHfSq` 查询「科学发展」，再输入大写 `G` 会追加第五字的声母，查询「科学发展观」；此时 `G` 不再是第四字的韵母。

<Window input="jiandao:kExHfSqG"/>

补韵母后仍可补形码，例如 `eJrJfSv` 查询「输入法」。退格会直接删除刚补的韵母；两字词继续使用原来的双拼编码，如「冰雪」输入 `bgxh`。没有编码时，大写字母仍用于输入西文。上述大写拼写规则用于顶功模式，整句模式继续使用原有拼写。

由于冰雪键道会动态调频，实际输入时可根据候选重码情况选择补韵母、补形码或补后续声母。

### 首选后置

<!--@include: ../components/basic.md#postpone-->

## 音节码用户词典

### 动态调频与动态码长

<!--@include: ../components/basic.md#autolength-->

### 自动造词

#### 缓冲造词

<!--@include: ../components/basic.md#buffer-->

也可以在没有编码时输入 `o`，选择「📝 开启缓冲」进入同一模式。选择此命令不会上屏文字；取消候选不会开启缓冲，再次选择只会保持开启。

<Window input="jiandao:o" />

注意，在拆分输入的过程中不能使用 630 简码（因为这些是特殊的简码，系统中没有这些简码对应的完整拼音，会导致造词失败）。

#### 选择造词

对于「一字加一字得到二字词」这种比较常见的情况提供了另一种造词方式，即选择造词。例如，想打「星猫」一词时已经按词的编码输入了 `xgmz`，发现候选中没有「星猫」这个词；此时不必清空，而是可以补充「星」的形码 `oi` 将其提到首选：
<Window input="jiandao:xgmz"/>
<Window input="jiandao:xgmzoi"/>
空格确认「星」后，再补充「猫」的形码 `ua`，此时「猫」在第 2 候选：
<Window input="jiandao:xgmzoi ua"/>
按 `2` 选择「猫」，确认整段后即可完成「星猫」的造词。

### 英数混输造词

<!--@include: ../components/basic.md#alnum{,3}-->

- 阿拉伯数字作为相应中文数字（零～十）的固定候选别名；先输入汉字的短码，再选择数字
- 英文字母的音节码规定为
    - 21 个辅音字母使用字母原键加 `c`，例如 b 为 `bc`
    - 五个元音字母使用 `x` 载体：i → `xl`、u → `xh`、o → `xd`、a → `xw`、v → `xg`
    - 大写、小写字母分别在二码的第 2、3 项；汉字首选保留原位置

<!--@include: ../components/basic.md#alnum{3,}-->

## 方案码固态词典

<!--@include: ../components/basic.md#schema-static-->

本方案的固定词具体包括：

- 一至三码的一字词
- 声声简词
- 630 简词

「声辅」为 105 个按本字首形辅分配的单字，「声辅辅」为 525 个二字简词，两类合计 630 个码位；二简词先分配，单字按本读音权重和通用资格独立分配。声声空桶按第二字、第一字各取两辅至六码；标准四码二字词及其补辅保留。

## 四主码词长选择

恰好四个主码、光标在末尾时，`<`（Shift＋逗号）选择四字词首选，`>`（Shift＋句号）优先选择五字及以上词，没有时选择二字词；空格确认当前总首选。大写补韵不计主码，补辅后仍可使用；续写第五字后，`<`／`>` 恢复书名号。

## 方案码用户词典

<!--@include: ../components/basic.md#schema-userdb-->

## 词库设置

以下设置写入本方案的 `snow_jiandao.custom.yaml`，修改后重新部署；多个设置合并到同一个 `patch` 下。补丁文件的位置见[使用补丁文件](/#使用补丁文件)。

### 词库与读音

<!--@include: ../components/configuration.md#word-sources-->

### 批量加入词汇

<!--@include: ../components/configuration.md#word-import-->

<!--@include: ../components/configuration.md#import-jianpin-->

### 裁剪词库

<!--@include: ../components/configuration.md#packs-jianpin-->

### 关闭调频与自动造词

<!--@include: ../components/configuration.md#user-dict-jianpin-->

### 每页候选数

<!--@include: ../components/configuration.md#candidate-menu-->
