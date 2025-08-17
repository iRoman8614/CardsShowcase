import { LitElement, html, css } from 'lit';

const avatarIcon = html`<svg width="24" height="24" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="m 8 1 c -1.65625 0 -3 1.34375 -3 3 s 1.34375 3 3 3 s 3 -1.34375 3 -3 s -1.34375 -3 -3 -3 z m -1.5 7 c -2.492188 0 -4.5 2.007812 -4.5 4.5 v 0.5 c 0 1.109375 0.890625 2 2 2 h 8 c 1.109375 0 2 -0.890625 2 -2 v -0.5 c 0 -2.492188 -2.007812 -4.5 -4.5 -4.5 z m 0 0"/></svg>`;
const completedIcon = html`<svg fill="currentColor" width="32" height="32" viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg"><g><path d="M58.3945,32.1563,42.9961,50.625l-5.3906-6.4629a5.995,5.995,0,1,0-9.211,7.6758l9.9961,12a5.9914,5.9914,0,0,0,9.211.0059l20.0039-24a5.9988,5.9988,0,1,0-9.211-7.6875Z"/><path d="M48,0A48,48,0,1,0,96,48,48.0512,48.0512,0,0,0,48,0Zm0,84A36,36,0,1,1,84,48,36.0393,36.0393,0,0,1,48,84Z"/></g></svg>`;

class TodoCard extends LitElement {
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
      transition: box-shadow 0.2s ease-in-out, border-color 0.2s ease-in-out;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .card:hover {
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    }
    .card.completed {
      border-color: #22c55e;
    }
    .header {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      color: var(--text-secondary, var(--text));
    }
    .todo-text {
      flex-grow: 1;
      font-size: 1.125rem;
      line-height: 1.6;
      margin: 0;
      color: var(--text);
      word-wrap: break-word;
    }
    .footer {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      min-height: 40px;
    }
    .complete-button {
      padding: 8px 16px;
      border-radius: 6px;
      font-size: 0.9rem;
      font-weight: 500;
      cursor: pointer;
      background-color: transparent;
      color: var(--accent-color);
      border: 1px solid var(--accent-color);
      transition: background-color 0.2s ease, color 0.2s ease;
    }
    .complete-button:hover {
      background-color: var(--accent-color);
      color: #ffffff;
    }
    .completed-icon {
      color: #22c55e;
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
      <div class="card ${this.data.completed ? 'completed' : ''}">
        <div class="header">
          ${avatarIcon}
          <span>Пользователь #${this.data.userId}</span>
        </div>
        <p class="todo-text">${this.data.todo}</p>
        <div class="footer">
          ${this.data.completed
            ? html`<div class="completed-icon">${completedIcon}</div>`
            : html`<button class="complete-button">Отметить выполненной</button>`
        }
        </div>
      </div>
    `;
    }
}

customElements.define('todo-card', TodoCard);