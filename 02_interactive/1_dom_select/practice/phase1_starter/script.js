// =============================================
// Phase 1: DOM 선택 + 내용 변경
// =============================================

// 미션 ① app-title 텍스트 바꾸기
// 힌트: document.getElementById('app-title')로 선택 후 .textContent 사용
// 여기에 코드를 작성하세요 ↓
const appTitle = document.getElementById("app-title");
appTitle.textContent = "작심삼일이 열 번이면 한 달이다!";

// 미션 ② app-subtitle 텍스트 바꾸기
const subTitle = document.getElementById("app-subtitle");
subTitle.textContent = "😎오늘은 하나라도 해보기";

// 미션 ③ remaining-count 숫자를 3으로 바꾸기
const remindingCnt = document.getElementById("remaining-count");
remindingCnt.textContent = "3";

// 미션 ④ todo-list 요소를 콘솔에 출력하기
// 힌트: console.log()를 사용하세요
const todoItems = document.querySelectorAll(".todo-item");

// 화살표 함수 익숙치 않지만 나름 사용해보려고 노력을 해보았습니다.
todoItems.forEach((item) => {
  const txt = item.querySelector("span").textContent;
  console.log(txt);
});
