//let rnd_value;

function downloadFile() {
	// Path to the file in the folder
	let randomNumber = Math.floor(Math.random() * 3) + 1;
	// Create the file name
	let fileName = "input" + randomNumber + ".txt";
	// Create a link element
	let link = document.createElement("a");
	// Set the download attribute with the file name
	link.download = fileName.split('/').pop();
	// Set the href attribute to the file path
	link.href = fileName;
	// Append the link to the body
	document.body.appendChild(link);
	// Programmatically click the link to trigger the download
	link.click();
	// Remove the link from the document
	document.body.removeChild(link);
}
function validateInput() {
	//var input_nr = document.getElementById("inputNr").value;
	var answer = document.getElementById("answer").value;
	console.log(goal);
	console.log(answer);
	if (answer == corr_res) {
		//if(answer === "correct"){
			window.location.href = "correct_answer.html";
		//}else {
		//	window.location.href = "wrong_answer.html";
		//}
		alert("corr ans");
	} else {
		window.location.href = "wrong_answer.html";
		alert("wrong ans");
	}
	return false; // Prevent form submission
}
function showValue() {
	goal = Math.floor(Math.random() * 901) + 100;
	mem = [];
	for (let i = 0; i <= goal; i++) {
		mem[i] = [];
		for (let j = 0; j < coins.length; j++) {
			mem[i][j] = 0;
		}
	}

	document.getElementById("puzzel_input").innerText = goal;
	corr_res = ways(goal, coins.length - 1);
	document.getElementById("output").innerText = corr_res;
	//console.log("output: %d", corr_res);
	//console.log(coins.length);
	//console.log(mem);
}

var coins = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 20000, 50000];

function ways(t, c) {
	if (c <= 0) return 1;
	var w = 0;
	if (mem[t][c] != 0) {
		return mem[t][c];

	}

	while (t >= 0) {
		mem[t][c-1] = ways(t, c - 1);
		w += mem[t][c-1];
		t -= coins[c];
	}
	return w;
}

window.onload = showValue;