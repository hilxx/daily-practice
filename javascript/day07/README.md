# DAY 07 — 카테고리별 조회수 합산하기

난이도: 초급 ★★☆☆☆ | 예상 시간: 15~20분

## 학습 목표
filter와 reduce를 함께 활용해 게시판 통계 만들기.

## 문제 설명
관리자 화면에서 선택한 카테고리의 전체 조회수를 표시하는 함수를 구현하세요.

## 요구사항
- [ ] getCategoryViews 함수를 만들기
- [ ] data와 category를 매개변수로 받기
- [ ] 전달받은 category와 일치하는 게시글만 선택하기
- [ ] 선택한 게시글의 views를 모두 더해 숫자로 반환하기
- [ ] 일치하는 게시글이 없거나 배열이 비어 있으면 0 반환하기
- [ ] 원본 배열 변경하지 않기

## 초기 데이터
```js
const data = [
  { id: 1, title: "홈페이지 이용 안내", category: "공지", views: 120 },
  { id: 2, title: "시스템 점검 안내", category: "공지", views: 80 },
  { id: 3, title: "서비스 이용 문의", category: "문의", views: 50 },
  { id: 4, title: "신규 서비스 소개", category: "일반", views: 200 },
  { id: 5, title: "회원가입 안내", category: "공지", views: 60 }
];
```

## 기대 결과
```js
getCategoryViews(data, "공지"); // 260
getCategoryViews(data, "문의"); // 50
getCategoryViews(data, "일반"); // 200
getCategoryViews(data, "이벤트"); // 0
getCategoryViews([], "공지"); // 0
```

## 힌트
<details>
<summary>힌트 1. 조건에 맞는 데이터 선택</summary>

여러 게시글을 선택할 때는 DAY 05에서 사용한 메서드를 떠올려 봐.

</details>

<details>
<summary>힌트 2. 조회수 합산</summary>

DAY 02에서 사용한 reduce()로 객체의 views 값을 누적할 수 있어.

</details>

<details>
<summary>힌트 3. 초기값</summary>

누적값의 초기값을 0으로 설정하면 빈 배열도 처리할 수 있어.

</details>

## 테스트 실행 방법
풀이 후 index.js 맨 아래에 추가하세요.
```js
module.exports = { getCategoryViews, data };
```
프로젝트 최상위에서 실행하세요.
```bash
node --test javascript/day07/index.test.js
```
