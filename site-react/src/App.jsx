import React, { Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import ScrollToTop from './components/ScrollToTop';

const AllProjects = lazy(() => import('./components/AllProjects'));
const ProjectPage = lazy(() => import('./components/ProjectPage'));

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Suspense fallback={<div className="d-flex justify-content-center align-items-center min-vh-100 text-muted">Chargement...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projets" element={<AllProjects />} />
          <Route path="/projets/:slug" element={<ProjectPage />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
