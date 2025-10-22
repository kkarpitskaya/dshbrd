import { Dashboard } from './js/Dashboard.js';

class App {
    constructor() {
        this.dashboard = null;
        this.init();
    }

    init() {
        this.dashboard = new Dashboard('dashboard');
        this.setupEventListeners();
        console.log('App initialized');
    }

    setupEventListeners() {
        document.getElementById('add-todo-btn').addEventListener('click', () => {
            this.dashboard.addWidget('todo');
        });

        document.getElementById('add-quote-btn').addEventListener('click', () => {
            this.dashboard.addWidget('quote');
        });

        document.getElementById('clear-all-btn').addEventListener('click', () => {
            if (confirm('Удалить все виджеты?')) {
                this.dashboard.clear();
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new App();
});