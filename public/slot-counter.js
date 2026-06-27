import { LitElement, css, html } from 'lit';

class SlotValueCounter extends LitElement {
  static properties = {
    // Internal state holding the actual counter value
    value: { type: Number }
  };

  constructor() {
    super();
    this.value = 0;
  }

  render() {
    return html`
      <div class="counter-wrapper">
        <div class="display">Value: ${this.value}</div>
        
        <!-- The slot holds the external button -->
        <slot @slotchange=${this._setupButton}></slot>
      </div>
    `;
  }

  _setupButton(e) {
    const slot = e.target;
    // Find the first assigned HTML element
    const button = slot.assignedElements()[0];

    if (button) {
      // Remove any old listener if slot changes again
      button.removeEventListener('click', this._increment);
      // Attach the increment action to the slotted element
      button.addEventListener('click', this._increment);
    }
  }

  // Arrow function binds 'this' context automatically
  _increment = () => {
    this.value += 1;
  };

  static styles = css`
    .counter-wrapper { padding: 16px; border: 1px solid #ddd; border-radius: 8px; inline-size: max-content; }
    .display { font-size: 1.25rem; font-weight: bold; margin-bottom: 8px; }
  `;
}

customElements.define('slot-value-counter', SlotValueCounter);
