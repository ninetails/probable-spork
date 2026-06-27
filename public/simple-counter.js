class CounterButton extends HTMLElement {
  static get observedAttributes() {
    return ['count'];
  }

  constructor() {
    super();
    let initialCount = parseInt(document.getElementById('count-display')?.innerText ?? '0', 10);
    // Use the Declarative Shadow DOM if it exists, otherwise attach it client-side
    if (!this.shadowRoot) {
      const template = document.getElementById('counter-template');
      this.shadowRoot.appendChild(template.content.cloneNode(true));
    }
    
    this._count = parseInt(this.getAttribute('count') ?? initialCount, 10);
  }

  connectedCallback() {
    this.display = this.shadowRoot.getElementById('count-display');
    
    this.decBtn = this.shadowRoot.getElementById('decrement-btn');
    this.incBtn = this.shadowRoot.getElementById('increment-btn');

    // Bind event handlers
    this.decBtn.addEventListener('click', () => this.decrement());
    this.incBtn.addEventListener('click', () => this.increment());

    this.updateDisplay();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'count' && oldValue !== newValue) {
      this._count = parseInt(newValue, 10);
      this.updateDisplay();
    }
  }

  increment() {
    this._count++;
    this.setAttribute('count', this._count);
  }

  decrement() {
    this._count--;
    this.setAttribute('count', this._count);
  }

  updateDisplay() {
    if (this.display) {
      this.display.textContent = this._count;
    }
  }
}

customElements.define('counter-button', CounterButton);
