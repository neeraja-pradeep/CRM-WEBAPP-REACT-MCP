import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import DashboardPage from './pages/dashboard/crm/DashboardPage'
import LeadsPage from './pages/Leads/crm/LeadsPage'
import LeadsKanbanPage from './pages/Leads/crm/LeadsKanbanPage'
import LeadDetailPage from './pages/Leads/crm/LeadDetailPage'
import SettingsPage from './pages/settings/SettingsPage'
import TasksPage from './pages/Tasks/crm/TasksPage'
import TasksKanbanPage from './pages/Tasks/crm/TasksKanbanPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/crm/leads" element={<LeadsPage />} />
        <Route path="/crm/leads/kanban" element={<LeadsKanbanPage />} />
        <Route path="/crm/leads/:id" element={<LeadDetailPage />} />
        <Route path="/crm/tasks" element={<TasksPage />} />
        <Route path="/crm/tasks/kanban" element={<TasksKanbanPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </BrowserRouter>
  )
}