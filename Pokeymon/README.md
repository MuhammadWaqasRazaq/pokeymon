# Pokeymon Project

## Overview
This project is a React application that fetches and displays Pokémon data using the PokéAPI. It features a search functionality to find specific Pokémon and displays their details in a card format.

## Project Structure
```
Pokeymon
├── index.html          # Main HTML file serving as the entry point for the React application.
├── package.json        # Configuration file for npm, listing dependencies and scripts.
├── vite.config.js      # Configuration settings for Vite, the build tool used in the project.
├── .gitignore          # Specifies files and directories to be ignored by Git.
├── src
│   ├── main.jsx        # Entry point for the React application, rendering the App component.
│   ├── App.jsx         # Defines the App component, the main component of the application.
│   ├── pokey.jsx       # Defines the Pokey component, fetching and displaying Pokémon data.
│   ├── PokemonCard.jsx  # Renders individual Pokémon cards with their details.
│   └── App.css         # Contains the CSS styles for the application.
└── README.md           # Documentation for the project, including instructions and information.
```

## Getting Started

### Prerequisites
- Node.js and npm installed on your machine.

### Installation
1. Clone the repository:
   ```
   git clone <your-repo-url>
   ```
2. Navigate to the project directory:
   ```
   cd Pokeymon
   ```
3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application
To start the development server, run:
```
npm run dev
```
Open your browser and go to `http://localhost:3000` to view the application.

### Building for Production
To build the project for production, run:
```
npm run build
```
This will create a `dist` folder with the production-ready files.

## Deploying on GitHub Pages
1. Build the project by running `npm run build` in your project directory. This will create a `dist` folder with the production-ready files.
2. Create a new repository on GitHub.
3. Initialize a Git repository in your project folder if you haven't already:
   ```
   git init
   ```
4. Add the GitHub repository as a remote:
   ```
   git remote add origin <your-repo-url>
   ```
5. Add the built files to the repository:
   ```
   git add dist
   ```
6. Commit the changes:
   ```
   git commit -m "Deploy React app"
   ```
7. Push the changes to GitHub:
   ```
   git push -u origin main
   ```
8. Go to your GitHub repository settings and enable GitHub Pages to serve the `dist` folder.

Your React app should now be deployed and accessible via the GitHub Pages URL.