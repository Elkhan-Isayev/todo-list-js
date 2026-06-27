# 📋 To-Do List

A minimal, dependency-free **to-do list** built with vanilla JavaScript, HTML, and
CSS. No build step, no frameworks — just open it in a browser.

🔗 **Live demo:** https://elkhan-isayev.github.io/todo-list-js/

## Features

- ➕ **Add tasks** — create new tasks with a single click; the new field is focused
  automatically so you can start typing right away.
- 🔃 **Sort** — sort tasks alphabetically; toggle between ascending and descending
  order, with the button icon flipping to match the current direction.
- ✋ **Drag & drop reordering** — grab a task by its handle and drop it anywhere in
  the list to reorder.
- ❌ **Delete tasks** — remove any task instantly.
- 📱 **Responsive** — a clean, card-style layout that works on desktop and mobile.

## Getting started

No installation or build tools are required.

```bash
git clone https://github.com/Elkhan-Isayev/todo-list-js.git
cd todo-list-js
```

Then simply open `index.html` in your browser, or serve the folder locally:

```bash
# Python 3
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Project structure

```
todo-list-js/
├── index.html          # Page markup
├── css/
│   └── styles.css      # All styling
├── js/
│   ├── templates.js    # HTML templates & shared constants
│   └── script.js       # App logic (add, sort, drag & drop, delete)
└── assets/
    └── *.jpg           # Background image
```

## How it works

- `templates.js` holds the reusable HTML snippets (sort icons, the task row) and a
  few shared DOM references.
- `script.js` wires everything together: it renders an initial empty task on load
  and registers handlers for adding, sorting, dragging, and deleting tasks.
- Reordering uses the native [HTML Drag and Drop API](https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API):
  while dragging, the closest task below the cursor is computed so the dragged item
  can be inserted in the right spot.

## Tech stack

- HTML5
- CSS3 (Flexbox)
- Vanilla JavaScript (ES6+) — no dependencies

## Credits

Background photo by [David Lévêque](https://unsplash.com/@david_leveque) on
[Unsplash](https://unsplash.com/).
