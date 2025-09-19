// get the counter value
// get the buttons
// depending on the button value,
// either increment or decrement

var incrementButton = document.getElementById("Increment");
var decrementButton = document.getElementById("Decrement");

incrementButton.addEventListener("click", function () {
  var counter = document.getElementById("Counter");
  var value = counter.getAttribute("value");

  var newValue = Number(value) + 1;

  counter.innerHTML = newValue;
  counter.setAttribute("value", newValue);
});

decrementButton.addEventListener("click", function () {
  var counter = document.getElementById("Counter");
  var value = counter.getAttribute("value");

  var newValue = Number(value) - 1;

  counter.innerHTML = newValue;
  counter.setAttribute("value", newValue);
});

// challenge:
// make the function to increment/decrement reusable
// make a new button to change the text "Counter" to your name
// make a new button to reset the counter
