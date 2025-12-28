import { useEffect } from 'react';

function MouseTracker() {
  useEffect(() => {
    // Setup: Add event listener
    const handleMouseMove = (e) => {
      console.log(`X: ${e.clientX}, Y: ${e.clientY}`);
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Cleanup: Remove event listener
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      console.log('MouseTracker cleanup - event listener removed');
    };
  }, []); // Empty dependency array - run once on mount

  return (
    <div style={{ padding: '20px' }}>
      <h2>Mouse Tracker</h2>
      <p>Move your mouse and check the console!</p>
    </div>
  );
}

export default MouseTracker;