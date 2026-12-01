//# sourceMappingURL=render.mjs.map
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
} from "./canvas.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  divideFloat,
} from "./gleam.mjs";
import * as $math from "./math.mjs";
import * as $shape from "./shape.mjs";
import { Arc, Circle, Colored, Curve, Hsl, Line, Point, Polygon, Rgb } from "./shape.mjs";

export { reset_clock, set_drawing, set_speed };

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end) =>
  new RenderPath(points, thickness, color, start, end);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;

const polygon_pieces = 240.0;

const curve_segments = 64;

const max_segments = 2400;

const samples_per_turn = 120.0;

function channel(value, max) {
  return $int.to_string($int.clamp(value, 0, max));
}

/**
 * A CSS color string for the canvas, with each component clamped into range.
 */
export function color_to_css(c) {
  if (c instanceof Rgb) {
    let r = c.red;
    let g = c.green;
    let b = c.blue;
    return ((((("rgb(" + channel(r, 255)) + ", ") + channel(g, 255)) + ", ") + channel(
      b,
      255,
    )) + ")";
  } else {
    let h = c.hue;
    let s = c.saturation;
    let l = c.lightness;
    let hue = ((h % 360) + 360) % 360;
    return ((((("hsl(" + $int.to_string(hue)) + ", ") + channel(s, 100)) + "%, ") + channel(
      l,
      100,
    )) + "%)";
  }
}

function lerp(a, b, t) {
  return new Point(a.x + ((b.x - a.x) * t), a.y + ((b.y - a.y) * t));
}

function indices_loop(loop$i, loop$lo, loop$acc) {
  while (true) {
    let i = loop$i;
    let lo = loop$lo;
    let acc = loop$acc;
    let $ = i < lo;
    if ($) {
      return acc;
    } else {
      loop$i = i - 1;
      loop$lo = lo;
      loop$acc = listPrepend(i, acc);
    }
  }
}

function indices(lo, hi) {
  return indices_loop(hi, lo, $List$Empty$const);
}

function distance(a, b) {
  let dx = b.x - a.x;
  let dy = b.y - a.y;
  let $ = $float.square_root((dx * dx) + (dy * dy));
  if ($ instanceof Ok) {
    let d = $[0];
    return d;
  } else {
    return 0.0;
  }
}

function polygon_points(points) {
  if (points instanceof $Empty) {
    return points;
  } else {
    let first = points.head;
    let edges = $list.window_by_2(
      $list.append(points, listPrepend(first, $List$Empty$const)),
    );
    let perimeter = $list.fold(
      edges,
      0.0,
      (total, edge) => { return total + distance(edge[0], edge[1]); },
    );
    let _block;
    let $ = perimeter > 0.0;
    if ($) {
      _block = divideFloat(perimeter, polygon_pieces);
    } else {
      _block = 1.0;
    }
    let step = _block;
    let inner = $list.flat_map(
      edges,
      (edge) => {
        let a = edge[0];
        let b = edge[1];
        let _block$1;
        let _pipe = (divideFloat(distance(a, b), step));
        let _pipe$1 = $float.round(_pipe);
        _block$1 = $int.max(_pipe$1, 1);
        let n = _block$1;
        let _pipe$2 = indices(0, n - 1);
        return $list.map(
          _pipe$2,
          (i) => {
            return lerp(a, b, divideFloat($int.to_float(i), $int.to_float(n)));
          },
        );
      },
    );
    return $list.append(inner, listPrepend(first, $List$Empty$const));
  }
}

function curve_points(a, c, b) {
  let _pipe = indices(0, curve_segments);
  return $list.map(
    _pipe,
    (i) => {
      let t = divideFloat($int.to_float(i), $int.to_float(curve_segments));
      let s = 1.0 - t;
      return new Point(
        (((s * s) * a.x) + (((2.0 * s) * t) * c.x)) + ((t * t) * b.x),
        (((s * s) * a.y) + (((2.0 * s) * t) * c.y)) + ((t * t) * b.y),
      );
    },
  );
}

function arc_points(center, radius, from, to) {
  let span = to - from;
  let _block;
  let _pipe = (($float.absolute_value(span) / 360.0) * samples_per_turn);
  let _pipe$1 = $float.ceiling(_pipe);
  let _pipe$2 = $float.truncate(_pipe$1);
  _block = $int.clamp(_pipe$2, 4, max_segments);
  let segments = _block;
  let _pipe$3 = indices(0, segments);
  return $list.map(
    _pipe$3,
    (i) => {
      let angle = from + (divideFloat(
        (span * $int.to_float(i)),
        $int.to_float(segments)
      ));
      return new Point(
        center.x + (radius * $math.cos_degrees(angle)),
        center.y + (radius * $math.sin_degrees(angle)),
      );
    },
  );
}

function shape_points(loop$s, loop$color) {
  while (true) {
    let s = loop$s;
    let color = loop$color;
    if (s instanceof Line) {
      let a = s.start;
      let b = s.end;
      return [listPrepend(a, listPrepend(b, $List$Empty$const)), color];
    } else if (s instanceof Circle) {
      let center = s.center;
      let radius = s.radius;
      return [arc_points(center, radius, 0.0, 360.0), color];
    } else if (s instanceof Arc) {
      let center = s.center;
      let radius = s.radius;
      let from = s.from;
      let to = s.to;
      return [arc_points(center, radius, from, to), color];
    } else if (s instanceof Curve) {
      let a = s.start;
      let control = s.control;
      let b = s.end;
      return [curve_points(a, control, b), color];
    } else if (s instanceof Polygon) {
      let points = s.points;
      return [polygon_points(points), color];
    } else {
      let inner = s.shape;
      let c = s.color;
      if (color instanceof Some) {
        loop$s = inner;
        loop$color = color;
      } else {
        loop$s = inner;
        loop$color = new Some(c);
      }
    }
  }
}

/**
 * Convert a path into the polyline the canvas reveals. `color` is the app's
 * color, used unless the shape is wrapped in Colored (the outermost Colored
 * wins, so wrapping a shape again recolors it).
 */
export function render_path(path, color) {
  let $ = shape_points(path.shape, Option$None$const);
  let points = $[0];
  let chosen = $[1];
  let _block;
  if (chosen instanceof Some) {
    let c = chosen[0];
    _block = color_to_css(c);
  } else {
    _block = color;
  }
  let color$1 = _block;
  return new RenderPath(points, path.thickness, color$1, path.start, path.end);
}
