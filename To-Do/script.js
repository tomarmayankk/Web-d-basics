let taskInput = document.getElementById("new-task");
let addButton = document.getElementById("add-task-btn");
let taskList = document.getElementById("task-list");

// Create a new task element
function createNewTaskElement(taskString) {
    let listItem = document.createElement("li");
    listItem.textContent = taskString;
    return listItem;
}

// Add task
addButton.addEventListener("click", function () {
    let taskValue = taskInput.value.trim();

    if (taskValue === "") {
        alert("Please enter a task");
        return;
    }

    let listItem = createNewTaskElement(taskValue);
    taskList.appendChild(listItem);

    taskInput.value = ""; // clear input
});
