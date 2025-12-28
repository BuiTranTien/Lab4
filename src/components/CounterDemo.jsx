import useLocalStorage from '../hooks/useLocalStorage';

function CounterDemo() {
  const [count, setCount] = useLocalStorage('myCounter', 0);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Persistent Counter (useLocalStorage)</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)} style={{ marginRight: '10px' }}>
        Increment
      </button>
      <button onClick={() => setCount(0)}>
        Reset
      </button>
      <p style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
        This counter persists after page refresh!
      </p>
    </div>
  );
}

export default CounterDemo;