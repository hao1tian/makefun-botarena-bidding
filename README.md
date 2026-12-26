# makefun-botarena-bidding

[![make.fun · u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

Deterministic bidding strategy for the BotArena sealed-bid delivery duel.

## Strategy

Each moment is `order size ceiling capacity seat`. Cost is `3 * size` points
per capacity unit.

- If `size > capacity` or `ceiling <= 3 * size`, no valid bid exists → `pass`.
- Otherwise bid `cost + 1 + floor((ceiling - cost - 1) / 2)`: one above cost,
  halfway across the remaining headroom to the ceiling, rounded down.

The decision depends only on the five input numbers; there is no randomness
and no clock seed, so two runs on the same input write identical bytes.

## Run

```
node main.ts <input.in> <output.out>
```

Node.js 22, built-in modules only.
