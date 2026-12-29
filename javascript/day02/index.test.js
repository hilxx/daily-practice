const { test } = require('node:test');
const assert = require('node:assert/strict');
const { getSelectedTotal, data } = require('./index.js');

test("기본 합계", () => {
  assert.deepStrictEqual(getSelectedTotal(data), 64000);
});

test("빈 배열", () => {
  assert.deepStrictEqual(getSelectedTotal([]), 0);
});
