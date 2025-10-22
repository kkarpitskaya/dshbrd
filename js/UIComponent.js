export class UIComponent {
    constructor(config = {}) {
        this.title = config.title || 'Untitled Widget';
        this.id = config.id || `widget-${Date.now()}`;
        this.element = null;
    }

    render() {
        console.log('🎨 Отрисовка виджета:', this.title);
        
        this.element = document.createElement('div');
        this.element.className = 'widget';
        this.element.id = this.id;
        
        this.element.innerHTML = `
            <div class="widget-header">
                <h3 class="widget-title">${this.title}</h3>
                <button class="widget-close-btn"></button>
            </div>
            <div class="widget-content"></div>
        `;

        
        const closeBtn = this.element.querySelector('.widget-close-btn');
        closeBtn.addEventListener('click', () => {
            console.log('❌ Кнопка закрытия для:', this.id);
            this.destroy();
        });

        return this.element;
    }

    destroy() {
        console.log('🔥 Удалить виджет:', this.id);
        
        if (this.element && this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }
        
        if (typeof this.onDestroy === 'function') {
            this.onDestroy(this.id);
        }
    }

    updateContent() {
        
    }
}