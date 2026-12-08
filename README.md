# crab-mascot

<img width="600" alt="A pixel crab typing on its laptop while a developer cracks a whip, on top of the prompt box" src="assets/demo.svg" />

A small pixel crab that stands on the top edge of the Claude Code Desktop prompt box, with a developer standing behind it, holding a whip.

- Drag them left or right.
- Click the crab to see it work on its laptop; click the developer to see one crack of the whip.
- While Claude is working, the crab types and the developer keeps cracking.

## Install

Run in a terminal:

```
claude plugin marketplace add NhutTran-Nik/crab-mascot
claude plugin install crab-mascot@nik-mods --scope user
```

Then quit the Claude app completely and open it again. To update later:

```
claude plugin marketplace update nik-mods
claude plugin update crab-mascot@nik-mods
```

## Troubleshooting

- **An old version keeps showing:** remove any other `crab-mascot` installed in the app (for example under "My Uploads"). A second copy with the same name can hide this one.
- **The drawing looks stretched:** adjust `CELL_W` and `CELL_H` in `hooks/size.ts`.
