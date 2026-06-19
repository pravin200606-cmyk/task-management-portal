import React, { createContext, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AddTask from './pages/AddTask';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // Ensure Bootstrap JS triggers toggle menus correctly

// Create Context for Theme Toggle
export const ThemeContext = createContext();

function App() {
  // Read theme from localStorage or default to dark
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  // Apply theme to document attribute and persist on toggle
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <BrowserRouter>
        <div className="d-flex flex-column min-vh-100">
          <Navbar />
          <main className="flex-grow-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/add-task" element={<AddTask />} />
              {/* Fallback to Dashboard */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <footer className="py-4 text-center mt-auto border-top border-secondary border-opacity-10 text-secondary small">
            <div className="container">
              &copy; {new Date().getFullYear()} TaskHub. Built with React, Express & MySQL.
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </ThemeContext.Provider>
  );
}

export default App;
