import { LitElement, html, css } from 'lit';

class QuoteCard extends LitElement {
    static styles = css`
        :host {
            display: flex;
        }
        .card {
            flex-grow: 1;
            box-sizing: border-box;
            padding: 1.5rem;
            border-radius: 8px;
            background-color: var(--card-bg);
            border: 1px solid var(--card-border);
            box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.07), 0 1px 2px 0 rgba(0, 0, 0, 0.05);
            transition: box-shadow 0.2s ease-in-out;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
        }
        .card:hover {
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
        .quote {
            font-size: 1.125rem;
            font-style: italic;
            line-height: 1.6;
            margin: 0 0 1rem 0;
            color: var(--text);
            word-wrap: break-word;
        }
        .author {
            font-size: 1rem;
            font-weight: 500;
            text-align: right;
            color: var(--text-secondary, var(--text));
        }
        .author::before {
            content: "— ";
        }
    `;

    static properties = {
        data: { type: Object },
    };

    render() {
        if (!this.data) {
            return html``;
        }
        return html`
            <div class="card">
                <p class="quote">"${this.data.quote}"</p>
                <p class="author">${this.data.author}</p>
            </div>
        `;
    }
}

customElements.define('quote-card', QuoteCard);