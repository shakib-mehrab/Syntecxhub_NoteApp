
  # SyntecxHub Note App

  SyntecxHub Note App is a modern note-taking web application built with React and Vite. It supports creating, editing, pinning, favoriting, archiving, and deleting notes with all data persisted in browser localStorage.

  ## Project Details

  - Name: SyntecxHub Note App
  - Type: Single-page web application
  - Data Storage: Browser localStorage only (no backend/database)
  - Core Features:
    - Create and edit notes
    - Pin notes and sort pinned notes first
    - Favorite notes
    - Archive and unarchive notes
    - Move notes to trash, restore, and permanently delete
    - Search notes by title/content
    - Light and dark mode
    - Responsive UI with smooth animations

  ## Tech Stack

  - Frontend Framework: React 18
  - Build Tool: Vite 6
  - Language: TypeScript
  - Styling: Tailwind CSS 4
  - UI Icons: Lucide React
  - Motion/Animation: Motion
  - Date Utilities: date-fns
  - Deployment: GitHub Pages via GitHub Actions

  ## Live Link

    https://YOUR_LIVE_LINK_HERE

  ## Run Locally

  1. Install dependencies
    - npm install
  2. Start development server
    - npm run dev
  3. Build for production
    - npm run build

  ## Deploying To GitHub Pages

  This project is configured to deploy automatically with GitHub Actions using [.github/workflows/deploy.yml](.github/workflows/deploy.yml).

  1. Push this project to a GitHub repository.
  2. Ensure your default branch is main (or update the workflow branch trigger).
  3. In GitHub, open Settings > Pages.
  4. Under Build and deployment, set Source to GitHub Actions.
  5. Push to main (or run the workflow manually from Actions).

  After deployment, your app will be available at your GitHub Pages URL.
  