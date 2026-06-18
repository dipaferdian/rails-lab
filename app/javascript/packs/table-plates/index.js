import { PolymerElement, html } from "@polymer/polymer";

import "../../components/TablePlates/TablePlates";

class TablePlatesPage extends PolymerElement {
  static get template() {
    return html` <table-plates theme="blue"></table-plates> `;
  }

  static get properties() {
    return {
      message: {
        type: String,
        value: "selamat datang ferdi",
      },
    };
  }

  ready() {
    super.ready();
  }
}

customElements.define("table-plates-page", TablePlatesPage);
