//# sourceMappingURL=examples.mjs.map
import { List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export const all = /* @__PURE__ */ listPrepend(
  [
    "fan",
    "fn draw(shape_slider: Int) -> List(Path) {\n  fan(30, Point(-200, -200))\n}\n\nfn fan(n: Int, start: Point) -> List(Path) {\n  case n > 0 {\n    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]\n    False -> []\n  }\n}\n",
  ],
  listPrepend(
    [
      "square_spiral",
      "fn draw(shape_slider: Int) -> List(Path) {\n  let turns = 20 + shape_slider / 4\n  spiral(Point(0, 0), Point(1, 0), 0, turns)\n}\n\nfn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let len = { i / 2 + 1 } * 24\n      let q = Point(p.x + d.x * len, p.y + d.y * len)\n      [\n        Path(Line(p, q), i * 3, i * 3 + 3, 3),\n        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)\n      ]\n    }\n  }\n}\n",
    ],
    listPrepend(
      [
        "string_art",
        "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 8 + shape_slider / 10\n  list.flatten([\n    quadrant(1, 1, n, 0),\n    quadrant(-1, 1, n, n + 1),\n    quadrant(-1, -1, n, { n + 1 } * 2),\n    quadrant(1, -1, n, { n + 1 } * 3),\n  ])\n}\n\nfn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  strings(0, sx, sy, n, base)\n}\n\nfn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let a = Point(sx * 420 * i / n, 0)\n      let b = Point(0, sy * 420 * { n - i } / n)\n      let t = { base + i } * 2\n      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]\n    }\n  }\n}\n",
      ],
      listPrepend(
        [
          "tree",
          "fn draw(shape_slider: Int) -> List(Path) {\n  let depth = 4 + shape_slider / 20\n  branch(Point(0, 420), Point(0, -220), 0, depth)\n}\n\nfn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {\n  case level == depth {\n    True -> []\n    False -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)\n      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)\n      [\n        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),\n        ..list.append(\n          branch(q, left, level + 1, depth),\n          branch(q, right, level + 1, depth),\n        )\n      ]\n    }\n  }\n}\n",
        ],
        listPrepend(
          [
            "rainbow_flower",
            "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 5 + shape_slider / 8\n  let center = Path(Colored(Circle(Point(0, 0), 70), Hsl(45, 100, 60)), 0, 10, 8)\n  let stem = Path(Colored(Curve(Point(0, 70), Point(80, 300), Point(-40, 480)), Rgb(60, 200, 90)), 0, 10, 8)\n  [center, stem, ..petals(0, n)]\n}\n\nfn petals(i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let a = 360 * i / n - 90\n      let color = Hsl(a, 90, 62)\n      let tip = polar(380, a)\n      let t = 10 + i * 4\n      [\n        Path(Colored(Curve(polar(70, a), polar(300, a - 28), tip), color), t, t + 6, 4),\n        Path(Colored(Curve(polar(70, a), polar(300, a + 28), tip), color), t, t + 6, 4),\n        ..petals(i + 1, n)\n      ]\n    }\n  }\n}\n\nfn polar(r: Int, degrees: Int) -> Point {\n  Point(r * cos(degrees) / 1000, r * sin(degrees) / 1000)\n}\n",
          ],
          listPrepend(
            [
              "spirograph",
              "fn draw(shape_slider: Int) -> List(Path) {\n  let k = 3 + shape_slider / 12\n  [\n    loop(k, 0, Hsl(190, 90, 60), 0),\n    loop(k, 60, Hsl(290, 85, 65), 15),\n    loop(k, 120, Hsl(30, 95, 60), 30),\n  ]\n}\n\nfn loop(k: Int, phase: Int, color: Color, start: Int) -> Path {\n  Path(Colored(Polygon(points(k, phase, 0)), color), start, start + 40, 3)\n}\n\nfn points(k: Int, phase: Int, t: Int) -> List(Point) {\n  case t >= 360 {\n    True -> []\n    False -> {\n      let x = 260 * cos(t) / 1000 + 160 * cos(k * t + phase) / 1000\n      let y = 260 * sin(t) / 1000 - 160 * sin(k * t + phase) / 1000\n      [Point(x, y), ..points(k, phase, t + 1)]\n    }\n  }\n}\n",
            ],
            $List$Empty$const,
          ),
        ),
      ),
    ),
  ),
);
