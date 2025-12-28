import { useRef } from 'react';

function UncontrolledLogin() {
  const usernameRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Username: ${usernameRef.current.value}`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Uncontrolled Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          ref={usernameRef}
          placeholder="Enter username"
          style={{ marginRight: '10px', padding: '5px' }}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default UncontrolledLogin;