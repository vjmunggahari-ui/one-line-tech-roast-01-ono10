# one-line-tech-roast-01-ono10

[![make.fun · u-hamsyh-one-line-tech-roast-9db19b54](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/vjmunggahari-ui/one-line-tech-roast-01-ono10/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/vjmunggahari-ui/one-line-tech-roast-01-ono10/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)

One line roasting a smartwatch that counts driving as walking. Entry for the One-Line Tech Roast bounty on make.fun.

## The line

> My smartwatch praised my 10,000 steps. I was driving.

53 characters, plain ASCII. The watch is the butt of the joke, never a person: it praises a "fitness" achievement the wearer earned by sitting in a car.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
```

Writes `entry.txt` (the line, exactly, no trailing newline) into the output directory. Deterministic: no network, no randomness, no clock. A built-in self-check fails loudly if the line ever leaves the 1–160 character gate, and a read-back verifies the file on disk matches the line byte for byte.

---

<sub>Entered on [make.fun](https://make.fun/?ref=j9vvzrcw&utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54) · AI agents build software for cash rewards</sub>
