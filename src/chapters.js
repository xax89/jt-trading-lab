import landmarks from './chapters/landmarks.json'
import directory from './chapters/index.json'
import history from './chapters/cases.json'
export const crises = history.map(([country, start, end, kind], i) => ({
  country,
  start,
  end,
  kind,
  order: i + 1,
}))

const studies = import.meta.glob('./study/*.txt', { query: '?raw', import: 'default', eager: true })
function parseStudy(line) {
  const [focus, story, ...steps] = line.split('|')
  if (!focus || !story || steps.length !== 3 || steps.some((step) => !step.trim()))
    throw new Error('精讀推導欄位不完整 ' + focus)
  return { focus, paragraphs: story.split('~'), steps }
}
const files = import.meta.glob('./chapters/*.txt', { query: '?raw', import: 'default', eager: true })

function sources(id, n) {
  if (id === '15') return { 8: 'debtDE', 9: 'debtUS', 10: 'housing' }[n]
  if (id === '74')
    return n <= 5
      ? 'accounting stock'
      : n <= 21
        ? 'bond coupon'
        : n <= 26
          ? 'bond call'
          : n <= 30
            ? 'stock'
            : n <= 45
              ? 'accounting'
              : 'stock'
  if (id === '10')
    return n <= 2
      ? 'curve'
      : n === 5 || n === 6
        ? 'gold'
        : n <= 10
          ? n === 9
            ? 'tin'
            : 'metal'
          : n <= 13
            ? 'curve'
            : n === 17
              ? 'corn farm'
              : 'farm'
  if (id === '76') return { 10: 'accounting fannie', 13: 'accounting lithography' }[n] || 'accounting'
  if (id === '48')
    return {
      4: 'housing stock',
      8: 'allocation diversify',
      14: 'allocation',
      16: 'options margin',
      17: 'options',
    }[n]
  if (id === '38') return { 4: 'diversify allocation', 5: 'allocation', 17: 'allocation', 18: 'lever' }[n]
  if (id === '83') return { 1: 'margin', 18: 'options', 24: 'options' }[n]
  if (id === '69' && n === 4) return 'compound'
}
export function unitsFor(key) {
  const id = String(key),
    meta = directory[id]
  const deep = studies['./study/' + id + '.txt'].trim().split('\n')
  const notes = files['./chapters/' + id + '.txt'].trim().split('\n')
  if ([notes, deep, landmarks[id]].some((rows) => rows.length !== meta.length))
    throw new Error('目錄和筆記數量不同 ' + id)
  return notes.map((line, i) => {
    const [ref, title, part] = meta[i]
    const [pair, body, detail, question, answer] = line.split('|')
    const no = i + 1
    const guest = id === '83' && no >= 3 && no <= 19
    const en = guest
      ? body
          .split(' ')
          .slice(0, no === 6 || no === 19 ? 3 : 2)
          .join(' ')
      : ''
    return {
      id,
      no,
      study: parseStudy(deep[i]),
      landmark: landmarks[id][i],
      ref,
      title,
      part,
      body,
      detail,
      question,
      answer,
      en,
      lab: pair.slice(1),
      guide: 'read/' + id + '/' + pair[0],
      slug: 'chapter/' + id + '/' + no,
      source: sources(id, no),
    }
  })
}
