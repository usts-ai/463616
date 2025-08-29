import React, { useEffect } from 'react';
import HomePage from './pages/HomePage';
import './App.css';

function App() {
  useEffect(() => {
    // Ajout du lien Tailwind CSS
    const tailwindCSSLink = document.createElement('link');
    tailwindCSSLink.rel = 'stylesheet';
    tailwindCSSLink.href = 'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css';
    document.head.appendChild(tailwindCSSLink);

    return () => {
      document.head.removeChild(tailwindCSSLink);
    };
  }, []);

  return (
    <div className="App">
      <HomePage />
    </div>
  );
}

export default App;
