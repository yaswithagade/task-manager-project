// =================================================================
// PART 1: Getting HTML Elements and Initial Setup
// =================================================================

const taskInput = document.getElementById('task-input');
const addButton = document.getElementById('add-button');
const taskList = document.getElementById('task-list');
const completedCountSpan = document.getElementById('completed-count');
const totalCountSpan = document.getElementById('total-count');

// =================================================================
// PART 2: Core Functions (Add, Delete, Toggle Complete)
// =================================================================

function addTask() {
    const taskText = taskInput.value.trim();

    // 1. Basic check: Do nothing if the input is empty
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    // 2. Create the new list item (li)
    const listItem = document.createElement('li');
    
    // Set the HTML content for the new task
    listItem.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-button">X</button>
    `;

    // 3. Add event listeners to the new task item

    // A. Toggle Complete/Incomplete on the whole item 👈 REVERTED TO ORIGINAL, CORRECT LINE
    listItem.addEventListener('click', toggleComplete);

    // B. Delete the task (select the delete button inside the li)
    const deleteButton = listItem.querySelector('.delete-button');
    deleteButton.addEventListener('click', deleteTask);

    // 4. Add the new item to the main list
    taskList.appendChild(listItem);

    // 5. Cleanup and Persistence
    taskInput.value = '';
    saveTasks(); // Save to local storage
    updateCounts(); // Update the tracker
}


function toggleComplete(event) {
    // 👈 REVERTED TO ORIGINAL, CORRECT LOGIC:
    // Only toggle if the target is NOT the delete button, 
    // otherwise the delete button's event takes precedence.
    if (event.target.tagName !== 'BUTTON') { 
        event.currentTarget.classList.toggle('completed');
        saveTasks(); // Save to local storage
        updateCounts(); // Update the tracker count
    }
}

function deleteTask(event) {
    // Get the parent <li> element of the button and remove it
    event.target.parentElement.remove();
    saveTasks(); // Save to local storage
    updateCounts(); // Update the tracker count
}

function updateCounts() {
    const allTasks = taskList.querySelectorAll('li');
    const completedTasks = taskList.querySelectorAll('.completed');

    // Update the HTML spans with the new numbers
    totalCountSpan.textContent = allTasks.length;
    completedCountSpan.textContent = completedTasks.length;
}

// =================================================================
// PART 3: Persistence (Local Storage) & Initialization
// =================================================================

function saveTasks() {
    const tasks = [];
    taskList.querySelectorAll('li').forEach(item => {
        tasks.push({
            text: item.querySelector('span').textContent,
            completed: item.classList.contains('completed')
        });
    });
    // Convert the JavaScript array into a string and save it
    localStorage.setItem('tasks', JSON.stringify(tasks));
}


function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    
    if (savedTasks) {
        // Convert the string back into a JavaScript array/object
        const tasks = JSON.parse(savedTasks);
        
        tasks.forEach(task => {
            // Recreate the list item for each saved task
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <span>${task.text}</span>
                <button class="delete-button">X</button>
            `;

            // Apply 'completed' class if it was saved as complete
            if (task.completed) {
                listItem.classList.add('completed');
            }

            // Re-attach all necessary event listeners (Important!) 👈 REVERTED TO ORIGINAL, CORRECT LINE
            listItem.addEventListener('click', toggleComplete);
            const deleteButton = listItem.querySelector('.delete-button');
            deleteButton.addEventListener('click', deleteTask);

            taskList.appendChild(listItem);
        });
    }
    updateCounts();
}

// Event listener for the "Add Task" button and Enter key
addButton.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

// Run this function once when the page first loads!
loadTasks();
