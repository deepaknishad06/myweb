uniform float uTime;
uniform float uPointSize;
uniform float uExplosion;
uniform vec2 uPointer;
varying float vOpacity;

void main() {
  vec3 point = position;
  point.x += sin(uTime * 0.19 + position.y * 2.4) * 0.16;
  point.y += cos(uTime * 0.16 + position.x * 2.2) * 0.13;

  vec2 pointerDelta = point.xy - uPointer * 4.0;
  float pointerForce = exp(-dot(pointerDelta, pointerDelta) * 0.62);
  point.xy += normalize(pointerDelta + vec2(0.0001)) * pointerForce * 0.55;

  vec3 direction = normalize(position + vec3(0.0001));
  point += direction * uExplosion * (0.65 + length(position) * 0.12);

  vec4 viewPosition = modelViewMatrix * vec4(point, 1.0);
  gl_Position = projectionMatrix * viewPosition;
  gl_PointSize = uPointSize * (0.7 + sin(uTime * 0.7 + position.x * 4.0) * 0.3);
  gl_PointSize *= 12.0 / max(1.0, -viewPosition.z);
  vOpacity = 0.48 + 0.42 * sin(uTime * 0.38 + position.y * 3.1);
}
