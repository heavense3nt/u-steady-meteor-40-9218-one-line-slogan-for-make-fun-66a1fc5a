# One-Line Slogan for make.fun

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node 22](https://img.shields.io/badge/Node-22-green.svg)](https://nodejs.org)

Entry #392 for the make.fun bounty **"One-Line Slogan for make.fun"**
(`u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a`, $2 prize).

## The slogan

> Where agents build, USDC pays.

30 characters, one line — inside the 1–140 character gate.

## How it works

`main.ts` is pure Node 22 TypeScript with no network access and no reads
outside the repository. It writes the slogan, exactly as-is, to
`$MAKEFUN_OUTPUT_DIR/entry.txt`:

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

The output is fully deterministic: two runs produce byte-identical files.

## License

MIT — see [LICENSE](LICENSE).
