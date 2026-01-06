# SK GDD - Game Design Document Creator

<a href="https://skgdd.vercel.app">**🚀 Live Demo**</a>

SK GDD is a powerful, modern, and user-friendly web application designed to help game developers create, manage, and export comprehensive **Game Design Documents (GDD)**. With a focus on organization and rich text features, SK GDD streamlines the pre-production phase of game development.

## 🚀 Key Features

-   **Interactive Dashboard**: Manage multiple GDD projects from a single centralized hub.
-   **Structured Sections**: Pre-defined templates for Overview, Gameplay, Story, Characters, Technical Design, and Art & Audio.
-   **Advanced Rich Text Editor**: 
    -   Support for multiple formatting styles.
    -   **@Character Mentions**: Easily mention characters in your story. Mentions are color-coded based on the character's alignment (Good, Neutral, Bad).
    -   **Hover Details**: Hover over any character mention to see a quick summary of their traits.
    -   **Smart Navigation**: Click any character mention to jump directly to their profile in the Character Manager.
-   **Character Management**:
    -   Detailed character profiles including roles, alignment, and attributes.
    -   Image upload support for character thumbnails.
    -   Full CRUD (Create, Read, Update, Delete) operations.
-   **PDF Export**: Export your entire GDD as a professionally formatted PDF document, including rich text and styled character mentions.
-   **Auto-Save & Persistence**: All your data is saved locally in your browser, so you never lose your progress.

## 🖼️ Screenshots

### Dashboard
![Dashboard](./screenshots/dashboard.png)

### Story Editor & Character Mentions
![Story Editor](./screenshots/story.png)

### Character Manager
![Character Manager](./screenshots/characters.png)

### Project Export
![Export](./screenshots/export.png)

## 🛠️ Tech Stack

-   **Frontend**: React (Vite)
-   **State Management**: Zustand
-   **Styling**: Vanilla CSS (Custom Modern UI)
-   **Icons**: Lucide React
-   **Routing**: React Router DOM
-   **Printing/Export**: React-to-print
-   **Utilities**: UUID, CSS Modules

## ⚙️ Installation & Setup

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yourusername/sk-gdd.git
    cd sk-gdd
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Open in browser**:
    Navigate to `http://localhost:5173` (or the port shown in your terminal).

## 📖 Usage Guide

1.  **Create a Project**: Click "New Project" on the dashboard and enter your game's basic info.
2.  **Add Characters**: Go to the "Characters" tab and create your game's cast. Set their alignment (Good/Neutral/Bad) to enable color-coding.
3.  **Write Your Story**: In the "Story & World" section, type `@` to see a list of your characters. Selecting one will create a dynamic, styled mention.
4.  **Navigate**: Click any mention to quickly edit that character's details.
5.  **Export**: Once finished, click the "Export PDF" button at the bottom of the sidebar to generate a printable version of your document.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests to improve the editor.

## 📄 License

This project is licensed under the MIT License.
