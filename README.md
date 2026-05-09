# Martial Arts Tournament Bracket Platform (Frontend)

A robust, modern Angular 18 application designed to manage Jiu-Jitsu and Wrestling tournaments. This platform automates the creation of tournament brackets, handles competitor registration by weight and belt level, and provides real-time updates for an engaging live event experience.

> 💡 **Nota:** Este repositorio contiene únicamente la aplicación Frontend (Angular). Puedes explorar la API REST en el **[Repositorio del Backend (Spring Boot) ⚙️](https://github.com/albertwork15-art/martial-arts-tournament)**.

## Architecture & Tech Stack

### Frontend (Angular 18)
- **Framework**: Built with Angular 18 utilizing Signals for optimal state management.
- **UI/UX Design**: Modern, dark-themed interface crafted with Tailwind CSS, featuring neon accents to highlight belt colors and essential data.
- **Dynamic Brackets**: Leverages D3.js to render complex tournament trees.
- **Admin Dashboard**: Real-time analytical dashboard using Chart.js to visualize registration statistics and academy performance.
- **HTTP Client**: Uses Angular's modern `provideHttpClient` with Fetch API for connecting to the Spring Boot Backend.

## Getting Started

### Prerequisites
- Node.js (v18+)
- Angular CLI

### Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/albertwork15-art/martial-arts-frontend.git
   cd martial-arts-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the application:
   ```bash
   npm start
   ```

4. Access the application:
   Navigate to http://localhost:4200 in your browser. Ensure the backend is running on `http://localhost:8080`.

## Future Enhancements
- Integration with WebSockets for real-time live-updating brackets.
- Authentication integration (JWT).
