const number = document.querySelector("#number");
const plusBtn = document.querySelector("#plus");
const minusBtn = document.querySelector("#minus");
const resetBtn = document.querySelector("#reset");

let count = 0;

plusBtn.addEventListener("click", function () {
  count = count + 1;
  number.textContent = count;
});

minusBtn.addEventListener("click", function () {
  count = count - 1;
  number.textContent = count;
});

resetBtn.addEventListener("click", function () {
  count = 0;
  number.textContent = count;
});
