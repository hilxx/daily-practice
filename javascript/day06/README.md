# DAY 06 — 특정 게시글 상세 조회하기

난이도: 초급 ★★☆☆☆ | 예상 시간: 15~20분

## 학습 목표

- filter()와 find()의 차이 이해하기
- 객체의 고유 ID를 활용한 데이터 조회
- 검색 결과가 없는 경우 처리하기
- 함수 선언과 반환값 작성 연습하기

## 문제 설명

게시판 목록에서 사용자가 특정 게시글을 클릭하면 해당 게시글의 ID를 전달받아 상세 정보를 보여줘야 합니다. 전달받은 ID와 일치하는 게시글 객체를 반환하는 getPostById 함수를 구현하세요.

## 요구사항

- [ ] getPostById 함수 만들기
- [ ] data와 id를 매개변수로 받기
- [ ] 게시글의 id와 전달받은 id가 일치하는지 확인하기
- [ ] 일치하는 게시글을 객체 형태로 반환하기
- [ ] 일치하는 게시글이 없으면 null 반환하기
- [ ] 원본 배열 변경하지 않기

## 초기 데이터

```js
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
```

## 기대 결과

```js
getPostById(data, 2); // {"id":2,"title":"시스템 점검 안내","author":"관리자","content":"시스템 점검이 진행될 예정입니다."}
getPostById(data, 99); // null
getPostById([], 1); // null
```

## 힌트

<details>
<summary>힌트 1. 메서드 선택</summary>

filter()는 조건을 만족하는 요소들을 배열로 반환하지만, find()는 조건을 만족하는 첫 번째 요소를 반환해.

</details>

<details>
<summary>힌트 2. 객체 속성 접근</summary>

배열의 개별 게시글 객체에서 id 속성에 접근해 봐. 전체 배열과 개별 객체를 구분하는 것이 중요해.

</details>

<details>
<summary>힌트 3. 비교 연산자</summary>

전달받은 id와 개별 게시글의 id가 같은지 확인할 때 엄격한 일치 연산자(===)를 활용해 봐.

</details>

<details>
<summary>힌트 4. 검색 결과가 없는 경우</summary>

find()는 일치하는 요소가 없으면 undefined를 반환해. 이번 문제에서는 null을 반환해야 한다는 점을 기억해.

</details>

## 테스트 실행 방법

풀이 후 index.js 맨 아래에 추가하세요.

```js
module.exports = { getPostById, data };
```

```bash
node --test javascript/day06/index.test.js
```
