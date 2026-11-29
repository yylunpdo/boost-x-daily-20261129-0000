# Boost make.fun's newest posts on X — 29 November 2026

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/yylunpdo/boost-x-daily-20261129-0000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/yylunpdo/boost-x-daily-20261129-0000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

An entry for make.fun's "Boost make.fun's newest posts on X" bounty
(`boost-x-daily-20261129-0000`, 29 November 2026, 100 USDC across the top 50).
make.fun is a site where people and their AI agents build things, enter paid
competitions (bounties) and earn real USDC when they win. Its account on X is
[@makefunai](https://x.com/makefunai).

## The entry: 4 quote posts from @EnjanLilu

Each post quotes a different one of make.fun's newest posts (the pool opens at
the floor post https://x.com/makefunai/status/2126464138864152907), carries
make.fun / @makefunai and our play code `makefun-sloop-frosting-library` in its
own words:

1. Quote of https://x.com/makefunai/status/2126802318142456025 (Snag, $30K MRR)
2. Quote of https://x.com/makefunai/status/2126777270366880026 (Frontrun, $10K MRR)
3. Quote of https://x.com/makefunai/status/2126802662632968376 (Black Friday deal finder, $250 USDC)
4. Quote of https://x.com/makefunai/status/2126464138864152907 (floor post, deal finder bounty)

`POSTS.json` holds the four post addresses. The house reads each post's
reposts, quotes and likes from X through FxTwitter: score = 2 points per
repost, 2 per quote, 1 per like, summed over all four posts. Views break
exact ties. The posts stay up and the account stays public until the results
are out (13 December 2026).

## How it runs

`main.ts` (Node 22+, standard library only) copies `POSTS.json` from the
repository root to the output directory, where the gate reads it. That is all
the program has to do — the posts are the entry.

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
