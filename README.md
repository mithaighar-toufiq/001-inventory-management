<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:050807,50:0a2e22,100:2dffb3&height=220&section=header&text=001%20INVENTORY%20MANAGEMENT%20%E2%80%94%20INTERMEDIATE&fontSize=52&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=A%20local%20stock%20ledger%20for%20a%20small%20shop%20or%20storeroom&descAlignY=60&descSize=16" width="100%"/>

[![Typing SVG](https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=20&duration=2200&pause=600&color=2DFFB3&center=true&vCenter=true&width=760&lines=Add%2C%20edit%20and%20delete%20items%20%28name%2C%20unique%20SKU%2C%20category%2C%20quan;Quick%20%2B1%20%2F%20%E2%88%921%20quantity%20adjustment%20from%20the%20register;Live%20search%20by%20name%2FSKU%2C%20category%20filter%2C%20stock-status%20filte)](https://github.com/mithaighar-toufiq/001-inventory-management)

![Language](https://img.shields.io/badge/Web-2dffb3?style=for-the-badge)
![Stars](https://img.shields.io/github/stars/mithaighar-toufiq/001-inventory-management?style=for-the-badge&color=ffd700)
![Built by](https://img.shields.io/badge/Built%20by-MITHAIGHAR%20TOUFIQ-black?style=for-the-badge)

</div>

---

A local stock ledger for a small shop or storeroom

## Features

| Feature | Details |
|---|---|
| **Feature** | Add, edit and delete items (name, unique SKU, category, quantity, unit price in ₹, low-stock level) |
| **Feature** | Quick +1 / −1 quantity adjustment from the register |
| **Feature** | Live search by name/SKU, category filter, stock-status filter (in / low / out) |
| **Feature** | Sorting by name, quantity, or stock value |
| **Summary cards** | Summary cards: distinct items, total units, total stock value, low/out counts |
| **Feature** | Input validation with clear error messages (required fields, unique SKU, non-negative numbers) |
| **Feature** | Empty states for "no items" and "no matches" |
| **Feature** | Optional sample stock (clearly demo data), clear-all, and CSV export |

## How It Works

```mermaid
flowchart LR
    A[User] --> B[001 Inventory Management — Intermediate]
    B --> C[Core Features]
    C --> D[Result]
```

---

## Project Details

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

---

<div align="center">

### Built by MITHAIGHAR TOUFIQ

Founder, TOUSI — Agentic AI Ecosystem

[GitHub](https://github.com/mithaighar-toufiq) · [X](https://x.com/Toufiq_ts)

</div>
