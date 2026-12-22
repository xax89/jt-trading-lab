import React, { useState } from 'react'
import { RotateCcw, ArrowRight, Check, RefreshCw, ArrowUp, ArrowDown } from 'lucide-react'
import history from './hist.json'
import { psyche } from './data'
import { fmt } from './lab'
const colors = ['var(--accent)', 'var(--gold)', 'var(--purple)']
const many = (n, fn) => Array.from({ length: n }, (_, i) => fn(i))
function Stats({ rows }) {
  return (
    <div className="stats" aria-live="polite">
      {rows.map(([key, v]) => (
        <div key={key}>
          <small>{key}</small>
          <strong>{v}</strong>
        </div>
      ))}
    </div>
  )
}
function Plot({ lines, labels, start = 0, step = 1, ticks, axis = '', dot, unit = '', candles }) {
  const [pos, hover] = useState(null)
  const vals = candles ? candles.flatMap((r) => r.slice(1)) : lines.flat(),
    lo = Math.min(...vals),
    hi = Math.max(...vals),
    spread = hi - lo || 1
  const n = candles?.length || lines[0].length
  const x = (i) => 82 + (434 * (i + (candles ? 0.5 : 0))) / (candles ? n : n - 1)
  const y = (v) => 215 - ((v - lo) * 190) / spread
  const mark = Math.max(0, Math.min(n - 1, pos ?? dot ?? n - 1))
  const tick = (i) => (candles ? candles[i][0].slice(5) : (ticks?.[i] ?? fmt(start + step * i) + axis))
  const bw = Math.min(24, 280 / n)
  const indexes = [...new Set(many(Math.min(4, n), (i) => Math.round((i * (n - 1)) / (Math.min(4, n) - 1))))]
  return (
    <div className="plot">
      <svg
        role="img"
        aria-label={candles ? '加權指數日 K 線' : labels.join('、') + '比較圖'}
        viewBox="0 0 564 270"
        onPointerMove={(e) => {
          let rect = e.currentTarget.getBoundingClientRect()
          let i = (((e.clientX - rect.left) / rect.width) * 564 - 82) / 434
          hover(candles ? Math.floor(i * n) : Math.round(i * (n - 1)))
        }}
        onPointerLeave={() => hover(null)}
      >
        {many(5, (i) => (
          <g key={i}>
            <path d={'M82 ' + (25 + 47.5 * i) + 'H516'} className="rule" />
            <text textAnchor="end" x={74} y={30 + 47.5 * i}>
              {fmt(lo + (spread * (4 - i)) / 4, spread > 25 ? 0 : 2)}
            </text>
          </g>
        ))}
        {lo < 0 && hi > 0 && <path d={'M82 ' + y(0) + 'H516'} stroke="currentColor" strokeDasharray="5 5" />}
        {indexes.map((i) => (
          <text x={x(i)} y={245} textAnchor="middle" key={i}>
            {tick(i)}
          </text>
        ))}
        <line
          x1={x(mark)}
          x2={x(mark)}
          y1={18}
          y2={215}
          stroke="currentColor"
          opacity=".4"
          strokeDasharray="3 4"
        />
        {candles
          ? candles.map(([, o, h, l, c], i) => (
              <g key={i} style={{ color: c >= o ? 'var(--coral)' : 'var(--accent)' }}>
                <line x1={x(i)} x2={x(i)} y1={y(l)} y2={y(h)} stroke="currentColor" strokeWidth="2" />
                <rect
                  x={x(i) - bw / 2}
                  y={y(Math.max(o, c))}
                  width={bw}
                  height={Math.max(2, Math.abs(y(c) - y(o)))}
                  fill="currentColor"
                />
              </g>
            ))
          : lines.map((s, j) => (
              <g key={j}>
                <polyline
                  fill="none"
                  stroke={colors[j]}
                  strokeLinejoin="round"
                  strokeWidth="3"
                  points={s.map((v, i) => x(i) + ',' + y(v)).join(' ')}
                />
                <circle
                  cx={x(mark)}
                  cy={y(s[mark])}
                  r={5}
                  fill={colors[j]}
                  stroke="var(--card)"
                  strokeWidth={2}
                />
              </g>
            ))}
      </svg>
      <div className="legend">
        <b>{tick(mark)}</b>
        {candles
          ? ['開', '高', '低', '收'].map((v, i) => (
              <span key={v}>
                {v} {fmt(candles[mark][i + 1])}
              </span>
            ))
          : labels.map((name, i) => (
              <span style={{ color: colors[i] }} key={name}>
                {name}　{fmt(lines[i][mark])} {unit}
              </span>
            ))}
      </div>
    </div>
  )
}
function Slider({ spec: [label, unit, min, max, , step = 1], value, change }) {
  return (
    <label className="slider">
      <span>
        {label}
        <b>
          {fmt(value, 4)} {unit}
        </b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => change(+e.target.value)}
        aria-label={label}
      />
    </label>
  )
}
function Reset({ click }) {
  return (
    <button className="link" onClick={click}>
      <RotateCcw />
      重新開始
    </button>
  )
}
function Calc({ model }) {
  const initial = model.inputs.map((a) => a[4]),
    [vals, set] = useState(initial),
    result = model.calc(vals)
  const max = Math.max(1, ...(result.bars || []).map((a) => Math.abs(a[1])))
  return (
    <>
      <div className="controls">
        {model.inputs.map((spec, i) => (
          <Slider
            key={spec[0]}
            spec={spec}
            value={vals[i]}
            change={(v) => set(vals.map((x, j) => (i === j ? v : x)))}
          />
        ))}
      </div>
      <Stats rows={result.results} />
      {result.lines ? (
        <Plot {...result} />
      ) : (
        <div className="bars">
          {result.bars.map(([label, v]) => (
            <div key={label}>
              <small>{label}</small>
              <span>
                <i
                  style={{
                    width: (Math.abs(v) * 100) / max + '%',
                    background: v < 0 ? 'var(--coral)' : 'var(--accent)',
                  }}
                />
              </span>
              <b>{fmt(v)}</b>
            </div>
          ))}
        </div>
      )}
      <p>{result.note}</p>
      <Reset click={() => set(initial)} />
    </>
  )
}
function Replay() {
  const [period, switchMonth] = useState('20240801'),
    [answers, update] = useState([])
  const rows = history[period],
    index = 4 + answers.length,
    current = rows[index],
    prior = rows[index - 1],
    end = index === rows.length - 1
  const guesses = answers.filter((a) => a !== 0).length,
    correct = answers.filter((v, i) => v !== 0 && Math.sign(rows[i + 5][4] - rows[i + 4][4]) === v).length
  return (
    <>
      <div className="row">
        <select
          aria-label="回放日期"
          value={period}
          onChange={(e) => {
            update([])
            switchMonth(e.target.value)
          }}
        >
          {Object.keys(history).map((k) => (
            <option value={k} key={k}>
              台股加權指數 · {k.slice(0, 4)} 年 {k.slice(4, 6)} 月
            </option>
          ))}
        </select>
        <Reset click={() => update([])} />
      </div>
      <Stats
        rows={[
          ['交易日 ' + (index + 1) + ' / ' + rows.length, current[0]],
          ['收盤點數', fmt(current[4])],
          ['較前一日', fmt(100 * (current[4] / prior[4] - 1)) + '%'],
        ]}
      />
      <Plot candles={rows.slice(0, index + 1)} />
      <small>臺灣證券交易所歷史日線 · 紅棒收高於開盤，綠棒收低於開盤。移到圖上可查看四價。</small>
      <p role="status">
        {answers.length > 0 && answers.at(-1) !== 0
          ? answers.at(-1) === Math.sign(current[4] - prior[4])
            ? '這次判斷正確。'
            : '這次預測與結果不同。'
          : ''}
        已預測 {guesses} 次，答對 {correct} 次。
      </p>
      {end ? (
        <p>這個月已回放完畢。想一想，哪些理由在看到結果前就能提出？單月的猜中次數無法推論長期表現。</p>
      ) : (
        <>
          <h3>下一個交易日收盤會比今天高或低？</h3>
          <div className="actions">
            {[
              [1, '較高', ArrowUp],
              [-1, '較低', ArrowDown],
              [0, '只看下一天', ArrowRight],
            ].map(([id, name, I]) => (
              <button key={name} className="btn" onClick={() => update([...answers, id])}>
                <I />
                {name}
              </button>
            ))}
          </div>
        </>
      )}
    </>
  )
}
function Depth() {
  const [q, qty] = useState(80),
    [limit, set] = useState(0)
  let rest = q,
    total = 0
  const fills = [
    [100, 20],
    [101, 80],
    [102, 100],
  ].map(([p, n]) => {
    let amount = !limit || p <= limit ? Math.min(n, rest) : 0
    total += p * amount
    rest -= amount
    return [p, n, amount]
  })
  const avg = total / (q - rest)
  return (
    <>
      <div className="actions">
        {[0, 100, 101, 102].map((p) => (
          <button key={p} className={'chip ' + (p === limit ? 'active' : '')} onClick={() => set(p)}>
            {p ? '限價 ' + p : '市價買進'}
          </button>
        ))}
      </div>
      <Slider spec={['買進數量', '股', 1, 250]} value={q} change={qty} />
      <table>
        <thead>
          <tr>
            <th>賣價</th>
            <th>可賣股數</th>
            <th>成交股數</th>
            <th>剩餘賣單</th>
          </tr>
        </thead>
        <tbody>
          {fills.map(([p, n, v]) => (
            <tr key={p}>
              <td>{p} 元</td>
              <td>{n}</td>
              <td className="mint">{v}</td>
              <td>{n - v}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Stats
        rows={[
          ['成交均價', fmt(avg, 3) + ' 元'],
          ['比最佳賣價多付', fmt(total - 100 * (q - rest)) + ' 元'],
          ['未成交', rest + ' 股'],
        ]}
      />
      <p>
        只撮合畫面中的三檔賣單，從最低賣價開始，成交均價為成交金額除以成交股數。超過限價或超出深度就停止。這是靜態示意，未模擬撤單、交易所保護機制和手續費。
      </p>
    </>
  )
}
function Paths({ walk }) {
  const [seed, change] = useState(17),
    [target, set] = useState(105)
  let x = seed
  const lines = walk
    ? many(3, () => {
        let price = 100
        return many(101, (i) => {
          x = (x * 16807) % 2147483647
          return i ? (price += x > 1073741823 ? 1 : -1) : price
        })
      })
    : [
        [100, 110, 90, target],
        [100, 90, 110, target],
      ]
  return (
    <>
      {walk ? (
        <button className="btn" onClick={() => change(1 + Math.floor(Math.random() * 100000))}>
          <RefreshCw />
          再擲三組硬幣
        </button>
      ) : (
        <Slider spec={['收盤價', '元', 90, 110]} value={target} change={set} />
      )}
      <Plot
        lines={lines}
        labels={walk ? ['甲', '乙', '丙'] : ['先高後低', '先低後高']}
        ticks={walk ? null : ['開盤', '途中一', '途中二', '收盤']}
        axis=" 步"
      />
      <p>
        {walk
          ? '三條路都從 100 出發，用偽隨機數模擬 100 次公平擲幣，正面加 1、反面減 1。即使漲跌機率相同，一小段路徑看起來也可能像強烈的趨勢。'
          : '兩條路都開在 100，最高 110，最低 90，收在 ' +
            target +
            '。假如你在 95 才買入，之後是否還能看到 110？只看一根 K 棒無法確定發生順序。'}
      </p>
    </>
  )
}
export function Quiz({ choices, answer, question, explain, done }) {
  const [pick, set] = useState(null)
  return (
    <div className="quiz">
      <h3>{question}</h3>
      {choices.map((c, i) => (
        <button
          key={i}
          className={'choice ' + (pick === i ? (i === answer ? 'correct' : 'incorrect') : '')}
          onClick={() => {
            set(i)
            if (i === answer) done?.()
          }}
        >
          <b>{String.fromCharCode(65 + i)}</b>
          {c}
          {pick === i && answer === i && <Check />}
        </button>
      ))}
      {pick != null && (
        <div className="feedback" role="status">
          <strong>{pick === answer ? '答對了' : '再想一想'}</strong>
          <p>{explain}</p>
        </div>
      )}
    </div>
  )
}
function Mind() {
  const [i, set] = useState(0)
  const m = psyche[i]
  return (
    <>
      <div className="row">
        <small>
          情境 {i + 1} / {psyche.length}
        </small>
        <button className="link" onClick={() => set((i + 1) % psyche.length)}>
          下一題
          <ArrowRight />
        </button>
      </div>
      <Quiz
        key={i}
        choices={m.choices}
        answer={m.answer}
        question={m.caseText}
        explain={
          <>
            {m.title} · {m.body}{' '}
            <a className="mint" href={'#' + m.slug}>
              閱讀解析
            </a>
          </>
        }
      />
    </>
  )
}
export default function Sim({ model }) {
  const Special = { replay: Replay, order: Depth, mind: Mind, walk: Paths, candle: Paths }[model.id]
  return (
    <div className="panel sim">
      {Special ? <Special walk={model.id === 'walk'} /> : <Calc model={model} />}
    </div>
  )
}
