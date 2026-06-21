function addStudent() {
  let name = document.getElementById("name").value;
  let list = document.getElementById("list");

  if (name === "") {
    alert("Please enter student name");
    return;
  }

  let li = document.createElement("li");

  li.innerHTML =
    name +
    " <button onclick='editStudent(this)'>Edit</button>" +
    " <button onclick='this.parentElement.remove()'>Delete</button>";

  list.appendChild(li);

  document.getElementById("name").value = "";
}

// Edit student
function editStudent(btn) {
  let newName = prompt("Enter new name:");
  if (newName !== "" && newName !== null) {
    btn.parentElement.firstChild.textContent = newName;
  }
}

// Search student
function searchStudent() {
  let input = document.querySelector("input").value.toLowerCase();
  let items = document.querySelectorAll("#list li");

  items.forEach(li => {
    li.style.display = li.textContent.toLowerCase().includes(input)
      ? ""
      : "none";
  });
}