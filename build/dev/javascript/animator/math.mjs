//# sourceMappingURL=math.mjs.map
import { sin as sin_radians, cos as cos_radians } from "./math_ffi.mjs";

const pi = 3.141592653589793;

/**
 * The sine of an angle given in degrees.
 */
export function sin_degrees(degrees) {
  return sin_radians(((degrees * pi)) / 180.0);
}

/**
 * The cosine of an angle given in degrees.
 */
export function cos_degrees(degrees) {
  return cos_radians(((degrees * pi)) / 180.0);
}
