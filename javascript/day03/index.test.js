const { test } = require('node:test');
const assert = require('node:assert/strict');
const { getAvailableProducts, data } = require('./index.js');

test("판매 가능 상품", () => {
  assert.deepStrictEqual(getAvailableProducts(data), [data[0], data[3]]);
});

test("빈 배열", () => {
  assert.deepStrictEqual(getAvailableProducts([]), []);
});
