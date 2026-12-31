const data = [
  {
    "id": 1,
    "title": "홈페이지 이용 안내",
    "views": 120
  },
  {
    "id": 2,
    "title": "시스템 점검 안내",
    "views": 80
  },
  {
    "id": 3,
    "title": "서비스 이용 문의",
    "views": 50
  },
  {
    "id": 4,
    "title": "신규 서비스 소개",
    "views": 200
  }
];

function getPopularPosts(data, minViews) {
  return data
    .filter(item => item.views >= minViews)
    .sort((a, b) => b.views - a.views) ?? [];
    // ?? [] 없어도 filter()는 조건에 맞지 않으면 빈 배열을 반환함.
    // find()는 조건에 맞는 첫 번째 요소를 반환하기 때문에 빈 배열을 반환하려면 ?? []를 써야함.
    // 메서드의 반환값을 먼저 확인하고 예외 처리가 필요한지 판단하면 됨.

    // 내림차순 : b.views - a.views
    // 오름차순 : a.views - b.views

    // sort() 는 호출한 배열 자체를 변경하는 메서드지만 filter()가 생성한 새로운 배열을 정렬하고 있기 때문에 원본 배열의 순서가 유지됨.
}

module.exports = { getPopularPosts, data };
