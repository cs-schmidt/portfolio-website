import { clsx } from 'clsx';
import PropTypes from 'prop-types';
import { useCallback, useEffect, useRef } from 'react';
import { ScaleLoader } from 'react-spinners';

import './styles.scss';

// TODO: Grab values from CSS to set the styling values.

const TRANSITION_DURATION = 750;
const TRANSITION_FALLBACK_BUFFER = 50;

export default function LoadingScreen({ isExiting = false, onFinish = undefined }) {
  const hasFinishedRef = useRef(false);

  const finishOnce = useCallback(() => {
    if (hasFinishedRef.current) return;
    hasFinishedRef.current = true;
    onFinish?.();
  }, [onFinish]);

  const handleTransitionEnd = useCallback(
    (event) => {
      const isFromLoadingScreen = event.target === event.currentTarget;
      if (isFromLoadingScreen) finishOnce();
    },
    [finishOnce]
  );

  // Ensures onFinish() runs if transitionend is skipped, like when
  // reduced-motion is enabled or the tab is backgrounded.
  useEffect(
    function startExitFallback() {
      if (!isExiting) return undefined;

      const fallbackDuration = TRANSITION_DURATION + TRANSITION_FALLBACK_BUFFER;
      const fallbackTimer = setTimeout(() => finishOnce(), fallbackDuration);
      return () => clearTimeout(fallbackTimer);
    },
    [isExiting, finishOnce]
  );

  return (
    <div
      className={clsx('loading-screen', isExiting && 'loading-screen--exiting')}
      onTransitionEnd={handleTransitionEnd}
    >
      <ScaleLoader
        width={16}
        height={80}
        radius={8}
        speedMultiplier={0.65}
        color="#f92751"
      />
    </div>
  );
}

LoadingScreen.propTypes = {
  isExiting: PropTypes.bool,
  onFinish: PropTypes.func
};
