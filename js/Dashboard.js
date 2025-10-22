import { ToDoWidget } from './ToDoWidget.js';
import { QuoteWidget } from './QuoteWidget.js';

export class Dashboard {
    constructor(containerId = 'dashboard-grid') {
        console.log('🛠️ Создание дэшборда с контейнером:', containerId);
        
        this.container = document.getElementById(containerId);
        this.widgets = new Map();
        
        if (!this.container) {
            console.error('❌ Контейнер не найден:', containerId);
            throw new Error(`Контейнер с id '${containerId}' не найден`);
        }

        console.log('✅ Дэшборд с контейнером найден');
        this.init();
    }

    init() {
        this.container.className = 'dashboard-grid';
        this.updateEmptyState();
        console.log('✅ Дэшборд иницилизирован');
    }

    addWidget(widgetType) {
        console.log('➕ Добавление виджета:', widgetType);
        
        let widget;

        try {
            switch (widgetType) {
                case 'todo':
                    widget = new ToDoWidget({ title: 'Список дел' });
                    break;
                case 'quote':
                    widget = new QuoteWidget({ title: 'Случайная цитата' });
                    break;
                default:
                    throw new Error(`Неизвестный виджет: ${widgetType}`);
            }

            console.log('✅ Виджет создан:', widgetType);

            
            widget.onDestroy = (widgetId) => {
                console.log('🗑️ Виджет удален:', widgetId);
                this.removeWidget(widgetId);
            };

            this.widgets.set(widget.id, widget);
            const widgetElement = widget.render();
            this.container.appendChild(widgetElement);
            this.updateEmptyState();
            
            console.log('✅ Виджет добавлен в DOM:', widgetType);
            return widget.id;

        } catch (error) {
            console.error('❌ Ошибка:', error);
        }
    }

    removeWidget(widgetId) {
        console.log('➖ Удаление виджета:', widgetId);
        
        const widget = this.widgets.get(widgetId);
        if (widget) {
            widget.destroy();
            this.widgets.delete(widgetId);
            this.updateEmptyState();
            console.log('✅ Виджет удален:', widgetId);
        }
    }

    clear() {
       this.widgets.forEach(widget => {
        widget.onDestroy = null; 
        widget.destroy(); 
    });

    this.widgets.clear();
    this.updateEmptyState();
    }

    updateEmptyState() {
        const emptyState = document.getElementById('empty-state');
        const hasWidgets = this.widgets.size > 0;
        
        console.log('🔄 Обновление:', hasWidgets);

        if (emptyState) {
            emptyState.style.display = hasWidgets ? 'none' : 'grid';
        }
        
        this.container.style.display = hasWidgets ? 'grid' : 'none';
    }
}