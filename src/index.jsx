// Font imports (keep at the top)
import '@fontsource-variable/chivo';
import '@fontsource-variable/chivo/wght-italic.css';
import '@fontsource-variable/ibm-plex-sans/wght.css';
import '@fontsource-variable/ibm-plex-sans/wght-italic.css';

import { initializeApp } from 'firebase/app';
import { ReactLenis } from 'lenis/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';
import ThemeProvider from './context/ThemeProvider';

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
    <ThemeProvider>
      <ReactLenis root />
      <App />
    </ThemeProvider>
  </StrictMode>
);
