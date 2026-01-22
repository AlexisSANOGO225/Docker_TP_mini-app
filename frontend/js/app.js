const API_URL = 'http://localhost:3000/tasks';

let isVisible = true;

function toggleTasks() {
    const list = document.getElementById('task-list');
    const btn = document.getElementById('toggle-btn');

    const isHidden = list.style.display == 'none';

    if (isHidden) {
        list.style.display = 'block';
        btn.textContent = 'Cacher la liste';
        fetchTasks();
    } else {
        list.style.display = 'none';
        btn.textContent = 'Afficher la liste';
    }

    isVisible = !isVisible;
}

// Charger toutes les tâches
function fetchTasks() {
    fetch(API_URL)
    .then(res => res.json())
    .then(tasks => {
        const list = document.getElementById('task-list');
        list.innerHTML = '';

        tasks.forEach(task => {
            const li = document.createElement('li');

            li.innerHTML = `
                <span>${task.name}</span>
                <button onclick='editTask("${task._id}", ${JSON.stringify(task.name)})'>Éditer</button>
                <button onclick='deleteTask("${task._id}")'>Supprimer</button>
            `;

            list.appendChild(li);
        })
    })
}

function addTask() {
    const input = document.getElementById('task-input');
    const name = input.value;

    if (!name) return alert("Veuillez saisir une tâche")
    
    fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name })
    })
    .then(() => {
        input.value = '';
        fetchTasks();
    });
}

function deleteTask(id) {
    fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    })
    .then(() => fetchTasks());
}

function editTask(id, currentName) {
    const newName = prompt("Modifier la tâche : ", currentName);

    if (!newName) return;

    fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newName })
    })
    .then(() => fetchTasks());
}