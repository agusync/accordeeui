import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeContext';
import { AppShell } from './components/AppShell';
import { AskRunePage } from './pages/AskRunePage';
import { DashboardPage } from './pages/DashboardPage';
import { WorkspacePage } from './pages/WorkspacePage';
import { AppLibraryPage } from './pages/AppLibraryPage';
import { SettingsPage } from './pages/SettingsPage';
import { WORKSPACE_DATA } from './data/accordeeData';

export const App: React.FC = () => (
  <ThemeProvider>
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<AskRunePage />} />
          <Route path="/home" element={<DashboardPage />} />
          <Route path="/apps" element={<AppLibraryPage />} />
          <Route path="/settings/*" element={<SettingsPage />} />
          {Object.keys(WORKSPACE_DATA).map((key) => (
            <Route key={key} path={`/${key}`} element={<WorkspacePage routeKey={key} />} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  </ThemeProvider>
);

export default App;
