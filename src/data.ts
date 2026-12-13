export const languages = ['en', 'zh-tw'] as const;
export type Language = typeof languages[number];
export type Bilingual = readonly [string, string];
export const localize = (value: Bilingual, lang: Language) => value[lang === 'en' ? 0 : 1];
export const profile = {
  name: 'Yili',
  chineseName: '張壹理',
  title: ['AI Product Builder & Computer Science Student', 'AI 產品開發者與資訊工程學生'] as Bilingual,
  introduction: ['I build AI products around real workflows, with a focus on reliable software and practical tools people can use.', '我從實際使用流程出發，打造可靠、好用的 AI 產品與軟體工具。'] as Bilingual,
  school: ['National Taiwan Ocean University · Computer Science and Engineering', '國立臺灣海洋大學 · 資訊工程學系'] as Bilingual,
  github: 'https://github.com/Yili-code',
  email: 'yili.code@gmail.com',
};

type Project = {
  slug: string; name: string; category: 'Civic tech' | 'Automation' | 'Productivity'; status: 'Prototype' | 'Self-hosted' | 'Live demo';
  repo: string; image?: string; alt?: Bilingual; demo?: string; tags: string[];
  summary: Bilingual; problem: Bilingual; approach: Bilingual; contribution: Bilingual; result: Bilingual;
};
export const projects: Project[] = [
  {
    slug: 'welfarebridge', name: 'WelfareBridge', category: 'Civic tech', status: 'Prototype', repo: 'WelfareBridge', tags: ['Next.js', 'FastAPI', 'Python'],
    summary: ['Find relevant welfare benefits and trace eligibility back to official sources.', '查找可能適用的福利補助，並回到官方來源確認資格。'],
    problem: ['Eligibility rules are spread across agencies, and people may not know what information they need before applying.', '資格規則分散在不同機關，申請者往往不清楚還需要準備哪些資訊。'],
    approach: ['The team combined search across collected official sources with a questionnaire and preliminary rules-based matching. Results preserve a path back to the source.', '團隊整合已收錄的官方資料、問卷與規則式初步媒合，讓使用者可以從結果回到原始公告。'],
    contribution: ['I built the initial profile and guidance flow with the team and later contributed questionnaire schemas, assistant search, and recommendation verification.', '我與團隊完成初版個人資料與引導流程，後續也提交了問卷資料結構、助理搜尋與推薦驗證相關改動。'],
    result: ['The repository documents local and Docker demos. Preliminary matches help users decide what to verify with the responsible agency.', '儲存庫提供本機及 Docker 示範。初步媒合協助使用者判斷應向承辦機關確認哪些條件。'],
  },
  {
    slug: 'crypto-flash', name: 'Crypto Flash', category: 'Automation', status: 'Self-hosted', repo: 'Crypto-Flash', image: 'crypto-flash.png', alt: ['Crypto Flash alert in Telegram', 'Telegram 中的 Crypto Flash 新聞提醒'], tags: ['Python', 'Gemini', 'Telegram'],
    summary: ['Turn a stream of crypto and macro news into timely Telegram alerts and daily briefings.', '將加密貨幣與總體經濟新聞整理成 Telegram 即時提醒與每日摘要。'],
    problem: ['High-volume news feeds make it hard to see what changed and why it matters while the event is still fresh.', '即時新聞量大，讀者很難在事件剛發生時掌握變化與重要性。'],
    approach: ['Fuse WebSocket and RSS inputs, filter and deduplicate before the model call, then send compact alerts or a scheduled digest.', '整合 WebSocket 與 RSS，先過濾及去重，再呼叫模型並發送精簡提醒或定時摘要。'],
    contribution: ['I implemented asynchronous ingestion, bounded queues, persistent deduplication, and failure handling around external feeds and Gemini.', '我實作了非同步資料擷取、有上限的佇列、持久化去重，以及來源與 Gemini 的錯誤處理。'],
    result: ['The public project documents operation in a small Telegram group and shows actual alert and briefing formats.', '公開專案記錄了小型 Telegram 群組的運行情境，也展示實際提醒與摘要格式。'],
  },
  {
    slug: 'mnemosyne', name: 'Mnemosyne', category: 'Automation', status: 'Self-hosted', repo: 'Mnemosyne', image: 'mnemosyne-review.png', alt: ['Vocabulary review card with three recall ratings', '提供三種回想等級的單字複習卡'], tags: ['Python', 'Firestore', 'Cloud Tasks'],
    summary: ['Turn a word lookup into a vocabulary card and bring it back at the right time for recall.', '把一次查單字變成可複習的單字卡，依回想情況安排下一次複習。'],
    problem: ['Looking up an unfamiliar English word is quick. Remembering it later takes repeated recall.', '查到陌生英文單字很快，日後能想起來則需要反覆練習回想。'],
    approach: ['Generate schema-validated cards with Gemini and schedule due reviews based on Hard, Good, or Easy ratings.', '使用 Gemini 產生經資料結構驗證的單字卡，依困難、普通或簡單三個回想等級排程複習。'],
    contribution: ['I combined the Telegram workflow with persistent state and rate-limited, retryable Cloud Tasks delivery.', '我將 Telegram 操作流程結合持久化狀態，以及具速率限制與重試機制的 Cloud Tasks 投遞。'],
    result: ['An owner-operated alpha demonstrates the full lookup and review loop. Learning outcomes remain to be measured.', '自用 Alpha 版本已串起查詢到複習的流程，學習成效仍待量測。'],
  },
  {
    slug: 'promptkeep', name: 'PromptKeep', category: 'Productivity', status: 'Live demo', repo: 'PromptKeep', image: 'promptkeep.png', alt: ['PromptKeep resource library interface', 'PromptKeep 資源庫介面'], demo: 'https://promptkeep-f16cc.firebaseapp.com', tags: ['TypeScript', 'Firebase', 'PWA'],
    summary: ['A private library for reusable prompts, templates, and links, with Google sign-in and cloud sync.', '透過 Google 登入與雲端同步，集中管理可重用的提示詞、範本與連結。'],
    problem: ['Frequently reused instructions and links get buried across chats, notes, and browser bookmarks.', '經常重用的指令與連結容易散落在聊天、筆記和瀏覽器書籤裡。'],
    approach: ['Keep reusable prompts and resources in separate libraries, support optional placeholders, and copy the prompt body with one action.', '將提示詞與連結分開管理，支援選填參數，並可一鍵複製提示詞正文。'],
    contribution: ['I published the TypeScript codebase and Firebase-hosted app, with reusable templates, categorization, and link checks.', '我公開了 TypeScript 程式碼與 Firebase 託管版，提供可重用範本、分類和連結檢查。'],
    result: ['The hosted library is available with Google sign-in. The repository also documents local setup.', '託管版可透過 Google 登入使用，儲存庫另有本機設定說明。'],
  },
];
export const categories = [
  ['Civic tech', '公民科技'], ['Automation', '自動化'], ['Productivity', '生產力'],
] as const;
export const statuses = [
  ['Prototype', '原型'], ['Self-hosted', '自行部署'], ['Live demo', '線上展示'],
] as const;
export type Achievement = { name: Bilingual; status: Bilingual; description: Bilingual; url?: string };
export const achievements: Achievement[] = [
  {
    name: ['2026 InnoServe · WelfareBridge', '2026 InnoServe 資訊應用服務創新競賽 · WelfareBridge'],
    status: ['First place', '第一名'],
    description: ['First place in the Education Open Data category. I contributed the initial profile and benefit guidance flow for our team’s project.', '教育開放資料組第一名。我負責團隊作品的初版個人資料與補助引導流程。'],
    url: 'https://innoserveawards.tca.org.tw/award.aspx',
  },
  {
    name: ['2026 NextWave AI Legal Hackathon · 法現問題', '2026 NextWave AI 法創黑客松 · 法現問題'],
    status: ['Finalist', '決賽入圍'],
    description: ['The team advanced to the finals with a system for checking citations in legal briefs.', '團隊以 AI 書狀引用查證系統晉級決賽。'],
  },
  {
    name: ['2026 NextWave AI Legal Hackathon · PreHire Evidence', '2026 NextWave AI 法創黑客松 · PreHire Evidence'],
    status: ['Participant', '參賽'],
    description: ['Our PreHire Evidence entry took part in the preliminary round.', '團隊以 PreHire Evidence 作品參加初賽。'],
  },
];
export const airflow = {
  title: ['Apache Airflow · Task instance notes', 'Apache Airflow · 任務執行個體備註'] as Bilingual,
  summary: ['Opened a pull request to synchronize task instance notes after navigation in the Airflow interface. Review is ongoing.', '提交 Pull Request，讓 Airflow 介面在頁面切換後同步任務執行個體備註。目前仍在審查。'] as Bilingual,
  url: 'https://github.com/apache/airflow/pull/77554',
};
