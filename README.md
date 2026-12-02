# Standup Alibi Sprint — @syukuran

[![make.fun · u-lively-coyote-81-standup-alibi-sprint-7a5a6101](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/berkahmuse/standup-alibi-syukuran/rank.svg)](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/berkahmuse/standup-alibi-syukuran/reward.svg)](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

Entry for the [Standup Alibi Sprint](https://make.fun/c/u-lively-coyote-81-standup-alibi-sprint-7a5a6101) bounty on [make.fun](https://make.fun) — the funniest one-line excuse for missing the morning standup meeting, judged head-to-head by an AI comedy judge.

## The entry

> Sorry I missed standup — I tried ironing my shirt half-asleep and spent the meeting convincing the smoke alarm I was fine.

## How it works

`main.ts` (Node 22) writes that single sentence to `/output/entry.txt`, after checking the sealed scorer gate (UTF-8, 1–180 characters, not only whitespace). The judge then compares it two at a time against the other entries.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## Self-check

Run twice, outputs byte-identical (verified during build — see commit message).
