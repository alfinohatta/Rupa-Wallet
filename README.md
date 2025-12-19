# Rupa Wallet - Digital Finance Landing Page

## About The Project

Rupa Wallet is a modern, professional, and fully responsive landing page for a fictional digital wallet service targeting the Indonesian market. This project showcases a clean, high-energy user interface built with the latest web technologies. It is designed to be a fast, secure, and visually appealing marketing website to attract and inform potential users about the features of Rupa Wallet.

**Project Category:** Web Application / Marketing Landing Page

## Key Features

- **Modern UI/UX:** Clean, bold, and energetic design with a vibrant color palette and strong typography.
- **Fully Responsive:** Adapts seamlessly to all screen sizes, from mobile phones to desktop monitors.
- **Component-Based Architecture:** Built with reusable React components for easy maintenance and scalability.
- **AI-Powered Content:** Includes a Genkit-powered flow for generating personalized character dialogue, showcasing potential for dynamic, AI-driven user experiences.
- **Functional Contact Form:** A complete, validated contact form using modern practices (`react-hook-form` and `zod`) for user inquiries.
- **Optimized for Performance:** Leverages Next.js features like the App Router and Server Components for a fast user experience.

## Tech Stack & Tools

This project is built with a modern, production-ready technology stack:

- **Framework:** [Next.js](https://nextjs.org/) (with App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **UI Library:** [React](https://react.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **UI Components:** [ShadCN/UI](https://ui.shadcn.com/)
- **AI Integration:** [Genkit](https://firebase.google.com/docs/genkit) for running AI flows.
- **Form Handling:** [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/) for robust form validation.

## Project Structure

The project follows a standard Next.js App Router structure:

```
/
├── public/               # Static assets
├── src/
│   ├── app/              # Main application routes, layouts, and pages
│   ├── components/       # Reusable UI components (ShadCN, layout, sections)
│   ├── lib/              # Utility functions and shared libraries
│   ├── ai/               # Genkit AI flows and configuration
│   └── ...
├── tailwind.config.ts    # Tailwind CSS configuration
├── next.config.ts        # Next.js configuration
└── package.json          # Project dependencies and scripts
```

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) or any other package manager

### Installation & Development

1.  **Clone the repository:**
    ```sh
    git clone <your-repository-url>
    ```

2.  **Navigate to the project directory:**
    ```sh
    cd <project-directory>
    ```

3.  **Install NPM packages:**
    ```sh
    npm install
    ```

4.  **Run the development server:**
    ```sh
    npm run dev
    ```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result. You can start editing the main page by modifying `src/app/page.tsx`.

### Building for Production

To create a production-ready build, run:
```sh
npm run build
```

This will create an optimized version of your app in the `.next` folder.

### Running in Production

To start the production server, use:
```sh
npm run start
```
