// Copies the results panel and one scene to the Popdle or Quotedle repo.
//   node scripts/share-results.mjs popdle ../popdle/results
//   node scripts/share-results.mjs quotedle ../quotedle/web/results
// Writes <target>.js and <target>.css. Run it after changing src/lib/shared.
import { readFileSync, writeFileSync } from 'node:fs'
import { sceneSVG } from '../src/lib/shared/scenes.js'
const [game, target] = process.argv.slice(2)
const read = f => readFileSync(new URL('../src/lib/shared/' + f, import.meta.url), 'utf8')
const note = 'Made by scripts/share-results.mjs in the games-site repo. Edit it there.'
const js = read('panel.js') + '\n' + read('share.js') + '\n' + read('suggest.js')
const names = [...js.matchAll(/^export (?:async )?(?:const|function) (\w+)/gm)].map(m => m[1])
writeFileSync(target + '.js', `// ${note}\nwindow.ResultsPanel = (() => {\n${js.replace(/^import .*\n/gm, '').replace(/^export /gm, '')}\nreturn { ${names.join(', ')}, sceneSVG: () => ${JSON.stringify(sceneSVG(game))} }\n})()\n`)
writeFileSync(target + '.css', `/* ${note} */\n${read('scenes.css')}\n${read('panel.css')}`)
