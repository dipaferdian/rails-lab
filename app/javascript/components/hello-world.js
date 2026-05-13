import { PolymerElement, html } from '@polymer/polymer/polymer-element.js';

class HelloWorld extends PolymerElement {
  static get template() {
    return html`
      <style>
        .box {
          padding: 20px;
          background: #f5f5f5;
          border-radius: 12px;
          width: 300px;
          font-family: sans-serif;
        }

        h1 {
          color: #1976d2;
        }

        button {
          padding: 10px 16px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          background: #1976d2;
          color: white;
        }
      </style>

      <div class="box">
        <h1>Hello Polymer 🚀</h1>

        <p>[[message]]</p>

        <button on-click="changeMessage">
          Klik Saya
        </button>
      </div>
    `;
  }

  static get properties() {
    return {
      message: {
        type: String,
        value: 'Polymer berhasil jalan'
      }
    };
  }

  changeMessage() {
    this.message = 'Tombol berhasil diklik!';
  }
}

customElements.define('hello-world', HelloWorld);