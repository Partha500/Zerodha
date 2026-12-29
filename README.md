# Zerodha Clone

A full-stack **Zerodha** web application clone built with React, Bootstrap, and Font Awesome (with a dedicated backend folder ready for Node.js/Express API integration).

> **Project Status:** Work in progress — Home, About, Products, Pricing, and Support landing pages are implemented with **React Router**, reusable **`props`** components, and custom global CSS in `index.css`. `Signup` and the `backend/` API are up next.

---

## Features

- **Client-Side Routing (`react-router-dom`)**
  - `<BrowserRouter>` wrapping persistent `<Navbar />` and `<Footer />` across all views
  - Instant SPA navigation with `<Link to="...">` (zero full-page reloads)
  - Catch-all `path="*"` route rendering `NotFound` (404 page)
- **Home Landing Page** (`src/landing_page/home/`)
  - Complete sections: `Hero`, `Awards`, `Stats`, `Pricing`, `Education`, and shared `OpenAccount`
- **About Page** (`src/landing_page/about/`)
  - `AboutPage` combining `Hero` and `Team`
- **Products Page** (`src/landing_page/products/`)
  - `ProductsPage` with `Hero`, `Universe`, and reusable `LeftSection` / `RightSection` components driven by React **`props`** (Kite, Console, Coin, Kite Connect API, Varsity)
- **Pricing Page** (`src/landing_page/pricing/`)
  - `PricingPage` combining `Hero`, shared `OpenAccount`, and `Brokerage`
- **Shared Layout Components**
  - `Navbar`, `OpenAccount`, `Footer`, `NotFound`
- **Support Page** (`src/landing_page/support/`)
  - `SupportPage` with full-width `Hero` (`container-fluid` + `#supportHero` custom CSS) and `CreateTicket` grid
- **Upcoming Page Scaffolds**
  - `signup/` — `Signup` *(placeholder)*
- **Styling & Icons**
  - Bootstrap `5.3.3` (CDN, locked to light mode via `data-bs-theme="light"`)
  - Custom global CSS in `src/index.css` (`.nav-link`, `#supportHero`, `#supportWrapper`)
  - Font Awesome `4.7.0` bundled locally in `public/font-awesome/`

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React `19.3.1` (`react-scripts` `5.0.1`) |
| Routing | `react-router-dom` `^7.18.8` |
| Styling | Bootstrap `5.3.3` (CDN) |
| Icons | Font Awesome `4.7.0` (local assets) |
| Backend | *(Planned in `backend/`)* |

---

## Project Structure

```text
ZERODHA4/
├── backend/                     # Placeholder for upcoming backend API
├── frontend/
│   ├── public/
│   │   ├── font-awesome/        # Font Awesome 4.7.0 CSS & webfonts
│   │   ├── media/images/        # Landing page images & SVG assets
│   │   └── index.html           # App shell (Bootstrap & Font Awesome links)
│   ├── src/
│   │   ├── landing_page/
│   │   │   ├── about/           # AboutPage, Hero, Team
│   │   │   ├── home/            # HomePage, Hero, Awards, Stats, Pricing, Education
│   │   │   ├── pricing/         # PricingPage, Hero, Brokerage
│   │   │   ├── products/        # ProductsPage, Hero, LeftSection, RightSection, Universe
│   │   │   ├── signup/          # Signup (placeholder)
│   │   │   ├── support/         # SupportPage (placeholder), Hero, CreateTicket
│   │   │   ├── Footer.js
│   │   │   ├── Navbar.js
│   │   │   ├── NotFound.js
│   │   │   └── OpenAccount.js
│   │   ├── index.css
│   │   └── index.js
│   └── package.json
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** (v16 or higher recommended)
- **npm**

### Run the Frontend Locally

```bash
# 1. Clone the repository
git clone https://github.com/Partha500/Zerodha.git
cd Zerodha/frontend

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at `http://localhost:3000`.

### Available Scripts (inside `frontend/`)

| Command | Description |
| --- | --- |
| `npm start` | Runs the app in development mode |
| `npm run build` | Builds the app for production to `frontend/build/` |
| `npm test` | Launches the interactive test runner |

---

## Roadmap

- [x] Project setup (React + Bootstrap `5.3.3` + Font Awesome)
- [x] Home page (`Hero`, `Awards`, `Stats`, `Pricing`, `Education`, `OpenAccount`)
- [x] Shared layout (`Navbar`, `Footer`, `OpenAccount`, `NotFound`)
- [x] Client-side routing with `react-router-dom`
- [x] About page (`Hero`, `Team`)
- [x] Products page (`Hero`, `LeftSection` & `RightSection` with `props`, `Universe`)
- [x] Pricing page (`Hero`, `OpenAccount`, `Brokerage`)
- [x] Support page (`Hero`, `CreateTicket`) + custom CSS in `index.css`
- [ ] Complete `Signup` page
- [ ] Build backend API inside `backend/`

---

## Author

**Partha Pratim Choudhury** — [@Partha500](https://github.com/Partha500)

---

## Note

This project is built for educational and portfolio purposes and is not affiliated with Zerodha.
