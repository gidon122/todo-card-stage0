# Todo Card — Stage 0

A clean, accessible, testable Todo card component built with plain HTML, CSS, and JavaScript.

## Project Overview

This project is a single-page Todo card component designed for Stage 0 frontend evaluation. It includes:

- a semantic todo card structure
- a hardcoded due date of **16 April 2026**
- live time-remaining calculation
- completion checkbox behavior
- accessible buttons for edit/delete
- minimal responsive styling with no external fonts or CSS variables

## Files

- `Index.html` — main page markup with required `data-testid` values
- `style.css` — minimal clean styling
- `script.js` — time calculation and interactive behavior

## Features

- `data-testid="test-todo-card"` — root card container
- `data-testid="test-todo-title"` — task title
- `data-testid="test-todo-description"` — task description
- `data-testid="test-todo-priority"` — priority badge
- `data-testid="test-todo-due-date"` — due date display
- `data-testid="test-todo-time-remaining"` — live time remaining
- `data-testid="test-todo-status"` — status indicator
- `data-testid="test-todo-complete-toggle"` — checkbox toggle
- `data-testid="test-todo-tags"` — tag list
- `data-testid="test-todo-edit-button"` — edit button
- `data-testid="test-todo-delete-button"` — delete button

## Time Remaining Logic

The application uses a hardcoded due date:

- `2026-04-16T18:00:00`

The script computes the current time remaining and updates the UI every 60 seconds. It supports:

- `Due in X days`
- `Due tomorrow`
- `Due today`
- `Due now!`
- `Overdue by X hours`

## Interaction Behavior

- Checkbox toggles:
  - title strike-through
  - status update from `Pending` → `Done`
- Edit button:
  - shows `alert("Edit clicked")`
- Delete button:
  - shows `alert("Delete clicked")`

## Accessibility

- Uses semantic elements: `<article>`, `<h2>`, `<p>`, `<time>`, `<label>`, `<button>`, `<ul>`, `<li>`
- Checkbox has visible label text
- Buttons are keyboard focusable
- `aria-live="polite"` is set on the time remaining span

## Running Locally

1. Open `Index.html` directly in your browser
2. Or serve from a local server:
   ```bash
   python -m http.server 8000
