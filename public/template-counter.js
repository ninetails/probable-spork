class TemplateCounter extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.count = Number(this.getAttribute('count') ?? this.querySelector('[slot="counter"]')?.textContent) || 0

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          border: 1px solid #ccc;

          .title {
            font-weight: bold;
          }

          .count {
            color: red;
          }
        }
      </style>
      <h3 class="title">Template counter</h3>
      <div class="count">
        <slot name="label">Counter</slot>:
        <slot name="counter" id="counter">${this.count}</slot>
        <button id="inc">+</button>
      </div>
    `
  }

  connectedCallback() {
    this.shadowRoot.getElementById('inc').addEventListener('click', () => {
      this.count++;
      this.shadowRoot.getElementById('counter').textContent = this.count;
    })
  }
}

customElements.define('template-counter', TemplateCounter);
