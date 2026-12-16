/*
 * Brings public/art/developer.webp to life. For every pixel on screen, the
 * shader works out which point of the picture has moved there.
 * All positions are pixels in the 1024 x 1024 picture, with y pointing down.
 * If the picture is replaced, the positions below must be measured again.
 */

export const VERTEX_SHADER = `#version 300 es
in vec2 corner;
out vec2 spot;
void main() {
  spot = vec2(corner.x + 1.0, 1.0 - corner.y) * 512.0;
  gl_Position = vec4(corner, 0.0, 1.0);
}`;

export const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform sampler2D picture; // transparent around the person
uniform float time;
uniform vec2 look;        // -1 to 1 on each axis
uniform float blink;      // 0 open, 1 closed
uniform float joy;        // 0 to 1
uniform float typed;      // runs faster than time while excited
uniform float mouth;      // 0 closed, 1 wide open
uniform float hits[8];    // 1 as a finger strikes a key, fading to 0
uniform float focus;      // 1 while the visitor does the typing
uniform vec3 ripple;      // where a click landed, and its age from 0 to 1
uniform float blueprint;       // 1 draws only the lines
uniform float rise;       // 0 to 1, scrolling lifts the sparks
uniform vec3 glowA;
uniform vec3 glowB;

in vec2 spot;
out vec4 result;

const vec2 NECK = vec2(515.0, 485.0);

// The small ring that floats in front of the sleeve: center and radius
const vec3 RING = vec3(885.0, 689.0, 56.0);

const vec2 FINGERS[8] = vec2[8](
  vec2(305.0, 950.0), vec2(346.0, 952.0), vec2(369.0, 947.0), vec2(405.0, 927.0),
  vec2(571.0, 929.0), vec2(603.0, 950.0), vec2(635.0, 952.0), vec2(676.0, 952.0)
);

// The colors are stored multiplied by their opacity
vec3 paint(vec2 p) {
  vec4 found = texture(picture, p / 1024.0);
  return found.rgb / max(found.a, 0.01);
}

// 1 in the middle, fading to 0 around the given radius
float blob(vec2 p, vec2 center, vec2 radius) {
  vec2 d = (p - center) / radius;
  return exp(-dot(d, d));
}

// 1 throughout the area, with a soft border
float area(vec2 p, vec2 center, vec2 radius) {
  return 1.0 - smoothstep(0.75, 1.3, length((p - center) / radius));
}

vec2 turned(vec2 v, float angle) {
  float s = sin(angle), c = cos(angle);
  return vec2(v.x * c - v.y * s, v.x * s + v.y * c);
}

float lifted(int finger) {
  float f = float(finger);
  float alone = pow(max(0.0, sin(typed * (4.2 + mod(f * 1.7, 2.0)) + f * 2.4)), 3.0);
  return mix(alone, 0.6 - hits[finger], focus);
}

// How far the picture has moved at this point
vec2 movement(vec2 p) {
  vec2 move = vec2(0.0);

  vec2 from = p - RING.xy;
  float inside = 1.0 - smoothstep(RING.z, RING.z * 1.3, length(from));
  vec2 drift = vec2(cos(time * 0.5), sin(time * 0.9)) * vec2(3.0, 7.0);
  move += inside * (drift - look * 6.0 + from - turned(from, sin(time * 0.6) * 0.08));
  // Breathing lifts the shoulders
  float breath = sin(time * 1.5);
  move.y -= breath * 3.5 * area(p, vec2(512.0, 610.0), vec2(330.0, 190.0));

  // The head turns, nods and tilts. The middle of the face moves most, which gives it depth.
  float head = area(p, vec2(515.0, 262.0), vec2(212.0, 225.0));
  float face = blob(p, vec2(515.0, 350.0), vec2(115.0, 110.0));
  float tilt = look.x * 0.028 + sin(time * 0.7) * 0.01;
  move += head * ((p - NECK) - turned(p - NECK, -tilt));
  move += head * (look * vec2(7.0, 4.0) * (1.0 + face));

  // Loose hair sways at the tips
  float reach = length((p - vec2(515.0, 235.0)) * vec2(1.0, 1.1));
  float tips = smoothstep(120.0, 195.0, reach) * (1.0 - smoothstep(205.0, 270.0, reach));
  move.x += tips * (1.0 - smoothstep(330.0, 410.0, p.y)) * sin(time * 1.6 + p.y * 0.025) * 3.5;
  move.x += blob(p, vec2(520.0, 68.0), vec2(45.0, 30.0)) * sin(time * 2.1) * 6.0;

  // Typing
  for (int i = 0; i < 8; i++) {
    move.y -= lifted(i) * 8.0 * blob(p, FINGERS[i] - vec2(0.0, 18.0), vec2(16.0, 36.0));
  }

  // The corners of the mouth rise in a smile
  move.y -= joy * 5.0 * (blob(p, vec2(482.0, 423.0), vec2(17.0, 12.0)) + blob(p, vec2(551.0, 416.0), vec2(17.0, 12.0)));

  return move;
}

// Upper and lower lid are curves: x of the highest or lowest point, its y, half the width
vec3 eye(vec2 p, vec3 color, vec3 upper, vec3 lower, vec2 range, float skinY) {
  float inside = smoothstep(range.x, range.x + 5.0, p.x) * (1.0 - smoothstep(range.y - 5.0, range.y, p.x));
  // Beside the nose, dark hair hangs in front of the eye and must stay
  if (p.x > 471.0 && p.x < 500.0) inside *= smoothstep(0.45, 0.65, color.g);
  if (inside <= 0.0) return color;
  float top = upper.y + pow((p.x - upper.x) / upper.z, 2.0) * 11.0;
  float bottom = lower.y - pow((p.x - lower.x) / lower.z, 2.0) * 16.0;

  // The iris follows the cursor
  float open = smoothstep(top + 3.0, top + 9.0, p.y) * (1.0 - smoothstep(bottom - 5.0, bottom, p.y)) * inside;
  vec3 seen = mix(color, paint(p - look * vec2(4.5, 2.0) * open), step(0.001, open));
  if (blink < 0.01) return seen;

  // The lash line slides down, with skin above it
  float shift = max(0.0, bottom - top) * blink;
  float lid = top + shift;
  float covered = smoothstep(top - 5.0, top - 2.0, p.y) * (1.0 - smoothstep(lid - 2.0, lid + 1.0, p.y));
  vec3 skin = textureLod(picture, vec2(upper.x, skinY) / 1024.0, 2.0).rgb * 0.98;
  vec3 closed = mix(seen, skin, covered);
  float lash = 1.0 - smoothstep(2.5, 5.0, abs(p.y - lid));
  closed = mix(closed, paint(vec2(p.x, p.y - shift)), lash);
  return mix(color, closed, inside);
}

// The line of the mouth at this x, and how far it is open there
vec2 lips(vec2 p) {
  float u = (p.x - 515.0) / 36.0;
  float w = (p.x - 516.0) / 29.0;
  float line = 419.0 - 0.0857 * (p.x - 515.0) + 5.6 * max(0.0, 1.0 - u * u);
  return vec2(line, mouth * 17.0 * pow(max(0.0, 1.0 - w * w), 0.7));
}

vec3 speak(vec2 p, vec3 color, vec2 lip) {
  float depth = p.y - lip.x;
  float inside = smoothstep(-0.8, 0.8, depth) * smoothstep(-0.8, 0.8, lip.y - depth) * smoothstep(0.5, 2.5, lip.y);
  vec3 shade = mix(vec3(0.36, 0.1, 0.13), vec3(0.85, 0.42, 0.45), blob(p, vec2(514.0, lip.x + 17.0), vec2(17.0, 7.0)));
  shade = mix(shade, vec3(1.0, 0.96, 0.93), 1.0 - smoothstep(3.0, 4.2, depth));
  float edge = min(abs(depth), abs(depth - lip.y));
  float ink = (1.0 - smoothstep(0.7, 1.9, edge)) * smoothstep(0.5, 3.0, lip.y);
  return mix(mix(color, shade, inside), vec3(0.3, 0.13, 0.1), ink);
}

// The picture as bright lines on dark glass, drawn where its colors or its edge change
vec4 outline(vec2 p, vec3 color, float person) {
  vec4 across = texture(picture, (p + vec2(1.6, 0.0)) / 1024.0) - texture(picture, (p - vec2(1.6, 0.0)) / 1024.0);
  vec4 down = texture(picture, (p + vec2(0.0, 1.6)) / 1024.0) - texture(picture, (p - vec2(0.0, 1.6)) / 1024.0);
  float line = smoothstep(0.06, 0.4, length(across) + length(down));
  // The eyes and the open mouth are painted by code, so they are not in the picture
  line = max(line, smoothstep(0.12, 0.5, length(fwidth(color))) * person);
  vec3 ink = mix(glowA, glowB, smoothstep(300.0, 800.0, p.x));
  return vec4(ink * line + ink * dot(color, vec3(0.33)) * person * 0.14, max(line, person * 0.85));
}

void main() {
  vec2 p = spot - movement(spot);

  // The chin moves down to make room for the open mouth
  vec2 lip = lips(p);
  vec2 face = p;
  float below = p.y - lip.x - lip.y;
  p.y -= min(lip.y, max(0.0, p.y - lip.x)) * (1.0 - smoothstep(0.0, 42.0, below));

  vec3 color = paint(p);
  if (lip.y > 0.5 && abs(below) < 40.0) color = speak(face, color, lip);
  float person = texture(picture, p / 1024.0).a;

  color = eye(p, color, vec3(450.0, 318.5, 38.0), vec3(450.0, 349.0, 34.0), vec2(409.0, 480.0), 356.0);
  color = eye(p, color, vec3(575.0, 308.5, 32.0), vec3(568.0, 340.5, 33.0), vec2(538.0, 607.0), 350.0);

  // Neon areas are bright, and more blue than red. Waves of light run through them.
  float neon = smoothstep(0.1, 0.4, color.b - color.r) * smoothstep(0.35, 0.75, color.b);
  float wave = sin(time * 1.8 - p.x * 0.012 + p.y * 0.016);
  color += color * neon * (0.16 * wave + joy * 0.2);

  // Keys light up under the fingers
  for (int i = 0; i < 8; i++) {
    float press = mix(1.0 - smoothstep(0.0, 0.25, lifted(i)), hits[i] * 3.0, focus);
    color += glowA * neon * press * 0.45 * blob(p, FINGERS[i] + vec2(0.0, 6.0), vec2(24.0, 16.0));
  }

  // A click sends a ring of light through the neon
  float ring = exp(-pow((length(p - ripple.xy) - ripple.z * 900.0) / 80.0, 2.0)) * (1.0 - ripple.z);
  color += (color * 0.8 + glowA * 0.3) * neon * ring;

  // The headphone ring breathes
  color += glowA * neon * (0.3 + 0.3 * sin(time * 2.2)) * blob(p, vec2(612.0, 565.0), vec2(30.0, 40.0));

  // Sparks drift up behind the person. Scrolling lifts them.
  float sparks = 0.0;
  for (int i = 0; i < 18; i++) {
    float f = float(i);
    float life = fract(time * (0.03 + 0.012 * fract(f * 0.37)) + f * 0.618 + rise * (0.2 + 0.3 * fract(f * 0.53)));
    vec2 at = vec2(fract(f * 0.7548) * 1024.0 + sin(time * 0.6 + f) * 14.0, 1000.0 - life * 900.0) - look * 10.0;
    float size = 2.0 + 2.5 * fract(f * 0.43);
    sparks += blob(spot, at, vec2(size)) * sin(life * 3.14159);
  }
  vec3 light = mix(glowA, glowB, smoothstep(300.0, 750.0, spot.x)) * sparks;

  // The keyboard shines on the desk
  light += mix(glowA, glowB, smoothstep(300.0, 850.0, spot.x)) * 0.35 * blob(spot, vec2(489.0, 975.0), vec2(290.0, 26.0));

  // Light is added to the page behind, so it has no opacity of its own
  result = vec4(color * person + light * (1.0 - person), person);
  if (blueprint > 0.5) result = outline(p, color, person);
}`;