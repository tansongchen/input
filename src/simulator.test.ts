import assert from "node:assert/strict";
import test from "node:test";
import { 解析 } from "./simulator";

test("从真实控制台预编辑行解析，忽略 Lua 输出的码表调试文本", () => {
  const state = 解析([
    "2\t并",
    "schema: snow_sanpin / 冰雪三拼",
    "status: composing",
    "[bing xue]|",
    "page: 1 (of size 6)",
    "1. [冰雪]调 I₁u₂",
    "2.  并行 调 A₁i₂",
  ]);
  assert.deepEqual(state, {
    commit: "",
    buffer: "",
    prompt: "bing xue",
    unused: "",
    candidates: [
      { text: "冰雪", comment: "调 I₁u₂" },
      { text: "并行", comment: "调 A₁i₂" },
    ],
    selectedIndex: 0,
  });
});

test("确认上屏和光标后的编码分别保留，缺失预编辑行时报错", () => {
  assert.equal(解析(["commit: 冰雪", "(not composing)"]).commit, "冰雪");
  const state = 解析(["[bing]|xue", "1. [冰]水"]);
  assert.equal(state.prompt, "bing");
  assert.equal(state.unused, "xue");
  assert.throws(
    () => 解析(["2\t并", "page: 1 (of size 6)"]),
    /无法定位预编辑文本/,
  );
});
