
let vaccines = ["polio", "bcg", "covid"];


showVaccines();


function showVaccines() {
    let list = document.getElementById("vaccineList");
    list.innerHTML = "";

    for (let i = 0; i < vaccines.length; i++) {
        let li = document.createElement("li");
        li.innerText = vaccines[i];
        list.appendChild(li);
    }
}


function addVaccine() {
    let input = document.getElementById("vaccineInput").value.toLowerCase().trim();
    let output = document.getElementById("output");

    if (input === "") {
        output.innerText = "❌ Enter a vaccine name";
        output.style.color = "red";
    } else {
        vaccines.push(input);
        output.innerText = "✅ Vaccine added";
        output.style.color = "green";
        showVaccines();
    }
}


function removeVaccine() {
    let input = document.getElementById("vaccineInput").value.toLowerCase()
    let output = document.getElementById("output");

    let index = vaccines.indexOf(input);

    if (index == -1) {
        output.innerText = "❌ Vaccine not found";
        output.style.color = "red";
    } else {
        vaccines.splice(index, 1);
        output.innerText = "🗑️ Vaccine removed";
        output.style.color = "purple";
        showVaccines();
    }
}