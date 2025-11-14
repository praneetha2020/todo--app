function addTask() {
    const taskText = document.getElementById("taskInput").value;
    const dateTime = document.getElementById("dateTimeInput").value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const listItem = document.createElement("li");

    listItem.innerHTML = `
        <div>
            <strong>${taskText}</strong><br>
            <small>${dateTime}</small>
        </div>

        <div class="buttons">
            <button onclick="completeTask(this)">✔</button>
            <button onclick="editTask(this)">✎</button>
            <button onclick="deleteTask(this)">🗑</button>
        </div>
    `;

    document.getElementById("taskList").appendChild(listItem);

    document.getElementById("taskInput").value = "";
    document.getElementById("dateTimeInput").value = "";
}

function completeTask(button) {
    const listItem = button.parentElement.parentElement;
    listItem.classList.toggle("completed");
}

function editTask(button) {
    const listItem = button.parentElement.parentElement;

    const oldText = listItem.querySelector("strong").innerText;
    const newText = prompt("Edit your task:", oldText);

    if (newText !== null && newText.trim() !== "") {
        listItem.querySelector("strong").innerText = newText;
    }
}

function deleteTask(button) {
    const listItem = button.parentElement.parentElement;
    listItem.remove();
}
