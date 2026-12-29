const data = [
  {
    "id": 1,
    "title": "홈페이지 이용 안내",
    "views": 120
  },
  {
    "id": 2,
    "title": "시스템 점검 안내",
    "views": 45
  },
  {
    "id": 3,
    "title": "개인정보 처리방침",
    "views": 200
  },
  {
    "id": 4,
    "title": "서비스 업데이트",
    "views": 80
  },
  {
    "id": 5,
    "title": "회원가입 안내",
    "views": 60
  }
];

function searchPosts(data, keyword) {
  return data
    .filter(item => item.title.includes(keyword));
}

module.exports = { searchPosts, data };
