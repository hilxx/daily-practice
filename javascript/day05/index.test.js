const { test } = require('node:test');
const assert = require('node:assert/strict');
const { searchPosts, data } = require('./index.js');

test("안내 검색", () => {
  assert.deepStrictEqual(searchPosts(data, '안내'), [data[0], data[1], data[4]]);
});

test("시스템 검색", () => {
  assert.deepStrictEqual(searchPosts(data, '시스템'), [data[1]]);
});

test("빈 검색어", () => {
  assert.deepStrictEqual(searchPosts(data, ''), data);
});

test("검색 결과 없음", () => {
  assert.deepStrictEqual(searchPosts(data, '테스트'), []);
});
