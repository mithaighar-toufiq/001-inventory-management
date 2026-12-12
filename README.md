# #001 Inventory Management — Intermediate

A local stock ledger for a small shop or storeroom. Add items, track quantities and value, and spot low/out-of-stock items before they run out.

## Features
- Add, edit and delete items (name, unique SKU, category, quantity, unit price in ₹, low-stock level)
- Quick +1 / −1 quantity adjustment from the register
- Live search by name/SKU, category filter, stock-status filter (in / low / out)
- Sorting by name, quantity, or stock value
- Summary cards: distinct items, total units, total stock value, low/out counts
- Input validation with clear error messages (required fields, unique SKU, non-negative numbers)
- Empty states for "no items" and "no matches"
- Optional sample stock (clearly demo data), clear-all, and CSV export
- Persists in `localStorage` only — works fully offline

## How to run
Open `index.html` in any browser (double-click). No server, install, or internet needed.

## Tech
Single self-contained HTML file: inline CSS and vanilla JavaScript, inline SVG logo. No external fonts, images, libraries, or APIs.

## Honest limits
- Single-user, single-browser: data lives in that browser's localStorage and is lost if site data is cleared. There is no sync, account, barcode scanning, or multi-warehouse support.
- Sample stock is demo data, not a real inventory.

Built by MITHAIGHAR TOUFIQ
