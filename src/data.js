import { unitsFor } from './chapters'
import books from './books.json'
import commentary from './answers.txt?raw'
import prefaces from './prefaces.txt?raw'
import chapters from './reading.txt?raw'
import topics from './markets.txt?raw'
import lessons from './knowledge.txt?raw'
import cases from './mind.txt?raw'
import pictures from './pictures.json'
import refs from './sources.json'
export { books, pictures, refs }
const split = (raw) =>
  raw
    .trim()
    .split('\n')
    .map((line) => line.split('|'))
const words = (value) => value.split(' ')
export const book = (id) => books.find((b) => b.id === String(id))
const reasons = split(commentary)
const intros = split(prefaces)
export const readings = split(chapters).map(
  ([id, ref, title, body, example, question, right, wrong, lab], i) => ({
    id,
    ref,
    title,
    body,
    example,
    question,
    right,
    wrong,
    lab,
    explain: reasons[i][1],
    slug: 'read/' + id + '/' + ((i % 4) + 1),
  }),
)
const catalog = [
  [
    48,
    'A Random Walk Down Wall Street',
    '市場與價格',
    '股價裡已經反映了多少消息？從歷史泡沫、隨機漫步到基金成本，跟著墨基爾檢查市場預測的限制。',
    'etf',
    'passive fund',
  ],
  [
    74,
    'Security Analysis',
    '價值與財報',
    '從債權人的保障到股東的剩餘價值，逐步拆解企業帳面上的數字。',
    'tw',
    'coupon bond',
  ],
  [
    38,
    'The Four Pillars of Investing',
    '資產配置',
    '將投資理論、歷史、心理與金融產業放在一起，重新理解風險。',
    'etf',
    'allocation fund',
  ],
  [
    37,
    'The Most Important Thing',
    '風險與判斷',
    '當所有人都知道一家公司很好，價格裡還剩多少意外？從市場預期讀到風險與運氣。',
    'us',
    'allocation margin',
  ],
  [
    69,
    'The Psychology of Money',
    '金錢心理',
    '從不同世代的日常選擇，看懂時間、運氣和人們面對損失時的反應。',
    'etf',
    'mind bias',
  ],
  [
    67,
    'Reminiscences of a Stock Operator',
    '市場紀實',
    '跟著勒菲弗筆下的交易者，觀察報價、實際成交與人的自信如何互相影響。',
    'us',
    'order short',
  ],
  [
    83,
    'Market Wizards',
    '人物訪談',
    '一群在不同市場工作的交易者，對相同的風險問題給了什麼答案？',
    'future',
    'fx tx day',
  ],
  [
    54,
    'Poor Charlie’s Almanack',
    '決策心理',
    '從蒙格的講稿學習反向思考，練習找出讓一個好故事站不住腳的證據。',
    'us',
    'mind',
  ],
  [
    15,
    'Principles for Navigating Big Debt Crises',
    '金融史',
    '比較通縮、通膨與貨幣危機，追蹤債務如何在家庭、銀行與國家間傳遞。',
    'bond',
    'bond swap',
  ],
  [
    10,
    'The Economist Guide to Commodities',
    '實物市場',
    '跟著一桶油、一盎司金與一批穀物，從供需和運輸讀到期貨的交割月份。',
    'energy',
    'farm curve metal gold',
  ],
  [
    76,
    'Financial Statements',
    '財務報表',
    '從一家公司賣出商品到真正收到現金，找出獲利、資產與現金流之間的落差。',
    'tw',
    'tw',
  ],
  [
    39,
    'Just Keep Buying',
    '長期投資',
    '收入何時到帳、何時需要用錢，都會改變同一段市場報酬帶來的結果。',
    'etf',
    'allocation passive',
  ],
]
export const classics = catalog.map(([id, en, kind, desc, market, sources]) => ({
  ...book(id),
  en,
  kind,
  desc,
  market,
  sources,
  preface: intros.find((r) => r[0] === String(id)).slice(1),
  chapters: unitsFor(id),
  guides: readings.filter((c) => c.id === String(id)),
}))
export const units = classics.flatMap((b) => b.chapters)
export const classic = (id) => classics.find((b) => b.id === String(id))
export const markets = split(topics).map(
  ([id, title, en, kind, body, trade, cost, risk, prompt, labs, items, sources]) => ({
    id,
    title,
    en,
    kind,
    body,
    trade,
    cost,
    risk,
    prompt,
    labs: words(labs),
    books: words(items),
    sources,
    slug: 'market/' + id,
  }),
)
export const basics = split(lessons).map(([title, topic, body, example, lab, sources, item], i) => ({
  title,
  topic,
  body,
  example,
  lab,
  sources,
  item,
  slug: 'basic/' + (i + 1),
}))
export const psyche = split(cases).map(
  ([title, en, item, caseText, a, b, c, answer, body, example, sources], i) => ({
    title,
    en,
    item,
    caseText,
    choices: [a, b, c],
    answer: +answer,
    body,
    example,
    sources,
    slug: 'mind/' + (i + 1),
  }),
)
export const compare = [
  [
    '價格裡有多少資訊？',
    '74',
    '48',
    '葛拉漢與陶德問財報能否支持眼前的價格；墨基爾再追問，公開資訊帶來的判斷能否長期勝過低成本基準。先讀一家公司，再看包含它的整個市場。',
    'value',
  ],
  [
    '如何判斷一筆決策的品質？',
    '37',
    '69',
    '馬克斯重視價格已經隱含的預期，豪瑟把注意力拉回做決定者的個人經歷。同一筆獲利既可能來自辨識價差，也可能只是撐過了一次意外。',
    'mind',
  ],
  [
    '在市場中活得久，靠什麼？',
    '67',
    '83',
    '小說能沿著同一位主角看見性格的反覆，訪談則讓多位交易者互相對照。把兩者放在一起讀，先比較他們遇到的市場限制，再判斷經驗能否移用。',
    'order',
  ],
  [
    '同一筆錢，何時會被用到？',
    '38',
    '39',
    '伯恩斯坦談組合如何分攤衝擊，馬朱利把資金流入的時點放進來。即使資產權重一樣，提領、儲蓄和一次持有也可能走向不同的結果。',
    'saving',
  ],
  [
    '資產價格的背後缺什麼？',
    '15',
    '10',
    '債務危機裡缺的常是及時可用的現金，原物料市場可能缺的是眼前能交貨的實物。用到期日和運輸時點比較兩種短缺的價格效應。',
    'curve',
  ],
  [
    '報表裡看不到什麼？',
    '76',
    '54',
    '劉順仁用報表追查經營成果，蒙格從人的誘因檢查判斷。面對營收暴增的公司，同時追查應收款和獎金制度，能提出更有針對性的問題。',
    'cash',
  ],
]
export const people = [
  [
    'Benjamin Graham',
    '班傑明・葛拉漢',
    '與大衛・陶德合著《證券分析》，重視資產、獲利能力與價格之間的安全空間。',
    74,
  ],
  [
    'Howard Marks (investor)',
    '霍華・馬克斯',
    '橡樹資本共同創辦人，以投資備忘錄討論風險、群體情緒和信用週期。',
    37,
  ],
  [
    'Charlie Munger',
    '查理・蒙格',
    '長期擔任波克夏副董事長，講稿中經常以心理學與經濟學交叉檢驗商業問題。',
    54,
  ],
  [
    'Jesse Livermore',
    '傑西・李佛摩',
    '美國投機者，常被視為勒菲弗小說主角的主要原型。敘事人物與真實人物有別。',
    67,
  ],
  [
    'Paul Tudor Jones',
    '保羅・都鐸・瓊斯',
    '《金融怪傑》第一部第 6 章的受訪者，訪談涉及期貨市場與控制虧損。',
    83,
  ],
  ['Ray Dalio', '瑞・達利歐', '橋水創辦人，《債務危機》以跨國案例分析借款、資產價格與政策回應。', 15],
  ['Daniel Kahneman', '丹尼爾・康納曼', '心理學家，與特沃斯基研究不確定情境下的決策，提出展望理論。', 241],
  ['Richard Thaler', '理查・塞勒', '行為經濟學者，研究心理帳戶、自我控制及決策環境。', 85],
  ['Philip E. Tetlock', '菲利普・泰特洛克', '政治心理學者，以可核對的機率預測研究人們如何更新判斷。', 249],
  ['John C. Bogle', '約翰・柏格', '先鋒集團創辦人，推動低成本指數基金普及。延伸閱讀可從基金成本開始。', 48],
  [
    'Eugene Fama',
    '尤金・法馬',
    '金融經濟學者，研究市場效率與證券報酬。可和墨基爾討論隨機漫步的章節對讀。',
    48,
  ],
  ['William F. Sharpe', '威廉・夏普', '金融經濟學者，研究資產定價與風險調整後的績效，夏普比率以他命名。', 38],
  [
    'George Soros',
    '喬治・索羅斯',
    '以跨市場投資與反身性觀點聞名，關注參與者的信念和市場變化如何相互影響。',
    43,
  ],
  [
    'Burton G. Malkiel',
    '柏頓・墨基爾',
    '普林斯頓大學經濟學者，《漫步華爾街》作者。透過市場歷史與基金績效，檢驗公開資訊能否持續轉成扣除成本後的優勢。',
    48,
  ],
  [
    'David Dodd',
    '大衛・陶德',
    '與葛拉漢合著《證券分析》。書中把不同證券持有人的權利分開處理，讀者可以從債權人的角度重讀同一家公司。',
    74,
  ],
  [
    'William J. Bernstein',
    '威廉・伯恩斯坦',
    '《投資金律》作者。他以理論、金融史、心理和金融產業四個角度，討論投資人如何面對長期的不確定性。',
    38,
  ],
  [
    'Morgan Housel',
    '摩根・豪瑟',
    '《致富心態》《一如既往》作者。從生活故事切入，探討金錢觀、耐心和運氣如何影響選擇。',
    69,
  ],
  [
    'Edwin Lefèvre',
    '埃德溫・勒菲弗',
    '《股票作手回憶錄》作者。以小說敘事重現紙帶報價時代的交易現場，主角的經歷常被拿來與李佛摩對讀。',
    67,
  ],
  [
    'Jack D. Schwager',
    '傑克・史瓦格',
    '《金融怪傑》系列作者。以訪談呈現不同市場參與者如何看待虧損、時間尺度與決策。',
    83,
  ],
  [
    'Caroline Bain',
    '卡洛琳・拜恩',
    '《一口氣搞懂原物料商品》作者。從生產、消費、庫存與貿易的角度解釋原物料價格。',
    10,
  ],
  [
    'Shuen-Zen Liu',
    '劉順仁',
    '會計學者，《財報就像一本故事書》作者。將報表科目放回企業經營現場，追問管理決策如何影響獲利品質。',
    76,
  ],
  [
    'Nick Maggiulli',
    '尼克・馬朱利',
    '《持續買進》作者。透過數據比較儲蓄、資金投入時間與報酬順序對長期累積的影響。',
    39,
  ],
]
export const terms =
  split(`內在價值|Intrinsic value|在特定資產、現金流與風險假設下推估的經濟價值，通常需要同時呈現估計範圍。
安全邊際|Margin of safety|估計價值高過買價的緩衝。價值若高估，實際緩衝也會縮小。
每股盈餘|Earnings per share, EPS|歸屬普通股股東的盈餘除以加權平均流通普通股股數。
本益比|Price-to-earnings ratio, P/E|每股市價除以每股盈餘。先核對盈餘期間和是否有一次性項目。
股價淨值比|Price-to-book ratio|每股市價相對於每股帳面淨值的倍數。
折現率|Discount rate|把未來現金流折算成今天價值時使用的報酬率。
應收帳款|Accounts receivable|公司已向客戶提供商品或服務、尚待收回的款項。
現金流|Cash flow|期間內收到與付出的現金，可區分為營業、投資和籌資活動。
股東權益報酬率|Return on equity, ROE|股東應占淨利相對平均股東權益的比率，會受負債結構影響。
毛利率|Gross margin|營收減銷貨成本後，再除以營收的比率。
負債|Liabilities|企業因過去事項而負有的現時義務。
折舊|Depreciation|將資產的可折舊金額，依使用年限有系統地分攤為費用。
利息保障倍數|Interest coverage|衡量營運收益對付息支出的覆蓋程度，常以息稅前利益除以利息費用。
初級市場|Primary market|發行人向投資人募集資金並發行新證券的市場。
次級市場|Secondary market|投資人彼此轉手已發行證券的市場。
流動性|Liquidity|在合理時間內以接近市價的價格完成交易的能力。
委託簿|Order book|依價格排列仍在等待成交的買賣委託與數量。
造市商|Market maker|向市場提供買賣報價並按條件承接交易的參與者。
買賣價差|Bid–ask spread|最低賣價與最高買價之差，也是立即進出可能面對的成本。
市價單|Market order|按當下可成交價格執行，實際成交價格取決於可用數量。
限價單|Limit order|買進不超過指定價格，或賣出不低於指定價格的委託。
停損|Stop loss|價格到達某條件時嘗試減少或結束部位，實際成交價可能偏離設定。
滑價|Slippage|預期成交價格與實際成交價格之間的差異。
做多|Long position|通常在標的價格上升時受益的部位。
放空|Short selling|賣出借入的證券，日後買回及歸還的交易。
交割|Settlement|依交易約定交付資金、證券或差額的程序。
基準貨幣|Base currency|貨幣對左側的幣別，一單位的價格以右側貨幣表示。
報價貨幣|Quote currency|貨幣對右側的幣別，用來衡量左側一單位貨幣的價值。
點差|Spread|在外匯報價中通常指同時刻買入價與賣出價的距離。
槓桿|Leverage|利用借款或合約使價格曝險大於自有資金，同時放大損益。
曝險|Exposure|資產價值對某項市場風險變動的敏感程度或涉及金額。
保證金|Margin|履約擔保或融資時要求保留的資產。制度隨商品而異。
契約乘數|Contract multiplier|把價格變動換算成每口合約損益的倍率。
期貨|Futures|交易所訂定標準規格、在未來約定時間結算或交割的合約。
基差|Basis|本網站採現貨價減期貨價的定義，實務引用時需核對市場符號慣例。
換月|Roll|結束接近到期的合約，改持較遠月份的合約。
選擇權|Option|買方支付權利金取得按約行使的權利，賣方承擔相應義務。
履約價|Strike price|合約指定的行使價格，也是到期價差的計算基準。
權利金|Premium|選擇權買方為取得權利而付給賣方的價格。
買權|Call option|賦予買方依約買入標的或取得相應結算差額的權利。
賣權|Put option|賦予買方依約賣出標的或取得相應結算差額的權利。
時間價值|Time value|選擇權價格超出當下內含價值的部分，通常會隨到期接近而改變。
隱含波動率|Implied volatility|把市場價格代回選擇權定價模型後反推出的波動率參數。
資金費率|Funding rate|部分衍生契約讓多空方定期互付費用時採用的比率。
債券|Bond|投資人依約可取得本息的債務證券，須考慮發行人信用。
殖利率|Yield|依價格與現金流換算的收益率。到期殖利率用全部約定本息折現求得。
存續期間|Duration|與債券現金流時間分布相關的量度，修正存續期間可近似小幅利率變動的價格影響。
再融資|Refinancing|借入新資金或改簽契約以替換既有債務。
ETF|Exchange-traded fund|可在交易所買賣的基金。需核對標的、複製方式與費用。
折溢價|Premium / discount|交易價格相對淨值的百分比差距，高於淨值為溢價，低於淨值為折價。
複利|Compounding|每期收益加入本金，之後的報酬會在變動後的基礎上繼續累積。
資產配置|Asset allocation|把總資產按一定比例分配至不同資產類別。
相關性|Correlation|兩個變數共同變動的程度，線性相關係數落在負一到正一之間。
波動率|Volatility|通常以一段時間報酬率的標準差衡量價格起伏。
報酬率|Rate of return|一段期間價值變動與收入相對期初投入的比例。
回撤|Drawdown|資產從先前高點回落的比例，能呈現持有過程中的下跌幅度。
勝率|Win rate|獲利筆數占全部觀測筆數的比例，需一起考慮金額和成本。
期望值|Expected value|把每種可能結果乘上其機率後加總，描述分布的平均。
夏普比率|Sharpe ratio|同期間平均超額報酬除以超額報酬的標準差。
K 棒|Candlestick|用一根圖形呈現一段時間的開盤、最高、最低和收盤價。
隨機漫步|Random walk|一類後續增量難以由既有路徑預知的隨機模型，可用於比較圖形的偶然性。
心理帳戶|Mental accounting|依金錢來源或用途分開評價金錢，因而改變決策的傾向。
後見之明偏誤|Hindsight bias|結果揭曉後，高估自己事前可以預測到結果的程度。
風險|Risk|未來結果偏離預期、發生損失或無法達成目標的可能性。
授權權利金|Royalty|他人使用著作、專利、品牌等權利時，依授權約定支付給權利人的報酬。例如每售一本書，作者按約定比例分得收入。選擇權契約裡的權利金另有不同含義。
要求報酬率|Required rate of return|考量可替代的投資機會和風險後，投資人願意投入資金所要求的報酬。要求愈高，相同未來收款能支持的現價愈低。
本益比擴張|P/E expansion|市場願為每一元獲利付出更高價格。例如盈餘維持 5 元，本益比從 10 倍變為 15 倍，股價便從 50 元升至 75 元。
機會成本|Opportunity cost|選擇某項行動而放棄的最佳替代方案所能提供的價值。自用資金即使沒有銀行利息支出，也有其他用途。
折現|Discounting|用可比較的報酬要求，把未來金額換成今天的價值。假設一年要求 5%，明年的 105 元折回今天是 100 元。
貝他值|Beta|一項資產的報酬對市場報酬的線性敏感度。以歷史資料估計時，等於兩者共變異數除以市場報酬變異數，會隨期間與基準改變。
共變異數|Covariance|衡量兩個變數偏離各自平均時是否同方向變動。正值表示較常同向，負值表示較常反向。數值大小也會受衡量單位影響。
系統性風險|Systematic risk|利率、整體景氣等共同因素影響眾多資產而形成的市場風險，只靠增加同市場股票檔數難以消除。
資本資產定價模型|CAPM|以無風險利率加上資產貝他值乘市場風險溢酬，估計均衡下的預期報酬。模型對市場組合與投資人的行為有假設。
再平衡|Rebalancing|資產漲跌或現金進出後，透過新增投入、提款或交易，使各類資產比重回到設定範圍。
效率前緣|Efficient frontier|在一組假設下，對每個風險水準找出最高預期報酬的投資組合所形成的邊界。平均報酬、共變異數與限制改變，邊界也會移動。
回收率|Recovery rate|遭遇違約後仍能收回的金額占原債權的比率。若談礦石或廢料加工，則指可用成分中實際取回的比例，須先確認分母。
優先股|Preferred stock|通常在分派股息及清算上先於普通股、在債權之後的股權。是否累積欠付股息、能否轉換或被贖回，依條款而定。台灣也常稱特別股。
認股權證|Warrant|依約定價格和期限取得股份等權利的證券。公司自行發行、行使時增發新股的情況，會改變原有持股比例。
轉換價|Conversion price|可轉換證券依條款換成普通股時採用的每股價格。面額 1,000 元、轉換價 50 元，在沒有其他調整時可換 20 股。
償債基金|Sinking fund|發行人依契約定期提存資金、購回或分期償還部分債務，分散到期時的壓力。實際保障取決於執行方式。
營運資金|Working capital|分析短期周轉時，常用流動資產減流動負債衡量。若應收款難收或存貨難賣，正數也不保證有足夠現金。
流動資產|Current assets|預期在正常營業週期內實現、出售或消耗，或符合其他短期分類條件的資產，例如存貨、應收帳款及現金。
股東權益|Shareholders’ equity|資產扣除負債後剩餘、歸屬股東的帳面權益。盈虧、增減資、分配股利和其他綜合損益都可能改變它。
其他綜合損益|Other comprehensive income, OCI|依適用準則列入綜合損益、但不列入本期淨利的項目，例如特定資產的評價變動。日後能否轉列損益要看項目性質。
庫藏股|Treasury stock|公司買回後尚未註銷或再發行的自身股份，通常作為股東權益的減項。買回時公司也付出了現金。
營業現金流|Operating cash flow|日常營業實際產生或使用的現金。採間接法時，從淨利調整非現金項目、應收、存貨和應付等變動。
資產週轉率|Asset turnover|營收除以平均資產，衡量每一元資產在期間內支撐的銷售額。資本密集度不同的產業不宜直接比較。
權益乘數|Equity multiplier|平均總資產除以平均股東權益。使用一致期間和歸屬口徑時，可與淨利率、資產週轉率相乘，拆解權益報酬率。
信用循環|Credit cycle|信用供應、借款需求、抵押品價值與違約損失彼此影響，形成放寬和收緊交替的過程。週期沒有固定年限。
去槓桿|Deleveraging|減少債務相對於資產、所得或權益的比重。若出售造成資產價格跌得更快，即使還了本金，比率也可能上升。
證券化|Securitization|將一組貸款等資產產生的現金流，透過特定安排轉成投資人可以持有的證券。不同順位可能分攤不同程度的損失。
外匯存底|Foreign exchange reserves|貨幣當局可用於國際支付與外匯操作的對外儲備資產。估計可支撐期間時，還要檢查既有承諾和資產流動性。
買賣盤深度|Market depth|在當前報價及鄰近不同價格上可成交的數量。大額委託可能跨越多個價位，導致實際均價偏離第一檔報價。
二項式模型|Binomial model|把每一步的標的價格簡化為兩種可能狀態，再由到期給付逐步回推價值。可用股票與借貸組合示範如何複製選擇權。
損失趨避|Loss aversion|相對於某個參考點，同額損失造成的心理衝擊往往大於同額獲利帶來的滿足，因而改變人的決定。
人力資本|Human capital|個人的知識、技能和工作能力。在家庭財務分析中，常從未來能取得的勞動所得及其不確定性估計經濟價值。
再投資|Reinvestment|把收到的股息、利息或營業成果繼續投入。未來能取得的價格與利率，會改變最後的累積金額。
年化報酬率|Annualized return|把整段期間的累積報酬換成每年等速複利的比率。兩年合計增加 21%，年化為 10%，不代表兩年都剛好賺 10%。
轉換價值|Conversion value|按目前轉換條件可換得的股數乘以普通股現價。每張可換 20 股、每股報價 55 元時，轉換價值就是 1,100 元。`)
