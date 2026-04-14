import React from 'react';
import { useState } from "react";
import './styles.css';

import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark bg-gray-900 text-white min-h-screen" : "bg-gray-50 text-gray-900 font-sans"}>

      <header className="text-center py-8 bg-blue-500 text-white">
        <h1 className="text-4xl font-bold">My Portfolio</h1>

        {/* ONLY ADDITION (no design change) */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="mt-4 bg-white text-blue-600 px-4 py-2 rounded"
        >
          Toggle Dark Mode
        </button>

      </header>

      <main className="max-w-6xl mx-auto p-6">
        <AboutMe />
        <Education />
        <Experience />
        <Skills />
        <Contact />
      </main>

    </div>
  );
}

export default App;