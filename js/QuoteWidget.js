import { UIComponent } from './UIComponent.js';

export class QuoteWidget extends UIComponent {
    constructor(config = {}) {
        super(config);
        this.quotes = [
            "Начинать всегда стоит с того, что сеет сомнения. — Борис Стругацкий",
            "Неудача — это возможность начать заново, но уже более мудро. — Генри Форд",
            "Если я полон решимости, я преодолею любое препятствие. — Абай Кунанбаев",
            "Вдохновение приходит только во время работы. — Габриэль Гарсиа Маркес"
        ];
        this.currentQuote = this.getRandomQuote();
        console.log('✅ Виджет с цитатами создан');
    }

    render() {
        super.render();
        this.renderContent();
        return this.element;
    }

    renderContent() {
        const content = this.element.querySelector('.widget-content');
        content.innerHTML = `
            <div class="quote-container">
                <p class="quote-text">"${this.currentQuote}"</p>
                <button class="new-quote-btn">Новая цитата</button>
            </div>
        `;

        this.setupEventListeners();
    }

    setupEventListeners() {
        const newQuoteBtn = this.element.querySelector('.new-quote-btn');
        newQuoteBtn.addEventListener('click', () => {
            console.log('🔃 Новая цитата');
            this.showNewQuote();
        });
    }

    showNewQuote() {
        this.currentQuote = this.getRandomQuote();
        this.updateContent();
        console.log('🔄 Цитата обновлена');
    }

    getRandomQuote() {
        return this.quotes[Math.floor(Math.random() * this.quotes.length)];
    }

    updateContent() {
        const quoteText = this.element.querySelector('.quote-text');
        if (quoteText) {
            quoteText.textContent = `"${this.currentQuote}"`;
        }
    }
}