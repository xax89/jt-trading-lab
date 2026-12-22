import React, { useState, useEffect, useContext, createContext, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import {
  LayoutDashboard,
  BookOpen,
  BookOpenText,
  Globe2,
  GraduationCap,
  Brain,
  FlaskConical,
  Library,
  Bookmark,
  NotebookPen,
  Search,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Database,
  Download,
  Upload,
  Sun,
  Moon,
  ScrollText,
  Scale,
  BookA,
  Users,
  Play,
  Layers,
  Lightbulb,
  ExternalLink,
  ChevronDown,
  Shield,
  PieChart,
  Landmark,
  Coins,
  Clock3,
} from 'lucide-react'
import {
  books,
  book,
  classics,
  classic,
  readings,
  units,
  markets,
  basics,
  psyche,
  terms,
  people,
  pictures,
  refs,
  compare,
} from './data'
import { labs, lab } from './lab'
import { Cover, Waves, Preview } from './Art'
import Sim, { Quiz } from './Sim'
import { crises } from './chapters'
import { connections } from './parallel'
import './style.css'
import './reader.css'
const nav = [
  ['home', '知識首頁', LayoutDashboard],
  ['markets', '全球市場', Globe2],
  ['classics', '經典精讀', BookOpen],
  ['basics', '交易基礎', GraduationCap],
  ['mind', '交易心理學', Brain],
  ['labs', '互動實驗室', FlaskConical],
  ['library', '交易書庫', Library],
]
const extras = [
  ['saved', '我的收藏', Bookmark],
  ['notes', '閱讀筆記', NotebookPen],
  ['progress', '學習進度', PieChart],
]
const index = [
  ...nav,
  ...extras,
  ['compare', '跨書對讀', Scale],
  ['terms', '雙語詞典', BookA],
  ['people', '人物索引', Users],
]
const dict = terms.map(([title, en, body], i) => ({ title, en, body, slug: 'term/' + (i + 1) }))
const authors = people.map(([name, title, body, item], i) => ({
  title,
  en: name.split(' (')[0],
  body,
  item,
  photo: pictures[name],
  slug: 'person/' + (i + 1),
}))
const pages = new Map()
function add(list, section, type) {
  for (const obj of list) pages.set(obj.slug, { ...obj, section, type })
}
for (let [slug, title] of index)
  add([{ slug, title }], ['compare', 'terms', 'people'].includes(slug) ? 'classics' : slug, '索引')
for (let b of books)
  add(
    [{ ...(classic(b.id) || b), slug: 'book/' + b.id }],
    classic(b.id) ? 'classics' : 'library',
    b.lesson ? '教材' : classic(b.id) ? '精讀' : '書籍',
  )
add(units, 'classics', '章節')
add(readings, 'classics', '導讀')
add(markets, 'markets', '市場')
add(basics, 'basics', '基礎')
add(psyche, 'mind', '心理')
add(labs, 'labs', '實驗')
add(dict, 'classics', '詞條')
add(authors, 'classics', '人物')
const entries = [...pages.values()]
const libraryKey = 'jttradinglab.learning.v1'
const polish = (value) => value.toLowerCase().replaceAll('臺', '台').replaceAll(' ', '')
const narrow = (list, query) =>
  list.filter((v) =>
    polish(
      [
        v.title,
        v.en,
        v.author,
        v.ref,
        v.topic,
        v.kind,
        v.guide,
        v.desc,
        v.body,
        v.type,
        v.detail,
        v.study?.focus,
        v.study?.paragraphs?.join(' '),
        v.study?.steps?.join(' '),
        v.landmark,
        v.question,
        v.answer,
        v.part,
        v.ref && book(v.id)?.title,
        v.ref && book(v.id)?.author,
      ].join(' '),
    ).includes(polish(query.trim())),
  )
const valid = (key) => pages.has(key) && pages.get(key).type !== '索引'
const empty = { notes: {}, done: [], saved: [], recent: [] }
function validate(obj) {
  if (
    !obj ||
    !obj.notes ||
    !Array.isArray(obj.done) ||
    !Array.isArray(obj.saved) ||
    !Array.isArray(obj.recent)
  )
    throw Error('format')
  return {
    notes: Object.fromEntries(
      Object.entries(obj.notes).filter(([k, x]) => valid(k) && typeof x === 'string' && x.trim()),
    ),
    done: [...new Set(obj.done.filter(valid))],
    saved: [...new Set(obj.saved.filter(valid))],
    recent: obj.recent.filter(valid).slice(0, 15),
  }
}
function load() {
  try {
    return validate(JSON.parse(localStorage.getItem(libraryKey)))
  } catch {
    return empty
  }
}
const AppContext = createContext(null)
const useApp = () => useContext(AppContext)
const pad = (n) => String(n).padStart(2, '0')
function Go({ to, children, cls = 'link', ...props }) {
  return (
    <a href={'#' + to} className={cls} {...props}>
      {children}
    </a>
  )
}
function See({ to, children }) {
  return (
    <Go to={to}>
      {children}
      <ArrowRight />
    </Go>
  )
}
function Save({ id }) {
  const { state, toggle } = useApp(),
    on = state.saved.includes(id)
  return (
    <button
      className={'icon ' + (on ? 'on' : '')}
      aria-label={on ? '取消收藏' : '加入收藏'}
      aria-pressed={on}
      title={on ? '取消收藏' : '加入收藏'}
      onClick={() => toggle('saved', id)}
    >
      <Bookmark fill={on ? 'currentColor' : 'none'} />
    </button>
  )
}
function Complete({ slug }) {
  const { state, toggle } = useApp(),
    on = state.done.includes(slug)
  return (
    <button className={'btn ' + (on ? 'checked' : '')} aria-pressed={on} onClick={() => toggle('done', slug)}>
      {on ? <CheckCircle2 /> : <Circle />}
      {on ? '已完成' : '標為完成'}
    </button>
  )
}
function Notes({ id }) {
  const { state, update, storage } = useApp()
  return (
    <details className="notes">
      <summary>
        <NotebookPen />
        閱讀筆記 {state.notes[id] ? '· 已有筆記' : ''}
        <ChevronDown />
      </summary>
      <textarea
        value={state.notes[id] || ''}
        placeholder="哪個例子改變了你的想法？"
        aria-label="閱讀筆記"
        onChange={(e) => {
          let notes = { ...state.notes }
          if (e.target.value) notes[id] = e.target.value
          else delete notes[id]
          update({ notes })
        }}
      />
      <small>
        {storage ? '自動儲存在這個瀏覽器，可從「本機資料」匯出。' : '瀏覽器無法儲存，請先匯出備份。'}
      </small>
    </details>
  )
}
function Sources({ ids }) {
  const set = [...new Set(ids?.split(' ').filter(Boolean))]
  if (!set.length) return null
  return (
    <details className="notes refs">
      <summary>
        <ExternalLink />
        延伸查證 · {set.length}
        <ChevronDown />
      </summary>
      {set.map((key) => (
        <a key={key} target="_blank" rel="noreferrer" href={refs[key][1]}>
          {refs[key][0]} <ArrowUpRight />
        </a>
      ))}
    </details>
  )
}
const words = new Map([
  ...dict.map((d) => [d.title, d]),
  ...authors.map((a) => [a.title.split('・').at(-1), a]),
])
const re = new RegExp(
  '(' +
    [...words.keys()]
      .sort((a, b) => b.length - a.length)
      .map((t) => t.replace(/[.*+?^$()|[\]\\{}]/g, '\\$&'))
      .join('|') +
    ')',
  'g',
)
function Text({ value, brief = false }) {
  const { open } = useApp(),
    seen = new Set()
  return value.split(re).map((s, i) => {
    const d = words.get(s)
    if (!d || seen.has(s) || seen.size >= (brief ? 1 : 3) || (brief && s.length < 3)) return s
    seen.add(s)
    return (
      <a
        href={'#' + d.slug}
        className={'term ' + (d.item ? 'person' : '')}
        key={i}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return
          e.preventDefault()
          open(d.slug)
        }}
      >
        {s}
        <span lang="en">（{d.en}）</span>
      </a>
    )
  })
}
function Label({ children, action }) {
  return (
    <div className="row label">
      <h2>{children}</h2>
      {action}
    </div>
  )
}
function Heading({ title, desc, tag, actions }) {
  return (
    <div className="heading">
      <div>
        {tag && <div className="eyebrow">{tag}</div>}
        <h1>{title}</h1>
        {desc && <p>{desc}</p>}
      </div>
      {actions && <div className="actions">{actions}</div>}
    </div>
  )
}
function Row({ slug, tip, number, standalone = false }) {
  const p = pages.get(slug),
    { state } = useApp()
  if (!tip && p.no) tip = book(p.id).title + ' · ' + p.ref
  return (
    <Go to={slug} cls={'entry ' + (standalone ? 'panel' : '')}>
      {state.done.includes(slug) ? (
        <CheckCircle2 className="mint" />
      ) : number ? (
        <b className="num">{pad(number)}</b>
      ) : (
        <span className="tag">{p.type}</span>
      )}
      <div>
        <strong>{p.title}</strong>
        {(tip || p.ref || p.en || p.author) && <small>{tip || p.ref || p.en || p.author}</small>}
      </div>
      <ChevronRight />
    </Go>
  )
}
function LabLink({ id }) {
  const l = lab(id)
  return (
    <Go to={l.slug} cls="labLink">
      <span className="tile">
        <FlaskConical />
      </span>
      <div>
        <small>動手實驗</small>
        <strong>{l.title}</strong>
      </div>
      <ArrowRight />
    </Go>
  )
}
function Shelf({ items = classics }) {
  const { state } = useApp()
  return (
    <div className="shelf">
      {items.map((b) => (
        <div className="volume" key={b.id}>
          <Go to={'book/' + b.id} cls="shelfItem">
            <div className="displayBook">
              <Cover b={b} />
            </div>
            <h3>{b.title}</h3>
            <small>
              {b.kind} ·{' '}
              {b.chapters.some((c) => state.done.includes(c.slug))
                ? b.chapters.filter((c) => state.done.includes(c.slug)).length + '/'
                : ''}
              {b.chapters.length} 篇
            </small>
          </Go>
          <Save id={'book/' + b.id} />
        </div>
      ))}
    </div>
  )
}
function Hero() {
  const [idx, select] = useState(0),
    { state } = useApp(),
    b = classics[idx],
    next = nextUnit(b, state)
  return (
    <section className="hero">
      <Waves />
      <div className="heroText">
        <div className="eyebrow">
          <BookOpenText />
          精選經典
          <i /> VOL. {pad(idx + 1)}
        </div>
        <Go cls="heroTitle" to={'book/' + b.id}>
          <h1 className={b.title.length > 6 ? 'long' : ''}>{b.title}</h1>
          <div className="eng">{b.en}</div>
        </Go>
        <div className="byline">{b.author}</div>
        <p>{b.desc}</p>
        <div className="actions">
          <Go cls="btn primary" to={next?.slug || b.chapters[0].slug}>
            {!next ? '重新精讀' : next !== b.chapters[0] ? '繼續精讀' : '開始精讀'} <ArrowRight />
          </Go>
          <Go to={'book/' + b.id} cls="btn">
            <Layers />
            全書目錄
          </Go>
        </div>
      </div>
      <Go cls="heroArt" to={'book/' + b.id} aria-label={'查看' + b.title}>
        <Cover b={b} />
      </Go>
      <div className="switch">
        <button className="icon" aria-label="上一本" onClick={() => select((idx + 11) % 12)}>
          <ChevronLeft />
        </button>
        <span>{pad(idx + 1)} / 12</span>
        <button className="icon" aria-label="下一本" onClick={() => select((idx + 1) % 12)}>
          <ChevronRight />
        </button>
      </div>
    </section>
  )
}
function Home() {
  const { state } = useApp(),
    recent = state.recent.find((s) => s.startsWith('read/') || s.startsWith('chapter/'))
  return (
    <>
      <Hero />
      {recent && (
        <div className="recent">
          <span>
            <Clock3 />
            上次閱讀
          </span>
          <Row slug={recent} tip={book(pages.get(recent).id).title} />
        </div>
      )}
      <Label action={<See to="classics">全部 12 本</See>}>經典書架</Label>
      <Shelf items={classics.slice(1, 7)} />
      <Label action={<See to="labs">全部實驗</See>}>從書本到實驗</Label>
      <div className="grid">
        {labs.slice(0, 3).map((l) => (
          <Go cls="panel feature" to={l.slug} key={l.slug}>
            <div className="row">
              <small>《{book(l.book).title}》</small>
              <ArrowUpRight />
            </div>
            <Preview id={l.id} />
            <h3>{l.title}</h3>
            <p>{l.desc}</p>
          </Go>
        ))}
      </div>
      <Label action={<See to="compare">跨書對讀</See>}>從一個問題出發</Label>
      <div className="grid two">
        {compare.slice(0, 2).map((t) => (
          <Pair key={t[0]} pair={t} />
        ))}
      </div>
    </>
  )
}
function Pair({ pair: [q, left, right, desc, id] }) {
  return (
    <div className="panel pair">
      <h3>{q}</h3>
      <div className="duo">
        {[left, right].map((b) => (
          <Go key={b} cls="mini" to={'book/' + b}>
            <Cover b={classic(b)} />
            <strong>{book(b).title}</strong>
          </Go>
        ))}
      </div>
      <p>{desc}</p>
      <See to={'lab/' + id}>{lab(id).title}</See>
    </div>
  )
}
function Classics() {
  return (
    <>
      <Heading
        title="經典精讀"
        tag="READING ROOM"
        desc={
          '12 本經典，' +
          units.length +
          ' 篇逐章筆記，另有 48 篇主題導讀。可依原書順序閱讀，也能從問題展開對讀。'
        }
      />
      <div className="actions">
        {index.slice(-3).map(([id, t, I]) => (
          <Go cls="btn" key={id} to={id}>
            <I />
            {t}
          </Go>
        ))}
      </div>
      <Label>精讀書目</Label>
      <Shelf />
    </>
  )
}
function Header({ p, tag, desc }) {
  return <Heading tag={tag} title={p.title} desc={desc} actions={<Save id={p.slug} />} />
}
function BookPage({ p }) {
  const { state } = useApp(),
    b = classic(p.id)
  const next = nextUnit(b, state)
  const related = markets.filter((m) => m.books.includes(p.id) || m.id === b?.market)
  const suggested = labs.filter((l) => l.book === p.id)
  const who = authors.filter((a) => String(a.item) === p.id)
  const pairs = compare.filter((t) => t.slice(1, 3).includes(p.id))
  const also = books.filter((x) => x.category === p.category && x.id !== p.id),
    offset = books.filter((x) => x.category === p.category).indexOf(book(p.id))
  return (
    <div className="article">
      <div className="profile">
        {b && <Cover b={b} />}
        <div>
          <Header p={p} tag={b?.kind || p.category} desc={b?.en} />
          <strong className="byline">{p.author}</strong>
          <p>
            <Text value={b?.desc || p.guide} />
          </p>
          {b && (
            <Go cls="btn primary" to={(next || b.chapters[0]).slug}>
              {next === b.chapters[0] ? '開始精讀' : next ? '繼續精讀' : '重新精讀'}
              <ArrowRight />
            </Go>
          )}
        </div>
      </div>
      {b && (
        <>
          <details className="intro notes">
            <summary>
              <BookOpenText />
              全書導言 · {b.preface[0]}
              <ChevronDown />
            </summary>
            <div className="prose preface">
              <Text value={b.preface[1]} />
            </div>
            <aside className="example">
              <h3>
                <Lightbulb />
                帶著問題讀
              </h3>
              <Text value={b.preface[2]} />
            </aside>
          </details>
          <Directory b={b} />
          <p>{p.guide}</p>
          <small>章次依所讀版本，其他譯本編排可能不同。文中情境與試算為本站設計。</small>
        </>
      )}
      {who.length > 0 && (
        <>
          <Label>相關人物</Label>
          <People list={who} />
        </>
      )}
      {pairs.length > 0 && (
        <>
          <Label action={<See to="compare">全部對讀</See>}>跨書對讀</Label>
          {pairs.map((pair) => (
            <Pair key={pair[0]} pair={pair} />
          ))}
        </>
      )}
      {related.length > 0 && (
        <>
          <Label>相關市場</Label>
          <div className="actions">
            {related.map((m) => (
              <Go key={m.id} to={m.slug} cls="btn">
                {m.title}
                <ChevronRight />
              </Go>
            ))}
          </div>
        </>
      )}
      {suggested.length > 0 && (
        <>
          <Label>相關實驗</Label>
          {suggested.map((l) => (
            <LabLink key={l.id} id={l.id} />
          ))}
        </>
      )}
      {!b && (
        <>
          <Label>同類選讀</Label>
          <div className="panel list">
            {[...also.slice(offset), ...also.slice(0, offset)].slice(0, 3).map((x) => (
              <Row key={x.id} slug={'book/' + x.id} />
            ))}
          </div>
          <Complete slug={p.slug} />
        </>
      )}
      {b && <Sources ids={b.sources} />}
      <Notes id={p.slug} />
    </div>
  )
}
function nextUnit(b, state) {
  if (!b) return
  const last = state.recent.find((s) => s.startsWith('chapter/' + b.id + '/'))
  const j = b.chapters.findIndex((c) => c.slug === last)
  const order = j > 0 ? [...b.chapters.slice(j), ...b.chapters.slice(0, j)] : b.chapters
  return order.find((c) => !state.done.includes(c.slug))
}
function Directory({ b, selected }) {
  const [mode, setMode] = useState('units'),
    [q, search] = useState(''),
    [unread, hide] = useState(false)
  const { state } = useApp(),
    unitsMode = mode === 'units',
    list = unitsMode ? b.chapters : b.guides
  const filtered = narrow(list, q).filter((c) => !unread || !state.done.includes(c.slug))
  const groups = [...new Set(filtered.map((c) => c.part))]
  const self = useRef(null)
  useEffect(() => {
    if (!selected || !self.current) return
    const here = self.current.querySelector('[aria-current]')
    if (here) self.current.scrollTop = Math.max(0, here.offsetTop - self.current.clientHeight / 3)
  }, [selected])
  return (
    <div className={selected ? 'directory compact' : 'directory'}>
      {!selected ? (
        <div className="tabs">
          {[
            ['units', '逐章精讀', b.chapters.length],
            ['guides', '主題導讀', b.guides.length],
          ].map(([id, name, count]) => (
            <button
              type="button"
              key={id}
              aria-pressed={mode === id}
              onClick={() => {
                setMode(id)
                search('')
                hide(false)
              }}
            >
              {name} <b>{count}</b>
            </button>
          ))}
        </div>
      ) : (
        <h3>
          <BookOpen />
          本書目錄
        </h3>
      )}
      <div className="meter">
        <Progress label={unitsMode ? '精讀進度' : '導讀進度'} items={list} />
      </div>
      <div className="row filters">
        <Field q={q} set={search} placeholder="搜尋本書章節與內容" />
        {!selected && (
          <button
            className={'chip ' + (unread ? 'active' : '')}
            aria-pressed={unread}
            onClick={() => hide(!unread)}
          >
            只看未讀
          </button>
        )}
      </div>
      <div className="tocScroller" ref={self}>
        {groups.map((part) => (
          <section key={part || 'general'}>
            {part && <h3 className="groupTitle">{part}</h3>}
            <div className="tocList">
              {filtered
                .filter((c) => c.part === part)
                .map((c) => {
                  const read = state.done.includes(c.slug),
                    saved = state.saved.includes(c.slug)
                  return (
                    <Go
                      key={c.slug}
                      cls="chapterLink"
                      aria-current={selected === c.slug ? 'page' : undefined}
                      to={c.slug}
                    >
                      <span className="chapterRef">
                        {unitsMode ? c.ref : '導讀 ' + pad(b.guides.indexOf(c) + 1)}
                      </span>
                      <span>
                        <strong>{c.title}</strong>
                        {!selected && <small>{unitsMode ? c.study.focus : '原書 ' + c.ref}</small>}
                      </span>
                      {saved && <Bookmark className="mint" aria-label="已收藏" fill="currentColor" />}
                      {read ? <CheckCircle2 className="mint" aria-label="已完成" /> : <ChevronRight />}
                    </Go>
                  )
                })}
            </div>
          </section>
        ))}
        {!filtered.length && (
          <div className="empty">
            <p>{q ? '找不到相符的單元。' : '這一部分都已完成。'}</p>
            <button
              className="link"
              onClick={() => {
                search('')
                hide(false)
              }}
            >
              顯示全部
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
function CrisisIndex() {
  const [q, change] = useState(''),
    [cat, setCat] = useState('全部')
  const list = crises.filter(
    (c) =>
      (cat === '全部' || cat === c.kind) &&
      (!q.trim() || polish(c.country).includes(polish(q)) || (+q >= +c.start && +q <= +c.end)),
  )
  return (
    <section className="crises panel">
      <div className="row">
        <h3>48 場危機索引</h3>
        <small>{list.length} 筆</small>
      </div>
      <p>按原書第三部分的比較期間與分類排列。年份包含前後觀察期，和第二部分的專題起訖年略有差異。</p>
      <Field q={q} set={change} placeholder="輸入國家或年份，例如 2008" />
      <Filter choices={['通縮型', '通膨型']} active={cat} set={setCat} />
      <div className="caseList">
        {list.map((c) => (
          <div key={c.order}>
            <small>{pad(c.order)}</small>
            <b>{c.country}</b>
            <span>
              {c.start}–{c.end}
            </span>
            <small>{c.kind}</small>
          </div>
        ))}
        {!list.length && <p>這組條件沒有相符案例。</p>}
      </div>
    </section>
  )
}
function Study({ study }) {
  function see(target) {
    const el = document.getElementById(target)
    el?.focus({ preventScroll: true })
    el?.scrollIntoView({ block: 'start' })
  }
  return (
    <>
      <div className="readingNav" role="group" aria-label="章內導覽">
        {[
          ['story', '書中案例'],
          ['steps', '逐步推導'],
          ['exercise', '自測'],
          ['comparison', '對讀'],
        ].map(([k, t]) => (
          <button key={k} onClick={() => see(k)}>
            {t}
          </button>
        ))}
      </div>
      <section className="studyStory" id="story" tabIndex={-1}>
        <div className="eyebrow">書中案例與觀念</div>
        <h2>{study.focus}</h2>
        {study.paragraphs.map((v, i) => (
          <div key={i} className="prose">
            <Text value={v} />
          </div>
        ))}
      </section>
      <section className="reasoning" id="steps" tabIndex={-1}>
        <h2>
          逐步推導{' '}
          <small>
            {study.steps.some((t) => /\d/.test(t)) ? '本站延伸 · 試算採假設數字' : '本站延伸分析'}
          </small>
        </h2>
        <ol>
          {study.steps.map((v, i) => (
            <li key={i}>
              <span aria-hidden="true">{pad(i + 1)}</span>
              <div>
                <Text value={v} brief />
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
function Comparison({ related }) {
  const other = pages.get(related.to),
    b = book(other.id)
  return (
    <section className="comparison" id="comparison" tabIndex={-1}>
      <div className="eyebrow">
        <BookOpen />
        跨書對讀
      </div>
      <h2>{related.prompt}</h2>
      <small className="compareAuthor">
        {b.author} · 《{b.title}》
      </small>
      <div className="prose">
        <Text value={other.en ? other.body.slice(other.en.length).trim() : other.body} />
      </div>
      <Go to={other.slug} cls="contrastLink">
        <Cover b={classic(other.id)} />
        <div>
          <small>
            {b.title} · {other.ref}
          </small>
          <strong>{other.title}</strong>
        </div>
        <ChevronRight />
      </Go>
    </section>
  )
}
function Chapter({ p }) {
  const b = classic(p.id),
    i = p.no - 1,
    prev = b.chapters[i - 1],
    next = b.chapters[i + 1]
  const { state, toggle } = useApp(),
    isDone = state.done.includes(p.slug)
  const activity = lab(p.lab)
  const [reveal, show] = useState(false),
    [practice, expand] = useState(false)
  const jump = (e) => {
    if (e.target.value) location.hash = e.target.value
  }
  const related = connections[p.slug]
  return (
    <div className="readerLayout">
      <article className="article chapter">
        <div className="row chapterTop">
          <Go cls="bookChip" to={'book/' + p.id}>
            <Cover b={b} />
            <div>
              <strong>{b.title}</strong>
              <small>{b.author}</small>
            </div>
            <ChevronRight />
          </Go>
          <select className="jump" aria-label="跳至本書章節" value={p.slug} onChange={jump}>
            {b.chapters.map((c) => (
              <option value={c.slug} key={c.slug}>
                {c.ref} · {c.title}
              </option>
            ))}
          </select>
        </div>
        <Header p={p} tag={p.part + '　／　' + p.ref} desc={p.en} />
        <div className="prose">
          <Text value={p.en ? p.body.slice(p.en.length).trim() : p.body} />
        </div>
        <Study study={p.study} />
        <section className="lens">
          <h2>讀深一層</h2>
          <div className="prose">
            <Text value={p.detail} />
          </div>
        </section>
        <section className="landmark">
          <h2>
            <BookOpenText />
            回到原書
          </h2>
          <Text value={p.landmark} />
        </section>
        {p.slug === 'chapter/15/12' && <CrisisIndex />}
        <aside id="exercise" tabIndex={-1} className="exercise">
          <div className="eyebrow">
            <Lightbulb />
            情境自測　·　本站設計
          </div>
          <h3>{p.question}</h3>
          <button type="button" className="link" aria-expanded={reveal} onClick={() => show(!reveal)}>
            {reveal ? '收起解析' : '看解析'}
            <ChevronDown />
          </button>
          {reveal && (
            <div className="solution">
              <Text value={p.answer} />
            </div>
          )}
        </aside>
        <div className="inlineLab">
          <button
            type="button"
            aria-expanded={practice}
            className="labLink"
            onClick={() => expand(!practice)}
          >
            <span className="tile">
              <FlaskConical />
            </span>
            <div>
              <small>延伸實驗 · {practice ? '收起' : '展開操作'}</small>
              <strong>{activity.title}</strong>
            </div>
            <ChevronDown />
          </button>
          {practice && (
            <>
              <p>{activity.desc}</p>
              <Sim model={activity} />
              <See to={activity.slug}>獨立開啟實驗</See>
            </>
          )}
        </div>
        <Notes id={p.slug} />
        <div className="readingActions">
          {prev ? (
            <Go cls="link" to={prev.slug}>
              <ChevronLeft />
              上一節
            </Go>
          ) : (
            <Go to={'book/' + b.id} cls="link">
              <ChevronLeft />
              目錄
            </Go>
          )}
          <Complete slug={p.slug} />
          <Go
            cls="btn primary"
            to={next?.slug || 'book/' + b.id}
            onClick={() => {
              if (!isDone) toggle('done', p.slug)
            }}
          >
            {next ? (isDone ? '下一節' : '完成並繼續') : isDone ? '回到目錄' : '完成並回目錄'} <ArrowRight />
          </Go>
        </div>
        {next && (
          <Go cls="nextUnit" to={next.slug}>
            <small>接著讀　·　{next.ref}</small>
            <strong>{next.title}</strong>
            <ChevronRight />
          </Go>
        )}
        {related && <Comparison related={related} />}
        <Label>延伸閱讀</Label>
        <div className="panel list">
          <Row slug={p.guide} tip={'主題導讀 · ' + b.title} />
        </div>
        <Sources ids={[p.source || b.sources, practice && activity.source].filter(Boolean).join(' ')} />
        <small className="edition">
          章節依《{b.title}》所讀版本編排。筆記、試算與提問由本站撰寫，歷史事例依書中時期解讀。
        </small>
      </article>
      <aside className="readerSide panel">
        <Directory b={b} selected={p.slug} />
      </aside>
    </div>
  )
}

function Reading({ p }) {
  const { state, toggle } = useApp(),
    b = classic(p.id),
    i = b.guides.findIndex((c) => c.slug === p.slug),
    answer = [...p.title].reduce((a, c) => a + c.charCodeAt(0), 0) % 2
  const next = b.guides[i + 1]
  return (
    <div className="article">
      <Go cls="bookChip" to={'book/' + b.id}>
        <Cover b={b} />
        <div>
          <strong>{b.title}</strong>
          <small>
            {b.author} · 原書{p.ref}
          </small>
        </div>
        <ChevronRight />
      </Go>
      <Header p={p} tag={'主題導讀 ' + pad(i + 1) + ' / ' + pad(b.guides.length)} />
      <div className="prose">
        <Text value={p.body} />
      </div>
      <aside className="example">
        <h3>
          <Lightbulb />
          用例子讀懂
        </h3>
        <Text value={p.example} />
      </aside>
      <LabLink id={p.lab} />
      <Label action={<small>答對後自動標為完成</small>}>讀後自測</Label>
      <Quiz
        question={p.question}
        choices={answer ? [p.wrong, p.right] : [p.right, p.wrong]}
        answer={answer}
        explain={p.explain}
        done={() => !state.done.includes(p.slug) && toggle('done', p.slug)}
      />
      <Sources ids={b.sources} />
      <Notes id={p.slug} />
      <div className="row end">
        <Complete slug={p.slug} />
        <See to={next?.slug || 'book/' + b.id}>{next ? '下一篇 · ' + next.title : '回到全書目錄'}</See>
      </div>
      <Label>搭配精讀</Label>
      <div className="panel list">
        {b.chapters
          .filter((c) => c.guide === p.slug)
          .map((c) => (
            <Row slug={c.slug} key={c.slug} tip={c.ref} />
          ))}
      </div>
      <Label>本書導讀</Label>
      <div className="panel list">
        {b.guides.map((c, j) => (
          <Row slug={c.slug} number={j + 1} key={c.slug} />
        ))}
      </div>
    </div>
  )
}
function Filter({ choices, active, set }) {
  return (
    <div className="actions filter">
      {['全部', ...new Set(choices)].map((v) => (
        <button
          key={v}
          className={'chip ' + (active === v ? 'active' : '')}
          aria-pressed={v === active}
          onClick={() => set(v)}
        >
          {v}
        </button>
      ))}
    </div>
  )
}
function Field({ q, set, placeholder, focus = false }) {
  return (
    <label className="field">
      <Search />
      <input
        autoFocus={focus}
        placeholder={placeholder}
        aria-label={placeholder}
        value={q}
        onChange={(e) => set(e.target.value)}
      />
      {q && (
        <button className="icon" aria-label="清空" onClick={() => set('')}>
          <X />
        </button>
      )}
    </label>
  )
}
function LibraryPage() {
  const [q, query] = useState(''),
    [cat, pick] = useState('全部')
  const kinds = ['精讀書目', '投資與經濟', '延伸閱讀', '專題教材']
  const group = (b) => (b.lesson ? kinds[3] : b.category === '交易、投資、經濟' ? kinds[1] : kinds[2])
  const visible = narrow([...classics, ...books.filter((b) => !classic(b.id))], q).filter(
    (b) => cat === '全部' || (cat === kinds[0] ? classic(b.id) : group(b) === cat),
  )
  return (
    <>
      <Heading
        tag="LIBRARY"
        title="交易書庫"
        desc="100 筆書目與 5 份教材，每筆都有一個閱讀提示。書架上的 12 本經典另附逐章精讀筆記。"
      />
      <Field q={q} set={query} placeholder="搜尋書名、作者或閱讀提示" />
      <Filter choices={kinds} active={cat} set={pick} />
      <small>共 {visible.length} 筆</small>
      <div className="grid two spaced">
        {visible.map((b) => (
          <div className="panel bookRow" key={b.id}>
            <Go to={'book/' + b.id} cls="bookInner">
              {classic(b.id) ? (
                <Cover b={b} />
              ) : (
                <div className="tile">{b.lesson ? <ScrollText /> : <BookOpen />}</div>
              )}
              <div>
                <small>{classic(b.id) ? '精讀 · ' + b.kind : b.category}</small>
                <h3>{b.title}</h3>
                <small>{b.author}</small>
                <p>{b.guide}</p>
              </div>
            </Go>
            <Save id={'book/' + b.id} />
          </div>
        ))}
      </div>
      {!visible.length && <p>沒有找到相符的書目，試試其他關鍵字或分類。</p>}
    </>
  )
}
function People({ list }) {
  return (
    <div className="grid two">
      {list.map((d) => (
        <Go cls="bio panel" to={d.slug} key={d.slug}>
          {' '}
          {d.photo ? (
            <img src={'./authors/' + d.photo.file} alt={d.title} loading="lazy" />
          ) : (
            <span className="monogram">
              {d.en
                .split(' ')
                .map((n) => n[0])
                .join('')}
            </span>
          )}
          <div>
            <strong>{d.title}</strong>
            <small>{d.en}</small>
          </div>
          <ChevronRight />
        </Go>
      ))}
    </div>
  )
}
// Match the same longest terms that the reader links, including 授權權利金 vs 權利金.
const relatedByWord = new Map()
for (const v of [...units, ...readings, ...basics, ...markets, ...psyche]) {
  const content = [
    v.title,
    v.body,
    v.example,
    v.detail,
    v.landmark,
    v.answer,
    v.question,
    v.study?.focus,
    v.study?.paragraphs,
    v.study?.steps,
  ]
    .flat()
    .join(' ')
  for (const term of new Set(content.match(re) || [])) {
    if (!relatedByWord.has(term)) relatedByWord.set(term, [])
    relatedByWord.get(term).push(v)
  }
}
function Definition({ p }) {
  const { photo } = p
  const matches = relatedByWord.get(p.item ? p.title.split('・').at(-1) : p.title) || []
  return (
    <>
      <div className="definition">
        <div>
          <Header p={p} tag={p.type} desc={p.en} />
          <div className="prose">{p.body}</div>
        </div>
        {photo && <img src={'./authors/' + photo.file} alt={p.title} />}
      </div>
      {photo && (
        <small className="credit">
          影像 · {photo.artist} ·{' '}
          <a target="_blank" rel="noreferrer" href={photo.source}>
            Wikimedia Commons
          </a>{' '}
          ·{' '}
          {photo.licenseUrl ? (
            <a href={photo.licenseUrl} target="_blank" rel="noreferrer">
              {photo.license}
            </a>
          ) : (
            photo.license
          )}
        </small>
      )}
      {p.item && <Row slug={'book/' + p.item} standalone />}
      {!!matches.length && (
        <>
          <Label>延伸閱讀</Label>
          <div className="panel list">
            {matches.slice(0, 6).map((c) => (
              <Row slug={c.slug} tip={c.ref && book(c.id)?.title} key={c.slug} />
            ))}
          </div>
        </>
      )}
      <Notes id={p.slug} />
    </>
  )
}
function Dictionary({ persons }) {
  const [q, set] = useState(''),
    list = narrow(persons ? authors : dict, q)
  return (
    <>
      <Heading
        tag={persons ? 'PEOPLE' : 'GLOSSARY'}
        title={persons ? '人物索引' : '雙語詞典'}
        desc={
          persons ? '從人物生平與研究讀回書裡的觀點。' : '在文章點選彩色詞語，即可查閱中文解釋與英文原名。'
        }
      />
      <Field q={q} set={set} placeholder="輸入中文或英文" />
      <div className="spaced">
        {persons ? (
          <People list={list} />
        ) : (
          <div className="grid three">
            {list.map((c) => (
              <Row key={c.slug} slug={c.slug} standalone />
            ))}
          </div>
        )}
        {!list.length && <p>沒有符合的項目。</p>}
      </div>
    </>
  )
}
const cities = [
  ['紐約', -74, 41, 'us', 15, -14],
  ['芝加哥', -88, 42, 'future', -13, -15],
  ['倫敦', 0, 51, 'fx', 12, -14],
  ['東京', 140, 36, 'jp', 13, -12],
  ['香港', 114, 22, 'hk', -14, 18],
  ['台北', 121, 25, 'tw', 16, 20],
]
function Atlas() {
  const [path, set] = useState('')
  useEffect(() => {
    import('./world.json').then((m) => set(m.default))
  }, [])
  return (
    <div className="panel atlas">
      <svg role="group" aria-label="世界市場城市索引" viewBox="0 0 900 365">
        <path d={path} fill="currentColor" />
        {cities.map(([title, lon, lat, id, off, dy]) => (
          <a
            href={'#market/' + id}
            key={id}
            transform={'translate(' + (lon + 180) * 2.5 + ' ' + (210 - lat * 2.5) + ')'}
          >
            <circle fill="var(--accent)" r="11" opacity=".25" />
            <circle fill="var(--accent)" r="5" />
            <text fontSize="16" textAnchor={off > 0 ? 'start' : 'end'} x={off} y={dy}>
              {title}
            </text>
          </a>
        ))}
      </svg>
      <div className="mapKey">
        {cities.map(([name, , , id]) => (
          <Go key={id} to={'market/' + id}>
            {name}
          </Go>
        ))}
      </div>
    </div>
  )
}
function Collection({ name }) {
  const [title, tag, text, items] = {
    markets: [
      '全球市場',
      'MARKET ATLAS',
      '從交易城市走進 18 個市場與商品主題，查閱交易機制、成本和風險。',
      markets,
    ],
    basics: ['交易基礎', 'ESSENTIALS', '12 個基礎問題，從第一筆委託到理解數字的限制。', basics],
    labs: [
      '互動實驗室',
      'EXPERIMENTS',
      '22 個互動實驗。歷史回放使用台股日線，其餘均為教學情境與假設試算。',
      labs,
    ],
    mind: ['交易心理學', 'PSYCHOLOGY', '8 道情境題。先做選擇，再認識影響判斷的心理偏誤。', psyche],
  }[name]
  const [active, filter] = useState('全部'),
    { state } = useApp()
  const icons = { markets: Globe2, basics: GraduationCap, mind: Brain, labs: FlaskConical },
    I = icons[name]
  return (
    <>
      <Heading
        title={title}
        tag={tag}
        desc={text}
        actions={
          name === 'mind' && (
            <Go cls="btn primary" to="lab/mind">
              情境練習
              <Play />
            </Go>
          )
        }
      />
      {name === 'markets' && <Atlas />}
      {items[0].kind && <Filter choices={items.map((m) => m.kind)} active={active} set={filter} />}
      <div className="grid">
        {items.map(
          (v, i) =>
            (active === '全部' || v.kind === active) && (
              <Go key={v.slug} to={v.slug} cls="panel feature">
                <div className="row">
                  <span className="eyebrow">
                    <I />
                    {v.kind || pad(i + 1)}
                  </span>
                  {state.done.includes(v.slug) ? <CheckCircle2 className="mint" /> : <ArrowUpRight />}
                </div>
                <h3>{v.title}</h3>
                <p>{v.desc || v.en || v.topic}</p>
                {v.book && <small>《{book(v.book).title}》</small>}
              </Go>
            ),
        )}
      </div>
    </>
  )
}
function Lesson({ p }) {
  const { state, toggle } = useApp(),
    market = p.section === 'markets',
    mind = p.section === 'mind',
    isLab = p.section === 'labs'
  const group = { markets, basics, mind: psyche, labs }[p.section],
    idx = group.findIndex((v) => v.slug === p.slug),
    next = group[idx + 1]
  const related = readings.filter((r) => r.lab === p.id)
  const companion = units.filter((r) => r.lab === p.id)
  return (
    <div className="article">
      <Header p={p} tag={(p.kind || p.type) + '　/　' + pad(idx + 1)} desc={p.desc || p.en || p.topic} />
      {isLab ? (
        <Sim model={p} />
      ) : mind ? (
        <>
          <Quiz
            question={p.caseText}
            choices={p.choices}
            answer={p.answer}
            explain={p.body}
            done={() => !state.done.includes(p.slug) && toggle('done', p.slug)}
          />
          <Label>看懂心理反應</Label>
          <div className="prose">
            <Text value={p.body} />
          </div>
        </>
      ) : (
        <div className="prose">
          <Text value={p.body} />
        </div>
      )}
      {market && (
        <div className="panel topics">
          {[
            ['交易機制', p.trade, Landmark],
            ['交易成本', p.cost, Coins],
            ['要留意的風險', p.risk, Shield],
          ].map(([t, v, I]) => (
            <div key={t}>
              <h3>
                <I />
                {t}
              </h3>
              <Text value={v} />
            </div>
          ))}
        </div>
      )}
      {!isLab && (
        <aside className="example">
          <h3>
            <Lightbulb />
            {mind ? '練習停一下' : market ? '想一想' : '情境練習'}
          </h3>
          <Text value={p.example || p.prompt} />
        </aside>
      )}
      {(p.labs || [p.lab]).filter(Boolean).map((v) => (
        <LabLink key={v} id={v} />
      ))}
      <Label>搭配閱讀</Label>
      <div className="panel list">
        {(p.books || [p.item || p.book]).map((id) => (
          <Row slug={'book/' + id} key={id} />
        ))}
        {isLab && related.map((c) => <Row key={c.slug} slug={c.slug} tip={book(c.id).title} />)}
      </div>
      {isLab && companion.length > 0 && (
        <details className="notes">
          <summary>
            <BookOpen />
            相關精讀 · {companion.length} 篇<ChevronDown />
          </summary>
          <div className="list">
            {companion.map((c) => (
              <Row key={c.slug} slug={c.slug} />
            ))}
          </div>
        </details>
      )}
      <Sources ids={p.sources || p.source} />
      <Notes id={p.slug} />
      <div className="row end">
        <Complete slug={p.slug} />
        <See to={next?.slug || p.section}>{next ? '下一篇 · ' + next.title : '回到目錄'}</See>
      </div>
    </div>
  )
}
function Personal({ name }) {
  const { state, open } = useApp(),
    keys =
      name === 'saved'
        ? state.saved
        : name === 'notes'
          ? Object.keys(state.notes).filter((k) => state.notes[k].trim())
          : state.recent
  return (
    <>
      <Heading
        title={pages.get(name).title}
        tag="MY LIBRARY"
        desc="學習資料保存在這個瀏覽器。換裝置或清除資料前，記得先匯出備份。"
        actions={
          <button className="btn" onClick={() => open('storage')}>
            <Database />
            本機資料
          </button>
        }
      />
      {name === 'progress' && (
        <>
          <div className="grid two">
            {[
              ['逐章精讀', units, 'classics'],
              ['主題導讀', readings, 'classics'],
              ['交易基礎', basics, 'basics'],
              ['全球市場', markets, 'markets'],
              ['交易心理學', psyche, 'mind'],
              ['互動實驗室', labs, 'labs'],
            ].map(([label, items, id]) => (
              <Go cls="panel meter" to={id} key={id}>
                <Progress label={label} items={items} />
              </Go>
            ))}
          </div>
          <Label>各書精讀進度</Label>
          <div className="grid two">
            {classics.map((b) => (
              <Go key={b.id} cls="panel meter" to={'book/' + b.id}>
                <Progress label={b.title} items={b.chapters} />
              </Go>
            ))}
          </div>
          <Label>最近瀏覽</Label>
        </>
      )}
      {keys.length ? (
        <div className="panel list">
          {keys.map((k) => (
            <Row key={k} slug={k} tip={name === 'notes' ? state.notes[k] : null} />
          ))}
        </div>
      ) : (
        <div className="panel empty">
          <BookOpen />
          <p>
            {name === 'notes'
              ? '展開文章下方的「閱讀筆記」寫下想法，這裡就能找到。'
              : name === 'saved'
                ? '點選書本或文章上的書籤，即可加入收藏。'
                : '從你最感興趣的書開始。'}
          </p>
          <See to="classics">逛逛經典書架</See>
        </div>
      )}
    </>
  )
}
function Progress({ items, label }) {
  const { state } = useApp(),
    count = items.filter((v) => state.done.includes(v.slug)).length
  return (
    <>
      <div className="row">
        <span>{label}</span>
        <b>
          {count} / {items.length}
        </b>
      </div>
      <div className="track">
        <i style={{ width: (count * 100) / items.length + '%' }} />
      </div>
    </>
  )
}
function Backup() {
  const { state, update, storage } = useApp(),
    [msg, say] = useState('')
  function save() {
    const a = document.createElement('a'),
      url = URL.createObjectURL(
        new Blob([JSON.stringify({ app: 'JT Trading Lab', v: 1, state }, null, 2)], {
          type: 'application/json',
        }),
      )
    a.href = url
    a.download = 'jt-lab-' + new Date().toISOString().slice(0, 10) + '.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 5000)
  }
  async function merge(e) {
    const f = e.target.files[0]
    if (!f) return
    try {
      const data = JSON.parse(await f.text())
      if (data.app !== 'JT Trading Lab' || data.v !== 1) throw Error('invalid')
      const incoming = validate(data.state),
        notes = { ...incoming.notes, ...state.notes }
      for (let [k, text] of Object.entries(incoming.notes))
        if (state.notes[k] && !state.notes[k].includes(text)) notes[k] = state.notes[k] + '\n\n' + text
      const join = (k) => [...new Set([...state[k], ...incoming[k]])]
      update({ saved: join('saved'), done: join('done'), notes, recent: join('recent').slice(0, 15) })
      say('已合併匯入的進度、收藏和筆記。')
    } catch {
      say('無法讀取，請選取本站匯出的 JSON 檔。')
    }
    e.target.value = ''
  }
  return (
    <>
      <h2>本機資料</h2>
      <p>
        {storage
          ? '資料只儲存在目前的瀏覽器，清除網站資料會一併移除。'
          : '瀏覽器封鎖了儲存空間，資料只會保留到本頁關閉。'}
        匯入會合併現有資料。備份包含筆記內容，請妥善保存。
      </p>
      <small>
        已完成 {state.done.length} 項 · 收藏 {state.saved.length} 筆 · 筆記 {Object.keys(state.notes).length}{' '}
        則
      </small>
      <div className="actions spaced">
        <button className="btn primary" onClick={save}>
          <Download />
          匯出備份
        </button>
        <label className="btn file">
          <Upload />
          匯入備份
          <input type="file" accept=".json" onChange={merge} />
        </label>
      </div>
      <p role="status">{msg}</p>
    </>
  )
}
function Finder() {
  const [q, set] = useState(''),
    { state } = useApp()
  const matches = q.trim()
    ? narrow(entries, q)
    : [
        ...state.recent.slice(0, 3).map((s) => pages.get(s)),
        ...['classics', 'compare', 'people', 'terms', 'lab/replay', 'lab/fees'].map((s) => pages.get(s)),
      ]
  return (
    <>
      <h2>搜尋研究室</h2>
      <Field q={q} set={set} placeholder="書名、章節、案例、詞條…" focus />
      <small>{q.trim() ? matches.length + ' 筆結果' : '最近瀏覽與推薦'}</small>
      <div className="list">
        {matches.map((p, i) => (
          <Row key={i} slug={p.slug} tip={p.ref ? book(p.id).title + ' · ' + p.ref : p.en || p.author} />
        ))}
      </div>
    </>
  )
}
function Modal({ id }) {
  const { open } = useApp(),
    dialog = useRef()
  useEffect(() => {
    let d = dialog.current
    d.showModal()
    d.querySelector('input:not([type=file])')?.focus()
    return () => d.close()
  }, [])
  return (
    <dialog
      aria-label={id === 'search' ? '搜尋研究室' : id === 'storage' ? '本機資料' : pages.get(id).title}
      ref={dialog}
      onCancel={() => open('')}
      onClick={(e) => {
        if (e.target === dialog.current || e.target.closest('a[href^="#"]')) open('')
      }}
    >
      <div className="modal">
        <button className="icon close" aria-label="關閉" onClick={() => open('')}>
          <X />
        </button>
        {id === 'search' ? <Finder /> : id === 'storage' ? <Backup /> : <Definition p={pages.get(id)} />}
      </div>
    </dialog>
  )
}
function Body({ p }) {
  switch (p.slug.split('/')[0]) {
    case 'home':
      return <Home />
    case 'classics':
      return <Classics />
    case 'book':
      return <BookPage p={p} />
    case 'chapter':
      return <Chapter p={p} />
    case 'read':
      return <Reading p={p} />
    case 'terms':
    case 'people':
      return <Dictionary persons={p.slug === 'people'} />
    case 'term':
    case 'person':
      return (
        <div className="article">
          <Definition p={p} />
        </div>
      )
    case 'compare':
      return (
        <>
          <Heading
            title="跨書對讀"
            tag="SIDE BY SIDE"
            desc="從同一個問題看兩本書，再用一次實驗檢查讀到的觀點。"
          />
          <div className="grid two">
            {compare.map((t) => (
              <Pair pair={t} key={t[0]} />
            ))}
          </div>
        </>
      )
    case 'saved':
    case 'notes':
    case 'progress':
      return <Personal name={p.slug} />
    case 'library':
      return <LibraryPage />
    default:
      return p.type === '索引' ? <Collection name={p.slug} /> : <Lesson p={p} />
  }
}
function readRoute() {
  return location.hash.slice(1) || 'home'
}
function App() {
  const [route, go] = useState(readRoute),
    [state, change] = useState(load),
    [modal, open] = useState(''),
    [menu, show] = useState(false),
    [storage, available] = useState(true)
  const [light, theme] = useState(() => {
    try {
      return localStorage.getItem('jtLabMode') === 'light'
    } catch {
      return false
    }
  })
  const p = pages.get(route) || pages.get('home'),
    section = pages.get(p.section)
  function update(patch) {
    const next = { ...state, ...patch }
    change(next)
    try {
      localStorage.setItem(libraryKey, JSON.stringify(next))
      available(true)
    } catch {
      available(false)
    }
  }
  function toggle(k, id) {
    update({ [k]: state[k].includes(id) ? state[k].filter((v) => v !== id) : [id, ...state[k]] })
  }
  useEffect(() => {
    function onHash() {
      go(readRoute())
      open('')
      show(false)
      scrollTo(0, 0)
    }
    function keys(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        open('search')
        show(false)
      } else if (e.key === 'Escape') {
        show(false)
        open('')
      }
    }
    function onData(e) {
      if (e.key === libraryKey) change(load())
    }
    window.addEventListener('hashchange', onHash)
    window.addEventListener('keydown', keys)
    window.addEventListener('storage', onData)
    return () => {
      window.removeEventListener('hashchange', onHash)
      window.removeEventListener('keydown', keys)
      window.removeEventListener('storage', onData)
    }
  }, [])
  useEffect(() => {
    document.title = p.title + '｜JT Trading Lab'
    if (valid(p.slug)) update({ recent: [p.slug, ...state.recent.filter((s) => s !== p.slug)].slice(0, 15) })
  }, [p.slug])
  useEffect(() => {
    document.body.classList.toggle('light', light)
    try {
      localStorage.setItem('jtLabMode', light ? 'light' : 'dark')
    } catch {
      available(false)
    }
  }, [light])
  const links = (list) =>
    list.map(([id, title, I]) => (
      <Go
        key={id}
        to={id}
        cls={'navItem ' + (p.section === id ? 'active' : '')}
        aria-current={p.section === id ? 'page' : undefined}
      >
        <I />
        {title}
        {id === 'saved' && state.saved.length > 0 && <small>{state.saved.length}</small>}
      </Go>
    ))
  return (
    <AppContext.Provider value={{ state, update, toggle, open, storage }}>
      {menu && <button className="overlay" onClick={() => show(false)} aria-label="收起導覽" />}
      <nav
        aria-label="主選單"
        className={menu ? 'show' : ''}
        onClick={(e) => {
          if (e.target.closest('a')) show(false)
        }}
      >
        <div className="row">
          <Go to="home" cls="brand">
            <img src="./mark.svg" alt="" />
            JT Trading Lab
          </Go>
          <button className="icon mobile" onClick={() => show(false)} aria-label="關閉選單">
            <X />
          </button>
        </div>
        <div className="navLabel">探索研究室</div>
        {links(nav)}
        <div className="navLabel border">我的學習</div>
        {links(extras)}
        <div className="navEnd">
          <Go to="progress" cls="meter">
            <Progress items={units} label="精讀進度" />
          </Go>
          <button
            className="navItem"
            onClick={() => {
              show(false)
              open('storage')
            }}
          >
            <Database />
            本機資料
            <ChevronRight />
          </button>
        </div>
      </nav>
      <main>
        <header>
          <div className="row top">
            <div className="crumb">
              <button className="icon mobile" onClick={() => show(true)} aria-label="開啟選單">
                <Menu />
              </button>
              <Go to="home" cls="mobile brand">
                JT Trading Lab
              </Go>
              <Go cls="desk" to={section.slug}>
                {section.title}
              </Go>
              {section !== p && (
                <>
                  <ChevronRight className="desk" />
                  {p.ref && (
                    <>
                      <Go cls="desk" to={'book/' + p.id}>
                        {book(p.id).title}
                      </Go>
                      <ChevronRight className="desk" />
                    </>
                  )}
                  <span className="desk">{p.title}</span>
                </>
              )}
            </div>
            <div className="actions tools">
              <button className="search" onClick={() => open('search')} aria-label="搜尋">
                <Search />
                <span>搜尋書籍、詞條與實驗</span>
                <kbd>⌘ K</kbd>
              </button>
              <button
                className="icon"
                aria-label={light ? '切換深色' : '切換淺色'}
                onClick={() => theme(!light)}
              >
                {light ? <Moon /> : <Sun />}
              </button>
            </div>
          </div>
        </header>
        <div className="content">
          {!storage && (
            <button className="btn" onClick={() => open('storage')}>
              無法儲存，請匯出備份
            </button>
          )}
          {p !== section && (
            <Go cls="back" to={p.ref ? 'book/' + p.id : section.slug}>
              <ChevronLeft />
              {p.ref ? book(p.id).title : section.title}
            </Go>
          )}
          <div data-route={p.slug}>
            <Body p={p} key={p.slug} />
          </div>
          <footer>
            <div className="actions">
              <Go to="terms">雙語詞典</Go>
              <Go to="people">人物索引</Go>
              <Go to="compare">跨書對讀</Go>
            </div>
            <small>
              JT Trading
              Lab　·　本站提供原創導讀與教學模擬，僅供學習。試算未涵蓋所有費稅及市場風險，不構成投資建議。
            </small>
          </footer>
        </div>
      </main>
      {modal && <Modal key={modal} id={modal} />}
    </AppContext.Provider>
  )
}
createRoot(document.getElementById('root')).render(<App />)
