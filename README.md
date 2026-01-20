# Task Master - React To-Do Application

A modern, responsive To-Do List application built with React, focusing on state management, form validation, and data persistence.

## Features

-   **Add Tasks**: Create new tasks with a name and detailed description.
-   **Form Validation**: Ensures both name and description are provided before adding or updating.
-   **Edit Tasks**: Modify existing tasks through an intuitive modal interface.
-   **Delete Tasks**: Remove tasks with a safety confirmation prompt.
-   **Toggle Completion**: Mark tasks as completed with a single click.
-   **Persistent Storage**: Automatically saves tasks to `localStorage` to keep data between sessions.
-   **Filtering**: View all tasks, only active ones, or only completed ones.
-   **Responsive Design**: A sleek, glassmorphic UI that works on all screen sizes.

## Tech Stack

-   **React**: Core library for the UI and state management.
-   **Vite**: Fast build tool and dev server.
-   **Lucide React**: Beautiful, minimalist icons.
-   **CSS3**: Custom vanilla CSS with modern features like Backdrop Filter and Flexbox.

## Getting Started

### Prerequisites

-   Node.js (v14.0.0 or higher)
-   npm (v6.0.0 or higher)

### Installation

1.  Clone or download the project.
2.  Open your terminal in the project directory.
3.  Install dependencies:
    ```bash
    npm install
    ```

### Running the Application

To start the development server:
```bash
npm run dev
```
The application will be available at the URL shown in your terminal (usually `http://localhost:5173`).

## Project Structure

- `src/components/`: Reusable UI components (TaskForm, TaskList, TaskItem, Modal).
- `src/App.jsx`: Main state orchestration and layout.
- `src/App.css`: Component-specific styling and layout.
- `src/index.css`: Design system tokens and global styles.

## Additional Considerations

-   **Accessibility**: Used semantic HTML and buttons for better screen reader support.
-   **Aesthetics**: Implemented a dark-themed glassmorphic design for a premium feel.
-   **Performance**: Utilized functional components and hooks for efficient rendering.
