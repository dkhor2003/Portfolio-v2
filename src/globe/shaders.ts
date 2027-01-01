/** Shared by the dots, the coastline and the graticule. */
export const surfaceVertex = /* glsl */ `
  attribute float glow;
  uniform vec3 uSun;
  uniform float uSize;
  varying float vNight;
  varying float vGlow;
  varying float vFacing;
  void main() {
    vNight = smoothstep(0.12, -0.12, dot(position, uSun));
    vGlow = glow;
    // Fades things out towards the limb, where they would pile up.
    vFacing = smoothstep(0.02, 0.45, normalize(normalMatrix * position).z);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = uSize * (1.0 + 0.9 * vNight * glow);
  }
`

export const dotFragment = /* glsl */ `
  uniform vec3 uLand;
  uniform vec3 uCity;
  varying float vNight;
  varying float vGlow;
  varying float vFacing;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float lit = vNight * smoothstep(0.08, 0.5, vGlow);
    float alpha = mix(mix(0.95, 0.4, vNight), 1.0, lit) * vFacing * smoothstep(0.5, 0.36, d);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(mix(uLand, uCity, lit), alpha);
  }
`

export const lineFragment = /* glsl */ `
  uniform vec3 uLand;
  uniform float uOpacity;
  varying float vNight;
  varying float vFacing;
  void main() {
    gl_FragColor = vec4(uLand, uOpacity * vFacing * mix(1.0, 0.55, vNight));
  }
`

export const oceanVertex = /* glsl */ `
  uniform vec3 uSun;
  varying vec3 vNormal;
  varying float vDay;
  void main() {
    vDay = smoothstep(-0.18, 0.22, dot(normalize(position), uSun));
    vNormal = normalMatrix * normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const oceanFragment = /* glsl */ `
  uniform vec3 uOcean;
  uniform vec3 uNight;
  uniform vec3 uLand;
  varying vec3 vNormal;
  varying float vDay;
  void main() {
    float rim = pow(1.0 - clamp(normalize(vNormal).z, 0.0, 1.0), 2.6);
    vec3 color = mix(uNight, uOcean, vDay);
    gl_FragColor = vec4(mix(color, uLand, rim * mix(0.3, 0.75, vDay)), 1.0);
  }
`

export const planeVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

/** Thin air just outside the limb. The quad is 2.6 radii wide. */
export const haloFragment = /* glsl */ `
  uniform vec3 uLand;
  uniform float uHalo;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.6;
    gl_FragColor = vec4(uLand, uHalo * pow(smoothstep(1.3, 1.0, d), 2.0));
  }
`

/** Light widening from the top of the globe to the foot of the screen. */
export const beamFragment = /* glsl */ `
  uniform vec3 uCity;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float halfWidth = mix(0.03, 0.5, vUv.y);
    float across = abs(vUv.x - 0.5) / halfWidth;
    float soft = smoothstep(1.0, 0.25, across);
    gl_FragColor = vec4(uCity, uOpacity * soft * mix(0.75, 0.16, sqrt(vUv.y)));
  }
`

/** A flight path, drawn up to \`uHead\`. */
export const trailFragment = /* glsl */ `
  uniform vec3 uCity;
  uniform float uHead;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    if (vUv.x > uHead) discard;
    gl_FragColor = vec4(uCity, uOpacity * mix(0.45, 1.0, smoothstep(uHead - 0.35, uHead, vUv.x)));
  }
`
