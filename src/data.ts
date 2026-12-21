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
  slug: string; name: string; category: 'Civic tech' | 'Automation' | 'Productivity' | 'Optimization' | 'Open source'; status: 'Prototype' | 'Self-hosted' | 'Live demo' | 'Runnable' | 'Pull request';
  repo: string; evidence?: string; demo?: string; tags: string[];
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
    slug: 'crypto-flash', name: 'Crypto Flash', category: 'Automation', status: 'Self-hosted', repo: 'Crypto-Flash', tags: ['Python', 'Gemini', 'Telegram'],
    summary: ['Turn a stream of crypto and macro news into timely Telegram alerts and daily briefings.', '將加密貨幣與總體經濟新聞整理成 Telegram 即時提醒與每日摘要。'],
    problem: ['High-volume news feeds make it hard to see what changed and why it matters while the event is still fresh.', '即時新聞量大，讀者很難在事件剛發生時掌握變化與重要性。'],
    approach: ['Fuse WebSocket and RSS inputs, filter and deduplicate before the model call, then send compact alerts or a scheduled digest.', '整合 WebSocket 與 RSS，先過濾及去重，再呼叫模型並發送精簡提醒或定時摘要。'],
    contribution: ['I implemented asynchronous ingestion, bounded queues, persistent deduplication, and failure handling around external feeds and Gemini.', '我實作了非同步資料擷取、有上限的佇列、持久化去重，以及來源與 Gemini 的錯誤處理。'],
    result: ['The public project documents operation in a small Telegram group and shows actual alert and briefing formats.', '公開專案記錄了小型 Telegram 群組的運行情境，也展示實際提醒與摘要格式。'],
  },
  {
    slug: 'mnemosyne', name: 'Mnemosyne', category: 'Automation', status: 'Self-hosted', repo: 'Mnemosyne', tags: ['Python', 'Firestore', 'Cloud Tasks'],
    summary: ['Turn a word lookup into a vocabulary card and bring it back at the right time for recall.', '把一次查單字變成可複習的單字卡，依回想情況安排下一次複習。'],
    problem: ['Looking up an unfamiliar English word is quick. Remembering it later takes repeated recall.', '查到陌生英文單字很快，日後能想起來則需要反覆練習回想。'],
    approach: ['Generate schema-validated cards with Gemini and schedule due reviews based on Hard, Good, or Easy ratings.', '使用 Gemini 產生經資料結構驗證的單字卡，依困難、普通或簡單三個回想等級排程複習。'],
    contribution: ['I combined the Telegram workflow with persistent state and rate-limited, retryable Cloud Tasks delivery.', '我將 Telegram 操作流程結合持久化狀態，以及具速率限制與重試機制的 Cloud Tasks 投遞。'],
    result: ['An owner-operated alpha demonstrates the full lookup and review loop. Learning outcomes remain to be measured.', '自用 Alpha 版本已串起查詢到複習的流程，學習成效仍待量測。'],
  },
  {
    slug: 'promptkeep', name: 'PromptKeep', category: 'Productivity', status: 'Live demo', repo: 'PromptKeep', demo: 'https://promptkeep-f16cc.firebaseapp.com', tags: ['TypeScript', 'Firebase', 'PWA'],
    summary: ['A private library for reusable prompts, templates, and links, with Google sign-in and cloud sync.', '透過 Google 登入與雲端同步，集中管理可重用的提示詞、範本與連結。'],
    problem: ['Frequently reused instructions and links get buried across chats, notes, and browser bookmarks.', '經常重用的指令與連結容易散落在聊天、筆記和瀏覽器書籤裡。'],
    approach: ['Keep reusable prompts and resources in separate libraries, support optional placeholders, and copy the prompt body with one action.', '將提示詞與連結分開管理，支援選填參數，並可一鍵複製提示詞正文。'],
    contribution: ['I published the TypeScript codebase and Firebase-hosted app, with reusable templates, categorization, and link checks.', '我公開了 TypeScript 程式碼與 Firebase 託管版，提供可重用範本、分類和連結檢查。'],
    result: ['The hosted library is available with Google sign-in. The repository also documents local setup.', '託管版可透過 Google 登入使用，儲存庫另有本機設定說明。'],
  },
  {
    slug: 'roleweave', name: 'RoleWeave', category: 'Optimization', status: 'Live demo', repo: 'Role-Weave', demo: 'https://roleweave-hiuy.onrender.com/',
    tags: ['Python', 'OR-Tools', 'CP-SAT'],
    summary: ['Assign volunteer tasks under staffing constraints and find coverage when someone drops out.', '在資格與人力限制下安排志工分工，並在有人退出時重新媒合。'],
    problem: ['A volunteer’s withdrawal can leave a critical task uncovered and force coordinators to revisit the whole roster.', '志工臨時退出可能讓關鍵任務無人接手，也可能迫使協調者重新安排全隊。'],
    approach: ['Turn approved role splits, availability, qualifications, consent, and staffing requirements into constraints, then use CP-SAT to find a feasible assignment.', '將已核准的角色拆分、可出席時段、資格、同意與最低人力轉成限制，再以 CP-SAT 求出可行分工。'],
    contribution: ['I published a prototype that separates reviewing constraints from solving the roster and supports minimizing reassignment after a withdrawal.', '我公開了將條件審核與排班求解分開的原型，支援志工退出後盡量減少改派。'],
    result: ['The documented synthetic examples show how approved splits and coverage changes affect an assignment. The examples illustrate model behavior.', '公開的合成範例展示核准拆分與接班安排如何改變分工，供檢視模型行為。'],
  },
  {
    slug: 'citechecker', name: 'CiteCheck', category: 'Civic tech', status: 'Prototype', repo: 'wei0731-95/citechecker', tags: ['Python', 'SQLite FTS5', 'Docker'],
    summary: ['Check Taiwanese legal brief citations against statutes and Supreme Court civil decisions.', '對照法條與最高法院民事裁判，查核台灣法律書狀中的引用。'],
    problem: ['A citation can point to a real judgment while quoting it incorrectly or attributing the wrong view to the court.', '即使引用的裁判確實存在，書狀仍可能引錯原文，或把其他當事人的主張誤當成法院見解。'],
    approach: ['Look up citation identifiers, compare quoted passages with original text, and return source excerpts and links for human review.', '查找引文的字號與條號、比對原始段落，並附上來源原文與連結供人工查核。'],
    contribution: ['I took part in the NextWave team entry for a legal-brief citation checker. The linked public repository documents the project implementation.', '我參與 NextWave 法創黑客松的書狀引用查證團隊作品。連結中的公開儲存庫記載專案實作。'],
    result: ['The team qualified for the 2026 NextWave AI Legal Hackathon finals and has yet to compete in the final round.', '團隊作品已入圍 2026 NextWave AI 法創黑客松決賽，目前尚未參加決賽。'],
  },
  {
    slug: 'chronos', name: 'Chronos', category: 'Productivity', status: 'Self-hosted', repo: 'Chronos', tags: ['Python', 'Gemini', 'Telegram', 'SQLite'],
    summary: ['Capture tasks in plain Chinese or English and manage due dates from Telegram.', '用自然語言把中英文訊息轉成待辦，並在 Telegram 中管理期限。'],
    problem: ['When a reminder arrives in chat, moving it into a separate task list takes time and can lose context.', '提醒從聊天中出現時，把它轉錄到另一套待辦工具既費工，也容易漏掉脈絡。'],
    approach: ['Use natural-language parsing to capture or edit tasks, with explicit Telegram commands for common actions and a scheduled digest for unfinished items.', '用自然語言新增或編輯待辦，搭配 Telegram 指令處理常見操作，並定時彙整未完成項目。'],
    contribution: ['I published the Python assistant and documented its single-user setup, due-date reminders, and SQLite or Firestore storage.', '我公開了 Python 助理，並整理單人部署、到期提醒與 SQLite 或 Firestore 儲存設定。'],
    result: ['The repository documents a self-hosted development version and its setup. Users configure their own Telegram bot and Gemini access.', '儲存庫提供開發版的自架說明，使用者可設定自己的 Telegram 機器人及 Gemini 存取。'],
  },
  {
    slug: 'cleargraph', name: 'ClearGraph', category: 'Optimization', status: 'Live demo', repo: 'cleargraph',
    demo: 'https://cleargraph.vercel.app/', tags: ['JavaScript', 'Solana Devnet', 'Graph optimization'],
    summary: ['Preview shared-debt settlements within each person’s payment budget.', '在各自的付款預算內預覽團體債務結算。'],
    problem: ['A group may agree on what is owed while some members can only pay part of their obligations immediately.', '即使團員都同意各筆欠款金額，也可能有人當下只能負擔部分款項。'],
    approach: ['Recalculate a settlement as budgets change and trace each proposed direct payment back to the original obligations it reduces.', '在預算變動時重新計算結算方案，並追溯每筆建議付款沖抵了哪些原始欠款。'],
    contribution: ['I published the interactive project for Dev3pack Global Hackathon 2026 and documented a sample settlement.', '我公開了為 Dev3pack Global Hackathon 2026 製作的互動專案與結算範例。'],
    result: ['The public preview lets visitors compare what can be cleared and what remains outstanding under different budgets.', '公開預覽可比較不同預算下能結清的金額與未結餘額。'],
  },
  {
    slug: 'news-agent', name: 'News Agent', category: 'Automation', status: 'Self-hosted', repo: 'News-Agent', tags: ['Python', 'RSS', 'Gemini', 'GitHub Actions'],
    summary: ['Turn AI and software RSS feeds into a single short Telegram brief.', '將 AI 與軟體工程的 RSS 訊息濃縮成一則 Telegram 短報。'],
    problem: ['Several news feeds can surface the same story, making it harder to identify what is worth reading.', '多個新聞來源可能反覆出現同一個題材，讓真正值得讀的資訊更難被找到。'],
    approach: ['Collect RSS metadata, filter recent duplicate topics, and use Gemini to select and explain one story in a 60–90-word brief.', '擷取 RSS 中繼資料、排除近期重複題材，透過 Gemini 選出一則並整理成 60–90 個英文字的短報。'],
    contribution: ['I published the Python automation and its scheduled GitHub Actions workflow for a configured Telegram chat.', '我公開了 Python 自動化與 GitHub Actions 排程，讓簡報可發送到設定好的 Telegram 聊天室。'],
    result: ['The repository documents the pipeline, setup and output format for a single configured chat.', '儲存庫記錄了單一聊天室的處理流程、設定方式與輸出格式。'],
  },
  {
    slug: 'packmom', name: 'PackMom', category: 'Productivity', status: 'Live demo', repo: 'PackMom',
    demo: 'https://yili-code.github.io/PackMom/', tags: ['PWA', 'Service Worker', 'Browser storage'],
    summary: ['Keep reusable travel packing checklists available offline.', '使用可重複套用的旅行打包清單，離線也能繼續勾選。'],
    problem: ['Packing lists are easy to forget, and recreating the same categories for every trip takes time.', '出門時容易漏帶東西，每次旅行重新整理相同的物品分類也很花時間。'],
    approach: ['Keep trip templates and checklist state in the browser, with an installable PWA and offline support after the first load.', '把旅程模板與清單狀態保存在瀏覽器，提供可安裝的 PWA，首次載入後也能離線使用。'],
    contribution: ['I built the checklist for family trips and published it as a standalone web app.', '我先為家庭旅行製作這套清單，再將它公開為獨立網頁應用。'],
    result: ['The public app works without accounts or a backend. Checklist data remains in the browser where it was created.', '公開版本不需註冊或後端服務，清單資料留在建立它的瀏覽器中。'],
  },
  {
    slug: 'dynamic-clock', name: 'Dynamic Clock', category: 'Productivity', status: 'Runnable', repo: 'Dynamic-Clock',
    tags: ['Electron', 'JavaScript', 'Desktop'],
    summary: ['A transparent desktop clock with local time and UTC display.', '可在本地時間與 UTC 之間切換的透明桌面時鐘。'],
    problem: ['A small always-visible clock is useful when working across time zones without opening a separate dashboard.', '跨時區工作時，需要一個隨時可見、能快速確認時間的小工具。'],
    approach: ['Use a draggable transparent Electron window with 12- or 24-hour modes and locally saved preferences.', '以可拖曳的透明 Electron 視窗呈現時間，支援 12 或 24 小時制並在本機保存偏好。'],
    contribution: ['I published the Electron app with local and UTC modes and resynchronization when the hidden window returns.', '我公開了 Electron 應用，支援本地時間與 UTC，視窗重新顯示時也會同步時間。'],
    result: ['The repository provides instructions for running the desktop widget on Windows, macOS, and Linux.', '儲存庫提供在 Windows、macOS 與 Linux 上執行桌面小工具的說明。'],
  },
  {
    slug: 'kairos', name: 'Kairos', category: 'Automation', status: 'Prototype', repo: 'Kairos', tags: ['Python', 'Telegram', 'Threads API'],
    summary: ['Collect public opportunities for review and prepare outreach drafts for owner approval.', '整理公開機會供審閱，並將聯繫草稿交由本人核准。'],
    problem: ['Competition, internship, and collaboration announcements are spread across multiple channels.', '競賽、實習與合作公告經常分散在不同管道。'],
    approach: ['Separate opportunity discovery from evaluation and outreach. Telegram presents options and requires approval of a specific draft before any send action.', '將機會蒐集、評估與聯繫拆開。Telegram 提供選項，發送前須核准該份草稿。'],
    contribution: ['I published the owner-operated workflow and its review requirements.', '我公開了供本人操作的工作流程與審核要求。'],
    result: ['The repository describes the discovery and review flows. Threads search requires access to the relevant API permissions.', '儲存庫說明了蒐集與審閱流程，Threads 搜尋須取得對應 API 權限。'],
  },
  {
    slug: 'handofflock', name: 'HandoffLock', category: 'Automation', status: 'Prototype', repo: 'HandoffLock',
    tags: ['Python', 'SQLite', 'Multi-agent workflows'],
    summary: ['Keep human-approved permissions in force when AI agents share work and use tools.', '讓 AI 代理在交接任務與使用工具時，遵守經人工核准的權限。'],
    problem: ['Agents in a shared workflow may handle sensitive data or use tools with real effects. A downstream agent should only receive permissions that the upstream agent can delegate.', '多代理工作流程可能涉及敏感資料或會產生實際影響的工具。下游代理只能取得上游代理有權委派的權限。'],
    approach: ['Check the active policy at data access, task handoff, and tool execution. Require human approval before a policy becomes active.', '在資料存取、任務交接與工具執行時檢查生效中的政策，並在政策啟用前要求人工核准。'],
    contribution: ['I worked on the team prototype and published its implementation, documentation, and reproducible demonstrations.', '我參與團隊原型開發，並公開實作、技術文件與可重現的示範。'],
    result: ['The Python prototype includes an offline walkthrough using synthetic data and simulated tool actions.', 'Python 原型提供離線示範，使用合成資料和模擬工具操作。'],
  },
  {
    slug: 'apache-airflow', name: 'Apache Airflow', category: 'Open source', status: 'Pull request', repo: 'apache/airflow',
    evidence: 'https://github.com/apache/airflow/pull/77554', tags: ['React', 'TypeScript', 'Open source'],
    summary: ['Proposed a fix to keep task instance notes synchronized after navigation.', '提出修正，讓 Apache Airflow 的任務執行個體備註在切換頁面後保持同步。'],
    problem: ['The task instance note editor could display an outdated note after switching between task instances.', '在不同任務執行個體間切換時，備註編輯器可能顯示上一個項目的內容。'],
    approach: ['Synchronize the editor with the task instance shown in the current view.', '讓編輯器內容與目前畫面所對應的任務執行個體同步更新。'],
    contribution: ['I reviewed the AI-assisted UI fix and submitted Apache Airflow pull request #77554.', '我審閱 AI 協作產生的介面修正，並提交 Apache Airflow PR #77554。'],
    result: ['The proposed change can be reviewed on GitHub. The pull request is open and has not been merged.', '可在 GitHub 查閱修改內容，該 Pull Request 仍開放審查、尚未合併。'],
  },
];
export const featuredProjects = projects.filter(({slug}) => ['welfarebridge', 'crypto-flash', 'roleweave', 'citechecker'].includes(slug));
export const resumeProjects: { project: Project; bullets: Bilingual[] }[] = [
  {
    project: projects.find(({slug}) => slug === 'welfarebridge')!,
    bullets: [
      ['Built the initial profile and benefit guidance flow with the team, linking preliminary eligibility matches back to official sources.', '與團隊完成初版個人資料與福利引導流程，讓使用者能從初步資格媒合結果回查官方公告。'],
      ['Contributed questionnaire schemas, assistant search, and recommendation verification.', '提交問卷資料結構、助理搜尋與推薦驗證的相關改動。'],
    ],
  },
  {
    project: projects.find(({slug}) => slug === 'crypto-flash')!,
    bullets: [
      ['Implemented asynchronous ingestion, bounded queues, and persistent deduplication for WebSocket and RSS feeds.', '為 WebSocket 與 RSS 來源實作非同步擷取、有上限的佇列與持久化去重。'],
      ['Handled upstream failures and integrated Gemini with Telegram alerts and daily briefings.', '處理外部來源失敗情境，並串接 Gemini、Telegram 即時提醒與每日摘要。'],
    ],
  },
  {
    project: projects.find(({slug}) => slug === 'roleweave')!,
    bullets: [
      ['Published a volunteer scheduling prototype using OR-Tools CP-SAT to assign roles under staffing and eligibility constraints.', '公開使用 OR-Tools CP-SAT 的志工排班原型，依據人力需求與資格條件安排分工。'],
      ['Documented synthetic scenarios for approved role splits and minimized reassignment after a withdrawal.', '以合成情境展示核准角色拆分，以及志工退出後如何盡量減少改派。'],
    ],
  },
];
export const resumeSkills: { label: Bilingual; tools: string }[] = [
  {label: ['Languages and web', '程式語言與網頁'], tools: 'Python, TypeScript, JavaScript, FastAPI, Next.js'},
  {label: ['Automation and optimization', '自動化與最佳化'], tools: 'Gemini API, Telegram Bot API, GitHub Actions, OR-Tools CP-SAT'},
];
export const projectRepository = ({repo}: Project) => 'https://github.com/'+(repo.includes('/') ? repo : 'Yili-code/'+repo);
export const categories = [
  ['Civic tech', '公民科技'], ['Automation', '自動化'], ['Productivity', '生產力'], ['Optimization', '最佳化'], ['Open source', '開源貢獻'],
] as const;
export const statuses = [
  ['Prototype', '原型'], ['Self-hosted', '自行部署'], ['Live demo', '線上展示'], ['Runnable', '可執行'], ['Pull request', '已提交 PR'],
] as const;
export type Achievement = { name: Bilingual; status: Bilingual; description: Bilingual; url?: string; featuredName?: string; projectSlug?: string };
export const achievements: Achievement[] = [
  {
    featuredName: 'WelfareBridge',
    name: ['2026 InnoServe · WelfareBridge', '2026 InnoServe 資訊應用服務創新競賽 · WelfareBridge'],
    status: ['First place', '第一名'],
    description: ['First place in the Education Open Data category. I contributed the initial profile and benefit guidance flow for our team’s project.', '教育開放資料組第一名。我負責團隊作品的初版個人資料與補助引導流程。'],
    url: 'https://innoserveawards.tca.org.tw/award.aspx',
  },
  {
    featuredName: 'CiteCheck',
    name: ['2026 NextWave AI Legal Hackathon · CiteCheck', '2026 NextWave AI 法創黑客松 · 法現問題（CiteCheck）'],
    status: ['Finalist', '決賽入圍'],
    description: ['The team qualified for the finals with its legal-brief citation checker. The team has yet to compete in the final round.', '團隊以 AI 書狀引用查證系統入圍決賽，目前尚未參加決賽。'],
  },
  {
    featuredName: 'HandoffLock',
    projectSlug: 'handofflock',
    name: ['2026 National AI Project Competition · HandoffLock', '2026 全國 AI 專題創意競賽 · HandoffLock'],
    status: ['Honorable Mention', '佳作'],
    description: ['Honorable Mention in the Information and Electrical Engineering category at National University of Tainan.', '於國立臺南大學舉辦的競賽中獲得資電領域組佳作。'],
  },
  {
    name: ['2026 NextWave AI Legal Hackathon · PreHire Evidence', '2026 NextWave AI 法創黑客松 · PreHire Evidence'],
    status: ['Participant', '參賽'],
    description: ['Our PreHire Evidence entry took part in the preliminary round.', '團隊以 PreHire Evidence 作品參加初賽。'],
  },
];
export const selectedAchievements = achievements.filter(item => item.featuredName);
export const airflow = {
  title: ['Apache Airflow · Task instance notes', 'Apache Airflow · 任務執行個體備註'] as Bilingual,
  summary: ['Opened a pull request to synchronize task instance notes after navigation in the Airflow interface. Review is ongoing.', '提交 Pull Request，讓 Airflow 介面在頁面切換後同步任務執行個體備註。目前仍在審查。'] as Bilingual,
  url: 'https://github.com/apache/airflow/pull/77554',
};
