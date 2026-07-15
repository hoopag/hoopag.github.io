const colorArray = ["red", "green", "blue", "pink", "cyan", "purple", "yellow", "orange"];
const dynamicArea = document.querySelector("#dynamicArea");
var idcount=0; //to generate unique id

addBtn=document.querySelector("#addBtn");
addBtn.addEventListener("click",addElement);

remBtn=document.querySelector("#remBtn");
remBtn.addEventListener("click",function(){dynamicArea.replaceChildren();});

function addElement(){ //add a new element, assign new id
	var childCount=dynamicArea.children.length;
	var newDiv = document.createElement('div');
	newDiv.id = 'new-id-'+(idcount++); //increment id
	newDiv.textContent = "id:"+newDiv.id;
	newDiv.className = 'new-class';
	let colorVar=colorArray[idcount%colorArray.length];
	newDiv.style.background = colorVar;
	dynamicArea.appendChild(newDiv);
}

dynamicArea.addEventListener("click",SomeFn);

function SomeFn(evt){
	console.log(this); //see who received.
	var sender=evt.target;
	console.log(sender); //see who is sender
	sender.remove();
}

