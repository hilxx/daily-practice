const data = [
  { id: 1, title: "홈페이지 이용 안내", category: "공지", views: 120 },
  { id: 2, title: "시스템 점검 안내", category: "공지", views: 80 },
  { id: 3, title: "서비스 이용 문의", category: "문의", views: 50 },
  { id: 4, title: "신규 서비스 소개", category: "일반", views: 200 },
  { id: 5, title: "회원가입 안내", category: "공지", views: 60 }
];

function getCategoryViews(data, category) {
  return data
    .filter(item => item.category === category)
    .reduce((acc, cur) => acc + cur.views, 0);
    // acc 누적값, cur 현재값
}

module.exports = { getCategoryViews, data };