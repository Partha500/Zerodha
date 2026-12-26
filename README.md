# Zerodha Clone

A full-stack **Zerodha** web application clone built with React, Bootstrap, and Font Awesome (with a dedicated backend folder ready for Node.js/Express API integration).

> **Project Status:** Work in progress — currently building the landing page UI (`Hero` and `Awards` sections completed, remaining sections and backend API scaffolded).

---

## Features

- **Home Landing Page** (`src/landing_page/home/`)
  - `Hero` section with main call-to-action and banner illustration
  - `Awards` section showcasing asset classes and press logos
  - `Stats`, `Pricing`, and `Education` sections *(scaffolded)*
- **Additional Page Scaffolds**
  - `about/` — `AboutPage`, `Hero`, `Team`
  - `pricing/` — `PricingPage`, `Hero`, `Brokerage`
  - `products/` — `Hero`, `LeftSection`, `RightSection`, `Universe`
  - `signup/` — `Signup`
  - `support/` — `SupportPage`, `Hero`, `CreateTicket`
- **Shared Layout Components**
  - `Navbar`, `OpenAccount`, `Footer`
- **Styling & Icons**
  - Bootstrap `6.0.0-alpha.2` (explicitly locked to light mode via `data-bs-theme="light"`)
  - Font Awesome `4.7.0` bundled locally in `public/font-awesome/`

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React `19.3.1` (`react-scripts` `5.0.1`) |
| Styling | Bootstrap `6.0.0-alpha.2` (CDN) |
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
│   │   │   ├── about/
│   │   │   ├── home/            # HomePage, Hero, Awards, Stats, Pricing, Education
│   │   │   ├── pricing/
│   │   │   ├── products/
│   │   │   ├── signup/
│   │   │   ├── support/
│   │   │   ├── Footer.js
│   │   │   ├── Navbar.js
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

- [x] Project setup (React + Bootstrap + Font Awesome)
- [x] Home `Hero` and `Awards` sections
- [ ] Complete `Stats`, `Pricing`, `Education`, `Navbar`, `OpenAccount`, and `Footer` components
- [ ] Add routing for About, Products, Pricing, Support, and Signup pages
- [ ] Build backend API inside `backend/`

---

## Author

**Partha Pratim Choudhury** — [@Partha500](https://github.com/Partha500)

---

## Note

This project is built for educational and portfolio purposes and is not affiliated with Zerodha.
