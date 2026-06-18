import { PolymerElement, html } from "@polymer/polymer/polymer-element.js";

class TablePlates extends PolymerElement {
  static get template() {
    return html`
      <style>
        /* 1. KONTEN CONTAINER (MEJA MAKAN) */
        .c-table {
          display: flex;
          flex-direction: row;
          flex-wrap: wrap;
          align-content: space-evenly;

          /* Membuat latar belakang motif kotak-kotak piknik seperti di website */
          background-color: #ffebee;
          background-image:
            linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.5) 50%,
              transparent 50%
            ),
            linear-gradient(rgba(255, 255, 255, 0.5) 50%, transparent 50%);
          background-size: 40px 40px;

          width: 100%;
          height: 400px; /* Memberikan tinggi meja agar efek 'align-content' terlihat */
          border: 4px solid #ffcdd2;
          border-radius: 12px;
          padding: 10px;
          box-sizing: border-box;
        }

        /* 2. ATURAN UMUM PIRING (C-PLATE) */
        .c-plate {
          width: 50%;
          height: 90px;
          box-sizing: border-box;
          padding: 10px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        /* 3. KOTAK DEKORASI PIRING AGAR MEMILIKI GAMBAR MAKANAN NYATA */
        .plate-inner {
          width: 90%;
          height: 100%;
          background-color: #5d4037; /* Warna cokelat piring */
          border-radius: 12px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.15); /* Efek bayangan piring */
          background-repeat: no-repeat;
          background-position: center;
          background-size: contain;
          transition: transform 0.2s;
        }

        .plate-inner:hover {
          transform: scale(
            1.05
          ); /* Efek interaktif saat piring disentuh kursor */
        }

        /* 4. MEMASUKKAN GAMBAR MAKANAN ASLI */
        .snack .plate-inner {
          background-image: url("https://icons8.com"); /* Ayam Goreng */
        }
        .egg .plate-inner {
          background-image: url("https://icons8.com"); /* Telur / Salmon */
        }
        .vegetable .plate-inner {
          background-image: url("https://icons8.com"); /* Daging Steak */
        }
        .drink .plate-inner {
          background-image: url("https://icons8.com"); /* Sate / Skewer */
        }

        /* Pembatalan gaya bawaan dari host */
        :host {
          display: block;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
        }
      </style>

      <!-- STRUKTUR HTML YANG REALISTIS -->
      <div class="c-table">
        <div class="c-plate snack">
          <div class="plate-inner">plate 1</div>
        </div>
        <div class="c-plate egg">
          <div class="plate-inner">plate 2</div>
        </div>
        <div class="c-plate vegetable">
          <div class="plate-inner">plate 3</div>
        </div>
        <div class="c-plate drink">
          <div class="plate-inner">plate 4</div>
        </div>
      </div>
    `;
  }

  static get properties() {
    return {
      title: String,
      highlighted: {
        type: Boolean,
        value: false,
        reflectToAttribute: true,
      },
      status: {
        type: String,
        value: "pending",
        observer: "_onStatusChanged",
      },
    };
  }

  ready() {
    super.ready();
    this._isComponentReady = true;
  }

  _toggleHighlight() {
    this.highlighted = !this.highlighted;
  }

  _toggleStatus() {
    this.status = "success";
  }

  _onStatusChanged() {
    if (!this._isComponentReady) return;
    console.log("status change", this.status);
  }
}

customElements.define("table-plates", TablePlates);
