# Mini Task #8 – React To-Do List

A simple **To-Do List Application** built using React.js that allows users to add, view, and delete tasks through an interactive interface. The application uses React Hooks to manage task state and dynamically update the UI.

## Features

- **Add Tasks:** Add new tasks through an expandable input form.
- **Display Tasks:** Dynamically display all added tasks.
- **Delete Tasks:** Remove individual tasks from the list.
- **Duplicate Detection:** Prevents adding tasks that already exist.
- **Input Validation:** Prevents empty or whitespace-only tasks.
- **Keyboard Interaction:** Press Enter to save a task.
- **Dynamic Date Display:** Displays the current date through a reusable Date component.

## Tech Stack

- **Frontend:** React.js
- **Language:** JavaScript (ES6+)
- **Styling:** CSS3
- **React Hooks:** `useState`


## React Concepts Practiced

- **Components:** Organizing the application into reusable components.
- **useState:** Managing tasks, input values, and form visibility.
- **Controlled Components:** Synchronizing input fields with React state.
- **Conditional Rendering:** Showing and hiding the task input form.
- **Event Handling:** Managing click and keyboard events.
- **Dynamic List Rendering:** Displaying tasks using `map()`.
- **Array Methods:** Using `filter()` and `includes()` for task management and duplicate detection.
- **Component Reusability:** Integrating a separate Date component.

## How It Works

1. Users click the `+` button to open the task input form.
2. Enter a task and save it using the Save button or Enter key.
3. The application validates the input and checks for duplicates.
4. Valid tasks are added to the task list.
5. Each task has an individual Delete button.
6. React updates the UI whenever the task state changes.

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Navigate to the project directory

```bash
cd todo-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## Current Limitations

- Tasks are stored in React component state and are lost when the page is refreshed.
- Tasks are not synchronized across devices.
- Duplicate detection is case-sensitive.

## Author

**Zoya Khan**

- GitHub: [Zoyakhan8](https://github.com/Zoyakhan8)
- LinkedIn: [Profile](https://www.linkedin.com/in/zoya-khan-b3a902388/)
