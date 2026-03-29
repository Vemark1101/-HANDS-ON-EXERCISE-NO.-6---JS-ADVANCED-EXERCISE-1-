const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const btn4 = document.getElementById("btn4");
const btn5 = document.getElementById("btn5");

const tbl = document.getElementById("tblNumbers");

let total = 0;
let highest = 0;
let lowest = 0;
let numbersArr = new Array();
let isTotalClicked = false;
let isHighLowClicked = false;

function insertNumber() {
    const txtNumber = document.getElementById("txtNum").value;

    let num;
    let regex = /^[0-9]+$/;

    if (txtNumber.match(regex)) {
        num = parseInt(txtNumber);
        numbersArr.push(num);
        document.getElementById("txtNum").value = "";
    } else {
        alert("Please input a positive number");
        document.getElementById("txtNum").value = "";
        return;
    }

    iterateNumbers();
}

btn1.addEventListener("click", () => {
    insertNumber();
});

document.getElementById("txtNum").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        insertNumber();
    }
});

btn2.addEventListener("click", () => {
    document.getElementById("txtNum").value = "";
});

btn3.addEventListener("click", () => {
    numbersArr = [];
    total = 0;
    highest = 0;
    lowest = 0;
    isTotalClicked = false;
    isHighLowClicked = false;

    while (tbl.hasChildNodes()) {
        tbl.removeChild(tbl.firstChild);
    }

    document.getElementById("btn4").style.display = "none";
    document.getElementById("btn5").style.display = "none";
    document.getElementById("sortLabel").style.display = "none";
    document.getElementById("sortSelect").style.display = "none";
});

btn4.addEventListener("click", () => {
    isTotalClicked = true;
    iterateNumbers();
});

btn5.addEventListener("click", () => {
    isHighLowClicked = true;
    iterateNumbers();
});

document.getElementById("sortSelect").addEventListener("change", () => {
    iterateNumbers();
});

function deleteNumber(i) {
    numbersArr.splice(i, 1);
    iterateNumbers();
}

function editNumber(i) {
    const editTxt = prompt("Enter new number: ", numbersArr[i]);
    const regex = /^[0-9]+$/;

    if (editTxt == null || editTxt == "") {
        alert("You did not input a new value!");
    } else {
        if (editTxt.match(regex)) {
            numbersArr[i] = parseInt(editTxt);
            iterateNumbers();
        } else {
            alert("You did not input a valid number!");
        }
    }
}

function sortNumbers() {
    const sortValue = document.getElementById("sortSelect").value;

    if (sortValue == "ascending") {
        numbersArr.sort(function(a, b) {
            return a - b;
        });
    } else if (sortValue == "descending") {
        numbersArr.sort(function(a, b) {
            return b - a;
        });
    }
}

function iterateNumbers() {
    while (tbl.hasChildNodes()) {
        tbl.removeChild(tbl.firstChild);
    }

    if (!(numbersArr.length == 0)) {
        total = 0;
        highest = numbersArr[0];
        lowest = numbersArr[0];

        sortNumbers();

        for (let i = 0; i < numbersArr.length; i++) {
            const tr = document.createElement("tr");
            const td1 = document.createElement("td");
            const td2 = document.createElement("td");
            const td3 = document.createElement("td");
            const td4 = document.createElement("td");
            const btnDelete = document.createElement("button");
            const btnEdit = document.createElement("button");

            td1.style.width = "70px";
            td1.innerHTML = numbersArr[i];

            td2.style.width = "70px";

            if (numbersArr[i] % 2 == 0) {
                td2.style.color = "green";
                td2.innerHTML = "EVEN";
            } else {
                td2.style.color = "blue";
                td2.innerHTML = "ODD";
            }

            btnDelete.setAttribute("onclick", `deleteNumber(${i})`);
            btnDelete.innerHTML = "Remove";

            btnEdit.setAttribute("onclick", `editNumber(${i})`);
            btnEdit.innerHTML = "Edit";

            td3.appendChild(btnDelete);
            td4.appendChild(btnEdit);

            tr.appendChild(td1);
            tr.appendChild(td2);
            tr.appendChild(td3);
            tr.appendChild(td4);

            tbl.appendChild(tr);

            total += numbersArr[i];

            if (numbersArr[i] > highest) {
                highest = numbersArr[i];
            }

            if (numbersArr[i] < lowest) {
                lowest = numbersArr[i];
            }
        }

        if (!(numbersArr.length == 0)) {
            document.getElementById("btn4").style.display = "inline";
            document.getElementById("btn5").style.display = "inline";
            document.getElementById("sortLabel").style.display = "inline";
            document.getElementById("sortSelect").style.display = "inline";
        }

        if (isTotalClicked) {
            const trTotal = document.createElement("tr");
            const tdTotalLabel = document.createElement("td");
            const tdTotalValue = document.createElement("td");

            tdTotalLabel.style.fontWeight = "bold";
            tdTotalLabel.style.paddingTop = "10px";
            tdTotalLabel.innerHTML = "TOTAL";

            tdTotalValue.style.textDecoration = "underline";
            tdTotalValue.style.paddingTop = "10px";
            tdTotalValue.innerHTML = total;

            trTotal.appendChild(tdTotalLabel);
            trTotal.appendChild(tdTotalValue);
            tbl.appendChild(trTotal);
        }

        if (isHighLowClicked) {
            const trHighest = document.createElement("tr");
            const tdHighestLabel = document.createElement("td");
            const tdHighestValue = document.createElement("td");

            tdHighestLabel.style.fontWeight = "bold";
            tdHighestLabel.style.paddingTop = "10px";
            tdHighestLabel.innerHTML = "HIGHEST";

            tdHighestValue.style.textDecoration = "underline";
            tdHighestValue.style.paddingTop = "10px";
            tdHighestValue.innerHTML = highest;

            trHighest.appendChild(tdHighestLabel);
            trHighest.appendChild(tdHighestValue);
            tbl.appendChild(trHighest);

            const trLowest = document.createElement("tr");
            const tdLowestLabel = document.createElement("td");
            const tdLowestValue = document.createElement("td");

            tdLowestLabel.style.fontWeight = "bold";
            tdLowestLabel.style.paddingTop = "10px";
            tdLowestLabel.innerHTML = "LOWEST";

            tdLowestValue.style.textDecoration = "underline";
            tdLowestValue.style.paddingTop = "10px";
            tdLowestValue.innerHTML = lowest;

            trLowest.appendChild(tdLowestLabel);
            trLowest.appendChild(tdLowestValue);
            tbl.appendChild(trLowest);
        }
    } else {
        total = 0;
        highest = 0;
        lowest = 0;
        document.getElementById("btn4").style.display = "none";
        document.getElementById("btn5").style.display = "none";
        document.getElementById("sortLabel").style.display = "none";
        document.getElementById("sortSelect").style.display = "none";
    }
}
