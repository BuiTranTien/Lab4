import { useState } from 'react';
import MouseTracker from './components/MouseTracker';
import UncontrolledLogin from './components/UncontrolledLogin';
import PostFetcher from './components/PostFetcher';
import ControlledSignup from './components/ControlledSignup';
import ThemeDemo from './components/ThemeDemo';
import CounterDemo from './components/CounterDemo';

function App() {
  const [activeComponent, setActiveComponent] = useState('mouse');

  const components = {
    mouse: { name: 'MouseTracker', component: <MouseTracker /> },
    uncontrolled: { name: 'UncontrolledLogin', component: <UncontrolledLogin /> },
    postfetch: { name: 'PostFetcher', component: <PostFetcher /> },
    controlled: { name: 'ControlledSignup', component: <ControlledSignup /> },
    theme: { name: 'ThemeDemo', component: <ThemeDemo /> },
    counter: { name: 'CounterDemo', component: <CounterDemo /> },
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <div style={{
        backgroundColor: '#007bff',
        padding: '20px',
        color: 'white',
        marginBottom: '20px'
      }}>
        <h1>Lab 4: React Intermediate - Component Tester</h1>
        <p>Select a component to test:</p>
      </div>

      <div style={{ padding: '0 20px' }}>
        <div style={{ 
          display: 'flex', 
          gap: '10px', 
          marginBottom: '20px',
          flexWrap: 'wrap'
        }}>
          {Object.entries(components).map(([key, { name }]) => (
            <button
              key={key}
              onClick={() => setActiveComponent(key)}
              style={{
                padding: '10px 20px',
                backgroundColor: activeComponent === key ? '#007bff' : 'white',
                color: activeComponent === key ? 'white' : '#007bff',
                border: '2px solid #007bff',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              {name}
            </button>
          ))}
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          {components[activeComponent].component}
        </div>
      </div>
    </div>
  );
}

export default App;