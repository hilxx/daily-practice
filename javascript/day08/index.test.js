const { test } = require("node:test");
const assert = require("node:assert/strict");
const { getPopularPosts, data } = require("./index.js");
test("인기순 정렬", () => assert.deepStrictEqual(getPopularPosts(data, 80), [data[3], data[0], data[1]]));
test("기준값 포함", () => assert.deepStrictEqual(getPopularPosts(data, 200), [data[3]]));
test("일치 없음", () => assert.deepStrictEqual(getPopularPosts(data, 300), []));
test("빈 배열", () => assert.deepStrictEqual(getPopularPosts([], 80), []));
test("원본 유지", () => {
  const input = data.map(p => ({ ...p }));
  const before = input.map(p => ({ ...p }));
  getPopularPosts(input, 0);
  assert.deepStrictEqual(input, before);
});
