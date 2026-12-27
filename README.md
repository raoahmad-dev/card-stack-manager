# 🗂️ Card Stack Manager

An interactive JavaScript card stack utility built with manual DOM manipulation, `localStorage` persistence, reordering, category filtering, and card deletion.

---

## 🌐 Live Demo

🔗 **[Visit Card Stack Manager](https://cardstackmanager.netlify.app/)**

---

## ✨ Features

* **Add & Validate Cards:** Modal form with input trimming, `http`/`https` image URL validation, and single-choice category selection.
* **Persistent Storage:** Saves cards in `localStorage` with safe JSON parsing and fallback IDs for older entries.
* **Stack Reordering:** Move cards up or down in the stack while syncing the updated order back to `localStorage`.
* **Category Filtering:** Filter cards by color/category dots using event delegation without crashing on empty gaps.
* **Card Deletion:** Delete individual cards via the `×` icon and keep both the main stack and filtered view in sync.

---

## 🛠️ Tech Stack

* HTML5
* CSS3
* JavaScript (ES6+, DOM Manipulation, Event Delegation, `localStorage`, `URL` API)

---

## 📁 Project Structure

```text
card-stack-manager/
├── index.html
├── style.css
├── index.js
└── README.md
```

---

## 🚀 Getting Started

1. Clone the repository:

```bash
git clone https://github.com/raoahmad-dev/card-stack-manager.git
```

2. Navigate into the project folder:

```bash
cd card-stack-manager
```

3. Open `index.html` in your browser.

---

## 🎯 Purpose

This project was built to practice dynamic DOM manipulation, event delegation, `localStorage` state synchronization, and client-side input validation.

---

**Developed by Rao Ahmad Raza 🚀**