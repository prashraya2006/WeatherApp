import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from './Navbar';
import Home from './Home';
import About from './About';
import Contact from './Contact';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((previousMode) => !previousMode);
  };

  return (
    <BrowserRouter>
      <div className={`app-shell ${darkMode ? 'dark-theme' : 'light-theme'}`}>
        <Navbar />

        <main className="page-container">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  darkMode={darkMode}
                  toggleTheme={toggleTheme}
                />
              }
            />

            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            <Route
              path="*"
              element={
                <div className="not-found">
                  <h1>404 - Page Not Found</h1>
                  <p>The page you are looking for does not exist.</p>
                </div>
              }
            />
          </Routes>
        </main>

        <footer className="footer">
          <p>Weather App | Built with React and OpenWeatherMap</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;