import { useState, useContext } from 'react';
import ThemeContext from '../context/ThemeContext';

// Deeply nested button component
function ThemedButton() {
  const theme = useContext(ThemeContext);

  const styles = {
    light: {
      backgroundColor: '#fff',
      color: '#000',
      border: '1px solid #ccc',
      padding: '10px 20px',
      cursor: 'pointer'
    },
    dark: {
      backgroundColor: '#333',
      color: '#fff',
      border: '1px solid #666',
      padding: '10px 20px',
      cursor: 'pointer'
    }
  };

  return (
    <button 
      style={styles[theme]}
      className={`button-${theme}`}
    >
      I'm a {theme} themed button!
    </button>
  );
}

// Toolbar component
function Toolbar() {
  return (
    <div style={{ padding: '10px', border: '1px dashed #999', margin: '10px' }}>
      <h4>Toolbar</h4>
      <ThemedButton />
    </div>
  );
}

// Dashboard component
function Dashboard() {
  return (
    <div style={{ padding: '10px', border: '1px solid #666', margin: '10px' }}>
      <h3>Dashboard</h3>
      <Toolbar />
    </div>
  );
}

// Main ThemeDemo component with Provider
function ThemeDemo() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={theme}>
      <div style={{ padding: '20px' }}>
        <h2>Theme Context Demo</h2>
        <button onClick={toggleTheme} style={{ marginBottom: '20px', padding: '10px' }}>
          Toggle Theme (Current: {theme})
        </button>
        <Dashboard />
      </div>
    </ThemeContext.Provider>
  );
}

export default ThemeDemo;