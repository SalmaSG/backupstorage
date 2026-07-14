import { useState } from 'react';

function StateDemo() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('Student');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <section
      style={{
        backgroundColor: '#fef3c7',
        padding: '1.25rem',
        borderRadius: '12px',
        marginBottom: '1.5rem',
      }}
    >
      <h2>React State using useState</h2>
      <p>useState helps us store and update data inside a component.</p>

      <div style={{ marginBottom: '0.8rem' }}>
        <strong>Counter:</strong> {count}
      </div>

      <button
        onClick={() => setCount(count + 1)}
        style={{
          padding: '0.5rem 0.9rem',
          marginRight: '0.5rem',
          border: 'none',
          borderRadius: '8px',
          backgroundColor: '#9333ea',
          color: 'white',
          cursor: 'pointer',
        }}
      >
        Increase
      </button>

      <button
        onClick={() => setCount(0)}
        style={{
          padding: '0.5rem 0.9rem',
          border: 'none',
          borderRadius: '8px',
          backgroundColor: '#6b7280',
          color: 'white',
          cursor: 'pointer',
        }}
      >
        Reset
      </button>

      <div style={{ marginTop: '1rem' }}>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Type your name"
          style={{
            padding: '0.6rem',
            width: '220px',
            borderRadius: '8px',
            border: '1px solid #d1d5db',
          }}
        />
        <p style={{ marginTop: '0.5rem' }}>Hello, {name}!</p>
      </div>

      <div style={{ marginTop: '1rem' }}>
        <button
          onClick={() => setIsLoggedIn(!isLoggedIn)}
          style={{
            padding: '0.5rem 0.9rem',
            border: 'none',
            borderRadius: '8px',
            backgroundColor: '#dc2626',
            color: 'white',
            cursor: 'pointer',
          }}
        >
          {isLoggedIn ? 'Logout' : 'Login'}
        </button>
        <p style={{ marginTop: '0.5rem' }}>
          Status: {isLoggedIn ? 'Logged In' : 'Logged Out'}
        </p>
      </div>
    </section>
  );
}

export default StateDemo;
