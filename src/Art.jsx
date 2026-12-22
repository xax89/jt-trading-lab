import React from 'react'
import { classics } from './data'
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i))
const designs = [
  ['#0a4542', '#f9efd0', '#e4bc79', '漫步華爾街'],
  ['#722b32', '#ffedc5', '#e4b772', '證券分析'],
  ['#ebe1bd', '#213c40', '#9f6733', '投資金律'],
  ['#29415f', '#f8eadd', '#e9b277', '投資最重要的事'],
  ['#f2dfca', '#363725', '#b45130', '致富心態'],
  ['#164746', '#f4e0b6', '#ecae65', '股票作手|回憶錄'],
  ['#333642', '#f4e5bd', '#b2c6d0', '金融怪傑'],
  ['#c0683d', '#ffedc7', '#4a2424', '窮查理的|普通常識'],
  ['#202f41', '#f4efe3', '#f67c58', '債務危機'],
  ['#d6cca5', '#1f3c34', '#49715c', '一口氣搞懂|原物料商品'],
  ['#593058', '#fce5d4', '#e3af9c', '財報就像|一本故事書'],
  ['#324330', '#f9e8bd', '#c6cd76', '持續買進'],
]
function Engraving({ i, paper }) {
  const ray = (j, r, R, a = j * 2.5) => (
    <path key={j} d={'M100 ' + (201 - r) + ' V' + (201 - R)} transform={'rotate(' + a + ' 100 201)'} />
  )
  switch (i) {
    case 0:
      return (
        <>
          {repeat(81, (j) => ray(j, 38, Math.min(101, 78 + 10 * Math.cos(j)), (j - 40) * 2.1))}
          <circle cx="100" cy="201" r="35" />
          <circle cx="100" cy="201" r="31" />
          {repeat(13, (j) => {
            let x = 7 + j * 14,
              h = [46, 73, 91, 66, 48, 86, 120, 72, 99, 73, 49, 82, 59][j]
            return (
              <g key={j} transform={'translate(' + x + ' ' + (258 - h) + ')'}>
                <path fill={paper} d={'M0 ' + h + 'V0H3V-6H6V-12H10V-6H13V0H18V' + h + 'Z'} />
                <path d="M8 -12V-27M0 3H18M0 6H18" />
                {repeat(5, (k) => (
                  <path
                    key={k}
                    d={'M' + (k * 3 + 2) + ' 9v' + (h - 10)}
                    strokeDasharray={k > 2 ? '4 1' : undefined}
                  />
                ))}
              </g>
            )
          })}
          {repeat(14, (k) => (
            <path key={k} d={'M12 ' + (249 + k * 0.8) + 'Q103 ' + (208 + k * 4.7) + ' 190 ' + (245 + k)} />
          ))}
        </>
      )
    case 1:
      return (
        <>
          {repeat(14, (j) => (
            <circle key={j} cx="100" cy="196" r={49 + j * 1.38} opacity=".45" />
          ))}
          <g strokeWidth="1.8" fill={paper}>
            <path d="M53 252H147L132 244H68Z M75 244H125L107 231H93Z M96 231H104V158H96Z M25 157L100 146L175 157L100 153Z" />
            <circle cx="100" cy="151" r="6" />
            <path d="M100 141V133" />
            {[49, 151].map((v) => (
              <g key={v} transform={'translate(' + v + ' 155)'}>
                <path fill="none" d="M-31 54L0 0L31 54M0 0V54" />
                <path d="M-32 54H32Q0 94 -32 54Z M-29 59H29" />
              </g>
            ))}
          </g>
        </>
      )
    case 2:
      return (
        <>
          <path d="M21 162L100 119 179 162Z M34 158L100 125 166 158Z M21 168H179 M22 246H178 M17 251H183 M13 256H187" />
          {repeat(4, (j) => (
            <g key={j} transform={'translate(' + (28 + 39 * j) + ' 172)'}>
              <path d="M0 0H27V5H0Z M3 8H24L26 66H1Z M-1 65H28V70H-1Z" />
              {repeat(5, (k) => (
                <path key={k} d={'M' + (6 + 4 * k) + ' 10V63'} />
              ))}
            </g>
          ))}
          <circle cx="100" cy="146" r="7" />
          {i === 2 &&
            repeat(8, (k) => <path key={k} d={'M' + (35 + k * 18) + ' 242L' + (14 + k * 24) + ' 256'} />)}
        </>
      )
    case 3:
    case 8:
      return (
        <>
          {repeat(26, (j) => (
            <path
              key={j}
              d={
                'M10 ' +
                (229 + j) +
                ' L48 ' +
                (174 + j * 2.6) +
                'L73 ' +
                (194 + j * 2) +
                'L114 ' +
                (131 + j * 3.9) +
                'L155 ' +
                (200 + j * 1.9) +
                ' L166 ' +
                (192 + j * 1.9) +
                'L190 ' +
                (222 + j)
              }
            />
          ))}
          <circle cx="61" cy="152" r="18" fill="currentColor" />
        </>
      )
    case 4:
    case 7:
      return (
        <>
          {repeat(32, (j) => (
            <ellipse
              key={j}
              cx="100"
              cy="195"
              rx={62}
              ry={19 + j * 0.75}
              transform={'rotate(' + j * 5.6 + ' 100 195)'}
            />
          ))}
          <circle cx="100" cy="195" r="13" fill="currentColor" />
        </>
      )
    case 5:
    case 10:
      return (
        <>
          {repeat(18, (j) => (
            <path key={j} d={'M12 ' + (137 + 6.9 * j) + 'H188'} opacity=".35" />
          ))}
          {repeat(25, (j) => {
            let y = 95 - j * 2.5 + 16 * Math.sin(j * 0.62) + 10 * Math.cos(j * 2.5)
            return (
              <g key={j} transform={'translate(' + (16 + j * 7) + ' ' + (130 + y) + ')'}>
                <path d="M0 -18V18" />
                <rect x="-2" y="-9" width="4" height="18" fill={Math.sin(j) > 0 ? paper : 'currentColor'} />
              </g>
            )
          })}
        </>
      )
    default:
      return (
        <>
          {repeat(36, (j) => (
            <ellipse
              key={j}
              cx={100}
              cy={192}
              rx={66}
              ry={2 + j * 1.8}
              transform={'rotate(' + i * 14 + ' 100 192)'}
            />
          ))}
          <circle cx="100" cy="192" r="62" />
        </>
      )
  }
}
export function Cover({ b }) {
  const i = classics.findIndex((c) => c.id === b.id)
  const [paper, ink, foil, name] = designs[i],
    title = name.split('|')
  return (
    <div className="bookArt" style={{ background: paper }} aria-hidden="true">
      <svg viewBox="0 0 200 300" style={{ color: foil }}>
        <rect x="9" y="8" width="182" height="284" stroke={foil} fill="none" strokeWidth=".8" />
        <path d="M18 31H71 M129 31H182 M19 265H181" stroke={foil} strokeWidth=".7" />
        <text x="100" y="34" fill={foil} fontSize="10" letterSpacing="2">
          VOL. {String(i + 1).padStart(2, '0')}
        </text>
        {title.map((line, j) => (
          <text
            key={j}
            x="100"
            y={title.length > 1 ? 66 + 28 * j : 80}
            fontSize={Math.min(32, 161 / line.length)}
            fontWeight="700"
            letterSpacing="1"
            fill={ink}
          >
            {line}
          </text>
        ))}
        <text
          x="100"
          y={title.length > 1 ? 112 : 104}
          fontSize={Math.min(11, 306 / b.en.length)}
          fill={ink}
          textLength={b.en.length > 26 ? 166 : undefined}
          lengthAdjust="spacingAndGlyphs"
        >
          {b.en}
        </text>
        <g fill="none" stroke={foil} strokeWidth=".8">
          <Engraving i={i} paper={paper} />
        </g>
        <text x="100" y="282" fill={ink} fontSize={b.author.length > 20 ? 9 : 11} letterSpacing=".6">
          {b.author}
        </text>
      </svg>
    </div>
  )
}
export function Waves() {
  return (
    <svg className="waves" aria-hidden="true" viewBox="0 0 1050 370" preserveAspectRatio="none">
      {repeat(37, (j) => (
        <path
          key={j}
          d={
            'M130 ' +
            (380 + j * 4) +
            'C460 ' +
            (310 - j * 1.8) +
            ' 442 ' +
            (30 + j * 10) +
            ' 724 ' +
            (142 + j * 5) +
            'S1000 ' +
            (4 + j * 10) +
            ' 1120 ' +
            (24 + j * 4)
          }
          stroke="currentColor"
          strokeWidth=".7"
          fill="none"
          opacity={0.12 + j * 0.008}
        />
      ))}
    </svg>
  )
}
export function Preview({ id }) {
  const k = id === 'replay',
    mind = id === 'mind'
  return (
    <svg viewBox="0 0 260 70" aria-hidden="true" className="preview">
      {[10, 32, 54].map((v) => (
        <path key={v} d={'M0 ' + v + 'H260'} className="rule" strokeDasharray="3 4" />
      ))}
      {k ? (
        repeat(24, (j) => {
          let y = 40 - j + 8 * Math.sin(j * 0.6) + 8 * Math.cos(j * 2.4)
          return (
            <g
              key={j}
              transform={'translate(' + (6 + j * 10.6) + ' ' + y + ')'}
              style={{ color: Math.sin(j * 2.4) > -0.2 ? 'var(--accent)' : 'var(--coral)' }}
            >
              <path d="M0 -12V13" stroke="currentColor" />
              <rect x="-3" y="-7" width="6" height="14" fill="currentColor" />
            </g>
          )
        })
      ) : mind ? (
        repeat(46, (j) => (
          <path
            key={j}
            d={'M' + (j * 5.5 + 4) + ' 62v-' + (55 * Math.exp(-(((j - 23) / 10) ** 2)) + 3)}
            stroke="var(--purple)"
            strokeWidth="3"
          />
        ))
      ) : (
        <>
          <path d="M2 61Q172 60 258 4" stroke="var(--accent)" strokeWidth="2" fill="none" />
          <path d="M2 61Q172 60 258 39" stroke="var(--gold)" strokeWidth="2" fill="none" />
        </>
      )}
    </svg>
  )
}
