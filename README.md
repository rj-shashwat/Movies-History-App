#  Movies History

A full-fledge, responsive React application that allows users to search for movies, discover new titles by genre or year, and create a personal watchlists. Built as a showcase of modern frontend capabilities, minimal UI integrated with APIs.

##  Features
* **Smart Search Engine:** Features a custom-built, typo-autocorrect & autocomplete search that queries thousands of local movie titles in milliseconds.
* **True Infinite Scrolling:** Seamlessly fetch and load new movies as you scroll using the `IntersectionObserver` API.
* **Authentication:** Supports both mock manual login (username/password) and Google OAuth integration via Firebase.
* **Personalized Tracking:** Add movies to your Watchlist or mark them as Watched. Data is persisted securely to Firebase Firestore.
* **Dynamic Filtering:** Browse movies instantly by curated genres, release years, or custom roadmaps.
* **Premium UI/UX:** Built with Bootstrap and Material-UI (MUI), featuring a sleek dark mode aesthetic and responsive layout.

##  Tech Stack
* **Frontend:** React (Vite)
* **Styling:** Bootstrap 5, Vanilla CSS, Material-UI (MUI) Icons & Components
* **Backend / Database:** Firebase (Firestore & Authentication)
* **External APIs:** OMDB API (Movie Data)

##  Screenshots 
<img width="1786" height="863" alt="Screenshot 2026-08-13 104305" src="https://github.com/user-attachments/assets/30db9e4e-c74c-4fe7-add2-29145b18ee41" />
<img width="1876" height="908" alt="Screenshot 2026-08-13 104323" src="https://github.com/user-attachments/assets/e8bb2886-1707-4f3c-a77d-c86d5e94df98" />
<img width="1368" height="859" alt="Screenshot 2026-08-13 104329" src="https://github.com/user-attachments/assets/3a58c7c2-3390-47e8-8fb3-874b2dfce0c7" />



##  File Structure Documentation

### Core Application
* **`src/App.jsx`**: The main orchestrator component. It handles routing between the login screen and the main application, passing down necessary state from hooks to the child components.
* **`src/main.jsx`**: The entry point of the React application.

### Custom Hooks (Logic & State Management)
* **`src/hooks/useMovies.js`**: Handles fetching from the OMDB API, managing the infinite scroll pagination, shuffling suggestions, and processing search queries.
* **`src/hooks/useAuth.js`**: Manages user sessions, validating local login credentials against `localStorage`, and interacting with Firebase for Google Authentication.
* **`src/hooks/useHistory.js`**: Interacts with Firebase Firestore to persist and sync the user's Search History, Watchlist, and Watched lists.

### Components (UI Elements)
* **`src/components/LoginArea.jsx`**: Minimal UI, Spider-Man:themed landing page handling user sign-up and login forms.
* **`src/components/TopNavBar.jsx`**: The top navigation bar housing the intelligent autocomplete search box and user logout controls.
* **`src/components/FilterBar.jsx`**: The sticky bar containing quick-access buttons for the Watchlist, Watched movies, Roadmaps, and dropdowns for Genres and Years.
* **`src/components/MovieArea.jsx`**: The main layout grid that renders lists of movies and manages the hidden "Loading" sentinel for infinite scrolling.
* **`src/components/MovieBox.jsx`**: The individual movie card component. It displays the poster and overlay buttons, and houses the detailed pop-up modal when a movie is clicked.
* **`src/components/NoResults.jsx`**: A fallback UI component displayed when a user's search or custom list turns up empty.

### Utilities & Data
* **`src/spellChecker.js`**: Contains a custom Levenshtein distance matrix algorithm to auto-correct user typos against a local JSON database of movie titles.
* **`src/genreIds.js`**: A raw database of verified IMDb IDs used to manually populate the UI for specific genre and year searches.
* **`src/loginRules.js`**: Validation logic ensuring new passwords meet security criteria (capitals, numbers, special characters).
* **`src/firebase.js`**: Firebase configuration and initialization.

##  Known Limitations & Future Improvements
* **OMDB API Rate Limits:** The free tier of OMDB restricts usage to 1,000 requests per day. Heavy usage of the infinite scroll feature may cause the app to temporarily stop fetching data if the limit is exhausted.
* **Local Authentication:** Manual accounts are stored in the browser's `localStorage` rather than a secure backend. Clearing the browser cache will delete manual accounts (Google Auth remains unaffected).

##  Getting Started

1. Clone the repository
2. Run `npm install` to install dependencies
3. Run `npm run dev` to start the local development server
