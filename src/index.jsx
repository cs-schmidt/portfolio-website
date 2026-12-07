// Font imports
import '@fontsource-variable/chivo';
import '@fontsource-variable/chivo/wght-italic.css';
import '@fontsource-variable/ibm-plex-sans/wght.css';
import '@fontsource-variable/ibm-plex-sans/wght-italic.css';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { initializeApp } from 'firebase/app';
import App from './App';

initializeApp({
  apiKey: 'AIzaSyBjpFFBMc8zu6N7iwm6bYkjLXL2zlCZl18',
  authDomain: 'portfolio-website-e9666.firebaseapp.com',
  projectId: 'portfolio-website-e9666',
  storageBucket: 'portfolio-website-e9666.appspot.com',
  messagingSenderId: '331455746118',
  appId: '1:331455746118:web:2bcdfba3f761b2ce507a47'
});

const root = createRoot(document.querySelector('#root'));

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
