# DAY 03 — 학습 기록

## 학습 키워드
`filter`, 논리 연산자 AND, 객체 속성 접근

## 풀이 과정
첫 제출에서 조건에 맞는 상품을 올바르게 추출했다. 확인된 별도 오류는 없었다.

```js
return products.filter(item => item.stock > 0 && item.isActive === true);
```

## 배운 점
- filter는 조건을 만족하는 원본 요소를 배열로 반환한다.
- &&는 두 조건이 모두 참이어야 한다.
- isActive가 boolean이라면 `item.isActive === true`를 `item.isActive`로 간결하게 작성할 수 있다.

## 복습
조건이 하나라도 거짓인 상품이 제외되는 이유 설명하기.

## 풀이 결과
- 스스로 해결.
- GitHub 테스트 실행 여부는 미확인.
