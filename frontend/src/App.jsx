import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import {
  dashboardMetrics,
  dashboardProjects,
  dashboardRecentTasks,
  dashboardStatusStats,
  deadlines,
  loginHighlights,
  milestoneDates,
  navItems,
  projectList,
  projectMetrics,
  projectResourceMix,
  projectStatus,
  taskBoard,
  taskMetrics,
  teamRoleMix,
  topLoad,
  userMetrics,
  users,
} from './data'
import { DashboardPage } from './pages/DashboardPage'
import { LoginPage } from './pages/LoginPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { TasksPage } from './pages/TasksPage'
import { UsersPage } from './pages/UsersPage'

function AppLayout({
  pageKey,
  children,
  topbarLabel,
  title,
  actionLabel,
  badge,
  isLightMode,
  onToggleTheme,
}) {
  return (
    <AppShell
      badge={badge}
      navItems={navItems}
      activeKey={pageKey}
      topbarLabel={topbarLabel}
      title={title}
      actionLabel={actionLabel}
      isLightMode={isLightMode}
      onToggleTheme={onToggleTheme}
    >
      {children}
    </AppShell>
  )
}

export default function App() {
  const [isLightMode, setIsLightMode] = useState(() => {
    const storedTheme = window.localStorage.getItem('taskflow-theme')
    return storedTheme === 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = isLightMode ? 'light' : 'dark'
    window.localStorage.setItem('taskflow-theme', isLightMode ? 'light' : 'dark')
  }, [isLightMode])

  const handleToggleTheme = () => {
    setIsLightMode((current) => !current)
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route
        path="/login"
        element={
          <LoginPage
            highlights={loginHighlights}
            isLightMode={isLightMode}
            onToggleTheme={handleToggleTheme}
          />
        }
      />
      <Route
        path="/dashboard"
        element={
          <AppLayout
            pageKey="dashboard"
            topbarLabel="Control Room"
            title="Dashboard Overview"
            badge="12 Mar 2026 - This Week"
            isLightMode={isLightMode}
            onToggleTheme={handleToggleTheme}
          >
            <DashboardPage
              metrics={dashboardMetrics}
              projects={dashboardProjects}
              recentTasks={dashboardRecentTasks}
              statusStats={dashboardStatusStats}
              deadlines={deadlines}
              teamLoad={topLoad}
            />
          </AppLayout>
        }
      />
      <Route
        path="/projects"
        element={
          <AppLayout
            pageKey="projects"
            topbarLabel="Portfolio"
            title="Projects"
            badge="Q1 Delivery Window"
            actionLabel="+ New Project"
            isLightMode={isLightMode}
            onToggleTheme={handleToggleTheme}
          >
            <ProjectsPage
              metrics={projectMetrics}
              projects={projectList}
              milestones={milestoneDates}
              resourceMix={projectResourceMix}
              status={projectStatus}
            />
          </AppLayout>
        }
      />
      <Route
        path="/tasks"
        element={
          <AppLayout
            pageKey="tasks"
            topbarLabel="Operations"
            title="Tasks"
            badge="Sprint 12 Board"
            actionLabel="+ Create Task"
            isLightMode={isLightMode}
            onToggleTheme={handleToggleTheme}
          >
            <TasksPage metrics={taskMetrics} columns={taskBoard} />
          </AppLayout>
        }
      />
      <Route
        path="/users"
        element={
          <AppLayout
            pageKey="users"
            topbarLabel="Team Center"
            title="Users"
            badge="All Roles"
            actionLabel="+ Invite User"
            isLightMode={isLightMode}
            onToggleTheme={handleToggleTheme}
          >
            <UsersPage
              metrics={userMetrics}
              users={users}
              roleMix={teamRoleMix}
              topLoad={topLoad}
            />
          </AppLayout>
        }
      />
    </Routes>
  )
}
