// Cloudflare R2 public download base URL (no trailing slash).
// Example: 'https://downloads.verbatimstudio.app/latest' or 'https://pub-xxxx.r2.dev/latest'
const DOWNLOAD_BASE_URL = 'https://verbatim-downloads.ninefruits.work/latest';

// Optional: Once you upload the v3 promo videos to YouTube, paste the embed URLs here
// (e.g. 'https://www.youtube.com/embed/YOUR_VIDEO_ID') to render YouTube iframes instead of local MP4s.
const YOUTUBE_EMBED_URLS = {
  en: '',
  ko: '',
};

const LOCAL_VIDEO_URLS = {
  en: './assets/videos/verbatim-studio-promo-en-v3.mp4',
  ko: './assets/videos/verbatim-studio-promo-ko-v3.mp4',
};

const I18N = {
  en: {
    brandTag: 'Desktop QA Workbench',
    navFeatures: 'Workbench',
    navEngines: 'Engines',
    navCalculator: 'ROI Calculator',
    navPricing: 'Pricing',
    navFaq: 'FAQ',
    ctaDemo: 'Try Free Demo',
    heroTitle: 'High-Stakes Transcription.<br />Zero Cloud Lock-In. Built for Verification.',
    heroSub:
      'Turn pre-recorded audio and video into verified, speaker-diarized transcripts on macOS, Windows, and Linux. Run <strong>100% offline</strong> on Apple Silicon MLX &amp; WhisperX, or connect your own AssemblyAI, Deepgram, OpenAI, and Google STT keys — then export court-ready DOCX, PDF, and TXT.',
    heroCtaPrimary: 'Download Free Demo',
    heroCtaSecondary: '▶ Watch Product Tour',
    heroTrust:
      'No credit card required · Includes interactive English Legal & Korean-English audio demos · API keys encrypted via OS Keychain',
    videoCaption: 'Verbatim Studio — Product Tour (English · 1080p HD)',
    compareEyebrow: 'WHY VERBATIM STUDIO',
    compareTitle: 'Stop Paying $10/Hour to Upload Confidential Audio',
    compareSub:
      'Built for legal transcriptionists, researchers, journalists, and teams who need verified accuracy without recurring cloud markups.',
    oldTitle: 'Typical Cloud Transcription SaaS',
    oldPrice: '$10 / hour <span>or $50–$100/mo forever</span>',
    oldItem1: 'Confidential legal & client recordings must be uploaded to third-party servers',
    oldItem2: 'Locked into a single AI model and pricing tier',
    oldItem3: 'Basic web text box — missing synchronized QA playback & loop review',
    oldItem4: 'No client house rules or native MS Word margin line numbers',
    newTitle: 'Verbatim Studio Desktop Workbench',
    newPrice: '$0 Offline <span>or $0.18–$0.36/hr Direct API</span>',
    newItem1: '100% local offline AI on macOS (Apple Silicon MLX) & Windows/Linux (WhisperX)',
    newItem2: 'API-Agnostic BYOK: switch between AssemblyAI, Deepgram, OpenAI & Google STT anytime',
    newItem3: 'Audio-synced QA workbench: click timestamps, 0.75x–2x speed, Loop Turn & keyboard shortcuts',
    newItem4: 'Line-by-line QA verification, Client House Rules & court-ready DOCX, PDF, TXT exports',
    featEyebrow: 'INSIDE THE WORKBENCH',
    featTitle: 'Designed for Human-in-the-Loop Verification',
    featSub:
      'AI generates the first draft in seconds. Verbatim Studio gives professionals every tool needed to verify every speaker, timestamp, and word.',
    tabQa: '1. Audio-Synced QA Workbench',
    tabLocal: '2. 100% Local Offline AI',
    tabRules: '3. Client House Rules',
    tabBilingual: '4. 99+ Languages & Bilingual',
    tabExport: '5. Court-Ready DOCX / PDF / TXT',
    engEyebrow: 'API-AGNOSTIC + LOCAL OFFLINE',
    engTitle: '6 Transcription & Diarization Engines in One App',
    engSub:
      'Pick the best engine for each job — local GPU for confidential cases, or direct cloud APIs for long multi-speaker hearings.',
    engMlx: 'Apple Silicon Metal GPU acceleration + pyannote.audio local speaker diarization. One-click auto-install built right into Settings.',
    engWx: 'Cross-platform offline Whisper + word-level alignment + pyannote diarization on CUDA GPU or CPU. One-click auto-install included.',
    engAai: 'Industry-leading accuracy on 1hr+ legal proceedings, rapid speaker turns, and custom keyterm prompting.',
    engDg: 'Ultra-fast batch processing with native speaker diarization and natural multilingual code-switching.',
    engOai: 'gpt-4o-transcribe-diarize for natural Korean/English context. Files over 24 MB are automatically chunked via ffmpeg.',
    engGcp: 'Chirp 3 multilingual accuracy across 125+ accents with Dynamic Batch pricing and Service Account JWT auth.',
    calcEyebrow: 'INTERACTIVE ROI CALCULATOR',
    calcTitle: 'See How Much You Save Every Year',
    calcSub: 'Drag the slider to match your monthly transcription volume and compare cloud SaaS against Verbatim Studio.',
    calcHoursLabel: 'Monthly audio / video transcribed:',
    calcSaasLabel: 'Cloud SaaS (e.g. Sonix $10/hr)',
    calcByokLabel: 'Verbatim Studio + Direct API ($0.23/hr)',
    calcLocalLabel: 'Verbatim Studio + Local Offline AI',
    calcLocalSub: '100% private on your hardware',
    priceEyebrow: 'SIMPLE, HONEST PRICING',
    priceTitle: 'Own It Forever, or Start with an Annual Plan',
    priceSub: 'Same full Pro workbench across macOS, Windows, and Linux. Checkout activation is launching soon — try the Free Demo today.',
    tierFreeName: 'Free Demo',
    tierFreeUnit: 'forever',
    tierFreeDesc: 'Explore the full QA workbench with bundled English Legal & Korean-English audio demos.',
    tierFree1: 'Interactive neural-voice demo transcripts',
    tierFree2: 'Test synchronized audio playback & Loop Turn',
    tierFree3: 'Preview House Rules & DOCX/PDF/TXT export',
    tierFreeCta: 'Download Free Demo',
    tierPopBadge: 'Most Popular · Launch Special',
    tierLifeName: 'Pro Lifetime',
    tierLifeUnit: 'one-time',
    tierLifeDesc: 'Pay once, own permanently. Best for legal transcriptionists, researchers & professionals.',
    tierLife1: 'Unlimited Local MLX (Mac) & WhisperX (Win/Linux)',
    tierLife2: 'Unlimited BYOK (AssemblyAI, Deepgram, OpenAI, Google)',
    tierLife3: 'Unlimited DOCX (line numbers), PDF & TXT exports',
    tierLife4: 'Up to 3 personal devices · v1.x updates included',
    tierAnnName: 'Pro Annual',
    tierAnnUnit: '/ year',
    tierAnnDesc: 'Lower upfront cost for thesis research, short-term projects, or trying Pro for a year.',
    tierAnn1: 'Every Pro feature unlocked across Mac, Win & Linux',
    tierAnn2: 'All major & minor updates included while active',
    tierAnn3: 'Cancel anytime · 30% student & academic discount',
    tierSoonCta: 'Get Early Access (Checkout Soon)',
    faqTitle: 'Frequently Asked Questions',
    faq1Q: 'Does Verbatim Studio work on Windows and Linux, or only macOS?',
    faq1A: 'It runs natively on macOS (Apple Silicon & Intel), Windows 10/11, and Linux. All 4 cloud APIs work identically on every OS. For 100% offline local AI, macOS uses Apple Silicon MLX (Metal GPU) or WhisperX, while Windows and Linux use WhisperX (CUDA GPU or CPU) — both with one-click setup in Settings.',
    faq2Q: 'Do I need to install Python manually for local offline mode?',
    faq2A: 'No. Settings includes a one-click “Auto-Install MLX Env” button on Apple Silicon Macs and an “Auto-Install WhisperX Env” button on Windows, Linux, and Mac. If you prefer cloud APIs, no Python environment is needed at all.',
    faq3Q: 'How are my API keys and confidential recordings protected?',
    faq3A: 'All API keys and tokens are encrypted locally via your operating system’s secure keychain (macOS Keychain, Windows DPAPI, Linux libsecret). In Local MLX or WhisperX mode, your audio never leaves your computer.',
    faq4Q: 'What is the difference between Pro Lifetime ($69) and Pro Annual ($39/yr)?',
    faq4A: 'Both unlock the exact same Pro features. Pro Lifetime is a one-time purchase with permanent ownership and v1.x updates included (ideal if you plan to use it for 1–2+ years). Pro Annual lowers the upfront cost for short-term projects and automatically includes all future major versions while subscribed.',
    faq5Q: 'Does PDF & DOCX export handle Korean and English mixed transcripts cleanly?',
    faq5A: 'Yes. Verbatim Studio uses native OOXML generation for Microsoft Word (.docx) with real legal margin line numbers and Chromium print-to-PDF for crisp English, Korean, and CJK typography without garbled fonts.',
    footerCopy: 'Cross-platform desktop transcription & speaker diarization QA workbench for macOS, Windows, and Linux.',
    modalTitle: 'Download Verbatim Studio (Free Trial)',
    modalDesc: 'Download the desktop installer directly for your OS (includes interactive English Legal & Korean-English demos + 3-minute preview on your own files). Enter a Polar.sh Pro License Key inside the app anytime to unlock unlimited transcription.',
    modalEmailLabel: 'Notify me when $69 Launch Lifetime Checkout opens:',
    modalSubmit: 'Notify Me',
  },
  ko: {
    brandTag: '데스크톱 녹취 QA 워크벤치',
    navFeatures: '워크벤치 기능',
    navEngines: '지원 엔진',
    navCalculator: '비용 절감 계산기',
    navPricing: '가격 안내',
    navFaq: '자주 묻는 질문',
    ctaDemo: '무료 데모 체험',
    heroTitle: '단 한 줄도 틀릴 수 없는 녹취록.<br />클라우드 종속 없이 내 PC에서 완성하세요.',
    heroSub:
      'macOS · Windows · Linux 모든 데스크톱 환경에서 오디오·비디오를 화자 분리된 확정 녹취록으로 완성합니다. Apple Silicon MLX 및 WhisperX로 <strong>100% 오프라인</strong> 처리하거나, AssemblyAI·Deepgram·OpenAI·Google STT 키를 직접 연결해 제출용 DOCX, PDF, TXT로 출력하세요.',
    heroCtaPrimary: '무료 데모 다운로드',
    heroCtaSecondary: '▶ 제품 소개 영상 보기',
    heroTrust:
      '신용카드 불필요 · 영문 법률 & 한영 회의록 인터랙티브 데모 기본 포함 · API 키 OS 키체인 암호화 저장',
    videoCaption: 'Verbatim Studio — 제품 소개 영상 (한국어 · 1080p HD)',
    compareEyebrow: 'WHY VERBATIM STUDIO',
    compareTitle: '기밀 녹음 파일, 아직도 시간당 $10씩 내며 클라우드에 올리시나요?',
    compareSub:
      '법률 속기사, 리서처, 기자, 조사팀처럼 높은 정확도와 철저한 기밀 유지가 필요한 전문가를 위해 만들었습니다.',
    oldTitle: '기존 클라우드 녹취 SaaS',
    oldPrice: '시간당 $10 <span>또는 매달 $50–$100 고정 구독</span>',
    oldItem1: '기밀 사건·상담 녹음 파일을 외부 서버에 무조건 업로드해야 함',
    oldItem2: '특정 AI 엔진 하나와 요금제에 종속되어 교체 불가',
    oldItem3: '단순 웹 텍스트 편집기 — 오디오 동기화 검수·구간 반복 기능 부족',
    oldItem4: '고객사 House Rules 및 MS Word 여백 줄번호 출력 미지원',
    newTitle: 'Verbatim Studio 데스크톱 워크벤치',
    newPrice: '$0 오프라인 <span>또는 직접 API $0.18–$0.36/시간</span>',
    newItem1: 'macOS(Apple Silicon MLX) · Windows/Linux(WhisperX) 100% 로컬 오프라인 처리',
    newItem2: 'API-Agnostic BYOK: AssemblyAI, Deepgram, OpenAI, Google STT 자유 전환',
    newItem3: '오디오 동기화 QA 워크벤치: 타임스탬프 클릭 재생, 0.75x~2x 배속, 구간 반복, 단축키',
    newItem4: '문장별 QA 검증(✓), Client House Rules, 제출용 DOCX·PDF·TXT 즉시 출력',
    featEyebrow: 'INSIDE THE WORKBENCH',
    featTitle: 'AI 초안부터 사람의 최종 검증까지, 하나의 작업 환경에서',
    featSub:
      'AI가 몇 초 만에 화자별 초안을 만들면, 전문가가 오디오와 동기화된 화면에서 모든 화자와 문장을 빈틈없이 검증합니다.',
    tabQa: '1. 오디오 동기화 QA 워크벤치',
    tabLocal: '2. 100% 로컬 오프라인 AI',
    tabRules: '3. 고객사 House Rules',
    tabBilingual: '4. 한영 혼용 · 99+ 다국어',
    tabExport: '5. 제출용 DOCX / PDF / TXT',
    engEyebrow: 'API-AGNOSTIC + LOCAL OFFLINE',
    engTitle: '하나의 앱에서 6대 STT · 화자 분리 엔진 자유 선택',
    engSub:
      '기밀 사건은 로컬 오프라인으로, 장시간 회의·다국어 파일은 원하는 클라우드 API로 클릭 한 번에 전환하세요.',
    engMlx: 'Apple Silicon Metal GPU 가속 + pyannote.audio 로컬 화자 분리. 설정 화면에서 원클릭 자동 설치 지원.',
    engWx: 'Windows · Linux · Mac 멀티 플랫폼 로컬 WhisperX + 단어 정렬 + pyannote 화자 분리(CUDA GPU/CPU). 원클릭 설치 지원.',
    engAai: '1시간 이상 긴 법률 공판·회의록에서 최상위 화자 분리 안정성과 고유명사 Keyterm Prompting 지원.',
    engDg: '압도적으로 빠른 배치 처리 속도, 네이티브 화자 분리, 자연스러운 다국어 코드 스위칭 지원.',
    engOai: '한국어 문맥 복원에 강한 gpt-4o-transcribe-diarize 지원. 24 MB 초과 대용량 파일은 ffmpeg 자동 분할 처리.',
    engGcp: '125개 이상 글로벌 억양에 강한 Chirp 3 모델, Dynamic Batch 저비용 일괄 처리 및 Service Account JWT 인증.',
    calcEyebrow: 'INTERACTIVE ROI CALCULATOR',
    calcTitle: '연간 녹취 비용을 얼마나 절감할 수 있을까요?',
    calcSub: '월간 녹취 시간을 조절해 기존 클라우드 SaaS와 Verbatim Studio의 연간 비용 차이를 확인해 보세요.',
    calcHoursLabel: '월간 녹취 오디오/비디오 분량:',
    calcSaasLabel: '클라우드 SaaS (예: Sonix 시간당 $10)',
    calcByokLabel: 'Verbatim Studio + 직접 API (시간당 $0.23)',
    calcLocalLabel: 'Verbatim Studio + 로컬 오프라인 AI',
    calcLocalSub: '내 PC에서 100% 비공개 · API 비용 0원',
    priceEyebrow: 'SIMPLE, HONEST PRICING',
    priceTitle: '평생 소유하거나, 부담 없는 연간 플랜으로 시작하세요',
    priceSub: 'macOS · Windows · Linux 모든 플랫폼에서 동일한 Pro 기능을 제공합니다. 결제 활성화는 곧 오픈 예정이며 지금 무료 데모를 체험하실 수 있습니다.',
    tierFreeName: '무료 데모 (Free Demo)',
    tierFreeUnit: '무료',
    tierFreeDesc: '번들된 영문 법률·한영 회의록 음성 데모로 워크벤치 전체 기능을 바로 체험하세요.',
    tierFree1: '자연스러운 뉴럴 음성 데모 대화록 포함',
    tierFree2: '오디오 동기화 재생 · 구간 반복(Loop Turn) 테스트',
    tierFree3: 'House Rules 및 DOCX/PDF/TXT 내보내기 미리보기',
    tierFreeCta: '무료 데모 다운로드',
    tierPopBadge: '가장 인기 · 런칭 특가',
    tierLifeName: 'Pro 평생 사용권',
    tierLifeUnit: '일회성 결제',
    tierLifeDesc: '한 번 결제로 영구 소유. 법률 속기사·리서처·전문가에게 가장 합리적인 선택입니다.',
    tierLife1: '로컬 MLX (Mac) & WhisperX (Win/Linux) 무제한 사용',
    tierLife2: '4대 상용 API (BYOK) 무제한 연동',
    tierLife3: '여백 줄번호 DOCX · PDF · TXT 무제한 내보내기',
    tierLife4: '개인 기기 최대 3대 활성화 · v1.x 업데이트 포함',
    tierAnnName: 'Pro 연간 구독',
    tierAnnUnit: '/ 년',
    tierAnnDesc: '논문 인터뷰·단기 프로젝트·부담 없이 먼저 써보고 싶은 분께 적합한 플랜입니다.',
    tierAnn1: 'Mac · Windows · Linux 모든 Pro 기능 해제',
    tierAnn2: '구독 기간 중 모든 메이저/마이너 최신 버전 자동 포함',
    tierAnn3: '언제든 해지 가능 · 학생/연구자 30% 할인 예정',
    tierSoonCta: '오픈 알림 신청 (결제 준비 중)',
    faqTitle: '자주 묻는 질문',
    faq1Q: 'Mac 전용인가요? Windows와 Linux에서도 사용할 수 있나요?',
    faq1A: '아니요, macOS(Apple Silicon & Intel), Windows 10/11, Linux를 모두 지원합니다. 4대 상용 API는 모든 OS에서 동일하게 동작하며, 100% 오프라인 로컬 모드는 Mac에서 Apple Silicon MLX 또는 WhisperX, Windows/Linux에서는 WhisperX(CUDA GPU/CPU)를 원클릭 설치로 바로 사용할 수 있습니다.',
    faq2Q: '로컬 오프라인 모드를 쓰려면 Python을 직접 설치해야 하나요?',
    faq2A: '설정 화면에 Mac용 “Auto-Install MLX Env”와 Windows/Linux/Mac 공통 “Auto-Install WhisperX Env” 원클릭 자동 설치 버튼이 내장되어 있습니다. 상용 API만 사용하신다면 Python 환경은 전혀 필요하지 않습니다.',
    faq3Q: 'API 키와 기밀 녹음 파일은 어떻게 보호되나요?',
    faq3A: '모든 API 키와 토큰은 각 운영체제의 보안 키체인(macOS Keychain, Windows DPAPI, Linux libsecret)에 암호화 저장됩니다. 로컬 MLX 및 WhisperX 모드에서는 오디오가 외부로 단 1바이트도 전송되지 않습니다.',
    faq4Q: 'Pro 평생 사용권($69)과 연간 구독($39/년)의 차이는 무엇인가요?',
    faq4A: '기능은 100% 동일합니다. 평생 사용권은 한 번 결제로 영구 소유(v1.x 업데이트 포함)하므로 2년 이상 꾸준히 쓰실 분께 유리하고, 연간 구독은 초기 부담을 낮추면서 구독 중 향후 메이저 버전(v2.0 등)까지 모두 무료로 쓰실 수 있습니다.',
    faq5Q: '한글과 영어가 섞인 녹취록도 PDF와 Word(.docx)로 깨짐 없이 출력되나요?',
    faq5A: '네. Microsoft Word(.docx)는 표준 OOXML + 네이티브 여백 줄번호로 생성하고, PDF는 Chromium 인쇄 엔진을 사용해 한글과 영문이 섞여도 폰트 깨짐 없이 깔끔한 인쇄 품질로 출력됩니다.',
    footerCopy: 'macOS · Windows · Linux를 지원하는 멀티 플랫폼 오프라인 & BYOK 녹취 QA 워크벤치.',
    modalTitle: 'Verbatim Studio 무료 체험판 다운로드',
    modalDesc: '사용 중인 운영체제용 설치 파일을 바로 내려받으세요(영문 법률·한영 회의록 데모 포함 + 내 파일 3분 무료 체험). 결제 후 발급받은 Polar.sh 라이선스 키를 앱에 입력하면 즉시 무제한 Pro 버전으로 전환됩니다.',
    modalEmailLabel: '$69 런칭 특가 결제 오픈 알림 받기:',
    modalSubmit: '알림 신청',
  },
};

const FEATURE_TABS = {
  qa: {
    img: './assets/screenshots/02_workbench_legal_en.png',
    winLabel: 'Verbatim Studio — Audio-Synced QA Workbench',
    en: {
      title: 'Click Any Timestamp. Verify Speakers. Loop Tough Accents.',
      desc: 'Reviewing a 1-hour legal recording shouldn’t mean juggling a media player and Word. Everything is synchronized in one keyboard-first workbench.',
      bullets: [
        'Click any utterance timestamp to jump directly to that exact millisecond in the audio',
        'Color-coded speaker timeline bar + 0.75x–2x playback speed + Loop Turn mode',
        'Global shortcuts (F8 / Alt+Space, Alt+←/→) work even while editing text',
        'Filter by Flagged (low-confidence), Unverified, or specific speakers, and check off verified turns (✓)',
      ],
    },
    ko: {
      title: '문장 클릭 즉시 음성 재생 · 배속 · 구간 반복까지 한 화면에서',
      desc: '미디어 플레이어와 워드를 번갈아 가며 검수할 필요가 없습니다. 오디오와 대화록이 밀리초 단위로 동기화된 전문 QA 작업 환경을 제공합니다.',
      bullets: [
        '문장 타임스탬프를 클릭하면 정확히 그 발화 지점부터 오디오 즉시 재생',
        '화자별 색상 타임라인 + 0.75x~2x 배속 제어 + 어려운 억양용 구간 반복(Loop Turn)',
        '텍스트 수정 중에도 바로 동작하는 전역 단축키 (F8 / Alt+Space, Alt+←/→)',
        '저신뢰도(Flagged)·미검수·특정 화자 필터링 및 문장별 QA 검증 체크(✓) · 메모 기록',
      ],
    },
  },
  local: {
    img: './assets/screenshots/05_settings_mlx.png',
    winLabel: 'Verbatim Studio — Local MLX (Mac) & WhisperX (Win/Linux)',
    en: {
      title: '100% Offline Local AI — $0/Hour & Zero Cloud Exposure',
      desc: 'Legal depositions, medical interviews, and NDA board meetings can stay strictly on your own computer across macOS, Windows, and Linux.',
      bullets: [
        'macOS (Apple Silicon): MLX Whisper on Metal GPU + pyannote.audio local diarization',
        'Windows & Linux: WhisperX on CUDA GPU or CPU + pyannote.audio local diarization',
        'Built-in One-Click Auto-Install buttons — no manual terminal setup required',
        'All credentials and Hugging Face tokens encrypted locally in your OS Keychain',
      ],
    },
    ko: {
      title: '100% 오프라인 로컬 AI — API 비용 $0, 기밀 유출 걱정 제로',
      desc: '법률 녹취, 의료·노무 상담, NDA 회의록 등 외부 업로드가 금지된 파일도 macOS · Windows · Linux 내 PC에서 안전하게 처리합니다.',
      bullets: [
        'macOS (Apple Silicon): Metal GPU 가속 MLX Whisper + pyannote.audio 화자 분리',
        'Windows & Linux: CUDA GPU / CPU 기반 WhisperX + pyannote.audio 화자 분리',
        '설정 화면의 원클릭 자동 설치 버튼으로 터미널 없이 로컬 가상환경 자동 구축',
        '모든 API 키와 Hugging Face 토큰을 OS 보안 키체인에 로컬 암호화 저장',
      ],
    },
  },
  rules: {
    img: './assets/screenshots/03_house_rules.png',
    winLabel: 'Verbatim Studio — Client House Rules & Glossary',
    en: {
      title: 'Enforce Client House Rules Automatically',
      desc: 'Every court, agency, or corporate client has strict formatting conventions. Configure them once per document and preview live.',
      bullets: [
        'Toggle Strict Verbatim (keep “um”, “uh”) vs. Clean Verbatim in one click',
        'Standardize speaker label casing (UPPERCASE, Title Case, or As-Is)',
        'Custom spelling & glossary normalization (e.g. Honor → Honour, proper nouns)',
        'Adjustable low-confidence flag threshold to highlight uncertain segments',
      ],
    },
    ko: {
      title: '고객사별 House Rules와 맞춤 용어 규칙을 자동으로',
      desc: '법원·수사기관·고객사마다 다른 표기 기준을 문서별로 설정하고 실시간 미리보기로 확인하며 내보낼 수 있습니다.',
      bullets: [
        '법적 증거용 축어록(추임새 유지)과 클린 편집본(음/어/um/uh 제거) 원클릭 전환',
        '화자 표기 규칙(대문자, 첫 글자 대문자 등) 및 타임스탬프 형식 자유 설정',
        '고객사 맞춤 철자·고유명사 자동 치환 용어집 (예: Honor → Honour)',
        '저신뢰도 임계값 슬라이더로 재확인 필요 구간 자동 표시',
      ],
    },
  },
  bilingual: {
    img: './assets/screenshots/06_workbench_ko_en.png',
    winLabel: 'Verbatim Studio — Korean-English Bilingual QA',
    en: {
      title: 'English, Korean & 99+ Languages with Global Accents',
      desc: 'Built for international teams and multilingual legal proceedings with full Unicode, IME-safe editing, and bilingual code-switching support.',
      bullets: [
        'Auto-detect or pin 99+ languages across English, Korean, French, Japanese, Spanish & more',
        'IME-safe inline transcript editor for smooth Korean/CJK typing without misfires',
        'Speaking-time analytics and turn share bars for every diarized speaker',
        'Save portable .vscript.json project files to resume long QA sessions anytime',
      ],
    },
    ko: {
      title: '한국어 · 영어 · 99개 이상 다국어 및 글로벌 억양 완벽 지원',
      desc: '한영 혼용 회의록부터 글로벌 억양이 섞인 영문 법률 공판까지, IME 안전 편집기와 다국어 폰트 지원으로 매끄럽게 검수합니다.',
      bullets: [
        '한국어·영어·프랑스어·일본어·중국어 등 99개 이상 언어 자동 감지 및 지정',
        '한글 입력기(IME) 조합 중 오작동 없는 쾌적한 인라인 편집 및 찾기/바꾸기',
        '화자별 발화 횟수·단어 수·발화 시간 점유율 실시간 통계',
        '긴 녹취 작업도 .vscript.json 프로젝트로 저장해 다음 날 이어서 검수',
      ],
    },
  },
  export: {
    img: './assets/screenshots/04_export_modal.png',
    winLabel: 'Verbatim Studio — Export PDF / DOCX / TXT',
    en: {
      title: 'Court-Ready Microsoft Word (.docx), Crisp PDF & TXT',
      desc: 'Stop spending an extra hour reformatting transcripts in Word. Export polished deliverables with one click.',
      bullets: [
        'Native MS Word (.docx) with real margin line numbers, formal case header table & Page X of Y footers',
        'Print-ready PDF with full English & Korean/CJK typography via Chromium engine',
        'Legal Proceeding, Standard Meeting, and Compact Script presets with live output preview',
        'Optional speaker appearances summary table and QA notes inclusion',
      ],
    },
    ko: {
      title: '제출용 MS Word(.docx) 여백 줄번호 · 고화질 PDF · TXT 즉시 출력',
      desc: '전사 후 워드에서 서식 맞추느라 1시간씩 쓰지 마세요. 법률·회의 프리셋으로 몇 초 만에 최종 제출본을 완성합니다.',
      bullets: [
        'MS Word 네이티브 여백 줄번호, 사건 메타데이터 테이블, Page X of Y 바닥글 포함 .docx',
        '한글·영문 폰트 깨짐 없는 고화질 인쇄용 .pdf 및 깔끔한 .txt 스크립트',
        'Legal Proceeding · Standard · Compact 3종 레이아웃 프리셋 & 실시간 미리보기',
        '화자 출연 요약표 및 검수용 QA 메모 포함 여부 선택 가능',
      ],
    },
  },
};

let currentLang = 'en';
let currentTab = 'qa';

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });

  updateVideoPlayer(lang);
  renderFeatureTab(currentTab);
  updateCalculator();
}

function updateVideoPlayer(lang) {
  const container = document.getElementById('video-container');
  const caption = document.getElementById('video-caption-label');
  if (caption) caption.textContent = I18N[lang].videoCaption;

  const ytUrl = YOUTUBE_EMBED_URLS[lang];
  if (ytUrl) {
    container.innerHTML = `<iframe title="${I18N[lang].videoCaption}" src="${ytUrl}" style="width:100%;aspect-ratio:16/9;border:0;display:block;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    return;
  }

  const video = document.getElementById('promo-video');
  const source = document.getElementById('promo-video-src');
  if (video && source) {
    const nextSrc = LOCAL_VIDEO_URLS[lang];
    if (source.getAttribute('src') !== nextSrc) {
      source.setAttribute('src', nextSrc);
      video.load();
    }
  }
}

function renderFeatureTab(tabKey) {
  currentTab = tabKey;
  const item = FEATURE_TABS[tabKey];
  if (!item) return;
  const copy = item[currentLang];

  document.querySelectorAll('.ftab').forEach((btn) => {
    btn.setAttribute('aria-selected', String(btn.dataset.tab === tabKey));
  });

  document.getElementById('feature-heading').textContent = copy.title;
  document.getElementById('feature-desc').textContent = copy.desc;
  document.getElementById('feature-win-label').textContent = item.winLabel;
  const img = document.getElementById('feature-img');
  img.src = item.img;
  img.alt = copy.title;

  const list = document.getElementById('feature-bullets');
  list.innerHTML = copy.bullets.map((b) => `<li>${b}</li>`).join('');
}

function updateCalculator() {
  const slider = document.getElementById('hours-slider');
  const hours = Number(slider.value);
  const saasMonth = hours * 10;
  const saasYear = saasMonth * 12;
  const byokMonth = hours * 0.23;
  const byokYear = Math.round(byokMonth * 12);
  const savedYear = saasYear - byokYear;
  const paybackDays = Math.max(1, Math.round((69 / (saasMonth - byokMonth)) * 30));

  if (currentLang === 'ko') {
    document.getElementById('hours-value').textContent = `월 ${hours}시간`;
    document.getElementById('saas-year').textContent = `$${saasYear.toLocaleString()} / 년`;
    document.getElementById('saas-month').textContent = `월 $${saasMonth.toLocaleString()}`;
    document.getElementById('byok-year').textContent = `$${byokYear.toLocaleString()} / 년`;
    document.getElementById('byok-month').textContent = `월 $${byokMonth.toFixed(2)} API 실비`;
    document.getElementById('savings-headline').textContent =
      `연간 최대 $${savedYear.toLocaleString()} 절감 (로컬 AI 사용 시 $${saasYear.toLocaleString()} 절감) — 약 ${paybackDays}일 만에 앱 가격($69)을 회수합니다.`;
  } else {
    document.getElementById('hours-value').textContent = `${hours} hours / month`;
    document.getElementById('saas-year').textContent = `$${saasYear.toLocaleString()} / yr`;
    document.getElementById('saas-month').textContent = `$${saasMonth.toLocaleString()} / mo`;
    document.getElementById('byok-year').textContent = `$${byokYear.toLocaleString()} / yr`;
    document.getElementById('byok-month').textContent = `$${byokMonth.toFixed(2)} / mo API cost`;
    document.getElementById('savings-headline').textContent =
      `You save up to $${savedYear.toLocaleString()}/yr (or $${saasYear.toLocaleString()}/yr offline) — Verbatim Studio pays for itself in ~${paybackDays} days.`;
  }
}

function setupModal() {
  const dialog = document.getElementById('demo-dialog');
  const tierNote = document.getElementById('modal-tier-note');
  const closeBtn = document.getElementById('close-demo-dialog');
  const form = document.getElementById('waitlist-form');
  const statusEl = document.getElementById('waitlist-status');

  const openModal = (tierLabel) => {
    tierNote.textContent = tierLabel
      ? currentLang === 'ko'
        ? `선택한 플랜: ${tierLabel}`
        : `Selected plan: ${tierLabel}`
      : '';
    statusEl.textContent = '';
    if (!dialog.open) dialog.showModal();
  };

  document.getElementById('header-demo-btn').addEventListener('click', () => openModal('Free Demo'));
  document.getElementById('hero-demo-btn').addEventListener('click', () => openModal('Free Demo'));
  document.querySelectorAll('.pricing-cta').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.tier || ''));
  });

  closeBtn.addEventListener('click', () => dialog.close());

  // Light dismiss on outside click
  let pressedOutside = false;
  const isOutside = (e) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  dialog.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutside(e);
  });
  dialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutside(e)) dialog.close();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = new FormData(form).get('email');
    if (!email) return;
    try {
      const existing = JSON.parse(localStorage.getItem('verbatim-waitlist') || '[]');
      existing.push({ email, at: new Date().toISOString() });
      localStorage.setItem('verbatim-waitlist', JSON.stringify(existing));
    } catch {}
    statusEl.textContent =
      currentLang === 'ko'
        ? `감사합니다! ${email} 주소로 런칭 및 $69 특가 소식을 보내드리겠습니다.`
        : `Thanks! We’ll notify ${email} as soon as installers & the $69 launch deal go live.`;
    form.reset();
  });
}

function setupDownloads() {
  const base = DOWNLOAD_BASE_URL.replace(/\/+$/, '');
  const macBtn = document.getElementById('dl-mac');
  const winBtn = document.getElementById('dl-win');
  const linuxBtn = document.getElementById('dl-linux');
  const verNote = document.getElementById('download-version-note');

  macBtn.href = `${base}/Verbatim-Studio-mac.dmg`;
  winBtn.href = `${base}/Verbatim-Studio-win.exe`;
  linuxBtn.href = `${base}/Verbatim-Studio-linux.AppImage`;

  // Highlight the visitor's detected OS
  const ua = (navigator.userAgent || '').toLowerCase();
  const detected = ua.includes('mac') ? 'mac' : ua.includes('win') ? 'win' : ua.includes('linux') ? 'linux' : 'mac';
  document.querySelectorAll('.download-os-btn').forEach((btn) => {
    btn.classList.toggle('recommended', btn.dataset.os === detected);
  });

  // Optionally read latest.json from R2 to display live version number
  fetch(`${base}/latest.json`)
    .then((r) => (r.ok ? r.json() : null))
    .then((meta) => {
      if (meta?.version && verNote) {
        verNote.textContent = `Latest release: ${meta.version} · Hosted via Cloudflare R2 CDN`;
      }
    })
    .catch(() => {});
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  document.querySelectorAll('.ftab').forEach((btn) => {
    btn.addEventListener('click', () => renderFeatureTab(btn.dataset.tab));
  });

  document.getElementById('hours-slider').addEventListener('input', updateCalculator);

  setupDownloads();
  setupModal();

  // Default to Korean if browser is Korean, else English
  const initialLang = navigator.language && navigator.language.toLowerCase().startsWith('ko') ? 'ko' : 'en';
  applyLanguage(initialLang);
});
