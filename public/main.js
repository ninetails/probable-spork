import { LitElement, css, html } from 'lit';

class SimpleGreeting extends LitElement {
  static styles = css`
      p { color: red; }
      ::slotted(*) {
        color: indigo;
      }
    `;
  render() {
    return html`
      <p>Hello dynamic, <slot name="name">Component</slot>!</p>
    `;
  }
}

customElements.define('simple-greeting', SimpleGreeting);
