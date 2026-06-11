const addTaskBtn = document.getElementById("addTaskBtn");
const taskModal = document.getElementById("taskModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const saveTaskBtn = document.getElementById("saveTaskBtn");
const profile = document.getElementsByClassName("profile-pic");
const user = document.getElementById("user");


if (
    localStorage.getItem("isLoggedIn")
    == "true"
) {

    window.location.href ="login.html";

}

addTaskBtn.addEventListener("click", () => {
        loadDependencies();
    taskModal.style.display = "flex";
});

closeModalBtn.addEventListener("click", () => {
    taskModal.style.display = "none";
});

document.getElementById("statusFilter")
.addEventListener("change", applyFilters);

document.getElementById("priorityFilter")
.addEventListener("change", applyFilters);

document.getElementById("taskSearch")
.addEventListener("keyup", applyFilters);

profile[0].addEventListener("click", () => {
    window.location.href = "profile.html";
});

const userdetails =
    JSON.parse(
        localStorage.getItem("user")
    );

user.textContent = userdetails ? userdetails.username : "User";

function loadDependencies() {

    const dependencySelect = document.getElementById("dependency");

    dependencySelect.innerHTML = '<option value="">None</option>';

    const tasks = document.querySelectorAll(".task-card");

    tasks.forEach((task) => {

        const taskTitle =  task.querySelector("h4").innerText;

        const option = document.createElement("option");

        option.value = taskTitle;
        option.textContent = taskTitle;

        dependencySelect.appendChild(option);

    });

}

saveTaskBtn.addEventListener("click", () => {

    const title = document.getElementById("taskTitle").value;
    const description = document.getElementById("taskDescription").value;
    const priority = document.getElementById("taskPriority").value;
    const dueDate = document.getElementById("taskDate").value;
    const status = document.getElementById("taskStatus").value;
    const dependency = document.getElementById("dependency").value;
if (
    dependency !== "" &&
    dependency.trim() === title.trim()
) {

    dependencyMessage.innerHTML = `
<strong>Invalid Dependency</strong><br><br>
A task cannot depend on itself.
`;

dependencyModal.style.display =
"flex";

return;

}
  
    if (dependency !== "") {

    const allTasks =
        document.querySelectorAll(".task-card");

    let dependencyTask = null;

    allTasks.forEach((task) => {

        const taskTitle =
            task.querySelector("h4")
            .innerText
            .trim();

        if (
            taskTitle ===
            dependency.trim()
        ) {

            dependencyTask = task;

        }

    });

    if (dependencyTask) {

        const dependencyStatus =
            dependencyTask.getAttribute(
                "data-status"
            );

        const statusOrder = {
            todo: 1,
            progress: 2,
            review: 3,
            completed: 4
        };

        if (
            statusOrder[status] >
            statusOrder[dependencyStatus]
        ) {

   dependencyMessage.innerHTML = `
<strong>Dependency Rule Violated</strong><br><br>
Task: <b>${dependency}</b><br>
Current Status: <b>${dependencyStatus}</b><br><br>
Please move the dependency task first.`;

dependencyModal.style.display = "flex";

return;
        }

    }

} 


    if (
        title === "" ||
        description === "" ||
        dueDate === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    createTask(
        title,
        description,
        priority,
        dueDate,
        status,
        dependency
    );

    updateDashboard();

    applyFilters();

    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDescription").value = "";
    document.getElementById("taskDate").value = "";
    document.getElementById("dependency").value = "";

    taskModal.style.display = "none";
});


function createTask(
    title,
    description,
    priority,
    dueDate,
    status,
    dependency
) {

    const taskCard =document.createElement("div");

    taskCard.classList.add("task-card");

    taskCard.setAttribute("draggable", "true");

    taskCard.style.display = "block";

    let borderClass = "purple-border";

    if (priority === "High") {
        borderClass = "red-border";
    }

    else if (priority === "Low") {
        borderClass = "green-border";
    }

    taskCard.classList.add(borderClass);

    taskCard.setAttribute("data-status", status);

    taskCard.setAttribute( "data-dependency",
    dependency
);

    taskCard.innerHTML = `

        <div class="task-menu">
            ⋮
        </div>

        <h4>${title}</h4>

        <p>${description}</p>

        <p class="dependency-text"> Depends On: ${dependency || "None"}</p>

        <div class="task-footer">

            <span class="priority ${priority.toLowerCase()}">
                ${priority}
            </span>

            <span class="date">
                📅 ${dueDate}
            </span>

        </div>`;

    


    if (status === "todo") {

        document
            .getElementById("todoTasks")
            .appendChild(taskCard);
    }

    else if (status === "progress") {

        document
            .getElementById("progressTasks")
            .appendChild(taskCard);
    }

    else if (status === "review") {

        document
            .getElementById("reviewTasks")
            .appendChild(taskCard);
    }

    else if (status === "completed") {

        document
            .getElementById("completedTasks")
            .appendChild(taskCard);
    }
}

function updateDashboard() {

    const todo =
        document.querySelectorAll(
            "#todoTasks .task-card"
        ).length;

    const progress =
        document.querySelectorAll(
            "#progressTasks .task-card"
        ).length;

    const review =
        document.querySelectorAll(
            "#reviewTasks .task-card"
        ).length;

    const completed =
        document.querySelectorAll(
            "#completedTasks .task-card"
        ).length;

    const total =
        todo + progress + review + completed;

    const pending =
        todo + progress + review;


  

    document.getElementById("todoCount").innerText = todo;

    document.getElementById("progressCount").innerText =  progress;

    document.getElementById("reviewCount").innerText = review;

    document.getElementById("completedCount").innerText = completed;


  

    document.getElementById("totalTaskscount").innerText = total;

    document.getElementById("completedTaskscount").innerText = completed;

    document.getElementById("pendingTaskscount").innerText = pending;


   

    const highPriority =
        document.querySelectorAll(
            ".priority.high"
        ).length;

    document.getElementById("highPriorityTaskscount").innerText =
        highPriority;
}

updateDashboard();



function applyFilters() {

    const selectedStatus = document.getElementById("statusFilter").value;

    const selectedPriority = document.getElementById("priorityFilter").value;

    const searchText =
        document.getElementById("taskSearch")
        .value
        .toLowerCase();

    const tasks = document.querySelectorAll(".task-card");

    tasks.forEach((task) => {

        const taskPriority =
            task.querySelector(".priority")
            .innerText
            .trim();

        const taskStatus =
            task.getAttribute("data-status");

        const taskTitle =
            task.querySelector("h4")
            .innerText
            .toLowerCase();

        const taskDescription =
            task.querySelector("p")
            .innerText
            .toLowerCase();

        let showTask = true;

        if (
            selectedStatus !== "All status" &&
            taskStatus !== selectedStatus
        ) {
            showTask = false;
        }

        
        if (
            selectedPriority !== "All priority" &&
            taskPriority !== selectedPriority
        ) {
            showTask = false;
        }

        if (
            !taskTitle.includes(searchText) &&
            !taskDescription.includes(searchText)
        ) {
            showTask = false;
        }

        task.style.display =
            showTask ? "block" : "none";

    });

}

const columns = document.querySelectorAll(
    "#todoTasks, #progressTasks, #reviewTasks, #completedTasks"
);

let draggedTask = null;

document.addEventListener("dragstart", (e) => {

    if (
        e.target.classList.contains("task-card")
    ) {
        draggedTask = e.target;
    }

});

document.addEventListener("dragend", () => {

    draggedTask = null;

});

columns.forEach((column) => {

    column.addEventListener("dragover", (e) => {
        e.preventDefault();

    });

 column.addEventListener("drop", (e) => {

    e.preventDefault();

    if (!draggedTask) return;

    const dependency =
        draggedTask.getAttribute(
            "data-dependency"
        );

    const statusOrder = {
        todo: 1,
        progress: 2,
        review: 3,
        completed: 4
    };

    let targetStatus = "";

    if (column.id === "todoTasks") {
        targetStatus = "todo";
    }

    else if (column.id === "progressTasks") {
        targetStatus = "progress";
    }

    else if (column.id === "reviewTasks") {
        targetStatus = "review";
    }

    else if (column.id === "completedTasks") {
        targetStatus = "completed";
    }

    if (dependency && dependency !== "") {

        const allTasks =
            document.querySelectorAll(
                ".task-card"
            );

        let dependencyTask = null;

        allTasks.forEach((task) => {

            const taskTitle =
                task.querySelector("h4")
                .innerText
                .trim();

            if (
                taskTitle ===
                dependency.trim()
            ) {

                dependencyTask = task;

            }

        });

        if (dependencyTask) {

            const dependencyStatus =
                dependencyTask.getAttribute(
                    "data-status"
                );

            if (
                statusOrder[targetStatus] >
                statusOrder[dependencyStatus]
            ) {

                dependencyMessage.innerHTML = ` Please move "${dependency}" first.`;

                dependencyModal.style.display ="flex";

return;

            }

        }

    }

    column.appendChild(draggedTask);

    draggedTask.setAttribute(
        "data-status",
        targetStatus
    );

    updateDashboard();

    applyFilters();

});

});


const logoutBtn = document.getElementById("logoutBtn");

const logoutModal = document.getElementById("logoutModal");

const dependencyModal = document.getElementById("dependencyModal");

const dependencyMessage = document.getElementById("dependencyMessage");

const closeDependencyModal = document.getElementById( "closeDependencyModal");

    closeDependencyModal.addEventListener("click",() => {
         dependencyModal.style.display = "none";

    }
);

const cancelLogout = document.getElementById("cancelLogout");

const confirmLogout = document.getElementById("confirmLogout");

logoutBtn.addEventListener("click", () => {

    logoutModal.style.display = "flex";

});

cancelLogout.addEventListener("click", () => {

    logoutModal.style.display = "none";

});

confirmLogout.addEventListener("click", () => {

     localStorage.removeItem( "isLoggedIn" );

    window.location.href = "login.html";

});

function sendEmail() {

    const title = document.getElementById("taskTitle").value;

    const description = document.getElementById("taskDescription").value;

    const priority = document.getElementById("taskPriority").value;

    const dueDate = document.getElementById("taskDate").value;

    const status = document.getElementById("taskStatus").value;

    const email = document.getElementById("email").value;

    if (
        !title ||
        !description ||
        !priority ||
        !dueDate ||
        !status ||
        !email
    ) {

        alert("Please fill all fields to send email");
        return;

    }

    const templateParams = {

        task_title: title,
        task_description: description,
        task_priority: priority,
        task_Date: dueDate,
        task_status: status,
        to_email: email

    };

    emailjs.send(
        "service_dkim37c",
        "template_pthn11q",
        templateParams
    )

    .then(function (response) {

        alert("Email sent successfully!");

        console.log(
            "SUCCESS!",
            response.status,
            response.text
        );

    })

    .catch(function (error) {

        alert(
            "Failed to send email. Please try again."
        );

        console.log(
            "FAILED...",
            error
        );

    });

}