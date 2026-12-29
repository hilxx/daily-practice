# DAY 05 — 학습 기록

## 학습 키워드
`filter`, `includes`, 함수 매개변수

## 시행착오

### 1. 매개변수와 변수 선언 혼동
처음에는 searchPosts(posts) 내부에 const posts와 const keyword를 선언하려 했다. const는 초기값이 필요하며, 외부에서 전달받을 값은 매개변수로 받으면 된다.

```js
function searchPosts(posts, keyword) {
  // 검색 로직
}
```

### 2. 검색어 하드코딩
잘못 작성한 코드:
```js
post.title.includes('안내')
```
수정:
```js
post.title.includes(keyword)
```
검색어를 매개변수로 사용하면 호출할 때마다 다른 검색어를 처리할 수 있다.

### 3. 불필요한 map
처음에는 filter 뒤에 map도 연결했다. 원본 게시글 객체를 그대로 반환하는 문제이므로 filter만 필요하다.

## 배운 점
- includes는 문자열 포함 여부를 boolean으로 반환한다.
- 문자열에 빈 문자열이 포함되는지 검사하면 true이므로 빈 검색어는 전체 게시글을 반환한다.
- 일치하는 요소가 없으면 filter는 빈 배열을 반환한다.

## 복습
문제를 읽고 필요한 반환 형태부터 정한 다음 메서드를 선택하기.

## 풀이 결과
- 힌트 참고 후 올바른 최종 코드를 직접 작성했다.
- GitHub 테스트 실행 여부는 미확인.
