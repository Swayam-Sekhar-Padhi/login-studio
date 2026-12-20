import { useCallback, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ExplorePage from './pages/ExplorePage';
import AboutPage from './pages/AboutPage';
import PreviewPage from './pages/PreviewPage';
import CodeViewerPage from './pages/CodeViewerPage';

export default function App() {
  const [toast, setToast] = useState(null);

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/preview/:id" element={<PreviewPage onNotify={notify} />} />
          <Route path="/code/:id" element={<CodeViewerPage onNotify={notify} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Routes>
        {/* Hide footer on immersive Live Preview page */}
        <Route path="/preview/:id" element={null} />
        <Route path="*" element={<Footer />} />
      </Routes>
      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
