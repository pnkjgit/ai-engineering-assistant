import './WorkspaceProjectHeader.css'

export default function WorkspaceProjectHeader() {
  return (
    <header className="project-header">
      <p className="project-breadcrumb">DESIGN PREVIEW <span>/</span> SAMPLE PROJECT</p>
      <div className="project-title-row">
        <div>
          <h1>Riverside Offices</h1>
          <p className="project-description">Sample building model for the 3D viewer preview.</p>
        </div>
        <span className="project-preview-badge">PREVIEW</span>
      </div>
    </header>
  )
}
