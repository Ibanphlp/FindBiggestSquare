# FindBiggestSquare

A TypeScript program that finds the **largest empty square** in a map made of empty cells (`.`) and obstacles (`o`), then replaces it with `x` characters.

The square is found with a **dynamic programming** algorithm in `O(rows × columns)`: each cell gets the size of the largest square whose bottom-right corner it is, i.e. `min(left, top, diagonal) + 1`. If several squares have the same size, the first one found (topmost, then leftmost) is kept.

## Installation

```bash
npm install
```

## Usage

### From a file

```bash
npx tsx src/index.ts <file>
```

The file must follow this format:

- the first line contains the number of rows in the map;
- the following lines contain only `.` and `o`;
- all lines have the same length;
- line endings are Unix-style (`\n`, no `\r\n`).

Example (`FILE.txt`):

```
9
...........................
....o......................
............o..............
...........................
....o......................
..............o............
...........................
......o..............o.....
..o.......o................
```

```bash
npx tsx src/index.ts FILE.txt
```

```
.....xxxxxxx...............
....oxxxxxxx...............
.....xxxxxxxo..............
.....xxxxxxx...............
....oxxxxxxx...............
.....xxxxxxx..o............
.....xxxxxxx...............
......o..............o.....
..o.......o................
```

### Generating a map

```bash
npx tsx src/index.ts <size> <pattern>
```

Generates a `<size>` × `<size>` map by repeating `<pattern>` (made only of `.` and `o`), then searches it for the largest square.

```bash
npx tsx src/index.ts 5 "..o.."
```

```
xxo..
xxo..
..o..
..o..
..o..
```

### Output

The output is colored in the terminal: `x` in green and `o` in red (see `bonus/`).

### Exit code

The program exits with code **84** on error: file not found, invalid map, missing or incorrect arguments.

## Building

Since `src/index.ts` imports the `bonus/` module, build with `tsconfig_bonus.json`:

```bash
npx tsc -p tsconfig_bonus.json
node dist/src/index.js FILE.txt
```

## Tests

Tests use [Vitest](https://vitest.dev/):

```bash
npm test
```

## Project structure

```
├── src/
│   ├── index.ts        # Entry point: argument handling, file reading or map generation
│   ├── mapChecker.ts   # Map format validation
│   ├── mapParser.ts    # Square-finding algorithm and replacement with x
│   └── prepareMap.ts   # String <-> 2D array conversion, map generation
├── bonus/
│   ├── bonus.ts        # Displays the resulting map
│   └── colors.ts       # ANSI coloring of cells
├── tests/              # Vitest unit tests
└── FILE.txt            # Example map
```
