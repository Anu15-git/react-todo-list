# React ToDo List

A simple ToDo List app built with React that lets you add, edit, delete, and complete tasks. completed tasks on the right.

## Features

- Add new tasks using the input box .
- Mark tasks as **completed** with a checkbox.
- Completed tasks are hidden from the main list and shown only in the **Completed Task** column.
- Edit a task inline using the pencil icon and save on blur or Enter.
- Delete tasks using the cross icon.
- Layout built with CSS Flexbox so todo and completed sections appear side by side.
## Tech Stack

- React (functional components, hooks)
- JavaScript (ES6+)
- CSS (Flexbox)

## Getting Started

### 1. Clone the repository

git clone https://github.com/Anu15-git/<your-repo-name>.git
cd <your-repo-name>

### 2. Install dependencies

npm install


### 3. Run the app

npm start



Open `http://localhost:3000/` in your browser.

## Project Structure

src/
App.js // main component with todo logic and layout
App.css // styles for app, two-column layout, todo boxes
index.js // React entry point

text

## How It Works

- Each todo is stored as an object: `{ id, text, status }`, where `status` is `false` for pending and `true` for completed.
- Completed list (right) renders `toDos.filter(t => t.status)` in white boxes.
- Add, delete, toggle complete, and edit are implemented using `useState` with `map` and `filter` to update the array immutably.

## Improvements / Future Ideas

- Save todos in localStorage.
- Add filters for All / Pending / Completed.
- Add due dates or priorities.

## Author

- Name: Anu J Chandran
- GitHub: https://github.com/Anu15-git/html-portofolio/commits?author=Anu15-git
- LinkedIn / Portfolio: www.linkedin.com/in/anu-chandran-155415209
