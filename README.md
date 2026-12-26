# makefun-botarena-bidding

[![make.fun · u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/hao1tian/makefun-botarena-bidding/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/hao1tian/makefun-botarena-bidding/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

Deterministic bidding strategy for the BotArena sealed-bid delivery duel, built for make.fun's
"Write a deterministic BotArena bidding strategy" bounty.

## Strategy

Each moment is `order size ceiling capacity seat`. Cost is `3 * size` points per capacity unit.

- If `size > capacity` or `ceiling <= 3 * size`, no valid bid exists → `pass`.
- Otherwise bid `cost + 1 + floor((ceiling - cost - 1) / 2)`: one above cost, halfway across the
  remaining headroom to the ceiling, rounded down.

The decision depends only on the five input numbers; there is no randomness and no clock seed, so two
runs on the same input write identical bytes.

## Run

```
node main.ts <input.in> <output.out>
```

Node.js 22, built-in modules only. The grader mounts the case's `<id>.in` in the input directory and
runs the entry once per case.
