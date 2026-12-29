const posts = [
  {
    "id": 1,
    "title": "홈페이지 이용 안내",
    "isNotice": true,
    "views": 120
  },
  {
    "id": 2,
    "title": "시스템 점검 안내",
    "isNotice": false,
    "views": 45
  },
  {
    "id": 3,
    "title": "개인정보 처리방침",
    "isNotice": true,
    "views": 200
  },
  {
    "id": 4,
    "title": "서비스 업데이트",
    "isNotice": false,
    "views": 80
  }
];

function formatPosts(posts) {
  return posts
    .map(post => ({
      id: post.id,
      title: post.title,
      type: post.isNotice ? "공지" : "일반",
      views: post.views + "회"
    }));
}

module.exports = { formatPosts, posts };
