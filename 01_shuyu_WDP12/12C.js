const submitBtn = document.querySelector("#submitBtn");
submitBtn.addEventListener("click", CheckAns);
const scorebox = document.querySelector("#scorebox");
var q1,q2,q3,score=0;

function CheckAns(){
	score=0; //reset score before calculating score
	
	q1=document.querySelector("input[name='q1']:checked").value;
	console.log(q1); //check q1 value retrieved
	if(q1=="Tokyo")score++;
	
	//read the value of the selected radio button for q2
	q2=document.querySelector("input[name='q2']:checked").value;
	console.log(q2); //check q2 value retrieved
	if(q2=="Red")score++;	
	
	//read the value of the selected radio button for q3
	q3=document.querySelector("input[name='q3']:checked").value;
	console.log(q3); //check q3 value retrieved
	if(q3=="7")score++;
	
	
	scorebox.innerHTML = "Score: " + score;
}