import { useEffect, useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import remarkGfm from 'remark-gfm';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
  Command,
  Download,
  FileText,
  Home,
  Menu,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { domains, lessons, phaseOrder, type Lesson } from './data/course';

const STORAGE_KEY = 'packetpath-ccna-completed-v1';

function readCompleted(): number[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((value): value is number => Number.isInteger(value)) : [];
  } catch {
    return [];
  }
}

function slugHeading(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function getPrevNext(lesson: Lesson) {
  const index = lessons.findIndex((item) => item.id === lesson.id);
  return { previous: lessons[index - 1], next: lessons[index + 1] };
}

function CopyableCode({ children, className }: { children?: React.ReactNode; className?: string }) {
  const [copied, setCopied] = useState(false);
  const text = String(children ?? '').replace(/\n$/, '');
  const language = className?.replace('language-', '') ?? 'text';

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="code-shell">
      <div className="code-topline">
        <span>{language}</span>
        <button className="copy-button" onClick={copyCode} type="button" aria-label="Copy code">
          {copied ? <Check size={14} /> : <Command size={14} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre><code className={className}>{children}</code></pre>
    </div>
  );
}

function LessonMarkdown({ lesson }: { lesson: Lesson }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeRaw]}
      components={{
        h1: ({ children }) => <h1 className="markdown-title">{children}</h1>,
        h2: ({ children }) => {
          const text = String(children);
          return <h2 id={slugHeading(text)}>{children}</h2>;
        },
        h3: ({ children }) => <h3>{children}</h3>,
        blockquote: ({ children }) => <blockquote className="lesson-quote">{children}</blockquote>,
        a: ({ href, children }) => <a href={href} target="_blank" rel="noreferrer">{children}</a>,
        img: ({ src, alt }) => {
          const source = src?.startsWith('../diagrams/') ? src.replace('../diagrams/', '/diagrams/') : src;
          return <figure className="diagram-frame"><img src={source} alt={alt ?? 'Lesson diagram'} loading="lazy" /></figure>;
        },
        pre: ({ children }) => {
          const child = Array.isArray(children) ? children[0] : children;
          if (child && typeof child === 'object' && 'props' in child) {
            const props = child.props as { children?: React.ReactNode; className?: string };
            return <CopyableCode className={props.className}>{props.children}</CopyableCode>;
          }
          return <pre>{children}</pre>;
        },
        table: ({ children }) => <div className="table-wrap"><table>{children}</table></div>,
        details: ({ children }) => <details className="answer-reveal">{children}</details>,
        summary: ({ children }) => <summary>{children}</summary>,
      }}
    >
      {lesson.content}
    </ReactMarkdown>
  );
}

function Welcome({
  completed,
  onStart,
  onOpen,
}: {
  completed: number[];
  onStart: () => void;
  onOpen: (id: number) => void;
}) {
  const percent = Math.round((completed.length / lessons.length) * 100);
  return (
    <div className="welcome-page">
      <div className="eyebrow"><Sparkles size={14} /> YOUR NETWORKING STUDY ROOM</div>
      <h1>Understand the network.<br /><span>Then make it work.</span></h1>
      <p className="welcome-copy">
        A guided, visual CCNA course built around clear explanations, packet-flow diagrams,
        Cisco CLI, practical labs and troubleshooting. Learn the idea first. Configure it second.
      </p>
      <div className="learner-bubble">
        <span className="bubble-dot" />
        <div>
          <strong>Study rule</strong>
          <p>One concept at a time. Understand it, draw it, practise it, then explain it in your own words.</p>
        </div>
      </div>

      <div className="welcome-actions">
        <button className="primary-button" type="button" onClick={onStart}>
          <BookOpen size={17} /> {completed.length ? 'Continue learning' : 'Start lesson 01'} <ArrowRight size={16} />
        </button>
        <a className="quiet-link" href="/notes/INDEX.md" download><Download size={15} /> Course index</a>
        <a className="quiet-link" href="/notes/COURSE_PROGRESS.md" download><FileText size={15} /> Competency tracker</a>
        <a className="quiet-link" href="/notes/JEREMYS_IT_LAB_ALIGNMENT.md" download><FileText size={15} /> Jeremy’s IT Lab alignment</a>
      </div>

      <section className="progress-panel">
        <div className="section-topline"><span>YOUR COURSE PROGRESS</span><strong>{completed.length}/{lessons.length} lessons</strong></div>
        <div className="progress-track"><span style={{ width: `${percent}%` }} /></div>
        <div className="progress-foot"><span>{percent}% complete</span><span>Saved on this device</span></div>
      </section>

      <section className="domain-section">
        <div className="section-heading"><div><span className="section-kicker">THE OFFICIAL BLUEPRINT</span><h2>Five exam domains</h2></div><span className="muted-note">CCNA 200-301 v2.0</span></div>
        <div className="domain-grid">
          {domains.map((domain) => (
            <article className="domain-card" key={domain.name}>
              <div className="domain-card-top"><span>{domain.range}</span><strong>{domain.weight}%</strong></div>
              <h3>{domain.name}</h3>
              <p>{domain.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="start-section">
        <div className="section-heading"><div><span className="section-kicker">THE LEARNING PATH</span><h2>Start with the foundations</h2></div></div>
        {lessons.slice(0, 3).map((lesson) => (
          <button className="start-lesson-row" key={lesson.id} type="button" onClick={() => onOpen(lesson.id)}>
            <span className="lesson-number">{String(lesson.id).padStart(2, '0')}</span>
            <span className="start-lesson-info"><strong>{lesson.title}</strong><small>{lesson.phase} · {lesson.tags}</small></span>
            {completed.includes(lesson.id) ? <CheckCircle2 className="complete-icon" size={18} /> : <ChevronRight size={18} />}
          </button>
        ))}
      </section>

      <div className="welcome-footnote">
        <ShieldCheck size={16} /> Built for safe practice: use simulators or explicitly approved lab equipment. Workplace/OT devices stay read-only unless a change is authorised.
      </div>
    </div>
  );
}

function Sidebar({
  selectedId,
  completed,
  query,
  setQuery,
  onSelect,
  onHome,
  open,
  onClose,
}: {
  selectedId: number | null;
  completed: number[];
  query: string;
  setQuery: (value: string) => void;
  onSelect: (id: number) => void;
  onHome: () => void;
  open: boolean;
  onClose: () => void;
}) {
  const grouped = useMemo(() => {
    const matching = lessons.filter((lesson) => {
      const text = `${lesson.title} ${lesson.phase} ${lesson.tags} ${lesson.domain}`.toLowerCase();
      return text.includes(query.toLowerCase());
    });
    return phaseOrder.map((phase) => ({ phase, items: matching.filter((lesson) => lesson.phase === phase) })).filter((group) => group.items.length);
  }, [query]);

  return (
    <>
      {open && <button className="mobile-scrim" type="button" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark"><span>p</span></div>
          <div><strong>PacketPath</strong><small>CCNA STUDY ROOM</small></div>
          <button className="icon-button sidebar-close" type="button" onClick={onClose} aria-label="Close sidebar"><X size={18} /></button>
        </div>

        <button className={`home-link ${selectedId === null ? 'active' : ''}`} type="button" onClick={() => { onHome(); onClose(); }}>
          <Home size={16} /> Course home
        </button>

        <div className="sidebar-label">YOUR LEARNING PATH <span>{lessons.length}</span></div>
        <div className="search-box">
          <Search size={15} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a lesson..." aria-label="Search lessons" />
          {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search"><X size={13} /></button>}
        </div>

        <nav className="lesson-nav">
          {grouped.map((group) => (
            <div className="nav-group" key={group.phase}>
              <div className="nav-group-label">{group.phase}</div>
              {group.items.map((lesson) => {
                const isSelected = selectedId === lesson.id;
                const isComplete = completed.includes(lesson.id);
                return (
                  <button className={`nav-lesson ${isSelected ? 'selected' : ''}`} key={lesson.id} type="button" onClick={() => { onSelect(lesson.id); onClose(); }}>
                    <span className="nav-state">{isComplete ? <CheckCircle2 size={14} /> : <Circle size={13} />}</span>
                    <span className="nav-lesson-title"><small>{String(lesson.id).padStart(2, '0')}</small>{lesson.title}</span>
                  </button>
                );
              })}
            </div>
          ))}
          {!grouped.length && <p className="empty-search">No lessons match that search.</p>}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-progress"><div><span>Progress</span><strong>{completed.length}/{lessons.length}</strong></div><div className="mini-track"><span style={{ width: `${(completed.length / lessons.length) * 100}%` }} /></div></div>
          <a href="/notes/EXAM_BLUEPRINT_MAP.md" download><FileText size={14} /> Exam blueprint map</a>
          <a href="/notes/JEREMYS_IT_LAB_ALIGNMENT.md" download><FileText size={14} /> Jeremy’s IT Lab alignment</a>
          <a href="/notes/INDEX.md" download><BookOpen size={14} /> Course index</a>
          <a href="/notes/COURSE_PROGRESS.md" download><Download size={14} /> Offline tracker</a>
          <a href="/notes/workbooks/INDEX.md" download><BookOpen size={14} /> Lab workbook (42 labs)</a>
          <a href="/notes/practice-exams/INDEX.md" download><FileText size={14} /> Practice question bank (238 Qs)</a>
        </div>
      </aside>
    </>
  );
}

function LessonPage({
  lesson,
  completed,
  onToggleComplete,
  onNavigate,
}: {
  lesson: Lesson;
  completed: boolean;
  onToggleComplete: () => void;
  onNavigate: (id: number) => void;
}) {
  const { previous, next } = getPrevNext(lesson);
  const filePath = `/notes/lessons/${lesson.file}`;
  return (
    <article className="lesson-page">
      <div className="lesson-breadcrumb"><span>{lesson.phase}</span><ChevronRight size={13} /><span>Lesson {String(lesson.id).padStart(2, '0')}</span></div>
      <div className="lesson-header">
        <div className="lesson-meta-pills"><span className="pill purple">CCNA 200-301 v2.0</span><span className="pill">Beginner-first</span><span className="pill">{lesson.weight}</span></div>
        <h1>{lesson.title}</h1>
        <p>{lesson.focus}</p>
        <div className="lesson-actions">
          <a className="secondary-button" href={filePath} download><Download size={15} /> Markdown lesson</a>
          <button className={`complete-button ${completed ? 'is-complete' : ''}`} type="button" onClick={onToggleComplete}>
            {completed ? <CheckCircle2 size={16} /> : <Circle size={16} />}
            {completed ? 'Marked competent / complete' : 'Mark lesson complete'}
          </button>
        </div>
      </div>

      <div className="lesson-content-card">
        <LessonMarkdown lesson={lesson} />
      </div>

      <div className="lesson-end-actions">
        <button className={`complete-button ${completed ? 'is-complete' : ''}`} type="button" onClick={onToggleComplete}>
          {completed ? <CheckCircle2 size={16} /> : <Check size={16} />}
          {completed ? 'Completed — click to undo' : 'I have completed this lesson'}
        </button>
        <p>Only mark it complete when you can explain the idea and demonstrate it in a lab or with real output.</p>
      </div>

      <div className="lesson-pagination">
        {previous ? <button type="button" onClick={() => onNavigate(previous.id)}><ArrowLeft size={16} /><span><small>PREVIOUS</small><strong>{previous.title}</strong></span></button> : <span />}
        {next ? <button className="next-lesson" type="button" onClick={() => onNavigate(next.id)}><span><small>NEXT LESSON</small><strong>{next.title}</strong></span><ArrowRight size={16} /></button> : <span />}
      </div>
      <div className="lesson-footer"><span>PACKETPATH · CCNA STUDY ROOM</span><a href="/notes/course-manifest.json" download>Course index</a></div>
    </article>
  );
}

export default function App() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [completed, setCompleted] = useState<number[]>(readCompleted);
  const [query, setQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const selectedLesson = lessons.find((lesson) => lesson.id === selectedId) ?? null;
  const percent = Math.round((completed.length / lessons.length) * 100);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  }, [completed]);

  function toggleComplete(id: number) {
    setCompleted((current) => current.includes(id) ? current.filter((value) => value !== id) : [...current, id].sort((a, b) => a - b));
  }

  function selectLesson(id: number) {
    setSelectedId(id);
    setQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="app-shell">
      <Sidebar
        selectedId={selectedId}
        completed={completed}
        query={query}
        setQuery={setQuery}
        onSelect={selectLesson}
        onHome={() => setSelectedId(null)}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" type="button" onClick={() => setSidebarOpen(true)} aria-label="Open navigation"><Menu size={19} /></button>
            <span className="topbar-context">{selectedLesson ? `STUDY PATH / ${selectedLesson.phase.toUpperCase()}` : 'YOUR PERSONAL NETWORKING COURSE'}</span>
          </div>
          <div className="topbar-right"><span className="topbar-status"><span /> OFFLINE NOTES INCLUDED</span><span className="topbar-progress">{percent}%</span></div>
        </header>
        <div className="reading-column">
          {selectedLesson ? (
            <LessonPage
              lesson={selectedLesson}
              completed={completed.includes(selectedLesson.id)}
              onToggleComplete={() => toggleComplete(selectedLesson.id)}
              onNavigate={selectLesson}
            />
          ) : (
            <Welcome completed={completed} onStart={() => selectLesson(completed.length ? (lessons.find((lesson) => !completed.includes(lesson.id))?.id ?? 1) : 1)} onOpen={selectLesson} />
          )}
        </div>
      </main>
    </div>
  );
}
