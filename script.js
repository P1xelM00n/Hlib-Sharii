// 1. Ініціалізація масиву справ
let todos = [];

// Посилання на DOM елементи
const list = document.getElementById('todo-list');
const itemCountSpan = document.getElementById('item-count');
const uncheckedCountSpan = document.getElementById('unchecked-count');

/**
 * КРОК: Завантаження даних
 * Ця функція запускається автоматично при старті
 */
function loadData() {
    const savedTodos = localStorage.getItem('myTodoList');
    
    if (savedTodos) {
        // Якщо в пам'яті вже є збережені справи — беремо їх
        todos = JSON.parse(savedTodos);
    } else {
        // Якщо пам'ять порожня (перший захід) — зчитуємо ті 3 справи, 
        // які ви написали в HTML як заготовку
        const initialItems = list.querySelectorAll('li');
        initialItems.forEach((li, index) => {
            const checkbox = li.querySelector('input[type="checkbox"]');
            const text = li.querySelector('label span').innerText;
            todos.push({
                id: index + 1,
                text: text,
                checked: checkbox.checked
            });
        });
    }
    render();
    updateCounter();
}

/**
 * КРОК: Збереження в LocalStorage
 */
function saveData() {
    localStorage.setItem('myTodoList', JSON.stringify(todos));
}

function newTodo() {
    const title = prompt("Введіть нову справу:");
    
    if (title && title.trim() !== "") {
        const todo = {
            id: Date.now(),
            text: title,
            checked: false
        };
        
        todos.push(todo);
        render();
        updateCounter();
        saveData(); // Зберігаємо зміни
    }
}

function renderTodo(todo) {
    return `
        <li class="list-group-item">
            <input type="checkbox" class="form-check-input me-2" 
                id="${todo.id}" ${todo.checked ? 'checked' : ''} 
                onchange="checkTodo(${todo.id})">
            <label for="${todo.id}">
                <span class="${todo.checked ? 'text-success text-decoration-line-through' : ''}">
                    ${todo.text}
                </span>
            </label>
            <button class="btn btn-danger btn-sm float-end" onclick="deleteTodo(${todo.id})">delete</button>
        </li>
    `;
}

function render() {
    const html = todos.map(todo => renderTodo(todo)).join('');
    list.innerHTML = html;
}

function updateCounter() {
    const totalCount = todos.length;
    const uncheckedCount = todos.filter(todo => !todo.checked).length;

    itemCountSpan.textContent = totalCount;
    uncheckedCountSpan.textContent = uncheckedCount;
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    render();
    updateCounter();
    saveData(); // Зберігаємо зміни
}

function checkTodo(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, checked: !todo.checked };
        }
        return todo;
    });
    render();
    updateCounter();
    saveData(); // Зберігаємо зміни
}

// Запускаємо ініціалізацію при завантаженні скрипта
loadData();