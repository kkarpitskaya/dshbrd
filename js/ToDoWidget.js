import { UIComponent } from './UIComponent.js';

export class ToDoWidget extends UIComponent {
    constructor(config = {}) {
        super(config);
        this.tasks = [];
        console.log('✅ Список дел создан');
    }

    render() {
        super.render();
        this.renderContent();
        return this.element;
    }

    renderContent() {
        const content = this.element.querySelector('.widget-content');
        content.innerHTML = `
            <div class="todo-container">
                <div class="todo-input-group">
                    <input type="text" class="todo-input" placeholder="Какую задачу добавить?">
                    <button class="todo-add-btn">Добавить задачу</button>
                </div>
                <ul class="todo-list"></ul>
            </div>
        `;
        
        this.setupEventListeners();
        this.updateTaskList();
    }

    setupEventListeners() {
        const input = this.element.querySelector('.todo-input');
        const addBtn = this.element.querySelector('.todo-add-btn');

        addBtn.addEventListener('click', () => {
            console.log('➕ Добавь задачу');
            this.addTask();
        });

        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                console.log('Enter в поле ввода todo');
                this.addTask();
            }
        });

        
        const list = this.element.querySelector('.todo-list');
        list.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-task')) {
                const taskId = e.target.closest('.todo-item').dataset.taskId;
                console.log('🗑️ Удалить задачу:', taskId);
                this.removeTask(taskId);
            } else if (e.target.type === 'checkbox') {
                const taskId = e.target.closest('.todo-item').dataset.taskId;
                console.log('✅ Выполнить задачу:', taskId);
                this.toggleTask(taskId);
            }
        });
    }

    addTask() {
        const input = this.element.querySelector('.todo-input');
        const text = input.value.trim();

        if (text) {
            const task = {
                id: `task-${Date.now()}`,
                text: text,
                completed: false
            };

            this.tasks.push(task);
            input.value = '';
            this.updateTaskList();
            console.log('✅ Задача добавлена:', text);
        }
    }

    removeTask(taskId) {
        this.tasks = this.tasks.filter(task => task.id !== taskId);
        this.updateTaskList();
    }

    toggleTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.completed = !task.completed;
            this.updateTaskList();
        }
    }

    updateTaskList() {
        const list = this.element.querySelector('.todo-list');
        list.innerHTML = '';

        if (this.tasks.length === 0) {
            list.innerHTML = '<li class="empty-message">Задач нет</li>';
            return;
        }

        this.tasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `todo-item ${task.completed ? 'completed' : ''}`;
            li.dataset.taskId = task.id;
            li.innerHTML = `
                <input type="checkbox" ${task.completed ? 'checked' : ''}>
                <span class="task-text">${task.text}</span>
                <button class="delete-task">Удалить</button>
            `;
            list.appendChild(li);
        });
    }
}