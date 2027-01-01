# Online Learning Website (LearnHub)

A web platform for delivering online courses: browsing a catalog, enrolling in courses, and consuming lessons.

> **Status:** Early stage. The static home page is implemented; further pages and a backend are under development.

## Features

Working today (home page, static front end):

- Hero section with course search
- Popular courses grid rendered from data in `js/script.js`
- Feature highlights and call-to-action sections
- Newsletter form with email validation (front end only)
- Log In / Sign Up modal (demo only, no backend)
- Responsive layout, including a hamburger menu on small screens

Planned:

- Course detail pages with syllabus and instructor info
- User registration, login, and profile management
- Enrollment and progress tracking
- Lesson playback (video, text, or quizzes)
- Instructor dashboard to create and manage courses
- Admin panel for catalog and user management

## Tech Stack

Current front end: plain HTML, CSS, and vanilla JavaScript. No build tools or
dependencies — open `index.html` directly in a browser.

Planned backend stack:

| Layer     | Technology |
|-----------|------------|
| Backend   | Node.js + Express |
| Database  | PostgreSQL |
| Auth      | JWT-based sessions |

## Getting Started

No installation required for the current static page.

1. Clone the repository.
2. Open `index.html` in a browser, or serve the folder locally:

```bash
# from the repository root, with Python available:
python3 -m http.server 8000
# then visit http://localhost:8000
```

When a backend exists, setup will follow this shape:

```bash
npm install
npm run dev
```

## Project Structure

```
Online-Learning-Website/
├── index.html      # Home page markup
├── css/styles.css  # Home page styles
├── js/script.js    # Home page interactions and course data
└── README.md
```

## Contributing

1. Create a feature branch from `main`.
2. Keep commits small and descriptive.
3. Open a pull request describing the change.

## License

TBD. Add a `LICENSE` file once a license is chosen.
