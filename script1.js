const compBtn = document.getElementById("compare-btn");
// const expArr = new Array["expOutput", "source"];
// console.log(expArr);
const clearBtn = document.getElementById("clear-btn");


compBtn.addEventListener("click", function() {
    let expOutput = document.getElementById("expected").value;
    let actOutput = document.getElementById("actual").value;

    const expLines = expOutput.split("\n").map(line => line.toLowerCase());
    const actLines = actOutput.split("\n").map(line => line.toLowerCase());
    // I am splitting with a new line
    const result = document.getElementById("result");
    result.InnerHTML = "";

    for (let i = 0; i < expLines.length; i++) {
        const notFound = document.createElement("li");
        if (expLines[i] === actLines[i]) {
            //const notFound = document.createElement("li");
            notFound.textContent = "No differences found";
            result.appendChild(notFound);
        } else {
            const found = document.getElementById("ol");
            found.textContent = `The words that are different and added: < ${expOutput[i]} \n > ${actOutput[i]}`;
            result.appendChild(found);
        } 
    }
    // for (let i = 0; i < expOutput.length; i++) {
    //     console.log(`Expected: ${i}`);
    // }
    // console.log(expOutput);
})

clearBtn.addEventListener("click", function(){
    document.getElementById("expected").value = " ";
    document.getElementById("actual").value = " ";
    document.getElementById("result").innerHTML = " ";
})