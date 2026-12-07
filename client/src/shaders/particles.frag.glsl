uniform vec3 uColor;
varying float vOpacity;

void main() {
  float distanceToCenter = length(gl_PointCoord - vec2(0.5));
  float glow = 1.0 - smoothstep(0.02, 0.5, distanceToCenter);
  if (glow < 0.02) discard;
  gl_FragColor = vec4(uColor, glow * vOpacity);
}
