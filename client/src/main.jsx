import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import { ReadmeProvider } from './context/ReadmeContext.jsx';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ToastProvider>
      <ReadmeProvider>
        <App />
      </ReadmeProvider>
    </ToastProvider>
  </React.StrictMode>
);
