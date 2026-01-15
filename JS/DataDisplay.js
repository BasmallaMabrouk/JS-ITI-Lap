function addData() {
    let name = document.getElementById("name").value;
    let age = Number(document.getElementById("age").value);
    let email = document.getElementById("email").value;
    let error = document.getElementById("error");

    error.innerHTML = "";

    if (name === "" || age === "" || email === "") {
        error.innerHTML = "All fields are required";
        return;
    }

    if (isNaN(age) || age <= 0) {
        error.innerHTML = "Age must be a number";
        return;
    }

    let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email)) {
        error.innerHTML = "Invalid email format";
        return;
    }

    let table = document.getElementById("dataTable");
    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = age;
    row.insertCell(2).innerHTML = email;

    resetForm();
}
