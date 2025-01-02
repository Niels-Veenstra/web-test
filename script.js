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
	var input_nr = document.getElementById("inputNr").value;
	var answer = document.getElementById("answer").value;
	if (input_nr === "1") {
		if(answer === "correct"){
			window.location.href = "correct_answer.html";
		}else {
			window.location.href = "wrong_answer.html";
		}
	} else {
		window.location.href = "wrong_inputnr.html";
	}
	return false; // Prevent form submission
}