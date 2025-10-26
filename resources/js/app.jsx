import React from 'react';
import ReactDOM from 'react-dom/client';

function App() {
    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1>Welcome to Laravel + React 🎉</h1>
            <p>This page is rendered by React inside Laravel.</p>
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('app')).render(<App />);
