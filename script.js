function addTask(){

    const taskInput = document.getElementById("taskInput");
    const taskDate = document.getElementById("taskDate");
    const taskTime = document.getElementById("taskTime");
    const taskList = document.getElementById("taskList");

    if(taskInput.value.trim() === ""){
        alert("Enter a task");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML =
        `${taskInput.value}
        <br>
        Date: ${taskDate.value}
        <br>
        Time: ${taskTime.value}
        <br><br>`;

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";

    completeBtn.onclick = () => {
        li.classList.toggle("completed");
    };

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    editBtn.onclick = () => {
        const newTask = prompt("Edit Task", taskInput.value);
        if(newTask){
            li.firstChild.textContent = newTask;
        }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.onclick = () => {
        li.remove();
    };

    li.appendChild(completeBtn);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
}