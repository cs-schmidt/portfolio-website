// Description : Array and textureless GLSL 2D simplex noise function.
//      Author : Ian McEwan, Ashima Arts.
//  Maintainer : stegu
//     Lastmod : 20110822 (ijm)
//     License : Copyright (C) 2011 Ashima Arts. All rights reserved.
//               Distributed under the MIT License. See LICENSE file.
//               https://github.com/ashima/webgl-noise
//               https://github.com/stegu/webgl-noise

uniform float uTime;
uniform float uNoiseFrequency;     // Scales positions before sampling noise (higher = finer swirls)
uniform float uDisplacementAmount; // Multiplies the curl vector to get the displacement
uniform float uDisplacementRange;  // Displacement length that counts as "full strength" (see main)

const float NOISE_TIME_SPEED = 0.05;          // How fast the noise field drifts over time
const float CURL_SAMPLE_OFFSET = 1.0;         // Step used for finite-difference derivatives
const float DISPLACEMENT_FALLOFF_POWER = 5.0; // Higher = particles stay put until displacement is large
const float BASE_POINT_SIZE = 2.5;

// ---------------------------------------------------------------------------
// Simplex noise (Ashima Arts / Ian McEwan)
// ---------------------------------------------------------------------------

// Wraps values into [0, 289) so permutation math stays precise.
vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec2 mod289(vec2 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

// Cheap pseudo-random permutation of the numbers 0..288.
vec3 permute(vec3 x) {
  return mod289(((x * 34.0) + 10.0) * x);
}

// 2D simplex noise. Returns a value in roughly [-1, 1].
float simplexNoise2D(vec2 point) {
  // Constants for skewing the square grid into a triangle (simplex) grid.
  const float SKEW = 0.366025403784439;               // 0.5 * (sqrt(3.0) - 1.0)
  const float UNSKEW = 0.211324865405187;             // (3.0 - sqrt(3.0)) / 6.0
  const float UNSKEW_DOUBLE = -0.577350269189626;     // -1.0 + 2.0 * UNSKEW
  const float INV_GRADIENT_COUNT = 0.024390243902439; // 1.0 / 41.0

  // First corner of the simplex cell containing the point
  vec2 cellOrigin = floor(point + (point.x + point.y) * SKEW);
  vec2 toCorner0 = point - cellOrigin + (cellOrigin.x + cellOrigin.y) * UNSKEW;

  // Second corner: step along x or y depending on which half of the cell we're in
  vec2 cornerStep = (toCorner0.x > toCorner0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);

  // Vectors from the point to the other two corners
  vec2 toCorner1 = toCorner0 - cornerStep + UNSKEW;
  vec2 toCorner2 = toCorner0 + UNSKEW_DOUBLE;

  // Hash the three corners to pick pseudo-random gradients
  cellOrigin = mod289(cellOrigin); // Avoid truncation effects in permutation
  vec3 hash = permute(permute(cellOrigin.y + vec3(0.0, cornerStep.y, 1.0)) + cellOrigin.x + vec3(0.0, cornerStep.x, 1.0));

  // Each corner's influence fades to zero at distance sqrt(0.5), then is raised to the 4th power
  vec3 influence = max(0.5 - vec3(dot(toCorner0, toCorner0), dot(toCorner1, toCorner1), dot(toCorner2, toCorner2)), 0.0);
  influence = influence * influence;
  influence = influence * influence;

  // Gradients: 41 points uniformly over a line, mapped onto a diamond.
  // The ring size 17*17 = 289 is close to a multiple of 41 (41*7 = 287)
  vec3 diamondCoord = 2.0 * fract(hash * INV_GRADIENT_COUNT) - 1.0;
  vec3 gradientY = abs(diamondCoord) - 0.5;
  vec3 gradientX = diamondCoord - floor(diamondCoord + 0.5);

  // Normalise gradients implicitly by scaling the influence.
  // Approximation of: influence *= inversesqrt(gradientX*gradientX + gradientY*gradientY);
  influence *= 1.79284291400159 - 0.85373472095314 * (gradientX * gradientX + gradientY * gradientY);

  // Dot each corner's gradient with its offset vector
  vec3 cornerContribution;
  cornerContribution.x = gradientX.x * toCorner0.x + gradientY.x * toCorner0.y;
  cornerContribution.y = gradientX.y * toCorner1.x + gradientY.y * toCorner1.y;
  cornerContribution.z = gradientX.z * toCorner2.x + gradientY.z * toCorner2.y;

  // Sum the three corners, scaled so the result spans about [-1, 1]
  return 130.0 * dot(influence, cornerContribution);
}

// ---------------------------------------------------------------------------
// Curl noise
// ---------------------------------------------------------------------------

// Central-difference slope of the noise between two sample points.
float noiseSlope(vec2 forwardSample, vec2 backwardSample) {
  return (simplexNoise2D(forwardSample) - simplexNoise2D(backwardSample)) / (2.0 * CURL_SAMPLE_OFFSET);
}

// Approximate 3D curl noise built from 2D simplex noise. Each component is the difference
// of two slopes, like the cross-product form of a curl.
vec3 curlNoise(vec3 point) {
  // Drift the sample point over time so the field animates
  point += uTime * NOISE_TIME_SPEED;

  float x = point.x;
  float y = point.y;
  float z = point.z;
  float e = CURL_SAMPLE_OFFSET;

  vec3 curl;
  curl.x = noiseSlope(vec2(x, y + e), vec2(x, y - e)) - noiseSlope(vec2(x, z + e), vec2(x, z - e));

  curl.y = noiseSlope(vec2(y, z + e), vec2(y, z - e)) - noiseSlope(vec2(x + e, z), vec2(x - e, z));

  curl.z = noiseSlope(vec2(x + e, y), vec2(x - e, y)) - noiseSlope(vec2(y + e, z), vec2(y - e, z));

  return curl;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

void main() {
  // Push the vertex along the curl noise field
  vec3 displacement = curlNoise(position * uNoiseFrequency) * uDisplacementAmount;
  vec3 displacedPosition = position + displacement;

  // How far the vertex wants to move, relative to the reference range. Raising to a power
  // keeps most particles near home and lets only strongly displaced ones move. Note: this
  // is not clamped, so values above 1.0 can overshoot the displaced position.
  float displacementRatio = length(displacement) / uDisplacementRange;
  float blend = pow(displacementRatio, DISPLACEMENT_FALLOFF_POWER);

  vec3 finalPosition = mix(position, displacedPosition, blend);

  vec4 viewPosition = modelViewMatrix * vec4(finalPosition, 1.0);
  gl_Position = projectionMatrix * viewPosition;

  // Points shrink with distance from the camera
  gl_PointSize = BASE_POINT_SIZE * (1.0 / -viewPosition.z);
}