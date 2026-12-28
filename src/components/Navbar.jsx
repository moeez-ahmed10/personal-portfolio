import Button from "./Button";

function Navbar({ name, isDarkMode, toggleDarkMode }) {
  return (
    <header className="sticky top-0 z-10 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-700">
      <nav className="max-w-4xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">{name}'s Portfolio</h1>
        <div className="flex items-center gap-6">
          
          <a href="#about" className="hover:text-indigo-500">About</a>
          <a href="#skills" className="hover:text-indigo-500">Skills</a>
          <a href="#projects" className="hover:text-indigo-500">Projects</a>

          <Button
            label={isDarkMode ? "Light Mode" : "Dark Mode"}
            onClick={toggleDarkMode}
          />
        </div>
      </nav>
    </header>
  );
}

export default Navbar;