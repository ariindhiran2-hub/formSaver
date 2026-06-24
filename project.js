var submit = document.getElementById("submitBtn");
var namew = document.getElementById("username");
var number = document.getElementById("num");
var email = document.getElementById("email");

var male = document.getElementById("male");
var female = document.getElementById("female");
var others = document.getElementById("other");

var course = document.getElementById("course");
var table = document.getElementById("tab1");
var tbody = document.querySelector("#tab1 tbody");

function saveData() {
    var rows = [];
    var trs = tbody.querySelectorAll("tr");
    for (var i = 0; i < trs.length; i++) {
        var tds = trs[i].querySelectorAll("td");
        rows.push({
            name: tds[0].textContent,
            email: tds[1].textContent,
            number: tds[2].textContent,
            gender: tds[3].textContent,
            course: tds[4].textContent
        });
    }
    localStorage.setItem("formData", JSON.stringify(rows));
}

function loadData() {
    var saved = localStorage.getItem("formData");
    if (saved) {
        var rows = JSON.parse(saved);
        for (var i = 0; i < rows.length; i++) {
            addRow(rows[i].name, rows[i].email, rows[i].number, rows[i].gender, rows[i].course);
        }
    }
}

function addRow(name, email, number, gender, course) {
    var tr = document.createElement("tr");
    tr.innerHTML =
        "<td>" + name + "</td>" +
        "<td>" + email + "</td>" +
        "<td>" + number + "</td>" +
        "<td>" + gender + "</td>" +
        "<td>" + course + "</td>";

    var delTd = document.createElement("td");
    var delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", function () {
        tr.remove();
        saveData();
    });
    delTd.appendChild(delBtn);
    tr.appendChild(delTd);

    tbody.appendChild(tr);
}

submit.addEventListener("click", function (event) {
    event.preventDefault();

    var gender = "";
    if (male.checked) {
        gender = male.value;
    } else if (female.checked) {
        gender = female.value;
    } else if (others.checked) {
        gender = others.value;
    }

    if (namew.value.trim() === "" || email.value.trim() === "" || number.value.trim() === "" || gender === "" || course.value === "") {
        alert("Please fill all fields!");
        return;
    }

    addRow(namew.value, email.value, number.value, gender, course.value);
    saveData();

    namew.value = "";
    email.value = "";
    number.value = "";
    course.selectedIndex = 0;
    male.checked = false;
    female.checked = false;
    others.checked = false;
});

loadData();
