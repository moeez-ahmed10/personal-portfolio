function Button({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors cursor-pointer">
      {label}
    </button>
  );
}

export default Button;