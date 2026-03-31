# StudentNest

A verified roommate & apartment matching platform built for LSU students.  
**Team MIKU** — CSC 3380, Louisiana State University

## Tech Stack

- **React** (via Vite)
- **Tailwind CSS v4**
- **React Router** for page navigation
- **Lucide React** for icons

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

## Project Structure

```
src/
  main.jsx              # Entry point
  App.jsx               # Router setup
  index.css             # Tailwind + custom animations
  pages/
    Landing.jsx         # Main landing page (hero, features, how-it-works, CTA, footer)
    Login.jsx           # Login form (rough sketch)
    Signup.jsx          # Sign-up form (rough sketch)
    Dashboard.jsx       # Roommate browser with search + cards (rough sketch)
    MapPage.jsx         # Map-based listing view (rough sketch)
    Messages.jsx        # Chat interface (rough sketch)
    Profile.jsx         # User profile page (rough sketch)
    ListingDetail.jsx   # Single listing detail page (rough sketch)
```

## Routes

| Route            | Status          | Description                     |
|------------------|-----------------|---------------------------------|
| `/`              | Done            | Landing page                    |
| `/login`         | Rough sketch    | Login page                      |
| `/signup`        | Rough sketch    | Sign-up page                    |
| `/dashboard`     | Rough sketch    | User dashboard                  |
| `/map`           | Rough sketch    | Map-based listing browser       |
| `/messages`      | Rough sketch    | Messaging system                |
| `/profile/:id`   | Rough sketch    | User profile page               |
| `/listing/:id`   | Rough sketch    | Individual listing detail page  |

Every page beyond Landing has a basic visual layout with placeholder data. They need real logic, API integration, and polish.

## Team

| Name | Role |
|------|------|
| Ahmed Hatem | Group Leader |
| Robert Ngo | Back-end |
| Gavin Couch | Front-end |
| Marcoantoni Rubio-Gonzalez | Git Master / Planning |
| Kamari C. Dunbar | Back-end |
