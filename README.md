🏨 Hotel Booking & Custom Itinerary Planner

A modern, interactive hotel booking system that lets users select destinations, compare hotels, customize meal plans, and view detailed daily pricing breakdowns — all in a beautiful, responsive single-page application.

✨ Features

- **Multi-Destination Support** — Browse and book hotels across Turkey, UAE, and Italy
- **Dynamic Itinerary Builder** — Configure check-in/check-out dates and number of guests
- **Flexible Meal Board Options** — Choose between Full Board, Half Board, or No Board plans
- **Daily Configuration Table** — Customize meals (lunch & dinner) on a per-day basis
- **Real-Time Price Calculation** — See a detailed cost breakdown updated instantly as you adjust your trip
- **Step-by-Step Booking Flow** — Guided multi-step process with a visual step indicator
- **Booking Summary** — Review all selections with a complete pricing overview before confirming
- **Citizenship Selection** — Select your nationality from a curated list of countries

🛠️ Tech Stack

| Category        | Technology                                                                 |
| --------------- | -------------------------------------------------------------------------- |
| **Framework**   | [React 19](https://react.dev/) — Component-based UI with hooks & context  |
| **Build Tool**  | [Vite 8](https://vite.dev/) — Lightning-fast dev server & optimized builds |
| **Styling**     | [Tailwind CSS 4](https://tailwindcss.com/) — Utility-first CSS framework  |
| **Linting**     | [ESLint 10](https://eslint.org/) — Code quality & consistency enforcement  |
| **Fonts**       | [Google Fonts](https://fonts.google.com/) — Inter & Plus Jakarta Sans     |
| **Package Mgr** | [pnpm](https://pnpm.io/) — Fast, disk-efficient package manager           |

📁 Project Structure

```
hotel_booking_system/
├── public/                     # Static assets (favicon, etc.)
├── src/
│   ├── assets/                 # Images & media
│   ├── components/
│   │   ├── InitialConfigForm.jsx   # Step 1 — Destination, dates, guests & board selection
│   │   ├── DailyConfigTable.jsx    # Step 2 — Per-day meal customization table
│   │   ├── BookingSummary.jsx      # Step 3 — Final review & pricing breakdown
│   │   └── StepIndicator.jsx       # Visual progress indicator
│   ├── context/
│   │   └── BookingContext.jsx      # Global state management via React Context
│   ├── data.js                 # Static data (countries, hotels, meals, board types)
│   ├── App.jsx                 # Root application component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html                  # HTML entry point
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint configuration
├── package.json                # Dependencies & scripts
└── pnpm-lock.yaml              # Lockfile
```

🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **pnpm** (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/samirk98/hotel_booking_system.git
cd hotel_booking_system

# Install dependencies
pnpm install
```

### Development

```bash
# Start the development server
pnpm dev
```

The app will be available at `http://localhost:5173`.

### Production Build

```bash
# Build for production
pnpm build

# Preview the production build locally
pnpm preview
```

### Linting

```bash
# Run ESLint
pnpm lint
```

🧩 How It Works

1. **Configure Your Trip** — Select a destination country, hotel, check-in/check-out dates, number of adults & children, citizenship, and preferred meal board type.
2. **Customize Daily Meals** — For Half Board or No Board plans, pick specific lunch and dinner options for each day of your stay from a curated list of local cuisine.
3. **Review & Confirm** — View a comprehensive booking summary with a full pricing breakdown including hotel costs, meal costs, and total per-person and overall charges.