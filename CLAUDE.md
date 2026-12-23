# daily-le.com: notes for anyone (or any agent) editing this site

- Pushing to `main` deploys to production. Work on a branch and open a PR.
- Never reorder, remove, or insert puzzles in `src/lib/data/*`. Only append, and
  follow `src/lib/utils/daily.js`, so past days keep their answers.
- A new Physicsle answer also needs an explanation in `src/lib/data/physics-notes.js`,
  under exactly the same name. It feeds `/physics`, the archive, and the game page.
- Articles live in `src/lib/data/articles.js` and `articles-more.js` (sections can
  have a `table`). The sitemap, homepage, and article index pick them up on their own.
- Past puzzles are played at `/<game>?puzzle=<number>`. Game pages get the day, number, and save slot from
  `getPlay()` in `src/lib/utils/play.js`. Save progress after every guess with `done: false`.
- The text under each game comes from `src/routes/+layout.server.js`. Do not import
  `archive.js`, `guides.js`, or `articles.js` in components: it adds hundreds of KB.
- The figures in the Elemently and Distantle strategy articles depend on those games'
  rules and city list. If either changes, the figures have to be computed again.
- No em dashes in published text. Plain, specific writing. Check facts against a source.
- Before a PR: `npm run build`, then look at the changed pages at phone width.
