import { ReactLenis } from 'lenis/react';
import ThemeProvider from './context/ThemeProvider';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Background from './components/Background';
import 'lenis/dist/lenis.css';
import './App.scss';

export default function App() {
  return (
    <ThemeProvider>
      <ReactLenis root />
      <Navbar />
      <Hero />
      <About />
      <Background />
    </ThemeProvider>
  );
}

// =============================================================================

// import React, { lazy, useState, useRef, useCallback } from 'react';
// import { CSSTransition } from 'react-transition-group';
// import ErrorBoundary from './components/Error-Boundary';
// import TimedSuspense from './components/Timed-Suspense';
// import LoadingScreen from './components/Loading-Screen';
// import './App.scss';

// // Lazy-loaded components
// const MainScroll = lazy(() => import('./components/Main-Scroll'));
// const MainNavbar = lazy(() => import('./components/Main-Navbar'));
// const Intro = lazy(() => import('./components/Intro'));
// const About = lazy(() => import('./components/About'));
// const Projects = lazy(() => import('./components/Projects'));
// const Contact = lazy(() => import('./components/Contact'));
// const MainBackground = lazy(() => import('./components/Main-Background'));

// /** App component. */
// export default function App() {
//   const [doneLoading, setIsDoneLoading] = useState(false);
//   const scrollContainerRef = useRef(null);
//   const loadingFallback = useCallback((waitedMinTime) => {
//     const transitionDuration = 1500;
//     return (
//       <CSSTransition
//         in={!waitedMinTime}
//         timeout={{ appear: 0, enter: 0, exit: transitionDuration }}
//         onExited={() => {
//           setIsDoneLoading(true);
//         }}
//         unmountOnExit
//       >
//         <LoadingScreen style={{ transitionDuration: `${transitionDuration}ms` }} />
//       </CSSTransition>
//     );
//   }, []);

//   return (
//     <ErrorBoundary>
//       <TimedSuspense minTime={2000} fallback={loadingFallback}>
//         <MainScroll scrollContainerRef={scrollContainerRef}>
//           <MainNavbar />
//           <div className="scroll-wrapper">
//             <div data-scroll-container ref={scrollContainerRef}>
//               <Intro start={doneLoading} />
//               <main>
//                 <About />
//                 <Projects />
//               </main>
//               <Contact />
//             </div>
//           </div>
//         </MainScroll>
//         <MainBackground />
//       </TimedSuspense>
//     </ErrorBoundary>
//   );
// }
