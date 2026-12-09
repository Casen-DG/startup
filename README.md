CellSim Live

[My Notes](notes.md)

CellSim Live is a real-time, two-player simulation of the human body's fight to stay in balance.

### Elevator pitch

CellSim Live is a real-time, two-player simulation of the human body's internal balance. One player defends it as the "Balance Keeper," boosting immunity and repairing tissue. The other attacks as the "Invader," releasing pathogens and toxins. A simple rule-based engine drives every cell on the grid in real time, so no two matches play out the same way. It's Conway's Game of Life meets a live immunology experiment.

### Design

![Main menu](images/Login.png)
![Main dashboard](images/Main.png)
![Balance vs Chaos mode](images/BalanceVsChaos.png)

A control panel on one side sets the starting cell populations; a live grid on the other shows the tissue sample evolving. In "Balance vs. Crisis" mode, a Homeostasis meter and countdown timer sit up top, and each player gets two action buttons.

### Key features

- Set starting cell populations and watch the tissue evolve live
- Two-player "Balance vs. Crisis" mode with a countdown timer
- Save configurations and compete on a fastest-recovery leaderboard
- Auto-generated specimen names and facts from a third-party API

### Technologies

I am going to use the required technologies in the following ways.

- **HTML** - The login/menu page and the main simulation dashboard.
- **CSS** - Responsive layout with visual states tied to the Homeostasis Level.
- **React** - Component-based UI (grid, sliders, meter, leaderboard) that re-renders from WebSocket updates; routes between menu, lobby, and simulation.
- **Service** - Endpoints for rooms, saves, leaderboard, and login/logout; calls the [MyGene.info API](https://mygene.info/) to pull a real gene/protein summary fact for each cell type shown in the specimen log.
- **DB/Login** - Stores accounts, saved configurations, and the leaderboard.
- **WebSocket** - Broadcasts the live grid state and both players' actions in real time.


## 🚀 Specification Deliverable

> [!NOTE]
> Fill in this sections as the submission artifact for this deliverable. You can refer to this [example](https://github.com/webprogramming260/startup-example/blob/main/README.md) for inspiration.

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Git commit requirement)
- [x] Proper use of Markdown
- [x] A concise and compelling elevator pitch
- [x] Description of key features
- [x] Description of how you will use each technology including your 3rd party API and use of WebSocket
- [x] One or more rough sketches of your application. Images must be embedded in this file using Markdown image references.

## 🚀 AWS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] **Rented EC2 server** - Launched a t3.micro Ubuntu 26.04 LTS EC2 instance in us-east-2 (Ohio), installed Caddy as the web server.
- [x] **Leased domain name** -Registered `start-up-dingxi.click` through Route 53.
- [x] **Server accessible** from my domain: [https://startup.start-up-dingxi.click](https://startup.start-up-dingxi.click) — Configured a Route 53 A record pointing the domain at my EC2 instance's public IP, and edited the Caddyfile to enable automatic HTTPS via Let's Encrypt.

## 🚀 HTML deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **HTML pages** - Six pages: `index.html` (home menu), `login.html`, `play.html` (simulation), `leaderboard.html`, `log.html` (specimen log), and `settings.html`.
- [x] **Proper HTML element usage** - Each page uses `header`, `nav`, `main`, and `footer`, with `section`, `article`, `form`, `label`, `table`, and `ul`/`li` for content.
- [x] **Links** - The header nav links every page, the home menu links to Play, Log, Leaderboard, and Settings, and the footer links to my GitHub repo.
- [x] **Text** - Each page has headings and descriptive text, such as the home live activity list, the player role cards on Play, and the specimen descriptions on Log.
- [x] **3rd party API placeholder** - The home page has a "Quote of the day" placeholder for a quote API, and the Specimen Log page has placeholders for gene facts from the MyGene.info API.
- [x] **Images** - Design mockups (`images/Login.png`, `images/Main.png`, `images/BalanceVsChaos.png`) are embedded in this README. The pages draw the simulation visuals (radar and cell grid) with HTML elements styled by CSS.
- [x] **Login placeholder** - `login.html` has an email/password form with Log In and Create Account buttons, and the home page shows "Logged in as: Guest".
- [x] **DB data placeholder** - The leaderboard table shows recovery times that will be stored in and loaded from the database.
- [x] **WebSocket placeholder** - The home page "Live activity" panel and the two-player Play page (Balance Keeper vs. Invader) represent the real-time updates that will come over WebSocket.

## 🚀 CSS deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **Visually appealing colors and layout. No overflowing elements.** - A consistent dark theme defined with CSS variables (`--bg`, `--panel`, `--green`, `--red`, etc.) and panel-based layouts sized so content stays inside the viewport.
- [x] **Use of a CSS framework** - Bootstrap 5 for the navbar, buttons, forms, and the leaderboard table, with my own classes (like `.btn-keeper` and `.btn-invader`) on top.
- [x] **All visual elements styled using CSS** - Every element is styled in `main.css`, including the radar rings, the homeostasis meter, the cell grid, the player cards, and the log cards.
- [x] **Responsive to window resizing using flexbox and/or grid display** - CSS grid lays out the home page, the game area, the cell grid, and the log cards, and flexbox lays out the header, footer, and menus. Media queries at 900px, 768px, 600px, and 560px rearrange the layout on smaller screens.
- [x] **Use of a imported font** - Imported the Poppins font from Google Fonts and used it for the whole site.
- [x] **Use of different types of selectors including element, class, ID, and pseudo selectors** - Element selectors (`body`, `header`, `main`, `footer`, `a`), class selectors (`.panel`, `.cell`, `.menu-item`), ID selectors (`#brand`, `#countdown`), and pseudo selectors (`:hover`, `:focus`, `:last-child`, `::placeholder`).

## 🚀 React part 1: Routing deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon React deployed at https://simon.start-up-dingxi.click, GitHub link in the footer of every page, Git commits)
- [x] **Bundled using Vite** - Installed Vite, React, React Router, and Bootstrap with npm. `npm run dev` runs the Vite dev server with hot reloading, and `deployReact.sh` runs `npm run build` to bundle the app for production.
- [x] **Components** - Converted all six HTML pages (Home, Login, Play, Leaderboard, Log, Settings) into React components under `src/`, with the shared header and footer in `src/app.jsx`. The original CSS was moved to `src/app.css` so every page keeps its original look. The Play cell grid is rendered from an array with `map()`.
- [x] **Router** - Used `BrowserRouter`, `Routes`, and `Route` from react-router-dom to map `/`, `/login`, `/play`, `/leaderboard`, `/log`, and `/settings` to their components, plus a catch-all 404 route. Navigation uses `NavLink`/`Link`, so pages switch without a full reload. Caddy uses `try_files {path} /index.html` so refreshing any route works.

## 🚀 React part 2: Reactivity deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon deployed, GitHub link, Git commits)
- [x] **All functionality implemented or mocked out** - Every page is now a working React component:
  - **Login** (`login.jsx`, `unauthenticated.jsx`, `authenticated.jsx`) - Log in / create account stores the user name in `localStorage`; the app remembers you after a refresh and Log Out clears it. Play, Leaderboard, Log, and Settings only appear in the nav after logging in, and the header shows "Logged in as".
  - **Settings** (`settings.jsx`) - Sliders for healthy %, pathogen %, and game duration are saved to `localStorage` (`cellsimSettings`). Save is disabled when the two percentages add up to more than 100.
  - **Play** (`play.jsx`, `simulation.js`, `cellGrid.jsx`, `homeostasisMeter.jsx`, `playerPanel.jsx`) - A 20x20 cell grid runs a rule-based simulation with a countdown timer and a live Homeostasis %. The Balance Keeper can Boost Immunity or Repair Tissue. The Invader opponent is mocked with `setInterval` (stand-in for future WebSocket messages). When time runs out the result is shown and the score is saved to `localStorage`.
  - **Leaderboard** (`leaderboard.jsx`) - Reads saved scores from `localStorage`, sorts them, and highlights the current user's row.
  - **Specimen Log** (`log.jsx`) - Gene facts are mocked with hard-coded data and a simulated loading delay, in place of the future MyGene.info API call.
  - **Home** (`home.jsx`) - "View on GitHub" link to this repository, a welcome message with the user name, a mocked live activity feed (`setInterval`), and a mocked quote of the day.
- [x] **Hooks** - `useState` manages login state, settings, the grid, timer, running/game-over state, events, scores, and activity. `useEffect` loads data from `localStorage` on mount, runs the simulation and opponent timers with `setInterval`/`setTimeout`, and cleans them up with `clearInterval`/`clearTimeout`.

## 🚀 Service deliverable

Startup Service deliverable — for this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon Service deployed at https://simon.start-up-dingxi.click, GitHub link, Git commits)
- [x] **Node.js/Express HTTP service** - `service/index.js` is an Express app (`express.json()` body parsing, `cookie-parser`, an `apiRouter` mounted at `/api`, a default error handler) that listens on port 4000 by default, or the port passed as the first command-line argument. In development, `vite.config.js` proxies `/api` to `http://localhost:4000`.
- [x] **Static middleware for frontend** - `app.use(express.static('public'))` serves the Vite build (`dist`, deployed as `service/public`), and an SPA fallback returns `index.html` for unknown paths so React Router routes like `/leaderboard` load directly.
- [x] **Calls to third party endpoints** - The Specimen Log page (`src/log/log.jsx`) calls MyGene.info (`https://mygene.info/v3/query?q=symbol:TP53&fields=name,symbol,summary&size=1`) from the browser and displays the gene symbol, name and the first 300 characters of the summary, with loading and error states.
- [x] **Backend service endpoints** - In `service/index.js`:
  - `POST /api/auth/create` - register (409 if the email already exists)
  - `PUT /api/auth/login` - log in (401 on bad email/password)
  - `DELETE /api/auth/logout` - log out (clears the token)
  - `GET /api/scores` - top 10 scores, highest first
  - `POST /api/score` - submit `{name, score, date}`, returns the new top 10
  - `GET /api/settings` / `PUT /api/settings` - per-user healthy / pathogen / duration settings (defaults 60 / 20 / 60, validated on save)
- [x] **Frontend calls service endpoints** - All requests handle errors and show a message on the page:
  - `src/login/unauthenticated.jsx` - Log In / Create Account call `/api/auth/login` and `/api/auth/create`
  - `src/login/authenticated.jsx` - Log Out calls `DELETE /api/auth/logout`
  - `src/play/play.jsx` - loads `GET /api/settings` to set up the game and `POST /api/score` when the game ends
  - `src/leaderboard/leaderboard.jsx` - `GET /api/scores` (empty state and current-user highlight kept)
  - `src/settings/settings.jsx` - `GET /api/settings` on load, `PUT /api/settings` on save
- [x] **Supports registration, login, logout, and restricted endpoint** - Register and log in set an auth token (a `uuid` v4) in a `token` cookie (`httpOnly`, `secure`, `sameSite: 'strict'`). Log out deletes the token on the server and clears the cookie. The `verifyAuth` middleware protects `/api/scores`, `/api/score` and `/api/settings` and returns 401 when the token is missing or invalid (including after logout).
- [x] **Uses BCrypt to hash passwords** - `bcrypt.hash(password, 10)` stores only the password hash when a user registers, and `bcrypt.compare` checks it at login (`bcryptjs`, `service/index.js`). Users, scores, and settings are persisted in MongoDB as documented in the DB deliverable below.

## 🚀 DB deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] I completed the prerequisites for this deliverable (Simon Service deployed at https://simon.start-up-dingxi.click, GitHub link, Git commits)
- [x] **Stores data in MongoDB** - `service/database.js` uses the MongoDB driver and the `cellsim` database. `POST /api/score` inserts `{ name, score, date }` documents into the `score` collection, while `GET /api/scores` reads the highest 10 scores. `PUT /api/settings` upserts each user's `{ healthy, pathogen, duration }` document in the `settings` collection, and `GET /api/settings` reads it back, so scores and per-user settings survive service restarts.
- [x] **Stores credentials in MongoDB** - Registration hashes passwords with `bcryptjs` before `addUser` stores users in the `user` collection. Login verifies the hash with `bcrypt.compare`, creates a UUID token, and stores it in MongoDB with `updateUser` as well as in an `httpOnly`, `secure`, `sameSite: 'strict'` cookie. Logout removes the token from MongoDB with `replaceOne` and clears the cookie; `verifyAuth` validates protected requests by looking up the cookie token in the database.

## 🚀 WebSocket deliverable

For this deliverable I did the following. I checked the box `[x]` and added a description for things I completed.

- [x] **Backend listens for WebSocket connection** - `service/peerProxy.js` creates a `WebSocketServer` (`ws` package) attached to the same HTTP server returned by `app.listen` in `service/index.js`. It forwards each message to every other connected client and pings clients every 10 seconds to drop dead connections.
- [x] **Frontend makes WebSocket connection** - `src/gameNotifier.js` opens a WebSocket to `/ws` (`ws://` in development, `wss://` in production) when the app loads, and reconnects 3 seconds after a disconnect. In development `vite.config.js` proxies `/ws` to port 4000.
- [x] **Data sent over WebSocket connection** - `broadcast()` in `src/gameNotifier.js` sends JSON `{type, from, value}`. `src/play/play.jsx` broadcasts every action a player uses (`action`) and the final homeostasis score when a game ends (`score`).
- [x] **WebSocket data displayed** - On the Play page, actions from other players are applied to the grid and listed in the event log. On the Home page, the "Live activity" list shows other players' actions and finished-game scores as they arrive.
- [x] **Application is fully functional** - The mock opponent and the fake activity feed were removed, and the hard-coded "Continue/Load Simulation" menu items were deleted. Everything on the Home and Play pages now comes from real users over WebSocket or from the database.
