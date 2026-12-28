import { useState } from "react";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

function App() {
  const myName = "Moeez Ahmed";
  const [isDarkMode, setIsDarkMode] = useState(false);

  function toggleDarkMode() {
    setIsDarkMode(!isDarkMode);
  }

  return (
    <div className={isDarkMode ? "dark" : ""}>
      <div className="min-h-screen bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-100">
        <Navbar
          name={myName}
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
        />

        <main className="max-w-4xl mx-auto px-6">
          <About />
          <Skills />
          <Projects />
        </main>

        <Footer name={myName} />
      </div>
    </div>
  );
}

export default App;