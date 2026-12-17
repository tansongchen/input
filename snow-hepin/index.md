# 冰雪鹤拼

[冰雪兰拼](/snow-lanpin/index)的 AUBB 式拓展：🪽 二码无调、三码带调音节无重的[兰拼](/snow-lanpin/index)。

可以把它理解为[廿六双拼](https://github.com/arsenali/rime-triple-pinyin-lishi26)的（顶功＋极致优化）版：[常用 399 音节](https://github.com/more-14-different/shuangpin-layout-benchmark#common399)的无调双拼 2 码无重；补入第 3 码声调后，对应带调音节无重，且立马可以顶功。

本方案基于冰雪一二三四五字以上[带调含频词库](https://github.com/ChenZhu-Xie/rime-snow-pinyin/blob/main/snow_pinyin.base.dict.yaml)，在尽可能优先满足「标准编码 ∧ 零选重」（对于词库中任意某个需跟打的字词）的前提下，以「高速度 ～ 短码长 × (强人体工学|高运指速度)」为主要性能目标，固定[五辅键的排列](https://github.com/ChenZhu-Xie/rime-snow-pinyin/blob/main/docs/hedao.md)，联合优化 21×26 键域双拼的声韵分布，在上述约束下压低方案整体在[冰雪词库](https://github.com/ChenZhu-Xie/rime-snow-pinyin/blob/main/README.md#关于词库的说明)下的 [CKT 6.1 v7](https://github.com/more-14-different/shuangpin-layout-benchmark/blob/main/research/notes/2026-12-08-ckt61-pair-merge-r11.md) 属性，同时兼顾[「记忆」](https://github.com/more-14-different/shuangpin-layout-benchmark#指标速读与口径)与「人体工学」。

当前与[冰雪鹤道](/snow-hedao/index)共用无调双拼布局，详见 [shuangpin-layout-benchmark 仓库](https://github.com/more-14-different/shuangpin-layout-benchmark#production-layouts)。

![冰雪鹤拼键位图](/keymaps/snow_hepin.svg)

## 学习顺序

1. 阅读[拼写规则](./spelling)，记住本方案的声韵、声调和辅码键位。
2. 阅读[顶功编码](./basic)，先使用标准字词码，再熟悉补辅和常用简码。
3. 按[安装说明](/#番外方案与完整安装包)启用本方案，手机用户另外选择合适的[皮肤](/#手机皮肤)。
4. 逐步学习[高级功能](./advanced)，使用反查、词长选择、连接和个人设置。

```yaml
patch:
  schema_list:
    - schema: snow_hepin
```

其他番外方案：[冰雪兰拼](/snow-lanpin/index) · [冰雪兰道](/snow-landao/index) · [冰雪鹤道](/snow-hedao/index) · [冰雪莲道](/snow-liandao/index) · [冰雪鹮道](/snow-huandao/index)。
