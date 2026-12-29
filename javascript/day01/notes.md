# DAY 01 — 학습 기록

## 학습 키워드
함수 선언, filter, map, 객체 속성, return, AND 조건

## 첫 제출 코드

```js
function getActiveAdmins(users) = {
  admin = filter.users.role("ADMIN") && filter.users.isActive(true);
}
```

## 시행착오
- 함수 선언에서 매개변수 뒤에 =를 붙였다. 일반 함수 선언에는 =가 필요 없다.
- filter.users처럼 메서드와 배열의 순서를 혼동했다. 배열에서 users.filter(...) 형태로 호출한다.
- role과 isActive를 함수처럼 호출했다. 객체 속성은 비교 연산자 또는 boolean 조건으로 검사한다.
- admin 변수를 선언하지 않았고 return도 빠졌다.
- 조건에 맞는 객체를 추출한 뒤 이름만 반환해야 한다.

## 배운 점
- filter는 조건에 맞는 요소를 추출한다.
- map은 각 요소를 원하는 값으로 변환한다.
- &&는 두 조건을 모두 만족하는지 확인한다.
- 함수의 결과는 return으로 반환한다.

## 복습
배열과 개별 객체를 구분하고, 조건 추출과 이름 변환을 각각 생각하기.

## 풀이 결과
첫 제출에서 문법과 로직 작성에 어려움이 있었다. 최종 독립 풀이 및 GitHub 테스트 통과 여부는 미확인.

## 기록 출처
[기존 학습 대화](https://chatgpt.com/c/68ba2a1d-be80-832a-a73c-98ea3af7f796)
