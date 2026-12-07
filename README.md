# Twiga – Personal Study Planner

Twiga is a personal study planner built with React and Redux Toolkit. It helps students organize their academic tasks, manage subjects, track study sessions, and monitor their study progress.

This project was developed as part of a React state management migration workshop, moving application state from React Context to Redux Toolkit.

## Features

### 1. Authentication
- Simulated login and logout functionality.
- Dashboard access controlled by authentication state.
- Logging out clears tasks, custom subjects, and study session history.

### 2. Task Management
- Add new study tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Organize tasks by subject.
- View total and completed task counts.

### 3. Subject Management
- View default subjects: Mathematics, English, and Science.
- Add custom subjects.
- Organize study tasks by subject.

### 4. Search and Filtering
- Search tasks by title.
- Debounced search for smoother interaction.
- Filter tasks by All, Pending, and Completed.
- Store the selected filter in the URL.
- Support browser Back and Forward navigation for filter changes.

### 5. Study Timer and Session Tracking
- Select a subject before starting a study session.
- Start and stop the study timer.
- Automatically record completed study sessions.
- View recent study sessions.
- Track weekly study time by subject.

### 6. Theme Management
- Switch between light and dark themes.
- Remember the selected theme after refreshing the browser.

### 7. Data Persistence
- Save tasks, subjects, and study session history using browser localStorage.
- Restore saved data after refreshing the application.
- Clear saved study data when logging out.

## Technologies Used

| Technology | Purpose |
|---|---|
| React 19 | Building the user interface |
| JavaScript | Application logic |
| Redux Toolkit | Centralized state management |
| React Redux | Connecting React components to Redux |
| Lucide React | Interface icons |
| Vite | Development server and build tool |
| CSS | Application styling |
| localStorage | Persisting application data |

## State Management

Twiga uses Redux Toolkit to manage its application state.

The Redux store contains the following slices:

- **Auth:** Manages login and logout state.
- **UI:** Manages theme preferences.
- **Tasks:** Manages study tasks.
- **Subjects:** Manages study subjects.
- **Timer:** Manages the study timer.
- **Sessions:** Manages study session history.

React local state is used for temporary interface interactions, such as search input.

The application no longer uses React Context for state management.

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Musekura20/twiga-migration
```


### 2. Open the project folder

```bash
cd twiga-migration
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access Twiga.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the application for production |
| `npm run preview` | Previews the production build |
| `npm run lint` | Checks the code using ESLint |

## Project Notes

- Authentication is simulated for demonstration purposes. The application does not currently use a real authentication service or user accounts.
- Application data is stored in the browser's localStorage.
- Saved data belongs to the current browser and is not synchronized between devices.

## Future Improvements

Possible future enhancements include:

- Real user authentication.
- Cloud-based data storage.
- Individual student accounts.
- More detailed study analytics.
- Customizable study goals and reminders.

## Author

Developed as part of a React and Redux Toolkit state management migration workshop.

**Project:** Twiga – Personal Study Planner
