import yaml from "@modyfi/vite-plugin-yaml";
import { viteStaticCopy } from "vite-plugin-static-copy";
import { defineConfig, type DefaultTheme } from "vitepress";
import { 模拟插件 } from "../src/simulator";

const fileAndStyles: Record<string, string> = {};
const wasmPath = "node_modules/fcitx5-rime/dist/";

// 各方案的变量，按目录注入到 frontmatter 中，供 components/ 下的公共片段引用
const 方案变量: Record<string, Record<string, string>> = {
  "snow-lanpin": { 方案: "lanpin", 名称: "冰雪兰拼", 横: "v" },
  "snow-hepin": { 方案: "hepin", 名称: "冰雪鹤拼", 横: "e" },
  "snow-landao": { 方案: "landao", 名称: "冰雪兰道", 横: "v" },
  "snow-liandao": { 方案: "liandao", 名称: "冰雪莲道", 横: "v" },
  "snow-hedao": { 方案: "hedao", 名称: "冰雪鹤道", 横: "e" },
  "snow-huandao": { 方案: "huandao", 名称: "冰雪鹮道", 横: "e" },
  snow1: { 方案: "yipin", 名称: "冰雪一拼", 横: "e" },
  snow3: {
    方案: "sanpin",
    名称: "冰雪三拼",
    横: "v",
    笔画键序: "ivuao",
    方案词典: "snow_sanpin_classic_sb1",
  },
  snow4: { 方案: "sipin", 名称: "冰雪四拼", 横: "e" },
  "snow-jiandao": {
    方案: "jiandao",
    名称: "冰雪键道",
    横: "v",
    方案词典: "snow_jiandao_classic_sb1",
  },
  "snow-qingyun": { 方案: "qingyun", 名称: "冰雪清韵", 横: "e" },
  "snow-feihua": { 方案: "feihua", 名称: "冰雪飞花", 横: "e" },
};

// 番外继承关系与首页方案表保持一致；每个目录提供独立教程。
function 番外教程(
  目录: string,
  名称: string,
  派生: DefaultTheme.SidebarItem[] = [],
): DefaultTheme.SidebarItem {
  return {
    text: 名称,
    link: `/${目录}/index`,
    collapsed: false,
    items: [
      { text: "拼写规则", link: `/${目录}/spelling` },
      { text: "顶功编码", link: `/${目录}/basic` },
      { text: "高级功能", link: `/${目录}/advanced` },
      ...派生,
    ],
  };
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "众妙斋 · 冰雪拼音",
  description: "冰雪拼音",
  srcExclude: ["components/**", "README.md", "AGENTS.md"],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "冰雪之道", link: "/philosophy" },
      { text: "冰雪奇缘", link: "/snow" },
      { text: "冰雪四拼", link: "/snow4/index" },
      {
        text: "冰雪三拼",
        items: [
          { text: "冰雪三拼", link: "/snow3/index" },
          { text: "🌺 冰雪兰拼", link: "/snow-lanpin/index" },
          { text: "🪽 冰雪鹤拼", link: "/snow-hepin/index" },
        ],
      },
      { text: "冰雪二拼", link: "/snow2/index" },
      { text: "冰雪一拼", link: "/snow1/index" },
      {
        text: "冰雪键道",
        items: [
          { text: "冰雪键道", link: "/snow-jiandao/index" },
          {
            text: "兰系",
            items: [
              { text: "🌺 冰雪兰道", link: "/snow-landao/index" },
              { text: "　🎵 冰雪莲道", link: "/snow-liandao/index" },
            ],
          },
          {
            text: "鹤系",
            items: [
              { text: "🪽 冰雪鹤道", link: "/snow-hedao/index" },
              { text: "　🎵 冰雪鹮道", link: "/snow-huandao/index" },
            ],
          },
        ],
      },
      { text: "冰雪清韵", link: "/snow-qingyun/index" },
      { text: "冰雪飞花", link: "/snow-feihua/index" },
      { text: "工具", items: [{ text: "冰雪注音", link: "/pronunciation" }] },
    ],

    sidebarMenuLabel: "目录",
    returnToTopLabel: "返回顶部",
    outline: {
      label: "大纲",
    },
    sidebar: {
      "/": [
        {
          text: "冰雪之道",
          link: "/philosophy",
          items: [],
        },
        { text: "冰雪奇缘", link: "/snow", items: [] },
        {
          text: "冰雪四拼",
          link: "/snow4/index",
          items: [
            { text: "拼写规则", link: "/snow4/spelling" },
            { text: "顶功编码", link: "/snow4/basic" },
            { text: "高级功能", link: "/snow4/advanced" },
            { text: "评测数据", link: "/snow4/evaluation" },
            { text: "练习指南", link: "/snow4/practice" },
          ],
        },
        {
          text: "冰雪三拼",
          link: "/snow3/index",
          items: [
            { text: "拼写规则", link: "/snow3/spelling" },
            { text: "顶功编码", link: "/snow3/basic" },
            { text: "高级功能", link: "/snow3/advanced" },
            番外教程("snow-lanpin", "🌺 冰雪兰拼"),
            番外教程("snow-hepin", "🪽 冰雪鹤拼"),
          ],
        },
        {
          text: "冰雪二拼",
          link: "/snow2/index",
          items: [
            { text: "拼写规则", link: "/snow2/spelling" },
            { text: "前缀编码", link: "/snow2/basic" },
          ],
        },
        {
          text: "冰雪一拼",
          link: "/snow1/index",
          items: [
            { text: "拼写规则", link: "/snow1/spelling" },
            { text: "顶功编码", link: "/snow1/basic" },
            { text: "高级功能", link: "/snow1/advanced" },
          ],
        },
        {
          text: "冰雪键道",
          link: "/snow-jiandao/index",
          items: [
            { text: "顶功编码", link: "/snow-jiandao/basic" },
            { text: "高级功能", link: "/snow-jiandao/advanced" },
            番外教程("snow-landao", "🌺 冰雪兰道", [
              番外教程("snow-liandao", "🎵 冰雪莲道"),
            ]),
            番外教程("snow-hedao", "🪽 冰雪鹤道", [
              番外教程("snow-huandao", "🎵 冰雪鹮道"),
            ]),
          ],
        },
        {
          text: "冰雪飞花",
          link: "/snow-feihua/index",
          items: [
            { text: "拼写规则", link: "/snow-feihua/spelling" },
            { text: "前缀编码", link: "/snow-feihua/basic" },
          ],
        },
        {
          text: "冰雪清韵",
          link: "/snow-qingyun/index",
          items: [
            { text: "拼写规则", link: "/snow-qingyun/spelling" },
            { text: "前缀编码", link: "/snow-qingyun/basic" },
            { text: "高级功能", link: "/snow-qingyun/advanced" },
            { text: "评测数据", link: "/snow-qingyun/evaluation" },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: "github", link: "https://github.com/tansongchen/input" },
    ],

    footer: {
      message: "采用 VitePress 构建",
      copyright: `© 2015 - ${new Date().getFullYear()} 谭淞宸`,
    },
  },
  vite: {
    ssr: {
      noExternal: ["naive-ui", "date-fns", "vueuc", "fcitx5-rime"],
    },
    optimizeDeps: {
      exclude: ["fcitx5-rime"],
    },
    plugins: [
      viteStaticCopy({
        targets: [
          "Fcitx5.js",
          "Fcitx5.wasm",
          "libFcitx5Config.so",
          "libFcitx5Core.so",
          "libFcitx5Utils.so",
        ].map((file) => ({
          src: wasmPath + file,
          dest: "assets/chunks",
        })),
      }),
      yaml(),
      模拟插件(),
    ],
  },
  transformPageData(pageData) {
    const 目录 = pageData.relativePath.split("/")[0];
    return {
      frontmatter: { ...方案变量[目录], ...pageData.frontmatter },
    };
  },
  postRender(context) {
    const styleRegex = /<css-render-style>((.|\s)+)<\/css-render-style>/;
    const vitepressPathRegex = /<vitepress-path>(.+)<\/vitepress-path>/;
    const style = styleRegex.exec(context.content)?.[1];
    const vitepressPath = vitepressPathRegex.exec(context.content)?.[1];
    if (vitepressPath && style) {
      fileAndStyles[vitepressPath] = style;
    }
    context.content = context.content.replace(styleRegex, "");
    context.content = context.content.replace(vitepressPathRegex, "");
  },
  transformHtml(code, id) {
    const html = id.split("/").pop();
    if (!html) return;
    const style = fileAndStyles[`/${html}`];
    if (style) {
      return code.replace(/<\/head>/, `${style}</head>`);
    }
  },
  markdown: {
    math: true,
  },
});
