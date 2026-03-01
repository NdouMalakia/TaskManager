const taskInput = document.getElementById("taskInput");
const timeInput = document.getElementById("timeInput");
const taskList = document.getElementById("taskList");
const alarmSound = document.getElementById("alarmSound");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.textContent = `${task.text} ⏰ ${task.time}`;

        if (task.completed) {
            li.classList.add("completed");
        }

        li.onclick = () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";
        deleteBtn.onclick = (e) => {
            e.stopPropagation();
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        };

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

function addTask() {
    const text = taskInput.value.trim();
    const time = timeInput.value;

    if (text === "" || time === "") {
        alert("Please enter task and time");
        return;
    }

    tasks.push({
        text,
        time,
        completed: false,
        alerted: false
    });

    taskInput.value = "";
    timeInput.value = "";
    saveTasks();
    renderTasks();
}

// ⏰ CHECK TIME EVERY SECOND
setInterval(() => {
    const now = new Date();
    const currentTime = now.toTimeString().slice(0,5);

    tasks.forEach(task => {
        if (
            task.time === currentTime &&
            !task.completed &&
            !task.alerted
        ) {
            alarmSound.play();
            alert(`⏰ Reminder: ${task.text}`);
            task.alerted = true;
            saveTasks();
        }
    });
}, 1000);

renderTasks();