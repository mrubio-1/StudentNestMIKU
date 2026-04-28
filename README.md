# StudentNest

A verified roommate & apartment matching platform built for LSU students.  
**Team MIKU** — CSC 3380, Louisiana State University

## Tech Stack

- **React** (via Vite)
- **Tailwind CSS v4**
- **React Router** for page navigation
- **Lucide React** for icons
- **Spring Boot + Spring Data JPA** for the local API
- **H2 file database** for local persistence

## Getting Started

```bash
# 1. Start the Spring Boot API
cd backend
./mvnw spring-boot:run
```

```bash
# 2. In another terminal, install frontend dependencies
npm install

# 3. Start the Vite dev server
npm run dev
```

The frontend runs at `http://localhost:5173` and calls the backend at `http://localhost:8080/api`.
The local database persists in `backend/data/`.

To inspect or delete local data, open `http://localhost:8080/h2-console` while the backend is running.
Use JDBC URL `jdbc:h2:file:./data/studentnest`, username `sa`, and a blank password.

## Live Demo Deployment

This repo includes a Render Blueprint that deploys the React site, Spring Boot API, and a shared PostgreSQL database together:

[Deploy StudentNest on Render](https://render.com/deploy?repo=https://github.com/mrubio-1/CSC-3380---MIKU)

After deploying, add the Render frontend domain to Firebase Auth authorized domains:

Firebase Console -> Authentication -> Settings -> Authorized domains -> Add domain.

## Manually Verify A Firebase User

If LSU blocks a Firebase verification email during testing, you can mark the Firebase Auth user as verified with a service account key:

```bash
node scripts/verify-firebase-user.mjs student@lsu.edu /path/to/firebase-service-account.json
```

After that, have the student log out and log back in so Firebase refreshes their verified status.

## Project Structure

```
src/
  main.jsx              # Entry point
  App.jsx               # Router setup
  index.css             # Tailwind + custom animations
  pages/
    Landing.jsx         # Main landing page (hero, features, how-it-works, CTA, footer)
    Login.jsx           # LSU-only login
    Signup.jsx          # LSU signup + verification link
    Dashboard.jsx       # Roommate browser with search + cards
    MapPage.jsx         # Map-based listing browser
    Messages.jsx        # Chat with PDF/image uploads
    Profile.jsx         # User profile page
    ListingDetail.jsx   # Single listing detail page
```

## Routes

| Route            | Status          | Description                     |
|------------------|-----------------|---------------------------------|
| `/`              | Done            | Landing page                    |
| `/login`         | Done            | Login page                      |
| `/signup`        | Done            | Sign-up page                    |
| `/verify-email`  | Done            | Firebase verification landing   |
| `/onboarding`    | Done            | Required profile setup          |
| `/dashboard`     | Done            | User dashboard                  |
| `/map`           | Done            | Map-based listing browser       |
| `/messages`      | Done            | Messaging system                |
| `/profile/:id`   | Done            | User profile page               |
| `/listing/:id`   | Done            | Individual listing detail page  |
| `/listings/new`  | Done            | Create a listing                |

## Team

| Name | Role |
|------|------|
| Ahmed Hatem | Group Leader |
| Robert Ngo | Back-end |
| Gavin Couch | Front-end |
| Marcoantoni Rubio-Gonzalez | Git Master / Planning |
| Kamari C. Dunbar | Back-end |
