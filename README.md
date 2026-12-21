# LakuHarian

**Offline-first bilingual (Indonesian / English) Progressive Web App (PWA) for Indonesian UMKM & warung owners.**

Live app: **[https://lakuharian.vercel.app](https://lakuharian.vercel.app)**

---

## Why LakuHarian?

Built from real-world research on Indonesia's micro-business sector (*"The Backbone of Indonesia's Economy"*), LakuHarian is designed for everyday street stalls and neighborhood warungs running on budget Android phones with spotty or no internet:

- **Zero accounts, zero cloud lock-in, zero build bloat** — pure HTML, CSS, JavaScript, and embedded offline typography (`Instrument Sans`).
- **100% on-device storage** — sales, expenses, menu stock, customer tabs, and QRIS images stay locally on the phone (`localStorage`) with 1-tap JSON backup & restore.
- **Installable PWA** — works offline after first load via Service Worker caching.

## Features

1. **Buku Kas & Jual Cepat (Daily Ledger & Quick-Sell POS)**
   - 1-tap menu quick-sell grid with live **Kembalian (Change Calculator)** (`Pas`, `20rb`, `50rb`, `100rb`).
   - **Paling Laku (Top Sellers)** ranked by revenue & portions sold.
   - **Rekap `Hari ini | 7 Hari | Bulan ini`** daily, weekly, and monthly profit summaries.
   - Sticky mobile **`+ Jual Cepat | Kasbon`** bottom dock for fast one-handed lunch-rush use.
   - WhatsApp daily summary share/copy, UTF-8 CSV export, and JSON phone backup/restore.
2. **Menu, Stok & Label Harga A4 (Menu, Stock & Printable Price Tags)**
   - 1-tap **Tersedia / Habis** stock toggle + optional portion counts that auto-decrement on sale.
   - **Daftar Belanja Besok** — auto-generated morning market shopping list from sold-out / low-stock items (`<= 3`) + WhatsApp share.
   - **Printable A4 Price Tags** with `4 / 8 / 12` per-sheet layouts, **Ink-Saver (B/W)** vs **Warm Market Paper** styles, and dedicated `@media print` cut-lines.
   - 1-tap starter templates (*Warung Nasi*, *Warung Kopi*, *Toko Kelontong*, *Kosong*).
3. **Kasbon (Customer Tabs)**
   - Track unpaid customer tabs, 1-tap **Lunas** (automatically logs payment into today's Buku Kas with Undo), and 1-tap polite WhatsApp reminders.
4. **Offline QRIS Display, Warung Calculator & Siap Buka**
   - Upload your warung's QRIS photo once (auto-compressed on-device) to show full-screen with exact order total offline.
   - Built-in **Warung Calculator** with a `000` Rupiah shortcut key and direct send-to-Sale / send-to-Expense buttons.
   - **Full-Screen Focus Mode (`Layar Penuh`)** on every workspace.
   - Daily opening readiness checklist (`Siap Buka`).

## Run Locally

No build step or dependencies required — serve the folder with any static HTTP server:

```bash
# Node.js
npx serve .

# or Python
python -m http.server 5175
```

Then open `http://localhost:5175`.

## Author & License

Made by **Sammy Alimam** (2026).  
Released under the [MIT License](./LICENSE).
