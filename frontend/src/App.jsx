import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import { Provider } from 'react-redux';
import { store } from './redux/store';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import RepoListPage from './pages/RepoListPage';
import RepoDetailPage from './pages/RepoDetailPage';
import CreateRepoPage from './pages/CreateRepoPage';
import OrgListPage from './pages/OrgListPage';
import GlobalSearchPage from './pages/GlobalSearchPage';
import LeaderboardPage from './pages/LeaderboardPage';
import SnippetsPage from './pages/SnippetsPage';
import AdminPanelPage from './pages/AdminPanelPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <SocketProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              
              <Route path="/repos" element={<RepoListPage />} />
              <Route path="/repos/new" element={<CreateRepoPage />} />
              <Route path="/repos/:id" element={<RepoDetailPage />} />
              
              <Route path="/orgs" element={<OrgListPage />} />
              <Route path="/projects" element={<RepoDetailPage />} />
              <Route path="/search" element={<GlobalSearchPage />} />
              <Route path="/leaderboard" element={<LeaderboardPage />} />
              <Route path="/snippets" element={<SnippetsPage />} />
              <Route path="/admin" element={<AdminPanelPage />} />

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
        </SocketProvider>
      </AuthProvider>
    </Provider>
  );
}
