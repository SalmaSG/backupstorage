import { useState } from 'react';

function WelcomeBanner() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('Click the button to see an event in action.');

  const handleClick = () => {
    setCount((prevCount) => prevCount + 1);
    setMessage(`Hello ${name || 'student'}! You clicked the button ${count + 1} time(s).`);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage(`Form submitted for ${name || 'student'}.`);
  };

  return (
    <section
      style={{
        backgroundColor: '#eef4ff',
        padding: '1.25rem',
        borderRadius: '12px',
        marginBottom: '1.5rem',
      }}
    >
      <h2>React Events in React JS</h2>
      <p>Events help your app respond to user actions like clicks, typing, and form submissions.</p>

      <button
        onClick={handleClick}
        style={{
          padding: '0.6rem 1rem',
          border: 'none',
          borderRadius: '8px',
          backgroundColor: '#2563eb',
          color: 'white',
          cursor: 'pointer',
        }}
      >
        Click Me
      </button>

      <p style={{ marginTop: '0.8rem' }}>Button clicks: {count}</p>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        style={{
          marginTop: '1rem',
          padding: '0.6rem',
          width: '220px',
          borderRadius: '8px',
          border: '1px solid #cbd5e1',
        }}
      />

      <form onSubmit={handleSubmit} style={{ marginTop: '1rem' }}>
        <button
          type="submit"
          style={{
            padding: '0.6rem 1rem',
            border: 'none',
            borderRadius: '8px',
            backgroundColor: '#16a34a',
            color: 'white',
            cursor: 'pointer',
          }}
        >
          Submit
        </button>
      </form>

      <p style={{ marginTop: '0.8rem', fontWeight: 'bold' }}>{message}</p>
    </section>
  );
}

export default WelcomeBanner;
