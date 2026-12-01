//# sourceMappingURL=data.mjs.map
import * as $json from "../gleam_json/gleam/json.mjs";
import * as $decode from "../gleam_stdlib/gleam/dynamic/decode.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Library extends $CustomType {
  constructor(drawings, current) {
    super();
    this.drawings = drawings;
    this.current = current;
  }
}
export const Library$Library = (drawings, current) =>
  new Library(drawings, current);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$0 = (value) => value.drawings;
export const Library$Library$current = (value) => value.current;
export const Library$Library$1 = (value) => value.current;

const storage_key = "animator-library";

function examples_library() {
  let $ = $examples.all;
  if ($ instanceof $Empty) {
    return new Library($List$Empty$const, "");
  } else {
    let first = $.head;
    return new Library($examples.all, first[0]);
  }
}

/**
 * The library saved in localStorage, or one holding just the examples if
 * there is none (or it can't be read).
 */
export function load() {
  let decoder = $decode.field(
    "current",
    $decode.string,
    (current) => {
      return $decode.field(
        "drawings",
        $decode.list(
          $decode.field(
            "name",
            $decode.string,
            (name) => {
              return $decode.field(
                "source",
                $decode.string,
                (source) => { return $decode.success([name, source]); },
              );
            },
          ),
        ),
        (drawings) => { return $decode.success(new Library(drawings, current)); },
      );
    },
  );
  let _block;
  let _pipe = storage_get(storage_key);
  _block = $result.try$(
    _pipe,
    (text) => {
      let _pipe$1 = $json.parse(text, decoder);
      return $result.replace_error(_pipe$1, undefined);
    },
  );
  let saved = _block;
  if (saved instanceof Ok) {
    let $ = saved[0].drawings;
    if ($ instanceof $Empty) {
      return examples_library();
    } else {
      let library = saved[0];
      let current = saved[0].current;
      let first = $.head;
      let $1 = $list.key_find(library.drawings, current);
      if ($1 instanceof Ok) {
        return library;
      } else {
        return new Library(library.drawings, first[0]);
      }
    }
  } else {
    return examples_library();
  }
}

/**
 * Save the library to localStorage, with each drawing's source as plain text.
 */
export function save(library) {
  let _pipe = $json.object(
    listPrepend(
      ["current", $json.string(library.current)],
      listPrepend(
        [
          "drawings",
          $json.array(
            library.drawings,
            (d) => {
              return $json.object(
                listPrepend(
                  ["name", $json.string(d[0])],
                  listPrepend(["source", $json.string(d[1])], $List$Empty$const),
                ),
              );
            },
          ),
        ],
        $List$Empty$const,
      ),
    ),
  );
  let _pipe$1 = $json.to_string(_pipe);
  return ((_capture) => { return storage_set(storage_key, _capture); })(_pipe$1);
}

/**
 * The source of the named drawing ("" if there is none).
 */
export function source_of(library, name) {
  let _pipe = $list.key_find(library.drawings, name);
  return $result.unwrap(_pipe, "");
}

/**
 * The library with name's source replaced, or the drawing added at the end.
 */
export function put(library, name, source) {
  let _block;
  let $ = $list.key_find(library.drawings, name);
  if ($ instanceof Ok) {
    _block = $list.map(
      library.drawings,
      (d) => {
        let $1 = d[0] === name;
        if ($1) {
          return [name, source];
        } else {
          return d;
        }
      },
    );
  } else {
    _block = $list.append(
      library.drawings,
      listPrepend([name, source], $List$Empty$const),
    );
  }
  let drawings = _block;
  return new Library(drawings, library.current);
}
