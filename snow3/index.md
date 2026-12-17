---
next:
  text: 拼写规则
  link: ./spelling
---

<script setup>
import Input from '../components/Input.vue'
</script>

# 冰雪三拼

## 什么是冰雪三拼？

冰雪三拼是**使用普通话带调拼音的**、**以词为单位的**、**顶功类**输入方案。它改编自[星空键道](https://xkinput.github.io)，但用声调取代了键道的笔画和字根辅助码，使得输入体验更加纯粹易用。

可以把它理解为[冰雪键道](/snow-jiandao/index)的调辅版：声韵两码沿用[星空键道布局](https://github.com/xkinput/KeyTao)，第三码用五个声调键区分同音字词。它保留原布局的飞键规则，以较少的新增记忆换取带调拼音与词组顶功；重新设计双拼、去掉飞键的分支见[冰雪兰拼](/snow-lanpin/index)，扩展为 21×26、常用音节两码无重的分支见[冰雪鹤拼](/snow-hepin/index)。

本方案使用[冰雪词库](https://github.com/ChenZhu-Xie/rime-snow-pinyin/blob/main/README.md#关于词库的说明)及多字词[带调含频词库](https://github.com/ChenZhu-Xie/rime-snow-pinyin/blob/main/snow_pinyin.base.dict.yaml)，以声调、动态码长与自动造词缩短常用表达的编码。后续布局研究以经典冰雪三拼和冰雪键道作为 [CKT 6.1 v7](https://github.com/more-14-different/shuangpin-layout-benchmark/blob/main/research/notes/2026-12-08-ckt61-pair-merge-r11.md) 的归一化参考，比较各番外方案在「标准编码 ∧ 零选重」目标下的码长、人体工学与[「记忆」](https://github.com/more-14-different/shuangpin-layout-benchmark#指标速读与口径)取舍；两套经典方案的同参数主分均值为 10。

1. 带调拼音：利用声调信息使拼音输入更加精准；
2. 以词为单位：不同于常见的整句输入，它培养您分词输入的习惯，这可以使您更精准地控制输入的内容，同时您的语言表达中的特色成分会被更有效地学习；
3. 顶功：采用独特的编码结构，您在输入下一个词的时候会自动将上一个词确认上屏，多数情况下无需空格确认，让您的输入体验轻松而流畅。

由于这些特性，它可以尽可能地智能匹配您的语言表达习惯，在您的日常输入中取得极其高效、流畅的输入体验。

虽然冰雪三拼采用了星空键道双拼方案，但是本质上对双拼方案并无太多要求，用户如果已经掌握了除星空键道之外的双拼方案，可以通过拼写运算来定制拼写，不必重新学习。

<div class="interactive">
您也可以在下方的输入框体验使用冰雪三拼输入下面的这句话：

> 充满希望的跋涉比到达目的地更能给人乐趣。
>
> `wmxwod_bseebk_dzdsmdd_grnrgwrnleql.`

<ClientOnly>
  <Input />
</ClientOnly>
</div>

## 如何学习冰雪三拼？

首先确保您按照[首页](/index#下载安装)中的指示安装好了冰雪三拼。由于它和传统拼音输入方案的不同之处，需要您在几天甚至几周的时间内逐渐适应并熟练掌握。我们为您准备了一条最佳的学习路线，帮助您尽可能缩短这一过程，让您尽快体会到顶功输入的乐趣。这一路线分为四步：

1. 阅读[拼写规则](./spelling)，用网页上的小游戏快速熟悉声母、韵母和声调的拼写；
2. 将冰雪三拼的整句模式应用于您的日常输入，并熟悉至少两周的时间；
3. 在此期间继续学习[顶功编码](./basic)，理解顶功模式下的编码规则，然后逐步切换到顶功输入；
4. （可选）根据您的需要，掌握更多[高级功能](./advanced)。
