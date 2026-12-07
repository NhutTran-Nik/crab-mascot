# crab-mascot

<img width="600" alt="A pixel crab working on its laptop on top of the prompt box" src="assets/demo.svg" />

A small pixel crab that stands on the top edge of the Claude Code Desktop prompt box.
Drag it left or right, click it to see it work on its laptop, and watch it type while Claude is working.

## Install

Type at the prompt of a `claude` terminal session:

```
/plugin install crab-mascot --marketplace NhutTran-Nik/crab-mascot
```

Answer `y` to add the marketplace, then pick the user scope.

If the drawing looks stretched on another screen, adjust `CELL_W` and `CELL_H` in `hooks/size.ts`.
