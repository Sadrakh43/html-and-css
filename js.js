
const infoButton = document.querySelector(".btn-info");

infoButton.addEventListener("click", function () {
    const nameInput = document.getElementById("Name").value.trim();
    const majorInput = document.getElementById("Major").value.trim();

    if (nameInput === "" || majorInput === "") {
        alert("Please enter your name and major ya.😊👌");
    } else {
        
        console.log("Data valid:", nameInput, majorInput);
    }
});
let judul = document.getElementsByTagName("h1")[0];
judul.style.display = "inline-block";
judul.style.borderBottom = "3px solid red";

judul.onclick = function () {
    if (judul.style.borderBottomColor === "blue") {
        judul.style.borderBottomColor = "red";
    } else {
        judul.style.borderBottomColor = "blue";
    }
};


let kotak = document.getElementsByClassName("user-info-bar")[0];
let tombol = document.getElementsByClassName("btn-info")[0];
let tulisan = document.createElement("p");

tulisan.style.marginTop = "10px";
tulisan.style.fontSize = "13px";

tombol.onclick = function () {
    let nama = document.getElementById("Name").value;
    let jurusan = document.getElementById("Major").value;

    if (nama === "" || jurusan === "") {
        alert("Please enter your name and major.");
        tulisan.innerHTML = "";
    } else {
        tulisan.innerHTML = "Hello " + nama + "😁 ! Wow !! Your major is " + jurusan + "😍.";
        kotak.appendChild(tulisan);
    }
};

let female = document.getElementById("Female");
let male = document.getElementById("Male");

let labelFemale = document.getElementsByClassName("option-label")[0];
let labelMale = document.getElementsByClassName("option-label")[1];

female.onclick = function () {
    labelFemale.style.backgroundColor = "lightgreen";
    labelMale.style.backgroundColor = "";
};

male.onclick = function () {
    labelMale.style.backgroundColor = "lightgreen";
    labelFemale.style.backgroundColor = "";
};


let kotakDetails = document.getElementsByClassName("fieldset-details")[0];
let teksGrade = document.createElement("p");
teksGrade.style.marginTop = "12px";
teksGrade.style.fontSize = "12.5px";
teksGrade.innerHTML = "Your current grade is: " + document.getElementById("Grade").value;
kotakDetails.appendChild(teksGrade);

function cekGrade() {
    let grade = document.getElementById("Grade").value;
    teksGrade.innerHTML = "Your current grade is: " + grade;
}

document.getElementById("Grade").onchange = cekGrade;



let kotakQuestions = document.getElementsByClassName("fieldset-questions")[0];


let teksKarakter = document.createElement("p");
let teksHari = document.createElement("p");
let teksSemester = document.createElement("p");
let teksMatkul = document.createElement("p");

// Atur jarak & ukuran huruf keempat paragraf
teksKarakter.style.marginTop = "10px";
teksKarakter.style.fontSize = "12.5px";

teksHari.style.marginTop = "10px";
teksHari.style.fontSize = "12.5px";

teksSemester.style.marginTop = "10px";
teksSemester.style.fontSize = "12.5px";

teksMatkul.style.marginTop = "10px";
teksMatkul.style.fontSize = "12.5px";


teksKarakter.innerHTML = "Characters typed: 0";
teksSemester.innerHTML = "Your semester evaluation: " + document.getElementById("Semester").value;

kotakQuestions.appendChild(teksKarakter);
kotakQuestions.appendChild(teksHari);
kotakQuestions.appendChild(teksSemester);
kotakQuestions.appendChild(teksMatkul);



function hitungKarakter() {
    let isi = document.getElementById("Comments").value;
    teksKarakter.innerHTML = "Characters typed: " + isi.length;
}

document.getElementById("Comments").onkeyup = hitungKarakter;


function cekHari() {
    let hari = "";

    if (document.getElementById("Monday").checked === true) {
        hari = "Monday";
    } else if (document.getElementById("Tuesday").checked === true) {
        hari = "Tuesday";
    } else if (document.getElementById("Wednesday").checked === true) {
        hari = "Wednesday";
    } else if (document.getElementById("Thursday").checked === true) {
        hari = "Thursday";
    } else if (document.getElementById("Friday").checked === true) {
        hari = "Friday";
    }

    teksHari.innerHTML = "You selected " + hari + "!";
}

document.getElementById("Monday").onclick = cekHari;
document.getElementById("Tuesday").onclick = cekHari;
document.getElementById("Wednesday").onclick = cekHari;
document.getElementById("Thursday").onclick = cekHari;
document.getElementById("Friday").onclick = cekHari;


function cekSemester() {
    let semester = document.getElementById("Semester").value;
    teksSemester.innerHTML = "Your semester evaluation 🥰:  " + semester;
}

document.getElementById("Semester").onchange = cekSemester;


function cekMatkul() {
    if (this.checked === true) {
        teksMatkul.innerHTML = "You selected <b>" + this.value + "</b> subject.";
    } else {
        teksMatkul.innerHTML = "";
    }
}

document.getElementById("Web").onclick = cekMatkul;
document.getElementById("Python").onclick = cekMatkul;
document.getElementById("English").onclick = cekMatkul;
document.getElementById("Math").onclick = cekMatkul;

document.getElementById("Web").onclick = cekMatkul;
document.getElementById("Python").onclick = cekMatkul;
document.getElementById("English").onclick = cekMatkul;
document.getElementById("Math").onclick = cekMatkul;