var incrementButton = document.getElementById("Increment");
var decrementButton = document.getElementById("Decrement");

function changeValue(amount) {
  var counter = document.getElementById("Counter");
  var value = counter.getAttribute("value");

  console.log(amount);

  var newValue = Number(value) + amount;

  counter.innerHTML = newValue;
  counter.setAttribute("value", newValue);
}

incrementButton.addEventListener("click", function () {
  changeValue(1);
});

decrementButton.addEventListener("click", function () {
  changeValue(-1);
});
