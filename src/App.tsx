import { lazy, Suspense, useState } from 'react'
import {
  ArrowDownToLine,
  ArrowRight,
  Bell,
  Box,
  Building2,
  Check,
  ChevronDown,
  CircleHelp,
  FileText,
  Grid2X2,
  Layers2,
  Lightbulb,
  Maximize,
  MoreHorizontal,
  Move3D,
  Paperclip,
  Plus,
  Rotate3D,
  Ruler,
  Save,
  Search,
  Send,
  Settings2,
  ShieldAlert,
  Sparkles,
  Upload,
  Undo2,
  Redo2,
} from 'lucide-react'
import './App.css'

const BuildingScene = lazy(() => import('./components/BuildingScene'))

const navigation = [
  { label: 'Overview', icon: Grid2X2 },
  { label: 'Projects', icon: Building2 },
  { label: 'Documents', icon: FileText },
]

const tools = [
  { label: 'Select', icon: Move3D },
  { label: 'Measure', icon: Ruler },
  { label: 'Components', icon: Box },
]

function App() {
  const [activeNavigation, setActiveNavigation] = useState('Projects')
  const [activeTool, setActiveTool] = useState('Select')
  const [activeLayer, setActiveLayer] = useState('Level 01 · Ground floor')
  const [message, setMessage] = useState('')
  const [sentMessages, setSentMessages] = useState<string[]>([])

  function sendMessage() {
    if (message.trim()) {
      setSentMessages((messages) => [...messages, message.trim()])
      setMessage('')
    }
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" aria-label="Structura home">
          <span className="brand-mark"><Layers2 size={20} strokeWidth={2.2} /></span>
          <span>structura<span className="brand-period">.</span></span>
        </a>

        <div className="workspace-switcher">
          <div className="workspace-avatar">N</div>
          <div className="workspace-copy">
            <span className="eyebrow">WORKSPACE</span>
            <strong>Northstar Studio</strong>
          </div>
          <ChevronDown size={15} />
        </div>

        <span className="nav-heading">WORKSPACE</span>
        <nav className="primary-nav" aria-label="Main navigation">
          {navigation.map(({ label, icon: Icon }) => (
            <button
              className={`nav-item ${activeNavigation === label ? 'active' : ''}`}
              key={label}
              onClick={() => setActiveNavigation(label)}
            >
              <Icon size={17} strokeWidth={1.8} />
              <span>{label}</span>
              {label === 'Documents' && <span className="nav-count">8</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-section-heading">
          <span className="nav-heading">RECENT PROJECTS</span>
          <button className="icon-button subtle-button" aria-label="Add project"><Plus size={15} /></button>
        </div>
        <button className="project-link selected">
          <span className="project-dot teal-dot" />
          <span>Riverside Offices</span>
          <MoreHorizontal size={16} />
        </button>
        <button className="project-link">
          <span className="project-dot blue-dot" />
          <span>Westhaven Bridge</span>
        </button>
        <button className="project-link">
          <span className="project-dot amber-dot" />
          <span>Oak Street Library</span>
        </button>
        <button className="add-project"><Plus size={15} /> New project</button>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <CircleHelp size={17} />
            <span>Help center</span>
            <ArrowRight size={14} />
          </div>
          <button className="profile-button">
            <span className="profile-avatar">PS</span>
            <span className="profile-copy"><strong>Priya Sharma</strong><small>Architect</small></span>
            <MoreHorizontal size={17} />
          </button>
        </div>
      </aside>

      <section className="main-column">
        <header className="topbar">
          <div className="breadcrumbs">
            <span>Projects</span><span className="breadcrumb-separator">/</span>
            <strong>Riverside Offices</strong>
          </div>
          <div className="topbar-actions">
            <span className="save-status"><span className="status-dot" />Preview mode</span>
            <button className="icon-button topbar-icon" aria-label="Search"><Search size={17} /></button>
            <button className="icon-button topbar-icon notification-button" aria-label="Notifications">
              <Bell size={17} /><span />
            </button>
            <div className="topbar-divider" />
            <button className="share-button"><ArrowDownToLine size={15} /> Export</button>
            <button className="save-button" disabled title="Saving will be available when project storage is connected"><Save size={15} /> Save</button>
          </div>
        </header>

        <div className="project-heading">
          <div>
            <div className="project-title-line">
              <h1>Riverside Offices</h1>
              <span className="status-pill">In progress</span>
              <button className="icon-button title-menu" aria-label="Project options"><MoreHorizontal size={18} /></button>
            </div>
            <p>Commercial · 4 floors · Updated today at 10:42 AM</p>
          </div>
          <div className="project-team">
            <div className="avatar-stack" aria-label="Project collaborators">
              <span className="team-avatar avatar-one">PS</span>
              <span className="team-avatar avatar-two">JM</span>
              <span className="team-avatar avatar-three">AK</span>
              <span className="team-more">+2</span>
            </div>
            <button className="invite-button"><Plus size={14} /> Invite</button>
          </div>
        </div>

        <div className="editor-toolbar">
          <div className="tool-group">
            {tools.map(({ label, icon: Icon }) => (
              <button
                className={`tool-button ${activeTool === label ? 'tool-active' : ''}`}
                key={label}
                onClick={() => setActiveTool(label)}
                title={label}
              >
                <Icon size={16} strokeWidth={1.8} /><span>{label}</span>
              </button>
            ))}
            <span className="toolbar-divider" />
            <button className="icon-button tool-history" aria-label="Undo"><Undo2 size={16} /></button>
            <button className="icon-button tool-history disabled-button" aria-label="Redo"><Redo2 size={16} /></button>
          </div>
          <div className="view-controls">
            <button className="view-select"><Box size={15} /> 3D View <ChevronDown size={13} /></button>
            <button className="icon-button view-icon" aria-label="Fit view"><Maximize size={16} /></button>
            <button className="icon-button view-icon" aria-label="View settings"><Settings2 size={16} /></button>
          </div>
        </div>

        <div className="editor-body">
          <div className="viewport-wrap">
            <div className="viewport-label">
              <span className="live-indicator" />
              <span>MODEL VIEW</span>
              <span className="viewport-divider">/</span>
              <span>GROUND FLOOR</span>
            </div>
            <div className="viewport">
              <Suspense fallback={<div className="viewport-loading">Loading 3D preview…</div>}>
                <BuildingScene />
              </Suspense>
              <div className="viewport-hint"><Move3D size={13} /> Drag to orbit <span>·</span> Scroll to zoom</div>
              <div className="axis-indicator"><span className="axis-y">Y</span><span className="axis-x">X</span><span className="axis-z">Z</span><i /></div>
              <button className="viewport-expand icon-button" aria-label="Expand viewport"><Maximize size={15} /></button>
            </div>
            <div className="viewport-footer">
              <span><span className="green-dot" /> Preview model</span>
              <span>Units: <strong>Metric (m)</strong></span>
              <span>Scale <strong>1:100</strong></span>
              <span className="footer-spacer" />
              <button className="zoom-button" aria-label="Zoom out">−</button>
              <span className="zoom-value">100%</span>
              <button className="zoom-button" aria-label="Zoom in">+</button>
            </div>
          </div>

          <aside className="details-panel">
            <div className="panel-section model-tree">
              <div className="panel-heading">
                <div><Layers2 size={15} /><h2>Model structure</h2></div>
                <button className="icon-button panel-icon" aria-label="Add layer"><Plus size={15} /></button>
              </div>
              <button className="tree-root"><ChevronDown size={14} /><Building2 size={15} /><span>Riverside Offices</span><MoreHorizontal size={15} /></button>
              <button
                className={`tree-child ${activeLayer === 'Level 01 · Ground floor' ? 'tree-selected' : ''}`}
                onClick={() => setActiveLayer('Level 01 · Ground floor')}
              >
                <span className="tree-branch" /><Layers2 size={14} /><span>Level 01 · Ground floor</span>
              </button>
              <button
                className={`tree-child ${activeLayer === 'Level 02 · Offices' ? 'tree-selected' : ''}`}
                onClick={() => setActiveLayer('Level 02 · Offices')}
              >
                <span className="tree-branch" /><Layers2 size={14} /><span>Level 02 · Offices</span>
              </button>
              <button
                className={`tree-child ${activeLayer === 'Level 03 · Offices' ? 'tree-selected' : ''}`}
                onClick={() => setActiveLayer('Level 03 · Offices')}
              >
                <span className="tree-branch" /><Layers2 size={14} /><span>Level 03 · Offices</span>
              </button>
              <button className="tree-add"><Plus size={13} /> Add floor</button>
            </div>

            <div className="panel-section properties-section">
              <div className="panel-heading">
                <div><Settings2 size={15} /><h2>Quick properties</h2></div>
                <button className="icon-button panel-icon" aria-label="More properties"><MoreHorizontal size={15} /></button>
              </div>
              <div className="property-row"><span>Floor area</span><strong>1,248 <small>m²</small></strong></div>
              <div className="property-row"><span>Ceiling height</span><strong>3.20 <small>m</small></strong></div>
            </div>

            <div className="panel-section components-section">
              <div className="panel-heading">
                <div><Box size={15} /><h2>Components</h2></div>
                <button className="component-add" aria-label="Add component"><Plus size={15} /></button>
              </div>
              <div className="component-row">
                <span className="component-icon light-icon"><Lightbulb size={14} /></span>
                <span className="component-name">Ceiling light</span><span className="component-qty">12</span>
              </div>
              <div className="component-row">
                <span className="component-icon alarm-icon"><ShieldAlert size={14} /></span>
                <span className="component-name">Fire alarm</span><span className="component-qty">4</span>
              </div>
              <div className="component-row">
                <span className="component-icon pipe-icon"><ArrowRight size={14} /></span>
                <span className="component-name">Water pipe</span><span className="component-qty">86m</span>
              </div>
            </div>

            <div className="review-card">
              <div className="review-icon"><Check size={14} /></div>
              <div><strong>Review checklist</strong><span>Example checks only</span></div>
              <ArrowRight size={15} />
            </div>
          </aside>
        </div>
      </section>

      <aside className="assistant-panel">
        <header className="assistant-header">
          <div className="assistant-title">
            <span className="assistant-mark"><Sparkles size={16} /></span>
            <div><h2>Design assistant</h2><span>AI project copilot</span></div>
          </div>
          <button className="icon-button assistant-menu" aria-label="Assistant options"><MoreHorizontal size={18} /></button>
        </header>
        <div className="assistant-context">
          <span className="context-icon"><FileText size={14} /></span>
          <span>Demo context: <strong>Riverside Offices</strong></span>
          <ChevronDown size={13} />
        </div>

        <div className="conversation">
          <div className="conversation-date"><span /> TODAY, 10:38 AM <span /></div>
          <div className="assistant-message">
            <span className="message-avatar"><Sparkles size={13} /></span>
            <div className="message-content">
              <div className="message-author">Structura AI <span>10:38 AM</span></div>
              <div className="message-bubble">
                Good morning, Priya. I can help review your designs, explore project documents, and answer project questions. What would you like to work on?
              </div>
            </div>
          </div>
          <div className="user-message">
            <div className="message-author">You <span>10:40 AM</span></div>
            <div className="user-bubble">Check the ground floor layout for any issues.</div>
          </div>
          <div className="assistant-message">
            <span className="message-avatar"><Sparkles size={13} /></span>
            <div className="message-content">
              <div className="message-author">Structura AI <span>10:40 AM</span></div>
              <div className="message-bubble analysis-bubble">
                <p>Here are a few areas teams commonly review on a ground floor:</p>
                <div className="finding">
                  <span className="finding-number">01</span>
                  <span><strong>Exit clearances</strong><small>Check unobstructed widths against applicable project requirements.</small></span>
                </div>
                <div className="finding">
                  <span className="finding-number finding-low">02</span>
                  <span><strong>Lighting coverage</strong><small>Review target illuminance and fixture spacing for each space.</small></span>
                </div>
                <button className="review-findings">Explore review checklist <ArrowRight size={13} /></button>
                <span className="disclaimer">Example guidance only · No project analysis is connected in this preview</span>
              </div>
            </div>
          </div>
          {sentMessages.map((sentMessage, index) => (
            <div className="sent-message-group" key={`${index}-${sentMessage}`}>
              <div className="user-message">
                <div className="message-author">You <span>Just now</span></div>
                <div className="user-bubble">{sentMessage}</div>
              </div>
              <div className="assistant-message">
                <span className="message-avatar"><Sparkles size={13} /></span>
                <div className="message-content">
                  <div className="message-author">Structura AI <span>Preview</span></div>
                  <div className="message-bubble">AI responses will be available when the assistant is connected to project documents and models.</div>
                </div>
              </div>
            </div>
          ))}
          <div className="suggestion-label">SUGGESTED PROMPTS</div>
          <button className="suggestion-chip" onClick={() => setMessage('Show me all fire safety components')}>
            <ShieldAlert size={13} /> Show fire safety components <ArrowRight size={12} />
          </button>
          <button className="suggestion-chip" onClick={() => setMessage('Summarize the project documents')}>
            <FileText size={13} /> Summarize project documents <ArrowRight size={12} />
          </button>
        </div>

        <div className="assistant-compose">
          <textarea
            aria-label="Message the design assistant"
            placeholder="Ask about your project..."
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault()
                sendMessage()
              }
            }}
            rows={2}
          />
          <div className="compose-toolbar">
            <div>
              <button className="compose-tool" aria-label="Attach file"><Paperclip size={15} /></button>
              <button className="compose-tool" aria-label="Upload document"><Upload size={15} /></button>
            </div>
            <button className="send-button" aria-label="Send message" onClick={sendMessage}><Send size={14} /></button>
          </div>
          <p>AI can make mistakes. Verify critical engineering decisions.</p>
        </div>
        <button className="assistant-history"><Rotate3D size={13} /> Conversation history</button>
      </aside>
    </main>
  )
}

export default App
