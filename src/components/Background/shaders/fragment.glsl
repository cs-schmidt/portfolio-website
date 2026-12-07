uniform vec3 uColor;

void main() {
  // Distance from this pixel to the center of the point sprite
  vec2 offsetFromCenter = gl_PointCoord - vec2(0.5);
  float distanceFromCenter = length(offsetFromCenter);

  // Width of one screen pixel, measured in the same units as distanceFromCenter. Using it
  // as the fade width keeps the edge about one pixel soft at any point size.
  float edgeSoftness = fwidth(distanceFromCenter);

  // 1.0 inside the circle, fading to 0.0 across the outermost pixel
  float alpha = 1.0 - smoothstep(
    0.5 - edgeSoftness, 
    0.5, 
    distanceFromCenter
  );

  gl_FragColor = vec4(uColor, alpha);
}