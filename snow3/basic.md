<script setup>
import Window from '../components/Window.vue'

const 输入后置一 = "sanpin:bgxh";
const 输入后置二 = "sanpin:bgxhi";

const 动态码长词 = "史诗";
const 输入码长一 = "sanpin:ekek";
const 输入码长二 = "sanpin:ekekui";
const 输入码长三 = "sanpin:ekekuiekek";

const 输入缓冲造词一 = "sanpin:{Control+b}bgxherf";
const 输入缓冲造词二 = "sanpin:{Control+b}bgxherf ";
const 输入缓冲造词三 = "sanpin:{Control+b}bgxherf  bxerF";


const 输入固定 = "sanpin:bmms{Control+slash}";
const 输入取消固定一 = "sanpin:ybck{Control+slash}";
const 输入取消固定二 = "sanpin:ybck";

const 加词编码 = "kfc";
const 加词 = "疯狂星期四V我50";

const 加词冲突编码 = "gc";
const 加词冲突 = "垃圾回收";
const 加词冲突候选 = "刚才";

const 输入后移一 = "sanpin:jmdz{Control+slash}{Down}{Control+slash}{Up}";
const 输入后移二 = "sanpin:jmdz{Control+slash}{Down}{Control+slash}{Up}{Control+bracketright}";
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

多字编码用 `1/4/5/6/7` 定位或推进第 1～4 字位及末尾，也可用 `Ctrl+U/I` 在逻辑字位间移动。造词使用下文的缓冲方式。`[`、`]` 用于以词定字，其他编辑和模式切换见[高级功能](./advanced#编辑与切换)。

## 音节码固态词典

下面的描述中，「全码」表示按照规则来编码得到的全部输入码，而「简码」表示输入全码的前几个字母即可的部分字词。下标 ₁、₂、₃、₄ 分别表示词语的第一、二、三和最后一个字。

1. 单音节词：全码为「声₁韵₁调₁」，简码为前 1 码或前 2 码；
2. 双音节词：全码为「声₁韵₁声₂韵₂调₁调₂」，简码为前 4 码或前 5 码；
3. 三音节词：全码为「声₁声₂声₃调₂调₁调₃」，简码为前 3、4 或 5 码；
4. 四音节词：全码为「声₁声₂声₃声₄调₂调₃」，简码为前 4 码或前 5 码。

五字及以上词先输入前四字小写声母，再用大写声母续写其余字，最后取倒数第二字、末字的声调。二、三、四字词辅序分别为 `12/213/23`；单字声调键依次为一二三四轻 `ivuao`。

单字一简、普通声韵二码、未补调的三字简拼和二简词需要空格或选词键确认。声辅单字、声辅辅简词、完整单字音节及已补辅的词码可由下一词的声母顶屏；补辅未到上限时，也可以随时用空格确认当前高亮项。

### 首选后置

<!--@include: ../components/basic.md#postpone-->

## 音节码用户词典

### 动态调频与动态码长

<!--@include: ../components/basic.md#autolength-->

### 自动造词

<!--@include: ../components/basic.md#buffer-->

也可以在没有编码时输入 `o`，选择「📝 开启缓冲」进入同一模式。选择此命令不会上屏文字；取消候选不会开启缓冲，再次选择只会保持开启。

<Window input="sanpin:o" />

值得注意的是，由于软件实现上的限制，本方案只支持缓冲造词这一种方式，不支持选择造词、定位造词等等。

### 英数混输造词

<!--@include: ../components/basic.md#alnum{,3}-->

- 阿拉伯数字作为相应中文数字（零～十）的固定候选别名；先输入汉字的短码，再选择数字
- 英文字母的音节码规定为
    - 21 个辅音字母使用字母原键加 `co`，例如 b 为 `bco`
    - 五个元音字母使用 `x` 载体，再加轻声 `o`：i → `xlo`、u → `xho`、o → `xdo`、a → `xwo`、v → `xgo`
    - 所有大写字母固定在三码的首选，所有小写字母固定在三码的次选

<!--@include: ../components/basic.md#alnum{3,}-->

## 方案码固态词典

<!--@include: ../components/basic.md#schema-static-->

在本方案中，单音节词的一码、二码为固定内容，另外有按前两字声母输入的二简词，例如 `be`「表示」、`gc`「刚才」。它们与下面的声调简码不同；这些只含声母的二码需用空格或选重键确认。

「声辅」提供 105 个单字短入口，优先取一至四声；轻声键在轻声字和点起笔字之间择优，缺少合格调读的槽按同键首笔补齐。「声辅辅」提供 525 个二字简词，按「声₁调₂调₁」输入，均可顶功；两类合计 630 个码位。单字短入口与普通声韵二码分别分配，三键简词保持唯一归属。

没有完整单字音节的声声空桶可查二字词，按第二字、第一字各取声调与首笔，最多六码。标准四码二字词及其补辅保留；已有短入口的字词按相应路径让位。

## 四主码词长选择

恰好四个主码、光标在末尾时，`<`（Shift＋逗号）选择四字词首选，`>`（Shift＋句号）优先选择五字及以上词，没有时选择二字词；空格确认当前总首选。大写补韵不计主码，补辅后仍可使用；续写第五字后，`<`／`>` 恢复书名号。

## 方案码用户词典

<!--@include: ../components/basic.md#schema-userdb-->

## 词库设置

以下设置写入本方案的 `snow_sanpin.custom.yaml`，修改后重新部署；多个设置合并到同一个 `patch` 下。补丁文件的位置见[使用补丁文件](/#使用补丁文件)。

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
