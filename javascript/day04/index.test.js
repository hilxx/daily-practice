const { test } = require('node:test');
const assert = require('node:assert/strict');
const { formatPosts, posts } = require('./index.js');

test("게시글 변환", () => {
  assert.deepStrictEqual(formatPosts(posts), [{"id":1,"title":"홈페이지 이용 안내","type":"공지","views":"120회"},{"id":2,"title":"시스템 점검 안내","type":"일반","views":"45회"},{"id":3,"title":"개인정보 처리방침","type":"공지","views":"200회"},{"id":4,"title":"서비스 업데이트","type":"일반","views":"80회"}]);
});

test("빈 배열", () => {
  assert.deepStrictEqual(formatPosts([]), []);
});
