# Martial Arts Tournament Bracket Platform - Frontend Client

Frontend client application for the **Martial Arts Tournament Bracket Platform**, designed to manage Brazilian Jiu-Jitsu and Wrestling tournaments. This client provides real-time bracket visualization, competitor registration panels, and live standings.

*Note: This repository contains only the client-side application. The backend REST API and core business services are located in the [Martial Arts Tournament Backend Repository](https://github.com/albertwork15-art/martial-arts-tournament).*

---

## Technical Stack & Architecture

The frontend is designed with a component-based structure focusing on state reactivity and low rendering overhead.

### Frontend (Angular 18)
*   **Framework:** Angular 18 using Signals for state management.
*   **UI/UX Design:** Dark-themed responsive interface designed with Tailwind CSS.
*   **Dynamic Brackets:** Uses D3.js to render complex tournament trees that animate dynamically as results are posted.
*   **Interactive Management:** Emplements Angular Material `CdkDrag` for admin drag-and-drop bracket adjustments.
*   **Admin Dashboard:** Analytical reports using Chart.js to visualize registrations and academy performance.

---

## Features
*   **Dynamic Bracket Tree:** Competitor positions update dynamically in the tournament view.
*   **Drag-and-Drop Adjustment:** Admins can adjust seeding layouts interactively.
*   **Academy Standings Chart:** Real-time data visualization of the team trophy standings.

---

## Local Setup & Development

### Prerequisites
*   Node.js (v18+)
*   npm (v9+)

### Steps to Run
1.  **Clone the repository:**
    ```bash
    git clone https://github.com/albertwork15-art/martial-arts-frontend.git
    cd martial-arts-frontend
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Start the local development server:**
    ```bash
    npm start
    ```
    *The client will run on `http://localhost:4200/`. Ensure the backend REST API is running concurrently on port 8080.*
