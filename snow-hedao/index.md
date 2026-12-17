# 冰雪鹤道

[冰雪兰道](/snow-landao/index)的 AUBB 式拓展：🪽 与[冰雪鹤拼](/snow-hepin/index)共用布局、常用 399 音节无重的[兰道](/snow-landao/index)。

可以把它理解为[声笔小鹤](https://github.com/sbsrf/sbsrf)的加强版：使用 21×26 键域，将平翘舌分开，在[常用 399 音节](https://github.com/more-14-different/shuangpin-layout-benchmark#common399)内实现两码无重、没有飞键，再以键道形辅区分同音字词。

本方案基于冰雪一二三四五字以上[带调含频词库](https://github.com/ChenZhu-Xie/rime-snow-pinyin/blob/main/snow_pinyin.base.dict.yaml)，在尽可能优先满足「标准编码 ∧ 零选重」的前提下，以「高速度 ～ 短码长 × (强人体工学|高运指速度)」为主要性能目标，固定形辅「折横撇竖点」为 `aeuio`，联合优化 21×26 无调双拼的声韵分布与词组取辅顺序。

在 399 常用音节无重、无飞键及[「记忆」](https://github.com/more-14-different/shuangpin-layout-benchmark#指标速读与口径)约束内，基于[冰雪词库](https://github.com/ChenZhu-Xie/rime-snow-pinyin/blob/main/README.md#关于词库的说明)以 [CKT 6.1 v7](https://github.com/more-14-different/shuangpin-layout-benchmark/blob/main/research/notes/2026-12-08-ckt61-pair-merge-r11.md) 为主要目标退火所得；当前布局及取舍见 [21×26 无调研究总结](https://github.com/more-14-different/shuangpin-layout-benchmark/blob/main/research/notes/2026-12-08-untoned-2126-ckt61-v7-mining-summary.md)。

![冰雪鹤道键位图](/keymaps/snow_hedao.svg)

## 学习顺序

1. 阅读[拼写规则](./spelling)，记住本方案的声韵、声调和辅码键位。
2. 阅读[顶功编码](./basic)，先使用标准字词码，再熟悉补辅和常用简码。
3. 按[安装说明](/#番外方案与完整安装包)启用本方案，手机用户另外选择合适的[皮肤](/#手机皮肤)。
4. 逐步学习[高级功能](./advanced)，使用反查、词长选择、连接和个人设置。

```yaml
patch:
  schema_list:
    - schema: snow_hedao
```

其他番外方案：[冰雪兰拼](/snow-lanpin/index) · [冰雪兰道](/snow-landao/index) · [冰雪鹤拼](/snow-hepin/index) · [冰雪莲道](/snow-liandao/index) · [冰雪鹮道](/snow-huandao/index)。
