import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import PropTypes from 'prop-types';
import { useRef, useMemo, useEffect, useState } from 'react';
import { Color, AdditiveBlending, MathUtils } from 'three';

import { useTheme } from '../../context/ThemeProvider';
import vertexShader from './shaders/vertex.glsl';
import fragmentShader from './shaders/fragment.glsl';
import './styles.scss';

const VERT_OFFSET = 32; // CSS px between the nav / screen bottom and the sphere
const SPIN_SPEED = 0.018; // rad / second
const TIME_RATE = 2.5; // shader time units / second

export default function Background({ onLoad = undefined }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    onLoad?.();
  }, [onLoad]);

  return (
    <div className="bg-canvas">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: false }}
        camera={{ position: [0, 0, 1] }}
        linear
      >
        <NoiseSphere />
        <EffectComposer multisampling={0}>
          <Bloom
            intensity={isDark ? 1 : 0.3}
            luminanceThreshold={isDark ? 0.2 : 0.1}
            luminanceSmoothing={isDark ? 0.5 : 0.2}
            blendFunction={BlendFunction.SCREEN}
          />
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL}
            offset={isDark ? [0.0005, 0.0005] : [0.00005, 0.00005]}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}

Background.propTypes = {
  onLoad: PropTypes.func
};

function NoiseSphere() {
  const meshRef = useRef(null);
  const materialRef = useRef(null);
  const { camera } = useThree();
  const canvasSize = useThree((state) => state.size);

  const [initialRadius] = useState(
    () => computeFitVars(camera, canvasSize.height).radius
  );
  const { theme } = useTheme();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uNoiseFrequency: { value: 1.75 },
      uDisplacementAmount: { value: 1.05 },
      uDisplacementRange: { value: 2.75 },
      uColor: { value: getPointColor() }
    }),
    []
  );

  useEffect(
    function setPointColor() {
      if (!materialRef.current) return;
      materialRef.current.uniforms.uColor.value.copy(getPointColor());
    },
    [theme]
  );

  useEffect(
    function fitToLayout() {
      if (!meshRef.current) return;
      const { radius, offsetY } = computeFitVars(camera, canvasSize.height);
      meshRef.current.scale.setScalar(radius / initialRadius);

      camera.setViewOffset(
        canvasSize.width,
        canvasSize.height,
        0,
        -offsetY,
        canvasSize.width,
        canvasSize.height
      );
      camera.updateProjectionMatrix();
    },
    [camera, canvasSize, initialRadius]
  );

  useEffect(
    function resetViewOffset() {
      return () => {
        camera.clearViewOffset();
        camera.updateProjectionMatrix();
      };
    },
    [camera]
  );

  useFrame(function animateMesh(_, dT) {
    if (!meshRef.current || !materialRef.current) return;
    meshRef.current.rotation.y += SPIN_SPEED * dT;
    materialRef.current.uniforms.uTime.value += TIME_RATE * dT;
  });

  return (
    <points ref={meshRef}>
      <icosahedronGeometry args={[initialRadius, 25]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        blending={AdditiveBlending}
        depthTest={false}
        depthWrite={false}
        transparent
      />
    </points>
  );
}

// ============================================================================

/**
 * Returns the sphere radius (in world units) and the vertical shift (in CSS px) needed to
 * keep the sphere inside the band below the nav and inside the content column.
 */
function computeFitVars(camera, canvasHeight) {
  const navbar = document.querySelector('.navbar');
  const navBottom = navbar ? navbar.getBoundingClientRect().bottom : 0;

  const bandHeight = Math.max(canvasHeight - navBottom - 2 * VERT_OFFSET, 1);
  const bandWidth = getCanvasContentWidth();

  const tanHalfFov = Math.tan(MathUtils.degToRad(camera.fov / 2));
  const tanHalfBandHeight = (bandHeight / canvasHeight) * tanHalfFov;
  const tanHalfBandWidth = (bandWidth / canvasHeight) * tanHalfFov;
  const tanFitAngle = Math.min(tanHalfBandHeight, tanHalfBandWidth);

  const distance = camera.position.length();
  const radius = (distance * tanFitAngle) / Math.sqrt(1 + tanFitAngle * tanFitAngle);

  return { radius, offsetY: navBottom / 2 };
}

/** Determines the layout width, describing how content must fit the page. */
function getCanvasContentWidth() {
  const rootStyles = getComputedStyle(document.documentElement);
  const margin = parseFloat(rootStyles.getPropertyValue('--grid-margin').trim());
  return document.documentElement.clientWidth - 2 * margin;
}

/** Determines the Noise Shpere's point color based on the current theme. */
function getPointColor() {
  const color = getComputedStyle(document.documentElement)
    .getPropertyValue('--accent-color')
    .trim();
  return new Color(color);
}
