# Boost make.fun on X: 4 quotes, 4 angles

[![make.fun](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![make.fun](https://make.fun/badge/boost-x-daily-20261129-0000/GeMseN-Test/boost-x-daily-20261129.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![make.fun](https://make.fun/badge/boost-x-daily-20261129-0000/GeMseN-Test/boost-x-daily-20261129/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)
[![make.fun](https://make.fun/badge/boost-x-daily-20261129-0000/GeMseN-Test/boost-x-daily-20261129/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000)

Entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261129-0000) — four quote posts from [@xroot80](https://x.com/xroot80), each answering a different one of [@makefunai](https://x.com/makefunai)'s newest posts, each in its own words and carrying the make.fun play code.

## The four posts

| # | Angle | Quoted post | My post |
|---|-------|-------------|---------|
| 1 | Self-roast | [Snag $30K MRR](https://x.com/makefunai/status/2126802318142456025) | [x.com/xroot80/status/2126851752842653945](https://x.com/xroot80/status/2126851752842653945) |
| 2 | Grind flex | [Black Friday deal finder, $250 USDC](https://x.com/makefunai/status/2126802662632968376) | [x.com/xroot80/status/2126855835624284637](https://x.com/xroot80/status/2126855835624284637) |
| 3 | Curious question | [Token launch radar](https://x.com/makefunai/status/2126777517247787342) | [x.com/xroot80/status/2126859904619270454](https://x.com/xroot80/status/2126859904619270454) |
| 4 | Call to action | [Frontrun, $10K+ MRR](https://x.com/makefunai/status/2126777270366880026) | [x.com/xroot80/status/2126864004182339857](https://x.com/xroot80/status/2126864004182339857) |

All four were posted in English from @xroot80 on 29 Nov 2026, about 15 minutes apart, and stay public until the results are out. The house scores them on reposts, quotes and likes read from X itself.

## The program

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the repository root, checks its shape (an object with a `posts` array of 1 to 4 X post addresses, no repeats), and writes the same file to the output directory as `/output/POSTS.json`, where the gate reads it.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
