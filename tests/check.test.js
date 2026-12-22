import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { createServer } from 'vite'
import { connections } from '../src/parallel.js'
import { lab, labs } from '../src/lab.js'
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
const {
  book,
  books,
  classics,
  classic,
  readings,
  units,
  markets,
  basics,
  psyche,
  people,
  pictures,
  refs,
  compare,
  terms,
} = await server.ssrLoadModule('/src/data.js')
const { crises } = await server.ssrLoadModule('/src/chapters.js')
await server.close()
test('book catalog and close readings', () => {
  assert.equal(books.length, 105)
  assert.equal(books.filter((v) => !v.lesson).length, 100)
  assert.equal(new Set(books.map((b) => b.id)).size, books.length)
  assert.equal(new Set(books.map((b) => b.title)).size, books.length)
  assert.equal(classics.length, 12)
  assert.equal(readings.length, 48)
  const answers = fs.readFileSync('src/answers.txt', 'utf8').trim().split('\n')
  assert.deepEqual(
    answers.map((a) => a.split('|')[0]),
    readings.map((r) => r.id),
  )
  for (const b of classics) {
    assert.equal(b.guides.length, 4)
    assert.equal(b.preface.length, 3)
    assert.ok(people.some((a) => String(a[3]) === b.id))
    assert.ok(markets.some((m) => m.id === b.market))
    for (let r of b.guides) {
      assert.ok(
        r.title && r.ref && r.body && r.example && r.question && r.right && r.wrong && r.explain && r.lab,
      )
      assert.notEqual(r.right, r.wrong)
      assert.ok(r.explain.length >= 30)
    }
  }
  for (const [, a, b, , model] of compare) assert.ok(classic(a) && classic(b) && lab(model))
})
test('sources, terms and related pages resolve', () => {
  assert.equal(new Set(terms.map((t) => t[0])).size, terms.length)
  for (let item of [...markets, ...labs, ...psyche, ...basics, ...readings, ...units, ...classics]) {
    for (let k of item.labs || [item.lab].filter(Boolean)) assert.ok(lab(k), k)
    for (let id of item.books || [item.item || item.book || item.id]) assert.ok(book(id), id)
    for (let key of (item.sources || item.source || '').split(' ').filter(Boolean))
      assert.ok(refs[key][1].startsWith('https://'), key)
  }
  for (let [n, , , id] of people) {
    assert.ok(book(id))
    if (pictures[n]) {
      let { license, source, file, artist } = pictures[n]
      assert.ok(license && artist && source.startsWith('https://') && fs.existsSync('public/authors/' + file))
    }
  }
  for (let q of psyche) assert.ok(q.choices[q.answer])
})
test('all numeric simulations return finite data at all input corners and default', () => {
  for (const l of labs.filter((l) => l.calc)) {
    for (let idx = -1; idx < 2 ** l.inputs.length; idx++) {
      const values = l.inputs.map((v, i) => (idx < 0 ? v[4] : v[2 + ((idx >> i) & 1)]))
      const r = l.calc(values)
      assert.ok(!/NaN|Infinity/.test(JSON.stringify(r)), l.id)
      if (r.lines) {
        assert.equal(r.lines.length, r.labels.length)
        assert.ok(r.lines.flat().every(Number.isFinite))
        if (r.dot != null)
          assert.ok(
            r.lines.every((s) => Number.isFinite(s[r.dot])),
            l.id,
          )
      } else assert.ok(r.bars.every((v) => Number.isFinite(v[1])))
    }
  }
})
test('book illustrations agree with the calculators', () => {
  const fees = lab('fees').calc([6, 0.2, 1.2, 1])
  assert.equal(fees.results[2][1], '1,060 元')
  assert.equal(lab('value').calc([4, 8, 60]).results[0][1], '50 元')
  assert.equal(lab('cash').calc([100, 10, 50, 40]).results[0][1], '20 萬')
  assert.equal(lab('bond').calc([5, 5, 10]).results[0][1], '1,000 元')
  assert.equal(lab('mix').calc([50, -1, 10, 10]).results[1][1], '0%')
  assert.deepEqual(
    lab('saving')
      .calc([100, 100, 20, 20])
      .results.map((a) => a[1]),
    ['176 元', '216 元'],
  )
  assert.equal(lab('option').calc([20000, 120, 20120]).results[0][1], '0 元')
  assert.equal(lab('risk').calc([10, 3]).results[0][1], '72,900 元')
})
test('historical daily bars are in order, with valid ranges', () => {
  const daily = JSON.parse(fs.readFileSync('src/hist.json'))
  assert.equal(Object.keys(daily).length, 3)
  for (const rows of Object.values(daily)) {
    assert.ok(rows.length > 18)
    for (let [idx, [date, o, h, l, c]] of rows.entries()) {
      assert.ok(!idx || date > rows[idx - 1][0])
      assert.ok(l <= o && l <= c && h >= o && h >= c && l > 0)
    }
  }
})

test('all chapter pages have distinct notes, working labs, guides and cross-book readings', () => {
  const lengths = {
    10: 22,
    15: 13,
    37: 21,
    38: 19,
    39: 22,
    48: 17,
    54: 21,
    67: 25,
    69: 21,
    74: 53,
    76: 14,
    83: 24,
  }
  const bySlug = new Map(units.map((u) => [u.slug, u]))
  assert.equal(units.length, 272)
  assert.equal(bySlug.size, units.length)
  assert.equal(new Set(units.map((u) => u.body)).size, units.length)
  assert.equal(new Set(units.map((u) => u.landmark)).size, units.length)
  assert.equal(Object.keys(connections).length, units.length)
  for (const b of classics) {
    assert.equal(b.chapters.length, lengths[b.id])
    for (const [i, u] of b.chapters.entries()) {
      assert.equal(u.id, b.id)
      assert.equal(u.no, i + 1)
      assert.equal(u.slug, 'chapter/' + b.id + '/' + (i + 1))
      assert.equal(bySlug.get(u.slug), u)
      for (const k of ['ref', 'title', 'part', 'body', 'detail', 'question', 'answer', 'landmark'])
        assert.ok(u[k]?.trim(), u.slug + ' ' + k)
      assert.ok(lab(u.lab), u.slug)
      assert.ok(
        b.guides.some((r) => r.slug === u.guide && r.id === u.id),
        u.slug,
      )
      const link = connections[u.slug]
      assert.ok(link?.prompt && bySlug.has(link.to), u.slug)
      assert.notEqual(bySlug.get(link.to).id, u.id, u.slug)
    }
  }
  assert.equal(bySlug.get('chapter/48/4').title, '2000年代初期的網路泡沫')
  assert.equal(bySlug.get('chapter/74/52').ref, '第 52 章')
  assert.equal(bySlug.get('chapter/54/13').ref, '第 11 講')
  assert.equal(bySlug.get('chapter/39/22').ref, '結語')
})
test('debt crisis comparison spans 48 cases in two groups', () => {
  assert.equal(crises.length, 48)
  assert.equal(crises.filter((c) => c.kind === '通縮型').length, 21)
  assert.equal(crises.filter((c) => c.kind === '通膨型').length, 27)
  for (const c of crises) assert.ok(c.country && +c.start < +c.end)
})

test('every chapter has its own case, guiding question and three complete reasoning steps', () => {
  const focuses = new Set(),
    stories = new Set(),
    sequences = new Set()
  for (const { slug, study, question } of units) {
    assert.match(study.focus, /？$/, slug)
    assert.notEqual(study.focus, question, slug)
    assert.ok(study.paragraphs.length > 0 && study.paragraphs.every((t) => t.trim()), slug)
    assert.equal(study.steps.length, 3, slug)
    assert.equal(new Set(study.steps).size, 3, slug)
    assert.ok(
      study.steps.every((t) => t.trim() && !/[|~]/.test(t)),
      slug,
    )
    focuses.add(study.focus)
    stories.add(study.paragraphs.join(''))
    sequences.add(study.steps.join(''))
  }
  assert.equal(focuses.size, units.length)
  assert.equal(stories.size, units.length)
  assert.equal(sequences.size, units.length)
  const story = (slug) => units.find((u) => u.slug === 'chapter/' + slug).study.paragraphs.join(' ')
  assert.match(story('48/4'), /theglobe.*房貸/)
  assert.match(story('74/13'), /供水/)
  assert.match(story('76/13'), /ASML/)
  assert.match(story('39/11'), /授權權利金/)
  assert.ok(terms.some(([zh, en]) => zh === '授權權利金' && en === 'Royalty'))
  assert.ok(terms.some(([zh, en]) => zh === '權利金' && en === 'Premium'))
})
test('worked examples agree with independently recomputed outcomes', () => {
  function check(key, x, precision = 0) {
    const u = units.find((v) => v.slug === 'chapter/' + key)
    const printed = x.toLocaleString('en-US', {
      minimumFractionDigits: precision,
      maximumFractionDigits: precision,
    })
    assert.ok(u.study.steps.join(' ').includes(printed), key + ' ' + printed)
  }
  check('48/3', (20 * (500 + 500)) / (100 + 5000 / 100), 2)
  check('48/5', 4 / (0.09 - 0.03), 2)
  check('74/18', 75 / 1.1 ** 3, 2)
  check('74/50', (0.6 * 80 + 0.4 * 30) / 1.1 ** 4, 2)
  check('37/19', 100 * 1.2 * 0.85)
  check('38/1', 100 * (1.5 * 0.5) ** 5, 2)
  check('38/18', 100 * 1.2 * (1 - (2 * 10) / 110), 2)
  check('39/10', (12 * (1.03 ** 20 - 1)) / 0.03, 1)
  check('54/20', 100 * 1.1 ** 20)
  check('69/4', 1.08 ** 40, 2)
  check('67/20', (2 * 50 + 8 * 40) / 10)
  check('83/2', 1.26 * 151 - 1.25 * 150, 2)
  check('15/10', 9000 - 10000 * 0.94 * 0.8)
  check('10/20', 0.78 * 60 - 0.18 * 200, 1)
  check('76/14', 110 * (0.48 - 0.46), 1)
})
