import ModelViewport from '../features/model-viewer/components/ModelViewport'
import WorkspaceProjectHeader from '../features/workspace/components/WorkspaceProjectHeader'
import WorkspaceShell from '../features/workspace/components/WorkspaceShell'
import './EngineeringWorkspacePage.css'

export default function EngineeringWorkspacePage() {
  return (
    <WorkspaceShell>
      <main className="workspace-page">
        <WorkspaceProjectHeader />
        <ModelViewport />
      </main>
    </WorkspaceShell>
  )
}
