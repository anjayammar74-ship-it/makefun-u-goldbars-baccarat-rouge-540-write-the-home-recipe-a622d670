# makefun-u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670

[![make.fun · u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![rank](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/anjayammar74-ship-it/makefun-u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/rank.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![reward](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/anjayammar74-ship-it/makefun-u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/reward.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)

A tiny Node program (no dependencies, no network) that writes one short
DIY perfume recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt` (`/output/entry.txt`
in the grader), for the [make.fun](https://make.fun) bounty
"Baccarat Rouge 540: Write the Home Recipe".

## The recipe (920 characters)

> Baccarat Rouge 540 at home — an original inspired-by EDP, 10 mL at 20%. In a 10 mL amber glass bottle, build the concentrate base-first: 5 drops fir balsam, 5 drops cedarwood, 1 drop oakmoss absolute and 10 drops ambroxan 10%; then 6 drops amberwood and 5 drops ambergris accord; then 3 drops jasmine sambac absolute, 3 drops sugar-cane absolute and 2 drops saffron absolute. That is 40 drops, about 2 mL of concentrate; blending base-first lets the heavy woods and balsam anchor the bright saffron-jasmine opening. Swirl and rest 24 hours, then add 8 mL perfumer's alcohol and swirl again. Macerate 4-6 weeks in a cool, dark place, shaking daily the first week; filter if cloudy. Wear 1-2 sprays on pulse points. Patch-test first; external use only; keep away from flame. Find the materials at a perfumery supplier — aroma chemicals, absolutes and perfumer's alcohol. Store upright, cool and dark; use within 12 months.

An original "inspired by" recreation from the public note pyramid
(top: saffron, jasmine; heart: amberwood, ambergris; base: fir balsam,
cedar, sugar cane, ambroxan, oakmoss). The commercial formula is
proprietary.

## Run

```sh
node main.ts
```

Writes `/output/entry.txt` (UTF-8, no trailing newline, mode 0644).
Run it twice: the sha256 of the output must be identical both times
(`fe6600d4511b3b982f203be9c01c9e3efc58232597a1552e883a750a157e229d`).
`OUTPUT.txt` in this directory is a byte-for-byte copy of the program output.

Catatan verifikasi: output program dijalankan ulang dua kali gaya
grader dan sha256-nya cocok dengan `OUTPUT.txt` di atas; entry
tidak berubah sejak ditulis.

## License

MIT — see `LICENSE`.
