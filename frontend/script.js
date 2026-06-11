async function addTask() {

    alert("Add Task Started");

    const title =
        document.getElementById("title").value;

    const description =
        document.getElementById("description").value;

    const token =
        localStorage.getItem("token");

    const res = await fetch(
        "http://localhost:5000/api/tasks",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": token
            },
            body: JSON.stringify({
                title,
                description,
                status: "Pending"
            })
        }
    );

    const data = await res.json();

    alert("Response Received");

    console.log(data);
}
async function loadTasks() {

    const token =
        localStorage.getItem("token");

    const res =
        await fetch(
            "http://localhost:5000/api/tasks",
            {
                headers: {
                    "Authorization": token
                }
            }
        );

    const tasks =
        await res.json();

    const taskList =
        document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(task => {

        taskList.innerHTML += `
        <li>
            <b>${task.title}</b><br>
            ${task.description}<br><br>

            <button onclick="editTask('${task._id}','${task.title}','${task.description}')">
                Edit
            </button>

            <button onclick="deleteTask('${task._id}')">
                Delete
            </button>

            <hr>
        </li>
        `;
    });
}
async function deleteTask(id){

    const token =
        localStorage.getItem("token");

    await fetch(
        `http://localhost:5000/api/tasks/${id}`,
        {
            method:"DELETE",
            headers:{
                "Authorization":token
            }
        }
    );

    alert("Task Deleted");

    loadTasks();
}
async function editTask(id,oldTitle,oldDescription){

    const newTitle =
        prompt("Edit Title", oldTitle);

    const newDescription =
        prompt("Edit Description", oldDescription);

    const token =
        localStorage.getItem("token");

    await fetch(
        `http://localhost:5000/api/tasks/${id}`,
        {
            method:"PUT",

            headers:{
                "Content-Type":"application/json",
                "Authorization":token
            },

            body:JSON.stringify({
                title:newTitle,
                description:newDescription
            })
        }
    );

    alert("Task Updated");

    loadTasks();
}
window.onload = loadTasks;