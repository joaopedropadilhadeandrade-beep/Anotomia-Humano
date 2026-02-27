/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Home } from './pages/Home';
import { Systems } from './pages/Systems';
import { SystemDetail } from './pages/SystemDetail';
import { OrganDetail } from './pages/OrganDetail';
import { Interactive } from './pages/Interactive';
import { Educational } from './pages/Educational';
import { Profile } from './pages/Profile';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/systems" element={<Systems />} />
          <Route path="/systems/:id" element={<SystemDetail />} />
          <Route path="/organs/:id" element={<OrganDetail />} />
          <Route path="/interactive" element={<Interactive />} />
          <Route path="/educational" element={<Educational />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}
