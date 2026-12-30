# DAY 08 — 인기 게시글 정렬하기

난이도: 초급 ★★★☆☆ | 예상 시간: 15~25분

조회수 기준을 충족하는 게시글을 인기순으로 보여주는 기능을 구현하세요.

## 요구사항

- [ ] getPopularPosts 함수를 만들기
- [ ] data와 minViews를 매개변수로 받기
- [ ] views가 minViews 이상인 게시글만 선택하기
- [ ] 선택한 게시글을 조회수 내림차순으로 정렬하기
- [ ] 일치하는 게시글이 없으면 빈 배열 반환하기
- [ ] 원본 배열의 순서와 데이터 변경하지 않기

## 초기 데이터

```js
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
```

## 기대 결과

- getPopularPosts(data, 80): ID 4, 1, 2의 게시글 객체 배열
- getPopularPosts(data, 200): ID 4의 게시글 객체 배열
- getPopularPosts(data, 300): []
- getPopularPosts([], 80): []

## 힌트

<details>
<summary>힌트 1. 조건에 맞는 게시글 선택</summary>

filter()로 기준 조회수 이상인 게시글을 선택해 봐.

</details>

<details>
<summary>힌트 2. 정렬 메서드</summary>

sort()는 비교 함수의 반환값에 따라 순서를 결정해. 숫자의 내림차순 비교 방법을 생각해 봐.

</details>

<details>
<summary>힌트 3. 원본 배열 유지</summary>

sort()는 호출한 배열 자체를 변경해. filter()가 반환하는 배열이 원본과 같은 배열인지 생각해 봐.

</details>

## 테스트

풀이 후 index.js 마지막에 `module.exports = { getPopularPosts, data };`를 추가하세요.

```bash
node --test javascript/day08/index.test.js
```
