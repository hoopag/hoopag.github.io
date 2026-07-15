var min=0, max=100, userAns=-100, counter=0;
var trueAns=Math.round(Math.random()*(max-min)+min);
console.log("True answer: "+trueAns);

const btnGuess=document.querySelector("#btnGuess");
const guessField=document.querySelector("#guessField");
const smallerlbl=document.querySelector("#smaller");
const biggerlbl=document.querySelector("#bigger");
const commentsBox=document.querySelector("#commentsBox");
btnGuess.addEventListener("click",GuessGame);

function GuessGame () {
	userAns = parseInt(guessField.value);
	console.log("user answered: " + userAns);
	let comments = " ";
	
	//when userAns is the same as the number generated
	if ( userAns == trueAns ) {
		comments = "CORRECT!";
	}
	
	//when userAns is less than number generated
	if ( userAns < trueAns ){
		smallerlbl.innerHTML =  userAns;
		comments = "too small!";
	}
	
	//when userAns is greater than number generated
	if ( userAns > trueAns ) {
		biggerlbl.innerHTML = userAns;
		comments = "too big!";
	}
	
	guessField.value="";
	counter++;
	
	//change commentsBox
	commentsBox.innerHTML = `Your guessed number (${userAns}) is ${comments} Number Of Tries: ${counter}`;
}
