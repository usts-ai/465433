import React, { useEffect } from 'react';
import './App.css';
import Dashboard from './pages/Dashboard';

function App() {
  useEffect(() => {
    // Charger Font Awesome depuis CDN
    const fontAwesomeScript = document.createElement('script');
    fontAwesomeScript.src = 'https://kit.fontawesome.com/a076d05399.js';
    fontAwesomeScript.crossOrigin = 'anonymous';
    document.head.appendChild(fontAwesomeScript);

    // Charger Tailwind CSS depuis CDN
    const tailwindLink = document.createElement('link');
    tailwindLink.rel = 'stylesheet';
    tailwindLink.href = 'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css';
    document.head.appendChild(tailwindLink);

    // Nettoyer les scripts lorsque le composant est démonté
    return () => {
      document.head.removeChild(fontAwesomeScript);
      document.head.removeChild(tailwindLink);
    };
  }, []);

  return (
    <div className="App">
      <Dashboard />
    </div>
  );
}

export default App;
