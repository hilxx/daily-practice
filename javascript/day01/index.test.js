const { test } = require('node:test');
const assert = require('node:assert/strict');
const { getActiveAdmins, users } = require('./index.js');

test('활성 관리자 이름 반환', () => {
  assert.deepStrictEqual(getActiveAdmins(users), ['김철수', '최민수']);
});

test('빈 배열', () => {
  assert.deepStrictEqual(getActiveAdmins([]), []);
});

test('원본 배열 유지', () => {
  const input = users.map(user => ({ ...user }));
  const before = input.map(user => ({ ...user }));
  getActiveAdmins(input);
  assert.deepStrictEqual(input, before);
});
