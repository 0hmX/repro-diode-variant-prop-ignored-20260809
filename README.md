# `<diode variant="zener">` is rendered as a standard diode

`variant="zener"` is accepted by the published `DiodeProps` union and runtime
Zod schema. This circuit compares it with the standard and documented boolean
form, `zener`.

## Run

```sh
bun install
bun run build index.circuit.tsx --routing-disabled --schematic-svgs
```

Inspect `dist/index/circuit.json` or `dist/index/schematic.svg`.
The exact extracted symbol records are preserved in
[`observed-symbols.txt`](./observed-symbols.txt).

## Expected

The accepted `variant="zener"` form should render the same zener symbol as
the supported `zener` boolean form.

## Actual

`D_ZENER_VARIANT` and `D_STANDARD` both emit `symbol_name: "diode_right"`,
while `D_ZENER_BOOLEAN` emits `"zener_diode_horz"`. Core accepts and
normalizes `variant`, but chooses its schematic symbol from raw boolean props,
so `variant` has no effect.
