// app.js

let tasks = [];

// Event listener for form submission to add a task

// Default form handler for adding a task


function addTask(e) {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const endDate = document.getElementById('endDate').value;
    const priority = parseInt(document.getElementById('priority').value);

    const task = {
        id: Date.now(),
        title: title,
        description: description,
        endDate: endDate,
        priority: priority,
        status: "To Do"
    };
    tasks.push(task);
    renderTasks();
    clearForm();
    document.getElementById('taskForm').onsubmit = addTask;
    setButtonText('Add Task');
}

document.getElementById('taskForm').onsubmit = addTask;

// Function to render tasks to the UI


// Function to render tasks in three columns: Added, On Going, Done


function renderTasks(filter = null, sortType = null) {
    const addedList = document.getElementById('added-tasks');
    const ongoingList = document.getElementById('ongoing-tasks');
    const doneList = document.getElementById('done-tasks');
    if (!addedList || !ongoingList || !doneList) return;
    addedList.innerHTML = "";
    ongoingList.innerHTML = "";
    doneList.innerHTML = "";

    // Helper for badge color and text
    function statusBadge(status) {
        if (status === "To Do") return '<span class="badge bg-primary">📝 Added</span>';
        if (status === "Doing") return '<span class="badge bg-warning text-dark">⏳ On Going</span>';
        if (status === "Done") return '<span class="badge bg-success">✅ Done</span>';
        return '';
    }

    // Sorting logic for Added section only
    function sortTasks(tasksArr) {
        if (sortType === 'priority') {
            return [...tasksArr].sort((a, b) => b.priority - a.priority);
        } else if (sortType === 'endDate') {
            return [...tasksArr].sort((a, b) => new Date(a.endDate) - new Date(b.endDate));
        }
        return tasksArr;
    }

    // Group tasks by status
    let addedTasks = tasks.filter(t => t.status === "To Do");
    if (sortType) {
        addedTasks = sortTasks(addedTasks);
    } else {
        // Show newest first
        addedTasks = [...addedTasks].reverse();
    }
    const ongoingTasks = tasks.filter(t => t.status === "Doing");
    const doneTasks = tasks.filter(t => t.status === "Done");

    // Render tasks by status
    addedTasks.forEach(task => {
        if (filter && task.status !== filter) return;
        const taskElement = document.createElement('li');
        taskElement.classList.add('list-group-item', 'd-flex', 'flex-column', 'align-items-start');
        if (task.status === "Done") taskElement.classList.add('completed');
        taskElement.style.transition = "background 0.3s, box-shadow 0.3s";
        taskElement.innerHTML = `
            <div class="mb-1">
              <span class="me-2">${statusBadge(task.status)}</span>
              <strong>${task.title}</strong>
            </div>
            <div class="mb-1 text-muted">${task.endDate}</div>
            <div class="mb-2 small text-secondary">${task.description}</div>
            <span class="button-group d-flex flex-column w-100">
              <button class="btn btn-success btn-custom mb-1" onclick="markComplete(${task.id})">✅ Complete</button>
              <button class="btn btn-info btn-custom mb-1" onclick="markDoing(${task.id})">⏳ On Going</button>
              <button class="btn btn-warning btn-custom mb-1" onclick="editTask(${task.id})">✏️ Edit</button>
              <button class="btn btn-danger btn-custom" onclick="deleteTask(${task.id})">🗑️ Delete</button>
            </span>
        `;
        addedList.appendChild(taskElement);
    });
    ongoingTasks.forEach(task => {
        if (filter && task.status !== filter) return;
        const taskElement = document.createElement('li');
        taskElement.classList.add('list-group-item', 'd-flex', 'flex-column', 'align-items-start');
        if (task.status === "Done") taskElement.classList.add('completed');
        taskElement.style.transition = "background 0.3s, box-shadow 0.3s";
        taskElement.innerHTML = `
            <div class="mb-1">
              <span class="me-2">${statusBadge(task.status)}</span>
              <strong>${task.title}</strong>
            </div>
            <div class="mb-1 text-muted">${task.endDate}</div>
            <div class="mb-2 small text-secondary">${task.description}</div>
            <span class="button-group d-flex flex-column w-100">
              <button class="btn btn-success btn-custom mb-1" onclick="markComplete(${task.id})">✅ Complete</button>
              <button class="btn btn-info btn-custom mb-1" onclick="markDoing(${task.id})">⏳ On Going</button>
              <button class="btn btn-warning btn-custom mb-1" onclick="editTask(${task.id})">✏️ Edit</button>
              <button class="btn btn-danger btn-custom" onclick="deleteTask(${task.id})">🗑️ Delete</button>
            </span>
        `;
        ongoingList.appendChild(taskElement);
    });
    doneTasks.forEach(task => {
        if (filter && task.status !== filter) return;
        const taskElement = document.createElement('li');
        taskElement.classList.add('list-group-item', 'd-flex', 'flex-column', 'align-items-start');
        if (task.status === "Done") taskElement.classList.add('completed');
        taskElement.style.transition = "background 0.3s, box-shadow 0.3s";
        taskElement.innerHTML = `
            <div class="mb-1">
              <span class="me-2">${statusBadge(task.status)}</span>
              <strong>${task.title}</strong>
            </div>
            <div class="mb-1 text-muted">${task.endDate}</div>
            <div class="mb-2 small text-secondary">${task.description}</div>
            <span class="button-group d-flex flex-column w-100">
              <button class="btn btn-success btn-custom mb-1" onclick="markComplete(${task.id})">✅ Complete</button>
              <button class="btn btn-info btn-custom mb-1" onclick="markDoing(${task.id})">⏳ On Going</button>
              <button class="btn btn-warning btn-custom mb-1" onclick="editTask(${task.id})">✏️ Edit</button>
              <button class="btn btn-danger btn-custom" onclick="deleteTask(${task.id})">🗑️ Delete</button>
            </span>
        `;
        doneList.appendChild(taskElement);
    });

    // Update summary bar
    if (document.getElementById('totalTasks')) document.getElementById('totalTasks').textContent = tasks.length;
    if (document.getElementById('doingTasks')) document.getElementById('doingTasks').textContent = tasks.filter(t => t.status === "Doing").length;
    if (document.getElementById('doneTasks')) document.getElementById('doneTasks').textContent = tasks.filter(t => t.status === "Done").length;

    // Scroll to top of Added section after adding
    if (addedList) {
        addedList.scrollTop = 0;
    }
}


// Common sorting logic for Added section
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('commonSort')) {
        document.getElementById('commonSort').onchange = function(e) {
            const sortType = e.target.value === 'none' ? null : e.target.value;
            renderTasks(null, sortType);
        };
    }
    renderTasks();
});





function editTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    document.getElementById('title').value = task.title;
    document.getElementById('endDate').value = task.endDate;
    document.getElementById('description').value = task.description;
    document.getElementById('priority').value = task.priority;

    document.getElementById('taskForm').onsubmit = function(event) {
        event.preventDefault();
        updateTask(taskId);
    };
    setButtonText('Update Task');
}




function updateTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    task.title = document.getElementById('title').value;
    task.endDate = document.getElementById('endDate').value;
    task.description = document.getElementById('description').value;
    task.priority = parseInt(document.getElementById('priority').value);
    renderTasks();
    clearForm();
    document.getElementById('taskForm').onsubmit = addTask;
    setButtonText('Add Task');
}
// Change the button text depending on mode
function setButtonText(text) {
    const btn = document.querySelector('#taskForm button[type="submit"]');
    if (btn) btn.textContent = text;
}



function resetForm() {
    document.getElementById('taskForm').reset();
    document.getElementById('taskForm').onsubmit = addTask;
}

// Function to mark doing
function markDoing(id) {
    const task = tasks.find(task => task.id === id);
    task.status = "Doing";
    renderTasks();
}

// Function to mark task as complete
function markComplete(id) {
    const task = tasks.find(task => task.id === id);
    task.status = "Done";
    renderTasks();
}

// Function to delete a task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

// Function to clear form fields
function clearForm() {
    document.getElementById('title').value = "";
    document.getElementById('description').value = "";
    document.getElementById('endDate').value = "";
    document.getElementById('priority').value = "1";
}
