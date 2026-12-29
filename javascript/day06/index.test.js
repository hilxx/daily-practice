const { test } = require("node:test");
const assert = require("node:assert/strict");
const { getPostById, data } = require("./index.js");

test("존재하는 게시글 조회", () => {
  assert.deepStrictEqual(getPostById(data, 2), data[1]);
});
test("존재하지 않는 게시글 조회", () => {
  assert.strictEqual(getPostById(data, 99), null);
});
test("빈 배열 처리", () => {
  assert.strictEqual(getPostById([], 1), null);
});
test("엄격한 ID 비교", () => {
  assert.strictEqual(getPostById(data, "2"), null);
});
test("원본 배열 유지", () => {
  const input = data.map(post => ({ ...post }));
  const before = input.map(post => ({ ...post }));
  getPostById(input, 2);
  assert.deepStrictEqual(input, before);
});
