# Tiny Spreadsheet

A tiny spreadsheet formula evaluator written in TypeScript (Node 22, no
dependencies). Given a workbook, it evaluates every formula cell and writes
the resulting values.

## How it works

Input: one directory per workbook instance. Each instance holds
`workbook.txt` — one `CELL<TAB>content` line per cell, where content is a
literal (number, text, `TRUE`/`FALSE`) or a formula starting with `=`.

Output: `values.txt` next to it, with one `CELL<TAB>value` line per formula
cell, in file order.

```sh
MAKEFUN_INPUT_DIR=./input MAKEFUN_OUTPUT_DIR=./output node main.ts
```

`MAKEFUN_INPUT_DIR` defaults to `/input` and `MAKEFUN_OUTPUT_DIR` to
`/output`.

## Supported formulas

Cell and range references (including `$`-absolute), arithmetic (`+ - * / ^
%`, `&` concatenation, comparisons), `IF`, `SUM`, `AVERAGE`, `MIN`, `MAX`,
`COUNT`, `VLOOKUP`, `INDEX`, `MATCH`, `CONCAT`, `LEFT`, `RIGHT`, `LEN`,
`DATE`, `YEAR`, `MONTH`, `DAY`, and the error codes `#DIV/0!`, `#VALUE!`,
`#REF!`, `#NAME?`, `#N/A`, `#NUM!`, `#CIRC!` (including circular-reference
detection).

## License

MIT — see `LICENSE`.
