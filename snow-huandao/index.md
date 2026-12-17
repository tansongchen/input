# 冰雪鹮道

[冰雪鹤道](/snow-hedao/index)的带调双拼番外方案：🎵 在 21×26 键域内，以低记忆量表达声韵调的[鹤道](/snow-hedao/index)。

可以把它理解为 21×26 键域的[冰雪二拼](/snow2/index)：在两码内表达声韵调，没有飞键；二、三声共码，一声与轻声共码，后续用形辅区分同码字词。韵组主要采用七列同列同韵的规则，普通声母仅 `k→p`、`s→c` 两处乱序，以降低布局记忆负担。

本方案基于冰雪一二三四五字以上[带调含频词库](https://github.com/ChenZhu-Xie/rime-snow-pinyin/blob/main/snow_pinyin.base.dict.yaml)，在尽可能优先满足「标准编码 ∧ 零选重」的前提下，以「高速度 ～ 短码长 × (强人体工学|高运指速度)」为主要性能目标，固定形辅「折横撇竖点」为 `aeuio`，联合考量声母、韵组内、韵组间组合，及声调分区排列，与词组取辅顺序。

在[「记忆」](https://github.com/more-14-different/shuangpin-layout-benchmark#指标速读与口径)、同列规则和低双小指负荷约束下，[同列研究](https://github.com/more-14-different/shuangpin-layout-benchmark/blob/main/research/notes/2026-12-01-samecol-2126-report.md)先以 CKT v5.2 搜索，后续以[冰雪词库](https://github.com/ChenZhu-Xie/rime-snow-pinyin/blob/main/README.md#关于词库的说明)下的 [CKT 6.1 v7](https://github.com/more-14-different/shuangpin-layout-benchmark/blob/main/research/notes/2026-12-08-ckt61-pair-merge-r11.md) 复评并微调；当前布局与辅序的选择见 [v7 复评说明](https://github.com/more-14-different/shuangpin-layout-benchmark/blob/main/research/notes/2026-12-07-qaz7-v61-review.md)。

![冰雪鹮道键位图](/keymaps/snow_huandao.svg)

## 学习顺序

1. 阅读[拼写规则](./spelling)，记住本方案的声韵、声调和辅码键位。
2. 阅读[顶功编码](./basic)，先使用标准字词码，再熟悉补辅和常用简码。
3. 按[安装说明](/#番外方案与完整安装包)启用本方案，手机用户另外选择合适的[皮肤](/#手机皮肤)。
4. 逐步学习[高级功能](./advanced)，使用反查、词长选择、连接和个人设置。

```yaml
patch:
  schema_list:
    - schema: snow_huandao
```

其他番外方案：[冰雪兰拼](/snow-lanpin/index) · [冰雪兰道](/snow-landao/index) · [冰雪鹤拼](/snow-hepin/index) · [冰雪鹤道](/snow-hedao/index) · [冰雪莲道](/snow-liandao/index)。
