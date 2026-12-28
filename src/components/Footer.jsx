function Footer({ name }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 dark:border-slate-700 py-6 text-center text-slate-500 dark:text-slate-400">
      <p>
        Made by {name} – {year}
      </p>
    </footer>
  );
}

export default Footer;