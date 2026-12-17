# 冰雪兰道

[冰雪键道](/snow-jiandao/index)的番外方案：🌺 重新设计双拼、没有飞键的[键道](/snow-jiandao/index)。

由于没有飞键，需要有 2 个普通声母乱序（其它同声同键）度，以达到几乎最优的「低记忆-高速度」前沿。

本方案基于冰雪一二三四五字以上[带调含频词库](https://github.com/ChenZhu-Xie/rime-snow-pinyin/blob/main/snow_pinyin.base.dict.yaml)，在尽可能优先满足「标准编码 ∧ 零选重」（对于词库中任意某个需跟打的字词）的前提下，以「高速度 ～ 短码长 × (强人体工学|高运指速度)」为主要性能目标，固定[冰雪键道](/snow-jiandao/index)五辅键的排列不动，联合优化 21×21 键域双拼的声韵分布，在上述约束下压低方案整体在[冰雪词库](https://github.com/ChenZhu-Xie/rime-snow-pinyin/blob/main/README.md#关于词库的说明)下的 [CKT 6.1 v7](https://github.com/more-14-different/shuangpin-layout-benchmark/blob/main/research/notes/2026-12-08-ckt61-pair-merge-r11.md) 属性，同时兼顾[「记忆」](https://github.com/more-14-different/shuangpin-layout-benchmark#指标速读与口径)与「人体工学」。

当前与[冰雪兰拼](/snow-lanpin/index)共用无调双拼布局，详见 [shuangpin-layout-benchmark 仓库](https://github.com/more-14-different/shuangpin-layout-benchmark#production-layouts)。

![冰雪兰道键位图](/keymaps/snow_landao.svg)

## 学习顺序

1. 阅读[拼写规则](./spelling)，记住本方案的声韵、声调和辅码键位。
2. 阅读[顶功编码](./basic)，先使用标准字词码，再熟悉补辅和常用简码。
3. 按[安装说明](/#番外方案与完整安装包)启用本方案，手机用户另外选择合适的[皮肤](/#手机皮肤)。
4. 逐步学习[高级功能](./advanced)，使用反查、词长选择、连接和个人设置。

```yaml
patch:
  schema_list:
    - schema: snow_landao
```

其他番外方案：[冰雪兰拼](/snow-lanpin/index) · [冰雪鹤拼](/snow-hepin/index) · [冰雪鹤道](/snow-hedao/index) · [冰雪莲道](/snow-liandao/index) · [冰雪鹮道](/snow-huandao/index)。
