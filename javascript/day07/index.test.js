const { test } = require("node:test");
const assert = require("node:assert/strict");
const { getCategoryViews, data } = require("./index.js");

for (const [category, expected] of [["공지", 260], ["문의", 50], ["일반", 200], ["이벤트", 0]]) {
  test(category + " 조회수 합산", () => {
    assert.strictEqual(getCategoryViews(data, category), expected);
  });
}
test("빈 배열 처리", () => {
  assert.strictEqual(getCategoryViews([], "공지"), 0);
});
test("원본 배열 유지", () => {
  const input = data.map(post => ({ ...post }));
  const before = input.map(post => ({ ...post }));
  getCategoryViews(input, "공지");
  assert.deepStrictEqual(input, before);
});
