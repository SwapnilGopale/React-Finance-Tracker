💰 ExpenseFlow: Simple Finance Manager

🚀 Overview

ExpenseFlow is a lightweight, responsive finance tracker designed for quick and easy personal expense and income management. It prioritizes simplicity and uses local storage (like a private data file on your browser) to keep your financial data persistent across sessions.

It's available in two flavors—a modern React/TypeScript single-page app and a classic HTML/Plain JS version—both offering the same core functionality and beautiful, responsive design powered by Tailwind CSS.

✨ Key Features

Icon

Feature

Description

➕

Quick Entry

Easily add new transactions as either income or expense.

📊

Real-Time Summary

Instantly view your total Income, total Expense, and Current Balance.

💾

Data Persistence

All transactions are saved locally in your browser's storage, so they're there when you return.

🗑️

Easy Deletion

Remove any transaction from your history with a single click.

📄

PDF Export

Export a clean, print-friendly report of your current financial summary and transaction history.

📱

Fully Responsive

Works beautifully on desktop, tablet, and mobile devices.

🛠️ Tech Stack

This project demonstrates clean state management and responsive design using a minimal stack:

Component

React Version

HTML/JS Version

Styling

Logic

React Hooks, TypeScript

Vanilla JavaScript (ES6+)

Tailwind CSS

Data Storage

localStorage

localStorage

localStorage

Build

Single .tsx file

Single .html file

Tailwind CSS

⚡ Setup & Installation

Since both versions are single-file applications, setup is extremely simple!

Option 1: React/TypeScript (finance_manager.tsx)

Save the finance_manager.tsx file.

You will need a development environment (like CodeSandbox, Vite, or a standard React setup) to compile and run the JSX/TSX file.

Option 2: HTML/Plain JS (finance_manager.html)

Save the finance_manager.html file.

Open the file directly in any modern web browser. That's it!

📸 Demo

Dashboard View

A clean, card-based summary at the top provides an immediate snapshot of your financial health, followed by a detailed history and a transaction entry form.

Responsive Mobile Layout

The layout automatically adjusts, stacking the forms and lists for easy use on smaller screens.
