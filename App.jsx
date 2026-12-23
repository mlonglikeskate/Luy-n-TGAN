import { useCallback, useState } from 'react'
import { BookOpen, Disc3, GitBranch, ListChecks } from 'lucide-react'
import { ERAS } from './data/studyData'
import QuizView from './components/QuizView'
import MindmapView from './components/MindmapView'
import ListeningRoomView from './components/ListeningRoomView'
import NotesPlanView from './components/NotesPlanView'

const TABS = [
  { id: 'quiz', label: 'Kiểm tra', meta: '80 câu', icon: ListChecks },
  { id: 'mindmap', label: 'Sơ đồ tư duy', meta: 'SVG', icon: GitBranch },
  { id: 'listen', label: 'Phòng nghe', meta: '19 tracks', icon: Disc3 },
  { id: 'notes', label: 'Bẫy & Lịch ôn', meta: '22–23/12', icon: BookOpen },
]

export default function App() {
  const [tab, setTab] = useState('quiz')
  const [score, setScore] = useState({ answered: 0, correct: 0, total: 80, submitted: false, mode: 'practice' })

  const handleScoreUpdate = useCallback((next) => {
    setScore(next)
  }, [])

  const showScore = score.submitted || (score.mode === 'practice' && score.answered > 0)

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Masthead */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[#13100e]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <svg
              viewBox="0 0 32 32"
              className="w-7 h-7 shrink-0"
              aria-hidden="true"
            >
              <circle cx="16" cy="16" r="15" fill="#1d1814" stroke="#4a3f34" strokeWidth="1" />
              <circle cx="16" cy="16" r="11" fill="none" stroke="#312922" strokeWidth="0.8" />
              <circle cx="16" cy="16" r="6" fill="#d89f4e" />
              <circle cx="16" cy="16" r="1.6" fill="#13100e" />
            </svg>
            <div className="leading-none truncate">
              <div className="font-display text-lg md:text-xl text-[var(--ink)] tracking-tight">
                Phòng Nghe
              </div>
              <div className="font-mono-meta text-[10px] uppercase tracking-[0.16em] text-[var(--ink-dim)] hidden sm:block">
                Ôn tập · Jazz – Pop – Rock
              </div>
            </div>
          </div>

          {/* Desktop Tabs */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Điều hướng chính">
            {TABS.map((t) => {
              const active = tab === t.id
              const Icon = t.icon
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTab(t.id)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                  className={`relative px-3.5 py-2 text-xs font-medium flex items-center gap-2 transition-colors cursor-pointer rounded-sm ${
                    active ? 'text-[var(--amber-bright)]' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  <Icon size={14} strokeWidth={1.6} />
                  <span>{t.label}</span>
                  {active && (
                    <span
                      className="absolute left-3 right-3 -bottom-[17px] h-[2px]"
                      style={{ backgroundColor: 'var(--amber)' }}
                    />
                  )}
                </button>
              )
            })}
          </nav>

          {/* Compact Score Readout */}
          <div className="font-mono-meta text-[11px] text-[var(--ink-muted)] shrink-0">
            {showScore ? (
              <span className="text-[var(--amber-bright)]">
                {score.correct}/{score.total} đúng
              </span>
            ) : score.answered > 0 ? (
              <span>
                {score.answered}/{score.total} đã chọn
              </span>
            ) : (
              <span className="hidden sm:inline text-[var(--ink-dim)]">4 bài · 11 trang</span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 md:px-6 pt-7 md:pt-9 pb-24 md:pb-14 space-y-7">
        {/* Compact Editorial Lead */}
        <section className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
            <div className="space-y-1.5">
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[var(--amber)]">
                {tab === 'quiz'
                  ? 'Side A · Trắc nghiệm bám sát giáo trình'
                  : tab === 'mindmap'
                    ? 'Sơ đồ tổng hợp · 4 giai đoạn'
                    : tab === 'listen'
                      ? 'Late-night Listening Room'
                      : 'Liner Notes · Chiến lược trước chiều mai'}
              </p>
              <h1 className="font-display text-3xl md:text-[42px] leading-[1.08] text-[var(--ink)] font-normal">
                {tab === 'quiz' && 'Luyện đề MCQ'}
                {tab === 'mindmap' && 'Bản đồ kiến thức 4 bài'}
                {tab === 'listen' && 'Nghe lại từng thời kỳ'}
                {tab === 'notes' && 'Bảng bẫy & Lịch ôn tập'}
              </h1>
            </div>

            {/* Subtle 4-era legend strip */}
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
              {Object.values(ERAS).map((era) => (
                <span key={era.id} className="inline-flex items-center gap-1.5 text-[var(--ink-muted)]">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: era.color }} />
                  <span className="hidden sm:inline">{era.short}</span>
                  <span className="sm:hidden">{era.period}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {tab === 'quiz' && <QuizView onScoreUpdate={handleScoreUpdate} />}
        {tab === 'mindmap' && <MindmapView />}
        {tab === 'listen' && <ListeningRoomView />}
        {tab === 'notes' && <NotesPlanView />}
      </main>

      {/* Footer */}
      <footer className="hidden md:block border-t border-[var(--border)] py-5">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between text-xs text-[var(--ink-dim)] font-mono-meta">
          <span>Phòng Nghe · Tự lưu tiến độ trên trình duyệt (localStorage)</span>
          <span>New Orleans · Swing · Pop 1990+ · Việt Nam</span>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[var(--border-strong)] bg-[#13100e]/95 backdrop-blur-md grid grid-cols-4"
        aria-label="Điều hướng di động"
      >
        {TABS.map((t) => {
          const active = tab === t.id
          const Icon = t.icon
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className={`py-2.5 px-1 flex flex-col items-center gap-1 text-[10px] font-medium cursor-pointer transition-colors ${
                active ? 'text-[var(--amber-bright)]' : 'text-[var(--ink-dim)]'
              }`}
            >
              <Icon size={17} strokeWidth={active ? 2 : 1.5} />
              <span className="truncate max-w-full">{t.label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
