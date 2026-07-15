const aField = document.querySelector("#input1");
const bField = document.querySelector("#input2");
const sumBox = document.querySelector("#sum-box");
const sumButton = document.querySelector("#sum");
sumButton.addEventListener("click", CalcSum);

function CalcSum () {
	let a = parseInt(aField.value);
	let b = parseInt(bField.value);
	let sum = a+b;
	sumBox.innerHTML = "The sum of " + a + " and " + b + " is " + sum + ".";
}


