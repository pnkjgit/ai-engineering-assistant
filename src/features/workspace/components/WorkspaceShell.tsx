import type { ReactNode } from 'react'
import './WorkspaceShell.css'

type WorkspaceShellProps = {
  children: ReactNode
}

export default function WorkspaceShell({ children }: WorkspaceShellProps) {
  return (
    <div className="workspace-shell">
      <aside className="workspace-sidebar" aria-label="Workspace context">
        <div className="workspace-brand">
          <span className="brand-symbol" aria-hidden="true">S</span>
          <span>STRUCTURA</span>
        </div>

        <div className="sidebar-rule" />

        <p className="sidebar-label">WORKSPACE</p>
        <div className="sidebar-current">
          <span className="current-marker" />
          <span>Design preview</span>
        </div>

        <div className="sidebar-bottom">
          <span className="sidebar-caption">CIVIL ENGINEERING PLATFORM</span>
          <span className="sidebar-version">Workspace preview</span>
        </div>
      </aside>

      <div className="workspace-main">{children}</div>
    </div>
  )
}
