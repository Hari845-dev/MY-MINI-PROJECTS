function addTask() {
  const taskInput = document.getElementById('taskInput');
  const taskList = document.getElementById('taskList');
  document.getElementById("container").style.marginTop = "20px";
  
  if (taskInput.value.trim()) {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>${taskInput.value}</span>
      <button class="btn-done" onclick="toggleComplete(this)"> 
 Done
</button>
      <button class="btn-remove" onclick="deleteTask(this)">
  Remove
</button>
    `;
    taskList.appendChild(li);
    taskInput.value = '';
    saveTasks();
  }
}

function toggleComplete(button) {
  const task = button.parentElement;
  const taskList = document.getElementById('taskList');
  
  // Toggle completed class
  task.classList.toggle('completed');
  
  // Move to end if completed
  if (task.classList.contains('completed')) {
    taskList.appendChild(task);
  }
  
  saveTasks();
}

// In saveTasks function
function saveTasks() {
  const tasks = Array.from(document.getElementById('taskList').children)
    .map(li => ({
      text: li.querySelector('span').textContent,
      completed: li.classList.contains('completed'),
      element: li.outerHTML // Save full HTML to preserve order
    }));
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Update task loading logic
window.onload = () => {
  const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
  const taskList = document.getElementById('taskList');
  
  taskList.innerHTML = savedTasks
    .sort((a, b) => a.completed - b.completed)
    .map(task => task.element)
    .join('');
};

function deleteTask(button) {
  button.parentElement.remove();
  saveTasks();
}