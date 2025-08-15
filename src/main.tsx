// main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client'; // 👈 updated import
import '@/index.css';
import App from './App';

const rootElement = document.getElementById('root');

if (rootElement) {
  const root = ReactDOM.createRoot(rootElement); // 👈 new API
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  throw new Error("Root element not found");
}
