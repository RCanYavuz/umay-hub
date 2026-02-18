# Umay-Hub

Umay-Hub is a comprehensive platform designed to empower university students by connecting them with essential opportunities. From internships and grants to competitions and team-building for projects, Umay-Hub serves as a one-stop centralized hub to help students design their future today.


## 🚀 Features

- **Internship Opportunities (`/internships`)**: Browse and apply for internship listings from top companies.
- **Competitions (`/competitions`)**: Discover and participate in hackathons, contests, and major events like Teknofest.
- **Events (`/events`)**: Stay updated with student-focused seminars, workshops, and social gatherings.
- **Grants & Scholarships (`/grants`)**: Access financial aid opportunities and scholarship programs.
- **Team Building (`/team-up`)**: Find talented teammates for your projects or start-ups.
- **Sponsorships (`/sponsorship`)**: Explore sponsorship opportunities for student clubs and initiatives.
- **Support Center (`/support`)**: Get help and guidance on using the platform.
- **Secure Authentication**: Robust user registration and login system.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [Shadcn UI](https://ui.shadcn.com/) & [Radix UI](https://www.radix-ui.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Theming**: [next-themes](https://github.com/pacocoursey/next-themes) (Dark/Light mode support)

## 📂 Project Structure

```bash
umay-hub/
├── src/
│   ├── app/              # Next.js App Router pages and layouts
│   ├── components/       # Reusable UI components
│   ├── features/         # Feature-based modules (auth, internships, etc.)
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility libraries and configurations
│   ├── types/            # TypeScript type definitions
│   └── utils/            # Helper utility functions
├── public/               # Static assets
├── package.json          # Project dependencies and scripts
├── tailwind.config.ts    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## 🏁 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/umay-hub.git
   cd umay-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open the application**
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## 📜 Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts the production server.
- `npm run lint`: Runs ESLint to check for code quality issues.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

[MIT](LICENSE)
