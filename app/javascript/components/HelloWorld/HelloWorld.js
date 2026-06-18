import { PolymerElement, html } from "@polymer/polymer/polymer-element.js";

import "./HelloWorld.style";

class HelloWorld extends PolymerElement {
  static get template() {
    return html`
      <style include="hello-world-style"></style>

      <section class="banner">
        <article class="card">
          <h1 class="card-title">{{message}}</h1>
        </article>
      </section>
    `;
  }

  static get properties() {
    return {
      messageComponent: {
        type: String,
        value: "nama telah berubah menjadi dipa",
        reflectedToAttribute: true,
      },
    };
  }

  ready() {
    super.ready();
    this.message = this.messageComponent;
  }

  _onMessagePropertiesChange() {}
}

customElements.define("hello-world", HelloWorld);
