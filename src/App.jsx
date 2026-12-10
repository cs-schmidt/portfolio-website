import { useLenis } from 'lenis/react';
import { lazy, Suspense, useCallback, useEffect, useState } from 'react';

import About from './components/About';
// import Contact from './components/Contact';
import Footer from './components/Footer';
import Hero from './components/Hero';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Projects from './components/Projects';

import 'lenis/dist/lenis.css';
import './App.scss';

const Background = lazy(() => import('./components/Background'));

export default function App() {
  const lenis = useLenis();
  const [isBackgroundReady, setIsBackgroundReady] = useState(false);
  const [showLoadingScreen, setShowLoadingScreen] = useState(true);

  const handleLoadingScreenFinish = useCallback(() => {
    setShowLoadingScreen(false);
    lenis?.start();
  }, [lenis]);

  useEffect(
    function enforceMaxLoadingTime() {
      if (isBackgroundReady) return undefined;

      const maxWaitTimer = setTimeout(() => setIsBackgroundReady(true), 5000);
      return () => clearTimeout(maxWaitTimer);
    },
    [isBackgroundReady]
  );

  useEffect(
    function lockScrolling() {
      if (!isBackgroundReady) lenis?.stop();
    },
    [isBackgroundReady, lenis]
  );

  return (
    <>
      {showLoadingScreen && (
        <LoadingScreen
          isExiting={isBackgroundReady}
          onFinish={handleLoadingScreenFinish}
        />
      )}
      <Navbar />
      <Hero />
      <About />
      <Projects />
      {/* <Contact /> */}
      <Footer />
      <Suspense fallback={null}>
        <Background onLoad={() => setIsBackgroundReady(true)} />
      </Suspense>
    </>
  );
}
