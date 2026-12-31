const data = [
  {
    "id": 1,
    "title": "홈페이지 이용 안내",
    "author": "관리자",
    "content": "홈페이지 이용 방법을 안내합니다."
  },
  {
    "id": 2,
    "title": "시스템 점검 안내",
    "author": "관리자",
    "content": "시스템 점검이 진행될 예정입니다."
  },
  {
    "id": 3,
    "title": "신규 서비스 오픈",
    "author": "운영팀",
    "content": "신규 서비스가 오픈되었습니다."
  },
  {
    "id": 4,
    "title": "이벤트 당첨자 발표",
    "author": "운영팀",
    "content": "이벤트 당첨자를 발표합니다."
  }
];

function getPostById(data, id) {
  return data
    .find(item => item.id === id) ?? null;
}


module.exports = { getPostById, data };