//page variables
const typesBtn = document.querySelector("#types-button");
const partsBtn = document.querySelector("#parts-button");
const tutorialBtn = document.querySelector("#tutorial-button");

const typesSc = document.querySelector(".guitar-typesS");
const partsSc = document.querySelector(".guitar-partsS");
const tutorialSc = document.querySelector(".guitar-tutorialS");

//guitar type variables
const acousticBtn = document.querySelector("#acoustic-type");
const classicalBtn = document.querySelector("#classical-type");
const electricBtn = document.querySelector("#electric-type");

const acousticPg = document.querySelector(".acoustic-div");
const classicalPg = document.querySelector(".classical-div");
const electricPg = document.querySelector(".electric-div");

//guitar parts variables
const headBtn = document.querySelector("#headBtn");
const fretbBtn = document.querySelector("#fretbBtn");
const bodyBtn = document.querySelector("#bodyBtn");

const headPg = document.querySelector(".head-part");
const fretbPg = document.querySelector(".fretboard-part");
const bodyPg = document.querySelector(".body-part");

//guitar tutorial variables
const guitarPg = document.querySelector(".guitar-tutorial");
const tabsPg = document.querySelector(".tabs-tutorial");
const minigamePg = document.querySelector(".minigame");

const guitarBtn = document.querySelector("#guitarBtn");
const tabsBtn = document.querySelector("#tabsBtn");
const minigameBtn = document.querySelector("#minigameBtn");

//minigame
const fretboard = document.querySelector(".fretboard");
const string = document.querySelector(".string");
const frets = document.querySelectorAll(".fret");
const activeFretBox = document.querySelector(".activeFretBox");
const textbox = document.querySelector(".textbox");

//quiz
const quizPg = document.querySelector(".quiz-section");
const quizBtn = document.querySelector("#quiz-button");

//hamburger menu
const menuBtn = document.querySelector(".toggle-button");
//hamburubr
menuBtn.addEventListener("click", function(){
	
		if (menuBtn.classList.contains("closed")){
			menuBtn.innerHTML = "<h2>Close Menu</h2>";
			menuBtn.classList.add("opened");
			menuBtn.classList.remove("closed");

			typesBtn.style.display = "block";
			partsBtn.style.display = "block";
			tutorialBtn.style.display = "block";
			quizBtn.style.display = "block";

		}else if(menuBtn.classList.contains("opened")){
			menuBtn.innerHTML = "<h2>Open Menu</h2>";
			menuBtn.classList.add("closed");
			menuBtn.classList.remove("opened");

			typesBtn.style.display = "none";
			partsBtn.style.display = "none";
			tutorialBtn.style.display = "none";
			quizBtn.style.display = "none";
		}
	
});

//when called set display types for all 3 sections to none 
function hideSections () {
	typesSc.style.display = "none";
	partsSc.style.display = "none";
	tutorialSc.style.display = "none";
	quizPg.style.display = "none";
}

//nav buttons show pages when clicking on respective buttons
typesBtn.addEventListener("click", function (){
	hideSections();
	typesSc.style.display = "block";
});

partsBtn.addEventListener("click", function (){
	hideSections();
	partsSc.style.display = "block";
});

tutorialBtn.addEventListener("click", function (){
	hideSections();
	tutorialSc.style.display = "block";
});

quizBtn.addEventListener("click", function (){
	hideSections();
	quizPg.style.display = "block";
});

//allows the subpages to have a transition
	acousticPg.classList.add("transition-page");
	classicalPg.classList.add("transition-page");
	electricPg.classList.add("transition-page");

	headPg.classList.add("transition-page");
	fretbPg.classList.add("transition-page");
	bodyPg.classList.add("transition-page");
	
	guitarPg.classList.add("transition-page");
	tabsPg.classList.add("transition-page");
	minigamePg.classList.add("transition-page");
	
//!!!guitar types page selection!!!
function hideTypes(){
	acousticPg.classList.add("hiddenpage");
	classicalPg.classList.add("hiddenpage");
	electricPg.classList.add("hiddenpage");
	
	acousticPg.classList.remove("visiblepage");
	classicalPg.classList.remove("visiblepage");
	electricPg.classList.remove("visiblepage");
}

acousticBtn.addEventListener("click", function(){
	hideTypes();
	acousticPg.classList.add("visiblepage");
});
classicalBtn.addEventListener("click", function(){
	hideTypes();
	classicalPg.classList.add("visiblepage");
});
electricBtn.addEventListener("click", function(){
	hideTypes();
	electricPg.classList.add("visiblepage");
});

//!!!guitar parts page selection!!!
//when called set display types for all 3 sections to none 
function hideParts () {
	headPg.classList.add("hiddenpage");
	fretbPg.classList.add("hiddenpage");
	bodyPg.classList.add("hiddenpage");
	
	headPg.classList.remove("visiblepage");
	fretbPg.classList.remove("visiblepage");
	bodyPg.classList.remove("visiblepage");
}

//nav buttons show pages when clicking on respective buttons
headBtn.addEventListener("click", function (){
	hideParts();
	headPg.classList.add("visiblepage");
});

fretbBtn.addEventListener("click", function (){
	hideParts();
	fretbPg.classList.add("visiblepage");
});

bodyBtn.addEventListener("click", function (){
	hideParts();
	bodyPg.classList.add("visiblepage");
});


//!!!guitar tutorial page selection!!!
//when called set display types for all 3 sections to none 
function hideTutPgs () {
	guitarPg.classList.add("hiddenpage");
	tabsPg.classList.add("hiddenpage");
	minigamePg.classList.add("hiddenpage");
	
	guitarPg.classList.remove("visiblepage");
	tabsPg.classList.remove("visiblepage");
	minigamePg.classList.remove("visiblepage");
}

//nav buttons show pages when clicking on respective buttons
guitarBtn.addEventListener("click", function (){
	hideTutPgs();
	guitarPg.classList.add("visiblepage");
});

tabsBtn.addEventListener("click", function (){
	hideTutPgs();
	tabsPg.classList.add("visiblepage");
});

minigameBtn.addEventListener("click", function (){
	hideTutPgs();
	minigamePg.classList.add("visiblepage");
});



//guitar thing
const HighE = new Audio("sounds/HighE.mp3");
const B = new Audio("sounds/B.mp3");
const G = new Audio("sounds/G.mp3");
const D = new Audio("sounds/D.mp3");
const A = new Audio("sounds/A.mp3");
const LowE = new Audio("sounds/LowE.mp3");


//mobile guitar functionality
fretboard.addEventListener("click", function (event) {
	const frettedFret = event.target.closest(".fret");
		if (frettedFret){
			//all these console things are just for testing and stuff
			const fretNum = event.target.dataset.fret;
			const whatString = event.target.closest(".string");
			const stringNote = whatString.dataset.string;
			console.log(`ON CLICK, fret number ${fretNum} has been fretted on the ${stringNote} string`);
			textbox.innerHTML = `Played the ${stringNote} string on fret number ${fretNum}!`;
			//gets closest matching element with class string, also to find out which string is played
			//from the whatString const, after finding which string is played, retrieve data value from element with 'string' class to find the open string note
			
			//play the note
			playNote(stringNote, fretNum);
		}
});

const stringKeyMap = {
	"i": "HighE",
	"j": "B",
	"n": "G",
	"o": "D",
	"k": "A",
	"m": "LowE",
};

//default active fret to the open string
var activeFret = 0; 
document.querySelectorAll(`.fret[data-fret="0"]`).forEach(fret=>{
	fret.classList.add("active");
});

function clearActiveFretDisplay(){
	document.querySelectorAll(".fret.active").forEach(fret=>{
		fret.classList.remove("active"); //remove any fret that previously had the active class before assigning the class to a new fret class
	});
}

function updateFretDisplay(fretNum){
	clearActiveFretDisplay();
	document.querySelectorAll(`.fret[data-fret="${fretNum}"]`).forEach(fret=>{
		fret.classList.add("active");
	});
}

//desktop guitar functionality


	
document.addEventListener("keydown", function(event){
	if(!minigamePg.classList.contains("visiblepage")) return;

	const keyPress = event.key.toLowerCase(); //key pressed is letter = turn into lowercase
	const keyFret = parseInt(keyPress, 10); //if key pressed was a number, turn into integer value


	if (keyFret >= 1 && keyFret <= 7) {
		activeFret = keyFret; //turn the activeFret into whatever number key was pressed (from 1-7)
		updateFretDisplay(activeFret);
		activeFretBox.innerHTML = `Current active fret:${activeFret}`;
	}
	if(keyFret == 0) {
		activeFret = 0; //special case if reset to open string
		//when activeFret is the openstring, clear activefretdisplays first then only add active class to data-fret=0 fret classes
		clearActiveFretDisplay();
		document.querySelectorAll(`.fret[data-fret="0"]`).forEach(fret=>{
			fret.classList.add("active");
		});
		activeFretBox.innerHTML = `Current active fret:${activeFret}`;
	}


	//check for which string is played
	if(stringKeyMap[keyPress] && activeFret < 8){
		//if keypressed is any of the string keys AND a fret is active:
		const stringNote = stringKeyMap[keyPress]; //whatever value inside the array gets put inside stringNote
		playNote(stringNote, activeFret);
		textbox.innerHTML = `Played the ${stringNote} string on fret number ${activeFret}!`;
	}
});

function playNote(stringNote, fretNum) {
	//the plan: 
	//depending on which string is played, find that string and retrieve the value, then according to the string played, find the fret its played on and return value
	//corresponding to the fret, pitch of the audio changes via some random formula off claude
	switch (stringNote){
		case "HighE":
			console.log(`playes High E in ${fretNum} fret`);
			const HighEString = HighE.cloneNode();
			HighEString.preservesPitch = false;
			HighEString.playbackRate = Math.pow(2, fretNum / 12);
			HighEString.play();
		break;

		case "B":
			console.log(`playes B in ${fretNum} fret`);
			const BString = B.cloneNode();
			BString.preservesPitch = false;
			BString.playbackRate = Math.pow(2, fretNum / 12);
			BString.play();
		break;

		case "G":
			console.log(`playes G in ${fretNum} fret`);
			const GString = G.cloneNode();
			GString.preservesPitch = false;
			GString.playbackRate = Math.pow(2, fretNum / 12);
			GString.play();
		break;

		case "D":
			console.log(`playes D in ${fretNum} fret`);
			const DString = D.cloneNode();
			DString.preservesPitch = false;
			DString.playbackRate = Math.pow(2, fretNum / 12);
			DString.play();
		break;

		case "A":
			console.log(`playes A in ${fretNum} fret`);
			const AString = A.cloneNode();
			AString.preservesPitch = false;
			AString.playbackRate = Math.pow(2, fretNum / 12);
			AString.play();
		break;

		case "LowE":
			console.log(`playes Low E in ${fretNum} fret`);
			const LowEString = LowE.cloneNode();
			LowEString.preservesPitch = false;
			LowEString.playbackRate = Math.pow(2, fretNum / 12);
			LowEString.play();
		break;

		default:
			console.log("for example nothing");
	}
}

//quiz section
const submitBtn = document.querySelector(".submit-btn");
const clearBtn = document.querySelector(".clear-btn");
const resultBox = document.querySelector(".resultbox");

submitBtn.addEventListener("click", checkAns);

function checkAns(){
	const q1 = document.querySelector("input[name='q1']:checked")?.value;
	const q2 = document.querySelector("input[name='q2']:checked")?.value;
	const q3 = document.querySelector("input[name='q3']:checked")?.value;
	const q4 = document.querySelector("input[name='q4']:checked")?.value;
	const q5 = document.querySelector("input[name='q5']:checked")?.value;

	if (!q1 || !q2 || !q3 || !q4 || !q5) {
		resultBox.innerHTML = "Please answer all questions!";
		return;
	}

	let score = 0;

	if (q1 == "Strings"){
		score++;
	}
	if (q2 == "Electric"){
		score++;
	}
	if (q3 == "Bridge"){
		score++;
	}
	if (q4 == "OpenString"){
		score++;
	}
	if (q5 == "StringHeight"){
		score++;
	}


	resultBox.innerHTML = `You scored ${score} points!`;

	if(score == 5){
		resultBox.innerHTML = "You scored 5 points, a full score!";
	}
}

clearBtn.addEventListener("click", clearQuiz);

function clearQuiz (){
	document.querySelectorAll("input[type='radio']:checked").forEach(radio=>{
		radio.checked = false;
	});

	//clear result box
	resultBox.innerHTML = "";
}

//fullscreen button
const fullscreenBtn = document.querySelector(".fullscrnBtn");

fullscreenBtn.addEventListener("click", toggleFullscreen);

function toggleFullscreen(){
	if (!document.fullscreenElement){
		document.documentElement.requestFullscreen()
	} else {
		document.exitFullscreen();
	}
}

//refresh page button
const refreshBtn = document.querySelector("#refreshBtn");
refreshBtn.addEventListener("click", refreshPage);

function refreshPage (){
	//page refreshes
	hideSections();
	hideTypes();
	hideParts();
	hideTutPgs();

	typesSc.style.display = "block";

	acousticPg.classList.add("visiblepage");
	headPg.classList.add("visiblepage");
	guitarPg.classList.add("visiblepage");

	//quiz reset
	clearQuiz();

	//guitar reset
	activeFret = 0;
	clearActiveFretDisplay();
	document.querySelectorAll(`.fret[data-fret="0"]`).forEach(fret=>{
		fret.classList.add("active");
	});
	activeFretBox.innerHTML = "";
	textbox.innerHTML = "";
}
