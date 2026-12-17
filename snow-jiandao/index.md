<script setup>
import Input from '../components/Input.vue'
</script>

# 冰雪键道

## 什么是冰雪键道？

冰雪键道是使用冰雪拼音重新实现的[星空键道 v6](https://xkinput.github.io) 输入方案。相较于星空键道及各个改版，它提供了更好用的自动造词、动态码长、动态调频功能。

本方案沿用[星空键道](https://github.com/xkinput/KeyTao)的无调双拼与五辅体系，用声韵两码定位读音，再用笔画、字根辅助码区分同音字词。它保留原布局的飞键规则，兼顾单字与词组输入；用声调取代形辅的分支是[冰雪三拼](/snow3/index)，重新设计双拼、去掉飞键的分支是[冰雪兰道](/snow-landao/index)，扩展为 21×26、常用音节两码无重的分支是[冰雪鹤道](/snow-hedao/index)。

本方案使用[冰雪词库](https://github.com/ChenZhu-Xie/rime-snow-pinyin/blob/main/README.md#关于词库的说明)及多字词[带调含频词库](https://github.com/ChenZhu-Xie/rime-snow-pinyin/blob/main/snow_pinyin.base.dict.yaml)，以形辅、动态码长与自动造词缩短常用表达的编码。后续布局研究以经典冰雪键道和冰雪三拼作为 [CKT 6.1 v7](https://github.com/more-14-different/shuangpin-layout-benchmark/blob/main/research/notes/2026-12-08-ckt61-pair-merge-r11.md) 的归一化参考，在「标准编码 ∧ 零选重」目标下比较速度、人体工学与[「记忆」](https://github.com/more-14-different/shuangpin-layout-benchmark#指标速读与口径)；两套经典方案的同参数主分均值为 10。

<div class="interactive">
您也可以在下方的输入框体验使用冰雪键道输入下面的这句话：

> 充满希望的跋涉比到达目的地更能给人乐趣。
>
> `wmxwod_bseebk_dzdsmdd_grnrgwrnleql.`

<ClientOnly>
  <Input />
</ClientOnly>
</div>

## 如何学习冰雪键道？

您可以先查看星空键道的[文档](http://pingshunhuangalex.gitbook.io)学习，然后下载冰雪拼音方案文件来使用。
