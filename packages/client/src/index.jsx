import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './components/App';
import './style.scss';

// Instantiate a react root instance + attaching it to #main element
const root = createRoot(document.getElementById('main'));
root.render(<App />);
