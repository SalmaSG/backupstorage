import { useState } from 'react';

function UserBadge({ user }) {
  // Early return: if there's no user, render nothing
  if (!user) return null;
  return (
    <div style={{ padding: '0.5rem', borderRadius: 8, background: '#eef2ff' }}>
      <strong>{user.name}</strong> — {user.role}
    </div>
  );
}

export default function ConditionalsDemo() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDetails, setShowDetails] = useState(true);
  const [items] = useState(['Apple', 'Banana']);
  const user = isLoggedIn ? { name: 'Alex', role: 'Student' } : null;

  return (
    <section style={{ padding: 16, borderRadius: 12, background: '#f8fafc' }}>
      <h2>React Conditionals — Patterns & Examples</h2>

      {/* 1) Ternary operator: choose one of two expressions */}
      <div style={{ marginBottom: 12 }}>
        <strong>Ternary:</strong>{' '}
        {isLoggedIn ? (
          <span>Welcome back, {user.name}!</span>
        ) : (
          <span>Please log in to see personalized content.</span>
        )}
      </div>

      {/* 2) Logical AND: render something only when the condition is truthy */}
      <div style={{ marginBottom: 12 }}>
        <strong>Logical AND (&&):</strong>{' '}
        {items.length > 0 && <span>We have {items.length} items.</span>}
      </div>

      {/* 3) Element variables: compute an element ahead of render */}
      <div style={{ marginBottom: 12 }}>
        <strong>Element variable:</strong>{' '}
        {(() => {
          let statusMessage;
          if (!isLoggedIn) statusMessage = <em>Guest</em>;
          else if (showDetails) statusMessage = <em>Member (details visible)</em>;
          else statusMessage = <em>Member</em>;
          return statusMessage;
        })()}
      </div>

      {/* 4) Conditional child component (early return inside component) */}
      <div style={{ marginBottom: 12 }}>
        <strong>Early return component:</strong>
        <div style={{ marginTop: 6 }}>
          <UserBadge user={user} />
        </div>
      </div>

      {/* 5) Using || to provide a fallback/default value */}
      <div style={{ marginBottom: 12 }}>
        <strong>Fallback with ||:</strong>{' '}
        <span>{user?.name || 'Anonymous'}</span>
      </div>

      {/* Controls to toggle state and see behavior */}
      <div style={{ marginTop: 16 }}>
        <button
          onClick={() => setIsLoggedIn((v) => !v)}
          style={{ marginRight: 8, padding: '0.4rem 0.8rem', borderRadius: 6 }}
        >
          {isLoggedIn ? 'Logout' : 'Login'}
        </button>

        <button
          onClick={() => setShowDetails((s) => !s)}
          style={{ padding: '0.4rem 0.8rem', borderRadius: 6 }}
        >
          Toggle Details
        </button>
      </div>

      {/* Short explanation for readers */}
      <p style={{ marginTop: 14, color: '#374151' }}>
        Summary: Use the ternary when you need two different outputs; use <code>&amp;&amp;</code> to
        conditionally show a node; use element variables for more complex logic; use early returns
        inside small components to skip rendering; use <code>||</code> for fallbacks.
      </p>
    </section>
  );
}
