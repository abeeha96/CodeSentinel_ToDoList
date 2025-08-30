const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const clearBtn = document.getElementById('clearBtn');
const toast = document.getElementById('toast');

document.addEventListener('DOMContentLoaded', loadTasks);
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});
clearBtn.addEventListener('click', clearAllTasks);

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    showToast("Please enter a task!");
    return;
  }

  const li = createTaskElement(taskText);
  taskList.appendChild(li);
  saveTaskToLocalStorage(taskText);
  showToast("Task added!");

  taskInput.value = "";
  toggleClearBtn();
}

function createTaskElement(text) {
  const li = document.createElement('li');
  li.textContent = text;

  const btnContainer = document.createElement('div');

  const editBtn = document.createElement('button');
  editBtn.innerHTML = '<i class="fas fa-edit"></i>';
  editBtn.onclick = function() {
    const newTask = prompt("Edit your task:", text);
    if (newTask && newTask.trim() !== "") {
      updateTaskInLocalStorage(text, newTask);
      li.firstChild.textContent = newTask;
      showToast("Task updated!");
    }
  };

  const deleteBtn = document.createElement('button');
  deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
  deleteBtn.onclick = function() {
    taskList.removeChild(li);
    removeTaskFromLocalStorage(text);
    showToast("Task deleted!");
    toggleClearBtn();
  };

  btnContainer.appendChild(editBtn);
  btnContainer.appendChild(deleteBtn);
  li.appendChild(btnContainer);

  return li;
}

function saveTaskToLocalStorage(task) {
  let tasks = getTasksFromLocalStorage();
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function getTasksFromLocalStorage() {
  return localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')) : [];
}

function loadTasks() {
  const tasks = getTasksFromLocalStorage();
  tasks.forEach(task => {
    const li = createTaskElement(task);
    taskList.appendChild(li);
  });
  toggleClearBtn();
}

function removeTaskFromLocalStorage(task) {
  let tasks = getTasksFromLocalStorage();
  tasks = tasks.filter(t => t !== task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function updateTaskInLocalStorage(oldTask, newTask) {
  let tasks = getTasksFromLocalStorage();
  const index = tasks.indexOf(oldTask);
  if (index !== -1) {
    tasks[index] = newTask;
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }
}

function clearAllTasks() {
  taskList.innerHTML = '';
  localStorage.removeItem('tasks');
  showToast("All tasks cleared!");
  toggleClearBtn();
}

function toggleClearBtn() {
  clearBtn.style.display = taskList.children.length > 0 ? 'block' : 'none';
}

function showToast(message) {
  toast.textContent = message;
  toast.style.display = 'block';
  setTimeout(() => {
    toast.style.display = 'none';
  }, 2000);
}
