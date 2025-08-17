import { LitElement, html, css } from 'lit';

const quotesIcon = html`<svg fill="currentColor" width="20" height="20" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 301.542 301.542" xml:space="preserve"><g><g><g><g><path d="M27.154,291.289c-2.513,0-4.852-1.517-5.825-3.949c-1.159-2.872-0.038-6.168,2.627-7.751 c29.779-17.628,30.72-48.805,25.836-72.709C14.383,181.621-3.93,145.332,0.71,109.341c7.283-56.49,69.239-99.089,144.113-99.089 c6.755,0,13.609,0.348,20.391,1.044c47.461,4.819,88.994,25.64,113.981,57.121c17.362,21.898,24.84,46.716,21.615,71.768 c-7.283,56.485-69.239,99.089-144.124,99.089l0,0c-6.75,0-13.609-0.343-20.38-1.039c-4.509-0.457-9.132-1.093-13.815-1.915 c-23.192,38.057-90.925,54.119-93.911,54.804C28.101,291.24,27.627,291.289,27.154,291.289z"></path></g></g></g></g></svg>`;
const todosIcon = html`<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M5.25 3C4.00736 3 3 4.00736 3 5.25V18.75C3 19.9926 4.00736 21 5.25 21H18.75C19.9926 21 21 19.9926 21 18.75V5.25C21 4.00736 19.9926 3 18.75 3H5.25ZM10.7803 8.78033L8.78033 10.7803C8.48744 11.0732 8.01256 11.0732 7.71967 10.7803L6.71967 9.78033C6.42678 9.48744 6.42678 9.01256 6.71967 8.71967C7.01256 8.42678 7.48744 8.42678 7.78033 8.71967L8.25 9.18934L9.71967 7.71967C10.0126 7.42678 10.4874 7.42678 10.7803 7.71967C11.0732 8.01256 11.0732 8.48744 10.7803 8.78033ZM16.75 8.5C17.1642 8.5 17.5 8.83579 17.5 9.25C17.5 9.66421 17.1642 10 16.75 10H13.25C12.8358 10 12.5 9.66421 12.5 9.25C12.5 8.83579 12.8358 8.5 13.25 8.5H16.75ZM12.5001 14.75C12.5001 14.3358 12.8358 14 13.2501 14H16.7499C17.1642 14 17.4999 14.3358 17.4999 14.75C17.4999 15.1642 17.1642 15.5 16.7499 15.5H13.2501C12.8358 15.5 12.5001 15.1642 12.5001 14.75ZM10.7803 13.2197C11.0732 13.5126 11.0732 13.9874 10.7803 14.2803L8.78033 16.2803C8.48744 16.5732 8.01256 16.5732 7.71967 16.2803L6.71967 15.2803C6.42678 14.9874 6.42678 14.5126 6.71967 14.2197C7.01256 13.9268 7.48744 13.9268 7.78033 14.2197L8.25 14.6893L9.71967 13.2197C10.0126 12.9268 10.4874 12.9268 10.7803 13.2197Z"></path></svg>`;

class SourceSwitcher extends LitElement {
    static styles = css`
        :host {
            --switcher-width: 135px;
            position: relative;
            display: inline-block;
        }
        .current-source-btn {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 12px;
            border-radius: 6px;
            font-size: 1rem;
            cursor: pointer;
            width: var(--switcher-width);
            background-color: var(--card-bg);
            color: var(--text);
            border: 1px solid var(--card-border);
            transition: background-color 0.2s ease;
            box-sizing: border-box;
        }
        .current-source-btn:hover {
            background-color: var(--card-border);
        }
        .options-list {
            position: absolute;
            top: calc(100% + 5px);
            right: 0;
            width: var(--switcher-width);
            list-style: none;
            padding: 4px;
            margin: 0;
            border-radius: 6px;
            z-index: 10;
            overflow: hidden;
            background-color: var(--card-bg);
            border: 1px solid var(--card-border);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            transform-origin: top;
            transform: scaleY(0.8);
            opacity: 0;
            visibility: hidden;
            transition: transform 0.15s ease, opacity 0.15s ease, visibility 0.15s;
            box-sizing: border-box;
        }
        .options-list.open {
            transform: scaleY(1);
            opacity: 1;
            visibility: visible;
        }
        .options-list li {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 12px;
            cursor: pointer;
            border-radius: 4px;
            transition: background-color 0.2s ease;
        }
        .options-list li:hover {
            background-color: var(--card-border);
        }
    `;

    static properties = {
        currentSource: { type: String },
        isOpen: { type: Boolean, state: true },
    };

    constructor() {
        super();
        this.currentSource = localStorage.getItem('dataSource') || 'quotes';
        this.isOpen = false;
        this._handleOutsideClick = this._handleOutsideClick.bind(this);
    }

    connectedCallback() {
        super.connectedCallback();
        document.addEventListener('click', this._handleOutsideClick);
    }

    disconnectedCallback() {
        super.disconnectedCallback();
        document.removeEventListener('click', this._handleOutsideClick);
    }

    _handleOutsideClick(event) {
        if (this.isOpen && !this.contains(event.target)) {
            this.isOpen = false;
        }
    }

    _selectSource(newSource) {
        if (this.currentSource !== newSource) {
            this.currentSource = newSource;
            localStorage.setItem('dataSource', newSource);
            const event = new CustomEvent('source-change', {
                detail: { source: newSource },
                bubbles: true,
                composed: true
            });
            this.dispatchEvent(event);
        }
        this.isOpen = false;
    }

    render() {
        const currentLabel = this.currentSource === 'quotes' ? 'Цитаты' : 'Задачи';
        const currentIcon = this.currentSource === 'quotes' ? quotesIcon : todosIcon;

        return html`
            <button class="current-source-btn" @click=${() => { this.isOpen = !this.isOpen }}>
                ${currentIcon}
                <span>${currentLabel}</span>
            </button>
            <ul class="options-list ${this.isOpen ? 'open' : ''}">
                <li @click=${() => this._selectSource('quotes')}>
                    ${quotesIcon}
                    <span>Цитаты</span>
                </li>
                <li @click=${() => this._selectSource('todos')}>
                    ${todosIcon}
                    <span>Задачи</span>
                </li>
            </ul>
        `;
    }
}

customElements.define('source-switcher', SourceSwitcher);